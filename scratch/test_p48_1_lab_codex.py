import unittest
import os
import re
from app import app

class TestP481LabCodex(unittest.TestCase):
    def test_codex_combinatory_fused_afflictions(self):
        with open("templates/codex.html", "r", encoding="utf-8") as f:
            html = f.read()

        self.assertIn("COMBINATORY FUSED AFFLICTIONS", html)
        self.assertIn("FUSED DOT", html)
        self.assertIn("FUSED HARD CC", html)

        self.assertIn("FUSION_RECIPES", html)
        self.assertIn("recipe-chip", html)
        self.assertIn("\"BURN\"", html)
        self.assertIn("\"BLEED\"", html)
        self.assertIn("\"POISON\"", html)
        self.assertIn("\"SEPSIS\"", html)
        self.assertIn("\"SLEEP\"", html)
        self.assertIn("\"STUN\"", html)

        self.assertIn("VOLATILE_COMBUSTION", html)
        self.assertIn("ACIDIC_PYRE", html)
        self.assertIn("HEMOTOXIN", html)
        self.assertIn("GANGRENE", html)
        self.assertIn("CYTOTOXIC_SHOCK", html)
        self.assertIn("CATATONIA", html)

        self.assertNotIn("(6 Reactions)", html)
        self.assertNotIn("(4 Statuses)", html)
        self.assertNotIn("(6 Buffs)", html)
        self.assertNotIn("Tactical Status Registry", html)

        with open("static/js/data/afflictions_catalog.js", "r", encoding="utf-8") as f:
            cat_js = f.read()

        self.assertIn("Cauterize", cat_js)
        self.assertIn("Volatile Combustion", cat_js)
        self.assertIn("Acidic Pyre", cat_js)
        self.assertIn("Hemotoxin", cat_js)
        self.assertIn("Gangrene", cat_js)
        self.assertIn("Cytotoxic Shock", cat_js)
        self.assertIn("Catatonia", cat_js)

    def test_codex_manual_tab_isolation(self):
        with open("static/css/codex.css", "r", encoding="utf-8") as f:
            css = f.read()

        self.assertIn("\x23codexListPane:not(.active)", css)
        self.assertIn("\x23codexInspectPane:not(.active)", css)
        self.assertIn("tab-manual-active", css)
        self.assertIn("display: none !important", css)
        self.assertIn("\x23codexManualViewport.active", css)
        self.assertIn("width: 100% !important", css)

        with open("templates/codex.html", "r", encoding="utf-8") as f:
            html = f.read()

        self.assertIn("tab-manual-active", html)

    def test_purge_of_fake_fusions(self):
        with open("static/js/controllers/combat_ui_bridge.js", "r", encoding="utf-8") as f:
            bridge_js = f.read()

        self.assertNotIn("INFERNO_CATALYSIS", bridge_js)
        self.assertNotIn("HEMORRHAGIC_RUPTURE", bridge_js)
        self.assertNotIn("NEURAL_COLLAPSE", bridge_js)

        canonical_fusions = [
            "CAUTERIZE",
            "VOLATILE_COMBUSTION",
            "ACIDIC_PYRE",
            "HEMOTOXIN",
            "GANGRENE",
            "CYTOTOXIC_SHOCK",
            "CATATONIA",
        ]
        for fusion in canonical_fusions:
            self.assertIn(fusion, bridge_js)

        self.assertIn("SEPSIS", bridge_js)

    def test_combat_lab_viewport_and_landscape_modal(self):
        with open("templates/debug_lab.html", "r", encoding="utf-8") as f:
            html = f.read()

        self.assertIn("id=\"hallwayDuelStage\"", html)
        self.assertIn("id=\"hallwayStageCamera\"", html)
        self.assertIn("id=\"labDiagnosticsModal\"", html)
        self.assertIn("id=\"btnModalClose\"", html)
        self.assertIn("id=\"btnDevConsoleToggle\"", html)
        self.assertIn("id=\"stanceToggleContainer\"", html)
        self.assertIn("id=\"labTelemetryHud\"", html)
        self.assertIn("HOTKEY: ` / KeyD", html)

        with open("static/css/dev/combat_lab.css", "r", encoding="utf-8") as f:
            css = f.read()

        self.assertIn(".lab-modal-backdrop", css)
        self.assertIn(".lab-cockpit-pane", css)
        self.assertIn("width: min(1100px, 92vw)", css)
        self.assertIn("max-height: 88vh", css)

    def test_major_metadata_and_stance_switching(self):
        with open("static/js/dev/combat_lab_app.js", "r", encoding="utf-8") as f:
            app_js = f.read()

        self.assertIn("Backquote", app_js)
        self.assertIn("KeyD", app_js)
        self.assertIn("isHybrid", app_js)
        self.assertIn("isBoss", app_js)
        self.assertIn("renderCandidateChips", app_js)
        self.assertIn("combatType", app_js)
        self.assertIn("Magic", app_js)
        self.assertNotIn("Arcane", app_js)

        with open("static/css/dev/combat_lab.css", "r", encoding="utf-8") as f:
            lab_css = f.read()

        self.assertIn(".lab-chip-melee", lab_css)
        self.assertIn(".lab-chip-ranged", lab_css)
        self.assertIn(".lab-chip-hybrid", lab_css)
        self.assertIn(".lab-chip-magic", lab_css)
        self.assertIn(".lab-chip-physical", lab_css)
        self.assertIn(".lab-chip-true", lab_css)

    def test_exhaustive_kinetic_triggers(self):
        with open("static/js/controllers/arena_view_controller.js", "r", encoding="utf-8") as f:
            arena_js = f.read()

        player_kinetics = [
            "solve_strike",
            "multi_hit_flurry",
            "fast_solve_crit",
            "ultrafast_crit",
            "dud_glance",
            "backfire",
            "fizzle",
            "self_buff",
            "shield_gain",
            "shield_shatter",
            "stagger_loop",
            "flinch",
            "flinch_light",
            "knockback_heavy",
            "dodge",
            "razor_overkill",
            "razor_survival",
            "defeat",
        ]
        for motion in player_kinetics:
            self.assertIn(f"\"{motion}\"", arena_js)

        enemy_kinetics = [
            "basic_strike",
            "multi_hit_channel",
            "heavy_strike",
            "self_shield_buff",
            "shield_shatter",
            "stagger_break",
            "stagger_loop",
            "flinch",
            "flinch_light",
            "dodge",
            "defeat",
        ]
        for motion in enemy_kinetics:
            self.assertIn(f"\"{motion}\"", arena_js)

        self.assertIn("player-melee-rush", arena_js)
        self.assertIn("enemy-melee-rush", arena_js)

        with open("static/css/battle.css", "r", encoding="utf-8") as f:
            battle_css = f.read()

        self.assertIn("bossFlinchRecoil", battle_css)

    def test_home_dev_lab_launcher(self):
        with open("app.py", "r", encoding="utf-8") as f:
            app_py = f.read()

        self.assertIn("is_dev = bool(app.debug or os.environ.get(\"FLASK_ENV\") == \"development\")", app_py)
        self.assertIn("render_template('home.html', stats=stats, is_dev=is_dev)", app_py)

        with open("templates/home.html", "r", encoding="utf-8") as f:
            home_html = f.read()

        self.assertIn("{% if is_dev %}", home_html)
        self.assertIn("id=\"btnHomeDevLab\"", home_html)
        self.assertIn("class=\"nav-action-btn nav-dev-lab-btn\"", home_html)
        self.assertIn("DEV LAB", home_html)

        with open("static/css/home.css", "r", encoding="utf-8") as f:
            home_css = f.read()

        self.assertIn(".nav-dev-lab-btn", home_css)
        self.assertIn(".dev-lab-tag", home_css)

    def test_gameplay_settings_live_binding(self):
        with open("templates/debug_lab.html", "r", encoding="utf-8") as f:
            lab_html = f.read()

        self.assertIn("tabSettings", lab_html)
        self.assertIn("grpSettingPacing", lab_html)
        self.assertIn("grpSettingShake", lab_html)
        self.assertIn("grpSettingVignette", lab_html)
        self.assertIn("grpSettingParticles", lab_html)
        self.assertIn("grpSettingDynamicMath", lab_html)
        self.assertIn("grpSettingGhostPacing", lab_html)

        with open("static/js/dev/combat_lab_app.js", "r", encoding="utf-8") as f:
            app_js = f.read()

        self.assertIn("setAnimPacing", app_js)
        self.assertIn("setScreenShake", app_js)
        self.assertIn("setVignette", app_js)
        self.assertIn("setParticles", app_js)
        self.assertIn("setDynamicMathScaling", app_js)
        self.assertIn("setGhostPacing", app_js)

if __name__ == "__main__":
    unittest.main()
