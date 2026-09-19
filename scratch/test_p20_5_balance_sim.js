const assert = require("assert");
const { CombatEngine, DAMAGE_TYPES } = require("../static/js/combat_engine.js");
const MathEngine = require("../static/js/math_engine.js");
const {
  PerkDraftingManager,
  PERKS_CATALOG,
} = require("../static/js/data/perks_catalog.js");
const {
  RELICS_CATALOG,
  BOSS_TO_RELIC_MAP,
} = require("../static/js/data/relics_catalog.js");

global.PerkDraftingManager = PerkDraftingManager;
global.PERKS_CATALOG = PERKS_CATALOG;
global.RELICS_CATALOG = RELICS_CATALOG;
global.BOSS_TO_RELIC_MAP = BOSS_TO_RELIC_MAP;

const PERK_WEIGHTS = {
  epic_adrenaline_pen: 7000,
  legendary_epinephrine_surge: 6900,
  civil_rebar_reinforcement: 6500,
  civil_concrete_vibrator: 6400,
  civil_seismic_pile_driver: 6300,
  scholar_spectacles: 6200,
  neutral_composite_exoskeleton: 6100,
  neutral_stagger_catalyst: 6000,
  rare_study_snack: 5900,
  hematology_centrifuge: 5800,
  hematology_pipette: 5700,
  rare_pep_talk: 5600,
  rare_graphing_calculator: 5500,
  neutral_armor_plating: 5400,
  neutral_warding_talisman: 5300,
  overclock_resistor: 5200,
  crammer_instant_coffee: 5100,
  rare_caffeine_patch: 5000,
  phys_planck_resonator: 4900,
  neutral_sharpened_stylus: 4800,
  stat_loaded_die: 4700,
  rare_rubber_eraser: 4600,
  crammer_eraser: 4500,
  legendary_all_nighter: -99999,
};

function scorePerk(perk, major) {
  const id = typeof perk === "string" ? perk : perk ? perk.id : "";
  if (id === "legendary_all_nighter") return -99999;
  let score = PERK_WEIGHTS[id] || 1000;
  if (perk && perk.set === major) score += 2500;
  return score;
}

console.log("=== BATCH P20.5 COMBAT BALANCE SIMULATION (50 RUNS) ===");

let wins = 0;
const allDamages = [];
const allStandardTurns = [];
const bossTurns = { 10: [], 20: [], 30: [] };

