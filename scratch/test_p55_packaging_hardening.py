import unittest
import os
import sys
import re

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from app import app
import scratch.build_static_dist as builder

class TestP55PackagingHardening(unittest.TestCase):
    def setUp(self):
        self.app = app
        self.app.config['TESTING'] = True
        self.client = self.app.test_client()

    def tearDown(self):
        if os.path.exists('dist'):
            if os.name == 'nt':
                os.system('rmdir /s /q dist >nul 2>&1')
            else:
                import shutil
                shutil.rmtree('dist', ignore_errors=True)

    def test_01_csp_security_headers(self):
        response = self.client.get('/')
        self.assertEqual(response.status_code, 200)
        self.assertIn('Content-Security-Policy', response.headers)
        csp = response.headers.get('Content-Security-Policy', '')
        self.assertIn("default-src 'self'", csp)
        self.assertEqual(response.headers.get('X-Content-Type-Options'), 'nosniff')
        self.assertEqual(response.headers.get('X-Frame-Options'), 'SAMEORIGIN')

    def test_02_battle_main_sanitization_helper(self):
        js_path = os.path.join('static', 'js', 'battle_main.js')
        with open(js_path, 'r', encoding='utf-8') as f:
            code = f.read()
        self.assertIn('getSanitizedConfig()', code)
        self.assertIn('sanitize', code)

    def test_03_static_dist_compilation(self):
        dist_dir = builder.build_dist()
        self.assertTrue(os.path.exists(dist_dir))

        expected_files = [
            'index.html',
            'battle.html',
            'briefing.html',
            'debrief.html',
            'pvp.html',
            'tutorial.html',
            'codex.html'
        ]
        for ef in expected_files:
            fpath = os.path.join(dist_dir, ef)
            with open(fpath, encoding='utf-8') as f:
                content = f.read()
            self.assertNotIn('{% block', content)
            self.assertNotIn('url_for(', content)

    def test_04_zero_comments_in_p55_files(self):
        files_to_check = [
            os.path.join('scratch', 'build_static_dist.py'),
            os.path.join('scratch', 'test_p55_packaging_hardening.py')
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
            pattern = rf'\x23.*|' + base_pattern
            comments = re.findall(pattern, content)
            self.assertEqual(len(comments), 0, f"Found comments in {fpath}: {comments}")

if __name__ == '__main__':
    unittest.main()
