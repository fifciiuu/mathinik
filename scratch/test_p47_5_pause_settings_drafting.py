import unittest
import re

class TestBatchP475PauseSettingsDrafting(unittest.TestCase):
    def setUp(self):
        with open("templates/battle.html", encoding="utf-8") as f:
            self.battle_html = f.read()
        with open("templates/base.html", encoding="utf-8") as f:
            self.base_html = f.read()
        with open("static/css/battle.css", encoding="utf-8") as f:
            self.battle_css = f.read()
        with open("static/css/global.css", encoding="utf-8") as f:
            self.global_css = f.read()
        with open("static/js/global.js", encoding="utf-8") as f:
            self.global_js = f.read()
        with open("static/js/settings_manager.js", encoding="utf-8") as f:
            self.settings_js = f.read()

    def test_pause_modal_close_button_and_scroll_panes(self):
        h = chr(35)
        self.assertIn(".pause-modal-header .modal-close-btn", self.battle_css)
        self.assertIn("top: 50%;", self.battle_css)
        self.assertIn("transform: translateY(-50%);", self.battle_css)
        self.assertIn("right: 18px;", self.battle_css)

        self.assertIn("height: min(680px, 86vh);", self.battle_css)
        self.assertIn("display: flex;", self.battle_css)
        self.assertIn("flex-direction: column;", self.battle_css)

        self.assertIn(".pause-tab-pane", self.battle_css)
        self.assertIn("flex: 1;", self.battle_css)
        self.assertIn("min-height: 0;", self.battle_css)
        self.assertIn("overflow-y: auto;", self.battle_css)

    def test_synergy_tooltip_pruning_and_status_pills(self):
        self.assertNotIn(": \"None\";", self.global_js)
        self.assertIn("synergyTooltipRows", self.global_js)
        self.assertIn("attachSynergyTooltip", self.global_js)
        self.assertIn(".pause-set-header", self.global_js)
        self.assertIn(".pause-set-status-badge", self.global_js)

        self.assertIn("pip-tier-common", self.battle_css)
        self.assertIn("pip-tier-rare", self.battle_css)
        self.assertIn("pip-tier-epic", self.battle_css)
        self.assertIn("pip-tier-legendary", self.battle_css)

        self.assertIn(".pause-set-pip::before", self.battle_css)
        self.assertIn(".pause-set-pip::after", self.battle_css)
        self.assertIn("content: none !important;", self.battle_css)

        self.assertIn(".pause-set-status-badge", self.battle_css)
        self.assertIn("margin-left: auto;", self.battle_css)

    def test_acquired_perks_rarity_badges_and_relics_empty_state(self):
        self.assertIn("pause-perk-tier-pill", self.global_js)
        self.assertIn("pause-perk-tier-pill", self.battle_css)

        expected_empty = "No Academic Titan Relics obtained."
        self.assertIn(expected_empty, self.global_js)

    def test_enemy_blunder_threat_chip(self):
        self.assertIn("intel-blunder-threat-chip", self.battle_html)
        self.assertIn("intel-blunder-threat-chip", self.battle_css)
        self.assertIn("blunder-metric-pill", self.battle_css)
        self.assertIn("blunder-metric-pill", self.battle_html)
        self.assertIn("blunder-metric-pill", self.global_js)

    def test_settings_header_renaming(self):
        self.assertIn("Gameplay Modifiers", self.battle_html)
        self.assertIn("Gameplay Modifiers", self.base_html)
        self.assertNotIn("Gameplay Modifiers & Pacing", self.battle_html)
        self.assertNotIn("Gameplay Modifiers & Pacing", self.base_html)

    def test_sliding_thumb_switches(self):
        toggles = [
            ("btnSettingsVignette", "btnPauseVignette"),
            ("btnSettingsParticles", "btnPauseParticles"),
            ("btnSettingsDynamicScaling", "btnPauseSettingsDynamicScaling"),
            ("btnSettingsGhostPacing", "btnPauseSettingsGhostPacing"),
            ("btnSettingsRazorsEdge", "btnPauseRazorsEdge"),
        ]
        for base_id, pause_id in toggles:
            self.assertIn(f"id=\"{base_id}\"", self.base_html)
            self.assertIn(f"id=\"{pause_id}\"", self.battle_html)

        self.assertIn("toggle-switch", self.global_css)
        self.assertIn("toggle-thumb", self.global_css)
        self.assertIn("data-state=\"on\"", self.global_css)

        self.assertIn("data-state", self.settings_js)
        self.assertIn("aria-checked", self.settings_js)
        self.assertIn("setRazorsEdge", self.settings_js)

    def test_tri_state_controls_preserved(self):
        self.assertIn("id=\"shakeOptions\"", self.base_html)
        self.assertIn("id=\"vfxOptions\"", self.base_html)
        self.assertIn("id=\"animPacingOptions\"", self.base_html)

        self.assertIn("id=\"pauseShakeOptions\"", self.battle_html)
        self.assertIn("id=\"pauseVfxOptions\"", self.battle_html)
        self.assertIn("id=\"pauseAnimPacingOptions\"", self.battle_html)

        self.assertIn("SNAPPY", self.base_html)
        self.assertIn("STANDARD", self.base_html)
        self.assertIn("CINEMATIC", self.base_html)

        self.assertIn("SNAPPY", self.battle_html)
        self.assertIn("STANDARD", self.battle_html)
        self.assertIn("CINEMATIC", self.battle_html)

    def test_scoped_tab_navigation(self):
        self.assertIn("settingsModal", self.settings_js)
        self.assertIn("pauseTabSettings", self.settings_js)
        self.assertIn("container.querySelectorAll", self.settings_js)

    def test_drafting_selection_polish(self):
        h = chr(35)
        self.assertIn("draft-view-mode-toggle", self.battle_html)
        self.assertIn("draft-mode-pill", self.battle_html)
        self.assertIn("SIMPLE", self.battle_html)
        self.assertIn("DETAILED", self.battle_html)

        self.assertIn("draft-mode-pill", self.global_js)

        self.assertIn(".perk-draft-card.selected", self.battle_css)
        self.assertIn(h + "facc15 !important", self.battle_css)
        self.assertIn("box-shadow: 0 0 16px rgba(250, 204, 21, 0.55)", self.battle_css)

        same_major_match = re.search(r"\.perk-draft-card\.same-major-recommended\s*\{([^}]+)\}", self.battle_css)
        self.assertIsNotNone(same_major_match)
        self.assertNotIn("!important", same_major_match.group(1))

        self.assertIn("draft-selected-badge", self.battle_css)
        self.assertIn("draft-selected-badge", self.global_js)
        self.assertIn("[SELECTED]", self.global_js)

        self.assertIn("ready-pulse", self.battle_css)
        self.assertIn("ready-pulse", self.global_js)

if __name__ == "__main__":
    unittest.main()
