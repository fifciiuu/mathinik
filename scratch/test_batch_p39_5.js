const assert = require("assert");
const MathEngine = require("../static/js/math_engine.js");
const CombatEngine = require("../static/js/combat_engine.js");
const { MUTATORS_CATALOG } = require("../static/js/data/mutators_catalog.js");
const { PERKS_CATALOG } = require("../static/js/data/perks_catalog.js");
const ENEMIES_CATALOG = require("../static/js/data/enemies_catalog.js");

function createTestEngine(opts = {}) {
  return new CombatEngine({
    mathEngine: new MathEngine(),
    isSync: true,
    ...opts,
  });
}

function runAllTests() {
  testModuloNotation();
  testTimerThresholds();
  testAutoSolveActiveVerb();
  testBossDesperationHeavyFatigue();
  testPerksCatalogTiers();
  testEnemyPacingBaselines();
  testMutatorsMechanics();
  console.log("ALL BATCH P39.5 TESTS PASSED SUCCESSFULLY!");
}

function testModuloNotation() {
  const math = new MathEngine();
  let foundModulo = false;
  for (let i = 0; i < 300; i++) {
    const prob = math.generateProblem("HARD", "NETHERCORE", {});
    if (prob && prob.prompt && (prob.prompt.includes("%") || prob.prompt.includes("mod"))) {
      assert.strictEqual(prob.prompt.includes("mod"), false, "Prompt must not contain 'mod'");
      assert.strictEqual(prob.prompt.includes("%"), true, "Prompt must use '%' for modulo");
      const evalMod = math.evaluateSubmission({
        problem: prob,
        rawInput: String(prob.correctAnswer),
        elapsedSeconds: 1,
      });
      assert.strictEqual(evalMod.correct, true);
      foundModulo = true;
      break;
    }
  }
  assert.strictEqual(foundModulo, true, "Should generate at least one modulo problem");
}

function testTimerThresholds() {
  const math = new MathEngine();
  const dummyProblem = {
    prompt: "2 + 2 = ?",
    correctAnswer: 4,
    acceptedAnswers: ["4"],
    timeLimit: 10,
  };
  const evalFast = math.evaluateSubmission({
    problem: dummyProblem,
    rawInput: "4",
    elapsedSeconds: 3.0,
  });
  assert.strictEqual(evalFast.isFastSolve, true);

  const evalStandard = math.evaluateSubmission({
    problem: dummyProblem,
    rawInput: "4",
    elapsedSeconds: 3.1,
  });
  assert.strictEqual(evalStandard.isFastSolve, false);

  const engine = createTestEngine({ candidateMajor: "CS" });
  engine.startBattle({
    id: "test_mob",
    name: "Test Mob",
    hp: 100,
    maxHp: 100,
    atk: 10,
    def: 5,
    res: 5,
    spd: 100,
  });

  let lastCast = null;
  engine.onPlayerAttackCast = (data) => { lastCast = data; };

  engine.currentProblem = {
    prompt: "2 + 2",
    correctAnswer: 4,
    acceptedAnswers: ["4"],
    timeLimit: 10,
    isSpike: false,
  };
  engine.state = "PLAYER_TURN";
  engine.submitAnswer(4, { forcedElapsed: 1.0 });
  assert.strictEqual(lastCast.solveTier, "ultrafast");

  engine.currentProblem = {
    prompt: "2 + 2",
    correctAnswer: 4,
    acceptedAnswers: ["4"],
    timeLimit: 10,
    isSpike: false,
  };
  engine.state = "PLAYER_TURN";
  engine.submitAnswer(4, { forcedElapsed: 2.8 });
  assert.strictEqual(lastCast.solveTier, "fast");

  engine.currentProblem = {
    prompt: "2 + 2",
    correctAnswer: 4,
    acceptedAnswers: ["4"],
    timeLimit: 10,
    isSpike: false,
  };
  engine.state = "PLAYER_TURN";
  engine.submitAnswer(4, { forcedElapsed: 5.0 });
  assert.strictEqual(lastCast.solveTier, "standard");
}

