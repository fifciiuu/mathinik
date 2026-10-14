import os
import unittest
import re

class TestP4805BriefingOverhaul(unittest.TestCase):
    def setUp(self):
        self.base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

    def _read_file(self, rel_path):
        full_path = os.path.join(self.base_dir, rel_path)
        with open(full_path, "r", encoding="utf-8") as f:
            return f.read()

    def test_obsidian_palette_and_atmosphere(self):
        css = self._read_file("static/css/briefing.css")
        self.assertIn("background-color: \x23070a12;", css)
        self.assertIn("radial-gradient(circle at 50% 35%, rgba(56, 189, 248, 0.10) 0%, transparent 65%)", css)
        self.assertIn(".major-card,\n.major-card-compact", css)
        self.assertIn("background: rgba(15, 23, 42, 0.88);", css)
        self.assertIn("border: 1px solid rgba(255, 255, 255, 0.08);", css)
        self.assertIn("border-color: \x2338bdf8;", css)
        self.assertIn("box-shadow: 0 0 16px rgba(56, 189, 248, 0.35);", css)

    def test_physical_badge_synchronization(self):
        css = self._read_file("static/css/briefing.css")
        self.assertIn(".major-card .badge-dmg-physical", css)
        self.assertIn(".footer-selected-pills .badge-dmg-physical", css)
        self.assertIn("rgba(146, 64, 14, 0.25)", css)
        self.assertIn("\x23b45309", css)
        self.assertIn("\x23fbbf24", css)

    def test_triple_badges_packing(self):
        css = self._read_file("static/css/briefing.css")
        self.assertIn(".has-triple-badges", css)
        self.assertIn("0.50rem", css)
        self.assertIn("1px 3px", css)
        self.assertIn("flex: 1 1 0;", css)
        self.assertIn("min-width: 0;", css)

    def test_inspect_pane_moniker_and_specialty_badge(self):
        html = self._read_file("templates/briefing.html")
        css = self._read_file("static/css/briefing.css")
        js = self._read_file("static/js/briefing.js")

        self.assertIn(".inspect-moniker-pill", css)
        self.assertIn("font-size: 0.72rem;", css)
        self.assertIn("border: 1px solid \x2338bdf8;", css)

        self.assertIn(".badge-specialty-infliction", css)
        self.assertIn('id="briefingSpecialtyBadge"', html)
        self.assertIn('id="showcaseSpecialtyBadge"', html)

        self.assertIn("getSignatureStatusInfo", js)
        self.assertIn("AFFLICTIONS_CATALOG", js)
        self.assertNotIn('cleanKey === "ACCELERATION"', js)
        self.assertNotIn('return { label: "ACCELERATION"', js)

    def test_glassmorphic_ability_capsules(self):
        html = self._read_file("templates/briefing.html")
        css = self._read_file("static/css/briefing.css")

        self.assertIn(".briefing-glass-card", css)
        self.assertIn(".mechanic-passive-tag", css)
        self.assertIn("\x2310b981", css)
        self.assertIn(".mechanic-fastsolve-tag", css)
        self.assertIn("\x23f59e0b", css)

        self.assertIn("mechanic-passive-tag", html)
        self.assertIn("mechanic-fastsolve-tag", html)
        self.assertIn("FAST-SOLVE ABILITY", html)
        self.assertIn("PASSIVE", html)

    def test_viewport_switcher_showcase_and_matrix(self):
        html = self._read_file("templates/briefing.html")
        css = self._read_file("static/css/briefing.css")
        js = self._read_file("static/js/briefing.js")

        self.assertIn('id="briefingViewModeToggle"', html)
        self.assertIn('id="btnViewShowcase"', html)
        self.assertIn('id="btnViewMatrix"', html)
        self.assertIn("js/briefing.js", html)

        self.assertIn(".showcase-stage-left", css)
        self.assertIn("flex: 0 0 58%;", css)
        self.assertIn("max-width: 60%;", css)
        self.assertIn(".showcase-animating", css)

        self.assertIn('id="showcasePedestalQuote"', html)
        self.assertIn(".showcase-pedestal-quote", css)

        self.assertIn('e.key === "ArrowLeft"', js)
        self.assertIn('e.key === "ArrowRight"', js)
        self.assertIn("cycleShowcaseMajor(-1)", js)
        self.assertIn("cycleShowcaseMajor(1)", js)

    def test_deterministic_exam_seed_input(self):
        html = self._read_file("templates/briefing.html")
        js = self._read_file("static/js/briefing.js")
        self.assertIn('id="examSeedInput"', html)
        self.assertIn('id="btnGenerateExamSeed"', html)
        self.assertIn("mathinik_exam_seed", js)
        self.assertIn("seedParam", js)

if __name__ == "__main__":
    unittest.main()
