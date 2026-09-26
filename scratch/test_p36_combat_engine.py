import json
import os
import subprocess
import sys

def test_sleep_inversion():
    node_script = """
    const CombatEngine = require('./static/js/combat_engine.js');
    const MathEngine = require('./static/js/math_engine.js');
    const logs = [];
    const engine = new CombatEngine({
        mathEngine: new MathEngine(),
        isSync: true,
        major: 'CRAM',
        onCombatLog: (m) => logs.push(m)
    });
    engine.startBattle({
        id: 'test_enemy',
        name: 'Test Enemy',
        hp: 150,
        maxHp: 150,
        atk: 10,
        spd: 100,
        tier: 'EASY'
    });
    engine.applyStatus(engine.enemy, { type: 'SLEEP', duration: 3 });
    const hasSleepBefore = engine.enemy.statuses.some(s => s.type === 'SLEEP');
    engine.applyDamageTo(engine.enemy, 25, 'PHYSICAL', engine.player);
    const hasSleepAfterDirect = engine.enemy.statuses.some(s => s.type === 'SLEEP');
    engine.applyStatus(engine.enemy, { type: 'POISON', value: 8, duration: 2 });
    engine.processStatuses(engine.enemy, 'Test Enemy');
    const hasSleepAfterPoison = engine.enemy.statuses.some(s => s.type === 'SLEEP');
    const wokeLogPresent = logs.some(l => l.includes('woke up from POISON irritation!'));
    console.log(JSON.stringify({
        hasSleepBefore,
        hasSleepAfterDirect,
        hasSleepAfterPoison,
        wokeLogPresent
    }));
    """
    proc = subprocess.run(["node", "-e", node_script], capture_output=True, text=True, encoding="utf-8", check=True)
    res = json.loads(proc.stdout)
    assert res["hasSleepBefore"] is True, "Target must initially have SLEEP status"
    assert res["hasSleepAfterDirect"] is True, "Direct hit must NOT wake sleeping target"
    assert res["hasSleepAfterPoison"] is False, "DoT tick must cleanse SLEEP status"
    assert res["wokeLogPresent"] is True, "Must log wake up from irritation"

def test_enemy_dud_riders():
    node_script = """
    const CombatEngine = require('./static/js/combat_engine.js');
    const MathEngine = require('./static/js/math_engine.js');
    const logs = [];
    const engine = new CombatEngine({
        mathEngine: new MathEngine(),
        isSync: true,
        major: 'CS',
        onCombatLog: (m) => logs.push(m)
    });
    engine.startBattle({
        id: 'test_enemy',
        name: 'Test Enemy',
        hp: 100,
        maxHp: 100,
        atk: 20,
        spd: 100,
        tier: 'EASY'
    });
    const dudAttack = {
        type: 'ATTACK_POISON',
        label: 'Venom Spike',
        value: 12,
        debuffVal: 10,
        duration: 3
    };
    engine.resolveEnemyIntent(dudAttack, {
        isBlunder: true,
        isBackfire: false,
        damageMod: 0.35,
        isCrit: false,
        text: 'dud calc'
    });
    const playerHasPoison = engine.player.statuses.some(s => s.type === 'POISON');
    const fumbleLogPresent = logs.some(l => l.includes('fumbled the status affliction!'));
    const pureDebuffLogs = [];
    const engine2 = new CombatEngine({
        mathEngine: new MathEngine(),
        isSync: true,
        major: 'CS',
        onCombatLog: (m) => pureDebuffLogs.push(m)
    });
    engine2.startBattle({
        id: 'test_enemy',
        name: 'Test Enemy',
        hp: 100,
        maxHp: 100,
        atk: 20,
        spd: 100,
        tier: 'EASY'
    });
    engine2.resolveEnemyIntent({
        type: 'DEBUFF_WEAK',
        label: 'Enfeeble',
        value: 0.25,
        duration: 2
    }, {
        isBlunder: true,
        isBackfire: false,
        damageMod: 0.35,
        isCrit: false,
        text: 'dud calc'
    });
    const playerHasWeak = engine2.player.statuses.some(s => s.type === 'WEAK');
    console.log(JSON.stringify({
        playerHasPoison,
        fumbleLogPresent,
        playerHasWeak,
        playerTookDamage: engine.player.hp < 100
    }));
    """
    proc = subprocess.run(["node", "-e", node_script], capture_output=True, text=True, encoding="utf-8", check=True)
    res = json.loads(proc.stdout)
    assert res["playerHasPoison"] is False, "Dud attack must not inflict status rider"
    assert res["fumbleLogPresent"] is True, "Dud fumble must be logged"
    assert res["playerHasWeak"] is False, "Dud debuff intent must not inflict status"
    assert res["playerTookDamage"] is True, "Dud chip damage must still land"

