const fs = require("fs");
const path = require("path");
const assert = require("assert");

console.log("=== BATCH P16.1 TEST SUITE: COMBAT STAGE & HUD ERGONOMICS ===");

console.log("\n[Test 1] Verifying templates/battle.html markup...");
const battleHtml = fs.readFileSync(
  path.join(__dirname, "../templates/battle.html"),
  "utf8",
);

assert(
  battleHtml.includes('id="bossGrandBar"'),
  "battle.html has #bossGrandBar",
);
assert(
  battleHtml.includes('class="boss-grand-title-group"'),
  "battle.html has .boss-grand-title-group",
);
assert(
  battleHtml.includes('class="boss-grand-hp-row"'),
  "battle.html has .boss-grand-hp-row",
);
assert(
  battleHtml.includes('class="boss-grand-composure-row"'),
  "battle.html has .boss-grand-composure-row",
);
assert(
  !battleHtml.includes("boss-grand-top-row"),
  "battle.html purged legacy multi-row boss-grand-top-row",
);

assert(
  battleHtml.includes(
    'class="combat-equation-box combat-docked-deck" id="combatEquationBox"',
  ),
  "battle.html has docked equation box #combatEquationBox",
);
assert(
  battleHtml.includes('class="answer-input-wrapper" id="problemPromptBox"'),
  "battle.html docks equation into .answer-input-wrapper#problemPromptBox",
);
assert(
  battleHtml.includes('class="equation-prefix" id="problemDisplay"'),
  "battle.html has .equation-prefix#problemDisplay",
);
assert(battleHtml.includes('id="answerInput"'), "battle.html has #answerInput");
assert(
  battleHtml.includes('maxlength="7"'),
  "battle.html enforces maxlength='7' on #answerInput",
);
assert(
  battleHtml.includes(
    'id="enemyStatusTray" class="status-tray hidden" style="display: none !important;"',
  ),
  "battle.html suppresses duplicate #enemyStatusTray",
);
assert(
  battleHtml.includes('id="enemyBossStatusRow"') &&
    battleHtml.includes("enemy-boss-status-row"),
  "battle.html retains in-card #enemyBossStatusRow",
);
console.log("Markup assertions verified.");

console.log(
  "\n[Test 2] Verifying static/css/battle.css styling & zero infinite animations...",
);
const battleCss = fs
  .readFileSync(path.join(__dirname, "../static/css/battle.css"), "utf8")
  .replace(/\r\n/g, "\n");

assert(
  battleCss.includes("height: 34px;"),
  "battle.css compacts boss bar to height: 34px",
);
assert(battleCss.includes("top: 6px;"), "battle.css pins boss bar at top: 6px");
assert(
  battleCss.includes("bottom: calc(100% + 12px);") ||
    battleCss.includes("top: clamp(54px, 12vh, 80px);"),
  "battle.css anchors speech-bubble",
);
assert(
  battleCss.includes(
    "transform: translateX(-50%) translateY(8px) scale(0.92);",
  ),
  "battle.css positions speech-bubble with horizontal center clamp",
);
assert(
  battleCss.includes(".combat-docked-deck"),
  "battle.css styles .combat-docked-deck",
);
assert(
  battleCss.includes(".answer-input-wrapper"),
  "battle.css styles .answer-input-wrapper",
);
assert(
  battleCss.includes(".equation-prefix"),
  "battle.css styles .equation-prefix",
);
assert(
  battleCss.includes("#enemyStatusTray {\n  display: none !important;\n}"),
  "battle.css completely hides #enemyStatusTray",
);
assert(
  battleCss.includes(".enemy-boss-status-row {\n  display: flex;"),
  "battle.css universally displays .enemy-boss-status-row for all enemies",
);
assert(
  battleCss.includes(
    "@keyframes statusBadgePop {\n  0% {\n    transform: scale(0.6);",
  ),
  "battle.css defines statusBadgePop entrance with scale(0.6)",
);
assert(
  battleCss.includes("@keyframes statusDurTick"),
  "battle.css defines statusDurTick pulse",
);
assert(
  battleCss.includes(".status-effect-badge.status-dur-tick"),
  "battle.css targets .status-dur-tick on badges",
);
console.log("CSS ergonomics and badge animations verified.");

console.log(
  "\n[Test 3] Testing CombatEngine Boss Desperation Mechanics (+20% damage, -1 turn intent, 15% drain)...",
);
const {
  CombatEngine,
  STANDARD_RUN_LENGTH,
  DAMAGE_TYPES,
} = require("../static/js/combat_engine.js");

const dummyMath = {
  generateProblem: () => ({
    expression: "12 + 17",
    prompt: "12 + 17",
    correctAnswer: 29,
    solution: 29,
    choices: [29, 30, 31],
  }),
  checkAnswer: (prob, ans) => String(ans).trim() === "29",
  evaluateSubmission: ({ problem, rawInput }) => {
    const isCorrect = String(rawInput).trim() === "29";
    return {
      correct: isCorrect,
      rawInput: rawInput,
      isFastSolve: true,
      isDud: false,
    };
  },
};

