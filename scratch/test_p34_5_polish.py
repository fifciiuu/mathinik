import os
import re
import sys

def run_tests():
    h = chr(35)

    home_html = open("templates/home.html", encoding="utf-8").read()
    assert "candidate-discipline-title" not in home_html
    assert "homeMajorTitle" not in home_html
    assert "candidate-rank-tag" not in home_html
    assert 'id="homeMajorCode"' in home_html
    assert f"CADET {h}" in home_html
    assert "ALL_ROUNDER_SURVIVOR" in home_html
    assert 'id="btnAbandonExam"' in home_html
    assert 'id="btnReportBriefing"' in home_html
    assert "cta-actions-cluster" in home_html
    assert "COMMENCE CURRICULUM" in home_html

    profile_html = open("templates/profile.html", encoding="utf-8").read()
    assert "meta-major-pill" not in profile_html
    assert f"CADET {h}" in profile_html
    assert 'id="presenceBadge"' in profile_html
    assert 'id="presenceBadgeLabel"' in profile_html
    assert 'id="presencePulseDot"' in profile_html
    assert 'id="presenceModal"' in profile_html
    assert 'id="btnPresenceModalClose"' in profile_html
    assert 'id="btnCancelPresence"' in profile_html
    assert 'id="btnSavePresence"' in profile_html
    assert 'id="pfpRemoveConfirmModal"' in profile_html
    assert 'id="btnConfirmResetClose"' in profile_html
    assert 'id="btnCancelRemovePfp"' in profile_html
    assert 'id="btnExecuteRemovePfp"' in profile_html

    codex_html = open("templates/codex.html", encoding="utf-8").read()
    assert "combatClass" in codex_html
    assert "damageType" in codex_html
    assert "COMBAT CLASS" in codex_html
    assert "DAMAGE TYPE" in codex_html
    assert "8 + 6 * 4" in codex_html
    assert "8 + 24 = 32" in codex_html
    assert "24 / 3 + 5 * 2 - 7" in codex_html
    assert "18 - 7 = 11" in codex_html
    assert "A = q * M + R" in codex_html
    assert "29 mod 7 = 1" in codex_html
    assert "125 mod 12 = 5" in codex_html
    assert "3/4 + 2/5 = 23/20" in codex_html
    assert "18/24 simplified = 3/4" in codex_html

    majors_js = open("static/js/data/majors_catalog.js", encoding="utf-8").read()
    assert '"ALL_ROUNDER_SURVIVOR"' in majors_js

    codex_css = open("static/css/codex.css", encoding="utf-8").read()
    assert f"{h}codexListPane" in codex_css
    assert "overflow-y: auto" in codex_css
    assert f"{h}codexInspectPane" in codex_css

    home_css = open("static/css/home.css", encoding="utf-8").read()
    assert ".debrief-realm-pill" in home_css
    assert ".debrief-diff-pill" in home_css
    assert "text-transform: uppercase" in home_css
    assert ".cta-actions-cluster" in home_css

    global_css = open("static/css/global.css", encoding="utf-8").read()
    assert ".presence-badge" in global_css
    assert ".presence-pulse-dot" in global_css
    assert "border-radius: 9999px" in global_css

    global_js = open("static/js/global.js", encoding="utf-8").read()
    assert "HONOR ROLL \u2022 FASTEST" in global_js
    assert "REMEDIATION REQUIRED" in global_js
    assert "[ HONOR ROLL" not in global_js
    assert "[ REMEDIATION" not in global_js
    assert "mathinik_presence_pref" in global_js
    assert "pfpRemoveConfirmModal" in global_js
    assert "btnExecuteRemovePfp" in global_js
    assert "maxPanX" in global_js
    assert "maxPanY" in global_js

    geom_js = open("static/js/render/geometry_factory.js", encoding="utf-8").read()
    assert "SPD" in geom_js
    assert "AGI" in geom_js

    print("ALL BATCH P34.5 VERIFICATION TESTS PASSED SUCCESSFULLY!")

if __name__ == "__main__":
    run_tests()
