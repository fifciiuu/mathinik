import json
import subprocess
import sys

node_code = """
const fs = require('fs');
const majorsCode = fs.readFileSync('static/js/data/majors_catalog.js', 'utf8');
const enemies = require('./static/js/data/enemies_catalog.js');
const vm = require('vm');

const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(majorsCode, sandbox);
const majors = sandbox.MAJORS_CATALOG || sandbox.window.MAJORS_CATALOG;

if (Object.keys(majors).length !== 30) {
  console.error('Expected 30 majors, found ' + Object.keys(majors).length);
  process.exit(1);
}

const pure = new Set(['CIVIL', 'ENG', 'CRIM', 'KINES', 'CHEF', 'AGRI', 'GEO', 'CS', 'PHYS', 'CHEM', 'PHARM', 'ACCT', 'ASTRO', 'MED', 'PHIL', 'ARCHAE', 'FINE_ARTS', 'NEURO']);
const dual = new Set(['MATERIALS', 'DATA_SCI', 'BIOCHEM', 'ROBOTICS', 'FORENSICS', 'GENETICS']);
const trueDmg = new Set(['CRAM', 'QUANT', 'ARCH', 'DENT', 'LAW', 'CYBER']);

for (const [key, m] of Object.entries(majors)) {
  const hp = m.stats?.hp || m.hp || 0;
  const atk = m.stats?.atk || m.atk || 0;
  const spd = m.stats?.spd || m.spd || 0;
  const def = m.stats?.def || m.def || 0;
  const res = m.stats?.res || m.res || 0;
  const pen = m.stats?.pen || m.pen || 0;
  const total = hp + atk + spd + def + res + pen;
  if (total !== 260) {
    console.error('Major ' + key + ' budget invalid: ' + total);
    process.exit(1);
  }
  const expPen = pure.has(key) ? 10 : (dual.has(key) ? 5 : (trueDmg.has(key) ? 0 : -1));
  if (pen !== expPen) {
    console.error('Major ' + key + ' PEN mismatch: got ' + pen + ', expected ' + expPen);
    process.exit(1);
  }
}

if (Object.keys(enemies).length !== 60) {
  console.error('Expected 60 enemies, found ' + Object.keys(enemies).length);
  process.exit(1);
}

for (const [k, e] of Object.entries(enemies)) {
  if (!e.id || !e.name || !e.realm || !e.tier || typeof e.hp !== 'number' || typeof e.atk !== 'number' || typeof e.spd !== 'number' || !e.combatClass || !Array.isArray(e.intents)) {
    console.error('Enemy schema violation: ' + k);
    process.exit(1);
  }
}

const newton = enemies.boss_newton;
const lovelace = enemies.boss_lovelace;
const einstein = enemies.boss_einstein;
const turing = enemies.boss_turing;

for (const [k, e] of Object.entries(enemies)) {
  if (!e.isBoss && !e.isMiniBoss) {
    if (e.tier === 'MEDIUM') {
      if (newton.hp <= e.hp || newton.atk <= e.atk || newton.spd <= e.spd) {
        console.error('Newton failed to strictly exceed medium mob: ' + k);
        process.exit(1);
      }
    }
    if (e.tier === 'HARD') {
      if (lovelace.hp <= e.hp || lovelace.atk <= e.atk || lovelace.spd <= e.spd) {
        console.error('Lovelace failed to strictly exceed hard mob: ' + k);
        process.exit(1);
      }
    }
    if (e.tier === 'NIGHTMARE') {
      if (einstein.hp <= e.hp || einstein.atk <= e.atk || einstein.spd <= e.spd) {
        console.error('Einstein failed to strictly exceed nightmare mob: ' + k);
        process.exit(1);
      }
      if (turing.hp <= e.hp || turing.atk <= e.atk || turing.spd <= e.spd) {
        console.error('Turing failed to strictly exceed nightmare mob: ' + k);
        process.exit(1);
      }
    }
  }
}

console.log('SCHEMA INTEGRITY VERIFIED: 30 Majors, 60 Enemies, 260-Budget, PEN Baselines & Apex Boss Invariants.');
"""

res = subprocess.run(["node", "-e", node_code], capture_output=True, text=True)
if res.returncode != 0:
    print("FAILED:", res.stderr or res.stdout)
    sys.exit(1)
print(res.stdout.strip())
