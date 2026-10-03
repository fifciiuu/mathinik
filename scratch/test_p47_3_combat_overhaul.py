import unittest
import re

class TestBatchP473CombatOverhaul(unittest.TestCase):
    def test_combat_overhaul_invariants(self):
        with open("templates/battle.html", encoding="utf-8") as f:
            html_content = f.read()
        with open("static/css/battle.css", encoding="utf-8") as f:
            css_content = f.read()
        with open("static/js/global.js", encoding="utf-8") as f:
            global_js = f.read()
        with open("static/js/combat_engine.js", encoding="utf-8") as f:
            combat_js = f.read()
        with open("static/js/data/perks_catalog.js", encoding="utf-8") as f:
            perks_js = f.read()
        with open("static/js/ui/status_tray_controller.js", encoding="utf-8") as f:
            status_js = f.read()

        self.assertIn("id=\"combatEquationBox\"", html_content)
        duel_stage_idx = html_content.find("id=\"hallwayDuelStage\"")
        camera_idx = html_content.find("id=\"hallwayStageCamera\"")
        eq_idx = html_content.find("id=\"combatEquationBox\"")
        self.assertTrue(duel_stage_idx != -1 and camera_idx != -1 and eq_idx != -1)
        self.assertTrue(duel_stage_idx < eq_idx)

        self.assertNotIn("enemy-boss-status-row", html_content)
        self.assertNotIn("enemy-boss-status-row", css_content)
        self.assertNotIn("enemyBossStatusRow", status_js)

        self.assertIn("pauseMajorTraitBox", html_content)
        self.assertIn("pauseMajorTraitBox", css_content)
        self.assertIn("pauseMajorTraitBox", global_js)
        self.assertNotIn("pausePlayerAbilitiesList", html_content)

        self.assertIn("grid-template-rows: 1fr 70px;", css_content)
        self.assertIn("height: 70px;", css_content)
        self.assertIn("max-height: 70px;", css_content)
        self.assertIn("clamp(280px, 32vw, 440px)", css_content)
        self.assertIn("transform: translateX(-50%);", css_content)

        self.assertNotIn("razors-edge-badge", css_content)
        self.assertNotIn("razorsEdgeBadgePop", css_content)
        self.assertNotIn("razors-edge-badge", global_js)

        self.assertIn("top: max(8px, calc(100% - 220px));", css_content)
        self.assertIn(".fighter-pod:has(.speech-bubble.visible)", css_content)
        self.assertTrue(
            ("body.pacing-snappy .speech-bubble" in css_content or "body.anim-off .speech-bubble" in css_content)
        )

        self.assertIn("pip-tier-common", css_content)
        self.assertIn("pip-tier-rare", css_content)
        self.assertIn("pip-tier-epic", css_content)
        self.assertIn("pip-tier-legendary", css_content)
        self.assertNotIn(".pause-set-pip.pip-notch", css_content)

        self.assertIn("runContinuousTimerFrame", global_js)
        self.assertIn("slotEquationBoxForViewport", global_js)
        self.assertIn("clearEnemyBubble", global_js)
        self.assertIn("shoutEnemyBubble", global_js)

        self.assertIn("if (p.tier === \"EPIC\" && roundNumber < 10) return false;", perks_js)
        self.assertIn("if (p.tier === \"LEGENDARY\" && roundNumber < 15) return false;", perks_js)

        self.assertIn("clearTurnCountdown() {", combat_js)
        ct_match = re.search(r"clearTurnCountdown\(\)\s*\{([^}]+)\}", combat_js)
        self.assertIsNotNone(ct_match)
        self.assertNotIn("victoryProceedTimer", ct_match.group(1))

        self.assertIn("Boolean(this.enemy && this.enemy.isBoss)", combat_js)

        self.assertIn("thermo_burner", combat_js)
        self.assertIn("thermo_convection", combat_js)
        self.assertIn("phlebotomy_lancet", combat_js)
        self.assertIn("phlebotomy_tourniquet", combat_js)
        self.assertIn("toxicology_vial", combat_js)
        self.assertIn("toxicology_corrosive", combat_js)
        self.assertIn("necrotic_scalpel", combat_js)
        self.assertIn("necrotic_culture", combat_js)

if __name__ == "__main__":
    unittest.main()
