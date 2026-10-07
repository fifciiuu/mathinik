import os
import unittest

class TestP486CDebriefRefinements(unittest.TestCase):
    def setUp(self):
        self.base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

    def _read_file(self, rel_path):
        full_path = os.path.join(self.base_dir, rel_path)
        with open(full_path, "r", encoding="utf-8") as f:
            return f.read()

    def test_curtain_parity_and_reflow_handshake(self):
        base_html = self._read_file("templates/base.html")
        self.assertIn("350", base_html)
        self.assertIn("curtainPending", base_html)
        self.assertIn("curtainEarlyStyle", base_html)
        self.assertIn("500", base_html)

        debrief_js = self._read_file("static/js/ui/debrief_controller.js")
        self.assertIn('curtain.style.display = "block"', debrief_js)
        self.assertIn('curtain.style.pointerEvents = "auto"', debrief_js)
        self.assertIn("void curtain.offsetHeight", debrief_js)
        self.assertIn('curtain.classList.remove("curtain-revealing")', debrief_js)
        self.assertIn('curtain.classList.add("active")', debrief_js)
        self.assertIn("320", debrief_js)

    def test_academic_radar_svg_geometry_and_container(self):
        debrief_js = self._read_file("static/js/ui/debrief_controller.js")
        self.assertIn('options.cx || 160', debrief_js)
        self.assertIn('options.cy || 160', debrief_js)
        self.assertIn('options.radius || 110', debrief_js)
        self.assertIn('options.labelRadius || 135', debrief_js)
        self.assertIn('options.viewBox || "0 0 320 320"', debrief_js)

        debrief_css = self._read_file("static/css/debrief.css")
        self.assertIn(".radar-chart-svg", debrief_css)
        self.assertIn("max-height: 240px", debrief_css)
        self.assertIn(".radar-split-left", debrief_css)

    def test_operations_grid_typography_and_truncation(self):
        debrief_css = self._read_file("static/css/debrief.css")
        self.assertIn(".transcript-op-title", debrief_css)
        self.assertIn("font-size: 0.68rem", debrief_css)
        self.assertIn("letter-spacing: 0.01em", debrief_css)
        self.assertIn("white-space: nowrap", debrief_css)
        self.assertIn("overflow: hidden", debrief_css)
        self.assertIn("text-overflow: ellipsis", debrief_css)
        self.assertIn("padding: 5px 3px", debrief_css)

    def test_candidate_summary_status_and_difficulty_hues(self):
        debrief_html = self._read_file("templates/debrief.html")
        self.assertIn('id="debriefDifficultyChip"', debrief_html)
        self.assertIn('id="debriefCauseChip"', debrief_html)
        self.assertIn('id="debriefEnemyName"', debrief_html)
        self.assertIn("header-pill-tag", debrief_html)

        debrief_css = self._read_file("static/css/debrief.css")
        self.assertIn(".candidate-difficulty-chip.diff-easy", debrief_css)
        self.assertIn(".candidate-difficulty-chip.diff-medium", debrief_css)
        self.assertIn(".candidate-difficulty-chip.diff-hard", debrief_css)
        self.assertIn(".candidate-difficulty-chip.diff-nightmare", debrief_css)
        self.assertIn(".candidate-status-chip.status-graduate", debrief_css)
        self.assertIn(".candidate-status-chip.status-failed", debrief_css)
        self.assertIn(".header-pill-tag", debrief_css)

        debrief_js = self._read_file("static/js/ui/debrief_controller.js")
        self.assertIn("GRADUATE", debrief_js)
        self.assertIn("FAILED", debrief_js)
        self.assertIn("status-graduate", debrief_js)
        self.assertIn("status-failed", debrief_js)
        self.assertIn("diff-easy", debrief_js)
        self.assertIn("diff-hard", debrief_js)
        self.assertIn("diff-nightmare", debrief_js)

    def test_hierarchical_relic_mesh_structure_and_styling(self):
        debrief_html = self._read_file("templates/debrief.html")
        self.assertIn('id="perkSectionBossRelics"', debrief_html)
        self.assertIn('id="perkSectionSets"', debrief_html)
        self.assertIn('id="perkSectionAvatar"', debrief_html)
        self.assertIn('id="perkSectionStandalone"', debrief_html)

        debrief_css = self._read_file("static/css/debrief.css")
        self.assertIn(".boss-relic-mesh", debrief_css)
        self.assertIn(".boss-relic-row", debrief_css)
        self.assertIn(".boss-relic-pill", debrief_css)
        self.assertIn(".boss-relic-pill.boss-defeated", debrief_css)
        self.assertIn(".boss-relic-pill.boss-undefeated", debrief_css)
        self.assertIn(".boss-relic-bridge.bridge-defeated-defeated", debrief_css)
        self.assertIn(".boss-relic-bridge.bridge-defeated-undefeated", debrief_css)
        self.assertIn(".boss-relic-bridge.bridge-undefeated-undefeated", debrief_css)
        self.assertIn(".relic-set-row", debrief_css)
        self.assertIn(".relic-slot-pill", debrief_css)
        self.assertIn(".relic-slot-bridge", debrief_css)
        self.assertIn(".standalone-perk-pill", debrief_css)

        debrief_js = self._read_file("static/js/ui/debrief_controller.js")
        self.assertIn("Pythagoras", debrief_js)
        self.assertIn("Einstein", debrief_js)
        self.assertIn("Babbage", debrief_js)
        self.assertIn("Turing", debrief_js)
        self.assertIn("boss-relic-mesh", debrief_js)
        self.assertIn("boss-relic-pill", debrief_js)
        self.assertIn("relic-slot-pill", debrief_js)
        self.assertIn("standalone-perk-pill", debrief_js)
        self.assertIn("PERKS", debrief_js)

if __name__ == "__main__":
    unittest.main()

