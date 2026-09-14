const assert = require("assert");
const fs = require("fs");
const path = require("path");

console.log("=== Testing 1: app.py Route Verification ===");
const appPy = fs.readFileSync(path.join(__dirname, "../app.py"), "utf8");
assert(
  appPy.includes("@app.route('/codex')"),
  "app.py defines @app.route('/codex')",
);
assert(
  appPy.includes("render_template('codex.html')"),
  "app.py renders codex.html",
);

console.log("=== Testing 2: global.css Nav Action Button Standardization ===");
const globalCss = fs.readFileSync(
  path.join(__dirname, "../static/css/global.css"),
  "utf8",
);
assert(
  globalCss.includes(".nav-action-btn"),
  "global.css defines .nav-action-btn",
);
assert(globalCss.includes(".nav-icon-svg"), "global.css defines .nav-icon-svg");
assert(globalCss.includes("width: 15px"), "global.css sizes .nav-icon-svg");

console.log("=== Testing 3: home.html Top Nav & Modal Removal ===");
const homeHtml = fs.readFileSync(
  path.join(__dirname, "../templates/home.html"),
  "utf8",
);
assert(!homeHtml.includes('id="codexModal"'), "home.html has no #codexModal");
assert(
  !homeHtml.includes(".codex-modal-dialog"),
  "home.html has no codex modal dialog CSS",
);
assert(
  !homeHtml.includes("const codexModal"),
  "home.html has no codex script logic",
);

assert(
  homeHtml.includes('id="btnHomeSettings"'),
  "home.html has #btnHomeSettings",
);
assert(homeHtml.includes('id="btnHomeCodex"'), "home.html has #btnHomeCodex");
assert(
  homeHtml.includes('id="btnHomeProfile"'),
  "home.html has #btnHomeProfile",
);
assert(
  homeHtml.includes('href="/codex"'),
  "btnHomeCodex is an anchor link to /codex",
);
assert(
  homeHtml.includes('href="/profile"'),
  "btnHomeProfile is an anchor link to /profile",
);

const topNavSlice = homeHtml.substring(
  homeHtml.indexOf('class="home-top-nav"'),
  homeHtml.indexOf('class="home-hero"'),
);
assert(
  !topNavSlice.includes("⚙️"),
  "home top nav contains zero bare gear emoji",
);
assert(
  !topNavSlice.includes("📖"),
  "home top nav contains zero bare book emoji",
);
assert(
  !topNavSlice.includes("👤"),
  "home top nav contains zero bare profile emoji",
);
assert(topNavSlice.includes("<svg"), "home top nav contains inline SVGs");

assert(
  homeHtml.includes("const majorProfiles = {"),
  "home.html preserves majorProfiles for character selection",
);
assert(
  homeHtml.includes("updateDossier(selectedMajor);"),
  "home.html preserves updateDossier logic",
);

console.log("=== Testing 4: codex.html Dedicated Page Architecture ===");
const codexHtml = fs.readFileSync(
  path.join(__dirname, "../templates/codex.html"),
  "utf8",
);
assert(
  codexHtml.includes('{% extends "base.html" %}'),
  "codex.html extends base.html",
);
assert(
  codexHtml.includes('class="codex-page-container"'),
  "codex.html has .codex-page-container",
);
assert(
  codexHtml.includes('id="btnCodexHome"'),
  "codex.html has #btnCodexHome back-link",
);
assert(
  codexHtml.includes('id="btnCodexSettings"'),
  "codex.html has #btnCodexSettings",
);
assert(
  codexHtml.includes('id="tabCodexTitans"'),
  "codex.html has #tabCodexTitans",
);
assert(
  codexHtml.includes('id="tabCodexMajors"'),
  "codex.html has #tabCodexMajors",
);
assert(
  codexHtml.includes('id="codexFiltersBar"'),
  "codex.html has #codexFiltersBar",
);
assert(
  codexHtml.includes('id="codexListPane"'),
  "codex.html has #codexListPane",
);
assert(
  codexHtml.includes('id="codexInspectPane"'),
  "codex.html has #codexInspectPane",
);

