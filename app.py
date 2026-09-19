import os
import time
import json
import uuid
from flask import Flask, render_template, request, session, jsonify, redirect, url_for
import db_helper

app = Flask(__name__)
app.secret_key = os.environ.get("FLASK_SECRET_KEY", "mathinik-dev-secret-key-change-in-prod")

db_helper.init_db()

VALID_MAJORS = [
    'CRAMMER', 'CS', 'ENG', 'ACCT', 'PHYS', 'MED',
    'ARCH', 'PHIL', 'CIVIL', 'CRIM', 'KINES', 'CHEF',
    'ARCHAE', 'FINE_ARTS', 'DENT', 'AGRI', 'GEO', 'CHEM',
    'BIOCHEM', 'DATA_SCI', 'ROBOTICS', 'ASTRO', 'NEURO',
    'MATERIALS', 'CYBER', 'FORENSICS', 'QUANT'
]

PHYSIOLOGICAL_THRESHOLDS = {
    'easy': 90,
    'medium': 140,
    'hard': 220,
    'nightmare': 350
}

def safe_int(val, default=None):
    if val is None:
        return default
    try:
        return int(val)
    except (ValueError, TypeError):
        return default

@app.before_request
def ensure_session_identity():
    if 'player_id' not in session:
        session['player_id'] = f"ply_{uuid.uuid4().hex[:12]}"
        db_helper.get_or_create_player(session['player_id'], 'Student', 'CRAMMER')

@app.route('/')
def home():
    stats = db_helper.get_player_stats(session['player_id'])
    return render_template('home.html', stats=stats)

@app.route('/battle')
def battle():
    major = request.args.get('major', 'CRAMMER').upper()
    realm = request.args.get('realm', 'OVERWORLD').upper()
    difficulty = request.args.get('difficulty', 'medium').lower()
    valid_majors = VALID_MAJORS
    valid_realms = ['OVERWORLD', 'NETHERCORE']
    valid_difficulties = ['easy', 'medium', 'hard', 'nightmare']

    if major not in valid_majors:
        major = 'CRAMMER'
    if realm not in valid_realms:
        realm = 'OVERWORLD'
    if difficulty not in valid_difficulties:
        difficulty = 'medium'
    player = db_helper.get_or_create_player(session['player_id'], 'Student', major)
    player_name = player.get('name', 'Student') if player else 'Student'

    return render_template('battle.html', major=major, realm=realm, difficulty=difficulty, player_name=player_name)

