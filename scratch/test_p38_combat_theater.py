import json
import os
import re
import sys

def test_p38_audio_profiles():
    sfx_content = open("static/js/audio/sfx_synth.js", encoding="utf-8").read()
    assert "playPhysicalImpact" in sfx_content
    assert "playMagicResonance" in sfx_content
    assert "playTrueDamageExecution" in sfx_content
    assert "playFastSolveChime" in sfx_content
    assert "playDudThud" in sfx_content
    assert "playStaggerBreak" in sfx_content

def test_p38_gauges_and_svg():
    battle_html = open("templates/battle.html", encoding="utf-8").read()
    battle_css = open("static/css/battle.css", encoding="utf-8").read()
    global_js = open("static/js/global.js", encoding="utf-8").read()

    assert "vertical-timer-gauge" in battle_html
    assert "vertical-timer-fill" in battle_html
    assert "equation-timer-svg" in battle_html
    assert "equation-timer-edge" in battle_html
    assert "equation-timer-track" in battle_html

    assert ".vertical-timer-gauge" in battle_css
    assert ".equation-timer-svg" in battle_css
    assert ".equation-timer-edge" in battle_css

    assert "timer-zone-ultrafast" in battle_css
    assert "timer-zone-fast" in battle_css
    assert "timer-zone-standard" in battle_css
    assert "timer-zone-dud" in battle_css
    assert "timer-zone-fail" in battle_css

    assert "turnTimerBar.style.height" in global_js
    assert "equationTimerEdge.style.strokeDashoffset" in global_js

def test_p38_speech_bubbles():
    battle_html = open("templates/battle.html", encoding="utf-8").read()
    battle_css = open("static/css/battle.css", encoding="utf-8").read()
    global_js = open("static/js/global.js", encoding="utf-8").read()

    assert '<div class="speech-bubble bubble-player hidden" id="playerBubble">' in battle_html
    assert '<div class="speech-bubble bubble-enemy hidden" id="enemyBubble">' in battle_html

    assert "bubble-tier-ultrafast" in battle_css
    assert "bubble-tier-fast" in battle_css
    assert "bubble-tier-standard" in battle_css
    assert "bubble-tier-dud" in battle_css
    assert "bubble-tier-backfire" in battle_css
    assert "bubble-tier-fizzle" in battle_css

    assert "bubble-tier-ultrafast" in global_js
    assert "bubble-tier-backfire" in global_js
    assert "= ?" in global_js

def test_p38_dialogue_catalog():
    dialogue_js = open("static/js/data/enemy_dialogue_catalog.js", encoding="utf-8").read()
    assert "defensive:" in dialogue_js
    assert "boss_pythagoras" in dialogue_js
    assert "boss_newton" in dialogue_js
    assert "boss_gauss" in dialogue_js
    assert "boss_euler" in dialogue_js
    assert "boss_descartes" in dialogue_js
    assert "boss_neumann" in dialogue_js
    assert "boss_shannon" in dialogue_js

def test_p38_diagnostics_and_draft():
    battle_html = open("templates/battle.html", encoding="utf-8").read()
    combat_js = open("static/js/combat_engine.js", encoding="utf-8").read()
    global_js = open("static/js/global.js", encoding="utf-8").read()

    assert "performance-diagnostics-card" in battle_html
    assert "diag-metric-box" in battle_html
    assert "diagTotalDmg" in battle_html
    assert "diagPenDmg" in battle_html
    assert "diagTrueDmg" in battle_html
    assert "diagDotDmg" in battle_html
    assert "diagCcTurns" in battle_html
    assert "diagDmgTaken" in battle_html
    assert "diagMitigatedDmg" in battle_html
    assert "diagFastSolvesMetric" in battle_html
    assert "diagAvgThinkTime" in battle_html
    assert "diagHighestStreak" in battle_html

    assert "this.runDiagnostics" in combat_js
    assert "totalDmgDealt" in combat_js
    assert "penDmgDealt" in combat_js
    assert "trueDmgDealt" in combat_js
    assert "dotDmgDealt" in combat_js
    assert "ccTurnsApplied" in combat_js
    assert "damageTaken" in combat_js
    assert "mitigatedDmg" in combat_js
    assert "fastSolves" in combat_js

    assert "btnDraftToggleDesc" in battle_html
    assert "mathinik_draft_view_mode" in global_js

def test_p38_settings_manager():
    settings_js = open("static/js/settings_manager.js", encoding="utf-8").read()
    assert "setScreenShake" in settings_js
    assert "setParticles" in settings_js
    assert "setVignette" in settings_js
    assert "setDynamicMathScaling" in settings_js
    assert "locked-combat" in settings_js

def test_p38_codex_and_weapons():
    codex_html = open("templates/codex.html", encoding="utf-8").read()
    codex_css = open("static/css/codex.css", encoding="utf-8").read()
    geometry_js = open("static/js/render/geometry_factory.js", encoding="utf-8").read()
    lores_js = open("static/js/data/discipline_lores_catalog.js", encoding="utf-8").read()

    assert 'id="tabCodexOpponents"' in codex_html
    assert 'data-tab="OPPONENTS"' in codex_html
    assert chr(35) + "tabCodexOpponents" in codex_css
    assert "campaign-roadmap-card" in codex_html
    assert "gate-boss" in codex_html
    assert "gate-titan" in codex_html
    assert "gate-pinnacle" in codex_html
    assert "action-track-svg" in codex_html
    assert "segment-ultrafast" in codex_html

    assert "student_cs" in geometry_js
    assert "student_acct" in geometry_js
    assert "datasci_terminal_deck" in geometry_js
    assert "student_cyber" in geometry_js
    assert "student_phil" in geometry_js

    assert "CRAM" in lores_js
    assert "QUANT" in lores_js
    assert "GENETICS" in lores_js

if __name__ == "__main__":
    test_p38_audio_profiles()
    test_p38_gauges_and_svg()
    test_p38_speech_bubbles()
    test_p38_dialogue_catalog()
    test_p38_diagnostics_and_draft()
    test_p38_settings_manager()
    test_p38_codex_and_weapons()
    print("PASS: All Batch P38 Combat Theater and Playtest Polish tests passed!")
