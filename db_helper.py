import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(__file__), 'mathinik.db')
SCHEMA_PATH = os.path.join(os.path.dirname(__file__), 'schema.sql')

def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_connection()
    try:
        with open(SCHEMA_PATH, 'r', encoding='utf-8') as f:
            schema = f.read()
        conn.executescript(schema)
        conn.commit()
    finally:
        conn.close()

def get_or_create_player(player_id, name='Student', major='CRAMMER'):
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM players WHERE id = ?", (player_id,))
        row = cursor.fetchone()
        if row:
            return dict(row)

        cursor.execute(
            "INSERT INTO players (id, name, major, highest_floor, total_runs) VALUES (?, ?, ?, 1, 0)",
            (player_id, name, major)
        )
        conn.commit()
        cursor.execute("SELECT * FROM players WHERE id = ?", (player_id,))
        return dict(cursor.fetchone())
    finally:
        conn.close()

def save_run_record(run_id, player_id, realm, floor_reached, max_combo, fast_solves, total_solves):
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute(
            "INSERT INTO run_history (id, player_id, realm, floor_reached, max_combo, fast_solves, total_solves) VALUES (?, ?, ?, ?, ?, ?, ?)",
            (run_id, player_id, realm, floor_reached, max_combo, fast_solves, total_solves)
        )
        cursor.execute(
            "UPDATE players SET total_runs = total_runs + 1, highest_floor = MAX(highest_floor, ?) WHERE id = ?",
            (floor_reached, player_id)
        )
        conn.commit()
        return True
    finally:
        conn.close()

def get_player_stats(player_id):
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM players WHERE id = ?", (player_id,))
        player = cursor.fetchone()
        cursor.execute("SELECT * FROM run_history WHERE player_id = ? ORDER BY ended_at DESC LIMIT 5", (player_id,))
        runs = [dict(r) for r in cursor.fetchall()]
        return {
            'player': dict(player) if player else None,
            'recent_runs': runs
        }
    finally:
        conn.close()

