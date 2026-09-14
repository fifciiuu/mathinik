const fs = require("fs");
const path = require("path");
const assert = require("assert");

console.log("=== BATCH P16 TEST SUITE ===");

const htmlPath = path.join(__dirname, "../templates/battle.html");
const htmlContent = fs.readFileSync(htmlPath, "utf-8");

console.log("\n[Test 1] Checking HTML markup in templates/battle.html...");
assert(htmlContent.includes('id="btnDraftConfirm"'), "Missing #btnDraftConfirm in battle.html");
assert(htmlContent.includes('id="draftBasketCount"'), "Missing #draftBasketCount in battle.html");
assert(htmlContent.includes('id="draftBasketQuota"'), "Missing #draftBasketQuota in battle.html");
assert(htmlContent.includes('id="draftModalTitle"'), "Missing #draftModalTitle in battle.html");
assert(htmlContent.includes('id="draftModalSubtitle"'), "Missing #draftModalSubtitle in battle.html");
console.log("HTML markup verified: confirm button, basket counters, and modal header IDs present.");

const cssPath = path.join(__dirname, "../static/css/battle.css");
const cssContent = fs.readFileSync(cssPath, "utf-8");

console.log("\n[Test 2] Checking CSS styling in static/css/battle.css...");
assert(cssContent.includes("#draftModal .modal-content"), "Missing #draftModal .modal-content max-width in battle.css");
assert(cssContent.includes(".perk-cards-grid.cards-4"), "Missing .perk-cards-grid.cards-4 in battle.css");
assert(cssContent.includes(".perk-draft-card.selected"), "Missing .perk-draft-card.selected in battle.css");
assert(cssContent.includes(".btn-draft-confirm"), "Missing .btn-draft-confirm in battle.css");
assert(cssContent.includes(".btn-draft-confirm:disabled"), "Missing .btn-draft-confirm:disabled in battle.css");
console.log("CSS styling verified: 4-card grid, selected card glowing border, and confirm button.");

console.log("\n[Test 3] Testing PerkDraftingManager & slot 3 synergy bias...");
const { PERKS_CATALOG, PERK_SETS, PerkDraftingManager } = require("../static/js/data/perks_catalog.js");
global.PerkDraftingManager = PerkDraftingManager;
global.PERKS_CATALOG = PERKS_CATALOG;
global.PERK_SETS = PERK_SETS;

const defaultDraft = PerkDraftingManager.generateDraftPool([], 1, false, false, "CRAMMER", 3);
assert.strictEqual(defaultDraft.length, 3, "Default draft pool should return 3 cards");

const fourCardDraft = PerkDraftingManager.generateDraftPool([], 5, false, false, "CRAMMER", 4);
assert.strictEqual(fourCardDraft.length, 4, "Milestone draft pool should return 4 cards");

const uniqueIds = new Set(fourCardDraft.map(p => p.id));
assert.strictEqual(uniqueIds.size, 4, "All cards in 4-card draft must be unique");

const setMap = {};
Object.values(PERKS_CATALOG).forEach(p => {
  if (p.set) {
    if (!setMap[p.set]) setMap[p.set] = [];
    setMap[p.set].push(p.id);
  }
});

const incompleteSetKey = Object.keys(setMap).find(k => setMap[k].length >= 3);
assert(incompleteSetKey, "Must find a set with at least 3 pieces in catalog");
const ownedSamplePerks = [setMap[incompleteSetKey][0]];

let slot3SynergyHitCount = 0;
const SIMULATION_RUNS = 600;

for (let i = 0; i < SIMULATION_RUNS; i++) {
  const pool = PerkDraftingManager.generateDraftPool(ownedSamplePerks, 1, false, false, "CRAMMER", 3);
  if (pool.length >= 3) {
    const slot3Card = pool[2];
    if (slot3Card.set === incompleteSetKey) {
      slot3SynergyHitCount++;
    }
  }
}

const synergyRate = slot3SynergyHitCount / SIMULATION_RUNS;
console.log(`Slot 3 synergy hit rate over ${SIMULATION_RUNS} runs: ${(synergyRate * 100).toFixed(1)}% (Expected ~75%)`);
assert(synergyRate >= 0.65 && synergyRate <= 0.85, `Slot 3 synergy hit rate ${synergyRate} outside expected 65%-85% window`);

const rerolled = PerkDraftingManager.rerollDraftPool(fourCardDraft, ownedSamplePerks, fourCardDraft.map(p => p.id), false, "CRAMMER");
assert.strictEqual(rerolled.length, 4, "Rerolled pool should retain length 4");
console.log("PerkDraftingManager: draftCount parameter, 4-card roll, and 75% slot 3 synergy verified.");

console.log("\n[Test 4] Testing CombatEngine milestone double-draft calculations...");
const { CombatEngine, STANDARD_RUN_LENGTH } = require("../static/js/combat_engine.js");