def test_enemy_backfire_reflection():
    node_script = """
    const CombatEngine = require('./static/js/combat_engine.js');
    const MathEngine = require('./static/js/math_engine.js');
    const logs = [];
    const engine = new CombatEngine({
        mathEngine: new MathEngine(),
        isSync: true,
        major: 'PHIL',
        onCombatLog: (m) => logs.push(m)
    });
    engine.startBattle({
        id: 'test_enemy',
        name: 'Test Enemy',
        hp: 120,
        maxHp: 120,
        atk: 16,
        spd: 100,
        tier: 'EASY'
    });
    const backfireIntent = {
        type: 'ATTACK_POISON',
        label: 'Toxic Miasma',
        value: 14,
        debuffVal: 10,
        duration: 4
    };
    engine.resolveEnemyIntent(backfireIntent, {
        isBlunder: true,
        isBackfire: true,
        blunderType: 'BACKFIRE',
        damageMod: 0.0,
        isCrit: false,
        text: 'catastrophic blunder'
    });
    const enemyPoison = engine.enemy.statuses.find(s => s.type === 'POISON');
    const reflectedLog = logs.some(l => l.includes('poison spell backfired!'));
    console.log(JSON.stringify({
        playerHp: engine.player.hp,
        playerMaxHp: engine.player.maxHp,
        enemyHp: engine.enemy.hp,
        reflectedPoison: enemyPoison || null,
        reflectedLog
    }));
    """
    proc = subprocess.run(["node", "-e", node_script], capture_output=True, text=True, encoding="utf-8", check=True)
    res = json.loads(proc.stdout)
    assert res["playerHp"] == res["playerMaxHp"], "Player must take 0 damage on backfire"
    assert res["enemyHp"] < 120, "Enemy must take self recoil damage on backfire"
    assert res["reflectedPoison"] is not None, "Enemy must receive reflected status on backfire"
    assert res["reflectedPoison"]["duration"] == 2, f"Expected half duration 2, got {res['reflectedPoison']['duration']}"
    assert res["reflectedPoison"]["value"] == 5, f"Expected half potency 5, got {res['reflectedPoison']['value']}"
    assert res["reflectedLog"] is True, "Backfire reflection must be logged"

def test_physical_majors_modal_true():
    node_script = """
    const CombatEngine = require('./static/js/combat_engine.js');
    const MathEngine = require('./static/js/math_engine.js');
    const { MAJORS_CATALOG } = require('./static/js/data/majors_catalog.js');
    const math = new MathEngine();
    const dentHasTrue = MAJORS_CATALOG.DENT.damageTypes.includes('TRUE');
    const archHasTrue = MAJORS_CATALOG.ARCH.damageTypes.includes('TRUE');
    const lawHasTrue = MAJORS_CATALOG.LAW.damageTypes.includes('TRUE');
    let dentTypes = [];
    const dentEng = new CombatEngine({
        mathEngine: math,
        isSync: true,
        major: 'DENT',
        onDamageText: (val, crit, side, type) => { if (side === 'enemy') dentTypes.push(type); }
    });
    dentEng.startBattle({ id: 'e', name: 'E', hp: 200, maxHp: 200, atk: 10, spd: 10, tier: 'EASY' });
    dentEng.handleCorrectAnswer({ isFastSolve: false });
    dentEng.handleCorrectAnswer({ isFastSolve: true });
    let archTypes = [];
    const archEng = new CombatEngine({
        mathEngine: math,
        isSync: true,
        major: 'ARCH',
        onDamageText: (val, crit, side, type) => { if (side === 'enemy') archTypes.push(type); }
    });
    archEng.startBattle({ id: 'e', name: 'E', hp: 500, maxHp: 500, atk: 10, spd: 10, tier: 'EASY' });
    archEng.handleCorrectAnswer({ isFastSolve: false });
    archEng.handleCorrectAnswer({ isFastSolve: false });
    archEng.handleCorrectAnswer({ isFastSolve: false });
    let lawTypes = [];
    const lawEng = new CombatEngine({
        mathEngine: math,
        isSync: true,
        major: 'LAW',
        onDamageText: (val, crit, side, type) => { if (side === 'enemy') lawTypes.push(type); }
    });
    lawEng.startBattle({ id: 'e', name: 'E', hp: 200, maxHp: 200, atk: 10, spd: 10, tier: 'EASY' });
    lawEng.handleCorrectAnswer({ isFastSolve: false });
    lawEng.handleCorrectAnswer({ isFastSolve: true });
    console.log(JSON.stringify({
        dentHasTrue,
        archHasTrue,
        lawHasTrue,
        dentNormal: dentTypes[0],
        dentFast: dentTypes[1],
        archNormal: archTypes[0],
        archCollapse: archTypes[2],
        lawNormal: lawTypes[0],
        lawFast: lawTypes[1]
    }));
    """
    proc = subprocess.run(["node", "-e", node_script], capture_output=True, text=True, encoding="utf-8", check=True)
    res = json.loads(proc.stdout)
    assert res["dentHasTrue"] is True, "DENT catalog must declare TRUE damageType"
    assert res["archHasTrue"] is True, "ARCH catalog must declare TRUE damageType"
    assert res["lawHasTrue"] is True, "LAW catalog must declare TRUE damageType"
    assert res["dentNormal"] == "PHYSICAL", "DENT normal solve must deal PHYSICAL damage"
    assert res["dentFast"] == "TRUE", "DENT fast solve must convert to TRUE damage"
    assert res["archNormal"] == "PHYSICAL", "ARCH normal solve must deal PHYSICAL damage"
    assert res["archCollapse"] == "TRUE", "ARCH 3rd solve collapse must convert to TRUE damage"
    assert res["lawNormal"] == "PHYSICAL", "LAW normal solve must deal PHYSICAL damage"
    assert res["lawFast"] == "TRUE", "LAW fast solve must convert to TRUE damage"

