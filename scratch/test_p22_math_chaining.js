const assert = require("assert");
const fs = require("fs");
const path = require("path");

const MathEngine = require("../static/js/math_engine.js");
const CombatEngine = require("../static/js/combat_engine.js");
const { PERKS_CATALOG } = require("../static/js/data/perks_catalog.js");

console.log("=== BATCH P22 TEST SUITE ===");

console.log("\n[Test 1] Working-Memory Chaining & Clean Integer Quotients...");
const math = new MathEngine();

for (let i = 0; i < 50; i++) {
  const easyProb = math.buildOverworldProblem("EASY", math.pickRandom(["ADD", "SUB", "MUL", "DIV"]), false);
  const easyTokens = easyProb.prompt.match(/\b\d+\b/g) || [];
  assert.strictEqual(easyTokens.length, 2, `Easy problem should have 2 terms, got ${easyTokens.length}`);
  assert.ok(Number.isInteger(easyProb.correctAnswer), "Easy answer must be integer");

  const hardTopic = math.pickRandom(["HARD_CHAIN_MUL", "HARD_CHAIN_DIV", "HARD_CHAIN_ADD", "HARD_CHAIN_SUB"]);
  const hardProb = math.buildOverworldProblem("HARD", hardTopic, false);
  const hardTokens = hardProb.prompt.match(/\b\d+\b/g) || [];
  assert.strictEqual(hardTokens.length, 3, `Hard problem should have 3 terms, got ${hardTokens.length}`);
  assert.ok(Number.isInteger(hardProb.correctAnswer), "Hard answer must be integer");

  const nmProb = math.buildOverworldProblem("NIGHTMARE", "NIGHTMARE_CHAIN_4", false);
  const nmTokens = nmProb.prompt.match(/\b\d+\b/g) || [];
  assert.strictEqual(nmTokens.length, 5, `Nightmare 4-op problem should have 5 number tokens, got ${nmTokens.length}`);
  assert.ok(Number.isInteger(nmProb.correctAnswer), "Nightmare answer must be integer");

  const superProb = math.buildOverworldProblem("NIGHTMARE", "SUPER_CHAIN_5", true);
  const superTokens = superProb.prompt.match(/\b\d+\b/g) || [];
  assert.strictEqual(superTokens.length, 6, `Super spike problem should have 6 number tokens, got ${superTokens.length}`);
  assert.ok(Number.isInteger(superProb.correctAnswer), "Super spike answer must be integer");
}

console.log("\n[Test 2] Canonical Topic Strings (MUL, FRAC, MOD)...");
for (let i = 0; i < 100; i++) {
  const overProb = math.generateOverworld(math.pickRandom(["EASY", "MEDIUM", "HARD", "NIGHTMARE"]), false, false);
  assert.notStrictEqual(overProb.topic, "MULT", "Topic must strictly never be MULT");

  const nethProb = math.generateNethercore(math.pickRandom(["MEDIUM", "HARD", "NIGHTMARE"]), false, false);
  assert.notStrictEqual(nethProb.topic, "MULT", "Nethercore topic must never be MULT");
}

const modProb = math.buildNethercoreProblem("MEDIUM", "MOD", false);
assert.strictEqual(modProb.topic, "MOD", "Modulo generator must emit topic MOD");
const fracProb = math.buildNethercoreProblem("MEDIUM", "FRAC", false);
assert.strictEqual(fracProb.topic, "FRAC", "Fraction generator must emit topic FRAC");

console.log("\n[Test 3] Dual-Realm Timers & Mutator Offset...");
const overStd = math.generateProblem("MEDIUM", "OVERWORLD", { timerOffset: 0 });
if (!overStd.isSpike && !overStd.isSuperSpike) {
  assert.strictEqual(overStd.timeLimit, 15, `Overworld standard timer should be 15, got ${overStd.timeLimit}`);
}

