import os
import sys

def test_p25_6():
    base_html = open("templates/base.html", encoding="utf-8").read()
    battle_html = open("templates/battle.html", encoding="utf-8").read()
    home_html = open("templates/home.html", encoding="utf-8").read()
    codex_html = open("templates/codex.html", encoding="utf-8").read()
    codex_css = open("static/css/codex.css", encoding="utf-8").read()
    global_css = open("static/css/global.css", encoding="utf-8").read()
    battle_css = open("static/css/battle.css", encoding="utf-8").read()
    global_js = open("static/js/global.js", encoding="utf-8").read()

    assert 'id="btnCloseSettings"' in base_html
    assert 'modal-close-btn' in base_html
    assert 'data-action="close-modal"' in base_html

    assert 'id="btnClosePause"' in battle_html
    assert 'id="btnCloseScratchpad"' in battle_html
    assert 'id="btnCloseTranscript"' in battle_html
    assert battle_html.count('data-action="close-modal"') >= 3

    assert 'id="btnCloseMutators"' in home_html
    assert 'data-action="close-modal"' in home_html

    assert '.modal-close-btn' in global_css
    assert 'pointer-events: none;' in global_css

    assert os.path.exists("static/css/codex.css")
    assert "grid-template-columns: 380px 1fr;" in codex_css
    assert "filename='css/codex.css'" in codex_html

    assert 'tabCodexTitans.textContent = "TITANS";' in codex_html
    assert 'tabCodexMajors.textContent = "DISCIPLINES";' in codex_html
    assert 'id: "BOSS", label: "BOSSES"' in codex_html
    assert 'id: "HYBRID", label: "HYBRID"' in codex_html
    assert '(${counts.' not in codex_html
    assert '(${titanCounts.' not in codex_html
    assert '(${majorCounts.' not in codex_html

    assert "All-Nighter (Legendary)" not in home_html
    assert "All-Nighter" in home_html

    assert "cleanPerkName(perk.name)" in global_js
    assert "Stack" in global_js
    assert "Stacks" in global_js
    assert 'data-action="close-modal"' in global_js
    assert "startResumeCountdown()" in global_js

    assert "var(--font-mono, monospace)" in battle_css
    assert "clamp(160px, 24vw, 280px)" in battle_css

    assert "[2pc • 3pc]" in battle_html or "[2pc • 3pc]" in global_js
    assert "[3pc Only]" in battle_html or "[3pc Only]" in global_js

    print("ALL P25.6 POLISH TESTS PASSED SUCCESSFULLY!")

if __name__ == "__main__":
    test_p25_6()

