const assert = require("assert");
const fs = require("fs");
const path = require("path");

const CombatEngine = require("../static/js/combat_engine.js");
const {
  PERKS_CATALOG,
  PERK_SETS,
  PerkDraftingManager,
} = require("../static/js/data/perks_catalog.js");
global.PERKS_CATALOG = PERKS_CATALOG;
global.PERK_SETS = PERK_SETS;
global.PerkDraftingManager = PerkDraftingManager;

function makeEngine(major) {
  const eng = new CombatEngine({
    major: major || "CS",
    playerName: "Tester",
    isSync: true,
    mathEngine: {
      generateProblem: () => ({ prompt: "1+1", correctAnswer: 2 }),
    },
  });
  eng.startBattle("slacker_jock");
  if (eng.enemy) {
    eng.enemy.hp = 99999;
    eng.enemy.currentHp = 99999;
    eng.enemy.maxHp = 99999;
  }
  return eng;
}

function getAttackDamageType(engine, isFastSolve) {
  let capturedType = null;
  engine.onPlayerAttackCast = (data) => {
    capturedType = data.damageType;
  };
  engine.handleCorrectAnswer({
    isFastSolve: !!isFastSolve,
    answerTime: isFastSolve ? 1 : 5,
  });
  return capturedType;
}

console.log("=== Testing 1: VALID_MAJORS in app.py ===");
const appPy = fs.readFileSync("app.py", "utf8");
const hybridMajors = [
  "BIOCHEM",
  "DATA_SCI",
  "ROBOTICS",
  "ASTRO",
  "NEURO",
  "MATERIALS",
  "CYBER",
  "FORENSICS",
  "QUANT",
];
const all27Majors = [
  "CRAMMER",
  "CS",
  "ENG",
  "ACCT",
  "PHYS",
  "MED",
  "ARCH",
  "PHIL",
  "CHEM",
  "CIVIL",
  "CRIM",
  "KINES",
  "CHEF",
  "ARCHAE",
  "FINE_ARTS",
  "DENT",
  "AGRI",
  "GEO",
  "BIOCHEM",
  "DATA_SCI",
  "ROBOTICS",
  "ASTRO",
  "NEURO",
  "MATERIALS",
  "CYBER",
  "FORENSICS",
  "QUANT",
];

for (const m of all27Majors) {
  assert(
    appPy.includes(`'${m}'`) || appPy.includes(`"${m}"`),
    `app.py contains ${m}`,
  );
}

console.log("=== Testing 2: Codex & Home Majors Synchronization ===");
const homeHtml = fs.readFileSync("templates/home.html", "utf8");
const codexHtml = fs.readFileSync("templates/codex.html", "utf8");

for (const m of hybridMajors) {
  assert(
    homeHtml.includes(`${m}:`),
    `home.html defines major profile for ${m}`,
  );
  assert(
    codexHtml.includes(`${m}:`),
    `codex.html defines major profile for ${m}`,
  );
}
assert(
  codexHtml.includes("const DISCIPLINES_ORDER = ["),
  "codex.html defines DISCIPLINES_ORDER",
);
assert(
  codexHtml.includes('id: "HYBRID"') && codexHtml.includes('label: "HYBRID"'),
  "codex.html defines HYBRID filter pill",
);

console.log(
  "=== Testing 3: Combat Engine Hybrid Major Init & Dynamic Two-Weapon Loadout ===",
);
for (const m of hybridMajors) {
  const engine = new CombatEngine({ major: m, playerName: "Tester" });
  assert.strictEqual(
    engine.player.combatClass,
    "HYBRID",
    `${m} combatClass is HYBRID`,
  );
  assert(Array.isArray(engine.player.weapons), `${m} weapons is array`);
  assert.strictEqual(
    engine.player.weapons.length,
    2,
    `${m} has exactly 2 weapons`,
  );
  assert(
    engine.player.weaponIndex === 0 || engine.player.weaponIndex === 1,
    `${m} weaponIndex is 0 or 1`,
  );
  assert.strictEqual(
    engine.player.currentWeapon,
    engine.player.weapons[engine.player.weaponIndex],
    `${m} currentWeapon matches weaponIndex`,
  );
  assert.strictEqual(
    engine.player.activeWeapon,
    engine.player.currentWeapon,
    `${m} activeWeapon matches currentWeapon`,
  );
  const expectedMelee =
    engine.player.currentWeapon === engine.player.weapons[1];
  assert.strictEqual(
    engine.player.isMelee,
    expectedMelee,
    `${m} isMelee matches weapons[1] check`,
  );
}

