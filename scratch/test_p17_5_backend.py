import os
import sys
import sqlite3
import tempfile
import uuid

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
import db_helper
from app import app

def test_backend():
    print("=== BATCH P17.5 BACKEND TEST SUITE ===")
    
    print("\n[Test 1] Testing safe schema migration...")
    test_db = os.path.join(tempfile.gettempdir(), f"test_mathinik_{uuid.uuid4().hex[:8]}.db")
    db_helper.DB_PATH = test_db
    
    conn = sqlite3.connect(test_db)
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE players (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            major TEXT NOT NULL DEFAULT 'CRAMMER',
            highest_round INTEGER DEFAULT 1,
            total_runs INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
    cursor.execute("""
        CREATE TABLE run_history (
            id TEXT PRIMARY KEY,
            player_id TEXT NOT NULL,
            realm TEXT NOT NULL,
            round_reached INTEGER NOT NULL,
            max_combo INTEGER NOT NULL,
            fast_solves INTEGER NOT NULL,
            total_solves INTEGER NOT NULL,
            outcome TEXT DEFAULT 'DEFEAT',
            ended_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(player_id) REFERENCES players(id)
        )
    """)
    conn.commit()
    conn.close()
    
    db_helper.init_db()
    
    conn = db_helper.get_connection()
    cursor = conn.cursor()
    cursor.execute("PRAGMA table_info(players)")
    cols = [r[1] for r in cursor.fetchall()]
    conn.close()
    
    assert "pinnacle_clears" in cols, "pinnacle_clears column added dynamically to players table"
    print("Schema migration verified.")
    
    print("\n[Test 2] Testing Two-Tier Run Retention (10 Recent / Top 5 Personal Bests)...")
    player_id = "test_player_p17_5"
    db_helper.get_or_create_player(player_id, "TestStudent", "ARCH")
    
    conn = db_helper.get_connection()
    cursor = conn.cursor()
    
    for i in range(1, 6):
        run_id = f"historic_best_{i}"
        ended_at = f"2026-01-0{i} 12:00:00"
        cursor.execute(
            "INSERT INTO run_history (id, player_id, realm, round_reached, max_combo, fast_solves, total_solves, outcome, ended_at) VALUES (?, ?, 'OVERWORLD', ?, 50, 40, 60, 'VICTORY', ?)",
            (run_id, player_id, 100 + i, ended_at)
        )
    
    for i in range(1, 6):
        run_id = f"historic_low_{i}"
        ended_at = f"2026-02-0{i} 12:00:00"
        cursor.execute(
            "INSERT INTO run_history (id, player_id, realm, round_reached, max_combo, fast_solves, total_solves, outcome, ended_at) VALUES (?, ?, 'OVERWORLD', ?, 5, 2, 5, 'DEFEAT', ?)",
            (run_id, player_id, 2, ended_at)
        )
    conn.commit()
    conn.close()
    
    for i in range(1, 11):
        db_helper.save_run_record(
            run_id=f"recent_run_{i}",
            player_id=player_id,
            realm="OVERWORLD",
            round_reached=10 + i,
            max_combo=15,
            fast_solves=10,
            total_solves=20,
            outcome="DEFEAT"
        )
    
    recent_runs = db_helper.get_player_recent_runs(player_id, 10)
    personal_bests = db_helper.get_player_personal_bests(player_id, 5)
    
    assert len(recent_runs) == 10, f"Expected 10 recent runs, got {len(recent_runs)}"
    for r in recent_runs:
        assert r['id'].startswith("recent_run_"), f"Recent runs should be the latest, got {r['id']}"
        
    assert len(personal_bests) == 5, f"Expected 5 personal bests, got {len(personal_bests)}"
    for r in personal_bests:
        assert r['id'].startswith("historic_best_"), f"Personal bests should preserve top rounds, got {r['id']}"
        assert r['round_reached'] >= 101, f"Personal bests rounds should be >= 101, got {r['round_reached']}"
        
    conn = db_helper.get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT COUNT(*) FROM run_history WHERE player_id = ?", (player_id,))
    total_retained = cursor.fetchone()[0]
    cursor.execute("SELECT COUNT(*) FROM run_history WHERE id LIKE 'historic_low_%'")
    purged_count = cursor.fetchone()[0]
    conn.close()
    
    assert total_retained == 15, f"Expected exactly 15 records (10 recent + 5 personal bests), got {total_retained}"
    assert purged_count == 0, f"Expected all 5 historic low runs to be pruned, got {purged_count}"
    print(f"Two-Tier Retention verified: 15 total preserved (10 recent + 5 historic personal bests), historic low runs pruned.")
    
    print("\n[Test 3] Testing /api/run/record and pinnacle_clears incrementing...")
    client = app.test_client()
    
    with client.session_transaction() as sess:
        sess['player_id'] = player_id
        
    res = client.post("/api/run/record", json={
        "realm": "OVERWORLD",
        "round_reached": 30,
        "max_combo": 25,
        "fast_solves": 20,
        "total_solves": 45,
        "outcome": "GRADUATE",
        "pinnacle_cleared": True
    })
    assert res.status_code == 200
    data = res.get_json()
    assert data['success'] is True
    assert data['pinnacle_cleared'] is True
    
    stats = db_helper.get_player_stats(player_id)
    assert stats['player']['pinnacle_clears'] == 1, f"Expected pinnacle_clears == 1, got {stats['player']['pinnacle_clears']}"
    
    res2 = client.post("/api/run/record", json={
        "realm": "OVERWORLD",
        "round_reached": 15,
        "max_combo": 10,
        "fast_solves": 8,
        "total_solves": 15,
        "outcome": "DEFEAT",
        "pinnacle_cleared": False
    })
    assert res2.status_code == 200
    stats2 = db_helper.get_player_stats(player_id)
    assert stats2['player']['pinnacle_clears'] == 1, "pinnacle_clears did not increment on normal defeat"
    
    res3 = client.post("/api/run/record", json={
        "realm": "OVERWORLD",
        "round_reached": 32,
        "max_combo": 40,
        "fast_solves": 35,
        "total_solves": 60,
        "outcome": "CONTINUE",
        "pinnacle_cleared": True
    })
    assert res3.status_code == 200
    stats3 = db_helper.get_player_stats(player_id)
    assert stats3['player']['pinnacle_clears'] == 2, f"Expected pinnacle_clears == 2, got {stats3['player']['pinnacle_clears']}"
    print("API run recording & Pinnacle Clears incrementing verified.")
    
    if os.path.exists(test_db):
        try:
            os.remove(test_db)
        except OSError:
            pass
            
    print("\nALL P17.5 BACKEND TESTS PASSED SUCCESSFULLY!")

if __name__ == "__main__":
    test_backend()
