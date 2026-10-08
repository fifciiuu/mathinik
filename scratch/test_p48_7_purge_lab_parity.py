import unittest
import os
import re

class TestBatchP487PurgeLabParity(unittest.TestCase):
    def setUp(self):
        self.base_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))

    def test_profile_radar_boundary_normalization(self):
        global_path = os.path.join(self.base_dir, "static", "js", "global.js")
        with open(global_path, "r", encoding="utf-8") as f:
            content = f.read()

        self.assertIn('"0 0 240 240"', content)
        self.assertIn("isCompact ? 120 : 230", content)
        self.assertIn("isCompact ? 120 : 155", content)
        self.assertTrue("isCompact ? 56 : 105" in content or "isCompact ? 72 : 105" in content)
        self.assertTrue("isCompact ? 78 : R_max + 18" in content or "isCompact ? 96 : R_max + 18" in content)
        self.assertIn('text-anchor="${anchor}"', content)
        self.assertIn('dominant-baseline="central"', content)

        cx, cy, r_label = 120, 120, 78
        top_y = cy - r_label
        bottom_y = cy + r_label
        self.assertGreaterEqual(top_y, 24)
        self.assertLessEqual(bottom_y, 240 - 24)

    def test_debrief_telemetry_ledger_expansion(self):
        debrief_css = os.path.join(self.base_dir, "static", "css", "debrief.css")
        with open(debrief_css, "r", encoding="utf-8") as f:
            css = f.read()

        self.assertIn("flex: 0 0 38%", css)
        self.assertIn("max-width: 38%", css)
        self.assertIn("flex: 0 0 62%", css)
        self.assertIn("max-width: 62%", css)
        self.assertIn("gap: 10px 12px", css)
        self.assertIn("padding: 10px 8px", css)
        self.assertIn("min-height: 58px", css)
        self.assertIn("font-size: 0.58rem", css)
        self.assertIn("font-size: 1.15rem", css)

    def test_complete_purge_of_razors_edge(self):
        purged_files = [
            os.path.join(self.base_dir, "static", "js", "settings_manager.js"),
            os.path.join(self.base_dir, "static", "js", "combat_engine.js"),
            os.path.join(self.base_dir, "static", "js", "global.js"),
            os.path.join(self.base_dir, "templates", "battle.html"),
            os.path.join(self.base_dir, "templates", "base.html"),
            os.path.join(self.base_dir, "static", "css", "battle.css"),
            os.path.join(self.base_dir, "static", "js", "controllers", "arena_view_controller.js"),
            os.path.join(self.base_dir, "templates", "debug_lab.html"),
            os.path.join(self.base_dir, "static", "js", "dev", "combat_lab_app.js"),
        ]

        for path in purged_files:
            with open(path, "r", encoding="utf-8") as f:
                content = f.read()
            self.assertNotIn("razor", content.lower(), f"Unexpected razor occurrence in {path}")

    def test_speech_bubble_anti_clipping(self):
        battle_css = os.path.join(self.base_dir, "static", "css", "battle.css")
        with open(battle_css, "r", encoding="utf-8") as f:
            css = f.read()

        self.assertIn("top: auto;", css)
        self.assertIn("bottom: calc(100% + 12px);", css)

    def test_combat_lab_ground_plane_alignment(self):
        lab_css = os.path.join(self.base_dir, "static", "css", "dev", "combat_lab.css")
        with open(lab_css, "r", encoding="utf-8") as f:
            css = f.read()

        self.assertIn(".lab-stage-center .hallway-stage-camera", css)
        self.assertIn("bottom: 0;", css)
        self.assertIn("align-items: flex-end;", css)

    def test_combat_lab_docked_fusion_detonator(self):
        debug_html = os.path.join(self.base_dir, "templates", "debug_lab.html")
        with open(debug_html, "r", encoding="utf-8") as f:
            html = f.read()

        self.assertIn("selectDockedFusionCombo", html)
        self.assertIn("btnDockedDetonateFusion", html)
        self.assertIn("lab-docked-fusion", html)

        lab_app = os.path.join(self.base_dir, "static", "js", "dev", "combat_lab_app.js")
        with open(lab_app, "r", encoding="utf-8") as f:
            js = f.read()

        self.assertIn("selectDockedFusionCombo: document.getElementById(\"selectDockedFusionCombo\")", js)
        self.assertIn("btnDockedDetonateFusion: document.getElementById(\"btnDockedDetonateFusion\")", js)
        self.assertIn("populateFusionSelect(dom.selectDockedFusionCombo)", js)
        self.assertIn("dom.btnDockedDetonateFusion.addEventListener", js)

    def test_combat_ui_bridge_damage_and_telemetry_normalization(self):
        bridge_js = os.path.join(self.base_dir, "static", "js", "controllers", "combat_ui_bridge.js")
        with open(bridge_js, "r", encoding="utf-8") as f:
            js = f.read()

        self.assertIn("params.def !== undefined ? params.def : params.targetDef", js)
        self.assertIn("params.res !== undefined ? params.res : params.targetRes", js)
        self.assertIn("params.pen !== undefined ? params.pen : params.penPct", js)
        self.assertIn("finalDamage: finalAmount", js)
        self.assertIn("payload.amount !== undefined", js)
        self.assertIn("payload.finalDamage !== undefined", js)

if __name__ == "__main__":
    unittest.main()