console.log("=== Testing 4: Dynamic Stance Alternation ===");
{
  const engine = makeEngine("BIOCHEM");
  const initialIndex = engine.player.weaponIndex;
  const initialWeapon = engine.player.currentWeapon;

  let weaponToggled = false;
  for (let s = 0; s < 3; s++) {
    engine.handleCorrectAnswer({ isFastSolve: false, answerTime: 5 });
    if (engine.player.weaponIndex !== initialIndex) {
      weaponToggled = true;
      break;
    }
  }
  assert.ok(
    weaponToggled,
    "weaponIndex toggled dynamically via procedural cadence",
  );
  assert.notStrictEqual(
    engine.player.currentWeapon,
    initialWeapon,
    "weapon changed",
  );
}

console.log("=== Testing 5: Decoupled Attack-Class & Damage Legality ===");
{
  const biochem = makeEngine("BIOCHEM");
  biochem.player.weaponIndex = 0;
  biochem.player.currentWeapon = biochem.player.weapons[0];
  let type = getAttackDamageType(biochem, false);
  assert.strictEqual(
    type,
    CombatEngine.DAMAGE_TYPES.MAGIC,
    "BIOCHEM stance 0 deals MAGIC",
  );

  biochem.player.weaponIndex = 1;
  biochem.player.currentWeapon = biochem.player.weapons[1];
  type = getAttackDamageType(biochem, false);
  assert.strictEqual(
    type,
    CombatEngine.DAMAGE_TYPES.PHYSICAL,
    "BIOCHEM stance 1 deals PHYSICAL",
  );
}

{
  const astro = makeEngine("ASTRO");
  assert.strictEqual(astro.player.pen, 14, "ASTRO has 14 PEN");

  astro.player.weaponIndex = 0;
  astro.player.currentWeapon = astro.player.weapons[0];
  let type = getAttackDamageType(astro, false);
  assert.strictEqual(
    type,
    CombatEngine.DAMAGE_TYPES.MAGIC,
    "ASTRO stance 0 deals MAGIC",
  );

  type = getAttackDamageType(astro, false);
  assert.strictEqual(
    type,
    CombatEngine.DAMAGE_TYPES.MAGIC,
    "ASTRO stance 1 deals MAGIC",
  );
}

{
  const neuro = makeEngine("NEURO");
  assert.strictEqual(neuro.player.pen, 12, "NEURO has 12 PEN");

  neuro.player.weaponIndex = 0;
  neuro.player.currentWeapon = neuro.player.weapons[0];
  let type = getAttackDamageType(neuro, false);
  assert.strictEqual(
    type,
    CombatEngine.DAMAGE_TYPES.MAGIC,
    "NEURO stance 0 deals MAGIC",
  );

  type = getAttackDamageType(neuro, false);
  assert.strictEqual(
    type,
    CombatEngine.DAMAGE_TYPES.MAGIC,
    "NEURO stance 1 deals MAGIC",
  );
}

{
  const mat = makeEngine("MATERIALS");
  assert.strictEqual(mat.player.pen, 12, "MATERIALS has 12 PEN");
  assert.strictEqual(mat.player.def, 10, "MATERIALS has 10 DEF");

  mat.player.weaponIndex = 0;
  mat.player.currentWeapon = mat.player.weapons[0];
  let type = getAttackDamageType(mat, false);
  assert.strictEqual(
    type,
    CombatEngine.DAMAGE_TYPES.PHYSICAL,
    "MATERIALS stance 0 deals PHYSICAL",
  );

  type = getAttackDamageType(mat, false);
  assert.strictEqual(
    type,
    CombatEngine.DAMAGE_TYPES.PHYSICAL,
    "MATERIALS stance 1 deals PHYSICAL",
  );
}

