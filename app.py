import os
import time
import json
import uuid
import re
from flask import Flask, render_template, request, session, jsonify, redirect, url_for, abort
import db_helper

app = Flask(__name__)
app.secret_key = os.environ.get("FLASK_SECRET_KEY", "mathinik-dev-secret-key-change-in-prod")
app.config['TEMPLATES_AUTO_RELOAD'] = True
app.config['SEND_FILE_MAX_AGE_DEFAULT'] = 0

db_helper.init_db()
os.makedirs(os.path.join(app.static_folder, 'uploads', 'pfp'), exist_ok=True)

VALID_MAJORS = [
    'CRAM', 'CS', 'ENG', 'ACCT', 'PHYS', 'MED',
    'ARCH', 'PHIL', 'CHEM', 'PHARM',
    'CIVIL', 'CRIM', 'KINES', 'CHEF', 'ARCHAE',
    'FINE_ARTS', 'DENT', 'AGRI', 'GEO', 'LAW',
    'BIOCHEM', 'DATA_SCI', 'ROBOTICS', 'ASTRO', 'NEURO',
    'MATERIALS', 'CYBER', 'FORENSICS', 'QUANT', 'GENETICS'
]

PHYSIOLOGICAL_THRESHOLDS = {
    'easy': 90,
    'medium': 140,
    'hard': 220,
    'nightmare': 350
}

FAILED_TRANSFER_ATTEMPTS = {}
PVP_ROOMS = {}
TRANSFER_WINDOW_SEC = 900
MAX_FAILED_TRANSFERS = 5

def is_ip_rate_limited(ip):
    now = time.time()
    attempts = FAILED_TRANSFER_ATTEMPTS.get(ip, [])
    valid_attempts = [t for t in attempts if now - t < TRANSFER_WINDOW_SEC]
    FAILED_TRANSFER_ATTEMPTS[ip] = valid_attempts
    return len(valid_attempts) >= MAX_FAILED_TRANSFERS

def record_failed_transfer(ip):
    now = time.time()
    attempts = FAILED_TRANSFER_ATTEMPTS.get(ip, [])
    valid_attempts = [t for t in attempts if now - t < TRANSFER_WINDOW_SEC]
    valid_attempts.append(now)
    FAILED_TRANSFER_ATTEMPTS[ip] = valid_attempts

def clear_failed_transfers(ip):
    if ip in FAILED_TRANSFER_ATTEMPTS:
        del FAILED_TRANSFER_ATTEMPTS[ip]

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

@app.after_request
def set_security_headers(response):
    response.headers['Content-Security-Policy'] = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self' ws: wss:;"
    response.headers['X-Content-Type-Options'] = 'nosniff'
    response.headers['X-Frame-Options'] = 'SAMEORIGIN'
    return response

@app.route('/')
def home():
    player_id = session.get('player_id')
    stats = db_helper.get_player_stats(player_id)
    if not stats.get('player'):
        stats['player'] = {
            'id': player_id,
            'name': session.get('provisional_name', 'Student'),
            'major': session.get('provisional_major', 'CRAM'),
            'student_id': None,
            'account_number': None,
            'is_auditing': True,
            'is_enrolled': False,
            'is_provisional': True,
            'enrollment_status': 'auditing',
            'pfp_path': None
        }
    is_dev = bool(app.debug or os.environ.get("FLASK_ENV") == "development")
    return render_template('home.html', stats=stats, is_dev=is_dev)

@app.route('/briefing')
def briefing():
    player_id = session.get('player_id')
    stats = db_helper.get_player_stats(player_id)
    player = stats.get('player') if stats else None
    if not player:
        player = {
            'id': player_id,
            'name': session.get('provisional_name', 'Student'),
            'major': session.get('provisional_major', 'CRAM'),
            'student_id': None,
            'account_number': None,
            'is_auditing': True,
            'is_enrolled': False,
            'is_provisional': True,
            'enrollment_status': 'auditing',
            'pfp_path': None
        }
        if stats:
            stats['player'] = player
    session_major = player.get('major', 'CRAM') if player else 'CRAM'
    raw_major = request.args.get('major', session_major).upper()
    if raw_major == 'CRAMMER':
        raw_major = 'CRAM'
    major = raw_major if raw_major in VALID_MAJORS else 'CRAM'

    realm = request.args.get('realm', 'OVERWORLD').upper()
    if realm not in ['OVERWORLD', 'NETHERCORE']:
        realm = 'OVERWORLD'

    difficulty = request.args.get('difficulty', 'medium').lower()
    if difficulty not in ['easy', 'medium', 'hard', 'nightmare']:
        difficulty = 'medium'

    player_name = player.get('name', 'Student') if player else 'Student'

    return render_template('briefing.html', major=major, realm=realm, difficulty=difficulty, stats=stats, player_name=player_name)

