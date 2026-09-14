const assert = require("assert");
const fs = require("fs");

const ENEMIES_CATALOG = require("../static/js/data/enemies_catalog.js");
const CombatEngine = require("../static/js/combat_engine.js");

const battleCss = fs.readFileSync("static/css/battle.css", "utf8");
const globalCss = fs.readFileSync("static/css/global.css", "utf8");
const globalJs = fs.readFileSync("static/js/global.js", "utf8");
const combatEngineJs = fs.readFileSync("static/js/combat_engine.js", "utf8");
const geomJs = fs.readFileSync("static/js/render/geometry_factory.js", "utf8");

console.log("=== Testing 1: Catalog-Wide Enemy Combat Class Normalization ===");
const enemyKeys = Object.keys(ENEMIES_CATALOG);
assert(enemyKeys.length >= 40, "At least 40 enemies in ENEMIES_CATALOG");

const hybridBosses = new Set([
  "boss_pythagoras",
  "boss_newton",
  "boss_babbage",
  "boss_tesla",
  "boss_gauss",
  "boss_lovelace",
  "boss_euler",
  "boss_neumann",
  "boss_descartes",
  "boss_shannon",
  "boss_einstein",
  "boss_turing",
]);

for (const [k, e] of Object.entries(ENEMIES_CATALOG)) {
  assert(
    e.combatClass === "MELEE" ||
      e.combatClass === "RANGED" ||
      e.combatClass === "HYBRID",
    `Enemy ${k} must have valid combatClass`,
  );
  if (e.combatClass === "HYBRID") {
    assert(
      e.isBoss || e.isMiniBoss,
      `Enemy ${k} is HYBRID but not Boss/Miniboss! ONLY bosses/minibosses can be HYBRID`,
    );
    assert(
      hybridBosses.has(k),
      `Enemy ${k} must be in allowed hybridBosses list`,
    );
  } else {
    assert(
      e.combatClass === "MELEE" || e.combatClass === "RANGED",
      `Enemy ${k} must be strictly MELEE or RANGED`,
    );
  }

  for (const intent of e.intents || []) {
    if (intent.type.startsWith("ATTACK") || intent.type === "SIPHON_HP") {
      assert(
        intent.attackStyle === "MELEE" || intent.attackStyle === "RANGED",
        `Enemy ${k} intent ${intent.label} must have attackStyle MELEE or RANGED`,
      );
      if (e.combatClass === "MELEE") {
        assert(
          intent.attackStyle === "MELEE",
          `Melee enemy ${k} intent ${intent.label} must be MELEE`,
        );
      }
    }
  }
}

const slackerJock = ENEMIES_CATALOG.slacker_jock;
assert.strictEqual(slackerJock.combatClass, "MELEE");
assert(
  !JSON.stringify(slackerJock.intents).includes("wand"),
  "Slacker Jock must not shoot wand projectiles",
);

console.log("=== Testing 2: CombatEngine Stats Initialization ===");
const engine = new CombatEngine({
  isSync: true,
  mathEngine: {
    generateProblem: () => ({ prompt: "1+1", correctAnswer: 2 }),
  },
});
assert.strictEqual(engine.player.def, 0);
assert.strictEqual(engine.player.res, 0);
assert.strictEqual(engine.player.pen, 0);

engine.startBattle("slacker_jock");
assert(engine.enemy !== null);
assert.strictEqual(typeof engine.enemy.def, "number");
assert.strictEqual(typeof engine.enemy.res, "number");
assert.strictEqual(typeof engine.enemy.pen, "number");
assert.strictEqual(engine.enemy.combatClass, "MELEE");
assert.strictEqual(engine.enemy.attackStyle, "MELEE");

console.log("=== Testing 3: Mitigation Curve & Zero-Division Guards ===");
const targetDummy = {
  name: "Dummy",
  hp: 100,
  maxHp: 100,
  def: 0,
  res: 0,
  pen: 0,
  shield: 0,
  statuses: [],
};
const attackerDummy = { name: "Attacker", pen: 0, statuses: [] };

engine.applyDamageTo(
  targetDummy,
  100,
  CombatEngine.DAMAGE_TYPES.PHYSICAL,
  attackerDummy,
);
assert.strictEqual(targetDummy.hp, 0, "0 DEF = 100% damage passes through");

