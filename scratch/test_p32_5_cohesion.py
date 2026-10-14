import os
import re
import sys
import subprocess
import unittest

class TestP325Cohesion(unittest.TestCase):
    def test_cohesion(self):
        with open("templates/home.html", "r", encoding="utf-8") as f:
            home_html = f.read()

        self.assertNotIn('id="majorGrid"', home_html)
        self.assertNotIn('class="major-card"', home_html)
        self.assertIn('id="cardLastRunDebrief"', home_html)
        self.assertIn('id="cardModeSelection"', home_html)
        self.assertIn('REPORT FOR BRIEFING', home_html)
        self.assertIn('mathinik_last_run', home_html)
        self.assertIn('GeometryFactory.getMajorSvg', home_html)

        with open("templates/briefing.html", "r", encoding="utf-8") as f:
            briefing_html = f.read()
        briefing_js_path = os.path.join("static", "js", "briefing.js")
        briefing_content = briefing_html
        if os.path.exists(briefing_js_path):
            with open(briefing_js_path, "r", encoding="utf-8") as f:
                briefing_content += f.read()

        if "R01 STARTER" in briefing_content:
            self.assertIn('data-round="1"', briefing_content)
            self.assertIn('R01 STARTER', briefing_content)
            self.assertIn('R05 MINIBOSS', briefing_content)
            self.assertIn('R10 BOSS', briefing_content)
            self.assertIn('R15 MINIBOSS', briefing_content)
            self.assertIn('R20 BOSS', briefing_content)
            self.assertIn('R25 MINIBOSS', briefing_content)
            self.assertIn('R30 TITAN', briefing_content)
        self.assertTrue('GeometryFactory.getMajorSvg' in briefing_content or 'GeometryFactory.renderHumanoidCharacter' in briefing_content)

        with open("templates/codex.html", "r", encoding="utf-8") as f:
            codex_html = f.read()

        self.assertIn('id="tabCodexManual"', codex_html)
        self.assertIn('id="codexManualViewport"', codex_html)
        self.assertIn('data-subtab="AV"', codex_html)
        self.assertIn('data-subtab="SOLVE"', codex_html)
        self.assertIn('data-subtab="STATS"', codex_html)
        self.assertIn('data-subtab="AFFLICTIONS"', codex_html)
        self.assertIn('data-subtab="CURRICULUM"', codex_html)
        self.assertNotIn('\U0001F512', codex_html)

        with open("static/css/global.css", "r", encoding="utf-8") as f:
            global_css = f.read()

        self.assertIn('--shell-max-width: 1060px', global_css)
        self.assertIn('.nav-settings-btn', global_css)
        self.assertIn('.nav-close-btn', global_css)

        with open("static/js/global.js", "r", encoding="utf-8") as f:
            global_js = f.read()

        self.assertIn('"DISGRACED"', global_js)
        self.assertIn('"SEPSIS"', global_js)
        self.assertIn('function getStatusDescription(', global_js)
        self.assertIn('mathinik_last_run', global_js)

        with open("static/js/combat_engine.js", "r", encoding="utf-8") as f:
            combat_js = f.read()

        self.assertTrue('target.statuses.find((s) => s.type === "DISGRACED")' in combat_js or 'target.statuses.find(function' in combat_js or '"DISGRACED"' in combat_js)
        self.assertTrue('st.type === "DISGRACED"' in combat_js or 's.type === "DISGRACED"' in combat_js)

if __name__ == "__main__":
    unittest.main()