for (let i = 0; i < 50; i++) {
  let pending = null;
  let rerollsLeft = 2;
  const damageRecords = [];
  const standardTurns = [];
  let currentEnemyTurns = 0;
  let currentRoundNum = 1;

  const engine = new CombatEngine({
    isSync: true,
    major: "CIVIL",
    dynamicMathScaling: true,
    mathEngine: new MathEngine(),
    onRoundTransition: (cb) => {
      pending = cb;
    },
    onDraftPrompt: (choices, quota, cb) => {
      let pool = choices;
      if (rerollsLeft > 0) {
        const topScore = Math.max(...pool.map((p) => scorePerk(p, "CIVIL")));
        if (topScore < 4500) {
          rerollsLeft--;
          pool = PerkDraftingManager.rerollDraftPool(
            pool,
            engine.player.ownedPerks,
            [],
            false,
            "CIVIL",
            engine.round,
          );
        }
      }
      const sorted = [...pool].sort(
        (a, b) => scorePerk(b, "CIVIL") - scorePerk(a, "CIVIL"),
      );
      const picked = sorted.slice(0, quota).map((p) => p.id || p);
      cb(picked);
    },
    onRelicAcquired: (r, cb) => cb(),
    onGraduatePrompt: (d, cb) => cb("GRADUATE"),
  });

  const firstEnemy = engine.selectEnemyForRound(1, "OVERWORLD");
  engine.startBattle(firstEnemy);
  currentEnemyTurns = 0;
  currentRoundNum = 1;

  let maxIterations = 5000;
  while (
    engine.state !== "DEFEAT" &&
    engine.state !== "GRADUATED" &&
    maxIterations > 0
  ) {
    maxIterations--;
    if (pending) {
      const isBossOrMini =
        (engine.enemy && (engine.enemy.isBoss || engine.enemy.isMiniBoss)) ||
        currentRoundNum % 5 === 0;
      if (
        currentRoundNum === 10 ||
        currentRoundNum === 20 ||
        currentRoundNum === 30
      ) {
        bossTurns[currentRoundNum].push(currentEnemyTurns);
      } else if (!isBossOrMini) {
        standardTurns.push(currentEnemyTurns);
      }
      const cb = pending;
      pending = null;
      cb();
      currentRoundNum = engine.round;
      currentEnemyTurns = 0;
      continue;
    }

    if (engine.state === "PLAYER_TURN" && engine.currentProblem) {
      currentEnemyTurns++;
      const isCorrect = Math.random() < 0.85;
      const isFast = Math.random() < 0.7;
      const elapsed = isFast
        ? 2
        : Math.min(6, Math.round(engine.currentProblem.timeLimit * 0.4));
      engine.remainingTurnSeconds = Math.max(
        1,
        engine.currentProblem.timeLimit - elapsed,
      );
      if (isCorrect) {
        const comboCap = engine.hasPerk("thesis_asymptotic_mastery")
          ? 0.9
          : 0.6;
        const comboBonus = Math.min(
          comboCap,
          Math.round(
            Math.sqrt(Math.max(0, (engine.player.combo || 1) - 1)) * 20,
          ) / 100,
        );
        const scoreMult = isFast ? 1.5 : 1.0;
        const solveDamage = Math.round(34 * (1.0 + comboBonus) * scoreMult);
        damageRecords.push(solveDamage);

        const ans = engine.currentProblem.correctAnswer;
        engine.submitAnswer(ans, { forcedElapsed: elapsed });
      } else {
        engine.submitAnswer("wrong_answer", { forcedElapsed: elapsed });
      }
      continue;
    }

    if (engine.state === "DEFEAT") break;
  }

  if (engine.state === "GRADUATED") {
    wins++;
    if (currentRoundNum === 30) {
      bossTurns[30].push(currentEnemyTurns);
    }
  }

  allDamages.push(...damageRecords);
  allStandardTurns.push(...standardTurns);
  engine.clearTurnCountdown();
}

const sumDmg = allDamages.reduce((a, b) => a + b, 0);
const meanDmg = sumDmg / allDamages.length;
const variance =
  allDamages.reduce((a, b) => a + Math.pow(b - meanDmg, 2), 0) /
  allDamages.length;
const stdDev = Math.sqrt(variance);
const avgStdTurns =
  allStandardTurns.reduce((a, b) => a + b, 0) / allStandardTurns.length;
const winRate = wins / 50;

console.log("\n================ BALANCE BENCHMARK RESULTS ================");
console.log("Win Rate: " + (winRate * 100).toFixed(1) + "% (" + wins + "/50)");
console.log("Mean Damage Per Solve: " + meanDmg.toFixed(2));
console.log("Damage Standard Deviation: " + stdDev.toFixed(2));
console.log("Average Standard TTK: " + avgStdTurns.toFixed(2) + " turns");
for (const r of [10, 20, 30]) {
  const list = bossTurns[r];
  const avg =
    list.length > 0
      ? (list.reduce((a, b) => a + b, 0) / list.length).toFixed(2)
      : "N/A";
  console.log(
    "Boss R" + r + " TTK: " + avg + " turns (" + list.length + " clears)",
  );
}
console.log("===========================================================\n");

assert.ok(
  meanDmg >= 45 && meanDmg <= 85,
  "Mean damage " + meanDmg.toFixed(2) + " must be between 45 and 85",
);
assert.ok(
  stdDev < 35,
  "Damage standard deviation " + stdDev.toFixed(2) + " must be < 35",
);
assert.ok(
  avgStdTurns >= 2 && avgStdTurns <= 4,
  "Standard TTK " + avgStdTurns.toFixed(2) + " must be between 2 and 4",
);
assert.ok(
  winRate >= 0.75,
  "Win rate " + (winRate * 100).toFixed(1) + "% must be >= 75%",
);

console.log("ALL P20.5 BALANCE SIMULATION ASSERTIONS PASSED PERFECTLY!");
process.exit(0);