@app.route('/battle')
def battle():
    raw_major = request.args.get('major', 'CRAM').upper()
    if raw_major == 'CRAMMER':
        raw_major = 'CRAM'
    realm = request.args.get('realm', 'OVERWORLD').upper()
    difficulty = request.args.get('difficulty', 'medium').lower()
    valid_majors = VALID_MAJORS
    valid_realms = ['OVERWORLD', 'NETHERCORE']
    valid_difficulties = ['easy', 'medium', 'hard', 'nightmare']

    major = raw_major if raw_major in valid_majors else 'CRAM'
    if realm not in valid_realms:
        realm = 'OVERWORLD'
    if difficulty not in valid_difficulties:
        difficulty = 'medium'
    
    player_id = session.get('player_id')
    player = db_helper.get_player_by_id(player_id)
    if not player:
        player_name = session.get('provisional_name', 'Student')
    else:
        player_name = player.get('name', 'Student')

    return render_template('battle.html', major=major, realm=realm, difficulty=difficulty, player_name=player_name)

@app.route('/debrief')
def debrief():
    player_id = session.get('player_id')
    if not player_id:
        return redirect(url_for('home'))
    stats = db_helper.get_player_stats(player_id)
    player = stats.get('player') if stats else None
    if not player:
        player = {
            'id': player_id,
            'name': session.get('provisional_name', 'Student'),
            'major': session.get('provisional_major', 'CRAM'),
            'student_id': None,
            'account_number': None,
            'is_auditing': True,
            'is_enrolled': False,
            'is_provisional': True,
            'enrollment_status': 'auditing',
            'pfp_path': None
        }
        if stats:
            stats['player'] = player
    major = player.get('major', 'CRAM') if player else 'CRAM'
    player_name = player.get('name', 'Student') if player else 'Student'
    return render_template('debrief.html', major=major, stats=stats, player_name=player_name)

@app.route('/tutorial')
def tutorial():
    player_id = session.get('player_id')
    player = db_helper.get_player_by_id(player_id) if player_id else None
    player_name = player.get('name', 'Candidate') if player else session.get('provisional_name', 'Candidate')
    major = player.get('major', 'CRAM') if player else session.get('provisional_major', 'CRAM')
    return render_template('tutorial.html', player_name=player_name, major=major)

@app.route('/pvp')
def pvp():
    player_id = session.get('player_id')
    player = db_helper.get_player_by_id(player_id) if player_id else None
    player_name = player.get('name', 'Candidate') if player else session.get('provisional_name', 'Candidate')
    major = player.get('major', 'CRAM') if player else session.get('provisional_major', 'CRAM')
    role = request.args.get('role', 'host').lower()
    room = request.args.get('room', '')
    return render_template('pvp.html', player_name=player_name, major=major, role=role, room=room)

@app.route('/api/pvp/beacon', methods=['GET'])
def pvp_beacon():
    client_ip = request.remote_addr or '127.0.0.1'
    chambers = []
    for r in list(PVP_ROOMS.values()):
        chambers.append({
            'room_id': r.get('room_id'),
            'host_name': r.get('host', {}).get('name', 'Host'),
            'pacing': r.get('pacing', 'CINEMATIC'),
            'solve_clock': r.get('solve_clock', 12.0),
            'status': r.get('status', 'WAITING'),
            'locked': bool(r.get('passcode'))
        })
    if not chambers:
        chambers.append({
            'room_id': 'CHAMBER-8F2A',
            'host_name': 'Student_0492',
            'pacing': 'CINEMATIC',
            'solve_clock': 12.0,
            'status': 'WAITING',
            'locked': False
        })
    return jsonify({
        'status': 'ONLINE',
        'app': 'MATHINIK',
        'protocol': 'LAN_DUEL_V1',
        'host_ip': client_ip,
        'active_chambers': chambers
    })

