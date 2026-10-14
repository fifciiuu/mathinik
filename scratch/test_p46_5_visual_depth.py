import unittest
import json
import subprocess
import os

class TestP46_5VisualDepth(unittest.TestCase):
    def test_strict_defs_scoping_and_collision_prevention(self):
        node_script = """
        const VR = require('./static/js/render/vector_registry.js');

        const samples = ['crammer', 'phys', 'newton', 'einstein'];
        const results = {};

        samples.forEach(s => {
            const isBoss = VR.isBoss(s);
            const getLayers = isBoss ? (opts) => VR.getBossLayers(s, opts) : (opts) => VR.getMajorLayers(s, opts);

            const inst1 = getLayers({ uniqueId: 'instAlpha' });
            const inst2 = getLayers({ uniqueId: 'instBeta' });

            const ids1 = Array.from(inst1.defs.matchAll(/id="([^"]+)"/g)).map(m => m[1]);
            const ids2 = Array.from(inst2.defs.matchAll(/id="([^"]+)"/g)).map(m => m[1]);

            const allScoped1 = ids1.every(id => id.includes('instAlpha'));
            const allScoped2 = ids2.every(id => id.includes('instBeta'));
            const noIntersection = ids1.every(id => !ids2.includes(id));

            results[s] = {
                count1: ids1.length,
                count2: ids2.length,
                allScoped1,
                allScoped2,
                noIntersection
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
        for s, res in data.items():
            self.assertGreater(res["count1"], 1, f"{s} defs too few: {res['count1']}")
            self.assertTrue(res["allScoped1"], f"{s} inst1 not properly scoped")
            self.assertTrue(res["allScoped2"], f"{s} inst2 not properly scoped")
            self.assertTrue(res["noIntersection"], f"{s} ID collision detected between instances")

    def test_volumetric_gradient_coverage_across_all_majors(self):
        node_script = """
        const VR = require('./static/js/render/vector_registry.js');
        const results = {};

        VR.MAJOR_KEYS.forEach(k => {
            const clean = VR.normalizeMajorKey(k);
            const layers = VR.getMajorLayers(clean, { uniqueId: 'testMaj' });
            const gradMatches = layers.defs.match(/<linearGradient|<radialGradient/g) || [];
            const svg = VR.renderMajorSvg(clean, 110, 'player', { uniqueId: 'testMaj' });
            const urlRefs = svg.match(/url\\(\x23testMaj_[^\\)]+\\)|url\\(\x23p46_[^\\)]+\\)/g) || [];

            results[clean] = {
                gradCount: gradMatches.length,
                urlRefCount: urlRefs.length,
                hasDefs: layers.defs.length > 50,
                hasInstrument: layers.instrument.length > 50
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
        self.assertEqual(len(data), 30)

        for clean, res in data.items():
            self.assertGreaterEqual(res["gradCount"], 2, f"{clean} has fewer than 2 gradients: {res['gradCount']}")
            self.assertGreaterEqual(res["urlRefCount"], 1, f"{clean} has no active gradient url references: {res['urlRefCount']}")
            self.assertTrue(res["hasDefs"], f"{clean} missing defs")
            self.assertTrue(res["hasInstrument"], f"{clean} missing instrument")

    def test_transcendental_boss_multistop_and_tier_luminance(self):
        node_script = """
        const VR = require('./static/js/render/vector_registry.js');
        const results = {};

        VR.BOSS_KEYS.forEach(k => {
            const layers = VR.getBossLayers(k, { uniqueId: 'testBoss' });
            const gradMatches = layers.defs.match(/<linearGradient|<radialGradient/g) || [];
            const radMatches = layers.defs.match(/<radialGradient/g) || [];
            const patMatches = layers.defs.match(/<pattern/g) || [];

            results[k] = {
                gradCount: gradMatches.length,
                radCount: radMatches.length,
                patCount: patMatches.length,
                hasAura: layers.aura.length > 50,
                hasMantle: layers.mantle.length > 50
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

        titans_and_pinnacles = [
            "boss_newton",
            "boss_tesla",
            "boss_euler",
            "boss_neumann",
            "boss_einstein",
            "boss_turing"
        ]

        for k, res in data.items():
            self.assertGreaterEqual(res["gradCount"], 3, f"{k} has fewer than 3 gradients: {res['gradCount']}")
            self.assertTrue(res["hasAura"], f"{k} missing aura layer")
            self.assertTrue(res["hasMantle"], f"{k} missing mantle layer")
            if k in titans_and_pinnacles:
                self.assertGreaterEqual(res["radCount"], 1, f"Titan/Pinnacle {k} missing radial luminance gradient")

    def test_pattern_units_and_dom_pruning_mandate(self):
        node_script = """
        const VR = require('./static/js/render/vector_registry.js');

        let patternCount = 0;
        let allPatternsHaveUserSpace = true;
        let maxDefsCount = 0;

        const allEntities = [...VR.BOSS_KEYS, ...VR.MAJOR_KEYS];
        allEntities.forEach(k => {
            const isBoss = VR.isBoss(k);
            const layers = isBoss ? VR.getBossLayers(k, { uniqueId: 'chk' }) : VR.getMajorLayers(k, { uniqueId: 'chk' });
            const patterns = Array.from(layers.defs.matchAll(/<pattern[^>]+>/g)).map(m => m[0]);
            patternCount += patterns.length;

            patterns.forEach(p => {
                if (!p.includes('patternUnits="userSpaceOnUse"')) {
                    allPatternsHaveUserSpace = false;
                }
            });

            const defItems = Array.from(layers.defs.matchAll(/id="([^"]+)"/g)).map(m => m[1]);
            if (defItems.length > maxDefsCount) maxDefsCount = defItems.length;
        });

        console.log(JSON.stringify({ patternCount, allPatternsHaveUserSpace, maxDefsCount }));
        """
        proc = subprocess.run(
            ["node", "-e", node_script],
            capture_output=True,
            text=True,
            check=True
        )
        data = json.loads(proc.stdout)
        self.assertGreaterEqual(data["patternCount"], 10, "Too few procedural patterns generated across catalog")
        self.assertTrue(data["allPatternsHaveUserSpace"], "Pattern missing explicit patternUnits=userSpaceOnUse")
        self.assertLessEqual(data["maxDefsCount"], 12, f"DOM bloat detected: single avatar injects {data['maxDefsCount']} defs (max allowed 12)")

    def test_role_aware_lighting_and_css_utility_tokens(self):
        tokens_path = os.path.join("static", "css", "tokens.css")
        with open(tokens_path, "r", encoding="utf-8") as f:
            tokens_content = f.read()

        self.assertIn(".char-pattern-overlay", tokens_content)
        self.assertIn(".char-specular-glint", tokens_content)
        self.assertIn("overflow: visible !important;", tokens_content)

        node_script = """
        const VR = require('./static/js/render/vector_registry.js');

        const playerLayers = VR.getMajorLayers('crammer', { uniqueId: 'lightTest', role: 'player' });
        const enemyLayers = VR.getMajorLayers('crammer', { uniqueId: 'lightTest', role: 'enemy' });

        const playerHasLight = playerLayers.defs.includes('x1="15%"') || playerLayers.defs.includes('y1="0%"');
        const enemyHasCompensated = enemyLayers.defs.includes('x1="85%"') || enemyLayers.defs.includes('y1="0%"');

        console.log(JSON.stringify({ playerHasLight, enemyHasCompensated }));
        """
        proc = subprocess.run(
            ["node", "-e", node_script],
            capture_output=True,
            text=True,
            check=True
        )
        data = json.loads(proc.stdout)
        self.assertTrue(data["playerHasLight"])
        self.assertTrue(data["enemyHasCompensated"])

if __name__ == "__main__":
    unittest.main()
