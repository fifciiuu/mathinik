const assert = require("assert");
const fs = require("fs");
const path = require("path");

const { ENEMIES_CATALOG } = require("../static/js/data/enemies_catalog.js");

console.log("=== Testing 1: Catalog Composure Stacks & Academic Monikers ===");
const newton = ENEMIES_CATALOG.boss_newton;
assert(newton, "boss_newton exists in catalog");
assert.strictEqual(newton.isBoss, true);
assert.strictEqual(newton.composureStacks, 6, "boss_newton has 6 composure stacks");
assert(newton.academicMoniker.includes("Universal Gravitation"), "boss_newton moniker verified");

const einstein = ENEMIES_CATALOG.boss_einstein;
assert.strictEqual(einstein.composureStacks, 10, "boss_einstein has 10 composure stacks");
assert(einstein.academicMoniker.includes("Spacetime Curvature"), "boss_einstein moniker verified");

const pythagoras = ENEMIES_CATALOG.boss_pythagoras;
assert.strictEqual(pythagoras.isMiniBoss, true);
assert.strictEqual(pythagoras.composureStacks, 3, "miniboss has 3 composure stacks");

const slacker = ENEMIES_CATALOG.slacker_jock;
assert.strictEqual(!slacker.isBoss, true);
assert.strictEqual(!slacker.isMiniBoss, true);
assert.strictEqual(slacker.composureStacks, 1, "common enemy has 1 composure stack");

console.log("=== Testing 2: CombatEngine Composure State Initialization ===");
const CombatEngine = require("../static/js/combat_engine.js");

let stateLog = [];
let staggerBreaks = [];
let refills = [];
let locks = [];

const engine = new CombatEngine({
  major: "CRAMMER",
  realm: "OVERWORLD",
  animationPacing: "normal",
  isSync: true,
  mathEngine: {
    generateProblem: () => ({ prompt: "1+1", correctAnswer: 2 }),
  },
  onCombatLog: (msg) => stateLog.push(msg),
  onStaggerBreak: (data) => staggerBreaks.push(data),
  onComposureRefill: (data) => refills.push(data),
  onComposureLock: (isLocked) => locks.push(isLocked),
});

engine.startBattle("boss_newton");
assert(engine.enemy, "engine.enemy initialized");
assert.strictEqual(engine.enemy.composure.maxStacks, 6);
assert.strictEqual(engine.enemy.composure.currentStackIndex, 6);
assert.strictEqual(engine.enemy.composure.maxStackValue, 100);
assert.strictEqual(engine.enemy.composure.currentStackValue, 100);
assert.strictEqual(engine.enemy.isStaggered, false);
assert.strictEqual(engine.enemy.staggerTurns, 0);
assert.strictEqual(engine.enemy.isRecoveringComposure, false);

console.log("=== Testing 3: Composure Depletion Calibration ===");
engine.applyComposureDamage({ isFastSolve: false, isCrit: false });
assert.strictEqual(engine.enemy.composure.currentStackIndex, 6);
assert.strictEqual(engine.enemy.composure.currentStackValue, 66);

engine.applyComposureDamage({ isFastSolve: false, isCrit: false });
assert.strictEqual(engine.enemy.composure.currentStackIndex, 6);
assert.strictEqual(engine.enemy.composure.currentStackValue, 32);

engine.applyComposureDamage({ isFastSolve: false, isCrit: false });
assert.strictEqual(engine.enemy.composure.currentStackIndex, 5, "3 standard hits broken stack 6 into stack 5");
assert.strictEqual(engine.enemy.composure.currentStackValue, 98);

console.log("=== Testing 4: Spike Composure Nuke ===");
engine.currentProblem = { isSpike: true };
engine.applyComposureDamage({ isFastSolve: false, isCrit: false });
assert.strictEqual(engine.enemy.composure.currentStackIndex, 4, "Spike dropped full stack plus base");
assert.strictEqual(engine.enemy.composure.currentStackValue, 64);
engine.currentProblem = null;

console.log("=== Testing 5: Stagger Break & Universal Intent Cancel ===");
engine.enemy.composure.currentStackIndex = 1;
engine.enemy.composure.currentStackValue = 20;
engine.enemy.currentIntent = {
  label: "Absolute Gravitational Singularity",
  isUltimate: true,
  value: 80,
};

const preAv = engine.enemy.currentAv;
engine.applyComposureDamage({ isFastSolve: false, isCrit: false });
assert.strictEqual(engine.enemy.composure.currentStackIndex, 0);
assert.strictEqual(engine.enemy.composure.currentStackValue, 0);
assert.strictEqual(engine.enemy.currentIntent, null, "Universal Cancel: currentIntent nullified");
assert.strictEqual(engine.enemy.isStaggered, true, "isStaggered true");
assert.strictEqual(engine.enemy.staggerTurns, 1, "staggerTurns is 1");
assert(engine.enemy.currentAv > preAv, "Enemy delay pushed back by 1 full turn");
assert.strictEqual(staggerBreaks.length, 1, "onStaggerBreak fired");

console.log("=== Testing 6: Stagger Zero DEF/RES & Shield Unmitigated Absorption ===");
engine.enemy.def = 80;
engine.enemy.res = 80;
engine.enemy.shield = 40;
engine.enemy.hp = 100;
engine.player.atk = 60;
engine.player.pen = 0;

engine.applyDamageTo(engine.enemy, 60, "PHYSICAL", engine.player);
assert.strictEqual(engine.enemy.shield, 0, "Shield absorbed 40 unmitigated damage and broke");
assert.strictEqual(engine.enemy.hp, 80, "20 remainder unmitigated damage hit HP");