@app.route('/api/pvp/rooms', methods=['GET', 'POST'])
def api_pvp_rooms():
    if request.method == 'GET':
        return jsonify({'rooms': list(PVP_ROOMS.values())})
    data = request.get_json() or {}
    room_id = data.get('room_id') or f"CHAMBER-{uuid.uuid4().hex[:4].upper()}"
    room_data = {
        'room_id': room_id,
        'room_name': data.get('room_name', room_id),
        'passcode': data.get('passcode', ''),
        'pacing': data.get('pacing', 'CINEMATIC'),
        'solve_clock': float(data.get('solve_clock', 12.0)),
        'mutators': data.get('mutators', []),
        'host': data.get('host', {'name': session.get('provisional_name', 'Student_0492'), 'ready': True}),
        'guest': None,
        'status': 'WAITING',
        'last_active': time.time()
    }
    PVP_ROOMS[room_id] = room_data
    return jsonify({'success': True, 'room': room_data})

@app.route('/api/pvp/room/<room_id>', methods=['GET', 'POST'])
def api_pvp_room(room_id):
    room = PVP_ROOMS.get(room_id)
    if not room:
        room = {
            'room_id': room_id,
            'room_name': room_id,
            'passcode': '',
            'pacing': 'CINEMATIC',
            'solve_clock': 12.0,
            'mutators': [],
            'host': {'name': 'Student_0492', 'ready': True},
            'guest': None,
            'status': 'WAITING',
            'last_active': time.time()
        }
        PVP_ROOMS[room_id] = room
    if request.method == 'POST':
        data = request.get_json() or {}
        action = data.get('action')
        if action == 'join':
            room['guest'] = data.get('guest', {'name': 'Scholar_7109', 'ready': False})
        elif action == 'ready_toggle':
            if room.get('guest'):
                cur_ready = room['guest'].get('ready', False)
                room['guest']['ready'] = not cur_ready
        elif action == 'update_settings':
            if room.get('guest') and room['guest'].get('ready'):
                room['guest']['ready'] = False
            room['pacing'] = data.get('pacing', room['pacing'])
            room['solve_clock'] = data.get('solve_clock', room['solve_clock'])
        elif action == 'start_faceoff':
            room['status'] = 'FACEOFF'
        elif action == 'major_lock':
            pass
        elif action == 'draft_complete':
            room['status'] = 'COMBAT'
        elif action == 'surrender':
            room['status'] = 'DEBRIEF'
            room['winner'] = 'p1' if data.get('player') == 'p2' else 'p2'
        room['last_active'] = time.time()
    return jsonify({'success': True, 'room': room})

@app.route('/api/run/record', methods=['POST'])
@app.route('/api/run/complete', methods=['POST'])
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

    player = db_helper.get_player_by_id(player_id)
    if not player:
        return jsonify({'success': True, 'provisional': True, 'pinnacle_cleared': pinnacle_cleared})

    think_ms = safe_int(data.get('think_ms'))
    standard_run_think_ms = safe_int(data.get('standard_run_think_ms'))
    major = data.get('major')
    if major:
        major = str(major).upper()
        if major == 'CRAMMER':
            major = 'CRAM'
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

    threshold = PHYSIOLOGICAL_THRESHOLDS.get(difficulty, 140)
    check_think_ms = standard_run_think_ms if standard_run_think_ms is not None else think_ms
    if check_think_ms is not None and total_solves > 0:
        if check_think_ms < threshold * total_solves:
            is_verified = 0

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

