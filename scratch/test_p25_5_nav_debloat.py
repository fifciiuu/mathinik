import os
import re
import unittest

class TestP255NavDebloat(unittest.TestCase):
    def test_nav_debloat_and_skeletons(self):
        base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        h = chr(35)

        app_py = open(os.path.join(base_dir, "app.py"), encoding="utf-8").read()
        self.assertIn("app.config['TEMPLATES_AUTO_RELOAD'] = True", app_py)
        self.assertIn("app.config['SEND_FILE_MAX_AGE_DEFAULT'] = 0", app_py)
        self.assertIn("debug=True, use_reloader=True", app_py)

        global_css = open(os.path.join(base_dir, "static/css/global.css"), encoding="utf-8").read()
        self.assertIn(".nav-close-btn", global_css)
        self.assertTrue("width: 36px;" in global_css and "height: 36px;" in global_css)
        self.assertIn(h + "f43f5e", global_css)
        self.assertIn("@keyframes skeletonShimmer", global_css)
        self.assertIn(".titan-skeleton-card", global_css)
        self.assertIn(".skeleton-avatar", global_css)
        self.assertIn(".skeleton-line-title", global_css)
        self.assertIn(".skeleton-line-meta", global_css)

        global_js = open(os.path.join(base_dir, "static/js/global.js"), encoding="utf-8").read()
        self.assertIn('e.key === "Escape"', global_js)
        self.assertTrue('p === "/codex"' in global_js or 'path === "/codex"' in global_js)
        self.assertTrue('p === "/profile"' in global_js or 'path === "/profile"' in global_js)

        codex_html = open(os.path.join(base_dir, "templates/codex.html"), encoding="utf-8").read()
        self.assertIn('id="btnCodexSettings"', codex_html)
        self.assertIn('id="btnCodexHome"', codex_html)
        self.assertIn('class="nav-close-btn"', codex_html)
        self.assertNotIn("HOME ARENA", codex_html)
        self.assertNotIn("Official Academy Compendium", codex_html)
        clean_codex = codex_html.replace(" ", "").replace("\n", "")
        self.assertTrue(">TITANS<" in clean_codex or ">OPPONENTS<" in clean_codex)
        self.assertTrue(">DISCIPLINES<" in clean_codex or ">MAJORS<" in clean_codex)
        self.assertTrue('id="titansList"' in codex_html or 'id="opponentsList"' in codex_html)

        profile_html = open(os.path.join(base_dir, "templates/profile.html"), encoding="utf-8").read()
        self.assertIn('id="btnProfileSettings"', profile_html)
        self.assertIn('id="btnProfileHome"', profile_html)
        self.assertIn('class="nav-close-btn"', profile_html)
        self.assertNotIn("HOME ARENA", profile_html)

        lb_path = os.path.join(base_dir, "templates/leaderboard.html")
        if os.path.exists(lb_path):
            lb_html = open(lb_path, encoding="utf-8").read()
            self.assertIn('id="btnLeaderboardSettings"', lb_html)
            self.assertIn('id="btnLeaderboardHome"', lb_html)

        home_html = open(os.path.join(base_dir, "templates/home.html"), encoding="utf-8").read()
        self.assertNotIn("ALL MAJORS (27)", home_html)
        self.assertNotIn("MELEE BRAWLERS (9)", home_html)
        self.assertNotIn("RANGED CASTERS (9)", home_html)
        self.assertNotIn("HYBRID LOADOUTS (9)", home_html)

if __name__ == "__main__":
    unittest.main()
