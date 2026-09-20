import sqlite3
import os
import json
import time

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

        cursor = conn.cursor()
        cursor.execute("PRAGMA table_info(players)")
        player_cols = [row[1] for row in cursor.fetchall()]
        if 'highest_floor' in player_cols and 'highest_round' not in player_cols:
            cursor.execute("ALTER TABLE players ADD COLUMN highest_round INTEGER DEFAULT 1")
            cursor.execute("UPDATE players SET highest_round = highest_floor")
            conn.commit()
        if 'pinnacle_clears' not in player_cols:
            cursor.execute("ALTER TABLE players ADD COLUMN pinnacle_clears INTEGER DEFAULT 0")
            conn.commit()
        if 'pfp_path' not in player_cols:
            cursor.execute("ALTER TABLE players ADD COLUMN pfp_path TEXT DEFAULT NULL")
            conn.commit()

        cursor.execute("PRAGMA table_info(run_history)")
        run_cols = [row[1] for row in cursor.fetchall()]
        if 'floor_reached' in run_cols and 'round_reached' not in run_cols:
            cursor.execute("ALTER TABLE run_history ADD COLUMN round_reached INTEGER NOT NULL DEFAULT 1")
            cursor.execute("UPDATE run_history SET round_reached = floor_reached")
            conn.commit()
        if 'floor_reached' in run_cols:
            try:
                cursor.execute("ALTER TABLE run_history DROP COLUMN floor_reached")
                conn.commit()
            except Exception:
                pass
        if 'outcome' not in run_cols:
            cursor.execute("ALTER TABLE run_history ADD COLUMN outcome TEXT DEFAULT 'DEFEAT'")
            conn.commit()
        if 'think_ms' not in run_cols:
            cursor.execute("ALTER TABLE run_history ADD COLUMN think_ms INTEGER")
            conn.commit()
        if 'standard_run_think_ms' not in run_cols:
            cursor.execute("ALTER TABLE run_history ADD COLUMN standard_run_think_ms INTEGER")
            conn.commit()
        if 'major' not in run_cols:
            cursor.execute("ALTER TABLE run_history ADD COLUMN major TEXT")
            conn.commit()
        if 'perks' not in run_cols:
            cursor.execute("ALTER TABLE run_history ADD COLUMN perks TEXT")
            conn.commit()
        if 'season' not in run_cols:
            cursor.execute("ALTER TABLE run_history ADD COLUMN season INTEGER")
            conn.commit()
        if 'mutators' not in run_cols:
            cursor.execute("ALTER TABLE run_history ADD COLUMN mutators TEXT")
            conn.commit()
        if 'difficulty' not in run_cols:
            cursor.execute("ALTER TABLE run_history ADD COLUMN difficulty TEXT NOT NULL DEFAULT 'medium'")
            conn.commit()
        if 'is_verified' not in run_cols:
            cursor.execute("ALTER TABLE run_history ADD COLUMN is_verified INTEGER NOT NULL DEFAULT 1")
            conn.commit()
    finally:
        conn.close()

def get_or_create_player(player_id, name='Student', major='CRAM'):
    if major == 'CRAMMER':
        major = 'CRAM'
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM players WHERE id = ?", (player_id,))
        row = cursor.fetchone()
        if row:
            d = dict(row)
            if 'highest_round' not in d and 'highest_floor' in d:
                d['highest_round'] = d['highest_floor']
            return d

        cursor.execute("PRAGMA table_info(players)")
        cols = [r[1] for r in cursor.fetchall()]
        if 'highest_round' in cols and 'highest_floor' in cols:
            cursor.execute(
                "INSERT INTO players (id, name, major, highest_round, highest_floor, total_runs) VALUES (?, ?, ?, 1, 1, 0)",
                (player_id, name, major)
            )
        elif 'highest_round' in cols:
            cursor.execute(
                "INSERT INTO players (id, name, major, highest_round, total_runs) VALUES (?, ?, ?, 1, 0)",
                (player_id, name, major)
            )
        else:
            cursor.execute(
                "INSERT INTO players (id, name, major, highest_floor, total_runs) VALUES (?, ?, ?, 1, 0)",
                (player_id, name, major)
            )
        conn.commit()
        cursor.execute("SELECT * FROM players WHERE id = ?", (player_id,))
        d = dict(cursor.fetchone())
        if 'highest_round' not in d and 'highest_floor' in d:
            d['highest_round'] = d['highest_floor']
        return d
    finally:
        conn.close()