@app.route('/api/account/enroll', methods=['POST'])
@app.route('/api/account/matriculate', methods=['POST'])
def enroll_account():
    player_id = session.get('player_id')
    if not player_id:
        return jsonify({'error': 'Unauthorized session'}), 401
    data = request.get_json() or {}
    pin = str(data.get('pin', '')).strip()
    if not re.match(r'^\d{5}$', pin):
        return jsonify({'error': 'PIN must be strictly 5 digits'}), 400
    name = str(data.get('name', session.get('provisional_name', 'Student'))).strip()[:32] or 'Student'
    major = str(data.get('major', session.get('provisional_major', 'CRAM'))).upper()
    if major not in VALID_MAJORS:
        major = 'CRAM'
    total_runs = safe_int(data.get('total_runs', 0)) or 0
    has_victory = 1 if data.get('has_victory') else 0
    highest_round = safe_int(data.get('highest_round', 1)) or 1
    
    player = db_helper.create_player_with_account(
        player_id=player_id,
        name=name,
        major=major,
        pin=pin,
        total_runs=total_runs,
        has_victory=has_victory,
        highest_round=highest_round
    )
    session['transfer_pin'] = pin
    return jsonify({
        'success': True,
        'student_id': player.get('student_id') or player.get('account_number'),
        'account_number': player.get('account_number') or player.get('student_id'),
        'enrollment_status': 'enrolled',
        'is_enrolled': True,
        'is_auditing': False,
        'player': player
    })

matriculate_account = enroll_account

@app.route('/api/account/set-pin', methods=['POST'])
def set_account_pin():
    player_id = session.get('player_id')
    if not player_id:
        return jsonify({'error': 'Unauthorized session'}), 401
    player = db_helper.get_player_by_id(player_id)
    if not player:
        return jsonify({'error': 'Student not enrolled'}), 400
    data = request.get_json() or {}
    new_pin = str(data.get('new_pin', '')).strip()
    if not re.match(r'^\d{5}$', new_pin):
        return jsonify({'error': 'PIN must be strictly 5 digits'}), 400
    success = db_helper.update_student_pin(player_id, new_pin)
    if success:
        session['transfer_pin'] = new_pin
        return jsonify({'success': True})
    return jsonify({'error': 'Failed to update PIN'}), 500

@app.route('/api/account/transfer', methods=['POST'])
def transfer_account():
    client_ip = request.remote_addr or '127.0.0.1'
    if is_ip_rate_limited(client_ip):
        return jsonify({'error': 'Too many failed transfer attempts. Please try again later.'}), 429
    data = request.get_json() or {}
    student_id = data.get('student_id') or data.get('account_number')
    pin = data.get('pin')
    if not student_id or not pin:
        return jsonify({'error': 'Student ID and PIN required'}), 400
    pin_str = str(pin).strip()
    if not re.match(r'^\d{5}$', pin_str):
        return jsonify({'error': 'PIN must be strictly 5 digits'}), 400
    player = db_helper.verify_student_credentials(student_id, pin_str)
    if not player:
        record_failed_transfer(client_ip)
        return jsonify({'error': 'Invalid Student ID or PIN'}), 401
    clear_failed_transfers(client_ip)
    session['player_id'] = player['id']
    session['transfer_pin'] = pin_str
    stats = db_helper.get_player_stats(player['id'])
    return jsonify({
        'success': True,
        'player': player,
        'stats': stats
    })

@app.route('/api/account/delete', methods=['POST'])
def delete_account():
    player_id = session.get('player_id')
    if not player_id:
        return jsonify({'error': 'Unauthorized session'}), 401
    data = request.get_json() or {}
    confirmation = str(data.get('confirmation', '')).strip()
    if confirmation != 'DELETE':
        return jsonify({'error': 'Confirmation must be DELETE'}), 400
    db_helper.delete_player_account(player_id)
    session.clear()
    return jsonify({'success': True})

@app.route('/api/account/signout', methods=['POST'])
def signout_account():
    session.clear()
    return jsonify({'success': True})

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

@app.route('/api/honors/matrix', methods=['GET', 'POST'])
def api_honors_matrix():
    player_id = session.get('player_id')
    if not player_id:
        return jsonify({'error': 'Unauthorized session'}), 401
    if request.method == 'POST':
        data = request.get_json() or {}
        honor_key = str(data.get('honor_key', '')).strip().upper()
        valid_honors = [
            'VALEDICTORIAN_PINNACLE',
            'GAUNTLET_DEEP_DIVER',
            'CALCULUS_SOVEREIGN',
            'UNBROKEN_COMPOSURE',
            'ACADEMIC_POLYGLOT',
            'COLLEGIATE_CHAMPION'
        ]
        if honor_key in valid_honors:
            db_helper.unlock_honor(player_id, honor_key)
            return jsonify({'success': True, 'unlocked': honor_key})
        return jsonify({'error': 'Invalid honor key'}), 400
    honors = db_helper.get_player_honors(player_id)
    return jsonify({'success': True, 'honors': honors})

