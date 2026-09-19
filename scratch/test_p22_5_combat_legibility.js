const assert = require("assert");
const fs = require("fs");
const path = require("path");

const MathEngine = require("../static/js/math_engine.js");
const CombatEngine = require("../static/js/combat_engine.js");

console.log(
  "=== BATCH P22.5 TEST SUITE: COMBAT LEGIBILITY & UNIFIED BLUNDER ENGINE ===",
);

console.log(
  "\n[Test 1] Unified Base Blunder Rates (Common: 4%, Miniboss: 2%, Boss: 1%)...",
);
const math = new MathEngine();

const commonEngine = new CombatEngine({
  mathEngine: math,
  isSync: true,
  major: "CRAMMER",
  realm: "OVERWORLD",
  tier: "EASY",
});
commonEngine.startBattle({
  id: "test_common",
  name: "Test Common",
  hp: 100,
  maxHp: 100,
  atk: 10,
  spd: 10,
  tier: "EASY",
});
assert.strictEqual(
  commonEngine.calculateEnemyBlunderChance(),
  0.04,
  "Common enemy base blunder chance must be 0.04",
);
assert.strictEqual(
  commonEngine.getEnemyBlunderChance(),
  0.04,
  "getEnemyBlunderChance compatibility delegate must return 0.04",
);

const miniBossEngine = new CombatEngine({
  mathEngine: math,
  isSync: true,
  major: "CRAMMER",
  realm: "OVERWORLD",
  tier: "EASY",
});
miniBossEngine.startBattle({
  id: "test_miniboss",
  name: "Test Miniboss",
  hp: 150,
  maxHp: 150,
  atk: 15,
  spd: 12,
  tier: "MINIBOSS",
  isMiniBoss: true,
});
assert.strictEqual(
  miniBossEngine.calculateEnemyBlunderChance(),
  0.02,
  "Miniboss base blunder chance must be 0.02",
);

const bossEngine = new CombatEngine({
  mathEngine: math,
  isSync: true,
  major: "CRAMMER",
  realm: "OVERWORLD",
  tier: "EASY",
});
bossEngine.startBattle({
  id: "test_boss",
  name: "Test Boss",
  hp: 300,
  maxHp: 300,
  atk: 25,
  spd: 15,
  tier: "BOSS",
  isBoss: true,
});
assert.strictEqual(
  bossEngine.calculateEnemyBlunderChance(),
  0.01,
  "Boss base blunder chance must be 0.01",
);

console.log("\n[Test 2] Blunder Perk Modifiers (Intimidation I, II, III)...");
commonEngine.player.ownedPerks = ["intimidation_stare"];
assert.strictEqual(
  commonEngine.calculateEnemyBlunderChance(),
  0.07,
  "Intimidation I adds +0.03 blunder chance (0.04 + 0.03 = 0.07)",
);

commonEngine.player.ownedPerks = ["intimidation_presence"];
assert.strictEqual(
  commonEngine.calculateEnemyBlunderChance(),
  0.1,
  "Intimidation II adds +0.06 blunder chance (0.04 + 0.06 = 0.10)",
);

commonEngine.player.ownedPerks = ["intimidation_prestige"];
assert.strictEqual(
  commonEngine.calculateEnemyBlunderChance(),
  0.14,
  "Intimidation III adds +0.10 blunder chance (0.04 + 0.10 = 0.14)",
);

commonEngine.player.ownedPerks = [
  "intimidation_stare",
  "intimidation_presence",
  "intimidation_prestige",
];
assert.strictEqual(
  commonEngine.calculateEnemyBlunderChance(),
  0.23,
  "Stacked Intimidation perks sum properly (0.04 + 0.19 = 0.23)",
);

console.log("\n[Test 3] Red Equation Modifier (+0.05)...");
commonEngine.player.ownedPerks = [];
assert.strictEqual(
  commonEngine.calculateEnemyBlunderChance(true),
  0.09,
  "Red equation adds +0.05 blunder chance (0.04 + 0.05 = 0.09)",
);

console.log("\n[Test 4] Blunder Pressure Scaling & Cap Enforcement...");
commonEngine.enemy.blunderPressure = 0.8;
assert.strictEqual(
  commonEngine.calculateEnemyBlunderChance(),
  0.35,
  "Common enemy blunder chance capped at 0.35",
);

miniBossEngine.enemy.blunderPressure = 0.8;
assert.strictEqual(
  miniBossEngine.calculateEnemyBlunderChance(),
  0.25,
  "Miniboss blunder chance capped at 0.25",
);

bossEngine.enemy.blunderPressure = 0.8;
assert.strictEqual(
  bossEngine.calculateEnemyBlunderChance(),
  0.15,
  "Boss blunder chance capped at 0.15",
);