targetDummy.hp = 100;
targetDummy.def = 100;
attackerDummy.pen = 0;
engine.applyDamageTo(
  targetDummy,
  100,
  CombatEngine.DAMAGE_TYPES.PHYSICAL,
  attackerDummy,
);
assert.strictEqual(
  targetDummy.hp,
  50,
  "100 DEF, 0 PEN = 50% damage mitigated (50 taken)",
);

targetDummy.hp = 100;
targetDummy.def = 100;
attackerDummy.pen = 100;
engine.applyDamageTo(
  targetDummy,
  100,
  CombatEngine.DAMAGE_TYPES.PHYSICAL,
  attackerDummy,
);
assert.strictEqual(
  targetDummy.hp,
  33,
  "100 DEF, 100 PEN = stat_after_pen is 50, mitigationMult is 0.6667 (67 taken)",
);

targetDummy.hp = 100;
targetDummy.def = 100000;
attackerDummy.pen = 0;
engine.applyDamageTo(
  targetDummy,
  100,
  CombatEngine.DAMAGE_TYPES.PHYSICAL,
  attackerDummy,
);
assert.strictEqual(
  targetDummy.hp,
  95,
  "Extreme DEF capped at 95% max mitigation (5% damage passes)",
);

console.log("=== Testing 4: PEN Never Reduces Shields ===");
targetDummy.hp = 100;
targetDummy.def = 50;
targetDummy.shield = 30;
attackerDummy.pen = 0;
engine.applyDamageTo(
  targetDummy,
  50,
  CombatEngine.DAMAGE_TYPES.PHYSICAL,
  attackerDummy,
);
assert.strictEqual(
  targetDummy.shield,
  0,
  "Shield absorbed 30 of the mitigated damage",
);
assert.strictEqual(
  targetDummy.hp,
  97,
  "33 mitigated - 30 shield = 3 unblocked to HP",
);

targetDummy.hp = 100;
targetDummy.def = 0;
targetDummy.shield = 50;
attackerDummy.pen = 1000;
engine.applyDamageTo(
  targetDummy,
  50,
  CombatEngine.DAMAGE_TYPES.PHYSICAL,
  attackerDummy,
);
assert.strictEqual(
  targetDummy.shield,
  0,
  "Shield absorbed full 50 damage despite 1000 PEN",
);
assert.strictEqual(
  targetDummy.hp,
  100,
  "HP untouched because shield fully absorbed",
);

console.log("=== Testing 5: TRUE Damage Bypasses DEF/RES and Shields ===");
targetDummy.hp = 100;
targetDummy.def = 500;
targetDummy.shield = 50;
engine.applyDamageTo(
  targetDummy,
  40,
  CombatEngine.DAMAGE_TYPES.TRUE,
  attackerDummy,
);
assert.strictEqual(
  targetDummy.shield,
  50,
  "TRUE damage bypassed shield completely (shield remains 50)",
);
assert.strictEqual(
  targetDummy.hp,
  60,
  "TRUE damage directly subtracted 40 HP with zero mitigation",
);

console.log(
  "=== Testing 6: Lifesteal / Drain Shield Isolation & Shatter Leech ===",
);
engine.player.hp = 50;
engine.player.maxHp = 100;
engine.player.lifesteal = 0.2;
engine.enemy.hp = 100;
engine.enemy.shield = 50;
engine.enemy.def = 0;

engine.applyDamageTo(
  engine.enemy,
  50,
  CombatEngine.DAMAGE_TYPES.PHYSICAL,
  engine.player,
);
assert.strictEqual(
  engine.player.hp,
  55,
  "50 damage absorbed by 50 shield = 0 unblocked HP damage, but shield cracked to 0 awards +5 HP Shatter Leech!",
);

engine.player.hp = 50;
engine.enemy.hp = 100;
engine.enemy.shield = 0;
engine.applyDamageTo(
  engine.enemy,
  50,
  CombatEngine.DAMAGE_TYPES.PHYSICAL,
  engine.player,
);
assert.strictEqual(
  engine.player.hp,
  60,
  "50 unblocked HP damage with 20% lifesteal awards +10 HP (no shatter leech since prevShield was 0)",
);

console.log(
  "=== Testing 7: Buff Normalization (applyStatus & processStatuses) ===",
);
engine.player.statuses = [];
engine.applyStatus(engine.player, { type: "FORTIFY", value: 25, duration: 2 });
assert.strictEqual(engine.player.statuses.length, 1);
assert.strictEqual(engine.player.statuses[0].isBuff, true);
assert.strictEqual(engine.player.statuses[0].value, 25);
assert.strictEqual(engine.player.statuses[0].duration, 2);