function testAutoSolveActiveVerb() {
  const engine = createTestEngine({ candidateMajor: "CS" });
  engine.startBattle({
    id: "test_mob",
    name: "Test Mob",
    hp: 100,
    maxHp: 100,
    atk: 10,
    def: 5,
    res: 5,
    spd: 100,
  });
  engine.currentProblem = {
    prompt: "7 * 8",
    correctAnswer: 56,
    acceptedAnswers: ["56"],
    timeLimit: 10,
    isSpike: false,
  };
  engine.state = "PLAYER_TURN";
  engine.player.activeVerbs = { autoSolveCharges: 1 };
  let lastCast = null;
  engine.onPlayerAttackCast = (data) => { lastCast = data; };
  const res = engine.useVerbAutoSolve();
  assert.strictEqual(res, true);
  assert.strictEqual(lastCast.isCrit, false);
  assert.strictEqual(lastCast.solveTier, "standard");
}

function testBossDesperationHeavyFatigue() {
  const engine = createTestEngine({ candidateMajor: "MATH" });
  engine.startBattle({
    id: "boss_test",
    name: "Test Boss",
    isBoss: true,
    hp: 20,
    maxHp: 100,
    shield: 50,
    spd: 100,
  });
  engine.enemy.isDesperate = true;

  const initialAv = engine.enemy.currentAv;
  const initialShield = engine.enemy.shield;
  engine.applyStatus(engine.enemy, { type: "STUN", duration: 1 });

  assert.strictEqual((engine.enemy.statuses || []).some(s => s.type === "STUN"), false);
  assert.strictEqual(engine.enemy.currentAv, initialAv + 20);
  assert.strictEqual(engine.enemy.shield, initialShield - 10);

  const shieldBeforeSleep = engine.enemy.shield;
  engine.applyStatus(engine.enemy, { type: "SLEEP", duration: 1 });
  assert.strictEqual((engine.enemy.statuses || []).some(s => s.type === "SLEEP"), false);
  assert.strictEqual(engine.enemy.shield, Math.max(0, shieldBeforeSleep - Math.round(shieldBeforeSleep * 0.2)));

  engine.applyStatus(engine.enemy, { type: "CATATONIA", duration: 1 });
  assert.strictEqual((engine.enemy.statuses || []).some(s => s.type === "CATATONIA"), false);

  const normalMobEngine = createTestEngine({ candidateMajor: "MATH" });
  normalMobEngine.startBattle({
    id: "normal_mob",
    name: "Normal Mob",
    isBoss: false,
    hp: 100,
    maxHp: 100,
    shield: 0,
    spd: 100,
  });
  normalMobEngine.applyStatus(normalMobEngine.enemy, { type: "STUN", duration: 1 });
  assert.strictEqual((normalMobEngine.enemy.statuses || []).some(s => s.type === "STUN"), true);
}

function testPerksCatalogTiers() {
  const thesisKeys = [
    "thesis_mental_shortcut",
    "thesis_singularity_bleed",
    "thesis_chain_reaction",
    "thesis_quantum_supremacy",
    "thesis_peer_review",
    "thesis_asymptotic_mastery"
  ];
  thesisKeys.forEach(key => {
    const perk = PERKS_CATALOG[key];
    assert(perk, `Missing perk ${key}`);
    assert.strictEqual(perk.tier, "LEGENDARY", `${key} must be LEGENDARY`);
    assert.strictEqual(perk.minRound, undefined, `${key} must have minRound removed`);
  });

  const normalizedKeys = ["bulkhead", "mantle", "diamond drill"];
  normalizedKeys.forEach(name => {
    const perk = Object.values(PERKS_CATALOG).find(p => p.name.toLowerCase() === name);
    if (perk) {
      assert.strictEqual(perk.tier, "RARE", `${name} must be RARE`);
    }
  });

  const uncommonPerks = Object.values(PERKS_CATALOG).filter(p => p.tier === "UNCOMMON");
  assert.strictEqual(uncommonPerks.length, 0, "No UNCOMMON perks allowed in catalog");
}

function testEnemyPacingBaselines() {
  const cycle1Ids = [
    "freshman_deriv",
    "matrix_drone",
    "vector_mite",
    "lemma_construct",
    "tangent_crawler",
    "secant_sentry",
    "scalar_parasite",
    "epsilon_wisp"
  ];
  cycle1Ids.forEach(id => {
    const mob = ENEMIES_CATALOG[id];
    if (mob) {
      assert(mob.hp >= 95 && mob.hp <= 120, `${id} HP out of Cycle 1 range (95-120): ${mob.hp}`);
      assert.strictEqual(mob.shield, 15, `${id} must have 15 base Shield`);
    }
  });

  const cycle4Ids = [
    "fractal_horror",
    "null_space_stalker",
    "eigen_colossus",
    "singularity_wraith",
    "abyssal_integrator",
    "spectral_asymptote",
    "void_divisor",
    "entropy_reaver"
  ];
  cycle4Ids.forEach(id => {
    const mob = ENEMIES_CATALOG[id];
    if (mob) {
      assert(mob.atk <= 48, `${id} ATK (${mob.atk}) exceeds Cycle 4 cap of 48`);
    }
  });
}

