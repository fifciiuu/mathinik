import unittest
import os
import re

class TestP486DebriefOverhaul(unittest.TestCase):
    def test_debrief_viewport_locked_100dvh(self):
        css_path = os.path.join("static", "css", "debrief.css")
        with open(css_path, "r", encoding="utf-8") as f:
            css = f.read()
        self.assertIn("100dvh", css)
        self.assertIn("body.debrief-page", css)
        self.assertIn("overflow: hidden", css)
        self.assertIn(".debrief-viewport", css)

    def test_debrief_html_purged_elements_and_stripped_icons(self):
        html_path = os.path.join("templates", "debrief.html")
        with open(html_path, "r", encoding="utf-8") as f:
            html = f.read()
        self.assertNotIn("debriefEnrollmentCard", html)
        self.assertNotIn("OFFICIAL ENROLLMENT AVAILABLE", html)
        self.assertNotIn("debriefRunDate", html)
        self.assertNotIn("&larr;", html)
        self.assertNotIn("&\x23x21bb;", html)
        self.assertIn("RETURN TO CAMPUS", html)
        self.assertIn("RESTART GAUNTLET", html)
        self.assertIn("debrief-synergy-matrix-card", html)
        self.assertIn("synergyChainTrack", html)

    def test_synergy_matrix_and_avatar_set_styling(self):
        css_path = os.path.join("static", "css", "debrief.css")
        with open(css_path, "r", encoding="utf-8") as f:
            css = f.read()
        self.assertIn("@keyframes pulseBeamFlow", css)
        self.assertIn(".synergy-linear-bridge", css)
        self.assertIn(".synergy-beam-connector", css)
        self.assertIn(".celestial-matrix-container", css)
        self.assertIn(".celestial-core-node", css)
        self.assertIn(".celestial-cluster", css)
        self.assertIn("max-height: 220px", css)

    def test_debrief_controller_radar_and_synergies(self):
        js_path = os.path.join("static", "js", "ui", "debrief_controller.js")
        with open(js_path, "r", encoding="utf-8") as f:
            js = f.read()
        self.assertIn("renderRadarSvg", js)
        self.assertIn("Speed", js)
        self.assertIn("Precision", js)
        self.assertIn("Mitigation", js)
        self.assertIn("Endurance", js)
        self.assertIn("Composure", js)
        self.assertIn("Burst", js)
        self.assertIn("hydrateSynergies", js)
        self.assertIn("celestial-matrix-container", js)
        self.assertIn("celestial-core-node", js)
        self.assertIn("synergy-linear-bridge", js)
        self.assertIn("mathinik_curtain_transition", js)

    def test_curtain_reveal_transition_lifecycle(self):
        comp_css = os.path.join("static", "css", "components.css")
        with open(comp_css, "r", encoding="utf-8") as f:
            css = f.read()
        self.assertIn("@keyframes curtainReveal", css)
        self.assertIn(".cinematic-curtain.curtain-revealing", css)

        base_html = os.path.join("templates", "base.html")
        with open(base_html, "r", encoding="utf-8") as f:
            html = f.read()
        self.assertIn("globalCurtain", html)

        global_js = os.path.join("static", "js", "global.js")
        with open(global_js, "r", encoding="utf-8") as f:
            js = f.read()
        self.assertIn("mathinik_curtain_transition", js)
        self.assertIn("curtain-revealing", js)

    def test_combat_lab_docked_hud(self):
        lab_html = os.path.join("templates", "debug_lab.html")
        with open(lab_html, "r", encoding="utf-8") as f:
            html = f.read()
        self.assertIn("btnDockToggle", html)
        self.assertIn("DOCK CONTROLS", html)
        self.assertIn("labDockedRibbon", html)

        lab_css = os.path.join("static", "css", "dev", "combat_lab.css")
        with open(lab_css, "r", encoding="utf-8") as f:
            css = f.read()
        self.assertIn(".lab-modal-backdrop.docked", css)
        self.assertIn("76px", css)
        self.assertIn("96vw", css)
        self.assertIn(".lab-docked-ribbon", css)

        lab_app = os.path.join("static", "js", "dev", "combat_lab_app.js")
        with open(lab_app, "r", encoding="utf-8") as f:
            app_js = f.read()
        self.assertIn("btnDockToggle", app_js)
        self.assertIn("docked", app_js)

    def test_arena_view_controller_kinetic_pipeline(self):
        arena_js = os.path.join("static", "js", "controllers", "arena_view_controller.js")
        with open(arena_js, "r", encoding="utf-8") as f:
            js = f.read()
        self.assertIn("triggerCameraPunch", js)
        self.assertIn("triggerShockwaveRing", js)
        self.assertIn("applyHitStop", js)
        self.assertIn("80", js)

    def test_codex_micro_polish(self):
        codex_css = os.path.join("static", "css", "codex.css")
        with open(codex_css, "r", encoding="utf-8") as f:
            css = f.read()
        self.assertIn(".round-pill", css)
        self.assertIn(".opponent-round-badge", css)
        self.assertIn("inline-flex", css)
        self.assertIn("\x23e2e8f0", css)
        self.assertIn("\x23cbd5e1", css)
        self.assertIn("\x23090d16", css)

    def test_zero_comments_in_modified_files(self):
        target_files = [
            os.path.join("templates", "debrief.html"),
            os.path.join("static", "css", "debrief.css"),
            os.path.join("static", "js", "ui", "debrief_controller.js"),
            os.path.join("static", "css", "components.css"),
            os.path.join("templates", "base.html"),
            os.path.join("static", "js", "global.js"),
            os.path.join("templates", "debug_lab.html"),
            os.path.join("static", "css", "dev", "combat_lab.css"),
            os.path.join("static", "js", "dev", "combat_lab_app.js"),
            os.path.join("static", "js", "controllers", "arena_view_controller.js"),
            os.path.join("static", "css", "codex.css"),
            os.path.join("scratch", "test_p48_6_debrief_overhaul.py"),
        ]
        slash_slash = "\x2f\x2f"
        slash_star = "\x2f*"
        star_slash = "*\x2f"
        for fpath in target_files:
            with open(fpath, "r", encoding="utf-8") as f:
                content = f.read()
            if fpath.endswith(".html"):
                comment_pat = r"<!--[\s\S]*?-->|" + slash_slash + r".*|" + re.escape(slash_star) + r"[\s\S]*?" + re.escape(star_slash)
            elif fpath.endswith(".py"):
                comment_pat = chr(35) + r".*|" + slash_slash + r".*|" + re.escape(slash_star) + r"[\s\S]*?" + re.escape(star_slash)
            else:
                comment_pat = slash_slash + r".*|" + re.escape(slash_star) + r"[\s\S]*?" + re.escape(star_slash)
            comments = re.findall(comment_pat, content)
            self.assertEqual(len(comments), 0, f"Found comments in {fpath}: {comments}")

if __name__ == "__main__":
    unittest.main()
