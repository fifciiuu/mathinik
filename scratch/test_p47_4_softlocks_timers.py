import unittest
import re

class TestBatchP474SoftlocksTimers(unittest.TestCase):
    def setUp(self):
        with open("templates/battle.html", encoding="utf-8") as f:
            self.battle_html = f.read()
        with open("templates/base.html", encoding="utf-8") as f:
            self.base_html = f.read()
        with open("static/css/battle.css", encoding="utf-8") as f:
            self.battle_css = f.read()
        with open("static/js/global.js", encoding="utf-8") as f:
            self.global_js = f.read()
        with open("static/js/combat_engine.js", encoding="utf-8") as f:
            self.combat_js = f.read()
        with open("static/js/settings_manager.js", encoding="utf-8") as f:
            self.settings_js = f.read()

    def test_ditch_svg_perimeter_and_dynamic_glow(self):
        self.assertNotIn("class=\"equation-timer-svg\"", self.battle_html)
        self.assertNotIn(".equation-timer-svg", self.battle_css)
        self.assertNotIn(".equation-timer-edge", self.battle_css)
        self.assertIn("--timer-color", self.battle_css)
        self.assertIn("--timer-glow", self.battle_css)
        self.assertIn("function applyDynamicTimerGlow(timerPct)", self.global_js)
        self.assertIn("function resetDynamicTimerGlow()", self.global_js)
        self.assertIn(".timer-pulse-danger", self.battle_css)
        self.assertIn("emergencyTimerPulse", self.battle_css)

    def test_pacing_unification_and_descriptions(self):
        snappy_desc = "Hyper-fast arcade cadence with instant text reveals and zero animation delays."
        standard_desc = "Balanced gameplay rhythm with crisp combat flow and responsive impact staging."
        cinematic_desc = "Deliberate, dramatic choreography with full kinetic wind-ups and extended visual spectacle."

        self.assertIn(snappy_desc, self.battle_html)
        self.assertIn(standard_desc, self.battle_html)
        self.assertIn(cinematic_desc, self.battle_html)

        self.assertIn(snappy_desc, self.base_html)
        self.assertIn(standard_desc, self.base_html)
        self.assertIn(cinematic_desc, self.base_html)

        self.assertIn(snappy_desc, self.settings_js)
        self.assertIn(standard_desc, self.settings_js)
        self.assertIn(cinematic_desc, self.settings_js)

        self.assertIn("pacing-snappy", self.settings_js)
        self.assertIn("pacing-standard", self.settings_js)
        self.assertIn("pacing-cinematic", self.settings_js)

        self.assertIn("body.pacing-snappy .speech-bubble", self.battle_css)
        self.assertIn("display: none !important;", self.battle_css)

    def test_combat_softlocks_and_debrief_redirect(self):
        self.assertIn("z-index: 1200 !important;", self.battle_css)
        self.assertIn("compactEndModal", self.battle_css)

        self.assertIn("dom.pauseModal.style.display = \"none\";", self.global_js)
        self.assertIn("window.location.href = \"/debrief\";", self.global_js)
        self.assertIn("10000", self.global_js)

        hash_char = chr(35)
        self.assertIn(".answer-input-wrapper.defeat-mode " + hash_char + "answerInput", self.battle_css)
        self.assertIn(".answer-input-wrapper.defeat-mode " + hash_char + "equationEquals", self.battle_css)
        self.assertIn(".answer-input-wrapper.defeat-mode .equation-question-mark", self.battle_css)
        self.assertIn("text-align: center !important;", self.battle_css)

        self.assertIn("combatEngine.state === \"DEFEAT\"", self.global_js)
        self.assertIn("combatEngine.state === \"GRADUATED\"", self.global_js)

    def test_razor_camera_reset_helper(self):
        self.assertIn("function resetRazorCamera()", self.global_js)
        self.assertIn("camera-razors-edge", self.global_js)
        self.assertIn("camera-razors-edge-flurry", self.global_js)
        self.assertIn("razors-edge-active", self.global_js)

        self.assertIn("68% 42%", self.battle_css)
        self.assertIn("var(--cam-pan-x, -3%)", self.battle_css)

    def test_session_hydration_on_reload(self):
        self.assertIn("mathinik_battle_session", self.global_js)
        self.assertIn("hydratedRound", self.global_js)
        self.assertIn("selectEnemyForRound(hydratedRound", self.global_js)
        self.assertIn("combatEngine.isTurnResolving = false;", self.global_js)
        self.assertIn("combatEngine.turnTimer", self.global_js)

        session_payload_match = re.search(r"relics:\s*player\s*&&", self.global_js)
        self.assertIsNotNone(session_payload_match)

    def test_ultra_fast_mechanics_and_viewport_polish(self):
        self.assertIn("isUltraFast", self.combat_js)
        self.assertIn("Ultra-Fast Solve: Awarded +1 additional Agility pip!", self.combat_js)
        self.assertIn("[CRIT]", self.combat_js)

        self.assertIn("clamp(13px, 1.6vw, 18px)", self.battle_css)
        self.assertIn("letter-spacing: 0.05em", self.battle_css)

        self.assertIn("clamp(3, var(--shock-scale, 8), 12)", self.battle_css)
        self.assertIn("Math.min(12, Math.max(3, scale))", self.global_js)

if __name__ == "__main__":
    unittest.main()
