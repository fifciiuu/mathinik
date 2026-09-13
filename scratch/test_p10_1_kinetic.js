const fs = require("fs");
const assert = require("assert");

console.log("Running P10.1 Kinetic Overhaul Verification Tests...");

const combatEngineCode = fs.readFileSync("static/js/combat_engine.js", "utf-8");
const globalJsCode = fs.readFileSync("static/js/global.js", "utf-8");
const battleCssCode = fs.readFileSync("static/css/battle.css", "utf-8");
const globalCssCode = fs.readFileSync("static/css/global.css", "utf-8");
const baseHtmlCode = fs.readFileSync("templates/base.html", "utf-8");
const battleHtmlCode = fs.readFileSync("templates/battle.html", "utf-8");

assert(
  combatEngineCode.includes('this.state = "RESOLVING_PLAYER_ACTION";'),
  "Safety guard 1: submitAnswer sets state to RESOLVING_PLAYER_ACTION",
);
assert(
  combatEngineCode.includes(
    'if (this.state !== "PLAYER_TURN" || !this.currentProblem)',
  ),
  "submitAnswer early exit guard",
);

assert(
  combatEngineCode.includes("let postTurnDelay = 1750;"),
  "postTurnDelay normal is 1750ms",
);
assert(
  combatEngineCode.includes("if (isLateSolve) postTurnDelay = 1850;"),
  "postTurnDelay late solve is 1850ms",
);

assert(
  combatEngineCode.includes("let attackDuration = 1750;"),
  "attackDuration normal is 1750ms",
);
assert(
  combatEngineCode.includes("attackDuration = 1850;"),
  "attackDuration blunder is 1850ms",
);

assert(
  combatEngineCode.includes("enemyImpactDelay = spell.isBlunder ? 850 : 740;"),
  "enemyImpactDelay melee is 740ms",
);
assert(
  combatEngineCode.includes("enemyImpactDelay = spell.isBlunder ? 950 : 820;"),
  "enemyImpactDelay ranged is 820ms",
);

assert(
  globalJsCode.includes("dom.combatLogContainer.children.length > 40"),
  "Safety guard 2: combatLogContainer length > 40 guard present",
);
assert(
  globalJsCode.includes("dom.combatLogContainer.appendChild(entry);"),
  "combatLogContainer uses appendChild",
);
assert(
  globalJsCode.includes("dom.combatLogContainer.firstElementChild.remove();"),
  "combatLogContainer removes oldest element",
);
assert(
  globalJsCode.includes(
    "dom.combatLogContainer.scrollTop = dom.combatLogContainer.scrollHeight;",
  ),
  "combatLogContainer auto-pins to scrollHeight",
);

assert(
  globalJsCode.includes("meleeCleanTime ="),
  "meleeCleanTime defined in global.js",
);
assert(
  globalJsCode.includes(
    'pacing === "reduced" ? 450 : spellData.isLateSolve ? 1850 : 1800',
  ),
  "meleeCleanTime correctly timed to keyframes",
);
assert(
  globalJsCode.includes('wandCleanTime = pacing === "reduced" ? 200 : 1650'),
  "wandCleanTime correctly timed to keyframes",
);

assert(
  globalJsCode.includes("initPresetCaptionTracks"),
  "initPresetCaptionTracks present in global.js",
);
assert(
  baseHtmlCode.includes('class="preset-segmented-track" id="presetOptions"'),
  "presetOptions segmented track in base.html",
);
assert(
  baseHtmlCode.includes('id="presetCaption"'),
  "presetCaption in base.html",
);
assert(
  battleHtmlCode.includes(
    'class="preset-segmented-track" id="pausePresetOptions"',
  ),
  "pausePresetOptions segmented track in battle.html",
);
assert(
  battleHtmlCode.includes('id="pausePresetCaption"'),
  "pausePresetCaption in battle.html",
);

assert(
  battleCssCode.includes(".combat-log-container") &&
    battleCssCode.includes("min-height: 58px;"),
  "combat log container hard-locked to 58px",
);
assert(
  battleCssCode.includes("@keyframes playerMeleeRush"),
  "playerMeleeRush keyframes present",
);
assert(
  battleCssCode.includes("@keyframes enemyMeleeRush"),
  "enemyMeleeRush keyframes present",
);
assert(
  battleCssCode.includes("@keyframes playerWandForeswingBackswing"),
  "playerWandForeswingBackswing keyframes present",
);
assert(
  battleCssCode.includes("body.anim-reduced .player-melee-rush"),
  "anim-reduced override for melee rush present",
);
assert(
  battleCssCode.includes("body.anim-off .player-melee-rush"),
  "anim-off override for melee rush present",
);

console.log("All P10.1 Kinetic Overhaul verification checks PASSED!");
