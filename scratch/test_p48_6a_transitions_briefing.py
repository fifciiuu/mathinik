import os
import unittest

class TestP486ATransitionsBriefing(unittest.TestCase):
    def setUp(self):
        self.base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

    def _read_file(self, rel_path):
        full_path = os.path.join(self.base_dir, rel_path)
        with open(full_path, "r", encoding="utf-8") as f:
            return f.read()

    def test_curtain_handshake_base_template(self):
        content = self._read_file("templates/base.html")
        self.assertIn("curtainPending", content)
        self.assertIn("mathinik_curtain_transition", content)
        self.assertIn("curtainEarlyStyle", content)
        self.assertIn('id="globalCurtain"', content)
        self.assertIn('id="cursorFxLayer"', content)
        self.assertIn('id="btnSettingsCursorFx"', content)

    def test_curtain_handshake_components_css(self):
        content = self._read_file("static/css/components.css")
        self.assertIn(".cinematic-curtain", content)
        self.assertIn("curtainReveal", content)
        self.assertIn("350ms", content)

    def test_curtain_handshake_global_js(self):
        content = self._read_file("static/js/global.js")
        self.assertIn("curtainPending", content)
        self.assertIn("mathinik_curtain_transition", content)
        self.assertIn("curtainEarlyStyle", content)
        self.assertIn("curtain-revealing", content)
        self.assertIn("cursor-press-ring", content)
        self.assertIn("cursor-trail-mote", content)

    def test_curtain_handshake_debrief_controller(self):
        content = self._read_file("static/js/ui/debrief_controller.js")
        self.assertIn('sessionStorage.setItem("curtainPending", "true")', content)
        self.assertIn('sessionStorage.setItem("mathinik_curtain_transition", "1")', content)
        self.assertIn("curtain-revealing", content)

    def test_briefing_stage01_badge_typography(self):
        content = self._read_file("static/css/briefing.css")
        self.assertIn("0.68rem", content)
        self.assertIn("2px 6px", content)
        self.assertIn("gap: 4px", content)
        self.assertIn(".major-card-compact-badges.has-triple-badges", content)
        self.assertIn("0.62rem", content)
        self.assertIn("1.5px 4px", content)
        self.assertIn("gap: 2.5px", content)

    def test_briefing_sticky_footer_physical_palette(self):
        content = self._read_file("static/css/briefing.css")
        self.assertIn(".badge-dmg-physical", content)
        self.assertIn("rgba(133, 77, 14, 0.25)", content)
        self.assertIn(chr(35) + "854d0e", content)
        self.assertIn(chr(35) + "fde047", content)
        self.assertNotIn(chr(35) + "f97316", content)

    def test_briefing_stage02_moniker_restructure(self):
        html_content = self._read_file("templates/briefing.html")
        css_content = self._read_file("static/css/briefing.css")
        self.assertIn('class="recon-moniker-row"', html_content)
        self.assertIn('class="recon-moniker-pill" id="reconCallsign"', html_content)
        self.assertIn("callsignEl.textContent = callsign", html_content)
        self.assertNotIn("callsignEl.textContent = `MONIKER:", html_content)
        name_pos = html_content.find('id="reconEnemyName"')
        moniker_pos = html_content.find('id="reconCallsign"')
        stats_pos = html_content.find('id="reconEnemyStats"')
        self.assertTrue(name_pos < moniker_pos < stats_pos)
        self.assertIn(".recon-moniker-pill", css_content)
        self.assertIn("rgba(225, 29, 72, 0.4)", css_content)
        self.assertIn("white-space: nowrap", css_content)

    def test_cursor_settings_governor(self):
        content = self._read_file("static/js/settings_manager.js")
        self.assertIn("cursorEffects", content)
        self.assertIn("mathinik_cursor_effects", content)
        self.assertIn("setCursorEffects", content)
        self.assertIn("btnSettingsCursorFx", content)
        self.assertIn("btnPauseCursorFx", content)
        self.assertIn("cursor-fx-on", content)

    def test_cursor_styles_in_global_css(self):
        content = self._read_file("static/css/global.css")
        self.assertIn("body.cursor-fx-on", content)
        self.assertIn(".cursor-press-ring", content)
        self.assertIn(".cursor-trail-mote", content)
        self.assertIn("cursorPressExpand", content)
        self.assertIn("cursorTrailFade", content)

if __name__ == "__main__":
    unittest.main()
