import unittest
import os
import re

class TestBatchP485DebriefPersistence(unittest.TestCase):
    def test_geometry_factory_object_unpacking(self):
        js_path = os.path.join("static", "js", "render", "geometry_factory.js")
        with open(js_path, "r", encoding="utf-8") as f:
            content = f.read()
        self.assertIn("typeof characterKey === \x22object\x22", content)
        self.assertIn("characterKey.key || characterKey.id", content)

    def test_arena_view_controller_constructor_contract(self):
        js_path = os.path.join("static", "js", "controllers", "arena_view_controller.js")
        with open(js_path, "r", encoding="utf-8") as f:
            content = f.read()
        self.assertIn("constructor(options = {})", content)
        self.assertIn("this.root = options.root ||", content)

        app_path = os.path.join("static", "js", "dev", "combat_lab_app.js")
        with open(app_path, "r", encoding="utf-8") as f:
            app_content = f.read()
        self.assertIn("root: document", app_content)

    def test_battle_css_turn_timer_no_background_transition(self):
        css_path = os.path.join("static", "css", "battle.css")
        with open(css_path, "r", encoding="utf-8") as f:
            content = f.read()
        m = re.search(r"\.turn-timer-bar\s*\{([^}]+)\}", content)
        self.assertIsNotNone(m)
        rule = m.group(1)
        self.assertNotIn("background 0.25s", rule)
        self.assertNotIn("filter 0.25s", rule)
        self.assertIn("height", rule)

    def test_global_guest_persistence_and_timer_snapping(self):
        js_path = os.path.join("static", "js", "global.js")
        with open(js_path, "r", encoding="utf-8") as f:
            content = f.read()
        self.assertIn("mathinik_guest_runs", content)
        self.assertIn("mathinik_guest_honors", content)
        self.assertIn("hydrateGuestHistoryTables", content)
        self.assertIn("timerPct >= 85", content)
        self.assertIn("timerPct >= 70", content)

    def test_briefing_triple_badges_packing(self):
        html_path = os.path.join("templates", "briefing.html")
        with open(html_path, "r", encoding="utf-8") as f:
            html = f.read()
        briefing_js_path = os.path.join("static", "js", "briefing.js")
        briefing_content = html
        if os.path.exists(briefing_js_path):
            with open(briefing_js_path, "r", encoding="utf-8") as f:
                briefing_content += f.read()
        self.assertIn("has-triple-badges", briefing_content)

        css_path = os.path.join("static", "css", "briefing.css")
        with open(css_path, "r", encoding="utf-8") as f:
            css = f.read()
        self.assertIn(".major-card-compact-badges.has-triple-badges", css)
        self.assertTrue("padding: 2px 4.5px" in css or "padding: 1.5px 4px" in css or "padding: 1px 3px" in css)
        self.assertTrue("gap: 2.5px" in css or "gap: 2px" in css)

    def test_codex_envelope_bar_luminosity_and_contrast(self):
        css_path = os.path.join("static", "css", "codex.css")
        with open(css_path, "r", encoding="utf-8") as f:
            css = f.read()
        self.assertTrue("\x23ffffff 0%, \x23e2e8f0 100%" in css or "\x23e2e8f0 0%, \x23cbd5e1 100%" in css)
        self.assertIn("color: \x23090d16", css)
        self.assertTrue("\x23fef08a 0%, \x23facc15 100%" in css or "\x23fef9c3 0%, \x23facc15 100%" in css)
        self.assertTrue("\x237dd3fc 0%, \x2338bdf8 100%" in css or "\x23bae6fd 0%, \x2338bdf8 100%" in css)
        self.assertIn("\x23fdba74 0%, \x23fb923c 100%", css)
        self.assertIn("\x23fda4af 0%, \x23f43f5e 100%", css)

    def test_boss_rig_elevations(self):
        js_path = os.path.join("static", "js", "render", "vector_registry.js")
        with open(js_path, "r", encoding="utf-8") as f:
            js = f.read()
        self.assertIn("5050", js)
        self.assertIn("prussian", js)
        self.assertIn("B_n = Bernoulli", js)
        self.assertIn("punchcard_tape", js)
        self.assertIn("H(X)=-Σ P log P", js)
        self.assertIn("sphere_glow", js)

    def test_moniker_terminology_and_shannon(self):
        cat_path = os.path.join("static", "js", "data", "enemies_catalog.js")
        with open(cat_path, "r", encoding="utf-8") as f:
            cat = f.read()
        self.assertIn("Claude Shannon", cat)

        briefing_js_path = os.path.join("static", "js", "briefing.js")
        with open(briefing_js_path, "r", encoding="utf-8") as f:
            brief = f.read()
        self.assertIn("HYPERBOREAN APOLLO", brief)
        self.assertIn("FATHER OF INFORMATION THEORY", brief)

    def test_debrief_cta_arrow_removed(self):
        battle_path = os.path.join("templates", "battle.html")
        with open(battle_path, "r", encoding="utf-8") as f:
            battle = f.read()
        self.assertIn("btnCompactExamineDebrief", battle)
        self.assertIn("EXAMINE DEBRIEF DOSSIER", battle)
        self.assertNotIn("EXAMINE DEBRIEF DOSSIER &rarr;", battle)

    def test_codex_damage_filters_and_debuff_tag(self):
        codex_path = os.path.join("templates", "codex.html")
        with open(codex_path, "r", encoding="utf-8") as f:
            codex = f.read()
        self.assertIn("id: \x22PHYSICAL\x22", codex)
        self.assertIn("id: \x22MAGIC\x22", codex)
        self.assertIn("id: \x22TRUE\x22", codex)
        self.assertIn("displayType = rawType === \x22ATTACK_DEBUFF\x22 ? \x22DEBUFF\x22 : rawType", codex)

if __name__ == "__main__":
    unittest.main()
