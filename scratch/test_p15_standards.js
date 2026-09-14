const assert = require("assert");
const fs = require("fs");
const path = require("path");

console.log("=== BATCH P15 TEST SUITE ===");

// 1. STANDARD_RUN_LENGTH
console.log("\n[Test 1] Checking STANDARD_RUN_LENGTH in combat_engine.js...");
const CombatEngine = require("../static/js/combat_engine.js");
assert.strictEqual(CombatEngine.STANDARD_RUN_LENGTH, 30, "STANDARD_RUN_LENGTH must be 30");

// 2. Terminology Normalization
console.log("\n[Test 2] Checking terminology normalization across files...");
const globalJs = fs.readFileSync(path.join(__dirname, "../static/js/global.js"), "utf8");
assert.ok(!globalJs.includes("floor_reached: roundVal"), "floor_reached key must not be sent in global.js run record payload");

const profileHtml = fs.readFileSync(path.join(__dirname, "../templates/profile.html"), "utf8");
assert.ok(!profileHtml.includes("stats.player.highest_floor"), "profile.html must not read highest_floor");
assert.ok(!profileHtml.includes("r.floor_reached"), "profile.html must not read r.floor_reached");

const battleHtml = fs.readFileSync(path.join(__dirname, "../templates/battle.html"), "utf8");
assert.ok(battleHtml.includes('id="roundBadge"'), "roundBadge must be present");
assert.ok(battleHtml.includes("badge-round"), "badge-round class must be present");

const appPy = fs.readFileSync(path.join(__dirname, "../app.py"), "utf8");
assert.ok(appPy.includes("round_reached"), "app.py must process round_reached");
assert.ok(appPy.includes("floor_reached"), "app.py must keep fallback for floor_reached");

const perksJs = fs.readFileSync(path.join(__dirname, "../static/js/data/perks_catalog.js"), "utf8");
assert.ok(perksJs.includes("roundNumber = 1"), "perks_catalog.js should use roundNumber");

// 3. Rosters Completeness (30 rounds each)
console.log("\n[Test 3] Checking 30-round rosters...");
const engine = new CombatEngine({ isSync: true });
const expectedOverworldTitans = {
  5: "boss_pythagoras",
  10: "boss_newton",
  15: "boss_gauss",
  20: "boss_euler",
  25: "boss_descartes",
  30: "boss_einstein",
};
const expectedNethercoreTitans = {
  5: "boss_babbage",
  10: "boss_tesla",
  15: "boss_lovelace",
  20: "boss_neumann",
  25: "boss_shannon",
  30: "boss_turing",
};

for (let r = 1; r <= 30; r++) {
  const ow = engine.selectEnemyForRound(r, "OVERWORLD");
  const nc = engine.selectEnemyForRound(r, "NETHERCORE");
  assert.ok(ow, `Overworld round ${r} must have an enemy`);
  assert.ok(nc, `Nethercore round ${r} must have an enemy`);

  if (expectedOverworldTitans[r]) {
    assert.strictEqual(ow, expectedOverworldTitans[r], `Overworld R${r} must be ${expectedOverworldTitans[r]}`);
  }
  if (expectedNethercoreTitans[r]) {
    assert.strictEqual(nc, expectedNethercoreTitans[r], `Nethercore R${r} must be ${expectedNethercoreTitans[r]}`);
  }
}
console.log("30-round rosters verified for both Overworld and Nethercore.");

// 4. Boss Scaling and Combat Classes
console.log("\n[Test 4] Checking boss scaling and hybrid classes in ENEMIES_CATALOG...");
const ENEMIES_CATALOG = require("../static/js/data/enemies_catalog.js");
assert.strictEqual(Object.keys(ENEMIES_CATALOG).length, 64, "ENEMIES_CATALOG must have exactly 64 entries");

const allTitanIds = [
  "boss_pythagoras", "boss_babbage", "boss_newton", "boss_tesla",
  "boss_gauss", "boss_lovelace", "boss_euler", "boss_neumann",
  "boss_descartes", "boss_shannon", "boss_einstein", "boss_turing",
];

