const assert = require("assert");
const fs = require("fs");
const path = require("path");

const globalJsPath = path.join(__dirname, "../static/js/global.js");
const battleHtmlPath = path.join(__dirname, "../templates/battle.html");

const globalJs = fs.readFileSync(globalJsPath, "utf8");
const battleHtml = fs.readFileSync(battleHtmlPath, "utf8");

assert(
  battleHtml.includes("js/data/mutators_catalog.js"),
  "battle.html must include mutators_catalog.js"
);

const domIndex = globalJs.indexOf("const dom = {");
const combatEngineIndex = globalJs.indexOf("combatEngine = new CombatEngine({");
const letCombatEngineIndex = globalJs.indexOf("let combatEngine = null;");

assert(domIndex !== -1, "global.js must define dom");
assert(combatEngineIndex !== -1, "global.js must instantiate combatEngine");
assert(letCombatEngineIndex !== -1, "global.js must declare let combatEngine = null;");

assert(
  letCombatEngineIndex < domIndex,
  "let combatEngine = null must be declared before const dom = {"
);
assert(
  domIndex < combatEngineIndex,
  "const dom = { must be declared before combatEngine is instantiated"
);

assert(
  globalJs.includes("startInitialCorridorTraversal("),
  "global.js must define startInitialCorridorTraversal"
);

assert(
  globalJs.includes("startInitialCorridorTraversal(() => {"),
  "global.js must invoke startInitialCorridorTraversal on battle startup"
);

assert(
  !globalJs.includes("combatEngine.startBattle(combatEngine.selectEnemyForRound(1, config.realm));"),
  "startBattle must not be called directly on startup without corridor traversal"
);

const { CombatEngine } = require("../static/js/combat_engine.js");
const engine = new CombatEngine({
  major: "CS",
  tier: "STANDARD",
  difficulty: "medium",
});
assert.strictEqual(engine.round, 1);
assert(engine.player.ownedPerks.length > 0);

console.log("PASS: Battle initialization ordering and initial corridor traversal verified!");
