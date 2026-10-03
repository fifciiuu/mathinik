import unittest
import os
import re

class TestP471ArenaLifecycle(unittest.TestCase):
    def setUp(self):
        self.root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        self.global_js_path = os.path.join(self.root, "static", "js", "global.js")
        self.battle_css_path = os.path.join(self.root, "static", "css", "battle.css")
        self.battle_html_path = os.path.join(self.root, "templates", "battle.html")

        with open(self.global_js_path, "r", encoding="utf-8") as f:
            self.global_js = f.read()
        with open(self.battle_css_path, "r", encoding="utf-8") as f:
            self.battle_css = f.read()
        with open(self.battle_html_path, "r", encoding="utf-8") as f:
            self.battle_html = f.read()

    def test_bind_ui_events_defensive_guards(self):
        self.assertIn("if (dom.btnRestartRun)", self.global_js)
        self.assertIn("if (dom.btnVerbReroll)", self.global_js)
        self.assertIn("if (dom.btnVerbSkip)", self.global_js)
        self.assertIn("if (dom.answerForm)", self.global_js)
        self.assertIn("if (dom.answerInput)", self.global_js)
        self.assertIn("if (dom.container)", self.global_js)
        self.assertIn("if (dom.btnScratchDraw)", self.global_js)
        self.assertIn("if (dom.btnScratchErase)", self.global_js)
        self.assertIn("if (dom.btnScratchClear)", self.global_js)

    def test_bind_ui_events_callsite_safeguard(self):
        pattern = r"try\s*\{\s*bindUiEvents\(\);\s*\}\s*catch\s*\(\w+\)"
        match = re.search(pattern, self.global_js)
        self.assertIsNotNone(match, "bindUiEvents must be wrapped in try/catch at callsite")

    def test_mobile_landscape_pointer_coarse_bifurcation(self):
        self.assertIn(
            "@media (pointer: coarse) and (orientation: landscape),\n  (pointer: coarse) and (max-height: 600px) and (orientation: landscape)",
            self.battle_css
        )
        self.assertIn("flex: 0 0 58%;", self.battle_css)
        self.assertIn("flex: 0 0 calc(42% - 8px);", self.battle_css)

    def test_desktop_pointer_fine_widescreen_scale(self):
        self.assertIn("@media (pointer: fine)", self.battle_css)
        self.assertIn("max-width: 1440px;", self.battle_css)
        self.assertIn("display: none !important;", self.battle_css)
        self.assertIn("max-width: 640px;", self.battle_css)

    def test_battle_arena_layout_desktop_stacked_flex(self):
        fine_block = self.battle_css[self.battle_css.find("@media (pointer: fine)"):]
        self.assertIn("flex-direction: column;", fine_block)
        self.assertIn(".combat-theater-col", fine_block)
        self.assertIn(".arithmetic-cockpit-col", fine_block)

if __name__ == "__main__":
    unittest.main()
