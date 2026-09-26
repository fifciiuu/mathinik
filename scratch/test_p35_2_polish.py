import re
import sys

def run_tests():
    h = chr(35)

    briefing_html = open("templates/briefing.html", encoding="utf-8").read()
    assert "briefing-subtitle" not in briefing_html
    assert "major-card-compact-moniker-wrap" not in briefing_html
    assert "major-card-compact-badges-wrap" not in briefing_html
    assert "FRESHMAN ORIENTATION" not in briefing_html
    assert "ACADEMIC EXPULSION" not in briefing_html
    assert "Gentle professors, zero stress" not in briefing_html
    assert "DEBUG SANDBOX" not in briefing_html
    assert "BLUE SCREEN OF DEATH" not in briefing_html
    assert "15.0s Standard Solve Window" not in briefing_html

    briefing_css = open("static/css/briefing.css", encoding="utf-8").read()
    recon_match = re.search(r"\.recon-card\s*\{([^}]+)\}", briefing_css)
    assert recon_match is not None
    recon_body = recon_match.group(1)
    assert "display: flex;" in recon_body
    assert "flex-direction: column;" in recon_body
    max_h_match = re.search(r"max-height:\s*(\d+)px;", recon_body)
    assert max_h_match is not None
    assert int(max_h_match.group(1)) <= 280
    assert ".major-card-compact-moniker-wrap" not in briefing_css
    assert ".major-card-compact-badges-wrap" not in briefing_css
    assert "cardMarqueeSlide" not in briefing_css
    assert "height: 15px;" in briefing_css
    assert "font-size: 8px;" in briefing_css

    geom_js = open("static/js/render/geometry_factory.js", encoding="utf-8").read()
    assert "M6 3c0 4.5 12 4.5 12 9s-12 4.5-12 9" in geom_js
    assert "M18 3c0 4.5-12 4.5-12 9s12 4.5 12 9" in geom_js

    codex_css = open("static/css/codex.css", encoding="utf-8").read()
    assert "body.codex-page" in codex_css
    assert "height: 100vh;" in codex_css
    assert "max-height: 100vh;" in codex_css
    assert "overflow: hidden;" in codex_css
    assert f"{h}codexListPane" in codex_css
    assert f"{h}codexInspectPane" in codex_css

    codex_html = open("templates/codex.html", encoding="utf-8").read()
    assert "combat_engine.js" not in codex_html
    assert "math_engine.js" not in codex_html
    assert "calculateBaseAv" not in codex_html
    assert "evaluateSubmission" not in codex_html
    assert "stat_pen" not in codex_html
    assert "Math.max(10, SPD)" not in codex_html
    assert "Math.floor(A / M)" not in codex_html
    assert "gcd(" not in codex_html
    assert "Speed Floor" in codex_html
    assert "Base Action Value" in codex_html
    assert "Critical Window" in codex_html
    assert "Dud Strike Zone" in codex_html
    assert "Blunder Counter-Attack" in codex_html
    assert "Mitigation Caps" in codex_html

    enemies_js = open("static/js/data/enemies_catalog.js", encoding="utf-8").read()
    assert "strikes for 38 magic damage" in enemies_js

    print("ALL BATCH P35.2 POLISH TESTS PASSED SUCCESSFULLY!")

if __name__ == "__main__":
    run_tests()

