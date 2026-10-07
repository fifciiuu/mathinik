import os
import unittest

class TestP486BCurtainDebrief(unittest.TestCase):
    def setUp(self):
        self.base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

    def _read_file(self, rel_path):
        full_path = os.path.join(self.base_dir, rel_path)
        with open(full_path, "r", encoding="utf-8") as f:
            return f.read()

    def test_base_html_inline_cursor_and_curtain_guard(self):
        content = self._read_file("templates/base.html")
        self.assertIn("inlineCursorStyle", content)
        self.assertIn("data:image/svg+xml", content)
        self.assertIn("%2338bdf8", content)
        self.assertIn("%23f59e0b", content)
        self.assertIn("curtainPending", content)
        self.assertIn("curtainEarlyStyle", content)
        self.assertIn("dismissCurtains", content)
        self.assertIn("500", content)
        self.assertIn("cursor_fx.js", content)

    def test_cursor_fx_controller_module(self):
        content = self._read_file("static/js/ui/cursor_fx.js")
        self.assertIn("CursorFxController", content)
        self.assertIn("cursor-press-ring", content)
        self.assertIn("cursor-trail-mote", content)
        self.assertIn("mousedown", content)
        self.assertIn("mousemove", content)
        self.assertIn("touchstart", content)
        self.assertIn("touchmove", content)
        self.assertIn("cursor-fx-on", content)

    def test_debrief_html_locked_structure(self):
        content = self._read_file("templates/debrief.html")
        self.assertIn("debrief-viewport", content)
        self.assertIn("RETURN TO CAMPUS", content)
        self.assertIn("RESTART GAUNTLET", content)
        self.assertNotIn("OFFICIAL ENROLLMENT AVAILABLE", content)
        self.assertNotIn("Oct 7, 2026", content)
        self.assertIn("candidate-summary-card", content)
        self.assertIn('id="debriefEnemyName"', content)
        self.assertIn('id="debriefRealmChip"', content)
        self.assertIn("radar-split-container", content)
        self.assertIn('id="radarChartContainer"', content)
        self.assertIn('id="radarTelemetryLedger"', content)
        self.assertIn('id="transcriptOperationsGrid"', content)
        self.assertIn("PERFORMANCE", content)
        self.assertIn('id="debriefPerkCollection"', content)
        self.assertIn('id="debriefPerksTotalCount"', content)
        self.assertIn('id="perkCollectionBody"', content)

    def test_debrief_css_styles_and_scrolling(self):
        content = self._read_file("static/css/debrief.css")
        self.assertIn("100dvh", content)
        self.assertIn("overflow: hidden", content)
        self.assertIn(".candidate-enemy-chip", content)
        self.assertIn(".candidate-realm-chip.realm-overworld", content)
        self.assertIn(".candidate-realm-chip.realm-nethercore", content)
        self.assertIn(".radar-split-container", content)
        self.assertIn(".radar-split-left", content)
        self.assertIn(".radar-split-right", content)
        self.assertIn(".perk-collection-body", content)
        self.assertIn("max-height: 250px", content)
        self.assertIn("overflow-y: auto", content)
        self.assertIn("pulseBeamFlow", content)
        self.assertIn(".standalone-perks-grid", content)

    def test_debrief_controller_mathematical_radar(self):
        content = self._read_file("static/js/ui/debrief_controller.js")
        self.assertIn("Addition", content)
        self.assertIn("Subtraction", content)
        self.assertIn("Multiplication", content)
        self.assertIn("Division", content)
        self.assertIn("Fraction", content)
        self.assertIn("Modulo", content)
        self.assertIn("Terminal Encounter Pace", content)
        self.assertNotIn("Final Standard Split", content)
        self.assertIn("hydratePerkCollection", content)
        self.assertIn("debriefPerksTotalCount", content)
        self.assertIn("perkSectionSets", content)
        self.assertIn("perkSectionAvatar", content)
        self.assertIn("perkSectionStandalone", content)

if __name__ == "__main__":
    unittest.main()

