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

def test_no_telemetry_badge_and_no_double_arrows():
    client = flask_app.app.test_client()
    res = client.get("/leaderboard")
    assert_eq(res.status_code, 200)
    html = res.get_data(as_text=True)

    assert_true("CASUAL SELF-REPORTED TELEMETRY" not in html, "Telemetry disclosure text must be purged")
    assert_true("telemetry-disclosure-badge" not in html, "telemetry-disclosure-badge class must be purged")
    assert_true("&lt; HOME ARENA" not in html, "&lt; entity should be removed before HOME ARENA")
    assert_true(".nav-close-btn" in html or "<span>HOME ARENA</span>" in html, "Close button or home link should be present")

def test_top3_row_styling_no_harsh_borders_and_metallic_palette():
    leaderboard_html_path = os.path.join(os.path.dirname(__file__), "..", "templates", "leaderboard.html")
    with open(leaderboard_html_path, "r", encoding="utf-8") as f:
        content = f.read()

    assert_true("border-left: 2px solid var(--accent-gold)" not in content, "Harsh border-left on rank-1 must be removed")
    assert_true("border-left: 2px solid " + chr(35) + "cbd5e1" not in content, "Harsh border-left on rank-2 must be removed")
    assert_true("border-left: 2px solid " + chr(35) + "f59e0b" not in content, "Harsh border-left on rank-3 must be removed")
    assert_true("border-bottom: 1px solid rgba(56, 189, 248, 0.08);" in content, "Subtle horizontal divider must be preserved")

    assert_true(".leaderboard-table tr.rank-1 .rank-badge" in content)
    assert_true("background: " + chr(35) + "facc15 !important;" in content)
    assert_true("box-shadow: 0 0 10px rgba(250, 204, 21, 0.4) !important;" in content)

    assert_true(".leaderboard-table tr.rank-1 .candidate-name" in content)
    assert_true(".leaderboard-table tr.rank-1 .metric-value" in content)
    assert_true("color: " + chr(35) + "facc15 !important;" in content)
    assert_true(".leaderboard-table tr.rank-1:hover" in content)
    assert_true("background: rgba(250, 204, 21, 0.04) !important;" in content)

    assert_true(".leaderboard-table tr.rank-2 .rank-badge" in content)
    assert_true("background: " + chr(35) + "e2e8f0 !important;" in content)
    assert_true("box-shadow: 0 0 8px rgba(226, 232, 240, 0.3) !important;" in content)
    assert_true(".leaderboard-table tr.rank-2 .candidate-name" in content)
    assert_true(".leaderboard-table tr.rank-2 .metric-value" in content)
    assert_true("color: " + chr(35) + "e2e8f0 !important;" in content)
    assert_true(".leaderboard-table tr.rank-2:hover" in content)
    assert_true("background: rgba(226, 232, 240, 0.04) !important;" in content)

    assert_true(".leaderboard-table tr.rank-3 .rank-badge" in content)
    assert_true("background: " + chr(35) + "f59e0b !important;" in content)
    assert_true("box-shadow: 0 0 8px rgba(245, 158, 11, 0.3) !important;" in content)
    assert_true(".leaderboard-table tr.rank-3 .candidate-name" in content)
    assert_true(".leaderboard-table tr.rank-3 .metric-value" in content)
    assert_true("color: " + chr(35) + "f59e0b !important;" in content)
    assert_true(".leaderboard-table tr.rank-3:hover" in content)
    assert_true("background: rgba(245, 158, 11, 0.04) !important;" in content)

    assert_true("color: " + chr(35) + "94a3b8;" in content)
    assert_true("background: rgba(30, 41, 59, 0.8);" in content)