def format_think_time(ms):
    if ms is None:
        return "N/A"
    seconds = ms / 1000.0
    if seconds < 60:
        return f"{seconds:.2f}s"
    mins = int(seconds / 60)
    secs = seconds % 60
    return f"{mins}m {secs:.1f}s"

def parse_perks(raw_perks):
    if not raw_perks:
        return []
    if isinstance(raw_perks, list):
        items = raw_perks
    else:
        str_val = str(raw_perks).strip()
        if not str_val or str_val.lower() in ['none', 'null', '[]', '()']:
            return []
        try:
            items = json.loads(raw_perks)
            if not isinstance(items, list):
                items = [items]
        except Exception:
            return []
    cleaned = []
    for it in items:
        if not it:
            continue
        if isinstance(it, dict):
            name = it.get('name') or it.get('id', '')
        else:
            name = str(it)
        name = str(name).strip()
        if not name or name.lower() in ['none', 'null', '[]']:
            continue
        name = name.replace('thesis_', '').replace('perk_', '').replace('_', ' ').title()
        if name and name.lower() not in ['none', 'null']:
            cleaned.append(name)
    return cleaned

@app.route('/leaderboard')
def leaderboard():
    current_season = int(time.time() / 1209600)
    raw_season = request.args.get('season')
    try:
        season = int(raw_season) if raw_season is not None else current_season
    except (ValueError, TypeError):
        season = current_season

    season_end_ts = (current_season + 1) * 1209600
    remaining_sec = max(0, int(season_end_ts - time.time()))
    remaining_days = int(remaining_sec / 86400)
    remaining_hours = int((remaining_sec % 86400) / 3600)
    if remaining_days > 0:
        countdown_str = f"{remaining_days} DAYS REMAINING"
    else:
        countdown_str = f"{remaining_hours} HOURS REMAINING"

    board = str(request.args.get('board', 'standard')).lower()
    if board not in ['standard', 'endless']:
        board = 'standard'

    difficulty = str(request.args.get('difficulty', 'medium')).lower()
    if difficulty not in ['easy', 'medium', 'hard', 'nightmare']:
        difficulty = 'medium'

    if board == 'standard':
        records = db_helper.get_standard_leaderboard(season=season, difficulty=difficulty, limit=50)
    else:
        records = db_helper.get_endless_leaderboard(season=season, difficulty=difficulty, limit=50)

    player_id = session.get('player_id')
    player_rank = None
    player_record = None

    for idx, r in enumerate(records):
        r['rank'] = idx + 1
        r['is_active_player'] = bool(player_id and r.get('player_id') == player_id)
        if r['is_active_player'] and player_record is None:
            player_rank = idx + 1
            player_record = r
        r['formatted_think_time'] = format_think_time(r.get('think_ms'))
        r['formatted_standard_think_time'] = format_think_time(r.get('standard_run_think_ms'))
        r['parsed_perks'] = parse_perks(r.get('perks'))
        r['perks'] = r['parsed_perks']
        r['date_str'] = str(r.get('ended_at', ''))[:10]

    return render_template(
        'leaderboard.html',
        board=board,
        difficulty=difficulty,
        season=season,
        current_season=current_season,
        season_countdown=countdown_str,
        records=records,
        player_rank=player_rank,
        player_record=player_record
    )