const nethStd = math.generateProblem("MEDIUM", "NETHERCORE", { timerOffset: 0 });
if (!nethStd.isSpike && !nethStd.isSuperSpike) {
  assert.strictEqual(nethStd.timeLimit, 25, `Nethercore standard timer should be 25, got ${nethStd.timeLimit}`);
}

const overFP = math.generateProblem("MEDIUM", "OVERWORLD", { hasFloatingPoint: true });
if (!overFP.isSpike && !overFP.isSuperSpike) {
  assert.strictEqual(overFP.timeLimit, 25, `Overworld standard FP timer should be 25 (15 + 10), got ${overFP.timeLimit}`);
}

const nethFP = math.generateProblem("MEDIUM", "NETHERCORE", { hasFloatingPoint: true });
if (!nethFP.isSpike && !nethFP.isSuperSpike) {
  assert.strictEqual(nethFP.timeLimit, 35, `Nethercore standard FP timer should be 35 (25 + 10), got ${nethFP.timeLimit}`);
}

console.log("\n[Test 4] Generalized Anti-Triviality Blacklist...");
assert.strictEqual(math.isTrivialSpikeProblem({ prompt: "20 × 4" }), true, "Multiples of 10 must be trivial");
assert.strictEqual(math.isTrivialSpikeProblem({ prompt: "60 ÷ 6" }), true, "Multiples of 10 division must be trivial");
assert.strictEqual(math.isTrivialSpikeProblem({ prompt: "77 ÷ 7" }), true, "Repdigit division pair 77 / 7 must be trivial");
assert.strictEqual(math.isTrivialSpikeProblem({ prompt: "77 / 7" }), true, "Repdigit division pair with slash must be trivial");
assert.strictEqual(math.isTrivialSpikeProblem({ prompt: "55 ÷ 5" }), true, "Repdigit division pair 55 / 5 must be trivial");
assert.strictEqual(math.isTrivialSpikeProblem({ prompt: "33 × 3" }), true, "Repdigit 33 must be trivial");
assert.strictEqual(math.isTrivialSpikeProblem({ prompt: "5 × 1" }), true, "Factor of 1 must be trivial");
assert.strictEqual(math.isTrivialSpikeProblem({ prompt: "0 + 4" }), true, "Term of 0 must be trivial");
assert.strictEqual(math.isTrivialSpikeProblem({ prompt: "17 × 4" }), false, "17 * 4 must not be trivial");
assert.strictEqual(math.isTrivialSpikeProblem({ prompt: "37 mod 7" }), false, "37 mod 7 must not be trivial");
assert.strictEqual(math.isTrivialSpikeProblem({ prompt: "20 mod 10" }), true, "20 mod 10 must be trivial");
assert.strictEqual(math.isTrivialSpikeProblem({ prompt: "13 × 4 - 15 + 24 ÷ 6" }), false, "Clean chained math must not be trivial");
assert.strictEqual(math.isTrivialSpikeProblem({ prompt: "13 × 4 - 15 + 77 ÷ 7" }), true, "Chained math with repdigit division must be trivial");
assert.strictEqual(math.isTrivialSpikeProblem({ prompt: "20 × 4 - 15 + 24 ÷ 6" }), true, "Chained math with multiple of 10 must be trivial");
assert.strictEqual(math.isTrivialSpikeProblem({ prompt: "13 × 4 - 15 + 24 ÷ 1" }), true, "Chained math with factor of 1 must be trivial");

for (let i = 0; i < 50; i++) {
  const overSpike = math.generateOverworld(math.pickRandom(["EASY", "MEDIUM", "HARD", "NIGHTMARE"]), false, true);
  if (overSpike.signature !== "OVER:SPIKE:17*4") {
    assert.strictEqual(math.isTrivialSpikeProblem(overSpike), false, `Overworld spike problem ${overSpike.prompt} was trivial`);
  }

  const nethSpike = math.generateNethercore(math.pickRandom(["EASY", "MEDIUM", "HARD", "NIGHTMARE"]), false, true);
  if (nethSpike.signature !== "NETH:SPIKE:37%7") {
    assert.strictEqual(math.isTrivialSpikeProblem(nethSpike), false, `Nethercore spike problem ${nethSpike.prompt} was trivial`);
  }
}

