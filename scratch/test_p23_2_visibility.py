import os
import sys
import tempfile
import json
import re

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

import db_helper

temp_db_fd, temp_db_path = tempfile.mkstemp(suffix=".db")
os.close(temp_db_fd)
db_helper.DB_PATH = temp_db_path
db_helper.init_db()

import app as flask_app

def assert_eq(actual, expected, msg=""):
    if actual != expected:
        raise AssertionError(f"Expected {expected!r}, got {actual!r}. {msg}")

def assert_true(cond, msg=""):
    if not cond:
        raise AssertionError(f"Condition failed: {msg}")

def test_style_in_head():
    client = flask_app.app.test_client()
    res = client.get("/leaderboard")
    assert_eq(res.status_code, 200)
    html = res.get_data(as_text=True)

    head_end = html.find("</head>")
    assert_true(head_end != -1, "</head> must be present")
    style_start = html.find("<style>")
    assert_true(style_start != -1, "<style> must be present in rendered HTML")
    assert_true(style_start < head_end, "<style> must be physically inside <head>")

def test_stacking_context_and_z_index():
    client = flask_app.app.test_client()
    res = client.get("/leaderboard")
    html = res.get_data(as_text=True)

    assert_true("position: relative" in html)
    assert_true("z-index: 10" in html)
    assert_true(".leaderboard-view-container" in html)

    leaderboard_css_path = os.path.join(os.path.dirname(__file__), "..", "templates", "leaderboard.html")
    with open(leaderboard_css_path, "r", encoding="utf-8") as f:
        lb_code = f.read()

    container_match = re.search(r"\.leaderboard-view-container\s*\{([^}]+)\}", lb_code)
    assert_true(container_match is not None, ".leaderboard-view-container must be defined in style")
    rules = container_match.group(1)
    assert_true("position: relative" in rules)
    assert_true("z-index: 10" in rules)
    assert_true("height: 100vh" in rules)
    assert_true("max-height: 100vh" in rules)
    assert_true("overflow: hidden" in rules)

def test_empty_state_card_for_empty_corridors():
    client = flask_app.app.test_client()
    for diff in ["easy", "hard", "nightmare"]:
        res = client.get(f"/leaderboard?difficulty={diff}")
        assert_eq(res.status_code, 200)
        html = res.get_data(as_text=True)

        assert_true("leaderboard-empty-card" in html)
        assert_true("empty-title" in html)
        assert_true("empty-icon-svg" in html)
        assert_true("NO CANDIDATES HAVE COMPLETED THIS SYLLABUS TIER THIS SEASON" in html)
        assert_true("<svg" in html)

def test_medium_renders_table_with_records():
    client = flask_app.app.test_client()

    db_helper.get_or_create_player("test_vis_player", "Hypatia of Alexandria", "MATH")
    current_season = int(flask_app.time.time() / 1209600)

    db_helper.save_run_record(
        run_id="run_vis_1",
        player_id="test_vis_player",
        realm="OVERWORLD",
        round_reached=30,
        max_combo=25,
        fast_solves=15,
        total_solves=30,
        outcome="VICTORY",
        pinnacle_cleared=True,
        think_ms=120000,
        standard_run_think_ms=120000,
        major="MATH",
        perks=json.dumps(["calculus_mastery"]),
        mutators="[]",
        difficulty="medium",
        season=current_season,
        is_verified=1
    )

    res = client.get("/leaderboard?difficulty=medium")
    assert_eq(res.status_code, 200)
    html = res.get_data(as_text=True)

    assert_true("leaderboard-table" in html)
    assert_true("Hypatia of Alexandria" in html)
    assert_true("Calculus Mastery" in html)
    assert_true("RANK" in html)
    assert_true("CANDIDATE" in html)

def test_fallback_colors_defined():
    leaderboard_path = os.path.join(os.path.dirname(__file__), "..", "templates", "leaderboard.html")
    with open(leaderboard_path, "r", encoding="utf-8") as f:
        content = f.read()

    hex_btn_bg = chr(35) + "0f172a"
    hex_btn_border = chr(35) + "38bdf8"
    hex_white = chr(35) + "f8fafc"
    hex_pill_bg = chr(35) + "1e293b"
    hex_pill_border = chr(35) + "64748b"

    assert_true(hex_btn_bg in content)
    assert_true(hex_btn_border in content)
    assert_true(hex_white in content)
    assert_true(hex_pill_bg in content)
    assert_true(hex_pill_border in content)

def run_all_tests():
    test_style_in_head()
    print("test_style_in_head PASSED")
    test_stacking_context_and_z_index()
    print("test_stacking_context_and_z_index PASSED")
    test_empty_state_card_for_empty_corridors()
    print("test_empty_state_card_for_empty_corridors PASSED")
    test_medium_renders_table_with_records()
    print("test_medium_renders_table_with_records PASSED")
    test_fallback_colors_defined()
    print("test_fallback_colors_defined PASSED")
    print("ALL P23.2 VISIBILITY TESTS PASSED!")

if __name__ == "__main__":
    run_all_tests()
    try:
        os.remove(temp_db_path)
    except Exception:
        pass