console.log("\n[Test 5] Reactive Pressure Callback Wiring & Triggers...");
let pulseTriggered = false;
const pulseEngine = new CombatEngine({
  mathEngine: math,
  isSync: true,
  major: "CRAMMER",
  realm: "OVERWORLD",
  tier: "EASY",
  onBlunderPressurePulse: () => {
    pulseTriggered = true;
  },
});
pulseEngine.startBattle({
  id: "test_foe",
  name: "Test Foe",
  hp: 100,
  maxHp: 100,
  atk: 10,
  spd: 10,
  tier: "EASY",
});
pulseEngine.currentProblem = {
  id: "p1",
  prompt: "2 + 2",
  correctAnswer: 4,
  isSpike: true,
};
pulseEngine.handleCorrectAnswer({ isFastSolve: true });
assert.strictEqual(
  pulseTriggered,
  true,
  "onBlunderPressurePulse must fire on fast solve or spike solve",
);
assert.ok(
  (pulseEngine.enemy.blunderPressure || 0) > 0,
  "blunderPressure must increment on fast solve",
);

console.log("\n[Test 6] Action Advance & Set Synergy Callbacks...");
let actionAdvanceData = null;
let setActivatedData = null;
pulseEngine.onActionAdvance = (data) => {
  actionAdvanceData = data;
};
pulseEngine.onSetActivated = (data) => {
  setActivatedData = data;
};

pulseEngine.applyActionAdvance("player", 0.25);
assert.deepStrictEqual(
  actionAdvanceData,
  { target: "player", percent: 0.25 },
  "onActionAdvance callback receives target and percent",
);

pulseEngine.player.ownedPerks = ["intimidation_stare", "intimidation_presence"];
pulseEngine.syncSetFamilyActivations();
assert.ok(
  setActivatedData !== null,
  "onSetActivated callback fires when set threshold reached",
);
assert.strictEqual(
  setActivatedData.pieces,
  2,
  "Set activation reports piece count",
);

console.log("\n[Test 7] CSS Invariants & Playtest Fix Assertions...");
const battleCss = fs.readFileSync(
  path.join(__dirname, "../static/css/battle.css"),
  "utf8",
);

assert.ok(
  !battleCss.includes(".problem-prompt-box {"),
  "Duplicate legacy .problem-prompt-box rule must be removed",
);
assert.ok(
  battleCss.includes(".answer-input-wrapper {"),
  "answer-input-wrapper must be styled",
);
assert.ok(
  battleCss.includes("height: 48px;"),
  "answer-input-wrapper must have locked height 48px",
);
assert.ok(
  battleCss.includes("flex: 0 0 120px;"),
  "answerInput must have flex: 0 0 120px",
);
assert.ok(
  battleCss.includes("width: 120px;"),
  "answerInput must have width: 120px",
);
assert.ok(
  battleCss.includes("text-overflow: ellipsis;"),
  "equation display must truncate cleanly with ellipsis",
);
assert.ok(
  battleCss.includes("min-width: 130px;"),
  "tooltips must have min-width 130px",
);
assert.ok(
  battleCss.includes("max-width: 220px;"),
  "tooltips must have max-width 220px",
);
assert.ok(
  battleCss.includes("z-index: 2000 !important;"),
  "tooltips must have z-index: 2000 !important;",
);
assert.ok(
  battleCss.includes("pointer-events: none !important;"),
  "tooltips must have pointer-events: none !important;",
);
assert.ok(
  battleCss.includes("max-height: 85vh;"),
  "modals must have max-height 85vh",
);
assert.ok(
  battleCss.includes("overflow-y: auto;"),
  "modals must allow vertical scrolling",
);
assert.ok(
  battleCss.includes(".intent-long"),
  "intent-long CSS class must exist",
);
assert.ok(
  battleCss.includes(".same-major-recommended"),
  "same-major-recommended CSS class must exist",
);
assert.ok(
  battleCss.includes("blunderPressurePulse"),
  "blunderPressurePulse keyframe animation must exist",
);

console.log("\n[Test 8] Template Assertions...");
const battleHtml = fs.readFileSync(
  path.join(__dirname, "../templates/battle.html"),
  "utf8",
);
assert.ok(
  battleHtml.includes('id="toastSetBanner"'),
  "toastSetBanner DOM element must exist in battle.html",
);

const homeHtml = fs.readFileSync(
  path.join(__dirname, "../templates/home.html"),
  "utf8",
);
assert.ok(
  homeHtml.includes("pointer-events: none;"),
  "mutatorsModal must have pointer-events: none when closed",
);

console.log(
  "\nSUCCESS: All P22.5 Combat Legibility & Unified Blunder tests passed successfully!",
);
