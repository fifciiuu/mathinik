import unittest
import os
import re

class TestP482CodexBriefing(unittest.TestCase):
    def test_enemy_props_and_inspect_facing(self):
        with open("static/js/render/geometry_factory.js", "r", encoding="utf-8") as f:
            js = f.read()

        self.assertIn('role === "inspect"', js)
        self.assertIn("rotate(12 80 59)", js)
        self.assertIn("rotate(10 81 56)", js)

        with open("static/js/render/asset_resolver.js", "r", encoding="utf-8") as f:
            res_js = f.read()

        self.assertIn('role || "enemy"', res_js)
        self.assertIn('role || "player"', res_js)

    def test_descartes_rig_elevation(self):
        with open("static/js/render/vector_registry.js", "r", encoding="utf-8") as f:
            js = f.read()

        self.assertIn("cartesian_core", js)
        self.assertIn("halo-spin-cw", js)
        self.assertIn("halo-spin-ccw", js)
        self.assertIn("+X", js)
        self.assertIn("+Y", js)
        self.assertIn("+Z", js)
        self.assertIn("cogito, ergo sum", js)
        self.assertIn("_pat_grid", js)
        self.assertIn("rapier_blade", js)
        self.assertIn("rapier_gold", js)

    def test_codex_solve_engine_and_matrix(self):
        with open("templates/codex.html", "r", encoding="utf-8") as f:
            html = f.read()

        self.assertIn("ULTRA-FAST ZONE", html)
        self.assertIn("FAST ZONE", html)
        self.assertIn("STANDARD ZONE", html)
        self.assertIn("DUD ZONE", html)
        self.assertIn("PANIC ZONE", html)

        self.assertNotIn("(remaining time >= 70)", html)
        self.assertNotIn("(e.g. cs pipelined execution)", html)
        self.assertNotIn("(base-2/base-16)", html)

        self.assertIn("Both Fast and Ultra-Fast solves deal the same base critical damage bonus", html)
        self.assertIn("+2 Agility pips", html)
        self.assertIn("+1 Agility pip", html)

    def test_codex_enemy_lore_and_taxonomy(self):
        with open("templates/codex.html", "r", encoding="utf-8") as f:
            html = f.read()

        self.assertIn('"enemies", assetKey, 42, "", "inspect"', html)
        self.assertIn('"enemies", assetKey, 72, "", "inspect"', html)
        self.assertIn('subText = `\x24{item.realm === "NETHERCORE" ? "NETHER" : "OVER"} \u2022 R\x24{item.round}`;', html)
        self.assertIn("procrastinating_freshman", html)
        self.assertIn("Firmly convinced that an eight-page research paper", html)
        self.assertIn("silicon_freshman", html)
        self.assertIn("overclocked_ta", html)

    def test_codex_afflictions_and_pills(self):
        with open("templates/codex.html", "r", encoding="utf-8") as f:
            html = f.read()

        self.assertIn("Combinatory Fused Afflictions", html)
        self.assertIn("Damage Over Time", html)
        self.assertIn("Debuffs", html)
        self.assertIn("Control", html)
        self.assertIn("Buffs", html)

        self.assertIn('categoryTag = "DOT"', html)
        self.assertIn('categoryTag = "DEBUFF"', html)
        self.assertIn('categoryTag = "BUFF"', html)

        self.assertNotIn("[UNCLEANSABLE]", html)
        self.assertNotIn("[BURN]", html)
        self.assertNotIn("[BLEED]", html)
        self.assertNotIn("[POISON]", html)
        self.assertIn('label: "BURN"', html)

    def test_codex_milestone_roadmap_and_tiers(self):
        with open("templates/codex.html", "r", encoding="utf-8") as f:
            html = f.read()

        self.assertIn("PYTHAGORAS / BABBAGE", html)
        self.assertIn("NEWTON / TESLA", html)
        self.assertIn("GAUSS / LOVELACE", html)
        self.assertIn("EULER / VON NEUMANN", html)
        self.assertIn("DESCARTES / SHANNON", html)
        self.assertIn("EINSTEIN / TURING", html)
        self.assertIn("TITAN BOSS", html)
        self.assertIn("PINNACLE BOSS", html)

        self.assertIn("\x23c084fc", html)
        self.assertIn("\x23fbbf24", html)
        self.assertIn("\x23ffffff", html)

    def test_codex_css_idle_and_pills(self):
        with open("static/css/codex.css", "r", encoding="utf-8") as f:
            css = f.read()

        self.assertIn("width: min(1440px, 96vw);", css)
        self.assertIn("max-width: min(1440px, 96vw);", css)
        self.assertIn(".char-head", css)
        self.assertIn(".char-torso", css)
        self.assertIn(".char-left-arm", css)
        self.assertIn(".char-right-arm", css)
        self.assertIn(".char-shadow", css)
        self.assertIn("charHeadIdle", css)
        self.assertIn("charTorsoBreathe", css)
        self.assertIn("charLeftArmIdle", css)
        self.assertIn("charWandArmIdle", css)
        self.assertIn(".codex-card-badges-row", css)
        self.assertIn("min-height: 18px;", css)
        self.assertIn("height: 16px;", css)
        self.assertIn(".response-envelope-bar-wrap", css)

    def test_briefing_stage_02_and_03(self):
        with open("templates/briefing.html", "r", encoding="utf-8") as f:
            html = f.read()
        briefing_js_path = os.path.join("static", "js", "briefing.js")
        briefing_content = html
        if os.path.exists(briefing_js_path):
            with open(briefing_js_path, "r", encoding="utf-8") as f:
                briefing_content += f.read()

        self.assertIn('tier: "BOSS"', briefing_content)
        self.assertIn('tier: "TITAN BOSS"', briefing_content)
        self.assertIn('tier: "PINNACLE BOSS"', briefing_content)
        self.assertIn('tier-boss', briefing_content)
        self.assertIn('tier-titan', briefing_content)
        self.assertIn('tier-pinnacle', briefing_content)

        with open("static/css/briefing.css", "r", encoding="utf-8") as f:
            css = f.read()

        self.assertIn("\x23reconThreatCard.tier-boss", css)
        self.assertIn("\x23reconThreatCard.tier-titan", css)
        self.assertIn("\x23reconThreatCard.tier-pinnacle", css)
        self.assertIn("\x23c084fc", css)
        self.assertIn("\x23fbbf24", css)
        self.assertIn("\x23ffffff", css)
        self.assertIn("grid-template-columns: repeat(5, minmax(0, 1fr));", css)
        self.assertIn("min-height: 56px;", css)

    def test_profile_modal_and_viewports(self):
        with open("static/js/global.js", "r", encoding="utf-8") as f:
            js = f.read()

        self.assertIn('<div class="badge-honor-roll">HONOR ROLL</div>', js)
        self.assertNotIn("HONOR ROLL \u2022 FASTEST", js)

        with open("templates/profile.html", "r", encoding="utf-8") as f:
            html = f.read()

        self.assertIn("width: min(1440px, 96vw);", html)
        self.assertIn("max-width: min(1440px, 96vw);", html)
        settings_idx = html.find('id="btnProfileSettings"')
        home_idx = html.find('id="btnProfileHome"')
        self.assertTrue(settings_idx != -1 and home_idx != -1 and settings_idx < home_idx)

        with open("static/css/global.css", "r", encoding="utf-8") as f:
            css = f.read()

        self.assertIn(".profile-container", css)
        self.assertIn(".codex-page-container", css)
        self.assertIn("width: min(1440px, 96vw);", css)

if __name__ == "__main__":
    unittest.main()
