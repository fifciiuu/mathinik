import unittest
import os
import re
from app import app

class TestP48CombatLab(unittest.TestCase):
    def test_security_gating_route(self):
        client = app.test_client()

        orig_debug = app.debug
        orig_env = os.environ.get("FLASK_ENV")

        try:
            app.debug = False
            if "FLASK_ENV" in os.environ:
                del os.environ["FLASK_ENV"]

            res_blocked = client.get("/dev/combat-lab")
            self.assertEqual(res_blocked.status_code, 404)

            app.debug = True
            res_allowed_debug = client.get("/dev/combat-lab")
            self.assertEqual(res_allowed_debug.status_code, 200)

            app.debug = False
            os.environ["FLASK_ENV"] = "development"
            res_allowed_dev = client.get("/dev/combat-lab")
            self.assertEqual(res_allowed_dev.status_code, 200)
        finally:
            app.debug = orig_debug
            if orig_env is not None:
                os.environ["FLASK_ENV"] = orig_env
            elif "FLASK_ENV" in os.environ:
                del os.environ["FLASK_ENV"]

    def test_quarantine_from_global_js(self):
        with open("templates/debug_lab.html", "r", encoding="utf-8") as f:
            html = f.read()

        self.assertNotIn("global.js", html)

        required_scripts = [
            "combat_engine.js",
            "render/vector_registry.js",
            "render/character_compositor.js",
            "render/geometry_factory.js",
            "data/perks_catalog.js",
            "data/enemies_catalog.js",
            "data/majors_catalog.js",
            "controllers/arena_view_controller.js",
            "controllers/combat_ui_bridge.js",
            "dev/combat_lab_app.js",
        ]
        for script in required_scripts:
            self.assertIn(script, html)

    def test_two_pane_hierarchy_and_hud(self):
        with open("templates/debug_lab.html", "r", encoding="utf-8") as f:
            html = f.read()

        self.assertIn('class="lab-stage-viewport"', html)
        self.assertIn('class="lab-cockpit-pane"', html)
        self.assertIn('id="hallwayDuelStage"', html)
        self.assertIn('id="hallwayStageCamera"', html)
        self.assertIn('id="telemetryMatrix"', html)
        self.assertIn('id="telemetryCamPanX"', html)
        self.assertIn('id="telemetryPacing"', html)
        self.assertIn('id="telemetryFps"', html)

        self.assertIn("tabRigs", html)
        self.assertIn("tabDamage", html)
        self.assertIn("tabMonteCarlo", html)
        self.assertIn("tabAudio", html)

        self.assertIn("[GRID]", html)
        self.assertIn("[AXIS]", html)
        self.assertIn("[HITBOX]", html)
        self.assertIn("0.05x", html)
        self.assertIn("+16ms", html)

    def test_arena_view_controller_structure(self):
        with open("static/js/controllers/arena_view_controller.js", "r", encoding="utf-8") as f:
            js = f.read()

        self.assertIn("class ArenaViewController", js)
        self.assertIn("toggleGrid(", js)
        self.assertIn("toggleAxes(", js)
        self.assertIn("toggleHitboxes(", js)
        self.assertIn("setTimeScale(", js)
        self.assertIn("stepFrame(", js)
        self.assertIn("getTimeScale(", js)
        self.assertIn("renderCandidate(", js)
        self.assertIn("renderOpponent(", js)
        self.assertIn("triggerMotion(", js)
        self.assertIn("triggerRazorsEdgeSequence(", js)
        self.assertIn("spawnFloatingCombatText(", js)
        self.assertIn("getTelemetry(", js)
        self.assertIn("startTelemetry(", js)
        self.assertIn("stopTelemetry(", js)
        self.assertIn("--lab-anim-scale", js)

    def test_combat_ui_bridge_structure_and_spectrum(self):
        with open("static/js/controllers/combat_ui_bridge.js", "r", encoding="utf-8") as f:
            js = f.read()

        self.assertIn("class CombatUIBridge", js)
        self.assertIn("calculateAndApplyDamage(", js)
        self.assertIn("injectAffliction(", js)
        self.assertIn("clearAfflictions(", js)
        self.assertIn("detonateStatusFusion(", js)
        self.assertIn("inspectTimerSpectrum(", js)
        self.assertIn("testBark(", js)

        self.assertIn("\x23ffffff", js)
        self.assertIn("\x23f59e0b", js)
        self.assertIn("timer-pulse-danger", js)
        self.assertIn("INFERNO_CATALYSIS", js)
        self.assertIn("HEMORRHAGIC_RUPTURE", js)
        self.assertIn("CATATONIA", js)

    def test_monte_carlo_perk_rules_integrity(self):
        with open("static/js/data/perks_catalog.js", "r", encoding="utf-8") as f:
            perks_code = f.read()

        self.assertIn("class PerkDraftingManager", perks_code)
        self.assertIn("generateDraftPool", perks_code)
        self.assertIn("isPerkEligibleForDraft", perks_code)
        self.assertIn("roundNumber < 10", perks_code)
        self.assertIn("roundNumber < 15", perks_code)

        with open("static/js/dev/combat_lab_app.js", "r", encoding="utf-8") as f:
            app_code = f.read()

        self.assertIn("btnRunMonteCarlo", app_code)
        self.assertIn("totalRuns = 1000", app_code)
        self.assertIn("epicBeforeR10Count", app_code)
        self.assertIn("legBeforeR15Count", app_code)
        self.assertIn("unearnedRungsCount", app_code)

if __name__ == "__main__":
    unittest.main()
