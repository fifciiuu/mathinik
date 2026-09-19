const assert = require("assert");
const { CombatEngine, DAMAGE_TYPES } = require("../static/js/combat_engine.js");

const dummyMath = {
  generateProblem: () => ({
    prompt: "7 * 8",
    correctAnswer: "56",
    timeLimit: 30,
    isSpike: false,
  }),
  checkAnswer: (prob, ans) => String(ans) === "56",
  evaluateSubmission: ({ problem, rawInput }) => ({
    correct: String(rawInput) === "56",
    rawInput: rawInput,
    isFastSolve: false,
  }),
};

console.log("=== BATCH P20 TEST SUITE: BLUNDER PENALTIES & VULNERABILITY ===");

console.log("\n[Test 1] Dynamic VULNERABLE Status in Damage Pipeline...");
const engineDmg = new CombatEngine({
  isSync: true,
  mathEngine: dummyMath,
  major: "KINES",
});
engineDmg.startBattle("slacker_jock");
engineDmg.enemy.currentAv = 9999;
engineDmg.enemy.hp = 100;
engineDmg.enemy.maxHp = 100;
engineDmg.enemy.shield = 0;
engineDmg.enemy.def = 0;
engineDmg.enemy.res = 0;

const baseDealt = engineDmg.applyDamageTo(
  engineDmg.enemy,
  20,
  DAMAGE_TYPES.PHYSICAL,
  engineDmg.player,
);
assert.strictEqual(
  baseDealt,
  20,
  "Base physical damage without vulnerability is 20",
);

engineDmg.applyStatus(engineDmg.enemy, {
  type: "VULNERABLE",
  value: 0.3,
  duration: 1,
});
const ampDealt = engineDmg.applyDamageTo(
  engineDmg.enemy,
  20,
  DAMAGE_TYPES.PHYSICAL,
  engineDmg.player,
);
assert.strictEqual(
  ampDealt,
  26,
  "20 damage amplified by 30% vulnerability equals 26",
);

engineDmg.enemy.statuses = [];
engineDmg.applyStatus(engineDmg.enemy, {
  type: "VULNERABLE",
  value: 0.2,
  duration: 2,
});
const customAmpDealt = engineDmg.applyDamageTo(
  engineDmg.enemy,
  30,
  DAMAGE_TYPES.TRUE,
  engineDmg.player,
);
assert.strictEqual(
  customAmpDealt,
  36,
  "30 True damage amplified by 20% vulnerability equals 36",
);

engineDmg.enemy.statuses = [{ type: "VULNERABLE", value: 0.3, duration: 1 }];
engineDmg.processStatuses(engineDmg.enemy, "Enemy");
assert.strictEqual(
  engineDmg.enemy.statuses.length,
  0,
  "Vulnerable status decrements and expires after duration ticks down",
);
console.log("Dynamic VULNERABLE status in damage pipeline verified.");

console.log(
  "\n[Test 2] Boss Ultimate Safeguards (Undodgeable, No Dud, No Backfire)...",
);
const engineBoss = new CombatEngine({
  isSync: true,
  mathEngine: dummyMath,
  major: "KINES",
});
engineBoss.startBattle("dean_architect");
engineBoss.enemy.currentAv = 0;
engineBoss.player.hp = 100;
engineBoss.player.maxHp = 100;
engineBoss.player.agi = 30;

const ultIntent = {
  type: "ATTACK",
  label: "Dean's Grand Exam",
  tier: "ULTIMATE",
  isUltimate: true,
  baseDamage: 40,
  damageType: DAMAGE_TYPES.MAGIC,
};

const precomputedBlunder = {
  isBlunder: true,
  blunderType: "BACKFIRE",
  damageMod: 0,
  outcomeType: "dud",
  text: "1 + 1 = 5",
  quote: "I erred!",
};