console.log("=== Testing 7: Stagger Recovery & Turn-Lock Refill ===");
assert.strictEqual(locks.length, 0);
engine.finishPlayerTurn();
assert.strictEqual(engine.enemy.staggerTurns, 0, "Stagger turn decremented after player action");

engine.startComposureRecovery();
assert.strictEqual(engine.enemy.isRecoveringComposure, false, "Sync mode finished instantly");
assert.strictEqual(engine.enemy.isStaggered, false);
assert.strictEqual(engine.enemy.composure.currentStackIndex, 6);
assert.strictEqual(engine.enemy.composure.currentStackValue, 100);
assert(locks.includes(true), "Turn lock engaged");
assert(locks.includes(false), "Turn lock released");

console.log("=== Testing 8: SFXSynth Audio Methods ===");
const SFXSynth = require("../static/js/audio/sfx_synth.js");
assert(typeof SFXSynth.prototype.playStaggerBreak === "function", "playStaggerBreak exists on SFXSynth");
assert(typeof SFXSynth.prototype.playLayerSnap === "function", "playLayerSnap exists on SFXSynth");

console.log("=== Testing 9: HTML & CSS Assertions ===");
const battleHtml = fs.readFileSync(path.join(__dirname, "../templates/battle.html"), "utf8");
const battleCss = fs.readFileSync(path.join(__dirname, "../static/css/battle.css"), "utf8");

assert(battleHtml.includes('id="bossGrandBar"'), "battle.html has #bossGrandBar");
assert(battleHtml.includes('id="bossGrandName"'), "battle.html has #bossGrandName");
assert(battleHtml.includes('id="bossGrandMoniker"'), "battle.html has #bossGrandMoniker");
assert(battleHtml.includes('id="bossGrandHpFill"'), "battle.html has #bossGrandHpFill");
assert(battleHtml.includes('id="bossGrandShieldPill"'), "battle.html has #bossGrandShieldPill");
assert(battleHtml.includes('id="bossComposureTrack"'), "battle.html has #bossComposureTrack");
assert(battleHtml.includes('id="bossComposureBadge"'), "battle.html has #bossComposureBadge");
assert(battleHtml.includes('id="bossComposureState"'), "battle.html has #bossComposureState");
assert(battleHtml.includes('id="combatEquationBox"'), "battle.html has #combatEquationBox");
assert(battleHtml.includes('id="enemyCardComposureOuter"'), "battle.html has #enemyCardComposureOuter");
assert(battleHtml.includes('id="enemyDef"'), "battle.html has #enemyDef");
assert(battleHtml.includes('id="enemyRes"'), "battle.html has #enemyRes");
assert(battleHtml.includes('class="enemy-boss-status-row hidden"'), "battle.html has enemy-boss-status-row");

assert(battleCss.includes("#bossGrandBar"), "battle.css styles #bossGrandBar");
assert(battleCss.includes("@keyframes bossGrandBarEntrance"), "battle.css has bossGrandBarEntrance");
assert(battleCss.includes("@keyframes bossDesperationPulse"), "battle.css has bossDesperationPulse");
assert(battleCss.includes(".boss-desperation-vignette"), "battle.css has boss-desperation-vignette");
assert(battleCss.includes("@keyframes bossVignetteCrimsonPulse"), "battle.css has bossVignetteCrimsonPulse");
assert(battleCss.includes(".comp-layer-violet"), "battle.css has comp-layer-violet");
assert(battleCss.includes(".comp-layer-blue"), "battle.css has comp-layer-blue");
assert(battleCss.includes(".comp-layer-teal"), "battle.css has comp-layer-teal");
assert(battleCss.includes(".comp-layer-gold"), "battle.css has comp-layer-gold");
assert(battleCss.includes(".comp-layer-crimson"), "battle.css has comp-layer-crimson");
assert(battleCss.includes(".comp-layer-empty"), "battle.css has comp-layer-empty");
assert(battleCss.includes("@keyframes staggerBreakShatterAnim"), "battle.css has staggerBreakShatterAnim");
assert(battleCss.includes("@keyframes composureLayerRefill"), "battle.css has composureLayerRefill");
assert(battleCss.includes("#combatEquationBox"), "battle.css styles #combatEquationBox");
assert(battleCss.includes("top: 48%"), "battle.css anchors equation to top: 48%");
assert(battleCss.includes("transform: translateY(-50%)"), "battle.css transforms equation with translateY(-50%)");

console.log("=== Testing 10: Settings Gating Assertions ===");
assert(battleCss.includes("body.anim-off #bossGrandBar"), "battle.css suppresses entrance on anim-off");
assert(battleCss.includes("body.anim-off #bossGrandBar.boss-desperation"), "battle.css suppresses pulse on anim-off");
assert(battleCss.includes("body.anim-off .boss-composure-track.stagger-break-shatter"), "battle.css suppresses shatter on anim-off");
assert(battleCss.includes("body.anim-off .boss-composure-fill.composure-layer-refill"), "battle.css suppresses refill on anim-off");
assert(battleCss.includes("body.vignette-disabled .screen-vignette.boss-desperation-vignette"), "battle.css suppresses vignette on vignette-disabled");
assert(battleCss.includes("body.particles-off .glass-fracture-shard"), "battle.css suppresses shards on particles-off");
assert(battleCss.includes("body.perf-low .glass-fracture-shard"), "battle.css suppresses shards on perf-low");
assert(battleCss.includes("body.vfx-off .glass-fracture-shard"), "battle.css suppresses shards on vfx-off");

console.log("\nALL P13 AUTOMATED UNIT TESTS PASSED SUCCESSFULLY!\n");
process.exit(0);