def test_syllabus_chips_rendering_and_null_dash_fallback():
    current_season = int(flask_app.time.time() / 1209600)
    client = flask_app.app.test_client()

    db_helper.get_or_create_player("p_gold", "Gold Candidate", "MATH")
    db_helper.get_or_create_player("p_silver", "Silver Candidate", "PHYSICS")
    db_helper.get_or_create_player("p_bronze", "Bronze Candidate", "CS")
    db_helper.get_or_create_player("p_slate", "Slate Candidate", "MATH")

    db_helper.save_run_record(
        run_id="run_p23_3_gold",
        player_id="p_gold",
        realm="OVERWORLD",
        round_reached=30,
        max_combo=25,
        fast_solves=15,
        total_solves=30,
        outcome="VICTORY",
        pinnacle_cleared=True,
        think_ms=100000,
        standard_run_think_ms=100000,
        major="MATH",
        perks=json.dumps(["Taylor Series", "Chain Rule"]),
        mutators="[]",
        difficulty="medium",
        season=current_season,
        is_verified=1
    )

    db_helper.save_run_record(
        run_id="run_p23_3_silver",
        player_id="p_silver",
        realm="OVERWORLD",
        round_reached=30,
        max_combo=20,
        fast_solves=10,
        total_solves=30,
        outcome="VICTORY",
        pinnacle_cleared=True,
        think_ms=110000,
        standard_run_think_ms=110000,
        major="PHYSICS",
        perks="",
        mutators="[]",
        difficulty="medium",
        season=current_season,
        is_verified=1
    )

    db_helper.save_run_record(
        run_id="run_p23_3_bronze",
        player_id="p_bronze",
        realm="OVERWORLD",
        round_reached=30,
        max_combo=15,
        fast_solves=5,
        total_solves=30,
        outcome="VICTORY",
        pinnacle_cleared=True,
        think_ms=120000,
        standard_run_think_ms=120000,
        major="CS",
        perks="MALFORMED_JSON_STRING",
        mutators="[]",
        difficulty="medium",
        season=current_season,
        is_verified=1
    )

    db_helper.save_run_record(
        run_id="run_p23_3_slate",
        player_id="p_slate",
        realm="OVERWORLD",
        round_reached=30,
        max_combo=10,
        fast_solves=2,
        total_solves=30,
        outcome="VICTORY",
        pinnacle_cleared=True,
        think_ms=130000,
        standard_run_think_ms=130000,
        major="MATH",
        perks="null",
        mutators="[]",
        difficulty="medium",
        season=current_season,
        is_verified=1
    )

    res = client.get("/leaderboard?board=standard&difficulty=medium")
    assert_eq(res.status_code, 200)
    html = res.get_data(as_text=True)

    assert_true("rank-1" in html)
    assert_true("rank-2" in html)
    assert_true("rank-3" in html)
    assert_true("Gold Candidate" in html)
    assert_true("Silver Candidate" in html)
    assert_true("Bronze Candidate" in html)
    assert_true("Slate Candidate" in html)

    assert_true('class="leaderboard-perk-chip"' in html)
    assert_true('title="Taylor Series">Taylor Series</span>' in html)
    assert_true('title="Chain Rule">Chain Rule</span>' in html)

    assert_true('class="empty-perk-dash"' in html)
    assert_true("—" in html)

    assert_true('<span style="color: var(--text-dim); font-size: 10px">None</span>' not in html)

def test_parse_perks_helper_unit_tests():
    assert_eq(flask_app.parse_perks(""), [])
    assert_eq(flask_app.parse_perks(None), [])
    assert_eq(flask_app.parse_perks("null"), [])
    assert_eq(flask_app.parse_perks("None"), [])
    assert_eq(flask_app.parse_perks("[]"), [])
    assert_eq(flask_app.parse_perks("invalid json string"), [])
    assert_eq(flask_app.parse_perks('["Matrix Inversion", "Eigenvalues"]'), ["Matrix Inversion", "Eigenvalues"])

def run_all_tests():
    test_no_telemetry_badge_and_no_double_arrows()
    print("test_no_telemetry_badge_and_no_double_arrows PASSED")
    test_top3_row_styling_no_harsh_borders_and_metallic_palette()
    print("test_top3_row_styling_no_harsh_borders_and_metallic_palette PASSED")
    test_syllabus_chips_rendering_and_null_dash_fallback()
    print("test_syllabus_chips_rendering_and_null_dash_fallback PASSED")
    test_parse_perks_helper_unit_tests()
    print("test_parse_perks_helper_unit_tests PASSED")
    print("ALL P23.3 LEADERBOARD POLISH TESTS PASSED!")

if __name__ == "__main__":
    run_all_tests()
    try:
        os.remove(temp_db_path)
    except Exception:
        pass
