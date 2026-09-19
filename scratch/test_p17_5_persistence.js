const assert = require("assert");
const {
  CombatEngine,
  DAMAGE_TYPES,
  EffectRegistry,
} = require("../static/js/combat_engine.js");

console.log(
  "=== BATCH P17.5 TEST SUITE: PERSISTENCE, FAILURE MATRIX & EFFECT REGISTRY ===",
);

console.log("\n[Test 1] Verifying EffectRegistry hooks & registration...");
const dummyMath = {
  generateProblem: () => ({
    prompt: "6 * 7",
    correctAnswer: "42",
    timeLimit: 30,
  }),
  checkAnswer: (prob, ans) => String(ans).trim() === "42",
  evaluateSubmission: ({
    problem,
    rawInput,
    remainingSeconds,
    totalSeconds,
  }) => {
    const isCorrect = String(rawInput).trim() === "42";
    const rem = remainingSeconds !== undefined ? remainingSeconds : 28;
    const tot = totalSeconds || 30;
    return {
      correct: isCorrect,
      rawInput: rawInput,
      isFastSolve: rem > tot * 0.75,
      isDud: false,
    };
  },
};

const engine = new CombatEngine({
  isSync: true,
  mathEngine: dummyMath,
  major: "CRAMMER",
});

assert(
  engine.effectRegistry instanceof EffectRegistry,
  "EffectRegistry instantiated on engine",
);

let hookFired = {
  turnStart: false,
  beforeDamage: false,
  damageDealt: false,
  correctSolve: false,
};

engine.effectRegistry.register("ON_TURN_START", (eng, ctx) => {
  hookFired.turnStart = true;
});
engine.effectRegistry.register("ON_BEFORE_DAMAGE", (eng, ctx) => {
  hookFired.beforeDamage = true;
});
engine.effectRegistry.register("ON_DAMAGE_DEALT", (eng, ctx) => {
  hookFired.damageDealt = true;
});
engine.effectRegistry.register("ON_CORRECT_SOLVE", (eng, ctx) => {
  hookFired.correctSolve = true;
});

engine.startBattle("slacker_jock");
assert.strictEqual(
  hookFired.turnStart,
  true,
  "ON_TURN_START hook fired on player turn start",
);

engine.submitAnswer("42");
assert.strictEqual(
  hookFired.correctSolve,
  true,
  "ON_CORRECT_SOLVE hook fired on answer submit",
);
assert.strictEqual(
  hookFired.beforeDamage,
  true,
  "ON_BEFORE_DAMAGE hook fired on damage calculation",
);
assert.strictEqual(
  hookFired.damageDealt,
  true,
  "ON_DAMAGE_DEALT hook fired after damage dealt",
);
console.log("EffectRegistry hooks verified.");

console.log("\n[Test 2] Verifying Failure Matrix: Soft Fizzle...");
const engineFizzle = new CombatEngine({
  isSync: true,
  mathEngine: dummyMath,
  major: "KINES",
});
engineFizzle.startBattle("slacker_jock");
engineFizzle.enemy.currentAv = 9999;
engineFizzle.player.hp = 100;
engineFizzle.player.combo = 6;
engineFizzle.player.agi = 15;
engineFizzle.player.kineticMomentumStacks = 4;

let blunderReport = null;
engineFizzle.onPlayerBlunder = (b) => {
  blunderReport = b;
};

engineFizzle.state = "PLAYER_TURN";
engineFizzle.submitAnswer("999");

assert.strictEqual(engineFizzle.player.hp, 100, "0 self-damage on soft fizzle");
assert.strictEqual(
  engineFizzle.player.combo,
  3,
  "Combo halved from 6 to 3 on soft fizzle",
);
assert.strictEqual(
  engineFizzle.player.kineticMomentumStacks,
  2,
  "Kinetic momentum halved from 4 to 2 on soft fizzle",
);
assert.strictEqual(
  engineFizzle.player.agi,
  14,
  "Agility decayed by 1 on soft fizzle",
);
assert.strictEqual(
  blunderReport.selfDamage,
  0,
  "Blunder report indicates 0 self damage",
);
console.log("Soft Fizzle behavior verified.");

console.log(
  "\n[Test 3] Verifying Failure Matrix: Catastrophic Failure (Danger Zone)...",
);
const engineDanger = new CombatEngine({
  isSync: true,
  mathEngine: dummyMath,
  major: "KINES",
});
engineDanger.startBattle("slacker_jock");
engineDanger.enemy.currentAv = 9999;
engineDanger.player.hp = 100;
engineDanger.player.combo = 6;
engineDanger.player.agi = 20;
engineDanger.player.kineticMomentumStacks = 4;

let dangerBlunder = null;
engineDanger.onPlayerBlunder = (b) => {
  dangerBlunder = b;
};

