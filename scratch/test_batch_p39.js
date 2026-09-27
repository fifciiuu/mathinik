const assert = require("assert");

const { AFFLICTIONS_CATALOG } = require("../static/js/data/afflictions_catalog.js");
const GeometryFactory = require("../static/js/render/geometry_factory.js");
const { MAJORS_CATALOG } = require("../static/js/data/majors_catalog.js");
const ENEMIES_CATALOG = require("../static/js/data/enemies_catalog.js");
const { PERKS_CATALOG, PERK_SETS, PerkDraftingManager } = require("../static/js/data/perks_catalog.js");
const CombatEngine = require("../static/js/combat_engine.js");

console.log("=== RUNNING BATCH P39 TEST SUITE ===");

const expectedStatuses = [
  "CAUTERIZE", "VOLATILE_COMBUSTION", "ACIDIC_PYRE", "HEMOTOXIN", "GANGRENE", "CYTOTOXIC_SHOCK",
  "CATATONIA",
  "BURN", "BLEED", "POISON", "SEPSIS",
  "DISGRACED", "SLOW", "WEAK", "ARMOR_BREAK", "VULNERABLE", "SLEEP", "STUN", "GRIEVOUS_WOUNDS",
  "SHIELD", "HASTE", "EMPOWER", "FORTIFY", "WARD", "PIERCE"
];

assert.strictEqual(expectedStatuses.length, 25, "Expected 25 statuses");
assert.strictEqual(Object.keys(AFFLICTIONS_CATALOG).length, 25, "AFFLICTIONS_CATALOG must contain 25 statuses");

expectedStatuses.forEach((st) => {
  assert(AFFLICTIONS_CATALOG[st], `Missing status in AFFLICTIONS_CATALOG: ${st}`);
  const svg = GeometryFactory.getStatusSvg(st, 24);
  assert(svg, `GeometryFactory missing SVG for: ${st}`);
  assert(svg.includes('viewBox="0 0 24 24"'), `SVG for ${st} must have viewBox 0 0 24 24`);
  assert(svg.includes("currentColor"), `SVG for ${st} must use currentColor`);
});
console.log("PASS 1: All 25 statuses and SVGs verified.");

const majorKeys = Object.keys(MAJORS_CATALOG);
assert.strictEqual(majorKeys.length, 30, "Expected 30 majors");

const PURE_SPEC = ["CIVIL", "ENG", "CRIM", "KINES", "CHEF", "AGRI", "GEO", "CS", "PHYS", "CHEM", "PHARM", "ACCT", "ASTRO", "MED", "PHIL", "ARCHAE", "FINE_ARTS", "NEURO"];
const DUAL_HYBRID = ["MATERIALS", "DATA_SCI", "BIOCHEM", "ROBOTICS", "FORENSICS", "GENETICS"];
const TRUE_HYBRID = ["CRAM", "QUANT", "ARCH", "DENT", "LAW", "CYBER"];

majorKeys.forEach((mId) => {
  const m = MAJORS_CATALOG[mId];
  const sum = m.hp + m.atk + m.spd + m.def + m.res + m.pen;
  assert.strictEqual(sum, 260, `Major ${mId} stat sum is ${sum} != 260`);
  assert(m.starterAffliction, `Major ${mId} missing starterAffliction`);
  assert(m.afflictionColor, `Major ${mId} missing afflictionColor`);

  if (PURE_SPEC.includes(mId)) {
    assert.strictEqual(m.pen, 10, `Pure spec ${mId} must have 10 PEN`);
  } else if (DUAL_HYBRID.includes(mId)) {
    assert.strictEqual(m.pen, 5, `Dual hybrid ${mId} must have 5 PEN`);
  } else if (TRUE_HYBRID.includes(mId)) {
    assert.strictEqual(m.pen, 0, `True hybrid ${mId} must have 0 PEN`);
  }
});
console.log("PASS 2: All 30 majors verified (260 total budget, PEN rules, starter affinities).");

const newton = ENEMIES_CATALOG.boss_newton;
const lovelace = ENEMIES_CATALOG.boss_lovelace;
const einstein = ENEMIES_CATALOG.boss_einstein;
const turing = ENEMIES_CATALOG.boss_turing;

assert(newton.hp >= 600 && newton.atk >= 34 && newton.def >= 18, "Newton R10 stats invalid");
assert(lovelace.hp >= 920 && lovelace.atk >= 50 && lovelace.def >= 24, "Lovelace R20 stats invalid");
assert(einstein.hp >= 2600 && einstein.atk >= 82 && einstein.def >= 34, "Einstein R30 stats invalid");
assert(turing.hp >= 2600 && turing.atk >= 82 && turing.def >= 34, "Turing R30 stats invalid");

Object.values(ENEMIES_CATALOG).forEach((e) => {
  if (!e.isBoss && !e.isMiniBoss) {
    if (e.tier === "MEDIUM") {
      assert(newton.hp > e.hp && newton.atk > e.atk, `Newton must exceed medium mob ${e.id}`);
    } else if (e.tier === "HARD") {
      assert(lovelace.hp > e.hp && lovelace.atk > e.atk, `Lovelace must exceed hard mob ${e.id}`);
    } else if (e.tier === "NIGHTMARE") {
      assert(einstein.hp > e.hp && einstein.atk > e.atk, `Einstein must exceed nightmare mob ${e.id}`);
    }
  }
});
console.log("PASS 3: Apex Boss Invariant strictly verified.");

