const assert = require("assert");
const fs = require("fs");

console.log("Starting P10 automated test suite...");

const SFXSynth = require("../static/js/audio/sfx_synth.js");
const sfx = new SFXSynth();
assert.strictEqual(
  typeof sfx.playEncounterStinger,
  "function",
  "playEncounterStinger should exist",
);
assert.strictEqual(
  typeof sfx.playTrickClick,
  "function",
  "playTrickClick should exist",
);
assert.strictEqual(
  typeof sfx.playShieldBreak,
  "function",
  "playShieldBreak should exist",
);
console.log("PASSED: SFXSynth methods verified.");

const ENEMY_DIALOGUE_CATALOG = require("../static/js/data/enemy_dialogue_catalog.js");
assert.ok(
  ENEMY_DIALOGUE_CATALOG.generic &&
    Array.isArray(ENEMY_DIALOGUE_CATALOG.generic.intro),
  "generic.intro should exist",
);
assert.ok(
  ENEMY_DIALOGUE_CATALOG.generic.intro.length >= 4,
  "generic.intro should have multiple lines",
);

const bossKeys = [
  "boss_pythagoras",
  "boss_newton",
  "boss_gauss",
  "boss_einstein",
  "boss_babbage",
  "boss_tesla",
  "boss_lovelace",
  "boss_turing",
];
for (const bk of bossKeys) {
  assert.ok(
    ENEMY_DIALOGUE_CATALOG.bosses[bk] &&
      Array.isArray(ENEMY_DIALOGUE_CATALOG.bosses[bk].intro),
    `${bk}.intro should exist`,
  );
  assert.ok(
    ENEMY_DIALOGUE_CATALOG.bosses[bk].intro.length >= 2,
    `${bk}.intro should have intro dialogue`,
  );
}
console.log(
  "PASSED: Enemy dialogue catalog verified for all 8 bosses and generic.",
);

const GeometryFactory = require("../static/js/render/geometry_factory.js");
const statusTypes = [
  "BURN",
  "BLEED",
  "POISON",
  "SLOW",
  "WEAK",
  "VULNERABLE",
  "SLEEP",
  "STUN",
  "SHIELD",
  "HASTE",
];
for (const st of statusTypes) {
  const svg = GeometryFactory.renderStatusSvg(st, 24);
  assert.ok(svg.includes("<svg"), `SVG for ${st} should be valid SVG`);
  assert.ok(
    !svg.includes("<animate"),
    `SVG for ${st} must not contain <animate> tags`,
  );
  assert.ok(
    !svg.includes("<animateTransform"),
    `SVG for ${st} must not contain <animateTransform> tags`,
  );
  assert.ok(!svg.includes("http://"), `SVG for ${st} must not contain http://`);
}
console.log(
  "PASSED: GeometryFactory status SVGs verified clean of animation tags.",
);

const CombatEngine = require("../static/js/combat_engine.js");

let bossEncounterFired = false;
let bossEncounterData = null;
let shieldBreakFired = false;
let shieldBreakTarget = null;

const engine = new CombatEngine({
  onBossEncounter: (data) => {
    bossEncounterFired = true;
    bossEncounterData = data;
  },
  onShieldBreak: (target) => {
    shieldBreakFired = true;
    shieldBreakTarget = target;
  },
});

assert.ok(engine, "CombatEngine should instantiate");

engine.enemy = {
  id: "test_boss",
  name: "Test Titan",
  isBoss: true,
  tier: "BOSS",
  hp: 200,
  maxHp: 200,
  shield: 30,
  maxShield: 30,
  atk: 20,
  spd: 100,
  av: 50,
  statuses: [],
  intentsPool: [
    {
      type: "ATTACK",
      damageType: "PHYSICAL",
      value: 25,
      label: "Charged Blast",
      chargeTurns: 2,
      turnsRemaining: 2,
    },
  ],
};
engine.round = 10;
engine.startBattle();

assert.ok(
  bossEncounterFired,
  "onBossEncounter should fire on round 10 or boss tier",
);
assert.ok(bossEncounterData, "bossEncounterData should be populated");
assert.ok(bossEncounterData.name, "bossEncounterData name should exist");
assert.ok(
  bossEncounterData.tierCategory,
  "bossEncounterData tierCategory should exist",
);
console.log("PASSED: Boss encounter hook verified.");

const chargedIntent = {
  type: "ATTACK",
  damageType: "PHYSICAL",
  value: 30,
  label: "Grand Finale",
  chargeTurns: 2,
  turnsRemaining: 2,
};
engine.enemy.currentIntent = chargedIntent;
engine.executeEnemyTurn();
assert.strictEqual(
  chargedIntent.turnsRemaining,
  1,
  "Multi-turn telegraphed attack should decrement turnsRemaining",
);
console.log("PASSED: Multi-turn telegraph countdown verified.");

engine.enemy.shield = 20;
engine.applyDamageTo(engine.enemy, 25, "PHYSICAL");
assert.strictEqual(engine.enemy.shield, 0, "Enemy shield should be 0");
assert.ok(
  shieldBreakFired,
  "onShieldBreak should fire when shield reaches 0 from >0",
);
assert.strictEqual(
  String(shieldBreakTarget).toLowerCase(),
  "enemy",
  "Target should be enemy",
);
console.log("PASSED: Shield break hook verified.");

const origRandom = Math.random;
Math.random = () => 0.01;
engine.player.agi = 5;
let castSpellData = null;
engine.onEnemySpellCast = (spell) => {
  castSpellData = spell;
};
const attackIntent = {
  type: "ATTACK",
  damageType: "PHYSICAL",
  value: 15,
  label: "Normal Strike",
};
const mockSpell = {
  isBlunder: false,
  isCrit: false,
  equation: "2 + 2 = 4",
  text: "2 + 2 = 4",
};
engine.resolveEnemyIntent(attackIntent, mockSpell);
Math.random = origRandom;
assert.ok(castSpellData, "onEnemySpellCast should have been triggered");
assert.strictEqual(
  castSpellData.isDodged,
  true,
  "isDodged pre-calculated flag must be true when dodge check passes",
);
console.log(
  "PASSED: Evasion pre-cast determination and event plumbing verified.",
);

const battleCss = fs.readFileSync("static/css/battle.css", "utf-8");
assert.ok(
  battleCss.includes(".combat-feed-container"),
  "battle.css must include .combat-feed-container",
);
assert.ok(
  battleCss.includes(
    "statusBadgePop 0.2s cubic-bezier(0.16, 1, 0.3, 1) 1 forwards !important;",
  ),
  "status badge pop must have !important",
);
assert.ok(
  battleCss.includes(".intent-timer-badge"),
  "battle.css must include .intent-timer-badge",
);
assert.ok(
  battleCss.includes(".boss-encounter-overlay"),
  "battle.css must include .boss-encounter-overlay",
);
assert.ok(
  battleCss.includes(".spike-impact-frame-flash"),
  "battle.css must include .spike-impact-frame-flash",
);
console.log("PASSED: battle.css styles verified.");

console.log("ALL P10 COMBAT JUICE TESTS PASSED SUCCESSFULLY!");
process.exit(0);