{
  const cyber = makeEngine("CYBER");
  cyber.player.weaponIndex = 0;
  cyber.player.currentWeapon = cyber.player.weapons[0];
  let type = getAttackDamageType(cyber, true);
  assert.strictEqual(
    type,
    CombatEngine.DAMAGE_TYPES.TRUE,
    "CYBER fast solve deals TRUE",
  );

  type = getAttackDamageType(cyber, false);
  assert.strictEqual(
    type,
    CombatEngine.DAMAGE_TYPES.MAGIC,
    "CYBER standard solve deals MAGIC",
  );
}

{
  const forensics = makeEngine("FORENSICS");
  forensics.player.weaponIndex = 0;
  forensics.player.currentWeapon = forensics.player.weapons[0];
  let type = getAttackDamageType(forensics, true);
  assert.strictEqual(
    type,
    CombatEngine.DAMAGE_TYPES.TRUE,
    "FORENSICS fast solve deals TRUE",
  );

  type = getAttackDamageType(forensics, false);
  assert.strictEqual(
    type,
    CombatEngine.DAMAGE_TYPES.PHYSICAL,
    "FORENSICS standard solve deals PHYSICAL",
  );
}

{
  const quant = makeEngine("QUANT");
  quant.player.weaponIndex = 0;
  quant.player.currentWeapon = quant.player.weapons[0];
  let type = getAttackDamageType(quant, true);
  assert.strictEqual(
    type,
    CombatEngine.DAMAGE_TYPES.TRUE,
    "QUANT fast solve deals TRUE",
  );

  type = getAttackDamageType(quant, false);
  assert.strictEqual(
    type,
    CombatEngine.DAMAGE_TYPES.PHYSICAL,
    "QUANT standard solve deals PHYSICAL",
  );
}

console.log("=== Testing 6: 9 Major Sets 3-Piece Capstone Invariant ===");
const setKeys = [
  "BIOCHEM",
  "DATA_SCI",
  "ROBOTICS",
  "ASTRO",
  "NEURO",
  "MATERIALS",
  "CYBER",
  "FORENSICS",
  "QUANT",
];

for (const k of setKeys) {
  const setDef = PERK_SETS[k];
  assert(setDef, `PERK_SETS contains ${k}`);
  assert(setDef.threePiece, `${k} has threePiece capstone`);
  assert.strictEqual(
    setDef.twoPiece,
    undefined,
    `${k} strictly does NOT have twoPiece`,
  );

  const perksInSet = Object.values(PERKS_CATALOG).filter((p) => p.set === k);
  assert.strictEqual(
    perksInSet.length,
    3,
    `${k} has exactly 3 perks in PERKS_CATALOG`,
  );
}

console.log("=== Testing 7: Standalone Neutral & Graduate Thesis Perks ===");
const neutralPerks = [
  "neutral_prismatic_mantle",
  "neutral_diamond_tip_drill",
  "neutral_composite_exoskeleton",
  "neutral_stagger_catalyst",
  "neutral_void_piercer",
];
for (const n of neutralPerks) {
  assert(PERKS_CATALOG[n], `Neutral perk ${n} exists in PERKS_CATALOG`);
}

const thesisPerks = [
  "thesis_mental_shortcut",
  "thesis_singularity_bleed",
  "thesis_chain_reaction",
  "thesis_quantum_supremacy",
  "thesis_peer_review",
  "thesis_asymptotic_mastery",
];
for (const t of thesisPerks) {
  assert(PERKS_CATALOG[t], `Thesis perk ${t} exists in PERKS_CATALOG`);
  assert.strictEqual(PERKS_CATALOG[t].minRound, 21, `${t} minRound is 21`);
}

