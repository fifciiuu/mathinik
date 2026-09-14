import uuid
from flask import Flask, render_template, request, session, jsonify, redirect, url_for
import db_helper

app = Flask(__name__)
app.secret_key = 'mathinik_secret_dev_key_roguelike'

db_helper.init_db()

VALID_MAJORS = [
    'CRAMMER', 'CS', 'ENG', 'ACCT', 'PHYS', 'MED',
    'ARCH', 'PHIL', 'CIVIL', 'CRIM', 'KINES', 'CHEF',
    'ARCHAE', 'FINE_ARTS', 'DENT', 'AGRI', 'GEO', 'CHEM',
    'BIOCHEM', 'DATA_SCI', 'ROBOTICS', 'ASTRO', 'NEURO',
    'MATERIALS', 'CYBER', 'FORENSICS', 'QUANT'
]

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
    valid_majors = VALID_MAJORS
    valid_realms = ['OVERWORLD', 'NETHERCORE']

    if major not in valid_majors:
        major = 'CRAMMER'
    if realm not in valid_realms:
        realm = 'OVERWORLD'
    player = db_helper.get_or_create_player(session['player_id'], 'Student', major)
    player_name = player.get('name', 'Student') if player else 'Student'

    return render_template('battle.html', major=major, realm=realm, player_name=player_name)

@app.route('/api/run/record', methods=['POST'])
def record_run():
    data = request.get_json() or {}
    player_id = session.get('player_id')

    if not player_id:
        return jsonify({'error': 'Unauthorized session'}), 401

    realm = str(data.get('realm', 'OVERWORLD')).upper()
    if realm not in ['OVERWORLD', 'NETHERCORE']:
        return jsonify({'error': 'Invalid realm parameter'}), 400

    try:
        raw_round = data.get('round_reached')
        if raw_round is None:
            raw_round = data.get('floor_reached', 1)
        round_reached = int(raw_round if raw_round is not None else 1)
        max_combo = int(data.get('max_combo', 0))
        fast_solves = int(data.get('fast_solves', 0))
        total_solves = int(data.get('total_solves', 0))
    except (ValueError, TypeError):
        return jsonify({'error': 'Invalid numerical payload'}), 400

    if not (1 <= round_reached <= 200):
        return jsonify({'error': 'round_reached out of allowed bounds'}), 400
    if not (0 <= max_combo <= 500):
        return jsonify({'error': 'max_combo out of allowed bounds'}), 400
    if not (0 <= fast_solves <= 500):
        return jsonify({'error': 'fast_solves out of allowed bounds'}), 400
    if not (0 <= total_solves <= 500):
        return jsonify({'error': 'total_solves out of allowed bounds'}), 400

    outcome = str(data.get('outcome', 'DEFEAT')).upper()
    if outcome not in ['DEFEAT', 'FORFEIT', 'VICTORY', 'GRADUATE', 'CONTINUE']:
        outcome = 'DEFEAT'

    pinnacle_cleared = bool(data.get('pinnacle_cleared', False)) or (round_reached >= 30 and outcome in ['GRADUATE', 'CONTINUE', 'VICTORY'])

    run_id = f"run_{uuid.uuid4().hex[:12]}"
    db_helper.save_run_record(
        run_id=run_id,
        player_id=player_id,
        realm=realm,
        round_reached=round_reached,
        max_combo=max_combo,
        fast_solves=fast_solves,
        total_solves=total_solves,
        outcome=outcome,
        pinnacle_cleared=pinnacle_cleared
    )

    return jsonify({'success': True, 'run_id': run_id, 'pinnacle_cleared': pinnacle_cleared})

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
    app.run(host='0.0.0.0', port=5000, debug=True)
