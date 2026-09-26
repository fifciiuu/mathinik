import os
import re
import sys

def run_tests():
    h = chr(35)

    briefing_html = open("templates/briefing.html", encoding="utf-8").read()
    assert "major-card-compact-moniker" in briefing_html
    assert "\\u002F\\u002F" not in briefing_html
    assert 'id="msR01"' not in briefing_html
    assert 'data-round="1"' not in briefing_html
    assert 'selectedMilestoneRound = 5' in briefing_html
    assert 'round: 5,' in briefing_html
    assert 'label: "R05 MINIBOSS"' in briefing_html
    assert 'round: 30,' in briefing_html
    assert 'label: "R30 TITAN"' in briefing_html
    assert "DYNAMIC MATH SCALING ACTIVE" not in briefing_html
    assert "recon-hero-row" in briefing_html
    assert 'id="realmIntelBox"' in briefing_html
    assert 'class="realm-intel-box tactical-recon-dossier" id="realmIntelBox"' in briefing_html
    assert "overworld-landscape" in briefing_html
    assert "nethercore-landscape" in briefing_html
    assert 'points="5 12 19 12"' not in briefing_html

    briefing_css = open("static/css/briefing.css", encoding="utf-8").read()
    assert ".major-card-compact-moniker" in briefing_css
    assert "grid-template-columns: repeat(3, 1fr)" in briefing_css
    assert ".recon-hero-row" in briefing_css
    assert ".diff-medium" in briefing_css
    assert ".diff-hard" in briefing_css
    assert ".diff-nightmare" in briefing_css

    global_js = open("static/js/global.js", encoding="utf-8").read()
    assert "-25 -20 370 300" in global_js
    assert "isCompact ? 65 :" in global_js
    assert "isCompact ? 78 :" in global_js

    codex_html = open("templates/codex.html", encoding="utf-8").read()
    assert "block body_class %}codex-page{% endblock %}" in codex_html
    assert ".codex-page-container {" not in codex_html
    assert "GeometryFactory.renderStatusSvg" in codex_html
    assert "DISGRACED" in codex_html
    assert "ARMOR_BREAK" in codex_html
    assert "Can be cleansed." in codex_html
    assert "Cannot be cleansed." in codex_html

    codex_css = open("static/css/codex.css", encoding="utf-8").read()
    assert "body.codex-page" in codex_css
    assert "height: 100vh;" in codex_css
    assert "overflow: hidden;" in codex_css

    geom_js = open("static/js/render/geometry_factory.js", encoding="utf-8").read()
    assert "DISGRACED:" in geom_js
    assert "ARMOR_BREAK:" in geom_js
    assert "AGI:" in geom_js
    assert "AGILITY:" in geom_js
    assert "M14 4l7 8-7 8" in geom_js

    profile_html = open("templates/profile.html", encoding="utf-8").read()
    assert "Remove profile photo? This cannot be undone." in profile_html
    assert "[ KEEP PHOTO ]" in profile_html
    assert "[ REMOVE ]" in profile_html

    global_css = open("static/css/global.css", encoding="utf-8").read()
    assert ".nav-settings-btn .nav-icon-svg" in global_css
    assert "rgba(255, 255, 255, 0.95)" in global_css

    base_html = open("templates/base.html", encoding="utf-8").read()
    assert "SNAPPY" in base_html
    assert "STANDARD" in base_html
    assert "CINEMATIC" in base_html
    assert "SNAPPY (0ms)" not in base_html

    battle_html = open("templates/battle.html", encoding="utf-8").read()
    assert "SNAPPY" in battle_html
    assert "STANDARD" in battle_html
    assert "CINEMATIC" in battle_html
    assert "SNAPPY (0ms)" not in battle_html

    home_html = open("templates/home.html", encoding="utf-8").read()
    assert 'data-action="COMMENCE CURRICULUM"' in home_html
    assert 'title="REPORT FOR BRIEFING"' in home_html
    assert "REPORT FOR BRIEFING" in home_html
    assert "CRAM : ALL-ROUNDER SURVIVOR" in home_html
    assert "candidate-discipline-title" not in home_html
    assert "homeMajorTitle" not in home_html

    print("ALL BATCH P35 VERIFICATION TESTS PASSED SUCCESSFULLY!")

if __name__ == "__main__":
    run_tests()