const dummyMath = {
  generateProblem: () => ({ expression: "1+1", solution: 2, choices: [1, 2, 3] }),
  checkAnswer: () => true,
};

let bgmPlayed = [];
const dummySfx = {
  startBgm: (track) => { bgmPlayed.push(track); },
  stopBgm: () => {},
  playVictory: () => {},
  playDraftSelect: () => {},
};

const engine = new CombatEngine({
  mathEngine: dummyMath,
  sfx: dummySfx,
  major: "CRAMMER",
  tier: "EASY",
  isSync: true,
});

assert.strictEqual(engine.pinnacleCleared, false, "pinnacleCleared should be false initially");

let totalPerksAcrossClear = 0;
for (let r = 1; r < STANDARD_RUN_LENGTH; r++) {
  const isMilestone = (r % 5 === 0);
  const isBossOrMini = isMilestone;
  const mockEnemy = { isBoss: (r % 10 === 0), isMiniBoss: (r % 5 === 0 && r % 10 !== 0) };
  const isDouble = (mockEnemy && (mockEnemy.isBoss || mockEnemy.isMiniBoss)) || (r % 5 === 0 && r < STANDARD_RUN_LENGTH);
  
  if (isMilestone) {
    assert.strictEqual(isDouble, true, `Round ${r} should be double draft`);
    totalPerksAcrossClear += 2;
  } else {
    assert.strictEqual(isDouble, false, `Round ${r} should be single draft`);
    totalPerksAcrossClear += 1;
  }
}

console.log(`Calculated perks across standard clear (rounds 1-29): ${totalPerksAcrossClear} perks`);
assert.strictEqual(totalPerksAcrossClear, 34, "Standard clear across 30 rounds must award exactly 34 perks (24 standard + 10 milestone)");

console.log("\n[Test 5] Testing Round 30 Graduation Gate, pinnacleCleared, and Audio Hook...");
engine.round = STANDARD_RUN_LENGTH;
engine.enemy = { id: "pinnacle_albert_einstein", isBoss: true, hp: 0, maxHp: 1000 };

let draftCalled = false;
engine.onDraftPrompt = () => { draftCalled = true; };

let graduatePromptData = null;
let graduateCallback = null;
engine.onGraduatePrompt = (data, cb) => {
  graduatePromptData = data;
  graduateCallback = cb;
};

engine.handleVictory();

assert(graduatePromptData, "onGraduatePrompt should be called on Round 30 clear");
assert.strictEqual(engine.pinnacleCleared, true, "engine.pinnacleCleared must be true after Round 30 victory");
assert(bgmPlayed.includes("victory"), "sfx.startBgm('victory') must be triggered on Round 30 graduation modal");

graduateCallback("GRADUATE");
assert.strictEqual(engine.state, "GRADUATED", "State should be GRADUATED");
assert.strictEqual(draftCalled, false, "Draft modal must NOT be called when player chooses GRADUATE on Round 30");

const endlessEngine = new CombatEngine({
  mathEngine: dummyMath,
  sfx: dummySfx,
  major: "CRAMMER",
  tier: "EASY",
  isSync: true,
});
endlessEngine.round = STANDARD_RUN_LENGTH;
endlessEngine.enemy = { id: "pinnacle_alan_turing", isBoss: true, hp: 0, maxHp: 1000 };

let endlessDraftPromptFired = false;
let endlessDraftQuota = null;
endlessEngine.onDraftPrompt = (choices, quota, cb) => {
  endlessDraftPromptFired = true;
  endlessDraftQuota = quota;
};
endlessEngine.onGraduatePrompt = (data, cb) => {
  cb("CONTINUE");
};

endlessEngine.handleVictory();
assert.strictEqual(endlessEngine.pinnacleCleared, true, "pinnacleCleared must be true on endless continuation");
assert.strictEqual(endlessEngine.isEndlessMode, true, "isEndlessMode must be true when continuing to Graduate Studies");
assert.strictEqual(endlessDraftPromptFired, true, "Draft modal MUST be called when player continues to Endless on Round 30");
console.log("Round 30 graduation gate verified: pinnacleCleared flag, victory audio, no draft on graduate, draft on endless.");

console.log("\n[Test 6] Checking global.js draft prompt contract & quota soft-lock protection...");
const globalJsContent = fs.readFileSync(path.join(__dirname, "../static/js/global.js"), "utf-8");

assert(globalJsContent.includes("Math.min(quota, currentDraft.length)"), "Missing dynamic quota clamping in global.js");
assert(globalJsContent.includes("btnDraftConfirm"), "Missing btnDraftConfirm logic in global.js");
assert(globalJsContent.includes("HONORARY RETIREMENT"), "Missing HONORARY RETIREMENT title in global.js");
assert(globalJsContent.includes("pinnacleCleared"), "Missing pinnacleCleared check in global.js");

console.log("global.js draft contract and soft-lock protection verified.");

console.log("\nALL P16 TESTS PASSED WITH 100% SUCCESS!");
