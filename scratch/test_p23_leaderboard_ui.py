import os
import sys
import tempfile
import json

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

def test_home_navigation_link():
    client = flask_app.app.test_client()
    res = client.get("/")
    assert_eq(res.status_code, 200)
    html = res.get_data(as_text=True)
    assert_true('id="btnHomeLeaderboard"' in html, "Home page must contain btnHomeLeaderboard")
    assert_true('href="/leaderboard"' in html, "Leaderboard button must link to /leaderboard")
    assert_true('<svg' in html, "Must contain inline SVG vector")
    assert_true('btnHomeCodex' in html, "Home page must still contain btnHomeCodex")

def test_settings_custom_preset_attributes():
    client = flask_app.app.test_client()
    res_home = client.get("/")
    assert_true('data-preset="custom"' in res_home.get_data(as_text=True))
    assert_true('aria-disabled="true"' in res_home.get_data(as_text=True))
    assert_true('tabindex="-1"' in res_home.get_data(as_text=True))

    res_battle = client.get("/battle")
    assert_true('data-preset="custom"' in res_battle.get_data(as_text=True))
    assert_true('aria-disabled="true"' in res_battle.get_data(as_text=True))
    assert_true('tabindex="-1"' in res_battle.get_data(as_text=True))

def test_leaderboard_default_route():
    client = flask_app.app.test_client()
    res = client.get("/leaderboard")
    assert_eq(res.status_code, 200)
    html = res.get_data(as_text=True)
    assert_true("ACADEMIC LEADERBOARD" in html)
    assert_true("CASUAL SELF-REPORTED TELEMETRY" not in html)
    assert_true("SEASON" in html)
    assert_true("STANDARD EXAMINATION (30 ROUNDS)" in html)
    assert_true("ENDLESS CORRIDOR" in html)
    assert_true("EASY" in html)
    assert_true("MEDIUM" in html)
    assert_true("HARD" in html)
    assert_true("NIGHTMARE" in html)
    assert_true("leaderboard-view-container" in html)
    assert_true("leaderboard-table-container" in html)
    assert_true("leaderboard-empty-card" in html or "NO CANDIDATES HAVE COMPLETED" in html)

def test_leaderboard_query_whitelisting_and_fallbacks():
    client = flask_app.app.test_client()

    res_endless = client.get("/leaderboard?board=endless&difficulty=hard")
    assert_eq(res_endless.status_code, 200)
    html_endless = res_endless.get_data(as_text=True)
    assert_true('id="btnBoardEndless"' in html_endless)
    assert_true('active' in html_endless)

    res_invalid_board = client.get("/leaderboard?board=hacker_board")
    assert_eq(res_invalid_board.status_code, 200)
    html_inv_board = res_invalid_board.get_data(as_text=True)
    assert_true("STANDARD EXAMINATION (30 ROUNDS)" in html_inv_board)

    res_invalid_diff = client.get("/leaderboard?difficulty=impossible")
    assert_eq(res_invalid_diff.status_code, 200)
    html_inv_diff = res_invalid_diff.get_data(as_text=True)
    assert_true("active" in html_inv_diff)

    res_invalid_season = client.get("/leaderboard?season=not_a_number")
    assert_eq(res_invalid_season.status_code, 200)

