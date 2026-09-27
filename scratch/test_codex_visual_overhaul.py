import os
import re
import sys

def test_codex_stat_chips_grid():
    with open("templates/codex.html", "r", encoding="utf-8") as f:
        content = f.read()

    assert "codex-stat-chips-grid" in content, "codex-stat-chips-grid container missing"
    assert "stat-chip-hp" in content, "stat-chip-hp missing"
    assert "stat-chip-atk" in content, "stat-chip-atk missing"
    assert "stat-chip-spd" in content, "stat-chip-spd missing"
    assert "stat-chip-def" in content, "stat-chip-def missing"
    assert "stat-chip-res" in content, "stat-chip-res missing"
    assert "stat-chip-pen" in content, "stat-chip-pen missing"

    assert "enemy.baseStats?.def ?? enemy.def ?? 0" in content, "defensive fallback for enemy def missing"
    assert "enemy.baseStats?.res ?? enemy.res ?? 0" in content, "defensive fallback for enemy res missing"
    assert "enemy.baseStats?.pen ?? enemy.pen ?? 0" in content, "defensive fallback for enemy pen missing"
    assert "prof.baseStats?.def ?? prof.def ?? 0" in content, "defensive fallback for prof def missing"
    assert "prof.baseStats?.res ?? prof.res ?? 0" in content, "defensive fallback for prof res missing"
    assert "prof.baseStats?.pen ?? prof.pen ?? 0" in content, "defensive fallback for prof pen missing"

def test_codex_damage_capsules_and_combat_classes():
    with open("templates/codex.html", "r", encoding="utf-8") as f:
        content = f.read()

    assert "badge-dmg-physical" in content, "badge-dmg-physical missing"
    assert "badge-dmg-magic" in content, "badge-dmg-magic missing"
    assert "badge-dmg-true" in content, "badge-dmg-true missing"
    assert "badge-melee" in content, "badge-melee missing"
    assert "badge-ranged" in content, "badge-ranged missing"
    assert "badge-hybrid" in content, "badge-hybrid missing"
    assert "getCombatClassCapsule" in content, "getCombatClassCapsule helper missing"
    assert "getDamageCapsules" in content, "getDamageCapsules helper missing"
    assert "codex-card-badges-row" in content, "codex-card-badges-row missing"

def test_field_manual_diagrams():
    with open("templates/codex.html", "r", encoding="utf-8") as f:
        content = f.read()

    assert "action-track-visual-card" in content, "action-track-visual-card missing"
    assert "action-track-svg" in content, "action-track-svg missing"
    assert "TACTICAL ACTION VALUE TIMELINE TRACK" in content, "action timeline title missing"
    assert "advance-box" in content, "advance-box vector diagram missing"
    assert "delay-box" in content, "delay-box vector diagram missing"

    assert "response-clock-card" in content, "response-clock-card missing"
    assert "response-envelope-bar-wrap" in content, "response-envelope-bar-wrap missing"
    assert "segment-fast" in content, "segment-fast missing"
    assert "segment-standard" in content, "segment-standard missing"
    assert "segment-dud" in content, "segment-dud missing"
    assert "segment-timeout" in content, "segment-timeout missing"
    assert "PANIC ZONE" in content, "PANIC ZONE missing in SOLVE"
    assert "Backfire" in content, "Backfire mechanism missing in SOLVE"

    assert "tri-damage-matrix" in content, "tri-damage-matrix missing"
    assert "dmg-card-physical" in content, "dmg-card-physical missing"
    assert "dmg-card-magic" in content, "dmg-card-magic missing"
    assert "dmg-card-true" in content, "dmg-card-true missing"
    assert "75%" in content, "75 percent player cap missing"
    assert "95%" in content, "95 percent titan cap missing"

    assert "campaign-roadmap-card" in content, "campaign-roadmap-card missing"
    assert "milestone-pipeline-wrap" in content, "milestone-pipeline-wrap missing"
    assert "R05" in content and "R10" in content and "R20" in content and "R30" in content, "milestone rounds missing"
    assert "PYTHAGORAS" in content and "NEWTON" in content, "milestone boss names missing"
    assert "realm-profile-card" in content, "realm-profile-card missing"

    assert "affliction-tactical-grid" in content, "affliction-tactical-grid missing"
    assert "affliction-tactical-card" in content, "affliction-tactical-card missing"
    assert "card-debuff" in content, "card-debuff missing"
    assert "card-buff" in content, "card-buff missing"
    assert "GeometryFactory.renderStatusSvg" in content, "GeometryFactory.renderStatusSvg call missing"
    assert "SEPSIS" in content and "DISGRACED" in content and "BURN" in content and "SHIELD" in content, "status names missing"

def test_codex_css_tokens():
    with open("static/css/codex.css", "r", encoding="utf-8") as f:
        css = f.read()

    hash_ch = chr(35)
    phys_token = hash_ch + "b08968"
    cyan_token = hash_ch + "00e5ff"
    white_token = hash_ch + "ffffff"

    assert phys_token in css or "176, 137, 104" in css, "physical damage token missing in codex.css"
    assert cyan_token in css or "0, 229, 255" in css, "magic damage cyan token missing in codex.css"
    assert white_token in css or "255, 255, 255" in css, "true damage white token missing in codex.css"

    assert ".codex-stat-chips-grid" in css, ".codex-stat-chips-grid class missing in css"
    assert ".stat-chip" in css, ".stat-chip class missing in css"
    assert ".stat-chip-hp" in css, ".stat-chip-hp class missing in css"
    assert ".stat-chip-atk" in css, ".stat-chip-atk class missing in css"
    assert ".stat-chip-spd" in css, ".stat-chip-spd class missing in css"
    assert ".stat-chip-def" in css, ".stat-chip-def class missing in css"
    assert ".stat-chip-res" in css, ".stat-chip-res class missing in css"
    assert ".stat-chip-pen" in css, ".stat-chip-pen class missing in css"

    assert ".action-track-visual-card" in css, ".action-track-visual-card missing in css"
    assert ".response-clock-card" in css, ".response-clock-card missing in css"
    assert ".tri-damage-matrix" in css, ".tri-damage-matrix missing in css"
    assert ".campaign-roadmap-card" in css, ".campaign-roadmap-card missing in css"
    assert ".affliction-tactical-grid" in css, ".affliction-tactical-grid missing in css"

def test_codex_tabs_color_tagging():
    with open("templates/codex.html", "r", encoding="utf-8") as f:
        html = f.read()

    assert 'data-tab="TITANS"' in html, "TITANS data-tab missing"
    assert 'data-tab="MAJORS"' in html, "MAJORS data-tab missing"
    assert 'data-tab="MANUAL"' in html, "MANUAL data-tab missing"

    with open("static/css/codex.css", "r", encoding="utf-8") as f:
        css = f.read()

    assert 'data-subtab="AV"' in css, "AV subtab color missing"
    assert 'data-subtab="SOLVE"' in css, "SOLVE subtab color missing"
    assert 'data-subtab="STATS"' in css, "STATS subtab color missing"
    assert 'data-subtab="AFFLICTIONS"' in css, "AFFLICTIONS subtab color missing"
    assert 'data-subtab="CURRICULUM"' in css, "CURRICULUM subtab color missing"

if __name__ == "__main__":
    test_codex_stat_chips_grid()
    test_codex_damage_capsules_and_combat_classes()
    test_field_manual_diagrams()
    test_codex_css_tokens()
    test_codex_tabs_color_tagging()
    print("PASS: Academic Codex Visual & Structural Overhaul verification suite passed.")

