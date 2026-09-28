import unittest
import re
from pathlib import Path

class TestP44aResponsiveArena(unittest.TestCase):
    def setUp(self):
        self.root = Path(__file__).resolve().parent.parent
        self.battle_html = (self.root / "templates" / "battle.html").read_text(encoding="utf-8")
        self.base_html = (self.root / "templates" / "base.html").read_text(encoding="utf-8")
        self.battle_css = (self.root / "static" / "css" / "battle.css").read_text(encoding="utf-8")
        self.settings_js = (self.root / "static" / "js" / "settings_manager.js").read_text(encoding="utf-8")
        self.storage_js = (self.root / "static" / "js" / "core" / "storage_manager.js").read_text(encoding="utf-8")
        self.global_js = (self.root / "static" / "js" / "global.js").read_text(encoding="utf-8")

    def test_container_hardening_and_zero_scroll(self):
        self.assertIn("height: 100dvh", self.battle_css)
        self.assertIn("overflow: hidden !important;", self.battle_css)
        self.assertNotIn("body:has(\\x23battleContainer) {\\n  overflow-y: auto", self.battle_css)
        self.assertNotIn(".battle-container {\n    overflow-y: visible !important;", self.battle_css)
        self.assertNotIn(".battle-container.has-virtual-keyboard {\n  height: auto !important;\n  min-height: 100vh;\n  max-height: none !important;\n  overflow-y: auto !important;", self.battle_css)

    def test_two_column_split_structure(self):
        self.assertIn('id="battleArenaLayout"', self.battle_html)
        self.assertIn('class="combat-theater-col"', self.battle_html)
        self.assertIn('class="arithmetic-cockpit-col"', self.battle_html)
        self.assertIn('.combat-theater-col', self.battle_css)
        self.assertIn('.arithmetic-cockpit-col', self.battle_css)
        self.assertIn('flex: 0 0 58%;', self.battle_css)
        self.assertIn('flex: 0 0 calc(42% - 8px);', self.battle_css)

    def test_live_stage_tooltips_purged(self):
        self.assertNotIn('id="playerIntelTooltip"', self.battle_html)
        self.assertNotIn('id="enemyIntelTooltip"', self.battle_html)
        self.assertNotIn('class="player-intel-tooltip"', self.battle_html)
        self.assertNotIn('class="enemy-intel-tooltip"', self.battle_html)
        self.assertNotIn('enemyIntelTooltip: document.getElementById', self.global_js)
        self.assertNotIn('playerIntelTooltip: document.getElementById', self.global_js)
        self.assertNotIn('initSingleActiveTooltipManager', self.global_js)

    def test_soft_keyboard_suppression_and_inputmode(self):
        input_tag = re.search(r'<input[^>]*id="answerInput"[^>]*>', self.battle_html)
        self.assertIsNotNone(input_tag)
        self.assertIn('inputmode="none"', input_tag.group(0))
        self.assertIn('autocomplete="off"', input_tag.group(0))
        self.assertIn('(pointer: coarse)', self.settings_js)
        self.assertIn('(pointer: coarse)', self.global_js)

    def test_virtual_keypad_toggle_purged(self):
        self.assertNotIn('id="btnSettingsVirtualKeyboard"', self.base_html)
        self.assertNotIn('id="btnPauseSettingsVirtualKeyboard"', self.battle_html)
        self.assertNotIn('this.virtualKeyboardBtns', self.settings_js)
        self.assertNotIn('setVirtualKeyboard(enabled)', self.settings_js)
        self.assertNotIn('mathinik_virtual_keyboard', self.settings_js)
        self.assertNotIn('mathinik_virtual_keyboard', self.storage_js)

    def test_numpad_grid_symmetry_and_keys(self):
        self.assertIn('id="virtualNumpad"', self.battle_html)
        self.assertIn('class="numpad-grid"', self.battle_html)
        for digit in range(10):
            self.assertIn(f'data-key="{digit}"', self.battle_html)
        self.assertIn('data-action="delete"', self.battle_html)
        self.assertIn('data-action="submit"', self.battle_html)
        self.assertNotIn('data-key="-"', self.battle_html)
        self.assertNotIn('data-key="."', self.battle_html)

    def test_portrait_rotation_guard(self):
        self.assertIn('id="portraitRotatePrompt"', self.battle_html)
        self.assertIn('class="portrait-rotate-prompt"', self.battle_html)
        self.assertIn('ORIENTATION LOCK', self.battle_html)
        self.assertIn('ROTATE DEVICE TO LANDSCAPE FOR COMBAT', self.battle_html)
        self.assertIn('.portrait-rotate-prompt', self.battle_css)
        self.assertIn('@media (pointer: coarse) and (orientation: portrait)', self.battle_css)

    def test_avatar_and_ticker_clamping(self):
        self.assertIn('clamp(100px, 24vh, 190px)', self.battle_css)
        self.assertIn('.combat-theater-col .tactical-feed-wrapper', self.battle_css)

if __name__ == '__main__':
    unittest.main()