engineBoss.resolveEnemyIntent(ultIntent, precomputedBlunder);
assert.strictEqual(
  ultIntent.undodgeable,
  true,
  "Boss ultimate intent is strictly enforced as undodgeable",
);
assert.strictEqual(
  precomputedBlunder.isBlunder,
  false,
  "Boss ultimate forces isBlunder to false",
);
assert.strictEqual(
  precomputedBlunder.blunderType,
  null,
  "Boss ultimate forces blunderType to null",
);
assert.strictEqual(
  precomputedBlunder.damageMod,
  1.0,
  "Boss ultimate forces damageMod to 1.0",
);
assert.strictEqual(
  precomputedBlunder.outcomeType,
  "solve",
  "Boss ultimate forces outcomeType to solve",
);
console.log("Boss Ultimate safeguards verified.");

console.log(
  "\n[Test 3] Catastrophic Blunder Shield Absorption & Vulnerability Rules...",
);
const engineShield = new CombatEngine({
  isSync: true,
  mathEngine: dummyMath,
  major: "KINES",
});
engineShield.startBattle("slacker_jock");
engineShield.enemy.currentAv = 9999;
engineShield.player.hp = 100;
engineShield.player.maxHp = 100;
engineShield.player.shield = 50;
engineShield.player.combo = 8;
engineShield.player.agi = 20;

let playerVulnNormal = null;
engineShield.onPlayerBlunder = () => {
  const st = engineShield.player.statuses.find((s) => s.type === "VULNERABLE");
  if (st) playerVulnNormal = { ...st };
};

engineShield.state = "PLAYER_TURN";
engineShield.remainingTurnSeconds = 2;
engineShield.submitAnswer("wrong_answer");

assert.strictEqual(
  engineShield.player.shield,
  40,
  "Player shield absorbed 10 catastrophic blunder damage (50 to 40)",
);
assert.strictEqual(
  engineShield.player.hp,
  100,
  "Player HP remained untouched while shield was active",
);
assert.strictEqual(
  engineShield.player.combo,
  0,
  "Combo wiped to 0 on catastrophic blunder",
);
assert.strictEqual(
  playerVulnNormal,
  null,
  "Standard Danger Zone miss does not apply Vulnerable",
);

const dummySpikeMath = {
  generateProblem: () => ({
    prompt: "17 * 19",
    correctAnswer: "323",
    timeLimit: 30,
    isSpike: true,
  }),
  checkAnswer: () => false,
  evaluateSubmission: ({ problem, rawInput }) => ({
    correct: false,
    rawInput: rawInput,
    isFastSolve: false,
  }),
};
const engineSpikeDanger = new CombatEngine({
  isSync: true,
  mathEngine: dummySpikeMath,
  major: "KINES",
});
engineSpikeDanger.startBattle("slacker_jock");
engineSpikeDanger.enemy.currentAv = 9999;
engineSpikeDanger.player.hp = 100;
engineSpikeDanger.player.shield = 40;
engineSpikeDanger.player.combo = 6;
engineSpikeDanger.player.agi = 20;

let playerVulnSpike = null;
engineSpikeDanger.onPlayerBlunder = () => {
  const st = engineSpikeDanger.player.statuses.find(
    (s) => s.type === "VULNERABLE",
  );
  if (st) playerVulnSpike = { ...st };
};

engineSpikeDanger.state = "PLAYER_TURN";
engineSpikeDanger.remainingTurnSeconds = 2;
engineSpikeDanger.submitAnswer("wrong_answer");

assert.strictEqual(
  engineSpikeDanger.player.shield,
  30,
  "Player shield absorbed 10 spike danger zone damage (40 to 30)",
);
assert.strictEqual(
  engineSpikeDanger.player.hp,
  100,
  "Player HP remained at 100",
);
assert.ok(
  playerVulnSpike,
  "Spike Danger Zone blunder applies VULNERABLE status",
);
assert.strictEqual(playerVulnSpike.value, 0.3, "VULNERABLE value is 0.3 (30%)");
assert.strictEqual(
  playerVulnSpike.duration,
  1,
  "VULNERABLE duration is 1 turn",
);
console.log("Shield absorption and vulnerability rules verified.");

