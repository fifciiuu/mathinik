import os
import re
import subprocess
import unittest

class TestBatchP484RuntimePinnacle(unittest.TestCase):
    def test_runtime_error_excision(self):
        with open(os.path.join("static", "js", "global.js"), "r", encoding="utf-8") as f:
            global_js = f.read()

        self.assertIn("function formatTime(sec)", global_js)
        self.assertIn("data && (data.isKill || data.isLethal || (target && target.hp <= 0))", global_js)

        node_format_test = """
        const vm = require('vm');
        const fs = require('fs');
        const code = fs.readFileSync('static/js/global.js', 'utf8');
        const sandbox = { Math, Number, console };
        const endIdx = code.indexOf('function updateCareerAnalytics');
        vm.runInNewContext(code.slice(0, endIdx), sandbox);
        if (typeof sandbox.formatTime !== 'function') process.exit(1);
        if (sandbox.formatTime(0) !== '0:00') process.exit(2);
        if (sandbox.formatTime(65) !== '1:05') process.exit(3);
        if (sandbox.formatTime(3600) !== '60:00') process.exit(4);
        console.log('FORMAT_OK');
        """
        proc = subprocess.run(["node", "-e", node_format_test], capture_output=True, text=True)
        self.assertEqual(proc.returncode, 0, f"formatTime node test failed: {proc.stderr}")
        self.assertIn("FORMAT_OK", proc.stdout)

        with open(os.path.join("static", "js", "dev", "combat_lab_app.js"), "r", encoding="utf-8") as f:
            lab_app = f.read()
        self.assertNotIn(".getInstance()", lab_app)
        self.assertIn("window.Mathinik?.Core?.EventBus", lab_app)

        with open(os.path.join("static", "js", "core", "event_bus.js"), "r", encoding="utf-8") as f:
            event_bus = f.read()
        self.assertNotIn("getInstance", event_bus)

    def test_pinnacle_boss_sprite_redesign(self):
        with open(os.path.join("static", "js", "render", "vector_registry.js"), "r", encoding="utf-8") as f:
            vr = f.read()

        einstein_idx = vr.find("k === 'einstein'")
        self.assertNotEqual(einstein_idx, -1)
        einstein_chunk = vr[einstein_idx:einstein_idx + 3500]
        self.assertIn("_cardigan", einstein_chunk)
        self.assertIn("_shirt_open", einstein_chunk)
        self.assertNotIn("_tweed", einstein_chunk)
        self.assertIn("R_μν - ½Rg_μν = 8πG/c⁴ T_μν", einstein_chunk)
        self.assertIn("E = mc²", einstein_chunk)

        turing_idx = vr.find("k === 'turing'")
        self.assertNotEqual(turing_idx, -1)
        turing_chunk = vr[turing_idx:turing_idx + 3500]
        self.assertIn("_knit_vest", turing_chunk)
        self.assertIn("_shirt_white", turing_chunk)
        self.assertNotIn("_tie", turing_chunk)
        self.assertNotIn("_tweed", turing_chunk)
        self.assertIn("δ(q,σ)=(p,σ',L/R)", turing_chunk)
        self.assertIn("01001001 01101110 01100110", turing_chunk)

        node_vr_test = """
        const VR = require('./static/js/render/vector_registry.js');
        const einsteinSvg = VR.renderBossSvg('einstein', 110, 'enemy');
        const turingSvg = VR.renderBossSvg('turing', 110, 'enemy');
        if (!einsteinSvg || einsteinSvg.length < 500) process.exit(1);
        if (!turingSvg || turingSvg.length < 500) process.exit(2);
        console.log('PINNACLE_SVGS_VALID');
        """
        proc = subprocess.run(["node", "-e", node_vr_test], capture_output=True, text=True)
        self.assertEqual(proc.returncode, 0, f"VR node test failed: {proc.stderr}")
        self.assertIn("PINNACLE_SVGS_VALID", proc.stdout)

    def test_codex_performance_freeze(self):
        with open(os.path.join("static", "css", "codex.css"), "r", encoding="utf-8") as f:
            codex_css = f.read()

        self.assertIn(".codex-card-thumb *", codex_css)
        self.assertIn(".codex-list-pane svg *", codex_css)
        self.assertIn("animation: none !important;", codex_css)
        self.assertIn("transition: none !important;", codex_css)

    def test_briefing_stage01_pill_packing(self):
        with open(os.path.join("static", "css", "briefing.css"), "r", encoding="utf-8") as f:
            briefing_css = f.read()

        self.assertTrue("padding: 2px 5px;" in briefing_css or "padding: 2px 6px;" in briefing_css)
        self.assertTrue("font-size: 0.65rem;" in briefing_css or "font-size: 0.68rem;" in briefing_css)
        self.assertTrue("gap: 3px;" in briefing_css or "gap: 4px;" in briefing_css)
        self.assertIn("white-space: nowrap;", briefing_css)

    def test_field_manual_and_telemetry(self):
        with open(os.path.join("static", "css", "codex.css"), "r", encoding="utf-8") as f:
            codex_css = f.read()
        self.assertIn("background: \x23090d16;", codex_css)

        with open(os.path.join("templates", "codex.html"), "r", encoding="utf-8") as f:
            codex_html = f.read()
        self.assertIn(".toUpperCase()", codex_html)
        self.assertIn('("cap: " + (item.cap || 1)).toUpperCase()', codex_html)

        with open(os.path.join("templates", "base.html"), "r", encoding="utf-8") as f:
            base_html = f.read()
        self.assertIn(">30<", base_html)
        self.assertIn(">60<", base_html)
        self.assertIn(">120<", base_html)
        self.assertIn(">UNCAPPED<", base_html)
        self.assertNotIn(">30 FPS<", base_html)
        self.assertNotIn(">60 FPS<", base_html)
        self.assertNotIn(">120 FPS<", base_html)

        with open(os.path.join("templates", "battle.html"), "r", encoding="utf-8") as f:
            battle_html = f.read()
        self.assertIn(">30<", battle_html)
        self.assertIn(">60<", battle_html)
        self.assertIn(">120<", battle_html)
        self.assertIn(">UNCAPPED<", battle_html)
        self.assertNotIn(">30 FPS<", battle_html)
        self.assertNotIn(">60 FPS<", battle_html)
        self.assertNotIn(">120 FPS<", battle_html)

if __name__ == "__main__":
    unittest.main()
