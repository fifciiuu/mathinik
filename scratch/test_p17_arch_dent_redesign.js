const assert = require("assert");
const fs = require("fs");
const path = require("path");

const { CombatEngine, DAMAGE_TYPES } = require("../static/js/combat_engine.js");
const { PERKS_CATALOG, PERK_SETS, PerkDraftingManager } = require("../static/js/data/perks_catalog.js");
global.PERKS_CATALOG = PERKS_CATALOG;
global.PERK_SETS = PERK_SETS;
global.PerkDraftingManager = PerkDraftingManager;
const GeometryFactory = require("../static/js/render/geometry_factory.js");

console.log("=== BATCH P17 TEST SUITE: ARCH/DENT REDESIGN & BLUEPRINT COLLAPSE ===");

console.log("\n[Test 1] Verifying ARCH Blueprint Collapse and ARMOR_BREAK application...");
const dummyMath = {
  generateProblem: () => ({
    prompt: "7 * 8",
    correctAnswer: "56",
    timeLimit: 30,
  }),
  checkAnswer: (prob, ans) => String(ans).trim() === "56",
  evaluateSubmission: ({ problem, rawInput, remainingSeconds, totalSeconds }) => {
    const isCorrect = String(rawInput).trim() === "56";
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
  major: "ARCH",
});

engine.startBattle("slacker_jock");
engine.enemy.hp = 200;
engine.enemy.maxHp = 200;
engine.enemy.def = 30;
engine.enemy.res = 30;
engine.enemy.shield = 40;

assert.strictEqual(engine.player.perspectiveStacks, 0);

engine.state = "PLAYER_TURN";
engine.submitAnswer("56");
assert.strictEqual(engine.player.perspectiveStacks, 1, "Perspective stacks incremented to 1");

engine.state = "PLAYER_TURN";
engine.submitAnswer("56");
assert.strictEqual(engine.player.perspectiveStacks, 2, "Perspective stacks incremented to 2");

const enemyDefBeforeCollapse = engine.enemy.def;
const enemyResBeforeCollapse = engine.enemy.res;
const enemyShieldBeforeCollapse = engine.enemy.shield;
const enemyHpBeforeCollapse = engine.enemy.hp;

engine.state = "PLAYER_TURN";
engine.submitAnswer("56");

assert.strictEqual(engine.player.perspectiveStacks, 0, "Perspective stacks reset to 0 after 3rd solve");
assert.strictEqual(engine.enemy.shield, enemyShieldBeforeCollapse, "TRUE damage bypassed shield completely");
assert(engine.enemy.hp < enemyHpBeforeCollapse, "Enemy took direct True Damage to HP");
assert.strictEqual(engine.enemy.def, enemyDefBeforeCollapse, "Base Blueprint Collapse does NOT mutate enemy.def directly");
assert.strictEqual(engine.enemy.res, enemyResBeforeCollapse, "Base Blueprint Collapse does NOT mutate enemy.res directly");

const armorBreakStatus = engine.enemy.statuses.find((s) => s.type === "ARMOR_BREAK");
assert(armorBreakStatus, "ARMOR_BREAK status was applied to enemy");
assert.strictEqual(armorBreakStatus.value, 15, "Base ARMOR_BREAK value is 15");
assert(
  armorBreakStatus.duration === 3 || armorBreakStatus.duration === 2,
  "ARMOR_BREAK duration is 3 (or 2 if enemy turn ticked)",
);
console.log("Base Blueprint Collapse and ARMOR_BREAK verified.");

console.log("\n[Test 2] Verifying ARMOR_BREAK additive stacking (ARCH 3-Piece Synergy)...");
const engineArch3pc = new CombatEngine({
  isSync: true,
  mathEngine: dummyMath,
  major: "ARCH",
});
engineArch3pc.addPerk("arch_drafting_compass");
engineArch3pc.addPerk("arch_golden_ratio");
engineArch3pc.addPerk("arch_monolithic_pillar");