console.log("=== Testing 5: Tiered Card Border Accents (Requirement 1) ===");
assert(
  codexHtml.includes(".codex-card.tier-mini"),
  "codex.html defines .tier-mini",
);
assert(
  codexHtml.includes("#c084fc"),
  "codex.html uses Neon Amethyst border for minibosses",
);
assert(
  codexHtml.includes("rgba(192, 132, 252, 0.25)"),
  "codex.html has glow shadow for minibosses",
);

assert(
  codexHtml.includes(".codex-card.tier-boss"),
  "codex.html defines .tier-boss",
);
assert(
  codexHtml.includes("#ef4444"),
  "codex.html uses Crimson Flare border for bosses",
);
assert(
  codexHtml.includes("rgba(239, 68, 68, 0.35)"),
  "codex.html has glow shadow for bosses",
);

assert(
  codexHtml.includes(".codex-card.tier-pinnacle"),
  "codex.html defines .tier-pinnacle",
);
assert(
  codexHtml.includes("#facc15"),
  "codex.html uses Auric Gold border for pinnacle",
);
assert(
  codexHtml.includes("rgba(250, 204, 21, 0.45)"),
  "codex.html has glow shadow for pinnacle",
);

console.log("=== Testing 6: Floor-to-Round Normalization (Requirement 2) ===");
assert(
  !codexHtml.includes("• F${"),
  "Zero legacy F${floor} strings in codex.html",
);
assert(
  !codexHtml.includes("FLOOR ${"),
  "Zero legacy FLOOR ${floor} strings in codex.html",
);
assert(
  codexHtml.includes("• R${item.round}"),
  "Uses R${item.round} in card subText",
);
assert(
  codexHtml.includes("ROUND ${item.round}"),
  "Uses ROUND ${item.round} in inspect badge",
);

console.log(
  "=== Testing 7: Structured 5-Sentence Lore Standard (Requirement 3) ===",
);
const { spawnSync } = require("child_process");
const loreCheck = spawnSync("node", ["scratch/prepare_codex_lore.js"], {
  encoding: "utf8",
});
assert.strictEqual(
  loreCheck.status,
  0,
  "scratch/prepare_codex_lore.js verified all 44 lore entries",
);
assert(
  loreCheck.stdout.includes("SUCCESS"),
  "Lore sentence validator confirmed success",
);

console.log("=== Testing 8: Dynamic Filter & Tab Counts (Specification 5) ===");
assert(!codexHtml.includes('"MELEE (9)"'), "Zero hardcoded MELEE (9)");
assert(!codexHtml.includes('"RANGED (9)"'), "Zero hardcoded RANGED (9)");
assert(
  codexHtml.includes("getTitanCounts()"),
  "codex.html defines getTitanCounts()",
);
assert(
  codexHtml.includes("getMajorCounts()"),
  "codex.html defines getMajorCounts()",
);
assert(
  codexHtml.includes("MELEE (${counts.melee})"),
  "codex.html uses dynamic melee count",
);
assert(
  codexHtml.includes("RANGED (${counts.ranged})"),
  "codex.html uses dynamic ranged count",
);
assert(
  codexHtml.includes(
    "tabCodexTitans.textContent = `ACADEMIC TITANS (${titanCounts.all})`",
  ),
  "codex.html updates titans tab count dynamically",
);
assert(
  codexHtml.includes(
    "tabCodexMajors.textContent = `ACADEMIC DISCIPLINES (${majorCounts.all})`",
  ),
  "codex.html updates majors tab count dynamically",
);