engine.applyStatus(engine.player, { type: "FORTIFY", value: 40, duration: 3 });
assert.strictEqual(
  engine.player.statuses.length,
  1,
  "Refreshed existing FORTIFY buff rather than duplicating",
);
assert.strictEqual(engine.player.statuses[0].value, 40);
assert.strictEqual(engine.player.statuses[0].duration, 3);

engine.processStatuses(engine.player, "Player");
assert.strictEqual(engine.player.statuses[0].duration, 2);
engine.processStatuses(engine.player, "Player");
assert.strictEqual(engine.player.statuses[0].duration, 1);
engine.processStatuses(engine.player, "Player");
assert.strictEqual(
  engine.player.statuses.length,
  0,
  "Expired and pruned FORTIFY buff",
);

console.log("=== Testing 8: Agi Dodge Curve Dual-Site Parity ===");
function calcEngineDodge(agi, hasAntiGlare, hasCrammerLowHp) {
  const pipDodge = agi <= 5 ? agi * 0.04 : 0.2 + (agi - 5) * 0.02;
  let perkDodge = hasAntiGlare ? 0.08 : 0;
  if (hasCrammerLowHp) perkDodge += 0.15;
  let buffDodge = 0;
  return Math.min(0.55, pipDodge + perkDodge + buffDodge);
}

assert.strictEqual(Math.round(calcEngineDodge(0, false, false) * 100), 0);
assert.strictEqual(Math.round(calcEngineDodge(1, false, false) * 100), 4);
assert.strictEqual(Math.round(calcEngineDodge(5, false, false) * 100), 20);
assert.strictEqual(Math.round(calcEngineDodge(6, false, false) * 100), 22);
assert.strictEqual(Math.round(calcEngineDodge(10, false, false) * 100), 30);
assert.strictEqual(Math.round(calcEngineDodge(10, true, false) * 100), 38);
assert.strictEqual(Math.round(calcEngineDodge(10, true, true) * 100), 53);

assert(
  globalJs.includes(
    "pipDodge = agi <= 5 ? agi * 0.04 : 0.2 + (agi - 5) * 0.02",
  ),
  "global.js syncs agi dodge curve",
);
assert(
  combatEngineJs.includes(
    "pipDodge = agi <= 5 ? agi * 0.04 : 0.2 + (agi - 5) * 0.02",
  ),
  "combat_engine.js syncs agi dodge curve",
);

console.log("=== Testing 9: Kinetic Animation & CSS Assertions ===");
assert(
  !battleCss.includes(
    "translate3d(calc(var(--rush-dist, 270px) * 0.45), -20px, 0)",
  ),
  "playerMeleeRush has no -20px flying Y translation",
);
assert(
  !battleCss.includes(
    "translate3d(calc(var(--rush-dist, -550px) * 0.45), -20px, 0)",
  ),
  "enemyMeleeRushAnim has no -20px flying Y translation",
);
assert(
  battleCss.includes(".combat-log-entry"),
  "battle.css has .combat-log-entry styling",
);
assert(
  battleCss.includes(".agi-pip.filled.tier2"),
  "battle.css has .agi-pip.filled.tier2 styling",
);

assert(
  globalCss.includes("white-space: normal;"),
  "global.css allows caption wrapping",
);
assert(
  globalCss.includes("#presetCaption"),
  "global.css styles #presetCaption",
);
assert(
  globalCss.includes("#pausePresetCaption"),
  "global.css styles #pausePresetCaption",
);

console.log("=== Testing 10: Combat Feed Fallback & Dynamic Listeners ===");
assert(
  globalJs.includes("dom.combatLogContainer ||"),
  "global.js has container fallback in addCombatLogEntry",
);
assert(
  globalJs.includes("updatePresetCaption"),
  "global.js defines updatePresetCaption",
);
assert(
  globalJs.includes(".preset-pill-btn"),
  "global.js binds .preset-pill-btn elements",
);

console.log("=== Testing 11: Status SVG Icons in geometry_factory.js ===");
assert(geomJs.includes("EMPOWER:"), "geometry_factory.js has EMPOWER icon");
assert(geomJs.includes("FORTIFY:"), "geometry_factory.js has FORTIFY icon");
assert(geomJs.includes("WARD:"), "geometry_factory.js has WARD icon");
assert(geomJs.includes("PIERCE:"), "geometry_factory.js has PIERCE icon");

console.log("\nALL P12 AUTOMATED TESTS PASSED SUCCESSFULLY!\n");
process.exit(0);