@app.route('/api/run/record', methods=['POST'])
def record_run():
    data = request.get_json() or {}
    player_id = session.get('player_id')

    if not player_id:
        return jsonify({'error': 'Unauthorized session'}), 401

    realm = str(data.get('realm', 'OVERWORLD')).upper()
    if realm not in ['OVERWORLD', 'NETHERCORE']:
        return jsonify({'error': 'Invalid realm parameter'}), 400

    raw_round = data.get('round_reached')
    if raw_round is None:
        raw_round = data.get('floor_reached', 1)
    round_reached = safe_int(raw_round)
    max_combo = safe_int(data.get('max_combo', 0))
    fast_solves = safe_int(data.get('fast_solves', 0))
    total_solves = safe_int(data.get('total_solves', 0))

    if round_reached is None or not (1 <= round_reached <= 200):
        return jsonify({'error': 'round_reached out of allowed bounds'}), 400
    if max_combo is None or max_combo < 0:
        return jsonify({'error': 'max_combo out of allowed bounds'}), 400
    if fast_solves is None or fast_solves < 0:
        return jsonify({'error': 'fast_solves out of allowed bounds'}), 400
    if total_solves is None or total_solves < 0:
        return jsonify({'error': 'total_solves out of allowed bounds'}), 400

    outcome = str(data.get('outcome', 'DEFEAT')).upper()
    if outcome not in ['DEFEAT', 'FORFEIT', 'VICTORY', 'GRADUATE', 'CONTINUE']:
        outcome = 'DEFEAT'

    pinnacle_cleared = bool(data.get('pinnacle_cleared', False)) or (round_reached >= 30 and outcome in ['GRADUATE', 'CONTINUE', 'VICTORY'])

    think_ms = safe_int(data.get('think_ms'))
    standard_run_think_ms = safe_int(data.get('standard_run_think_ms'))
    major = data.get('major')
    if major:
        major = str(major).upper()
        if major not in VALID_MAJORS:
            major = None
    perks = data.get('perks')
    mutators = data.get('mutators')
    difficulty = str(data.get('difficulty', 'medium')).lower()
    if difficulty not in PHYSIOLOGICAL_THRESHOLDS:
        difficulty = 'medium'

    season = int(time.time() / 1209600)
    is_verified = 1
    run_id = f"run_{uuid.uuid4().hex[:12]}"

    if total_solves > 2000:
        is_verified = 0
        print(f"[AUDIT NOTICE] Excessive solve volume detected for run {run_id}: {total_solves} solves. Flagging is_verified=0.")

    threshold = PHYSIOLOGICAL_THRESHOLDS.get(difficulty, 140)
    check_think_ms = standard_run_think_ms if standard_run_think_ms is not None else think_ms
    if check_think_ms is not None and total_solves > 0:
        if check_think_ms < threshold * total_solves:
            is_verified = 0
            print(f"[AUDIT NOTICE] Unrealistic think time detected for run {run_id}: {check_think_ms}ms across {total_solves} solves (threshold: {threshold}ms/solve). Flagging is_verified=0.")

    db_helper.save_run_record(
        run_id=run_id,
        player_id=player_id,
        realm=realm,
        round_reached=round_reached,
        max_combo=max_combo,
        fast_solves=fast_solves,
        total_solves=total_solves,
        outcome=outcome,
        pinnacle_cleared=pinnacle_cleared,
        think_ms=think_ms,
        standard_run_think_ms=standard_run_think_ms,
        major=major,
        perks=perks,
        season=season,
        mutators=mutators,
        difficulty=difficulty,
        is_verified=is_verified
    )

    return jsonify({'success': True, 'run_id': run_id, 'pinnacle_cleared': pinnacle_cleared, 'is_verified': is_verified})

@app.route('/api/leaderboard/standard', methods=['GET'])
def leaderboard_standard():
    season = safe_int(request.args.get('season'))
    difficulty = str(request.args.get('difficulty', 'medium')).lower()
    if difficulty not in PHYSIOLOGICAL_THRESHOLDS:
        difficulty = 'medium'
    limit = min(max(safe_int(request.args.get('limit'), 50), 1), 100)
    entries = db_helper.get_standard_leaderboard(season=season, difficulty=difficulty, limit=limit)
    return jsonify(entries)

@app.route('/api/leaderboard/endless', methods=['GET'])
def leaderboard_endless():
    season = safe_int(request.args.get('season'))
    difficulty = str(request.args.get('difficulty', 'medium')).lower()
    if difficulty not in PHYSIOLOGICAL_THRESHOLDS:
        difficulty = 'medium'
    limit = min(max(safe_int(request.args.get('limit'), 50), 1), 100)
    entries = db_helper.get_endless_leaderboard(season=season, difficulty=difficulty, limit=limit)
    return jsonify(entries)

@app.route('/profile')
def profile():
    player_id = session.get('player_id')
    stats = db_helper.get_player_stats(player_id)
    return render_template('profile.html', stats=stats)

@app.route('/codex')
def codex():
    return render_template('codex.html')

@app.route('/api/profile/update', methods=['POST'])
def update_profile():
    player_id = session.get('player_id')
    if not player_id:
        return jsonify({'error': 'Unauthorized session'}), 401
    data = request.get_json() or {}
    name = data.get('name')
    major = data.get('major')
    valid_majors = VALID_MAJORS
    if major and str(major).upper() in valid_majors:
        major = str(major).upper()
    else:
        major = None
    if name is not None:
        name = str(name).strip()[:32]
        if not name:
            name = 'Student'
    updated = db_helper.update_player_profile(player_id, name=name, major=major)
    return jsonify({'success': True, 'player': updated})

if __name__ == '__main__':
    is_debug = os.environ.get("FLASK_DEBUG", "0") in ("1", "true", "True")
    app.run(host='0.0.0.0', port=5000, debug=is_debug)
