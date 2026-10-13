CREATE TABLE IF NOT EXISTS players (
    id TEXT PRIMARY KEY,
    student_id TEXT UNIQUE,
    account_number TEXT UNIQUE,
    transfer_pin_hash TEXT NOT NULL,
    name TEXT NOT NULL,
    major TEXT NOT NULL DEFAULT 'CRAM',
    highest_round INTEGER DEFAULT 1,
    total_runs INTEGER DEFAULT 0,
    has_victory INTEGER DEFAULT 0,
    pinnacle_clears INTEGER DEFAULT 0,
    pfp_path TEXT DEFAULT NULL,
    last_active TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS run_history (
    id TEXT PRIMARY KEY,
    player_id TEXT NOT NULL,
    realm TEXT NOT NULL,
    round_reached INTEGER NOT NULL,
    max_combo INTEGER NOT NULL,
    fast_solves INTEGER NOT NULL,
    total_solves INTEGER NOT NULL,
    outcome TEXT DEFAULT 'DEFEAT',
    think_ms INTEGER,
    standard_run_think_ms INTEGER,
    major TEXT,
    perks TEXT,
    season INTEGER,
    mutators TEXT,
    difficulty TEXT NOT NULL DEFAULT 'medium',
    is_verified INTEGER NOT NULL DEFAULT 1,
    ended_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(player_id) REFERENCES players(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS honors_matrix (
    player_id TEXT NOT NULL,
    honor_key TEXT NOT NULL,
    unlocked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(player_id, honor_key)
);
