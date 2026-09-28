import unittest
import json
import re
import subprocess
import os

class TestP45BossWardrobes(unittest.TestCase):
    def test_canonical_boss_taxonomy_in_catalog(self):
        catalog_path = os.path.join("static", "js", "data", "enemies_catalog.js")
        with open(catalog_path, "r", encoding="utf-8") as f:
            content = f.read()

        self.assertNotIn("MINIBOSS", content)
        self.assertNotIn("isMiniBoss", content)

        tier1_bosses = [
            "boss_pythagoras",
            "boss_babbage",
            "boss_gauss",
            "boss_lovelace",
            "boss_descartes",
            "boss_shannon",
        ]
        tier2_titans = [
            "boss_newton",
            "boss_tesla",
            "boss_euler",
            "boss_neumann",
        ]
        tier3_pinnacles = [
            "boss_einstein",
            "boss_turing",
        ]

        for b in tier1_bosses:
            pattern = re.compile(r'"?' + b + r'"?\s*:\s*\{([^}]+)\}', re.MULTILINE)
            m = pattern.search(content)
            self.assertIsNotNone(m, f"Boss {b} not found in catalog")
            block = m.group(1)
            self.assertIn('rank: "BOSS"', block)
            self.assertIn("isBoss: true", block)
            self.assertNotIn("isTitanBoss: true", block)
            self.assertNotIn("isPinnacleBoss: true", block)

        for b in tier2_titans:
            pattern = re.compile(r'"?' + b + r'"?\s*:\s*\{([^}]+)\}', re.MULTILINE)
            m = pattern.search(content)
            self.assertIsNotNone(m, f"Titan {b} not found in catalog")
            block = m.group(1)
            self.assertIn('rank: "TITAN BOSS"', block)
            self.assertIn("isTitanBoss: true", block)
            self.assertIn("isBoss: true", block)
            self.assertNotIn("isPinnacleBoss: true", block)

        for b in tier3_pinnacles:
            pattern = re.compile(r'"?' + b + r'"?\s*:\s*\{([^}]+)\}', re.MULTILINE)
            m = pattern.search(content)
            self.assertIsNotNone(m, f"Pinnacle {b} not found in catalog")
            block = m.group(1)
            self.assertIn('rank: "PINNACLE BOSS"', block)
            self.assertIn("isPinnacleBoss: true", block)
            self.assertIn("isBoss: true", block)

    def test_codex_purged_of_miniboss(self):
        codex_path = os.path.join("templates", "codex.html")
        with open(codex_path, "r", encoding="utf-8") as f:
            content = f.read()
        self.assertNotIn("MINIBOSS", content)
        self.assertNotIn("isMiniBoss", content)
        self.assertIn("TITAN BOSS", content)
        self.assertIn("PINNACLE BOSS", content)

    def test_vector_registry_node_rendering(self):
        node_script = """
        const VR = require('./static/js/render/vector_registry.js');
        const GF = require('./static/js/render/geometry_factory.js');
        const CC = require('./static/js/render/character_compositor.js');

        const keys = VR.BOSS_KEYS;
        const results = {};

        keys.forEach(k => {
            const svgVr = VR.renderBossSvg(k, 110, 'enemy');
            const svgGf = GF.renderHumanoidCharacter(k, 110, 'enemy');
            const svgCc = CC.render(k, 110, 'enemy');
            results[k] = {
                vrLen: svgVr.length,
                gfLen: svgGf.length,
                ccLen: svgCc.length,
                hasAura: svgVr.includes('char-aura-layer'),
                hasMantle: svgVr.includes('char-mantle-layer'),
                hasBody: svgVr.includes('char-body-layer'),
                hasHead: svgVr.includes('char-head-layer'),
                hasGear: svgVr.includes('char-weapon-gear')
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
            self.assertGreater(res["vrLen"], 500, f"{k} SVG too short")
            self.assertGreater(res["gfLen"], 500, f"{k} GF SVG too short")
            self.assertGreater(res["ccLen"], 500, f"{k} CC SVG too short")

    def test_specific_boss_lore_manifestations(self):
        vr_path = os.path.join("static", "js", "render", "vector_registry.js")
        with open(vr_path, "r", encoding="utf-8") as f:
            vr_content = f.read()

        self.assertIn("halo-pulse-harmonic", vr_content)
        self.assertIn("halo-spin-cw", vr_content)
        self.assertIn("halo-spin-ccw", vr_content)
        self.assertIn("relic-float-subtle", vr_content)

        self.assertIn("5050", vr_content)
        self.assertIn("e^(i\u03c0)+1=0", vr_content)
        self.assertIn("E = mc\u00b2", vr_content)
        self.assertIn("max min = min max", vr_content)
        self.assertIn("H(X)=-", vr_content)
        self.assertIn("EDVAC", vr_content)

    def test_tokens_and_battle_css_animations(self):
        tokens_path = os.path.join("static", "css", "tokens.css")
        with open(tokens_path, "r", encoding="utf-8") as f:
            tokens_content = f.read()

        self.assertIn("@keyframes haloSpinCw", tokens_content)
        self.assertIn("@keyframes haloSpinCcw", tokens_content)
        self.assertIn("@keyframes haloPulseHarmonic", tokens_content)
        self.assertIn("@keyframes relicFloatSubtle", tokens_content)
        self.assertIn(".halo-spin-cw", tokens_content)
        self.assertIn(".halo-spin-ccw", tokens_content)
        self.assertIn(".halo-pulse-harmonic", tokens_content)
        self.assertIn(".relic-float-subtle", tokens_content)

        battle_path = os.path.join("static", "css", "battle.css")
        with open(battle_path, "r", encoding="utf-8") as f:
            battle_content = f.read()

        self.assertIn(".threat-titan", battle_content)
        self.assertIn(".threat-pinnacle", battle_content)

if __name__ == "__main__":
    unittest.main()