console.log("=== Testing 9: Strict Historical-Only Titan Rule Taxonomy ===");
const { ENEMIES_CATALOG } = require("../static/js/data/enemies_catalog.js");
const HISTORICAL_TITANS = new Set([
  "boss_pythagoras",
  "boss_babbage",
  "boss_gauss",
  "boss_lovelace",
  "boss_newton",
  "boss_tesla",
  "boss_einstein",
  "boss_turing",
  "boss_euler",
  "boss_descartes",
  "boss_neumann",
  "boss_shannon",
]);

let bossCount = 0;
let commonCount = 0;
for (const [id, enemy] of Object.entries(ENEMIES_CATALOG)) {
  if (enemy.isBoss || enemy.isMiniBoss) {
    bossCount++;
    assert(
      HISTORICAL_TITANS.has(id),
      `Only historical titans may be boss/miniboss: ${id}`,
    );
    assert(
      enemy.composureStacks > 1,
      `Historical titan ${id} must have > 1 composure stacks`,
    );
  } else {
    commonCount++;
    assert(
      !HISTORICAL_TITANS.has(id),
      `Historical titan ${id} cannot be common`,
    );
    assert.strictEqual(
      enemy.composureStacks,
      1,
      `Common mob ${id} must have 1 composure stack`,
    );
    assert.notStrictEqual(
      enemy.combatClass,
      "HYBRID",
      `Common mob ${id} cannot be HYBRID`,
    );
  }
}
assert.strictEqual(
  bossCount,
  12,
  "Exactly 12 historical titans in ENEMIES_CATALOG",
);
assert.strictEqual(commonCount, 52, "Exactly 52 commons in ENEMIES_CATALOG");

const popQuiz = ENEMIES_CATALOG.pop_quiz_terror;
assert(popQuiz, "pop_quiz_terror exists in catalog");
assert.strictEqual(popQuiz.id, "pop_quiz_terror");
assert.strictEqual(popQuiz.name, "Pop-Quiz Terror");
assert.strictEqual(popQuiz.assetKey, "pop_quiz_terror");
assert.strictEqual(popQuiz.isMiniBoss, undefined);
assert.strictEqual(popQuiz.composureStacks, 1);
assert.strictEqual(popQuiz.combatClass, "RANGED");
assert.strictEqual(popQuiz.attackStyle, "RANGED");

const deptChair = ENEMIES_CATALOG.department_chair;
assert(deptChair, "department_chair exists in catalog");
assert.strictEqual(deptChair.isMiniBoss, undefined);
assert.strictEqual(deptChair.composureStacks, 1);
assert.strictEqual(deptChair.combatClass, "RANGED");
assert.strictEqual(deptChair.attackStyle, "RANGED");

const thesisPan = ENEMIES_CATALOG.thesis_panelist;
assert(thesisPan, "thesis_panelist exists in catalog");
assert.strictEqual(thesisPan.isMiniBoss, undefined);
assert.strictEqual(thesisPan.composureStacks, 1);
assert.strictEqual(thesisPan.combatClass, "RANGED");
assert.strictEqual(thesisPan.attackStyle, "RANGED");

assert(
  codexHtml.includes(
    '{ id: "pop_quiz_terror", round: 6, realm: "OVERWORLD", rank: "STANDARD" }',
  ),
  "pop_quiz_terror is STANDARD in TITANS_ORDER",
);
assert(
  codexHtml.includes(
    '{ id: "department_chair", round: 13, realm: "OVERWORLD", rank: "STANDARD" }',
  ),
  "department_chair is STANDARD in TITANS_ORDER",
);
assert(
  codexHtml.includes(
    '{ id: "boss_turing", round: 30, realm: "NETHERCORE", rank: "PINNACLE" }',
  ),
  "boss_turing is PINNACLE in TITANS_ORDER",
);
assert(
  codexHtml.includes(
    '{ id: "boss_einstein", round: 30, realm: "OVERWORLD", rank: "PINNACLE" }',
  ),
  "boss_einstein is PINNACLE in TITANS_ORDER",
);

console.log(
  "\nALL P14 CODEX & NAV STANDARDIZATION TESTS PASSED SUCCESSFULLY!\n",
);
process.exit(0);
