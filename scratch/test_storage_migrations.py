import subprocess
import sys

node_code = """
const StorageManager = require('./static/js/core/storage_manager.js');

class MockStorage {
  constructor() {
    this.store = {};
  }
  getItem(k) {
    return this.store[k] !== undefined ? this.store[k] : null;
  }
  setItem(k, v) {
    this.store[k] = String(v);
  }
  removeItem(k) {
    delete this.store[k];
  }
  clear() {
    this.store = {};
  }
  get length() {
    return Object.keys(this.store).length;
  }
  key(i) {
    return Object.keys(this.store)[i] || null;
  }
}

const mockLocal = new MockStorage();
const mockSession = new MockStorage();
global.localStorage = mockLocal;
global.sessionStorage = mockSession;

mockLocal.setItem('mathinik_pacing', 'fast');
mockLocal.setItem('mathinik_last_run', JSON.stringify({ major: 'CS', roundsCleared: 10 }));
mockLocal.setItem('mathinik_broken_json', '{bad json');

const pacing = StorageManager.getItem('mathinik_pacing');
if (pacing !== 'fast') {
  console.error('StorageManager legacy migration for pacing failed: ' + pacing);
  process.exit(1);
}

const lastRun = StorageManager.getItem('mathinik_last_run');
if (!lastRun || !lastRun.includes('CS')) {
  console.error('StorageManager last_run parsing failed: ' + lastRun);
  process.exit(1);
}

StorageManager.setItem('mathinik_pacing', 'normal');
if (StorageManager.getItem('mathinik_pacing') !== 'normal') {
  console.error('StorageManager setItem failed');
  process.exit(1);
}

StorageManager.setSession('mathinik_active_battle', { round: 4 });
if (JSON.parse(StorageManager.getSession('mathinik_active_battle')).round !== 4) {
  console.error('StorageManager session storage failed');
  process.exit(1);
}

if (StorageManager.getItem('mathinik_active_battle') !== null) {
  console.error('StorageManager session leaked into local storage');
  process.exit(1);
}

StorageManager.setCompletedRun({ isVictory: true, roundsCleared: 30 });
const completed = StorageManager.getCompletedRun();
if (!completed || !completed.isVictory || completed.roundsCleared !== 30) {
  console.error('StorageManager completed_run contract failed');
  process.exit(1);
}

const store = StorageManager.getStore();
if (!store || store.version !== 1 || !store.settings || !store.run) {
  console.error('StorageManager schema structure failed');
  process.exit(1);
}

console.log('STORAGE MIGRATIONS VERIFIED: Versioned Store, Schema Repair, & Session Separation.');
"""

res = subprocess.run(["node", "-e", node_code], capture_output=True, text=True)
if res.returncode != 0:
    print("FAILED:", res.stderr or res.stdout)
    sys.exit(1)
print(res.stdout.strip())
