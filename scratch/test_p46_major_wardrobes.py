import unittest
import json
import subprocess
import os

class TestP46MajorWardrobes(unittest.TestCase):
    def test_major_keys_and_registry_node_rendering(self):
        node_script = """
        const VR = require('./static/js/render/vector_registry.js');
        const GF = require('./static/js/render/geometry_factory.js');
        const CC = require('./static/js/render/character_compositor.js');

        const keys = VR.MAJOR_KEYS;
        const results = {};

        keys.forEach(k => {
            const clean = VR.normalizeMajorKey(k);
            const svgVr = VR.renderMajorSvg(k, 110, 'player', { uniqueId: 'uid1' });
            const svgGf = GF.renderHumanoidCharacter(k, 110, 'player', { uniqueId: 'uid1' });
            const svgCc = CC.render(k, 110, 'player', { uniqueId: 'uid1' });
            const svgEnemy = VR.renderMajorSvg(k, 110, 'enemy', { uniqueId: 'uid2' });

            results[clean] = {
                vrLen: svgVr.length,
                gfLen: svgGf.length,
                ccLen: svgCc.length,
                hasShadow: svgVr.includes('char-shadow'),
                hasLegs: svgVr.includes('char-legs'),
                hasAttire: svgVr.includes('char-attire-layer'),
                hasHead: svgVr.includes('char-head-layer'),
                hasInstrument: svgVr.includes('char-instrument-layer'),
                hasOverflow: svgVr.includes('style="overflow: visible !important;"'),
                hasRigInner: svgVr.includes('avatar-rig-inner'),
                hasMajorClass: svgVr.includes('major-' + clean),
                enemyHasEnemyClass: svgEnemy.includes('character-enemy'),
                enemyHasFlip: svgEnemy.includes('translate(96, 0) scale(-1, 1)'),
                hasScopedUid: svgVr.includes('uid1') || !svgVr.includes('<defs></defs>')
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

        for k, res in data.items():
            self.assertTrue(res["hasShadow"], f"{k} missing shadow")
            self.assertTrue(res["hasLegs"], f"{k} missing legs")
            self.assertTrue(res["hasAttire"], f"{k} missing attire")
            self.assertTrue(res["hasHead"], f"{k} missing head")
            self.assertTrue(res["hasInstrument"], f"{k} missing instrument")
            self.assertTrue(res["hasOverflow"], f"{k} missing overflow visible")
            self.assertTrue(res["hasRigInner"], f"{k} missing rig inner")
            self.assertTrue(res["hasMajorClass"], f"{k} missing major class")
            self.assertTrue(res["enemyHasEnemyClass"], f"{k} enemy missing enemy class")
            self.assertTrue(res["enemyHasFlip"], f"{k} enemy missing flip transform")
            self.assertGreater(res["vrLen"], 500, f"{k} VR SVG too short")
            self.assertGreater(res["gfLen"], 500, f"{k} GF SVG too short")
            self.assertGreater(res["ccLen"], 500, f"{k} CC SVG too short")

    def test_compositor_and_factory_delegation(self):
        node_script = """
        const VR = require('./static/js/render/vector_registry.js');
        const GF = require('./static/js/render/geometry_factory.js');
        const CC = require('./static/js/render/character_compositor.js');

        const samples = ['crammer', 'cs', 'datasci', 'med', 'quant', 'materials'];
        const checks = {};

        samples.forEach(s => {
            const rawKey = s;
            const studentKey = 'student_' + s;
            const opt = { uniqueId: 'test_fixed' };

            checks[s] = {
                vrIsMajorRaw: VR.isMajor(rawKey),
                vrIsMajorStudent: VR.isMajor(studentKey),
                ccIsMajorRaw: CC.isMajor(rawKey),
                ccIsMajorStudent: CC.isMajor(studentKey),
                gfRawMatches: GF.renderHumanoidCharacter(rawKey, 110, 'player', opt) === VR.renderMajorSvg(rawKey, 110, 'player', opt),
                gfStudentMatches: GF.renderHumanoidCharacter(studentKey, 110, 'player', opt) === VR.renderMajorSvg(studentKey, 110, 'player', opt),
                ccRawMatches: CC.render(rawKey, 110, 'player', opt) === VR.renderMajorSvg(rawKey, 110, 'player', opt),
                ccStudentMatches: CC.render(studentKey, 110, 'player', opt) === VR.renderMajorSvg(studentKey, 110, 'player', opt)
            };
        });

        console.log(JSON.stringify(checks));
        """
        proc = subprocess.run(
            ["node", "-e", node_script],
            capture_output=True,
            text=True,
            check=True
        )
        data = json.loads(proc.stdout)
        for s, check in data.items():
            self.assertTrue(check["vrIsMajorRaw"], f"{s} vrIsMajorRaw failed")
            self.assertTrue(check["vrIsMajorStudent"], f"{s} vrIsMajorStudent failed")
            self.assertTrue(check["ccIsMajorRaw"], f"{s} ccIsMajorRaw failed")
            self.assertTrue(check["ccIsMajorStudent"], f"{s} ccIsMajorStudent failed")
            self.assertTrue(check["gfRawMatches"], f"{s} gfRawMatches failed")
            self.assertTrue(check["gfStudentMatches"], f"{s} gfStudentMatches failed")
            self.assertTrue(check["ccRawMatches"], f"{s} ccRawMatches failed")
            self.assertTrue(check["ccStudentMatches"], f"{s} ccStudentMatches failed")

    def test_specific_bespoke_major_wardrobes(self):
        vr_path = os.path.join("static", "js", "render", "vector_registry.js")
        with open(vr_path, "r", encoding="utf-8") as f:
            content = f.read()

        bespoke_signatures = [
            "_blazer",
            "_hoodie",
            "_vest",
            "_trench",
            "_waistcoat",
            "_robe",
            "_sweater",
            "_coat",
            "_flask",
            "_apron",
            "_safari",
            "_overalls",
            "_hivis",
            "_turtleneck",
            "_mech",
            "_smock",
            "_chefcoat",
            "_medcoat",
            "_apoth",
            "_hazmat",
            "_neuro",
            "_cleanroom",
            "_dent",
            "_detective",
            "_lawgown",
            "_tyvek",
            "_denim",
            "_track"
        ]

        for sig in bespoke_signatures:
            self.assertIn(sig, content, f"Bespoke signature {sig} missing from vector_registry.js")

    def test_css_tokens_overflow_and_layers(self):
        tokens_path = os.path.join("static", "css", "tokens.css")
        with open(tokens_path, "r", encoding="utf-8") as f:
            content = f.read()

        self.assertIn(".character-humanoid-svg", content)
        self.assertIn(".major-avatar", content)
        self.assertIn(".boss-avatar", content)
        self.assertIn(".fighter-avatar-wrapper", content)
        self.assertIn("overflow: visible !important;", content)
        self.assertIn(".char-attire-layer", content)
        self.assertIn(".char-instrument-layer", content)

    def test_scoped_defs_prevent_collisions(self):
        node_script = """
        const VR = require('./static/js/render/vector_registry.js');
        const svgA = VR.renderMajorSvg('crammer', 110, 'player', { uniqueId: 'instAlpha' });
        const svgB = VR.renderMajorSvg('crammer', 110, 'enemy', { uniqueId: 'instBeta' });

        const hasAlpha = svgA.includes('instAlpha');
        const hasBeta = svgB.includes('instBeta');
        const noCrossAlpha = !svgA.includes('instBeta');
        const noCrossBeta = !svgB.includes('instAlpha');

        console.log(JSON.stringify({ hasAlpha, hasBeta, noCrossAlpha, noCrossBeta }));
        """
        proc = subprocess.run(
            ["node", "-e", node_script],
            capture_output=True,
            text=True,
            check=True
        )
        data = json.loads(proc.stdout)
        self.assertTrue(data["hasAlpha"])
        self.assertTrue(data["hasBeta"])
        self.assertTrue(data["noCrossAlpha"])
        self.assertTrue(data["noCrossBeta"])

if __name__ == "__main__":
    unittest.main()
