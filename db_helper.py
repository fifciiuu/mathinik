import sqlite3
import os
import json
import time
import random
import re
from werkzeug.security import generate_password_hash, check_password_hash

DB_PATH = os.path.join(os.path.dirname(__file__), 'mathinik.db')
SCHEMA_PATH = os.path.join(os.path.dirname(__file__), 'schema.sql')
ACCOUNT_ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'
STUDENT_ID_ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'

def format_player_dict(d):
    if not d:
        return d
    res = dict(d)
    if 'student_id' not in res or not res['student_id']:
        res['student_id'] = res.get('account_number')
    if 'account_number' not in res or not res['account_number']:
        res['account_number'] = res.get('student_id')
    res['is_auditing'] = False
    res['is_enrolled'] = True
    res['enrollment_status'] = 'enrolled'
    return res

def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn

def generate_unique_student_id(conn):
    cursor = conn.cursor()
    while True:
        candidate = 'STU-' + ''.join(random.choice(STUDENT_ID_ALPHABET) for _ in range(5))
        cursor.execute("SELECT id FROM players WHERE student_id = ? OR account_number = ?", (candidate, candidate))
        if not cursor.fetchone():
            return candidate

def generate_unique_account_number(conn):
    return generate_unique_student_id(conn)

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
        if 'account_number' not in player_cols:
            cursor.execute("ALTER TABLE players ADD COLUMN account_number TEXT")
            conn.commit()
        if 'student_id' not in player_cols:
            cursor.execute("ALTER TABLE players ADD COLUMN student_id TEXT")
            cursor.execute("UPDATE players SET student_id = account_number WHERE account_number IS NOT NULL")
            conn.commit()
        if 'transfer_pin_hash' not in player_cols:
            cursor.execute("ALTER TABLE players ADD COLUMN transfer_pin_hash TEXT")
            conn.commit()
        if 'has_victory' not in player_cols:
            cursor.execute("ALTER TABLE players ADD COLUMN has_victory INTEGER DEFAULT 0")
            conn.commit()
        if 'last_active' not in player_cols:
            cursor.execute("ALTER TABLE players ADD COLUMN last_active TIMESTAMP DEFAULT NULL")
            cursor.execute("UPDATE players SET last_active = CURRENT_TIMESTAMP")
            conn.commit()

        try:
            cursor.execute("CREATE UNIQUE INDEX IF NOT EXISTS idx_players_account_number ON players(account_number)")
            cursor.execute("CREATE UNIQUE INDEX IF NOT EXISTS idx_players_student_id ON players(student_id)")
            conn.commit()
        except Exception:
            pass

        cursor.execute("SELECT id, student_id, account_number FROM players WHERE student_id IS NULL OR account_number IS NULL OR transfer_pin_hash IS NULL")
        unbackfilled = cursor.fetchall()
        for row in unbackfilled:
            p_id = row['id']
            sid = row['student_id'] or row['account_number'] or generate_unique_student_id(conn)
            def_hash = generate_password_hash('00000')
            cursor.execute(
                "UPDATE players SET student_id = COALESCE(student_id, ?), account_number = COALESCE(account_number, ?), transfer_pin_hash = COALESCE(transfer_pin_hash, ?), last_active = COALESCE(last_active, CURRENT_TIMESTAMP) WHERE id = ?",
                (sid, sid, def_hash, p_id)
            )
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

def create_player_with_account(player_id, name='Student', major='CRAM', pin='00000', pfp_path=None, total_runs=0, has_victory=0, highest_round=1):
    if major == 'CRAMMER':
        major = 'CRAM'
    pin_str = str(pin).strip() if pin is not None else '00000'
    if not re.match(r'^\d{5}$', pin_str):
        raise ValueError('PIN must be strictly 5 digits')
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM players WHERE id = ?", (player_id,))
        row = cursor.fetchone()
        if row:
            return format_player_dict(row)
        stu_id = generate_unique_student_id(conn)
        pin_hash = generate_password_hash(pin_str)
        cursor.execute(
            """INSERT INTO players 
               (id, student_id, account_number, transfer_pin_hash, name, major, highest_round, total_runs, has_victory, pinnacle_clears, pfp_path, last_active)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)""",
            (player_id, stu_id, stu_id, pin_hash, name, major, highest_round, total_runs, has_victory, 0, pfp_path)
        )
        conn.commit()
        cursor.execute("SELECT * FROM players WHERE id = ?", (player_id,))
        return format_player_dict(cursor.fetchone())
    finally:
        conn.close()