engineDanger.state = "PLAYER_TURN";
engineDanger.remainingTurnSeconds = 2;
engineDanger.submitAnswer("999");

assert.strictEqual(
  engineDanger.player.hp,
  90,
  "10 self-damage on danger zone blunder",
);
assert.strictEqual(
  engineDanger.player.combo,
  0,
  "Combo reset to 0 on catastrophic blunder",
);
assert.strictEqual(
  engineDanger.player.agi,
  18,
  "Agility decayed by 2 on catastrophic blunder",
);
assert.strictEqual(
  engineDanger.player.kineticMomentumStacks,
  0,
  "Kinetic momentum reset to 0 on catastrophic blunder",
);
assert.strictEqual(
  dangerBlunder.selfDamage,
  10,
  "Blunder report indicates 10 self damage",
);
console.log("Catastrophic Failure (Danger Zone) verified.");

console.log(
  "\n[Test 4] Verifying Failure Matrix: Hard Fizzle (Spike Problem with time remaining)...",
);
const dummyMathSpike = {
  generateProblem: () => ({
    prompt: "13 * 17",
    correctAnswer: "221",
    timeLimit: 30,
    isSpike: true,
  }),
  checkAnswer: (prob, ans) => false,
  evaluateSubmission: ({ problem, rawInput }) => ({
    correct: false,
    rawInput: rawInput,
    isFastSolve: false,
  }),
};
const engineSpike = new CombatEngine({
  isSync: true,
  mathEngine: dummyMathSpike,
  major: "KINES",
});
engineSpike.startBattle("slacker_jock");
engineSpike.enemy.currentAv = 9999;
engineSpike.player.hp = 100;
engineSpike.player.combo = 8;
engineSpike.player.agi = 25;
engineSpike.player.kineticMomentumStacks = 5;

engineSpike.state = "PLAYER_TURN";
engineSpike.remainingTurnSeconds = 20;
engineSpike.submitAnswer("999");

assert.strictEqual(engineSpike.player.hp, 100, "0 self-damage on hard fizzle");
assert.strictEqual(
  engineSpike.player.combo,
  4,
  "Combo halved from 8 to 4 on hard fizzle",
);
assert.strictEqual(
  engineSpike.player.agi,
  23,
  "Agility decayed by 2 on hard fizzle",
);
assert.strictEqual(
  engineSpike.player.kineticMomentumStacks,
  2,
  "Kinetic momentum halved from 5 to 2 on hard fizzle",
);
console.log("Hard Fizzle (Spike Problem) verified.");

console.log(
  "\n[Test 5] Verifying Failure Matrix: Catastrophic Failure (Timeout)...",
);
const engineTimeout = new CombatEngine({
  isSync: true,
  mathEngine: dummyMath,
  major: "KINES",
});
engineTimeout.startBattle("slacker_jock");
engineTimeout.enemy.currentAv = 9999;
engineTimeout.player.hp = 100;
engineTimeout.player.combo = 10;
engineTimeout.player.agi = 30;
engineTimeout.player.kineticMomentumStacks = 6;

engineTimeout.state = "PLAYER_TURN";
engineTimeout.handleTurnTimeout();

assert.strictEqual(engineTimeout.player.hp, 90, "10 self-damage on timeout");
assert.strictEqual(
  engineTimeout.player.combo,
  0,
  "Combo reset to 0 on timeout",
);
assert.strictEqual(
  engineTimeout.player.agi,
  28,
  "Agility decayed by 2 on timeout",
);
assert.strictEqual(
  engineTimeout.player.kineticMomentumStacks,
  0,
  "Kinetic momentum reset to 0 on timeout",
);
console.log("Catastrophic Failure (Timeout) verified.");

console.log(
  "\n[Test 6] Verifying Metadata-Bound Attack Style in onEnemySpellCast...",
);
let castPayload = null;
engine.onEnemySpellCast = (payload) => {
  castPayload = payload;
};

engine.enemy = {
  name: "Brawler",
  assetKey: "jock_brawler",
  combatClass: "MELEE",
  currentIntent: { label: "Wild Haymaker", type: "ATTACK", value: 15 },
  statuses: [],
  hp: 100,
  maxHp: 100,
};

engine.state = "IN_COMBAT";
engine.executeEnemyTurn();
assert(castPayload, "Enemy spell cast payload received");
assert.strictEqual(
  castPayload.attackStyle,
  "MELEE",
  "Attack style derived from enemy.combatClass MELEE",
);

engine.enemy.combatClass = "RANGED";
engine.state = "IN_COMBAT";
engine.executeEnemyTurn();
assert.strictEqual(
  castPayload.attackStyle,
  "RANGED",
  "Attack style derived from enemy.combatClass RANGED",
);
console.log("Metadata-bound attack style verified.");

console.log("\nALL P17.5 FRONTEND/ENGINE TESTS COMPLETED SUCCESSFULLY!");
