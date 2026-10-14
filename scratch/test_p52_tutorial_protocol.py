import unittest
import os
import sys
import re

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from app import app

class TestP52TutorialProtocol(unittest.TestCase):
    def setUp(self):
        self.app = app
        self.app.config['TESTING'] = True
        self.client = self.app.test_client()

    def test_01_tutorial_route_renders_correctly(self):
        response = self.client.get('/tutorial')
        self.assertEqual(response.status_code, 200)
        html = response.get_data(as_text=True)
        self.assertIn('MATRICULATION PROTOCOL', html)
        self.assertIn('tutEquation', html)
        self.assertIn('tutInput', html)
        self.assertIn('tutKeypad', html)
        self.assertIn('tutEnemyComposureVal', html)
        self.assertIn('tutorial_controller.js', html)

    def test_02_hp_safety_floor_invariant(self):
        js_path = os.path.join('static', 'js', 'controllers', 'tutorial_controller.js')
        self.assertTrue(os.path.exists(js_path))
        with open(js_path, 'r', encoding='utf-8') as f:
            js_code = f.read()
        self.assertIn('Math.max(1,', js_code)

    def test_03_mechanics_curriculum_coverage(self):
        js_path = os.path.join('static', 'js', 'controllers', 'tutorial_controller.js')
        with open(js_path, 'r', encoding='utf-8') as f:
            js_code = f.read()
        self.assertIn('SPEED ZONES', js_code)
        self.assertIn('DOT FUSIONS', js_code)
        self.assertIn('COMPOSURE BREAK', js_code)
        self.assertIn('FAST-SOLVE CRIT', js_code)

    def test_04_no_comments_in_tutorial_files(self):
        files_to_check = [
            os.path.join('templates', 'tutorial.html'),
            os.path.join('static', 'js', 'controllers', 'tutorial_controller.js'),
            os.path.join('scratch', 'test_p52_tutorial_protocol.py')
        ]
        for fpath in files_to_check:
            with open(fpath, 'r', encoding='utf-8') as f:
                content = f.read()
            c_slash = chr(47) + chr(47)
            c_star_start = chr(47) + chr(42)
            c_star_end = chr(42) + chr(47)
            c_html_start = chr(60) + chr(33) + chr(45) + chr(45)
            c_html_end = chr(45) + chr(45) + chr(62)
            pattern = rf'{re.escape(c_html_start)}[\s\S]*?{re.escape(c_html_end)}|{re.escape(c_slash)}.*|{re.escape(c_star_start)}[\s\S]*?{re.escape(c_star_end)}'
            if fpath.endswith('.py'):
                pattern = rf'\x23.*|' + pattern
            comments = re.findall(pattern, content)
            self.assertEqual(len(comments), 0, f"Found comments in {fpath}: {comments}")

if __name__ == '__main__':
    unittest.main()
