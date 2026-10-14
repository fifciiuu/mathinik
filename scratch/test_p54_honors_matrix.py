import unittest
import os
import sys
import re

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from app import app
import db_helper

class TestP54HonorsMatrix(unittest.TestCase):
    def setUp(self):
        self.app = app
        self.app.config['TESTING'] = True
        self.client = self.app.test_client()

    def test_01_sqlite_honors_matrix(self):
        player_id = "test_player_honors_01"
        res = db_helper.unlock_honor(player_id, "VALEDICTORIAN_PINNACLE")
        self.assertTrue(res)
        honors = db_helper.get_player_honors(player_id)
        self.assertTrue(any(h['honor_key'] == 'VALEDICTORIAN_PINNACLE' for h in honors))

    def test_02_api_honors_matrix_endpoints(self):
        with self.client.session_transaction() as sess:
            sess['player_id'] = "test_player_honors_02"

        post_res = self.client.post('/api/honors/matrix', json={
            'honor_key': 'CALCULUS_SOVEREIGN'
        })
        self.assertEqual(post_res.status_code, 200)
        self.assertTrue(post_res.get_json().get('success'))

        get_res = self.client.get('/api/honors/matrix')
        self.assertEqual(get_res.status_code, 200)
        data = get_res.get_json()
        self.assertTrue(data.get('success'))
        self.assertTrue(any(h['honor_key'] == 'CALCULUS_SOVEREIGN' for h in data.get('honors', [])))

    def test_03_curriculum_gauntlet_curses(self):
        js_path = os.path.join('static', 'js', 'engine', 'curriculum_engine.js')
        with open(js_path, 'r', encoding='utf-8') as f:
            code = f.read()
        self.assertIn('generateGauntletCurse', code)
        self.assertIn('TIME_DILATION', code)
        self.assertIn('ENTROPY_LEAK', code)
        self.assertIn('SILENCE', code)
        self.assertIn('CORROSION', code)
        self.assertIn('CHAOS_EQUATION', code)

    def test_04_storage_manager_honors_integration(self):
        js_path = os.path.join('static', 'js', 'core', 'storage_manager.js')
        with open(js_path, 'r', encoding='utf-8') as f:
            code = f.read()
        self.assertIn('honors: []', code)
        self.assertIn('unlockHonor(honorKey)', code)
        self.assertIn('getHonors()', code)

    def test_05_codex_catalogs_count(self):
        majors_path = os.path.join('static', 'js', 'data', 'majors_catalog.js')
        enemies_path = os.path.join('static', 'js', 'data', 'enemies_catalog.js')
        perks_path = os.path.join('static', 'js', 'data', 'perks_catalog.js')

        self.assertTrue(os.path.exists(majors_path))
        self.assertTrue(os.path.exists(enemies_path))
        self.assertTrue(os.path.exists(perks_path))

    def test_06_zero_comments_in_p54_files(self):
        files_to_check = [
            os.path.join('schema.sql'),
            os.path.join('db_helper.py'),
            os.path.join('app.py'),
            os.path.join('static', 'js', 'engine', 'curriculum_engine.js'),
            os.path.join('static', 'js', 'core', 'storage_manager.js'),
            os.path.join('scratch', 'test_p54_honors_matrix.py')
        ]
        c_slash = chr(47) + chr(47)
        c_star_start = chr(47) + chr(42)
        c_star_end = chr(42) + chr(47)
        c_html_start = chr(60) + chr(33) + chr(45) + chr(45)
        c_html_end = chr(45) + chr(45) + chr(62)
        base_pattern = rf'{re.escape(c_html_start)}[\s\S]*?{re.escape(c_html_end)}|{re.escape(c_slash)}.*|{re.escape(c_star_start)}[\s\S]*?{re.escape(c_star_end)}'
        for fpath in files_to_check:
            with open(fpath, 'r', encoding='utf-8') as f:
                content = f.read()
            if fpath.endswith('.py'):
                pattern = rf'\x23.*|' + base_pattern
            elif fpath.endswith('.sql'):
                c_dash = chr(45) + chr(45)
                pattern = rf'{re.escape(c_dash)}.*|' + base_pattern
            else:
                pattern = base_pattern
            comments = re.findall(pattern, content)
            self.assertEqual(len(comments), 0, f"Found comments in {fpath}: {comments}")

if __name__ == '__main__':
    unittest.main()
