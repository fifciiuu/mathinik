import unittest
import json
import re
import subprocess
import os

class TestP483SpritesGovernor(unittest.TestCase):
    def test_boss_rigs_elevation_and_pinnacle_spectral_defs(self):
        vr_path = os.path.join("static", "js", "render", "vector_registry.js")
        with open(vr_path, "r", encoding="utf-8") as f:
            vr_content = f.read()

        boss_keys = [
            "pythagoras",
            "newton",
            "gauss",
            "euler",
            "babbage",
            "tesla",
            "lovelace",
            "neumann",
            "shannon",
            "einstein",
            "turing",
        ]
        for bk in boss_keys:
            self.assertIn(f"k === '{bk}'", vr_content, f"Missing branch for {bk}")

        self.assertIn("spectral_singularity", vr_content)
        self.assertIn("geodesic_spectral", vr_content)
        self.assertIn("R_μν - ½Rg_μν = 8πG/c⁴ T_μν", vr_content)
        self.assertIn("E = mc²", vr_content)

        self.assertIn("spectral_halting", vr_content)
        self.assertIn("matrix_stream", vr_content)
        self.assertIn("δ(q,σ)=(p,σ',L/R)", vr_content)
        self.assertIn("01001001 01101110 01100110", vr_content)

        node_script = """
        const VR = require('./static/js/render/vector_registry.js');
        const keys = VR.BOSS_KEYS;
        const results = {};
        keys.forEach(k => {
            const svg = VR.renderBossSvg(k, 110, 'enemy');
            results[k] = {
                len: svg.length,
                hasAura: svg.includes('char-aura-layer'),
                hasMantle: svg.includes('char-mantle-layer'),
                hasBody: svg.includes('char-body-layer'),
                hasHead: svg.includes('char-head-layer'),
                hasGear: svg.includes('char-weapon-gear'),
                hasGradients: svg.includes('linearGradient') || svg.includes('radialGradient')
            };
        });
        console.log(JSON.stringify(results));
        """
        proc = subprocess.run(
            ["node", "-e", node_script],
            capture_output=True,
            text=True,
            check=True
        )
        data = json.loads(proc.stdout)
        self.assertEqual(len(data), 12)
        for k, res in data.items():
            self.assertTrue(res["hasAura"], f"{k} missing aura layer")
            self.assertTrue(res["hasMantle"], f"{k} missing mantle layer")
            self.assertTrue(res["hasBody"], f"{k} missing body layer")
            self.assertTrue(res["hasHead"], f"{k} missing head layer")
            self.assertTrue(res["hasGear"], f"{k} missing gear layer")
            self.assertTrue(res["hasGradients"], f"{k} missing gradient defs")
            self.assertGreater(res["len"], 800, f"{k} SVG output too short")

    def test_briefing_mutator_header_and_home_cta(self):
        with open(os.path.join("templates", "briefing.html"), "r", encoding="utf-8") as f:
            briefing_html = f.read()
        briefing_js_path = os.path.join("static", "js", "briefing.js")
        briefing_content = briefing_html
        if os.path.exists(briefing_js_path):
            with open(briefing_js_path, "r", encoding="utf-8") as f:
                briefing_content += f.read()
        self.assertIn('class="mutator-card-header"', briefing_content)
        self.assertIn('class="mutator-status-pill"', briefing_content)

        with open(os.path.join("static", "css", "briefing.css"), "r", encoding="utf-8") as f:
            briefing_css = f.read()
        self.assertIn(".mutator-card-header {", briefing_css)
        self.assertIn("justify-content: space-between;", briefing_css)

        with open(os.path.join("templates", "home.html"), "r", encoding="utf-8") as f:
            home_html = f.read()
        self.assertIn('id="btnReportBriefing"', home_html)
        self.assertNotIn('title="REPORT FOR BRIEFING"', home_html)

    def test_codex_spectrum_and_fusions(self):
        with open(os.path.join("static", "css", "codex.css"), "r", encoding="utf-8") as f:
            codex_css = f.read()
        self.assertIn(".manual-info-card.zone-fast", codex_css)
        self.assertIn(".manual-info-card.zone-standard", codex_css)
        self.assertIn(".manual-info-card.zone-dud", codex_css)
        self.assertIn(".manual-info-card.zone-panic", codex_css)

        with open(os.path.join("templates", "codex.html"), "r", encoding="utf-8") as f:
            codex_html = f.read()
        self.assertIn('label: "Fusions"', codex_html)
        self.assertIn('cap: ', codex_html)
        self.assertIn('1 turn', codex_html)
        self.assertIn('\x2306b6d4', codex_html)
        self.assertIn('\x2384cc16', codex_html)
        self.assertIn('\x23a855f7', codex_html)

    def test_global_viewport_unification(self):
        with open(os.path.join("static", "css", "home.css"), "r", encoding="utf-8") as f:
            home_css = f.read()
        self.assertIn("width: min(1440px, 96vw);", home_css)

        with open(os.path.join("static", "css", "global.css"), "r", encoding="utf-8") as f:
            global_css = f.read()
        self.assertIn("width: min(1440px, 96vw);", global_css)
        self.assertIn(".home-viewport", global_css)
        self.assertIn(".codex-container", global_css)

    def test_hardware_fps_frame_governor(self):
        with open(os.path.join("templates", "base.html"), "r", encoding="utf-8") as f:
            base_html = f.read()
        self.assertIn(">Frame Rate<", base_html)
        self.assertIn('id="fpsOptions"', base_html)
        self.assertIn('data-fps="30"', base_html)
        self.assertIn('data-fps="60"', base_html)
        self.assertIn('data-fps="120"', base_html)
        self.assertIn('data-fps="uncapped"', base_html)

        with open(os.path.join("templates", "battle.html"), "r", encoding="utf-8") as f:
            battle_html = f.read()
        self.assertIn(">Frame Rate<", battle_html)
        self.assertIn('id="pauseFpsOptions"', battle_html)
        self.assertIn('data-fps="30"', battle_html)
        self.assertIn('data-fps="60"', battle_html)
        self.assertIn('data-fps="120"', battle_html)
        self.assertIn('data-fps="uncapped"', battle_html)

        with open(os.path.join("static", "js", "settings_manager.js"), "r", encoding="utf-8") as f:
            settings_js = f.read()
        self.assertIn("this.targetFps", settings_js)
        self.assertIn("mathinik_target_fps", settings_js)
        self.assertIn("setTargetFps(fps)", settings_js)
        self.assertIn("this.fpsCards", settings_js)
        self.assertIn('this.targetFps = "uncapped"', settings_js)
        self.assertIn('this.graphicsPreset = "custom"', settings_js)

        with open(os.path.join("static", "js", "combat_engine.js"), "r", encoding="utf-8") as f:
            combat_js = f.read()
        self.assertIn("this.targetFps", combat_js)
        self.assertIn("setTargetFps(fps)", combat_js)

        with open(os.path.join("static", "js", "global.js"), "r", encoding="utf-8") as f:
            global_js = f.read()
        self.assertIn("currentTime - lastTimerFrameTime < (1000 / fpsNum) - 0.5", global_js)

        with open(os.path.join("static", "js", "controllers", "arena_view_controller.js"), "r", encoding="utf-8") as f:
            arena_js = f.read()
        self.assertIn("delta < (1000 / Number(targetFps)) - 0.5", arena_js)

if __name__ == "__main__":
    unittest.main()