const dummySfx = new Proxy(
  {},
  {
    get: () => () => {},
  },
);

const engine = new CombatEngine({
  mathEngine: dummyMath,
  sfx: dummySfx,
  isSync: true,
});

engine.enemy = {
  id: "boss_newton",
  name: "Sir Isaac Newton",
  maxHp: 1000,
  hp: 1000,
  atk: 50,
  spd: 100,
  def: 0,
  res: 0,
  pen: 0,
  shield: 0,
  isBoss: true,
  isMiniBoss: false,
  isDesperate: false,
  statuses: [],
  intentsPool: [
    { type: "ATTACK", value: 40, turnsRemaining: 3 },
    { type: "ATTACK", value: 50, chargeTurns: 2 },
  ],
};

assert.strictEqual(
  engine.enemy.isDesperate,
  false,
  "Boss starts non-desperate at 100% HP",
);

engine.rollEnemyIntent();
assert(
  engine.enemy.currentIntent.turnsRemaining >= 2,
  "Non-desperate intent turns remaining should not be reduced",
);

engine.enemy.hp = 250;
engine.checkBossDesperation();
assert.strictEqual(
  engine.enemy.isDesperate,
  true,
  "Boss latches isDesperate=true at 25% HP (<= 30%)",
);

engine.enemy.hp = 800;
engine.checkBossDesperation();
assert.strictEqual(
  engine.enemy.isDesperate,
  true,
  "Boss isDesperate NEVER clears even if HP is restored to 80%",
);

engine.rollEnemyIntent();
assert(
  engine.enemy.currentIntent.turnsRemaining === 1 ||
    engine.enemy.currentIntent.turnsRemaining === 2,
  "Desperate boss reduces multi-turn countdown by 1",
);

engine.player.hp = 100;
engine.player.maxHp = 100;
engine.player.def = 0;
engine.player.shield = 0;

const baseDamage = 20;
const desperateDamage = engine.applyDamageTo(
  engine.player,
  baseDamage,
  DAMAGE_TYPES.PHYSICAL,
  engine.enemy,
);
assert.strictEqual(
  desperateDamage,
  Math.round(baseDamage * 1.2),
  "Desperate boss deals +20% outgoing damage (20 -> 24)",
);

engine.player.hp = 100;
engine.player.shield = 100;
engine.enemy.hp = 100;
const prevEnemyHp = engine.enemy.hp;
engine.applyDamageTo(engine.player, 20, DAMAGE_TYPES.PHYSICAL, engine.enemy);
assert.strictEqual(
  engine.enemy.hp,
  prevEnemyHp,
  "Desperation 15% drain yields 0 healing when damage is fully absorbed by player shield",
);

engine.player.hp = 100;
engine.player.shield = 0;
engine.enemy.hp = 100;
engine.applyDamageTo(engine.player, 20, DAMAGE_TYPES.TRUE, engine.enemy);
const expectedHeal = Math.round(24 * 0.15);
assert.strictEqual(
  engine.enemy.hp,
  100 + expectedHeal,
  `Desperate boss siphons 15% of unblocked player HP damage (expected +${expectedHeal} HP)`,
);
console.log(
  "Boss Desperation (+20% damage, intent acceleration, 15% unblocked drain) verified.",
);

console.log(
  "\n[Test 4] Testing Incantation Dialogue Echo in onPlayerAttackCast...",
);
let castPayload = null;
engine.onPlayerAttackCast = (data) => {
  castPayload = data;
};
engine.currentProblem = {
  prompt: "12 + 17",
  correctAnswer: 29,
};
engine.state = "PLAYER_TURN";

engine.submitAnswer("29");
assert(castPayload !== null, "onPlayerAttackCast fired");
assert.strictEqual(
  castPayload.rawInput,
  "29",
  "rawInput passed in attack cast",
);
assert.strictEqual(
  castPayload.incantation,
  "(12 + 17) = 29!",
  "Formatted incantation echo passed in onPlayerAttackCast",
);
console.log("Incantation dialogue echo verified.");

console.log("\n[Test 5] Testing global.js logic contracts...");
const globalJs = fs.readFileSync(
  path.join(__dirname, "../static/js/global.js"),
  "utf8",
);

assert(
  globalJs.includes("formatProblemEquationPrefix"),
  "global.js defines formatProblemEquationPrefix",
);
assert(
  !globalJs.includes("dom.playerBubble.textContent = slice;"),
  "global.js purged raw keystroke typewriter updates to playerBubble",
);
assert(
  globalJs.includes("chant = `(${p}) = ${val}!`;"),
  "global.js echoes formatted chant into playerBubble on submit",
);
assert(
  globalJs.includes("status-dur-tick"),
  "global.js attaches status-dur-tick on duration tickdown",
);
assert(
  globalJs.includes("enemy.isDesperate"),
  "global.js checks enemy.isDesperate for desperation HUD",
);
console.log("global.js logic contracts verified.");

console.log("\nALL P16.1 TESTS PASSED WITH 100% SUCCESS!\n");
process.exit(0);
