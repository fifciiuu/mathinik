import os
import sys
import time
import json
import sqlite3
import tempfile
from unittest.mock import patch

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

def test_safe_int():
    assert_eq(flask_app.safe_int("123"), 123)
    assert_eq(flask_app.safe_int(456), 456)
    assert_eq(flask_app.safe_int("abc", 0), 0)
    assert_eq(flask_app.safe_int(None, 42), 42)
    assert_eq(flask_app.safe_int([], None), None)

def test_db_migration_idempotent():
    conn = db_helper.get_connection()
    cursor = conn.cursor()
    cursor.execute("PRAGMA table_info(run_history)")
    cols = {r[1]: r[2] for r in cursor.fetchall()}
    expected_cols = [
        "think_ms",
        "standard_run_think_ms",
        "major",
        "perks",
        "season",
        "mutators",
        "difficulty",
        "is_verified"
    ]
    for col in expected_cols:
        assert_true(col in cols, f"Column {col} must exist in run_history table")
    conn.close()

    db_helper.init_db()
    db_helper.init_db()

def test_environment_hygiene():
    with patch.dict(os.environ, {"FLASK_SECRET_KEY": "custom_prod_secret_123"}):
        test_app = flask_app.Flask(__name__)
        test_app.secret_key = os.environ.get("FLASK_SECRET_KEY", "fallback")
        assert_eq(test_app.secret_key, "custom_prod_secret_123")

def test_soft_audit_and_endpoints():
    client = flask_app.app.test_client()

    with client.session_transaction() as sess:
        sess['player_id'] = 'test_player_p21'

    db_helper.get_or_create_player('test_player_p21', 'AuditTester', 'CS')

    bad_payload = {
        'realm': 'OVERWORLD',
        'round_reached': 'not_an_int',
        'total_solves': 10
    }
    res = client.post('/api/run/record', json=bad_payload)
    assert_eq(res.status_code, 400)

    excessive_solves_payload = {
        'realm': 'OVERWORLD',
        'round_reached': 30,
        'max_combo': 50,
        'fast_solves': 200,
        'total_solves': 2500,
        'outcome': 'VICTORY',
        'pinnacle_cleared': True,
        'think_ms': 500000,
        'standard_run_think_ms': 450000,
        'major': 'CS',
        'perks': ['perk_1'],
        'mutators': [],
        'difficulty': 'medium'
    }
    res = client.post('/api/run/record', json=excessive_solves_payload)
    assert_eq(res.status_code, 200)
    data = res.get_json()
    assert_true(data.get('success'))
    assert_eq(data.get('is_verified'), 0)

    conn = db_helper.get_connection()
    c = conn.cursor()
    c.execute("SELECT is_verified, total_solves FROM run_history WHERE id = ?", (data['run_id'],))
    row = c.fetchone()
    assert_eq(row[0], 0)
    assert_eq(row[1], 2500)
    conn.close()

    bot_payload = {
        'realm': 'OVERWORLD',
        'round_reached': 30,
        'max_combo': 30,
        'fast_solves': 30,
        'total_solves': 30,
        'outcome': 'VICTORY',
        'pinnacle_cleared': True,
        'think_ms': 1000,
        'standard_run_think_ms': 1000,
        'major': 'MATH',
        'difficulty': 'hard'
    }
    res = client.post('/api/run/record', json=bot_payload)
    assert_eq(res.status_code, 200)
    data = res.get_json()
    assert_eq(data.get('is_verified'), 0)

    endless_bot_payload = {
        'realm': 'OVERWORLD',
        'round_reached': 85,
        'max_combo': 60,
        'fast_solves': 100,
        'total_solves': 100,
        'outcome': 'DEFEAT',
        'pinnacle_cleared': True,
        'think_ms': 5000,
        'standard_run_think_ms': None,
        'major': 'CS',
        'difficulty': 'medium'
    }
    res = client.post('/api/run/record', json=endless_bot_payload)
    assert_eq(res.status_code, 200)
    data = res.get_json()
    assert_eq(data.get('is_verified'), 0)

    valid_standard_run = {
        'realm': 'OVERWORLD',
        'round_reached': 30,
        'max_combo': 30,
        'fast_solves': 25,
        'total_solves': 30,
        'outcome': 'VICTORY',
        'pinnacle_cleared': True,
        'think_ms': 60000,
        'standard_run_think_ms': 55000,
        'major': 'CS',
        'perks': ['recursion_loop'],
        'difficulty': 'medium'
    }
    res = client.post('/api/run/record', json=valid_standard_run)
    assert_eq(res.status_code, 200)
    data = res.get_json()
    assert_eq(data.get('is_verified'), 1)
    valid_run_id = data['run_id']

    faster_standard_run = {
        'realm': 'OVERWORLD',
        'round_reached': 30,
        'max_combo': 30,
        'fast_solves': 30,
        'total_solves': 30,
        'outcome': 'VICTORY',
        'pinnacle_cleared': True,
        'think_ms': 45000,
        'standard_run_think_ms': 40000,
        'major': 'CS',
        'perks': ['speed_coding'],
        'difficulty': 'medium'
    }
    res = client.post('/api/run/record', json=faster_standard_run)
    assert_eq(res.status_code, 200)
    data = res.get_json()
    assert_eq(data.get('is_verified'), 1)
    faster_run_id = data['run_id']

    valid_endless_run = {
        'realm': 'OVERWORLD',
        'round_reached': 50,
        'max_combo': 50,
        'fast_solves': 45,
        'total_solves': 60,
        'outcome': 'DEFEAT',
        'pinnacle_cleared': True,
        'think_ms': 120000,
        'standard_run_think_ms': 55000,
        'major': 'CS',
        'difficulty': 'medium'
    }
    res = client.post('/api/run/record', json=valid_endless_run)
    assert_eq(res.status_code, 200)
    assert_eq(res.get_json().get('is_verified'), 1)

    res = client.get('/api/leaderboard/standard?difficulty=medium')
    assert_eq(res.status_code, 200)
    board = res.get_json()
    assert_true(len(board) >= 2)
    assert_eq(board[0]['id'], faster_run_id)
    assert_eq(board[1]['id'], valid_run_id)
    for entry in board:
        assert_true(entry['round_reached'] >= 30)
        assert_eq(entry['is_verified'], 1)

    res = client.get('/api/leaderboard/endless?difficulty=medium')
    assert_eq(res.status_code, 200)
    endless_board = res.get_json()
    assert_true(len(endless_board) >= 1)
    for entry in endless_board:
        assert_eq(entry['is_verified'], 1)
    assert_eq(endless_board[0]['round_reached'], 50)

def main():
    try:
        test_safe_int()
        test_db_migration_idempotent()
        test_environment_hygiene()
        test_soft_audit_and_endpoints()
        print("ALL P21 BACKEND TESTS PASSED SUCCESSFULLY.")
    finally:
        if os.path.exists(temp_db_path):
            try:
                os.remove(temp_db_path)
            except Exception:
                pass

if __name__ == '__main__':
    main()