const miniIds = ["boss_pythagoras", "boss_babbage", "boss_gauss", "boss_lovelace", "boss_descartes", "boss_shannon"];
const majorBossIds = ["boss_newton", "boss_tesla", "boss_euler", "boss_neumann", "boss_einstein", "boss_turing"];

allTitanIds.forEach(id => {
  const e = ENEMIES_CATALOG[id];
  assert.ok(e, `Titan ${id} must exist in catalog`);
  assert.strictEqual(e.combatClass, "HYBRID", `Titan ${id} combatClass must be HYBRID`);
  assert.strictEqual(e.attackStyle, "HYBRID", `Titan ${id} attackStyle must be HYBRID`);

  const types = new Set(e.intents.map(i => i.damageType).filter(Boolean));
  if (miniIds.includes(id)) {
    assert.ok(types.size <= 2, `Miniboss ${id} must have at most 2 damage types, found: ${[...types]}`);
    assert.ok(!types.has("TRUE"), `Miniboss ${id} must not have TRUE damage type`);
  } else {
    assert.ok(types.size <= 3, `Boss ${id} must have at most 3 damage types, found: ${[...types]}`);
  }
});

assert.strictEqual(ENEMIES_CATALOG.boss_euler.hp, 1450, "Euler HP must be 1450");
assert.strictEqual(ENEMIES_CATALOG.boss_neumann.hp, 1500, "Von Neumann HP must be 1500");
assert.strictEqual(ENEMIES_CATALOG.boss_descartes.hp, 1050, "Descartes HP must be 1050");
assert.strictEqual(ENEMIES_CATALOG.boss_shannon.hp, 1100, "Shannon HP must be 1100");
assert.strictEqual(ENEMIES_CATALOG.boss_einstein.hp, 2400, "Einstein HP must be 2400");
assert.strictEqual(ENEMIES_CATALOG.boss_turing.hp, 2500, "Turing HP must be 2500");

// Check 16 Commons are pure class and composureStacks = 1
const newCommonIds = [
  "stochastic_analyst", "differential_manifold", "abstract_algebraist", "spectral_theorist",
  "fourier_transformer", "complex_analyst", "hyperbolic_geometer", "provost_chancellor",
  "distributed_consensus_node", "crypto_hash_miner", "kernel_panic_warden", "pipeline_hazard_spectre",
  "quantum_entangler", "garbage_collector_daemon", "zero_day_infiltrator", "monolithic_kernel_titan",
];

newCommonIds.forEach(id => {
  const e = ENEMIES_CATALOG[id];
  assert.ok(e, `Common ${id} must exist in catalog`);
  assert.ok(e.combatClass === "MELEE" || e.combatClass === "RANGED", `Common ${id} must be pure MELEE or RANGED`);
  assert.strictEqual(e.composureStacks, 1, `Common ${id} must have composureStacks = 1`);
});
console.log("Titans and Commons verified.");

// 5. Relics & Agi Overdrive
console.log("\n[Test 5] Checking relics catalog and mechanics...");
const { RELICS_CATALOG, BOSS_TO_RELIC_MAP } = require("../static/js/data/relics_catalog.js");

assert.strictEqual(BOSS_TO_RELIC_MAP.boss_euler, "relic_kinetic_overdrive", "Euler must map to relic_kinetic_overdrive");
assert.strictEqual(BOSS_TO_RELIC_MAP.boss_neumann, "relic_neumann_quantum_core", "Neumann must map to relic_neumann_quantum_core");
assert.strictEqual(RELICS_CATALOG.relic_kinetic_overdrive.round, 20, "Overdrive relic must be round 20");
assert.strictEqual(RELICS_CATALOG.relic_neumann_quantum_core.round, 20, "Quantum core relic must be round 20");
assert.strictEqual(RELICS_CATALOG.relic_einstein_spacetime_warp.round, 30, "Einstein relic must be round 30");
assert.strictEqual(RELICS_CATALOG.relic_turing_halting_oracle.round, 30, "Turing relic must be round 30");

