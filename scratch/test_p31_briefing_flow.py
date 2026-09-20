import os
import re
import sys
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from app import app, VALID_MAJORS

def test_briefing_flow():
    client = app.test_client()

    with client.session_transaction() as sess:
        sess["player_id"] = "ply_test_briefing_999"

    res = client.get("/briefing")
    assert res.status_code == 200, f"Expected 200 from /briefing, got {res.status_code}"
    html = res.get_data(as_text=True)
    assert "EXAMINATION BRIEFING" in html
    assert "CANDIDATE LOADOUT" in html
    assert "OPERATIONAL PARAMETERS" in html
    assert "RECON & LAUNCH DECK" in html
    assert "COMMENCE EXAMINATION" in html

    res_params = client.get("/briefing?major=CS&realm=NETHERCORE&difficulty=hard")
    assert res_params.status_code == 200
    html_params = res_params.get_data(as_text=True)
    assert 'activeMajor = "CS"' in html_params
    assert 'activeRealm = "NETHERCORE"' in html_params
    assert 'activeDifficulty = "hard"' in html_params

    res_crammer = client.get("/briefing?major=CRAMMER")
    assert res_crammer.status_code == 200
    html_crammer = res_crammer.get_data(as_text=True)
    assert 'activeMajor = "CRAM"' in html_crammer

    res_invalid = client.get("/briefing?major=UNKNOWN_XYZ&realm=FAKE_REALM&difficulty=insane")
    assert res_invalid.status_code == 200
    html_invalid = res_invalid.get_data(as_text=True)
    assert 'activeMajor = "CRAM"' in html_invalid
    assert 'activeRealm = "OVERWORLD"' in html_invalid
    assert 'activeDifficulty = "medium"' in html_invalid

    res_battle = client.get("/battle?major=CS&realm=NETHERCORE&difficulty=hard")
    assert res_battle.status_code == 200
    html_battle = res_battle.get_data(as_text=True)
    assert 'CS' in html_battle

    catalog_text = open("static/js/data/majors_catalog.js", "r", encoding="utf-8").read()
    assert "SPLIT" not in catalog_text, "Banned token SPLIT found in majors_catalog.js"

    legal_damage_types = {"PHYSICAL", "MAGIC", "TRUE"}
    for m in VALID_MAJORS:
        assert f'{m}: {{' in catalog_text or f'{m}:{{' in catalog_text, f"Missing major {m} in catalog"

        role_match = re.search(rf'{m}:\s*\{{[^}}]*combatRole:\s*[\x22\x27]([^\x22\x27]+)[\x22\x27]', catalog_text)
        assert role_match and len(role_match.group(1)) > 0, f"Missing or empty combatRole for {m}"

        dmg_match = re.search(rf'{m}:\s*\{{[^}}]*damageTypes:\s*\[([^\]]+)\]', catalog_text)
        assert dmg_match, f"Missing damageTypes for {m}"
        types = [t.strip().strip('"\'') for t in dmg_match.group(1).split(",")]
        assert len(types) > 0, f"Empty damageTypes for {m}"
        for t in types:
            assert t in legal_damage_types, f"Illegal damage type {t} in {m}"

        if m in ["CRAM", "CYBER", "QUANT"]:
            assert "TRUE" in types, f"{m} must include TRUE damage"
            assert len(types) >= 2, f"{m} must be paired with base damage type, never TRUE alone"

    emoji_pattern = re.compile(r"[\U00010000-\U0010ffff\u2600-\u27BF\u2300-\u23FF\u2B50-\u2B55]")
    for path in ["templates/home.html", "templates/briefing.html", "static/css/home.css", "static/css/briefing.css", "static/js/data/majors_catalog.js"]:
        content = open(path, "r", encoding="utf-8").read()
        emojis = emoji_pattern.findall(content)
        assert len(emojis) == 0, f"Unicode emojis detected in {path}: {emojis}"
        assert "SPLIT" not in content, f"Banned token SPLIT found in {path}"

    print("ALL P31 BRIEFING FLOW TESTS PASSED SUCCESSFULLY.")

if __name__ == "__main__":
    test_briefing_flow()