create_enrolled_student = create_player_with_account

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
            return format_player_dict(d)
    finally:
        conn.close()
    return create_player_with_account(player_id, name=name, major=major, pin='00000')

def verify_student_credentials(student_id, pin):
    if not student_id or not pin:
        return None
    clean_id = str(student_id).strip().upper()
    clean_pin = str(pin).strip()
    if not re.match(r'^\d{5}$', clean_pin):
        return None
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM players WHERE UPPER(student_id) = ? OR UPPER(account_number) = ?", (clean_id, clean_id))
        row = cursor.fetchone()
        if not row:
            return None
        pin_hash = row['transfer_pin_hash']
        if not pin_hash or not check_password_hash(pin_hash, clean_pin):
            return None
        cursor.execute("UPDATE players SET last_active = CURRENT_TIMESTAMP WHERE id = ?", (row['id'],))
        conn.commit()
        cursor.execute("SELECT * FROM players WHERE id = ?", (row['id'],))
        return format_player_dict(cursor.fetchone())
    finally:
        conn.close()

verify_account_transfer = verify_student_credentials

def update_student_pin(player_id, new_pin):
    if not player_id:
        return False
    pin_str = str(new_pin).strip() if new_pin is not None else ''
    if not re.match(r'^\d{5}$', pin_str):
        raise ValueError('PIN must be strictly 5 digits')
    conn = get_connection()
    try:
        cursor = conn.cursor()
        pin_hash = generate_password_hash(pin_str)
        cursor.execute("UPDATE players SET transfer_pin_hash = ?, last_active = CURRENT_TIMESTAMP WHERE id = ?", (pin_hash, player_id))
        conn.commit()
        return cursor.rowcount > 0
    finally:
        conn.close()

update_transfer_pin = update_student_pin

def delete_player_account(player_id):
    if not player_id:
        return False
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute("DELETE FROM run_history WHERE player_id = ?", (player_id,))
        cursor.execute("DELETE FROM players WHERE id = ?", (player_id,))
        conn.commit()
        return cursor.rowcount > 0
    finally:
        conn.close()

def get_player_recent_runs(player_id, limit=10):
    if not player_id:
        return []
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
    if not player_id:
        return []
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
        is_victory = 1 if (outcome in ['VICTORY', 'GRADUATE'] or pinnacle_cleared or round_reached >= 30) else 0
        victory_set = f", has_victory = MAX(COALESCE(has_victory, 0), {is_victory})" if 'has_victory' in pcols else ""
        last_active_set = ", last_active = CURRENT_TIMESTAMP" if 'last_active' in pcols else ""
        
        if 'highest_round' in pcols and 'highest_floor' in pcols:
            cursor.execute(
                f"UPDATE players SET total_runs = total_runs + 1, highest_round = MAX(highest_round, ?), highest_floor = MAX(highest_floor, ?){pinnacle_inc}{victory_set}{last_active_set} WHERE id = ?",
                (round_reached, round_reached, player_id)
            )
        elif 'highest_round' in pcols:
            cursor.execute(
                f"UPDATE players SET total_runs = total_runs + 1, highest_round = MAX(highest_round, ?){pinnacle_inc}{victory_set}{last_active_set} WHERE id = ?",
                (round_reached, player_id)
            )
        else:
            cursor.execute(
                f"UPDATE players SET total_runs = total_runs + 1, highest_floor = MAX(highest_floor, ?){pinnacle_inc}{victory_set}{last_active_set} WHERE id = ?",
                (round_reached, player_id)
            )
        conn.commit()
        return True
    finally:
        conn.close()

def update_player_profile(player_id, name=None, major=None):
    if not player_id:
        return None
    if major == 'CRAMMER':
        major = 'CRAM'
    conn = get_connection()
    try:
        cursor = conn.cursor()
        updates = ["last_active = CURRENT_TIMESTAMP"]
        params = []
        if name is not None and name.strip():
            updates.append("name = ?")
            params.append(name.strip())
        if major is not None and major.strip():
            updates.append("major = ?")
            params.append(major.strip())
        params.append(player_id)
        sql = f"UPDATE players SET {', '.join(updates)} WHERE id = ?"
        cursor.execute(sql, tuple(params))
        conn.commit()
        cursor.execute("SELECT * FROM players WHERE id = ?", (player_id,))
        row = cursor.fetchone()
        return format_player_dict(row) if row else None
    finally:
        conn.close()