// Test Kinetic Overdrive in CombatEngine (Agi cap 10 and composure bonus)
const eng1 = new CombatEngine({ isSync: true });
eng1.enemy = { hp: 100, maxHp: 100, composure: { maxStacks: 2, currentStackIndex: 2, maxStackValue: 100, currentStackValue: 100 } };
eng1.currentProblem = { prompt: "1 + 1", correctAnswer: 2 };
eng1.finishPlayerTurn = () => {};
eng1.player.agi = 5;
eng1.handleCorrectAnswer({ isFastSolve: true });
assert.strictEqual(eng1.player.agi, 5, "Without relic, Agi cap must remain 5");

eng1.player.relics.push("relic_kinetic_overdrive");
eng1.handleCorrectAnswer({ isFastSolve: true });
assert.strictEqual(eng1.player.agi, 6, "With relic_kinetic_overdrive, Agi must increment past 5");

// Test Stored AV Shield with relic_neumann_quantum_core
const eng2 = new CombatEngine({ isSync: true });
eng2.enemy = { hp: 100, maxHp: 100, currentAv: 50, spd: 100 };
eng2.mathEngine = { generateProblem: () => ({ prompt: "1+1", correctAnswer: 2 }), spikeChance: 0.1 };
eng2.player.currentAv = 0;
eng2.player.shield = 0;
eng2.player.relics.push("relic_neumann_quantum_core");
eng2.startPlayerTurn();
assert.strictEqual(eng2.player.shield, 10, "relic_neumann_quantum_core should grant +10 Shield on stored AV turn");

console.log("Relics and overdrive mechanics verified.");

// 6. Codex Parity
console.log("\n[Test 6] Checking Codex parity in templates/codex.html...");
const codexHtml = fs.readFileSync(path.join(__dirname, "../templates/codex.html"), "utf8");

// Extract TITANS_ORDER
const titansOrderMatch = codexHtml.match(/const TITANS_ORDER = (\[[\s\S]*?\]);/);
assert.ok(titansOrderMatch, "TITANS_ORDER must be present in codex.html");
const titansOrder = eval(titansOrderMatch[1]);
assert.strictEqual(titansOrder.length, 64, `TITANS_ORDER must have 64 items, got ${titansOrder.length}`);

const titanCounts = {
  all: titansOrder.length,
  boss: titansOrder.filter(it => it.rank === "BOSS" || it.rank === "MINIBOSS" || it.rank === "PINNACLE").length,
  common: titansOrder.filter(it => it.rank === "STANDARD").length,
};
assert.strictEqual(titanCounts.boss, 12, "Codex must have 12 Titans");
assert.strictEqual(titanCounts.common, 52, "Codex must have 52 Commons");

// Extract TITAN_LORE
const titanLoreMatch = codexHtml.match(/const TITAN_LORE = ({[\s\S]*?});/);
assert.ok(titanLoreMatch, "TITAN_LORE must be present in codex.html");
const titanLore = eval("(" + titanLoreMatch[1] + ")");
assert.strictEqual(Object.keys(titanLore).length, 64, `TITAN_LORE must have 64 items, got ${Object.keys(titanLore).length}`);

// 7. Asset Manifest
console.log("\n[Test 7] Checking asset_manifest.js...");
const ASSET_MANIFEST = require("../static/js/data/asset_manifest.js");
const requiredAssets = [
  "boss_euler", "boss_descartes", "boss_neumann", "boss_shannon",
  ...newCommonIds,
];
requiredAssets.forEach(id => {
  const a = ASSET_MANIFEST.enemies[id];
  assert.ok(a, `Asset ${id} must be registered in ASSET_MANIFEST.enemies`);
  assert.strictEqual(a.mode, "geometric", `Asset ${id} mode must be geometric`);
  assert.ok(a.shape, `Asset ${id} shape must be defined`);
  assert.ok(a.palette, `Asset ${id} palette must be defined`);
});
console.log("All 20 new assets registered in ASSET_MANIFEST.");

console.log("\nALL P15 TESTS PASSED WITH 100% SUCCESS!");
process.exit(0);
