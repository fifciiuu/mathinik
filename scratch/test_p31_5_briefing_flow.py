import os
import re
import sys
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from app import app, VALID_MAJORS

def test_p31_5_briefing_flow():
    client = app.test_client()

    with client.session_transaction() as sess:
        sess["player_id"] = "ply_test_p31_5"

    res = client.get("/briefing")
    assert res.status_code == 200, f"Expected 200 from /briefing, got {res.status_code}"
    html = res.get_data(as_text=True)

    assert "EXAMINATION BRIEFING" in html
    assert "CANDIDATE LOADOUT" in html
    assert "OPERATIONAL PARAMETERS" in html
    assert "RECON & LAUNCH DECK" in html
    assert "COMMENCE EXAMINATION" in html

    assert "pillTabDiscipline" in html
    assert "pillTabRealm" in html
    assert "pillTabMutators" in html
    assert "btnBriefingSettings" in html
    assert "btnBriefingClose" in html
    assert "btnCommenceExam" in html

    assert "[SPACE]" not in html
    assert "[ENTER]" not in html
    assert "-> " not in html
    assert " ->" not in html

    css = open("static/css/briefing.css", "r", encoding="utf-8").read()
    assert "width: 36px" in css
    assert "height: 36px" in css
    assert "min-width: 36px" in css
    assert "min-height: 36px" in css
    assert "btn-close-red:hover" in css

    catalog_path = "static/js/data/mutators_catalog.js"
    assert os.path.exists(catalog_path), "mutators_catalog.js not found"
    mut_text = open(catalog_path, "r", encoding="utf-8").read()

    assert "score" not in mut_text.lower() or "score multiplier" not in mut_text.lower()
    assert "% score" not in mut_text.lower()

    mutator_ids = re.findall(r'(\w+):\s*\{\s*id:\s*[\x22\x27](\w+)[\x22\x27]', mut_text)
    assert len(mutator_ids) == 15, f"Expected exactly 15 mutators, found {len(mutator_ids)}"

    scopes = re.findall(r'scope:\s*[\x22\x27]([A-Z]+)[\x22\x27]', mut_text)
    assert scopes.count("GENERAL") == 5, f"Expected 5 GENERAL, got {scopes.count('GENERAL')}"
    assert scopes.count("OVERWORLD") == 5, f"Expected 5 OVERWORLD, got {scopes.count('OVERWORLD')}"
    assert scopes.count("NETHERCORE") == 5, f"Expected 5 NETHERCORE, got {scopes.count('NETHERCORE')}"

    assert "all_nighter" in mut_text
    assert "floating_point" in mut_text
    assert "timerBonusSeconds: 10" in mut_text
    assert "critDmgBonus: 0.25" in mut_text

    global_js = open("static/js/global.js", "r", encoding="utf-8").read()
    assert "urlParams.get(\"mutators\")" in global_js
    assert "mathinik_active_mutators" in global_js

    combat_js = open("static/js/combat_engine.js", "r", encoding="utf-8").read()
    assert "hasMutator(\"floating_point\")" in combat_js

    math_js = open("static/js/math_engine.js", "r", encoding="utf-8").read()
    assert "hasFloatingPoint ? 10 : 0" in math_js

    emoji_pattern = re.compile(r"[\U00010000-\U0010ffff\u2600-\u27BF\u2300-\u23FF\u2B50-\u2B55]")
    for path in ["templates/briefing.html", "static/css/briefing.css", "static/js/data/mutators_catalog.js"]:
        content = open(path, "r", encoding="utf-8").read()
        emojis = emoji_pattern.findall(content)
        assert len(emojis) == 0, f"Unicode emojis detected in {path}: {emojis}"
        assert "SPLIT" not in content, f"Banned token SPLIT found in {path}"

    res_launch = client.get("/battle?major=CS&realm=NETHERCORE&difficulty=hard&mutators=all_nighter,floating_point")
    assert res_launch.status_code == 200
    battle_html = res_launch.get_data(as_text=True)
    assert "CS" in battle_html
    assert "NETHERCORE" in battle_html

    print("ALL P31.5 BRIEFING FLOW AND MUTATORS TESTS PASSED SUCCESSFULLY.")

if __name__ == "__main__":
    test_p31_5_briefing_flow()

