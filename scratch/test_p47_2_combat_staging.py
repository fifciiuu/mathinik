import unittest
import os
import re
import subprocess
import json

class TestBatchP472CombatStaging(unittest.TestCase):
    def setUp(self):
        self.root_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        self.vector_reg_path = os.path.join(self.root_dir, "static", "js", "render", "vector_registry.js")
        self.battle_css_path = os.path.join(self.root_dir, "static", "css", "battle.css")
        self.combat_engine_path = os.path.join(self.root_dir, "static", "js", "combat_engine.js")
        self.perks_catalog_path = os.path.join(self.root_dir, "static", "js", "data", "perks_catalog.js")
        self.global_js_path = os.path.join(self.root_dir, "static", "js", "global.js")

    def test_theoretical_physics_arm_artifact_removed(self):
        with open(self.vector_reg_path, "r", encoding="utf-8") as f:
            content = f.read()
        self.assertNotIn('circle cx="25" cy="62" r="4" fill="\x23451a03"', content)
        self.assertIn('k === "phys"', content)

    def test_boss_flinch_keyframes_preserve_scale(self):
        with open(self.battle_css_path, "r", encoding="utf-8") as f:
            content = f.read()
        self.assertIn("@keyframes bossFlinch {", content)
        self.assertIn("@keyframes bossFlinchLight {", content)
        self.assertIn("scale(1.3)", content)
        self.assertIn(".fighter-avatar-wrapper.is-boss.character-flinch-enemy", content)
        self.assertIn(".fighter-avatar-wrapper.is-boss.character-flinch-enemy-light", content)

    def test_arena_hud_slotting_and_spell_lane(self):
        with open(self.battle_css_path, "r", encoding="utf-8") as f:
            content = f.read()
        self.assertIn("grid-template-rows: 1fr 70px;", content)
        self.assertIn("height: 70px;", content)
        self.assertIn(".arithmetic-cockpit-col", content)
        self.assertIn("position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;", content)
        self.assertIn("--fly-delta-x", content)
        self.assertIn("--fly-delta-y", content)
        self.assertIn(".pause-set-weight-tooltip", content)

    def test_timer_smooth_transitions_and_corridor_centering(self):
        with open(self.battle_css_path, "r", encoding="utf-8") as f:
            content = f.read()
        self.assertIn("filter 0.25s ease", content)
        self.assertIn("height 0.1s linear", content)
        self.assertIn(".answer-input-wrapper.corridor-mode \x23problemDisplay", content)
        self.assertTrue("letter-spacing: 0.05em" in content or "letter-spacing: 0.10em" in content)

    def test_dot_single_stack_strike_rule(self):
        with open(self.combat_engine_path, "r", encoding="utf-8") as f:
            content = f.read()
        burn_match = re.search(r'type:\s*"BURN",\s*stacks:\s*1,', content)
        bleed_match = re.search(r'type:\s*"BLEED",\s*stacks:\s*1,', content)
        poison_match = re.search(r'type:\s*"POISON",\s*stacks:\s*1,', content)
        sepsis_match = re.search(r'type:\s*"SEPSIS",\s*stacks:\s*1,', content)
        self.assertIsNotNone(burn_match)
        self.assertIsNotNone(bleed_match)
        self.assertIsNotNone(poison_match)
        self.assertIsNotNone(sepsis_match)

    def test_combat_dead_air_delays_reduced(self):
        with open(self.combat_engine_path, "r", encoding="utf-8") as f:
            content = f.read()
        self.assertIn("postTurnDelay = 450;", content)
        self.assertIn("postTurnDelay = 250;", content)
        self.assertIn("animMs = 450;\n    let pauseMs = 200;", content)

    def test_rebalanced_common_outlier_perks(self):
        with open(self.perks_catalog_path, "r", encoding="utf-8") as f:
            content = f.read()
        self.assertIn("All player HP restoration effects are amplified by +18%", content)
        self.assertIn("reducing all self-damage from mistakes by 20%", content)
        self.assertIn("20% AV delay reduction", content)

    def test_perk_prerequisite_gating_and_exotic_exemption(self):
        js_cmd = """
        const { PERKS_CATALOG, PerkDraftingManager } = require('./static/js/data/perks_catalog.js');
        const scholarRare = PERKS_CATALOG['scholar_spectacles'];
        const scholarEpic = Object.values(PERKS_CATALOG).find(p => p.set === 'SCHOLAR' && p.tier === 'EPIC');
        const avatarEpic = Object.values(PERKS_CATALOG).find(p => p.set === 'AVATAR' && p.tier === 'EPIC');
        const standaloneRare = PERKS_CATALOG['rare_caffeine_patch'];

        const r1 = PerkDraftingManager.isPerkEligibleForDraft(scholarRare, []);
        const r2 = PerkDraftingManager.isPerkEligibleForDraft(scholarRare, ['scholar_quill']);
        const r3 = avatarEpic ? PerkDraftingManager.isPerkEligibleForDraft(avatarEpic, [], 10) : true;
        const r4 = PerkDraftingManager.isPerkEligibleForDraft(standaloneRare, []);

        console.log(JSON.stringify({
            scholarRareBlocked: r1 === false,
            scholarRareAllowedWithCommon: r2 === true,
            avatarExoticAllowed: r3 === true,
            standaloneAllowed: r4 === true
        }));
        """
        proc = subprocess.run(["node", "-e", js_cmd], cwd=self.root_dir, capture_output=True, text=True)
        self.assertEqual(proc.returncode, 0, msg=proc.stderr)
        res = json.loads(proc.stdout.strip())
        self.assertTrue(res["scholarRareBlocked"])
        self.assertTrue(res["scholarRareAllowedWithCommon"])
        self.assertTrue(res["avatarExoticAllowed"])
        self.assertTrue(res["standaloneAllowed"])

    def test_simple_descriptions_qualitative_integrity(self):
        js_cmd = """
        const { PERKS_CATALOG, PerkDraftingManager } = require('./static/js/data/perks_catalog.js');
        let failed = [];
        Object.values(PERKS_CATALOG).forEach(p => {
            const s = PerkDraftingManager.getSimpleDescription(p);
            if (!s || s.length === 0) {
                failed.push({ id: p.id, reason: 'empty' });
            } else if (/\\d+%/.test(s)) {
                failed.push({ id: p.id, reason: 'contains_pct', text: s });
            }
        });
        console.log(JSON.stringify({ total: Object.keys(PERKS_CATALOG).length, failedCount: failed.length, failed }));
        """
        proc = subprocess.run(["node", "-e", js_cmd], cwd=self.root_dir, capture_output=True, text=True)
        self.assertEqual(proc.returncode, 0, msg=proc.stderr)
        res = json.loads(proc.stdout.strip())
        self.assertEqual(res["failedCount"], 0)
        self.assertEqual(res["total"], 198)

    def test_character_combat_quips_and_bubble_duration(self):
        with open(self.global_js_path, "r", encoding="utf-8") as f:
            content = f.read()
        self.assertIn("MAJOR_COMBAT_QUIPS", content)
        self.assertIn("Quantum collapse observed!", content)
        self.assertIn("Zero compilation warnings!", content)
        self.assertIn("Q.E.D.!", content)
        self.assertIn("shoutPlayerBubble(text, durationMs = 1200", content)
        self.assertIn("pause-set-weight-tooltip", content)

if __name__ == "__main__":
    unittest.main()