def get_player_recent_runs(player_id, limit=10):
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute(
            "SELECT * FROM run_history WHERE player_id = ? ORDER BY ended_at DESC LIMIT ?",
            (player_id, limit)
        )
        runs = []
        for r in cursor.fetchall():
            run_d = dict(r)
            if not run_d.get('outcome'):
                run_d['outcome'] = 'DEFEAT'
            runs.append(run_d)
        return runs
    finally:
        conn.close()

def get_player_personal_bests(player_id, limit=5):
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute(
            "SELECT * FROM run_history WHERE player_id = ? ORDER BY round_reached DESC, total_solves DESC, ended_at DESC LIMIT ?",
            (player_id, limit)
        )
        bests = []
        for r in cursor.fetchall():
            run_d = dict(r)
            if not run_d.get('outcome'):
                run_d['outcome'] = 'DEFEAT'
            bests.append(run_d)
        return bests
    finally:
        conn.close()

def save_run_record(run_id, player_id, realm, round_reached, max_combo, fast_solves, total_solves, outcome='DEFEAT', pinnacle_cleared=False, think_ms=None, standard_run_think_ms=None, major=None, perks=None, season=None, mutators=None, difficulty='medium', is_verified=1):
    if major == 'CRAMMER':
        major = 'CRAM'
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute("PRAGMA table_info(run_history)")
        cols = [r[1] for r in cursor.fetchall()]
        
        insert_fields = ['id', 'player_id', 'realm', 'max_combo', 'fast_solves', 'total_solves']
        insert_values = [run_id, player_id, realm, max_combo, fast_solves, total_solves]
        
        if 'round_reached' in cols:
            insert_fields.append('round_reached')
            insert_values.append(round_reached)
        if 'outcome' in cols:
            insert_fields.append('outcome')
            insert_values.append(outcome)
        if 'think_ms' in cols:
            insert_fields.append('think_ms')
            insert_values.append(think_ms)
        if 'standard_run_think_ms' in cols:
            insert_fields.append('standard_run_think_ms')
            insert_values.append(standard_run_think_ms)
        if 'major' in cols:
            insert_fields.append('major')
            insert_values.append(major)
        if 'perks' in cols:
            perks_str = json.dumps(perks) if isinstance(perks, (list, dict)) else perks
            insert_fields.append('perks')
            insert_values.append(perks_str)
        if 'season' in cols:
            insert_fields.append('season')
            insert_values.append(season)
        if 'mutators' in cols:
            mutators_str = json.dumps(mutators) if isinstance(mutators, (list, dict)) else mutators
            insert_fields.append('mutators')
            insert_values.append(mutators_str)
        if 'difficulty' in cols:
            insert_fields.append('difficulty')
            insert_values.append(difficulty)
        if 'is_verified' in cols:
            insert_fields.append('is_verified')
            insert_values.append(is_verified)

        placeholders = ', '.join(['?'] * len(insert_fields))
        field_str = ', '.join(insert_fields)
        cursor.execute(f"INSERT INTO run_history ({field_str}) VALUES ({placeholders})", tuple(insert_values))

        cursor.execute(
            """DELETE FROM run_history 
               WHERE player_id = ? 
               AND id NOT IN (
                   SELECT id FROM (
                       SELECT id FROM run_history 
                       WHERE player_id = ? 
                       ORDER BY ended_at DESC 
                       LIMIT 10
                   )
               )
               AND id NOT IN (
                   SELECT id FROM (
                       SELECT id FROM run_history 
                       WHERE player_id = ? 
                       ORDER BY round_reached DESC, total_solves DESC, ended_at DESC 
                       LIMIT 5
                   )
               )""",
            (player_id, player_id, player_id)
        )

        cursor.execute("PRAGMA table_info(players)")
        pcols = [r[1] for r in cursor.fetchall()]
        pinnacle_inc = ", pinnacle_clears = pinnacle_clears + 1" if pinnacle_cleared and 'pinnacle_clears' in pcols else ""
        if 'highest_round' in pcols and 'highest_floor' in pcols:
            cursor.execute(
                f"UPDATE players SET total_runs = total_runs + 1, highest_round = MAX(highest_round, ?), highest_floor = MAX(highest_floor, ?){pinnacle_inc} WHERE id = ?",
                (round_reached, round_reached, player_id)
            )
        elif 'highest_round' in pcols:
            cursor.execute(
                f"UPDATE players SET total_runs = total_runs + 1, highest_round = MAX(highest_round, ?){pinnacle_inc} WHERE id = ?",
                (round_reached, player_id)
            )
        else:
            cursor.execute(
                f"UPDATE players SET total_runs = total_runs + 1, highest_floor = MAX(highest_floor, ?){pinnacle_inc} WHERE id = ?",
                (round_reached, player_id)
            )
        conn.commit()
        return True
    finally:
        conn.close()