engineArch3pc.startBattle("slacker_jock");
engineArch3pc.enemy.hp = 300;
engineArch3pc.enemy.maxHp = 300;
engineArch3pc.enemy.def = 40;
engineArch3pc.enemy.res = 40;
engineArch3pc.player.perspectiveStacks = 2;

const baseDefBefore = engineArch3pc.enemy.def;
const baseResBefore = engineArch3pc.enemy.res;

engineArch3pc.state = "PLAYER_TURN";
engineArch3pc.submitAnswer("56");

assert.strictEqual(engineArch3pc.enemy.def, baseDefBefore - 10, "arch_monolithic_pillar permanently shredded 10 DEF");
assert.strictEqual(engineArch3pc.enemy.res, baseResBefore - 10, "arch_monolithic_pillar permanently shredded 10 RES");

const stackedArmorBreak = engineArch3pc.enemy.statuses.find((s) => s.type === "ARMOR_BREAK");
assert(stackedArmorBreak, "ARMOR_BREAK status present");
assert.strictEqual(
  stackedArmorBreak.value,
  25,
  "ARMOR_BREAK additively stacked (15 base + 10 ARCH synergy = 25)",
);
assert(
  stackedArmorBreak.duration === 3 || stackedArmorBreak.duration === 2,
  "ARMOR_BREAK duration refreshed properly",
);
console.log("Additive ARMOR_BREAK stacking (15 + 10 = 25) and axonometric base reduction verified.");

console.log("\n[Test 3] Verifying ARMOR_BREAK mitigation reduction in applyDamageTo...");
const targetDummy = {
  name: "Dummy",
  hp: 200,
  maxHp: 200,
  def: 50,
  res: 50,
  pen: 0,
  shield: 0,
  statuses: [],
};
const attackerDummy = { name: "Attacker", atk: 50, pen: 0, statuses: [] };

targetDummy.hp = 200;
targetDummy.statuses = [];
engine.applyDamageTo(targetDummy, 100, DAMAGE_TYPES.PHYSICAL, attackerDummy);
const damageTakenWithoutShred = 200 - targetDummy.hp;

targetDummy.hp = 200;
targetDummy.statuses = [{ type: "ARMOR_BREAK", value: 25, duration: 3 }];
engine.applyDamageTo(targetDummy, 100, DAMAGE_TYPES.PHYSICAL, attackerDummy);
const damageTakenWithShred = 200 - targetDummy.hp;

assert(
  damageTakenWithShred > damageTakenWithoutShred,
  `ARMOR_BREAK increased physical damage taken (${damageTakenWithShred} vs ${damageTakenWithoutShred})`,
);

targetDummy.statuses = [{ type: "ARMOR_BREAK", value: 25, duration: 1 }];
engine.processStatuses(targetDummy, "Dummy");
assert.strictEqual(
  targetDummy.statuses.filter((s) => s.type === "ARMOR_BREAK").length,
  0,
  "ARMOR_BREAK expired cleanly after 1 turn",
);
console.log("ARMOR_BREAK damage mitigation and turn expiration verified.");

console.log("\n[Test 4] Verifying DENT True Damage separation from Blueprint Collapse...");
let loggedLines = [];
const engineDent = new CombatEngine({
  isSync: true,
  mathEngine: dummyMath,
  major: "DENT",
});
engineDent.log = (msg) => loggedLines.push(msg);

engineDent.startBattle("slacker_jock");
engineDent.enemy.hp = 100;
engineDent.enemy.shield = 50;

engineDent.state = "PLAYER_TURN";
engineDent.remainingTurnSeconds = 28;
engineDent.submitAnswer("56");

assert(
  !loggedLines.some((l) => l.includes("Blueprint Collapse")),
  "DENT solve does NOT log as Blueprint Collapse",
);
assert(
  loggedLines.some((l) => l.includes("Root Canal")),
  "DENT solve logs as Root Canal incision",
);
console.log("DENT True Strike cleanly separated from Blueprint Collapse.");