console.log(
  "\n[Test 4] Scaled Agility Decay Matrix across all 4 failure states...",
);
const decayTests = [
  {
    name: "Normal Fizzle",
    isDangerZone: false,
    isSpike: false,
    initialAgi: 15,
    expectedAgi: 14,
    expectedCombo: 3,
    expectedHpLoss: 0,
  },
  {
    name: "Spike Fizzle",
    isDangerZone: false,
    isSpike: true,
    initialAgi: 15,
    expectedAgi: 13,
    expectedCombo: 3,
    expectedHpLoss: 0,
  },
  {
    name: "Normal Catastrophic",
    isDangerZone: true,
    isSpike: false,
    initialAgi: 20,
    expectedAgi: 18,
    expectedCombo: 0,
    expectedHpLoss: 10,
  },
  {
    name: "Spike Catastrophic",
    isDangerZone: true,
    isSpike: true,
    initialAgi: 20,
    expectedAgi: 17,
    expectedCombo: 0,
    expectedHpLoss: 10,
  },
];

const dummyMathCustom = (isSpike) => ({
  generateProblem: () => ({
    prompt: "9 * 9",
    correctAnswer: "81",
    timeLimit: 30,
    isSpike: isSpike,
  }),
  checkAnswer: () => false,
  evaluateSubmission: ({ problem, rawInput }) => ({
    correct: false,
    rawInput: rawInput,
    isFastSolve: false,
  }),
});

decayTests.forEach((t) => {
  const eng = new CombatEngine({
    isSync: true,
    mathEngine: dummyMathCustom(t.isSpike),
    major: "KINES",
  });
  eng.startBattle("slacker_jock");
  eng.enemy.currentAv = 9999;
  eng.player.hp = 100;
  eng.player.shield = 0;
  eng.player.combo = 6;
  eng.player.agi = t.initialAgi;
  eng.state = "PLAYER_TURN";
  eng.remainingTurnSeconds = t.isDangerZone ? 2 : 25;
  eng.submitAnswer("wrong");

  assert.strictEqual(
    eng.player.agi,
    t.expectedAgi,
    `${t.name} decayed Agi from ${t.initialAgi} to ${t.expectedAgi}`,
  );
  assert.strictEqual(
    eng.player.combo,
    t.expectedCombo,
    `${t.name} combo matches expected ${t.expectedCombo}`,
  );
  assert.strictEqual(
    100 - eng.player.hp,
    t.expectedHpLoss,
    `${t.name} HP loss matches expected ${t.expectedHpLoss}`,
  );
});
console.log("Scaled Agility Decay matrix verified.");

console.log(
  "\n[Test 5] Turn Timeout Penalties (HP Bypass, Scaled Agi, Combo Wipe, Vuln)...",
);
const engineTimeoutNormal = new CombatEngine({
  isSync: true,
  mathEngine: dummyMathCustom(false),
  major: "KINES",
});
engineTimeoutNormal.startBattle("slacker_jock");
engineTimeoutNormal.enemy.currentAv = 9999;
engineTimeoutNormal.player.hp = 100;
engineTimeoutNormal.player.shield = 40;
engineTimeoutNormal.player.combo = 10;
engineTimeoutNormal.player.agi = 25;

let timeoutVuln = null;
engineTimeoutNormal.onPlayerBlunder = () => {
  const st = engineTimeoutNormal.player.statuses.find(
    (s) => s.type === "VULNERABLE",
  );
  if (st) timeoutVuln = { ...st };
};

engineTimeoutNormal.state = "PLAYER_TURN";
engineTimeoutNormal.handleTurnTimeout();

assert.strictEqual(
  engineTimeoutNormal.player.shield,
  30,
  "Timeout damage absorbed by shield (40 to 30)",
);
assert.strictEqual(
  engineTimeoutNormal.player.hp,
  100,
  "Timeout damage absorbed by shield leaves HP intact",
);
assert.strictEqual(
  engineTimeoutNormal.player.combo,
  0,
  "Timeout wiped combo to 0",
);
assert.strictEqual(
  engineTimeoutNormal.player.agi,
  23,
  "Normal timeout applied -2 Agility decay (25 to 23)",
);
assert.ok(timeoutVuln, "Timeout applied VULNERABLE status");
assert.strictEqual(timeoutVuln.value, 0.3, "Timeout VULNERABLE is 30%");
assert.strictEqual(timeoutVuln.duration, 1, "Timeout VULNERABLE is 1 turn");