def update_player_profile(player_id, name=None, major=None):
    if major == 'CRAMMER':
        major = 'CRAM'
    conn = get_connection()
    try:
        cursor = conn.cursor()
        updates = []
        params = []
        if name is not None and name.strip():
            updates.append("name = ?")
            params.append(name.strip())
        if major is not None and major.strip():
            updates.append("major = ?")
            params.append(major.strip())
        if updates:
            params.append(player_id)
            sql = f"UPDATE players SET {', '.join(updates)} WHERE id = ?"
            cursor.execute(sql, tuple(params))
            conn.commit()
        cursor.execute("SELECT * FROM players WHERE id = ?", (player_id,))
        row = cursor.fetchone()
        return dict(row) if row else None
    finally:
        conn.close()

def get_player_by_id(player_id):
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM players WHERE id = ?", (player_id,))
        row = cursor.fetchone()
        return dict(row) if row else None
    finally:
        conn.close()

def update_player_pfp(player_id, pfp_path):
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute("UPDATE players SET pfp_path = ? WHERE id = ?", (pfp_path, player_id))
        conn.commit()
        cursor.execute("SELECT * FROM players WHERE id = ?", (player_id,))
        row = cursor.fetchone()
        return dict(row) if row else None
    finally:
        conn.close()

def get_player_stats(player_id):
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM players WHERE id = ?", (player_id,))
        player = cursor.fetchone()
        runs = get_player_recent_runs(player_id, 10)
        bests = get_player_personal_bests(player_id, 5)
        p_dict = dict(player) if player else None
        if p_dict:
            if 'highest_round' in p_dict:
                p_dict['highest_floor'] = p_dict['highest_round']
            elif 'highest_floor' in p_dict:
                p_dict['highest_round'] = p_dict['highest_floor']

        cursor.execute("""
            SELECT 
                COUNT(*) as total_recorded_runs,
                COALESCE(SUM(total_solves), 0) as total_solves,
                COALESCE(SUM(fast_solves), 0) as total_fast_solves,
                COALESCE(MAX(max_combo), 0) as career_highest_combo,
                COALESCE(SUM(CASE WHEN outcome = 'VICTORY' OR outcome = 'GRADUATE' THEN 1 ELSE 0 END), 0) as victory_count,
                COALESCE(SUM(CASE WHEN outcome = 'FORFEIT' THEN 1 ELSE 0 END), 0) as forfeit_count,
                COALESCE(SUM(CASE WHEN outcome = 'DEFEAT' OR outcome IS NULL THEN 1 ELSE 0 END), 0) as defeat_count
            FROM run_history
            WHERE player_id = ?
        """, (player_id,))
        career_row = cursor.fetchone()
        career = dict(career_row) if career_row else {}
        total_solves = career.get('total_solves', 0)
        fast_solves = career.get('total_fast_solves', 0)
        career['fast_solve_pct'] = round((fast_solves / total_solves * 100), 1) if total_solves > 0 else 0.0

        return {
            'player': p_dict,
            'recent_runs': runs,
            'personal_bests': bests,
            'career': career
        }
    finally:
        conn.close()

def get_standard_leaderboard(season=None, difficulty='medium', limit=50):
    if season is None:
        season = int(time.time() / 1209600)
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute(
            """SELECT rh.*, p.name as player_name 
               FROM run_history rh 
               JOIN players p ON rh.player_id = p.id 
               WHERE rh.round_reached >= 30 AND rh.is_verified = 1 AND rh.season = ? AND rh.difficulty = ? 
               ORDER BY rh.standard_run_think_ms ASC, rh.total_solves ASC, rh.id ASC 
               LIMIT ?""",
            (season, difficulty, limit)
        )
        return [dict(r) for r in cursor.fetchall()]
    finally:
        conn.close()

def get_endless_leaderboard(season=None, difficulty='medium', limit=50):
    if season is None:
        season = int(time.time() / 1209600)
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute(
            """SELECT rh.*, p.name as player_name 
               FROM run_history rh 
               JOIN players p ON rh.player_id = p.id 
               WHERE rh.is_verified = 1 AND rh.season = ? AND rh.difficulty = ? 
               ORDER BY rh.round_reached DESC, rh.think_ms ASC, rh.id ASC 
               LIMIT ?""",
            (season, difficulty, limit)
        )
        return [dict(r) for r in cursor.fetchall()]
    finally:
        conn.close()