def get_player_by_id(player_id):
    if not player_id:
        return None
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM players WHERE id = ?", (player_id,))
        row = cursor.fetchone()
        return format_player_dict(row) if row else None
    finally:
        conn.close()

def update_player_pfp(player_id, pfp_path):
    if not player_id:
        return None
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute("UPDATE players SET pfp_path = ?, last_active = CURRENT_TIMESTAMP WHERE id = ?", (pfp_path, player_id))
        conn.commit()
        cursor.execute("SELECT * FROM players WHERE id = ?", (player_id,))
        row = cursor.fetchone()
        return format_player_dict(row) if row else None
    finally:
        conn.close()

def get_player_stats(player_id):
    conn = get_connection()
    try:
        cursor = conn.cursor()
        player = None
        if player_id:
            cursor.execute("SELECT * FROM players WHERE id = ?", (player_id,))
            player = cursor.fetchone()
        
        runs = get_player_recent_runs(player_id, 10) if player_id else []
        bests = get_player_personal_bests(player_id, 5) if player_id else []
        p_dict = format_player_dict(dict(player)) if player else None
        if p_dict:
            if 'highest_round' in p_dict:
                p_dict['highest_floor'] = p_dict['highest_round']
            elif 'highest_floor' in p_dict:
                p_dict['highest_round'] = p_dict['highest_floor']
            p_dict['total_runs'] = p_dict.get('total_runs') if p_dict.get('total_runs') is not None else 0
            p_dict['pinnacle_clears'] = p_dict.get('pinnacle_clears') if p_dict.get('pinnacle_clears') is not None else 0
            p_dict['highest_round'] = p_dict.get('highest_round') if p_dict.get('highest_round') is not None else 1
            p_dict['highest_floor'] = p_dict.get('highest_floor') if p_dict.get('highest_floor') is not None else 1

        career = {
            'total_recorded_runs': 0,
            'total_solves': 0,
            'total_fast_solves': 0,
            'career_highest_combo': 0,
            'victory_count': 0,
            'forfeit_count': 0,
            'defeat_count': 0,
            'fast_solve_pct': 0.0
        }

        if player_id:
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
            if career_row:
                c_d = dict(career_row)
                for k, v in c_d.items():
                    career[k] = v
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

def prune_zombie_accounts(retention_days=14):
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute(
            f"SELECT id FROM players WHERE total_runs == 0 AND datetime(last_active) < datetime('now', '-{int(retention_days)} days')"
        )
        tier1_ids = [r[0] for r in cursor.fetchall()]
        if tier1_ids:
            ph1 = ', '.join(['?'] * len(tier1_ids))
            cursor.execute(f"DELETE FROM run_history WHERE player_id IN ({ph1})", tier1_ids)
            cursor.execute(f"DELETE FROM players WHERE id IN ({ph1})", tier1_ids)
        tier1_count = len(tier1_ids)

        cursor.execute(
            "SELECT id FROM players WHERE total_runs < 5 AND (has_victory IS NULL OR has_victory = 0) AND datetime(last_active) < datetime('now', '-365 days')"
        )
        tier2_ids = [r[0] for r in cursor.fetchall()]
        if tier2_ids:
            ph2 = ', '.join(['?'] * len(tier2_ids))
            cursor.execute(f"DELETE FROM run_history WHERE player_id IN ({ph2})", tier2_ids)
            cursor.execute(f"DELETE FROM players WHERE id IN ({ph2})", tier2_ids)
        tier2_count = len(tier2_ids)

        cursor.execute("DELETE FROM run_history WHERE player_id NOT IN (SELECT id FROM players)")
        conn.commit()
        return {'tier1_deleted': tier1_count, 'tier2_deleted': tier2_count, 'total_deleted': tier1_count + tier2_count}
    finally:
        conn.close()

def unlock_honor(player_id, honor_key):
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute("INSERT OR IGNORE INTO honors_matrix (player_id, honor_key) VALUES (?, ?)", (player_id, honor_key))
        conn.commit()
        return True
    finally:
        conn.close()

def get_player_honors(player_id):
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute("SELECT honor_key, unlocked_at FROM honors_matrix WHERE player_id = ? ORDER BY unlocked_at ASC", (player_id,))
        rows = cursor.fetchall()
        return [{'honor_key': r['honor_key'], 'unlocked_at': r['unlocked_at']} for r in rows]
    finally:
        conn.close()
