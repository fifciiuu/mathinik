import re
import sys

def run_tests():
    html_content = open("templates/battle.html", encoding="utf-8").read()
    css_content = open("static/css/battle.css", encoding="utf-8").read()
    global_js = open("static/js/global.js", encoding="utf-8").read()
    combat_js = open("static/js/combat_engine.js", encoding="utf-8").read()
    perks_js = open("static/js/data/perks_catalog.js", encoding="utf-8").read()
    status_js = open("static/js/ui/status_tray_controller.js", encoding="utf-8").read()

    assert "id=\"combatEquationBox\"" in html_content
    duel_stage_idx = html_content.find("id=\"hallwayDuelStage\"")
    camera_idx = html_content.find("id=\"hallwayStageCamera\"")
    eq_idx = html_content.find("id=\"combatEquationBox\"")
    assert duel_stage_idx != -1 and camera_idx != -1 and eq_idx != -1
    assert duel_stage_idx < eq_idx

    assert "enemy-boss-status-row" not in html_content
    assert "enemy-boss-status-row" not in css_content
    assert "enemyBossStatusRow" not in status_js

    assert "pauseMajorTraitBox" in html_content
    assert "pauseMajorTraitBox" in css_content
    assert "pauseMajorTraitBox" in global_js
    assert "pausePlayerAbilitiesList" not in html_content

    assert "grid-template-rows: 1fr 70px;" in css_content
    assert "height: 70px;" in css_content
    assert "max-height: 70px;" in css_content
    assert "clamp(280px, 32vw, 440px)" in css_content
    assert "transform: translateX(-50%);" in css_content

    assert "razors-edge-badge" not in css_content
    assert "razorsEdgeBadgePop" not in css_content
    assert "razors-edge-badge" not in global_js

    assert "top: max(8px, calc(100% - 220px));" in css_content
    assert ".fighter-pod:has(.speech-bubble.visible)" in css_content
    assert "body.anim-reduced .speech-bubble" in css_content
    assert "body.anim-off .speech-bubble" in css_content

    assert "pip-tier-common" in css_content
    assert "pip-tier-rare" in css_content
    assert "pip-tier-epic" in css_content
    assert "pip-tier-legendary" in css_content
    assert ".pause-set-pip.pip-notch" not in css_content

    assert "d=\"M 100,100 L 0,100 L 0,0 L 100,0 Z\"" in html_content
    assert "pathLength=\"100\"" in html_content
    assert "timerPct - 100" in global_js
    assert "runContinuousTimerFrame" in global_js

    assert "slotEquationBoxForViewport" in global_js
    assert "clearEnemyBubble" in global_js
    assert "shoutEnemyBubble" in global_js

    assert "if (p.tier === \"EPIC\" && roundNumber < 10) return false;" in perks_js
    assert "if (p.tier === \"LEGENDARY\" && roundNumber < 15) return false;" in perks_js

    assert "clearTurnCountdown() {" in combat_js
    ct_match = re.search(r"clearTurnCountdown\(\)\s*\{([^}]+)\}", combat_js)
    assert ct_match
    assert "victoryProceedTimer" not in ct_match.group(1)

    assert "Boolean(this.enemy && this.enemy.isBoss)" in combat_js

    assert "thermo_burner" in combat_js
    assert "thermo_convection" in combat_js
    assert "phlebotomy_lancet" in combat_js
    assert "phlebotomy_tourniquet" in combat_js
    assert "toxicology_vial" in combat_js
    assert "toxicology_corrosive" in combat_js
    assert "necrotic_scalpel" in combat_js
    assert "necrotic_culture" in combat_js

    print("ALL BATCH P47.3 VERIFICATION TESTS PASSED SUCCESSFULLY.")

if __name__ == "__main__":
    run_tests()
