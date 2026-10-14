import unittest
from pathlib import Path

class TestP44bResponsivePortals(unittest.TestCase):
    def setUp(self):
        self.root = Path(__file__).resolve().parent.parent
        self.home_html = (self.root / "templates" / "home.html").read_text(encoding="utf-8")
        self.briefing_html = (self.root / "templates" / "briefing.html").read_text(encoding="utf-8")
        self.codex_html = (self.root / "templates" / "codex.html").read_text(encoding="utf-8")
        lb_html_path = self.root / "templates" / "leaderboard.html"
        self.leaderboard_html = lb_html_path.read_text(encoding="utf-8") if lb_html_path.exists() else ""
        self.profile_html = (self.root / "templates" / "profile.html").read_text(encoding="utf-8")
        self.debrief_html = (self.root / "templates" / "debrief.html").read_text(encoding="utf-8")
        self.base_html = (self.root / "templates" / "base.html").read_text(encoding="utf-8")

        self.home_css = (self.root / "static" / "css" / "home.css").read_text(encoding="utf-8")
        self.briefing_css = (self.root / "static" / "css" / "briefing.css").read_text(encoding="utf-8")
        self.codex_css = (self.root / "static" / "css" / "codex.css").read_text(encoding="utf-8")
        lb_css_path = self.root / "static" / "css" / "leaderboard.css"
        self.leaderboard_css = lb_css_path.read_text(encoding="utf-8") if lb_css_path.exists() else ""
        self.debrief_css = (self.root / "static" / "css" / "debrief.css").read_text(encoding="utf-8")
        self.components_css = (self.root / "static" / "css" / "components.css").read_text(encoding="utf-8")
        self.global_css = (self.root / "static" / "css" / "global.css").read_text(encoding="utf-8")

    def test_route_wide_100dvh_containment(self):
        self.assertIn("100dvh", self.home_css)
        self.assertIn("100dvh", self.briefing_css)
        self.assertIn("100dvh", self.codex_css)
        if self.leaderboard_html:
            self.assertIn("100dvh", self.leaderboard_html)
        self.assertIn("100dvh", self.debrief_css)

    def test_touch_target_ergonomics_min_44px(self):
        self.assertIn("min-width: 44px", self.components_css)
        self.assertIn("min-height: 44px", self.components_css)
        self.assertIn(".nav-action-btn", self.components_css)
        self.assertIn(".nav-btn-icon", self.components_css)
        self.assertIn(".nav-close-btn", self.components_css)
        self.assertIn(".briefing-nav-btn-icon", self.components_css)

        self.assertIn("min-height: 44px", self.home_css)
        self.assertIn("min-height: 44px", self.briefing_css)
        if self.leaderboard_css:
            self.assertIn("min-height: 44px", self.leaderboard_css)
        self.assertIn("min-height: 44px", self.debrief_css)

    def test_codex_master_detail_drilldown_and_widescreen_invariant(self):
        self.assertIn('id="btnCodexBackToRoster"', self.codex_html)
        self.assertIn('class="btn-codex-back"', self.codex_html)
        self.assertIn('class="codex-detail-nav-bar"', self.codex_html)
        self.assertIn("detail-active", self.codex_html)
        self.assertIn("detail-active", self.codex_css)
        self.assertIn("\x23btnCodexBackToRoster", self.codex_css)

        self.assertIn("@media (min-width: 1025px)", self.codex_css)
        self.assertIn("display: grid !important;", self.codex_css)
        self.assertIn("display: flex !important;", self.codex_css)
        self.assertIn("display: none !important;", self.codex_css)
        self.assertIn("@media (max-width: 1024px)", self.codex_css)

    def test_zero_horizontal_scroll_data_tables(self):
        if self.leaderboard_css:
            self.assertIn("table-layout: fixed", self.leaderboard_css)
            self.assertIn(".col-date", self.leaderboard_css)
            self.assertIn(".col-syllabus", self.leaderboard_css)
        if self.leaderboard_html:
            self.assertIn("table-layout: fixed", self.leaderboard_html)
            self.assertIn('class="col-rank"', self.leaderboard_html)
            self.assertIn('class="col-candidate"', self.leaderboard_html)
            self.assertIn('class="col-metric"', self.leaderboard_html)
        self.assertIn("table-layout: fixed", self.profile_html)
        self.assertIn(".col-date", self.profile_html)
        self.assertIn(".col-realm", self.profile_html)
        self.assertIn('class="col-realm"', self.profile_html)
        self.assertIn('class="col-round"', self.profile_html)

    def test_briefing_dock_permanently_anchored(self):
        self.assertIn('class="briefing-bottom-dock briefing-dock-footer"', self.briefing_html)
        self.assertIn('id="briefingDock"', self.briefing_html)
        self.assertIn(".briefing-dock-footer", self.briefing_css)
        self.assertIn("position: sticky", self.briefing_css)
        self.assertIn("bottom: 0", self.briefing_css)

        self.assertIn('id="dockBtnProceed"', self.briefing_html)
        self.assertIn('id="btnCommenceExam"', self.briefing_html)

    def test_settings_modal_touch_scrollable_nav(self):
        self.assertIn("overflow-x: auto", self.global_css)
        self.assertIn("flex-wrap: nowrap", self.global_css)
        self.assertIn("min-height: 44px", self.global_css)
        self.assertIn(".settings-tab-nav", self.global_css)
        self.assertIn(".settings-tab-btn", self.global_css)

    def test_debrief_radar_and_telemetry_scaling(self):
        self.assertTrue("clamp(" in self.debrief_css or "max-width: 38%" in self.debrief_css)
        self.assertIn("@media (max-width: 600px)", self.debrief_css)
        self.assertIn("@media (max-height: 600px) and (orientation: landscape)", self.debrief_css)

if __name__ == "__main__":
    unittest.main()