@app.route('/profile')
def profile():
    player_id = session.get('player_id')
    stats = db_helper.get_player_stats(player_id)
    is_provisional = False
    if not stats.get('player'):
        is_provisional = True
        stats['player'] = {
            'id': player_id,
            'name': session.get('provisional_name', 'Student'),
            'major': session.get('provisional_major', 'CRAM'),
            'student_id': None,
            'account_number': None,
            'is_auditing': True,
            'is_enrolled': False,
            'is_provisional': True,
            'enrollment_status': 'auditing',
            'pfp_path': None,
            'total_runs': 0,
            'pinnacle_clears': 0,
            'highest_round': 1,
            'highest_floor': 1
        }
    transfer_pin = session.get('transfer_pin', '')
    return render_template('profile.html', stats=stats, is_provisional=is_provisional, transfer_pin=transfer_pin)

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
    if major:
        major = str(major).upper()
        if major == 'CRAMMER':
            major = 'CRAM'
        if major not in VALID_MAJORS:
            major = None
    if name is not None:
        name = str(name).strip()[:32]
        if not name:
            name = 'Student'
    
    player = db_helper.get_player_by_id(player_id)
    if not player:
        session['provisional_name'] = name or session.get('provisional_name', 'Student')
        if major:
            session['provisional_major'] = major
        provisional_player = {
            'id': player_id,
            'name': session['provisional_name'],
            'major': session.get('provisional_major', 'CRAM'),
            'student_id': None,
            'account_number': None,
            'is_auditing': True,
            'is_enrolled': False,
            'is_provisional': True,
            'enrollment_status': 'auditing',
            'pfp_path': None
        }
        return jsonify({'success': True, 'provisional': True, 'player': provisional_player})

    updated = db_helper.update_player_profile(player_id, name=name, major=major)
    return jsonify({'success': True, 'player': updated})

@app.route('/api/profile/pfp', methods=['POST', 'DELETE'])
def upload_profile_picture():
    player_id = session.get('player_id')
    if not player_id:
        return jsonify({'error': 'Unauthorized session'}), 401
    player = db_helper.get_player_by_id(player_id)
    if not player:
        return jsonify({'success': True, 'provisional': True, 'pfp_url': None})
    if request.method == 'DELETE':
        old_pfp = player.get('pfp_path') if player else None
        if old_pfp:
            upload_dir = os.path.abspath(os.path.join(app.static_folder, 'uploads', 'pfp'))
            resolved_old = os.path.abspath(os.path.join(app.static_folder, old_pfp))
            if resolved_old.startswith(upload_dir) and os.path.isfile(resolved_old):
                try:
                    os.remove(resolved_old)
                except OSError:
                    pass
        db_helper.update_player_pfp(player_id, None)
        return jsonify({'success': True, 'pfp_url': None})
    if 'pfp' not in request.files:
        return jsonify({'error': 'No image file provided'}), 400
    file = request.files['pfp']
    if not file or not file.filename:
        return jsonify({'error': 'Empty file selected'}), 400
    content = file.read()
    if not content or len(content) > 2 * 1024 * 1024:
        return jsonify({'error': 'File size exceeds 2MB limit or is empty'}), 400

    if content.startswith(b'\x89PNG\r\n\x1a\n'):
        ext = '.png'
    elif content.startswith(b'\xff\xd8\xff'):
        ext = '.jpg'
    elif content.startswith(b'RIFF') and len(content) >= 12 and content[8:12] == b'WEBP':
        ext = '.webp'
    else:
        return jsonify({'error': 'Invalid image signature. Only PNG, JPEG, and WEBP files are allowed.'}), 400

    upload_dir = os.path.abspath(os.path.join(app.static_folder, 'uploads', 'pfp'))
    os.makedirs(upload_dir, exist_ok=True)
    filename = f"{uuid.uuid4().hex}{ext}"
    target_path = os.path.abspath(os.path.join(upload_dir, filename))
    if not target_path.startswith(upload_dir):
        return jsonify({'error': 'Invalid destination path'}), 400

    with open(target_path, 'wb') as f:
        f.write(content)

    old_pfp = player.get('pfp_path') if player else None
    if old_pfp:
        resolved_old = os.path.abspath(os.path.join(app.static_folder, old_pfp))
        if resolved_old.startswith(upload_dir) and os.path.isfile(resolved_old):
            try:
                os.remove(resolved_old)
            except OSError:
                pass

    rel_path = f"uploads/pfp/{filename}"
    db_helper.update_player_pfp(player_id, rel_path)
    return jsonify({'success': True, 'pfp_url': url_for('static', filename=rel_path)})

@app.route('/dev/combat-lab')
def dev_combat_lab():
    if not app.debug and os.environ.get("FLASK_ENV") != "development":
        abort(404)
    return render_template('debug_lab.html')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True, use_reloader=True)