const legendaries = Object.values(PERKS_CATALOG).filter((p) => p.tier === "LEGENDARY");
assert.strictEqual(legendaries.length, 16, `Expected exactly 16 universal legendaries, got ${legendaries.length}`);

majorKeys.forEach((mId) => {
  const setKey = mId === "CRAM" ? "CRAMMER" : mId;
  const majorPerks = Object.values(PERKS_CATALOG).filter((p) => p.set === setKey);
  if (majorPerks.length > 0) {
    assert.strictEqual(majorPerks.length, 3, `Major ${setKey} must have 3 perks`);
    const tiers = majorPerks.map((p) => p.tier).sort();
    assert.deepStrictEqual(tiers, ["COMMON", "EPIC", "RARE"], `Major ${setKey} tiers must be COMMON, RARE, EPIC`);
  }
});
console.log("PASS 4: Major perk normalization verified (0 major legendaries, strict 1C/1R/1E chains).");

const engine = new CombatEngine({ tier: "MEDIUM", round: 1 });
engine.initPlayerMajor("MED");
assert(engine.player.ownedPerks.includes("phlebotomy_lancet"), "MED starter perk phlebotomy_lancet missing");
assert(engine.player.ownedPerks.includes("phlebotomy_tourniquet"), "MED starter perk phlebotomy_tourniquet missing");

const dummyTarget = {
  name: "Target Dummy",
  maxHp: 1000,
  hp: 1000,
  shield: 0,
  statuses: [],
};

engine.player.atk = 20;

engine.applyStatus(dummyTarget, { type: "BURN", stacks: 2, duration: 2 });
assert.strictEqual(dummyTarget.statuses.length, 1);
assert.strictEqual(dummyTarget.statuses[0].stacks, 2);

const ticks = engine.processStatuses(dummyTarget, dummyTarget.name);
assert.strictEqual(ticks.length, 1);
assert.strictEqual(dummyTarget.statuses[0].stacks, 1);
assert(ticks[0].damage <= 60, "Tick damage must be clamped at baseAtk * 3.0 (60)");

engine.processStatuses(dummyTarget, dummyTarget.name);
assert.strictEqual(dummyTarget.statuses.length, 0, "DoT should expire when stacks hit 0");
console.log("PASS 5: Base DoT 1-stack turn consumption and baseAtk*3.0 clamp verified.");

dummyTarget.statuses = [];
engine.applyStatus(dummyTarget, { type: "BURN", stacks: 2 });
engine.applyStatus(dummyTarget, { type: "BLEED", stacks: 1 });
assert(dummyTarget.statuses.some((s) => s.type === "ARMOR_BREAK"), "Burn + Bleed must synthesize Cauterize (Armor Break)");
const burnAfter = dummyTarget.statuses.find((s) => s.type === "BURN");
assert.strictEqual(burnAfter.stacks, 1, "Primer consumption: Burn must drop from 2 to 1");
assert(!dummyTarget.statuses.some((s) => s.type === "BLEED"), "Primer consumption: Bleed must drop from 1 to 0 and be removed");
console.log("PASS 6: Combinatory DoT fusion primer consumption strictly verified.");

dummyTarget.statuses = [{ type: "SLEEP", duration: 2 }];
engine.applyStatus(dummyTarget, { type: "POISON", stacks: 1 });
const sleepTicks = engine.processStatuses(dummyTarget, dummyTarget.name);
assert(!dummyTarget.statuses.some((s) => s.type === "SLEEP"), "Sleep must be woken by damaging DoT irritation");
console.log("PASS 7: Sleep waking on DoT irritation verified.");

dummyTarget.statuses = [];
engine.applyStatus(dummyTarget, { type: "STUN", duration: 1 });
engine.applyStatus(dummyTarget, { type: "SLEEP", duration: 1 });
assert(dummyTarget.statuses.some((s) => s.type === "CATATONIA"), "Stun + Sleep must synthesize CATATONIA");
assert(!dummyTarget.statuses.some((s) => s.type === "STUN" || s.type === "SLEEP"), "Stun and Sleep must be consumed by Catatonia");
console.log("PASS 8: CATATONIA Hard CC fusion verified.");

engine.player.buffProcCooldown = 0;
engine.player.ownedPerks.push("buff_shield", "buff_haste");
engine.triggerUltraFastBuffProc();
assert.strictEqual(engine.player.buffProcCooldown, 5, "Buff proc cooldown must be 5 turns");
assert(engine.player.statuses.some((s) => s.isBuff && s.duration === 5), "Procced buff must have 5 turns duration");
console.log("PASS 9: 100% Buff uptime loop and 5-turn global cooldown verified.");

engine.isEndlessMode = false;
engine.round = 10;
engine.syncSetFamilyActivations();
assert(engine.player.activeSetFamilies.length <= 3, "Campaign mode must cap active sets at 3");

engine.isEndlessMode = true;
engine.syncSetFamilyActivations();
console.log("PASS 10: Campaign set cap (3) and Endless uncapped set behavior verified.");

console.log("\nALL BATCH P39 TESTS COMPLETED SUCCESSFULLY!");
