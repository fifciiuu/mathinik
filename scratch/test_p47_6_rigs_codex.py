import unittest
import re

class TestP476RigsCodex(unittest.TestCase):
    def test_viewbox_standardization_and_grounding(self):
        geom_path = "static/js/render/geometry_factory.js"
        with open(geom_path, "r", encoding="utf-8") as f:
            geom_content = f.read()
        self.assertIn('viewBox="0 0 96 130"', geom_content)
        self.assertNotIn('viewBox="-16 0 132 142"', geom_content)
        self.assertIn('translate(96, 0) scale(-1, 1)', geom_content)

        vec_path = "static/js/render/vector_registry.js"
        with open(vec_path, "r", encoding="utf-8") as f:
            vec_content = f.read()
        self.assertIn('viewBox="0 0 96 130"', vec_content)

        with open("static/css/battle.css", "r", encoding="utf-8") as f:
            battle_css = f.read()
        self.assertIn(".fighter-avatar-wrapper {", battle_css)
        self.assertIn("align-items: flex-end;", battle_css)
        self.assertIn("justify-content: center;", battle_css)

    def test_boss_torso_transform_origin_and_flinch_scale(self):
        with open("static/css/battle.css", "r", encoding="utf-8") as f:
            battle_css = f.read()
        torso_match = re.search(r"\.char-torso\s*\{[^}]*transform-origin:\s*50%\s*100%;", battle_css)
        self.assertIsNotNone(torso_match)

        player_torso = re.search(r"\.player-wand-swing\s+\.char-torso\s*\{[^}]*transform-origin:\s*50%\s*100%;", battle_css)
        self.assertIsNotNone(player_torso)

        enemy_torso = re.search(r"\.enemy-wand-swing\s+\.char-torso\s*\{[^}]*transform-origin:\s*50%\s*100%;", battle_css)
        self.assertIsNotNone(enemy_torso)

        self.assertIn("@keyframes bossFlinchRecoil", battle_css)
        recoil_match = re.search(r"@keyframes\s+bossFlinchRecoil\s*\{([\s\S]*?\n\})", battle_css)
        self.assertIsNotNone(recoil_match)
        recoil_body = recoil_match.group(1)
        self.assertIn("scale(1.3)", recoil_body)
        self.assertIn("scale(1.22", recoil_body)
        self.assertNotIn("scale(0.85", recoil_body)

        flinch_rule = re.search(r"\.fighter-avatar-wrapper\.is-boss\.character-flinch-enemy[\s\S]*?\{[^}]*animation:\s*bossFlinchRecoil", battle_css)
        self.assertIsNotNone(flinch_rule)

    def test_idle_keyframe_loop_seams_and_prop_floating(self):
        with open("static/css/battle.css", "r", encoding="utf-8") as f:
            battle_css = f.read()
        with open("static/css/tokens.css", "r", encoding="utf-8") as f:
            tokens_css = f.read()

        fighter_bob_rule = re.search(r"\.fighter-avatar-wrapper\s*\{[^}]*animation:\s*fighterBob\s*2\.4s\s*ease-in-out\s*infinite;", battle_css)
        self.assertIsNotNone(fighter_bob_rule)

        fighter_bob_kf = re.search(r"@keyframes\s+fighterBob\s*\{([\s\S]*?\n\})", battle_css)
        self.assertIsNotNone(fighter_bob_kf)
        self.assertIn("0%,", fighter_bob_kf.group(1))
        self.assertIn("100%", fighter_bob_kf.group(1))
        self.assertIn("50%", fighter_bob_kf.group(1))

        boss_bob_kf = re.search(r"@keyframes\s+bossBob\s*\{([\s\S]*?\n\})", battle_css)
        self.assertIsNotNone(boss_bob_kf)
        self.assertIn("0%,", boss_bob_kf.group(1))
        self.assertIn("100%", boss_bob_kf.group(1))
        self.assertIn("50%", boss_bob_kf.group(1))

        head_kf = re.search(r"@keyframes\s+charHeadIdle\s*\{([\s\S]*?\n\})", battle_css)
        self.assertIsNotNone(head_kf)
        self.assertIn("0%,", head_kf.group(1))
        self.assertIn("100%", head_kf.group(1))

        torso_kf = re.search(r"@keyframes\s+charTorsoBreathe\s*\{([\s\S]*?\n\})", battle_css)
        self.assertIsNotNone(torso_kf)
        self.assertIn("0%,", torso_kf.group(1))
        self.assertIn("100%", torso_kf.group(1))

        relic_float_rule = re.search(r"\.relic-float-subtle\s*\{[^}]*animation:\s*relicFloatSubtle\s*2\.4s\s*ease-in-out\s*infinite;", tokens_css)
        self.assertIsNotNone(relic_float_rule)

    def test_combat_presentation_hooks(self):
        with open("static/js/global.js", "r", encoding="utf-8") as f:
            global_js = f.read()
        self.assertIn("function onCastPresentation(tier)", global_js)
        self.assertIn("window.onCastPresentation = onCastPresentation", global_js)
        self.assertIn("aura-flare-upward", global_js)
        self.assertIn("camera-quick-punch", global_js)
        self.assertIn("player-cast-crit", global_js)
        self.assertIn("stat-buff-pulse", global_js)

        with open("static/css/battle.css", "r", encoding="utf-8") as f:
            battle_css = f.read()
        self.assertIn(".camera-quick-punch", battle_css)
        self.assertIn(".player-cast-crit", battle_css)
        self.assertIn(".stat-buff-pulse", battle_css)
        self.assertIn(".unmirrored-prop", battle_css)

        with open("static/js/combat_engine.js", "r", encoding="utf-8") as f:
            combat_engine = f.read()
        self.assertIn('window.onCastPresentation("buff")', combat_engine)

    def test_codex_preview_bounds_and_tab_isolation(self):
        with open("templates/codex.html", "r", encoding="utf-8") as f:
            codex_html = f.read()
        with open("static/css/codex.css", "r", encoding="utf-8") as f:
            codex_css = f.read()

        isolation_rule = ".codex-tab-content:not(.active) {\n  display: none !important;\n}"
        self.assertIn(".codex-tab-content:not(.active)", codex_css)
        self.assertIn(".codex-tab-content:not(.active)", codex_html)

        self.assertIn('class="codex-list-pane codex-tab-content active"', codex_html)
        self.assertIn('class="codex-inspect-pane codex-tab-content active"', codex_html)
        self.assertIn('class="codex-manual-viewport codex-tab-content"', codex_html)

        self.assertIn(".codex-card-thumb svg", codex_css)
        self.assertIn(".codex-inspect-model-box svg", codex_css)
        self.assertIn(".codex-card-thumb svg", codex_html)
        self.assertIn(".codex-inspect-model-box svg", codex_html)

        self.assertIn('manualVp.classList.add("active")', codex_html)
        self.assertIn('listPane.classList.remove("active")', codex_html)
        self.assertIn('inspectPane.classList.remove("active")', codex_html)

    def test_volumetric_gradients_and_unmirrored_assets(self):
        with open("static/js/render/geometry_factory.js", "r", encoding="utf-8") as f:
            geom_js = f.read()
        self.assertIn("armGradId", geom_js)
        self.assertIn("shoeGradId", geom_js)
        self.assertIn('stroke="url(' + chr(35) + '${armGradId})"', geom_js)
        self.assertIn('fill="url(' + chr(35) + '${shoeGradId})"', geom_js)

        with open("static/js/render/vector_registry.js", "r", encoding="utf-8") as f:
            vec_js = f.read()
        self.assertIn("SKIN:", vec_js)
        self.assertIn('${p}_skin', vec_js)

        self.assertIn('<g class="unmirrored-prop">', geom_js)
        self.assertIn('unmirrored-prop', vec_js)

        with open("static/css/battle.css", "r", encoding="utf-8") as f:
            battle_css = f.read()
        self.assertIn(".character-enemy .unmirrored-prop", battle_css)

if __name__ == "__main__":
    unittest.main()
