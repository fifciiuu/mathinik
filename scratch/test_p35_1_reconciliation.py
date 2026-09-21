import os
import re
import sys

def run_tests():
    h = chr(35)

    geom_js = open("static/js/render/geometry_factory.js", encoding="utf-8").read()
    assert "M14 4l7 8-7 8" in geom_js
    assert "M8 6.5l5.5 5.5-5.5 5.5" in geom_js
    assert 'line x1="1" y1="12" x2="6" y2="12"' in geom_js
    assert "DISGRACED:" in geom_js

    briefing_css = open("static/css/briefing.css", encoding="utf-8").read()
    assert "grid-template-columns: repeat(5, minmax(0, 1fr));" in briefing_css
    assert "overflow-x: hidden;" in briefing_css
    assert ".major-card-compact-badges" in briefing_css
    assert "flex-wrap: nowrap;" in briefing_css
    assert "margin-bottom: 20px;" in briefing_css
    assert "clip-path" not in briefing_css
    assert "hazardStripeMove" not in briefing_css
    assert "max-height: 440px;" in briefing_css
    assert "height: 440px;" in briefing_css
    assert f"{h}difficultyExpectationHud," in briefing_css
    assert ".difficulty-expectation-hud" in briefing_css
    assert "height: 112px;" in briefing_css
    assert "max-height: 112px;" in briefing_css

    briefing_html = open("templates/briefing.html", encoding="utf-8").read()
    assert "[ ${moniker} ]" in briefing_html
    assert "CAMPAIGN_DIRECTIVES" in briefing_html
    assert "15.0s Standard Solve Window" in briefing_html
    assert "dir.code" in briefing_html
    assert "dir.briefing" in briefing_html
    assert "dir.rules" in briefing_html
    assert ">EASY<" in briefing_html
    assert ">MEDIUM<" in briefing_html
    assert ">HARD<" in briefing_html
    assert ">NIGHTMARE<" in briefing_html
    assert 'id="briefingRoleBadge"' in briefing_html

    codex_css = open("static/css/codex.css", encoding="utf-8").read()
    assert "body.codex-page" in codex_css
    assert "overflow-y: auto;" in codex_css
    assert "min-height: 100vh;" in codex_css
    assert re.search(r"(?<![-a-zA-Z])height:\s*100vh;", codex_css) is None
    assert "max-height: 100vh;" not in codex_css
    assert "overflow: hidden;" not in codex_css

    codex_html = open("templates/codex.html", encoding="utf-8").read()
    assert "STAGGER & COMPOSURE MECHANICS" in codex_html
    assert "Composure Pips:" in codex_html
    assert "Stagger Break:" in codex_html
    assert "Vulnerability Window:" in codex_html
    assert "height: 640px;" not in codex_html

    global_js = open("static/js/global.js", encoding="utf-8").read()
    assert "-25 -20 370 300" in global_js
    assert "isCompact ? 65 :" in global_js
    assert "isCompact ? 78 :" in global_js

    print("ALL BATCH P35.1 RECONCILIATION TESTS PASSED SUCCESSFULLY!")

if __name__ == "__main__":
    run_tests()