assert(
  PERKS_CATALOG.legendary_epinephrine_surge,
  "legendary_epinephrine_surge exists",
);
assert.strictEqual(
  PERKS_CATALOG.legendary_epinephrine_surge.prereq,
  "epic_adrenaline_pen",
  "legendary_epinephrine_surge requires epic_adrenaline_pen",
);

console.log("=== Testing 8: Combat Engine Perk Execution & Revive ===");
{
  const engine = makeEngine("CS");
  engine.addPerk("epic_adrenaline_pen");
  engine.addPerk("legendary_epinephrine_surge");
  engine.player.hp = 10;
  engine.player.maxHp = 100;

  engine.applyDamageTo(engine.player, 50, CombatEngine.DAMAGE_TYPES.PHYSICAL);
  assert.strictEqual(
    engine.player.hp,
    40,
    "Player revived to exactly 40% Max HP via epinephrine surge",
  );
  assert.strictEqual(
    engine.player.adrenalinePenUsed,
    true,
    "Adrenaline pen marked as used",
  );

  engine.applyDamageTo(engine.player, 100, CombatEngine.DAMAGE_TYPES.PHYSICAL);
  assert.strictEqual(
    engine.player.hp,
    0,
    "Subsequent lethal hit reduces HP to 0 after epinephrine is consumed",
  );
}

{
  const exoEngine = new CombatEngine({
    major: "CS",
    playerName: "Tester",
    isSync: true,
    mathEngine: {
      generateProblem: () => ({ prompt: "1+1", correctAnswer: 2 }),
    },
  });
  exoEngine.addPerk("neutral_composite_exoskeleton");
  exoEngine.startBattle("slacker_jock");
  assert.strictEqual(
    exoEngine.player.shield,
    15,
    "neutral_composite_exoskeleton gave 15 Shield on battle start",
  );
}

console.log("=== Testing 9: Draft Pool Gating (MinRound & Prereqs) ===");
{
  const round1Pool = PerkDraftingManager.generateDraftPool([], 1);
  for (const p of round1Pool) {
    assert(
      p.minRound === undefined || p.minRound <= 1,
      `Round 1 pool cannot contain ${p.id}`,
    );
  }

  const round25Pool = PerkDraftingManager.generateDraftPool([], 25);
  for (const p of round25Pool) {
    if (p.id === "legendary_epinephrine_surge") {
      assert.fail("epinephrine surge offered without epic_adrenaline_pen");
    }
  }

  let foundEpinephrine = false;
  for (let i = 0; i < 200; i++) {
    const pool = PerkDraftingManager.generateDraftPool(
      ["epic_adrenaline_pen"],
      25,
      true,
      false,
      null,
      10,
    );
    if (pool.some((p) => p.id === "legendary_epinephrine_surge")) {
      foundEpinephrine = true;
      break;
    }
  }
  assert(
    foundEpinephrine,
    "legendary_epinephrine_surge can be offered with prereq met at round 25",
  );
}

console.log("=== Testing 10: HUD Ergonomics & Cleanups ===");
const battleHtml = fs.readFileSync("templates/battle.html", "utf8");
const battleCss = fs.readFileSync("static/css/battle.css", "utf8");

assert(
  !battleHtml.includes('id="answerRevealBanner"'),
  "templates/battle.html has no #answerRevealBanner",
);
assert(
  !battleCss.includes(".answer-reveal-banner"),
  "static/css/battle.css has no .answer-reveal-banner",
);
assert(
  battleHtml.includes('id="equationEquals"'),
  "templates/battle.html has #equationEquals",
);
assert(
  battleHtml.includes('class="equation-equals">=</span>'),
  "templates/battle.html defines static equals sign",
);
assert(
  battleCss.includes("bottom: calc(100% + 12px)"),
  "static/css/battle.css anchors speech bubble above avatar",
);

console.log("\nALL P18 HYBRID MAJORS & TWO-WEAPON LOADOUT TESTS PASSED!\n");
process.exit(0);
