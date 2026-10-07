import os
import unittest

class TestP486DRadarAlignment(unittest.TestCase):
    def setUp(self):
        self.base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

    def _read_file(self, rel_path):
        full_path = os.path.join(self.base_dir, rel_path)
        with open(full_path, "r", encoding="utf-8") as f:
            return f.read()

    def test_profile_radar_geometry_and_top_clearance(self):
        global_js = self._read_file("static/js/global.js")
        self.assertIn('"0 0 320 340"', global_js)
        self.assertIn("isCompact ? 170 : 155", global_js)
        self.assertIn("isCompact ? 125 : R_max + 18", global_js)
        self.assertIn('dominant-baseline="central"', global_js)

        profile_html = self._read_file("templates/profile.html")
        self.assertIn(".transcript-radar-view", profile_html)
        self.assertIn("overflow: visible", profile_html)
        self.assertIn("min-height: 230px", profile_html)

    def test_debrief_radar_label_unification_and_abbreviations(self):
        debrief_js = self._read_file("static/js/ui/debrief_controller.js")
        self.assertIn('font-size="0.75rem"', debrief_js)
        self.assertIn('font-weight="700"', debrief_js)
        self.assertIn('letter-spacing="0.05em"', debrief_js)
        self.assertIn(">${op}</text>", debrief_js)

        self.assertIn("Addition", debrief_js)
        self.assertIn("Subtraction", debrief_js)
        self.assertIn("Multiplication", debrief_js)
        self.assertIn("Division", debrief_js)
        self.assertIn("Fraction", debrief_js)
        self.assertIn("Modulo", debrief_js)

    def test_debrief_ledger_flex_rebalance_and_card_expansion(self):
        debrief_css = self._read_file("static/css/debrief.css")
        self.assertIn("flex: 0 0 42%", debrief_css)
        self.assertIn("max-width: 42%", debrief_css)
        self.assertIn("flex: 0 0 58%", debrief_css)
        self.assertIn("max-width: 58%", debrief_css)
        self.assertIn("min-height: 250px", debrief_css)
        self.assertIn("gap: 8px 10px", debrief_css)
        self.assertIn("margin-top: 4px", debrief_css)
        self.assertIn("padding: 8px 10px", debrief_css)
        self.assertIn("min-height: 52px", debrief_css)
        self.assertIn("font-size: 0.65rem", debrief_css)
        self.assertIn("letter-spacing: 0.04em", debrief_css)

    def test_debrief_domain_titles_uppercase(self):
        debrief_js = self._read_file("static/js/ui/debrief_controller.js")
        self.assertIn('"ADDITION"', debrief_js)
        self.assertIn('"SUBTRACTION"', debrief_js)
        self.assertIn('"MULTIPLICATION"', debrief_js)
        self.assertIn('"DIVISION"', debrief_js)
        self.assertIn('"FRACTION"', debrief_js)
        self.assertIn('"MODULO"', debrief_js)

if __name__ == "__main__":
    unittest.main()
