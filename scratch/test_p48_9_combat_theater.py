import unittest
import re

class TestBatchP489CombatTheater(unittest.TestCase):
    def test_relic_modal_structure_battle_html(self):
        with open("templates/battle.html", "r", encoding="utf-8") as f:
            content = f.read()
        self.assertIn('class="modal-backdrop relic-award-modal"', content)
        self.assertIn('class="modal-content relic-award-card"', content)
        self.assertIn('id="relicAwardModal"', content)
        self.assertIn('id="btnClaimRelic"', content)

    def test_enemy_card_structure_battle_html(self):
        with open("templates/battle.html", "r", encoding="utf-8") as f:
            content = f.read()
        self.assertIn('id="enemyName" style="display: none;"', content)
        self.assertIn('id="enemyBlunder" style="display: none;"', content)
        self.assertIn('class="combatant-name-row enemy-telegraph-row"', content)
        self.assertIn('class="stats-row enemy-stats-row"', content)
        self.assertIn('class="stat-chip">ATK:', content)
        self.assertIn('class="stat-chip">DEF:', content)
        self.assertIn('class="stat-chip">RES:', content)
        self.assertIn('class="stat-chip">SPD:', content)

    def test_boss_shield_docking_battle_html(self):
        with open("templates/battle.html", "r", encoding="utf-8") as f:
            content = f.read()
        self.assertIn('class="boss-grand-shield-pill hidden"', content)
        self.assertIn('id="bossGrandShieldPill"', content)
        match = re.search(r'<div class="boss-grand-hp-track">.*?<span[^>]*id="bossGrandShieldPill".*?</div>', content, re.DOTALL)
        self.assertIsNotNone(match)

    def test_combat_feed_markup_battle_html(self):
        with open("templates/battle.html", "r", encoding="utf-8") as f:
            content = f.read()
        self.assertIn('tactical-combat-feed', content)
        self.assertIn('combatLogContainer', content)

    def test_vertical_timer_notches_battle_css(self):
        with open("static/css/battle.css", "r", encoding="utf-8") as f:
            css = f.read()
        self.assertIn("bottom: 85%;", css)
        self.assertIn("bottom: 70%;", css)
        self.assertNotIn("top: 9%;", css)
        self.assertNotIn("top: 19%;", css)

    def test_stat_plate_symmetry_battle_css(self):
        with open("static/css/battle.css", "r", encoding="utf-8") as f:
            css = f.read()
        self.assertNotIn("min-height: 124px", css)
        self.assertIn("height: 96px !important;", css)
        self.assertIn("min-height: 96px !important;", css)
        self.assertIn("max-height: 96px !important;", css)

    def test_enemy_telegraph_box_battle_css(self):
        with open("static/css/battle.css", "r", encoding="utf-8") as f:
            css = f.read()
        self.assertIn(".enemy-telegraph-row", css)
        self.assertIn(".enemy-plate .enemy-telegraph-box", css)
        self.assertIn(".enemy-stats-row .stat-chip", css)

    def test_boss_shield_pill_battle_css(self):
        with open("static/css/battle.css", "r", encoding="utf-8") as f:
            css = f.read()
        match = re.search(r'\.boss-grand-shield-pill\s*\{([^}]+)\}', css)
        self.assertIsNotNone(match)
        block = match.group(1)
        self.assertIn("position: absolute;", block)
        self.assertIn("right: 6px;", block)
        self.assertIn("border-radius: 9999px;", block)

    def test_combo_glow_attenuation_battle_css(self):
        with open("static/css/battle.css", "r", encoding="utf-8") as f:
            css = f.read()
        self.assertNotIn("0 0 40px \x23f59e0b", css)
        self.assertNotIn("0 0 28px rgba(239, 68, 68, 0.6)", css)
        self.assertIn("0 0 8px rgba(245, 158, 11, 0.45)", css)
        self.assertIn("0 0 10px rgba(239, 68, 68, 0.5)", css)

    def test_tactical_combat_feed_battle_css(self):
        with open("static/css/battle.css", "r", encoding="utf-8") as f:
            css = f.read()
        self.assertIn("padding: 4px 12px 8px 12px;", css)
        self.assertIn("height: 64px;", css)
        self.assertIn("scroll-margin-bottom: 6px;", css)

    def test_relic_modal_lifecycle_global_js(self):
        with open("static/js/global.js", "r", encoding="utf-8") as f:
            js = f.read()
        self.assertIn("openModal(dom.relicAwardModal)", js)
        self.assertIn("closeModal(dom.relicAwardModal)", js)
        self.assertIn("dom.btnClaimRelic.focus()", js)
        self.assertIn("if (dom.btnClaimRelic) dom.btnClaimRelic.click();", js)

    def test_combat_engine_relic_safeguard(self):
        with open("static/js/combat_engine.js", "r", encoding="utf-8") as f:
            js = f.read()
        self.assertIn("this._pendingRelicDone = completeRelic;", js)
        self.assertIn("if (this.state === \"VICTORY\" && this._pendingRelicDone)", js)

    def test_timer_threshold_synchronization_global_js(self):
        with open("static/js/global.js", "r", encoding="utf-8") as f:
            js = f.read()
        self.assertIn("timerPct >= 85", js)
        self.assertIn("timerPct >= 70", js)

if __name__ == "__main__":
    unittest.main()
