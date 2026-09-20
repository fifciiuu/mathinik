import io
import os
import sys
import unittest

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from app import app
import db_helper

class TestP29ProfilePictureAndGrid(unittest.TestCase):
    def setUp(self):
        app.config['TESTING'] = True
        self.client = app.test_client()
        self.test_player_id = "ply_test_p29_123"
        db_helper.init_db()
        db_helper.get_or_create_player(self.test_player_id, 'TestStudent', 'CRAMMER')
        self.created_files = []

    def tearDown(self):
        for path in self.created_files:
            if os.path.isfile(path):
                try:
                    os.remove(path)
                except OSError:
                    pass

    def test_schema_has_pfp_path(self):
        conn = db_helper.get_connection()
        cursor = conn.cursor()
        cursor.execute("PRAGMA table_info(players)")
        cols = [r[1] for r in cursor.fetchall()]
        conn.close()
        self.assertIn('pfp_path', cols)

    def test_get_and_update_player_pfp(self):
        player = db_helper.get_player_by_id(self.test_player_id)
        self.assertIsNotNone(player)
        self.assertEqual(player['name'], 'TestStudent')

        updated = db_helper.update_player_pfp(self.test_player_id, 'uploads/pfp/test_avatar.png')
        self.assertIsNotNone(updated)
        self.assertEqual(updated['pfp_path'], 'uploads/pfp/test_avatar.png')

        refetched = db_helper.get_player_by_id(self.test_player_id)
        self.assertEqual(refetched['pfp_path'], 'uploads/pfp/test_avatar.png')

    def test_upload_unauthorized(self):
        with self.client.session_transaction() as sess:
            sess['player_id'] = None
        res = self.client.post('/api/profile/pfp', data={})
        self.assertEqual(res.status_code, 401)

    def test_upload_no_file(self):
        with self.client.session_transaction() as sess:
            sess['player_id'] = self.test_player_id
        res = self.client.post('/api/profile/pfp', data={})
        self.assertEqual(res.status_code, 400)

    def test_upload_oversized_file(self):
        with self.client.session_transaction() as sess:
            sess['player_id'] = self.test_player_id
        large_content = b'\x89PNG\r\n\x1a\n' + b'0' * (2 * 1024 * 1024 + 10)
        data = {
            'pfp': (io.BytesIO(large_content), 'large.png')
        }
        res = self.client.post('/api/profile/pfp', data=data, content_type='multipart/form-data')
        self.assertEqual(res.status_code, 400)
        self.assertIn('exceeds', res.get_json()['error'])

    def test_upload_invalid_signature(self):
        with self.client.session_transaction() as sess:
            sess['player_id'] = self.test_player_id
        fake_txt = b'This is plain text and not an image.'
        data = {
            'pfp': (io.BytesIO(fake_txt), 'spoofed.png')
        }
        res = self.client.post('/api/profile/pfp', data=data, content_type='multipart/form-data')
        self.assertEqual(res.status_code, 400)
        self.assertIn('signature', res.get_json()['error'])

    def test_upload_valid_png_and_strict_extension(self):
        with self.client.session_transaction() as sess:
            sess['player_id'] = self.test_player_id
        png_magic = b'\x89PNG\r\n\x1a\n' + b'\x00' * 50
        data = {
            'pfp': (io.BytesIO(png_magic), 'arbitrary_name.xyz')
        }
        res = self.client.post('/api/profile/pfp', data=data, content_type='multipart/form-data')
        self.assertEqual(res.status_code, 200)
        json_data = res.get_json()
        self.assertTrue(json_data.get('success'))
        pfp_url = json_data.get('pfp_url')
        self.assertTrue(pfp_url.endswith('.png'))

        player = db_helper.get_player_by_id(self.test_player_id)
        saved_rel = player.get('pfp_path')
        self.assertTrue(saved_rel.endswith('.png'))
        saved_abs = os.path.join(app.static_folder, saved_rel)
        self.created_files.append(saved_abs)
        self.assertTrue(os.path.isfile(saved_abs))

    def test_upload_valid_jpeg(self):
        with self.client.session_transaction() as sess:
            sess['player_id'] = self.test_player_id
        jpeg_magic = b'\xff\xd8\xff\xe0' + b'\x00' * 50
        data = {
            'pfp': (io.BytesIO(jpeg_magic), 'my_photo.jpg')
        }
        res = self.client.post('/api/profile/pfp', data=data, content_type='multipart/form-data')
        self.assertEqual(res.status_code, 200)
        json_data = res.get_json()
        self.assertTrue(json_data.get('pfp_url').endswith('.jpg'))
        saved_abs = os.path.join(app.static_folder, db_helper.get_player_by_id(self.test_player_id)['pfp_path'])
        self.created_files.append(saved_abs)
        self.assertTrue(os.path.isfile(saved_abs))

    def test_upload_valid_webp(self):
        with self.client.session_transaction() as sess:
            sess['player_id'] = self.test_player_id
        webp_magic = b'RIFF\x20\x00\x00\x00WEBPVP8 ' + b'\x00' * 30
        data = {
            'pfp': (io.BytesIO(webp_magic), 'photo.webp')
        }
        res = self.client.post('/api/profile/pfp', data=data, content_type='multipart/form-data')
        self.assertEqual(res.status_code, 200)
        json_data = res.get_json()
        self.assertTrue(json_data.get('pfp_url').endswith('.webp'))
        saved_abs = os.path.join(app.static_folder, db_helper.get_player_by_id(self.test_player_id)['pfp_path'])
        self.created_files.append(saved_abs)
        self.assertTrue(os.path.isfile(saved_abs))

    def test_old_file_cleanup_defensive(self):
        with self.client.session_transaction() as sess:
            sess['player_id'] = self.test_player_id
        png_1 = b'\x89PNG\r\n\x1a\n' + b'file_one'
        res1 = self.client.post('/api/profile/pfp', data={'pfp': (io.BytesIO(png_1), 'f1.png')}, content_type='multipart/form-data')
        self.assertEqual(res1.status_code, 200)
        first_rel = db_helper.get_player_by_id(self.test_player_id)['pfp_path']
        first_abs = os.path.join(app.static_folder, first_rel)
        self.assertTrue(os.path.isfile(first_abs))

        png_2 = b'\x89PNG\r\n\x1a\n' + b'file_two'
        res2 = self.client.post('/api/profile/pfp', data={'pfp': (io.BytesIO(png_2), 'f2.png')}, content_type='multipart/form-data')
        self.assertEqual(res2.status_code, 200)
        second_rel = db_helper.get_player_by_id(self.test_player_id)['pfp_path']
        second_abs = os.path.join(app.static_folder, second_rel)
        self.created_files.append(second_abs)

        self.assertFalse(os.path.isfile(first_abs))
        self.assertTrue(os.path.isfile(second_abs))

    def test_css_telemetry_3x3_grid_rule(self):
        css_path = os.path.join(app.static_folder, 'css', 'global.css')
        with open(css_path, 'r', encoding='utf-8') as f:
            content = f.read()
        self.assertIn('.profile-telemetry-grid', content)
        self.assertIn('repeat(3, 1fr)', content)

    def test_profile_and_home_templates(self):
        prof_path = os.path.join(os.path.dirname(__file__), '..', 'templates', 'profile.html')
        with open(prof_path, 'r', encoding='utf-8') as f:
            prof_html = f.read()
        self.assertIn('id="pfpFileInput"', prof_html)
        self.assertIn('id="profileAvatarWrapper"', prof_html)
        self.assertIn('id="btnCopyPlayerId"', prof_html)
        self.assertIn('profile-telemetry-grid', prof_html)

        home_path = os.path.join(os.path.dirname(__file__), '..', 'templates', 'home.html')
        with open(home_path, 'r', encoding='utf-8') as f:
            home_html = f.read()
        self.assertIn('id="homePfpPreview"', home_html)
        self.assertIn('id="dossierCandidatePfp"', home_html)

if __name__ == '__main__':
    unittest.main()