def test_leaderboard_with_records_and_defensive_perks():
    client = flask_app.app.test_client()

    db_helper.get_or_create_player("candidate_alpha", "Ada Lovelace", "CS")
    db_helper.get_or_create_player("candidate_beta", "Alan Turing", "MATH")
    db_helper.get_or_create_player("candidate_gamma", "Grace Hopper", "PHYSICS")

    current_season = int(flask_app.time.time() / 1209600)

    db_helper.save_run_record(
        run_id="run_alpha_1",
        player_id="candidate_alpha",
        realm="OVERWORLD",
        round_reached=30,
        max_combo=25,
        fast_solves=15,
        total_solves=30,
        outcome="VICTORY",
        pinnacle_cleared=True,
        think_ms=125000,
        standard_run_think_ms=125000,
        major="CS",
        perks=json.dumps(["binary_search", "quicksort"]),
        mutators="[]",
        difficulty="medium",
        season=current_season,
        is_verified=1
    )

    db_helper.save_run_record(
        run_id="run_beta_1",
        player_id="candidate_beta",
        realm="OVERWORLD",
        round_reached=30,
        max_combo=20,
        fast_solves=10,
        total_solves=30,
        outcome="VICTORY",
        pinnacle_cleared=True,
        think_ms=145000,
        standard_run_think_ms=145000,
        major="MATH",
        perks="MALFORMED_PERK_JSON_STRING",
        mutators="[]",
        difficulty="medium",
        season=current_season,
        is_verified=1
    )

    db_helper.save_run_record(
        run_id="run_gamma_1",
        player_id="candidate_gamma",
        realm="OVERWORLD",
        round_reached=42,
        max_combo=30,
        fast_solves=20,
        total_solves=50,
        outcome="DEFEAT",
        pinnacle_cleared=False,
        think_ms=310000,
        standard_run_think_ms=150000,
        major="PHYSICS",
        perks=json.dumps(["relativity", "quantum_leap"]),
        mutators="[]",
        difficulty="hard",
        season=current_season,
        is_verified=1
    )

    with client.session_transaction() as sess:
        sess["player_id"] = "candidate_alpha"

    res = client.get("/leaderboard?board=standard&difficulty=medium")
    assert_eq(res.status_code, 200)
    html = res.get_data(as_text=True)
    assert_true("Ada Lovelace" in html)
    assert_true("Alan Turing" in html)
    assert_true("active-player-row" in html)
    assert_true("rank-1" in html)
    assert_true("Binary Search" in html)

    res_endless = client.get("/leaderboard?board=endless&difficulty=hard")
    assert_eq(res_endless.status_code, 200)
    html_end = res_endless.get_data(as_text=True)
    assert_true("Grace Hopper" in html_end)
    assert_true("Round 42" in html_end)
    assert_true("Relativity" in html_end)

def test_settings_manager_custom_guard():
    settings_path = os.path.join(os.path.dirname(__file__), "..", "static", "js", "settings_manager.js")
    with open(settings_path, "r", encoding="utf-8") as f:
        js_code = f.read()
    assert_true('if (preset === "custom") return;' in js_code)

def test_p23_1_contrast_and_alignment():
    client = flask_app.app.test_client()
    for diff in ["easy", "medium", "hard", "nightmare"]:
        res = client.get(f"/leaderboard?difficulty={diff}")
        assert_eq(res.status_code, 200)
        html = res.get_data(as_text=True)
        assert_true("padding: 24px 32px" in html)
        assert_true("justify-content: flex-start !important" in html)
        assert_true("align-items: stretch !important" in html)
        assert_true("color: " + chr(35) + "f8fafc !important;" in html)
        assert_true("text-shadow: 0 0 12px rgba(56, 189, 248, 0.3)" in html)
        assert_true("border-radius: 9999px" in html)
        assert_true("border: 1px dashed rgba(56, 189, 248, 0.3)" in html)
        assert_true("ACADEMIC LEADERBOARDS" in html or "LEADERBOARDS" in html)
        assert_true("HOME ARENA" in html or "nav-close-btn" in html)
        assert_true("&lt; HOME ARENA" not in html)
        assert_true("SETTINGS" in html)

def run_all_tests():
    test_home_navigation_link()
    print("test_home_navigation_link PASSED")
    test_settings_custom_preset_attributes()
    print("test_settings_custom_preset_attributes PASSED")
    test_leaderboard_default_route()
    print("test_leaderboard_default_route PASSED")
    test_leaderboard_query_whitelisting_and_fallbacks()
    print("test_leaderboard_query_whitelisting_and_fallbacks PASSED")
    test_leaderboard_with_records_and_defensive_perks()
    print("test_leaderboard_with_records_and_defensive_perks PASSED")
    test_settings_manager_custom_guard()
    print("test_settings_manager_custom_guard PASSED")
    test_p23_1_contrast_and_alignment()
    print("test_p23_1_contrast_and_alignment PASSED")
    print("ALL P23 & P23.1 TESTS PASSED!")

if __name__ == "__main__":
    run_all_tests()
    try:
        os.remove(temp_db_path)
    except Exception:
        pass