console.log("\n[Test 5] Verifying Shield Break trigger preservation for non-TRUE hits...");
let shieldBreakFired = false;
engine.onShieldBreak = () => {
  shieldBreakFired = true;
};
engine.enemy.hp = 100;
engine.enemy.shield = 20;
engine.enemy.def = 0;
engine.enemy.statuses = [];

engine.applyDamageTo(engine.enemy, 30, DAMAGE_TYPES.PHYSICAL, engine.player);
assert.strictEqual(engine.enemy.shield, 0, "Enemy shield fully depleted");
assert.strictEqual(shieldBreakFired, true, "onShieldBreak fired on physical shield collapse");

shieldBreakFired = false;
engine.enemy.shield = 30;
engine.applyDamageTo(engine.enemy, 30, DAMAGE_TYPES.TRUE, engine.player);
assert.strictEqual(engine.enemy.shield, 30, "TRUE damage left shield untouched");
assert.strictEqual(shieldBreakFired, false, "onShieldBreak did NOT fire on TRUE damage");
console.log("Shield break trigger preservation verified.");

console.log("\n[Test 6] Verifying Centrifuge Filter rebalance (1 random debuff cleansed, 5 HP heal)...");
engine.player.hp = 50;
engine.player.maxHp = 100;
engine.player.ownedPerks = ["alchemist_centrifuge"];
engine.player.statuses = [
  { type: "BURN", value: 8, duration: 2 },
  { type: "POISON", value: 5, duration: 2 },
  { type: "FORTIFY", value: 20, duration: 3, isBuff: true },
];

const perksBefore = engine.player.statuses.length;
engine.state = "PLAYER_TURN";
engine.remainingTurnSeconds = 29;
engine.submitAnswer("56");

assert.strictEqual(
  engine.player.statuses.length,
  perksBefore - 1,
  "Centrifuge filter cleansed exactly 1 debuff",
);
assert(
  engine.player.statuses.some((s) => s.type === "FORTIFY"),
  "FORTIFY buff was preserved and not cleansed",
);
console.log("Centrifuge Filter rebalance verified.");

console.log("\n[Test 7] Verifying GeometryFactory ARMOR_BREAK SVG icon rendering...");
const armorBreakSvg = GeometryFactory.renderStatusSvg("ARMOR_BREAK", 24);
assert(armorBreakSvg.includes("<svg"), "renderStatusSvg renders valid SVG for ARMOR_BREAK");
assert(armorBreakSvg.includes("viewBox=\"0 0 24 24\""), "ARMOR_BREAK SVG has standard 24x24 viewBox");
console.log("GeometryFactory ARMOR_BREAK SVG rendering verified.");

console.log("\n[Test 8] Verifying Perks Catalog descriptions for ARCH, DENT, and FINE_ARTS...");
assert(
  PERK_SETS.ARCH.threePieceDesc.includes("shredding target DEF and RES"),
  "ARCH synergy describes DEF & RES shredding",
);
assert(
  PERK_SETS.DENT.threePieceDesc.includes("entirely bypassing enemy Armor (DEF) and Resistance (RES)"),
  "DENT synergy emphasizes skipping DEF and RES",
);
assert(
  PERK_SETS.FINE_ARTS.theme.includes("Sculpted Perfection"),
  "FINE_ARTS theme updated",
);
assert(
  PERKS_CATALOG.alchemist_centrifuge.healVal === 5,
  "alchemist_centrifuge healVal is 5",
);
assert(
  PERKS_CATALOG.alchemist_centrifuge.desc.includes("1 random negative debuff and restore 5 HP"),
  "alchemist_centrifuge desc reflects nerf",
);
console.log("Perks catalog descriptions verified.");

console.log("\nALL P17 TESTS COMPLETED SUCCESSFULLY!");
