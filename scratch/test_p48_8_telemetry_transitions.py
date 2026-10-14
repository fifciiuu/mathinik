import os
import unittest

class TestBatchP488TelemetryTransitions(unittest.TestCase):
    def setUp(self):
        self.base_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))

    def _read_file(self, rel_path):
        full_path = os.path.join(self.base_dir, rel_path)
        with open(full_path, "r", encoding="utf-8") as f:
            return f.read()

    def test_codex_inspect_badge_capsules(self):
        components_css = self._read_file("static/css/components.css")
        self.assertIn(".badge-capsule", components_css)
        self.assertIn("border-radius: 9999px", components_css)
        self.assertIn("padding: 3px 8px", components_css)
        self.assertIn("font-size: 11px", components_css)
        self.assertIn("display: inline-flex", components_css)
        self.assertIn("align-items: center", components_css)
        self.assertIn("justify-content: center", components_css)

        codex_html = self._read_file("templates/codex.html")
        self.assertIn(".codex-inspect-badges", codex_html)
        self.assertIn("gap: 8px", codex_html)
        self.assertIn(".codex-inspect-badges .badge-capsule", codex_html)
        self.assertIn("height: 22px", codex_html)
        self.assertIn('class="badge-capsule"', codex_html)

    def test_profile_radar_compact_geometry(self):
        global_js = self._read_file("static/js/global.js")
        self.assertIn("isCompact ? 56 : 105", global_js)
        self.assertIn("isCompact ? 78 : R_max + 18", global_js)
        self.assertIn('"0 0 240 240"', global_js)
        self.assertIn("isCompact ? 120 : 230", global_js)
        self.assertIn("isCompact ? 120 : 155", global_js)

        cx, cy, r_label = 120, 120, 78
        top_y = cy - r_label
        bottom_y = cy + r_label
        self.assertGreaterEqual(top_y, 40)
        self.assertLessEqual(bottom_y, 240 - 40)

        profile_html = self._read_file("templates/profile.html")
        self.assertIn(".transcript-radar-view", profile_html)
        self.assertIn("max-height: 230px", profile_html)
        self.assertIn("min-height: 220px", profile_html)

    def test_career_telemetry_single_source_of_truth(self):
        db_helper = self._read_file("db_helper.py")
        self.assertIn("p_dict['total_runs']", db_helper)
        self.assertIn("p_dict['pinnacle_clears']", db_helper)
        self.assertIn("p_dict['highest_round']", db_helper)
        self.assertIn("'forfeit_count': 0", db_helper)

        app_py = self._read_file("app.py")
        self.assertIn("'total_runs': 0", app_py)
        self.assertIn("'pinnacle_clears': 0", app_py)
        self.assertIn("'highest_round': 1", app_py)

        profile_html = self._read_file("templates/profile.html")
        self.assertIn("stats.player.total_runs or 0", profile_html)
        self.assertIn("stats.player.pinnacle_clears or 0", profile_html)
        self.assertIn("stats.player.highest_round or 1", profile_html)
        self.assertIn("stats.career.forfeit_count or 0", profile_html)

    def test_forfeit_tracking_pipeline(self):
        storage_js = self._read_file("static/js/core/storage_manager.js")
        self.assertIn('runData.outcome === "FORFEIT"', storage_js)
        self.assertIn("store.run.forfeitCount = (store.run.forfeitCount || 0) + 1", storage_js)
        self.assertIn("store.run.withdrawals = store.run.forfeitCount", storage_js)

        global_js = self._read_file("static/js/global.js")
        self.assertIn('runSummary.outcome === "FORFEIT"', global_js)
        self.assertIn("career.forfeits = (career.forfeits || 0) + 1", global_js)
        self.assertIn("career.withdrawals = (career.withdrawals || 0) + 1", global_js)
        self.assertIn("SM.recordRun(runSummary)", global_js)

    def test_centralized_curtain_controller(self):
        base_html = self._read_file("templates/base.html")
        self.assertIn("window.navigateWithCurtain = function", base_html)
        self.assertIn("sessionStorage.setItem(\"curtainPending\", \"true\")", base_html)
        self.assertIn("curtain.classList.add(\"active\")", base_html)

        briefing_content = self._read_file("templates/briefing.html") + self._read_file("static/js/briefing.js")
        self.assertIn("window.navigateWithCurtain(targetUrl, \"briefingCurtain\")", briefing_content)

        debrief_js = self._read_file("static/js/ui/debrief_controller.js")
        self.assertIn("window.navigateWithCurtain(url, \"debriefCurtain\")", debrief_js)

    def test_debrief_ledger_box_model(self):
        debrief_css = self._read_file("static/css/debrief.css")
        self.assertIn("flex: 0 0 35%", debrief_css)
        self.assertIn("max-width: 35%", debrief_css)
        self.assertIn("flex: 1 1 0", debrief_css)
        self.assertIn("max-width: 100%", debrief_css)
        self.assertIn("font-size: 0.65rem", debrief_css)
        self.assertIn("letter-spacing: 0.02em", debrief_css)

if __name__ == "__main__":
    unittest.main()