const engineTimeoutSpike = new CombatEngine({
  isSync: true,
  mathEngine: dummyMathCustom(true),
  major: "KINES",
});
engineTimeoutSpike.startBattle("slacker_jock");
engineTimeoutSpike.enemy.currentAv = 9999;
engineTimeoutSpike.player.agi = 25;
engineTimeoutSpike.state = "PLAYER_TURN";
engineTimeoutSpike.handleTurnTimeout();

assert.strictEqual(
  engineTimeoutSpike.player.agi,
  22,
  "Spike timeout applied -3 Agility decay (25 to 22)",
);
console.log("Turn Timeout penalties verified.");

console.log("\n[Test 6] Adrenaline Pen Revive Hook on Lethal Blunder...");
const engineRevive = new CombatEngine({
  isSync: true,
  mathEngine: dummyMath,
  major: "KINES",
});
engineRevive.startBattle("slacker_jock");
engineRevive.player.ownedPerks.push("epic_adrenaline_pen");
engineRevive.enemy.currentAv = 9999;
engineRevive.player.hp = 8;
engineRevive.player.maxHp = 100;
engineRevive.player.shield = 0;

let stateNotified = false;
engineRevive.notifyState = () => {
  stateNotified = true;
};

engineRevive.state = "PLAYER_TURN";
engineRevive.remainingTurnSeconds = 2;
engineRevive.submitAnswer("wrong");

assert.strictEqual(
  engineRevive.player.adrenalinePenUsed,
  true,
  "Adrenaline pen marked as used",
);
assert.strictEqual(
  engineRevive.player.hp,
  20,
  "Player revived at 20% max HP (20 HP)",
);
assert.strictEqual(
  engineRevive.player.shield,
  40,
  "Player gained +40 Shield on emergency revive",
);
assert.strictEqual(
  stateNotified,
  true,
  "notifyState() was called immediately following revival",
);
assert.notStrictEqual(
  engineRevive.state,
  "DEFEAT",
  "Engine state is not DEFEAT after successful revival",
);
console.log("Adrenaline Pen revive hook verified.");

console.log("\n[Test 7] Epinephrine Surge 40% Max HP Revive Hook...");
const engineSurge = new CombatEngine({
  isSync: true,
  mathEngine: dummyMath,
  major: "KINES",
});
engineSurge.startBattle("slacker_jock");
engineSurge.player.ownedPerks.push(
  "epic_adrenaline_pen",
  "legendary_epinephrine_surge",
);
engineSurge.enemy.currentAv = 9999;
engineSurge.player.hp = 5;
engineSurge.player.maxHp = 100;
engineSurge.player.shield = 0;

engineSurge.state = "PLAYER_TURN";
engineSurge.remainingTurnSeconds = 2;
engineSurge.submitAnswer("wrong");

assert.strictEqual(
  engineSurge.player.hp,
  40,
  "Player revived at 40% max HP with Epinephrine Surge",
);
assert.strictEqual(
  engineSurge.player.shield,
  40,
  "Player gained 40 Shield with Epinephrine Surge",
);
console.log("Epinephrine Surge 40% revive hook verified.");

console.log("\n[Test 8] Canonical Defeat Transition on Lethal Blunder...");
const engineDefeat = new CombatEngine({
  isSync: true,
  mathEngine: dummyMath,
  major: "KINES",
});
engineDefeat.startBattle("slacker_jock");
engineDefeat.enemy.currentAv = 9999;
engineDefeat.player.hp = 6;
engineDefeat.player.maxHp = 100;
engineDefeat.player.shield = 0;

let defeatFired = false;
engineDefeat.onDefeat = () => {
  defeatFired = true;
};

engineDefeat.state = "PLAYER_TURN";
engineDefeat.remainingTurnSeconds = 2;
engineDefeat.submitAnswer("wrong");

assert.strictEqual(
  engineDefeat.player.hp,
  0,
  "Player HP dropped to 0 from 10 direct HP blunder damage",
);
assert.strictEqual(
  engineDefeat.state,
  "DEFEAT",
  "Engine transitioned cleanly to DEFEAT state",
);
console.log("Canonical Defeat transition verified.");

console.log(
  "\nALL BATCH P20 BLUNDER, VULNERABILITY, REVIVE & SAFEGUARD TESTS PASSED!",
);