def test_atomic_damage_and_telemetry():
    node_script = """
    const CombatEngine = require('./static/js/combat_engine.js');
    const MathEngine = require('./static/js/math_engine.js');
    const logs = [];
    const recordedTypes = [];
    const engine = new CombatEngine({
        mathEngine: new MathEngine(),
        isSync: true,
        major: 'CS',
        onCombatLog: (m) => logs.push(m),
        onDamageText: (val, crit, side, type) => recordedTypes.push(type)
    });
    engine.startBattle({ id: 'e', name: 'E', hp: 300, maxHp: 300, atk: 10, spd: 10, tier: 'EASY' });
    engine.applyStatus(engine.enemy, { type: 'ARMOR_BREAK', value: 12, duration: 2 });
    engine.applyStatus(engine.enemy, { type: 'DISGRACED', value: 0.25, duration: 2 });
    engine.applyStatus(engine.enemy, { type: 'VULNERABLE', value: 0.3, duration: 2 });
    engine.applyDamageTo(engine.enemy, 40, 'PHYSICAL', engine.player);
    const hasArmorBreakLog = logs.some(l => l.includes('[Armor Break: -12 DEF]'));
    const hasDisgracedLog = logs.some(l => l.includes('[Disgraced: -25% Mitigation]'));
    const hasVulnerableLog = logs.some(l => l.includes('[Vulnerable: +30% DMG'));
    const validAtomicTypes = ['PHYSICAL', 'MAGIC', 'TRUE'];
    const allTypesValid = recordedTypes.every(t => validAtomicTypes.includes(t));
    console.log(JSON.stringify({
        hasArmorBreakLog,
        hasDisgracedLog,
        hasVulnerableLog,
        allTypesValid,
        typesCount: recordedTypes.length
    }));
    """
    proc = subprocess.run(["node", "-e", node_script], capture_output=True, text=True, encoding="utf-8", check=True)
    res = json.loads(proc.stdout)
    assert res["hasArmorBreakLog"] is True, "Armor Break telemetry breakdown must be logged"
    assert res["hasDisgracedLog"] is True, "Disgraced telemetry breakdown must be logged"
    assert res["hasVulnerableLog"] is True, "Vulnerable telemetry breakdown must be logged"
    assert res["allTypesValid"] is True, "Every recorded damage type must be strictly atomic"

def run_all_tests():
    test_sleep_inversion()
    test_enemy_dud_riders()
    test_enemy_backfire_reflection()
    test_physical_majors_modal_true()
    test_atomic_damage_and_telemetry()
    print("ALL BATCH P36 COMBAT ENGINE TESTS PASSED SUCCESSFULLY!")

if __name__ == "__main__":
    run_all_tests()
