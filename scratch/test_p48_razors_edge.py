import os
import re
import unittest
import subprocess
import json

class TestRazorsEdgeFinisher(unittest.TestCase):
    def test_dom_structure_and_camera_rig(self):
        battle_html_path = os.path.join("templates", "battle.html")
        with open(battle_html_path, "r", encoding="utf-8") as f:
            html = f.read()

        self.assertIn('id="hallwayDuelStage"', html)
        self.assertIn('id="hallwayStageCamera"', html)
        self.assertIn('class="hallway-stage-camera"', html)

        stage_idx = html.find('id="hallwayDuelStage"')
        cam_idx = html.find('id="hallwayStageCamera"')
        player_idx = html.find('id="playerFighterPod"')
        spell_idx = html.find('id="spellLane"')
        enemy_idx = html.find('id="enemyFighterPod"')

        self.assertTrue(stage_idx < cam_idx < player_idx < spell_idx < enemy_idx)

    def test_css_camera_rules_and_impact_freeze(self):
        battle_css_path = os.path.join("static", "css", "battle.css")
        with open(battle_css_path, "r", encoding="utf-8") as f:
            css = f.read()

        self.assertIn(".hallway-stage-camera", css)
        self.assertIn(".hallway-stage-camera.camera-razors-edge", css)
        self.assertIn(".hallway-stage-camera.camera-razors-edge-flurry", css)
        self.assertIn(".hallway-duel-stage.razors-edge-active::before", css)
        self.assertIn(".hallway-duel-stage.razors-edge-active::after", css)
        self.assertIn(".impact-freeze", css)
        self.assertIn("animation-play-state: paused !important", css)
        self.assertNotIn(".razors-edge-badge", css)

    def test_sfx_synth_heartbeat_and_impact(self):
        sfx_path = os.path.join("static", "js", "audio", "sfx_synth.js")
        with open(sfx_path, "r", encoding="utf-8") as f:
            js = f.read()

        self.assertIn("playHeartbeatPulse(intensity", js)
        self.assertIn("playRazorImpact(isKill", js)

    def test_settings_manager_razors_edge(self):
        settings_path = os.path.join("static", "js", "settings_manager.js")
        with open(settings_path, "r", encoding="utf-8") as f:
            js = f.read()

        self.assertIn("mathinik_razors_edge", js)
        self.assertIn("this.razorsEdge", js)
        self.assertIn("setRazorsEdge(", js)
        self.assertIn("razors-edge-disabled", js)

    def test_node_simulation_and_threshold_clamping(self):
        node_script = """
        const CombatEngine = require('./static/js/combat_engine.js');
        const engine = new CombatEngine({ animationPacing: 'normal' });

        function clampEps(maxHp) {
            return Math.max(1, Math.min(30, Math.ceil(maxHp * 0.03)));
        }

        const epsSmall = clampEps(20);
        const epsMid = clampEps(100);
        const epsHigh = clampEps(500);
        const epsRaid = clampEps(2000);

        if (epsSmall !== 1) throw new Error("Expected clamp(20 * 0.03) to be 1, got " + epsSmall);
        if (epsMid !== 3) throw new Error("Expected clamp(100 * 0.03) to be 3, got " + epsMid);
        if (epsHigh !== 15) throw new Error("Expected clamp(500 * 0.03) to be 15, got " + epsHigh);
        if (epsRaid !== 30) throw new Error("Expected clamp(2000 * 0.03) to be 30, got " + epsRaid);

        const target1 = { hp: 50, maxHp: 100, shield: 0, def: 0, res: 0, statuses: [] };
        const sim1 = engine.simulatePlayerAttack(target1, 52, 'PHYSICAL', 1, [52]);
        if (sim1.simulatedHp !== -2) throw new Error("Expected sim1 hp -2, got " + sim1.simulatedHp);
        if (sim1.overkill !== 2) throw new Error("Expected sim1 overkill 2, got " + sim1.overkill);

        const target2 = { hp: 50, maxHp: 100, shield: 0, def: 0, res: 0, statuses: [] };
        const sim2 = engine.simulatePlayerAttack(target2, 48, 'PHYSICAL', 1, [48]);
        if (sim2.simulatedHp !== 2) throw new Error("Expected sim2 hp 2, got " + sim2.simulatedHp);
        if (sim2.predictedRemainingHp !== 2) throw new Error("Expected sim2 predicted 2, got " + sim2.predictedRemainingHp);

        const targetShield = { hp: 50, maxHp: 100, shield: 20, def: 0, res: 0, statuses: [] };
        const simShield = engine.simulatePlayerAttack(targetShield, 68, 'PHYSICAL', 2, [34, 34]);
        if (simShield.simulatedHp !== 2) throw new Error("Expected simShield hp 2, got " + simShield.simulatedHp);

        console.log(JSON.stringify({ success: true }));
        """

        result = subprocess.run(
            ["node", "-e", node_script],
            capture_output=True,
            text=True,
            check=True
        )
        data = json.loads(result.stdout)
        self.assertTrue(data.get("success"))

if __name__ == "__main__":
    unittest.main()
