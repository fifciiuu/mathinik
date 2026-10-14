import os
import re
import unittest

class TestP295ProfilePolish(unittest.TestCase):
    def test_profile_polish(self):
        with open("templates/profile.html", encoding="utf-8") as f:
            profile_html = f.read()
        with open("templates/codex.html", encoding="utf-8") as f:
            codex_html = f.read()
        with open("static/css/global.css", encoding="utf-8") as f:
            global_css = f.read()
        with open("static/js/global.js", encoding="utf-8") as f:
            global_js = f.read()

        self.assertNotIn("<span>SETTINGS</span>", profile_html)
        self.assertNotIn("<span>SETTINGS</span>", codex_html)

        self.assertIn('id="btnProfileSettings"', profile_html)
        self.assertIn('id="btnCodexSettings"', codex_html)

        self.assertIn("nav-settings-btn", profile_html)
        self.assertIn("nav-settings-btn", codex_html)

        self.assertNotIn("Career Exam Analytics", profile_html)
        self.assertNotIn("Cumulative Academic Records", profile_html)

        self.assertIn("CAREER TELEMETRY", profile_html)
        self.assertIn(">Withdrawals<", profile_html)

        self.assertIn('id="btnTabHonors"', profile_html)
        self.assertIn('id="btnTabRecent"', profile_html)
        self.assertIn('id="honorsTable"', profile_html)
        self.assertIn('id="recentTable"', profile_html)
        self.assertTrue('class="history-table hidden"' in profile_html or 'class="history-table  hidden"' in profile_html)

        self.assertIn("max-width: 1060px", profile_html)
        self.assertIn(".nav-settings-btn", global_css)
        self.assertIn("display: none !important", global_css)
        self.assertIn(".history-tab-group", global_css)
        self.assertIn(".history-tables-wrap", global_css)
        self.assertIn(".history-table", global_css)

        self.assertIn("btnTabHonors.addEventListener", global_js)
        self.assertIn("btnTabRecent.addEventListener", global_js)

if __name__ == "__main__":
    unittest.main()
