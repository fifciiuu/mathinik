import re
import sys

def run_tests():
    h = chr(35)

    briefing_html = open("templates/briefing.html", encoding="utf-8").read()
    assert f"{h}difficultyExpectationHud" not in briefing_html
    assert "difficultyExpectationHud" not in briefing_html
    assert "CAMPAIGN_DIRECTIVES" not in briefing_html
    assert "updateExpectationHud" not in briefing_html
    assert ".difficulty-grid-2x2" not in briefing_html
    assert "difficulty-grid-2x2" in briefing_html
    assert "[${moniker}]" in briefing_html
    assert "[ ${moniker} ]" not in briefing_html
    assert "[${monikerStr}]" in briefing_html
    assert "[ ${monikerStr} ]" not in briefing_html
    assert "[ALL-ROUNDER SURVIVOR]" in briefing_html
    assert "[ ALL-ROUNDER SURVIVOR ]" not in briefing_html
    assert "major-card-compact-moniker-wrap" not in briefing_html
    assert "major-card-compact-badges-wrap" not in briefing_html
    assert "stat-chip-hp" in briefing_html
    assert "recon-hazard-card" in briefing_html

    briefing_css = open("static/css/briefing.css", encoding="utf-8").read()
    assert ".difficulty-grid-2x2" in briefing_css
    assert "height: 56px;" in briefing_css or "height: 48px;" in briefing_css
    assert "letter-spacing: 0.05em;" in briefing_css
    assert f"{h}cardNethercore" in briefing_css
    assert ".realm-card-nethercore" in briefing_css
    assert f"{h}c084fc" in briefing_css
    assert ".stat-chip-hp" in briefing_css
    assert ".stat-chip-atk" in briefing_css
    assert ".stat-chip-spd" in briefing_css
    assert ".stat-chip-def" in briefing_css
    assert ".stat-chip-res" in briefing_css
    assert ".stat-chip-pen" in briefing_css
    assert ".recon-hazard-card" in briefing_css
    assert ".recon-hazard-row-1" in briefing_css
    assert ".recon-hazard-row-2" in briefing_css
    assert "padding: 18px 20px 12px;" in briefing_css
    assert "cardMarqueeSlide" not in briefing_css

    geom_js = open("static/js/render/geometry_factory.js", encoding="utf-8").read()
    assert "M10 2v7.31L4.15 19.3" in geom_js
    assert 'points="12,2.5 20.5,7.4' in geom_js
    assert "M6 3c0 4.5 12 4.5 12 9" in geom_js
    assert '<circle cx="12" cy="4" r="1.75"' in geom_js
    assert "getIntentSvg" in geom_js
    assert "INTENT_SVGS" in geom_js

    enemies_js = open("static/js/data/enemies_catalog.js", encoding="utf-8").read()
    global_js = open("static/js/global.js", encoding="utf-8").read()
    for em in ["\U0001f6a8", "\U0001f6e1", "\u26a1", "\u23f3"]:
        assert em not in enemies_js
        assert em not in global_js

    print("ALL BATCH P35.3 POLISH TESTS PASSED SUCCESSFULLY!")

if __name__ == "__main__":
    run_tests()