console.log("\n[Test 5] Combat Engine Mechanics: getMaxAgi, Spike Rewards, All-Nighter Mutator...");
const engine = new CombatEngine({
  mathEngine: new MathEngine(),
  isSync: true,
  difficulty: "hard",
});
engine.startBattle();
engine.player.relics = [];
assert.strictEqual(engine.getMaxAgi(), 5, "Base max AGI should be 5");
engine.player.relics = ["relic_kinetic_overdrive"];
assert.strictEqual(engine.getMaxAgi(), 10, "Max AGI with relic should be 10");

engine.player.agi = 2;
engine.currentProblem = { isSpike: true, timeLimit: 20 };
engine.handleCorrectAnswer({ isFastSolve: true });
assert.strictEqual(engine.player.agi, 4, "Fast spike solve should reward +2 AGI pips");

engine.currentProblem = { isSpike: true, timeLimit: 20 };
engine.handleCorrectAnswer({ isFastSolve: false });
assert.strictEqual(engine.player.agi, 5, "Late spike solve should reward +1 AGI pip");

const allNighterEngine = new CombatEngine({
  mathEngine: new MathEngine(),
  isSync: true,
  difficulty: "nightmare",
  mutators: ["all_nighter"],
});
assert.strictEqual(allNighterEngine.hasMutator("all_nighter"), true, "Must have all_nighter mutator");
assert.strictEqual(allNighterEngine.player.spd, 125, "All-nighter must grant +25 SPD");
assert.strictEqual(allNighterEngine.calculateRoundClearHeal(), 0, "All-nighter must yield 0 round clear heal");

console.log("\n[Test 6] Perks Catalog Purge & Asset Key Verification...");
assert.strictEqual(PERKS_CATALOG["legendary_all_nighter"], undefined, "legendary_all_nighter must not exist in catalog");
assert.strictEqual(PERKS_CATALOG["phlebotomy_arterial"].assetKey, "legendary_overclock", "phlebotomy_arterial assetKey must be legendary_overclock");

console.log("\n[Test 7] Template & Route Integrations...");
const homeHtml = fs.readFileSync(path.join(__dirname, "../templates/home.html"), "utf8");
assert.ok(homeHtml.includes('data-difficulty="easy"'), "home.html must include easy difficulty pill");
assert.ok(homeHtml.includes('data-difficulty="nightmare"'), "home.html must include nightmare difficulty pill");
assert.ok(homeHtml.includes('id="mutatorsModal"'), "home.html must include mutators modal");
assert.ok(homeHtml.includes("mathinik_difficulty"), "home.html must handle mathinik_difficulty");
assert.ok(homeHtml.includes("mathinik_active_mutators"), "home.html must handle mathinik_active_mutators");

const battleHtml = fs.readFileSync(path.join(__dirname, "../templates/battle.html"), "utf8");
assert.ok(battleHtml.includes('difficulty: "{{ difficulty or \'medium\' }}"'), "battle.html must set difficulty in window.BATTLE_CONFIG");
assert.ok(battleHtml.includes("btnPauseSettingsDynamicScaling"), "battle.html must include dynamic scaling toggle");
assert.ok(!battleHtml.includes("[P22] Coming Soon"), "battle.html must not contain [P22] placeholder");

const baseHtml = fs.readFileSync(path.join(__dirname, "../templates/base.html"), "utf8");
assert.ok(baseHtml.includes("btnSettingsDynamicScaling"), "base.html must include dynamic scaling toggle");
assert.ok(!baseHtml.includes("[P22] Coming Soon"), "base.html must not contain [P22] placeholder");

const appPy = fs.readFileSync(path.join(__dirname, "../app.py"), "utf8");
assert.ok(appPy.includes("difficulty = request.args.get('difficulty', 'medium').lower()"), "app.py battle route must parse difficulty");

console.log("\nSUCCESS: All Batch P22 assertions passed cleanly!");