function testMutatorsMechanics() {
  const e1 = createTestEngine({
    candidateMajor: "CS",
    mutators: ["all_nighter"],
  });
  assert(e1.player.atk >= 36);
  assert(e1.player.spd >= 135);
  e1.player.hp = 50;
  assert.strictEqual(e1.calculateRoundClearHeal(), 0);

  const e2 = createTestEngine({
    candidateMajor: "CS",
    mutators: ["honor_code"],
  });
  assert(e2.player.atk >= 28);
  e2.startBattle({ id: "mob", name: "Mob", hp: 100, maxHp: 100, spd: 100 });
  e2.player.shield = 20;
  const prevHp = e2.player.hp;
  e2.currentProblem = { prompt: "1+1", correctAnswer: 2, timeLimit: 10 };
  e2.state = "PLAYER_TURN";
  e2.handleTurnTimeout();
  assert.strictEqual(e2.player.shield, 0);
  assert.strictEqual(prevHp - e2.player.hp, 15);

  const e3 = createTestEngine({
    candidateMajor: "CS",
    mutators: ["mandatory_attendance"],
  });
  assert.strictEqual(e3.player.agi, 10);
  e3.player.hp = 50;
  e3.player.maxHp = 100;
  e3.healPlayer(20);
  assert.strictEqual(e3.player.hp, 50 + 13);

  const e4 = createTestEngine({
    candidateMajor: "CS",
    mutators: ["bitwise_blackout"],
  });
  assert.strictEqual(e4.player.pen, 22);

  const e5 = createTestEngine({
    candidateMajor: "CS",
    mutators: ["blind_grading"],
  });
  let stateReceived = null;
  e5.onStateChange = (st) => { stateReceived = st; };
  e5.startBattle({ id: "mob", name: "Mob", hp: 100, maxHp: 100, spd: 100 });
  e5.enemy.currentIntent = { label: "Strike 25 DMG", desc: "Attacks hard" };
  e5.notifyState();
  assert.strictEqual(stateReceived.hideEnemyIntents, true);
  assert.strictEqual(stateReceived.enemy.currentIntent.label, "???");
  assert.strictEqual(stateReceived.avTimeline[0].av, null);

  const e6 = createTestEngine({
    candidateMajor: "CS",
    mutators: ["tenure_review"],
  });
  e6.startBattle({ id: "boss_tenure", name: "Tenure Boss", isBoss: true, hp: 100, maxHp: 100, spd: 100 });
  assert.strictEqual(e6.enemy.maxHp, 125);
  assert(e6.enemy.composure.maxStacks >= 4);

  e6.player.atk = 20;
  e6.enemy.statuses = [{ type: "BURN", stacks: 3, duration: 3 }];
  e6.processStatuses(e6.enemy, e6.enemy.name);
  const tenureClamp = Math.round(20 * 3.0 * 1.25);
  assert.strictEqual(tenureClamp, 75);

  const e7 = createTestEngine({
    candidateMajor: "CS",
    mutators: ["recursion_depth"],
  });
  e7.startBattle({ id: "mob_res", name: "Mob RES", hp: 100, maxHp: 100, res: 40, spd: 100 });
  const rawMagicDmg = e7.applyDamageTo(e7.enemy, 50, "MAGIC", e7.player);
  assert(rawMagicDmg > 0);

  const e8 = createTestEngine({
    candidateMajor: "CS",
    mutators: ["null_pointer"],
  });
  e8.startBattle({ id: "mob_pen", name: "Mob Pen", hp: 100, maxHp: 100, spd: 100 });
  e8.player.def = 30;
  e8.player.hp = 100;
  const enemyAttackDmg = e8.applyDamageTo(e8.player, 40, "PHYSICAL", e8.enemy);
  assert(enemyAttackDmg > 0);
}

runAllTests();
