const assert = require("assert");
const { CombatEngine } = require("../static/js/combat_engine.js");
const MathEngine = require("../static/js/math_engine.js");

function runEngineTests() {
  const engine = new CombatEngine({
    isSync: true,
    major: "CS",
    difficulty: "hard",
    mutators: ["speed_demon"],
    mathEngine: new MathEngine()
  });

  assert.strictEqual(engine.advanceFloor, undefined);
  assert.strictEqual(engine.runThinkMs, 0);
  assert.strictEqual(engine.standardRunThinkMs, null);
  assert.strictEqual(engine.difficulty, "hard");
  assert.deepStrictEqual(engine.mutators, ["speed_demon"]);

  const enemyKey = engine.selectEnemyForRound(1, "OVERWORLD");
  engine.startBattle(enemyKey);

  assert.strictEqual(engine.state, "PLAYER_TURN");
  assert.notStrictEqual(engine.problemStartTime, null);

  const preThink = engine.runThinkMs;
  engine.submitAnswer(engine.currentProblem.correctAnswer, { forcedElapsed: 2.5 });
  assert.strictEqual(isNaN(engine.runThinkMs), false);
  assert.strictEqual(engine.runThinkMs, preThink + 2500);

  engine.state = "PLAYER_TURN";
  engine.currentProblem = {
    operand1: 7,
    operand2: 8,
    operator: "*",
    correctAnswer: 56,
    timeLimit: 20,
    points: 10
  };
  const preTimeout = engine.runThinkMs;
  engine.handleTurnTimeout();
  assert.strictEqual(engine.runThinkMs, preTimeout + 20000);

  engine.round = 30;
  engine.isEndlessMode = false;
  engine.enemy = { id: "boss_test", name: "Test Boss", isBoss: true };
  const victoryThinkSnapshot = engine.runThinkMs;
  let graduateCalled = false;
  engine.onGraduatePrompt = (data, done) => {
    graduateCalled = true;
    done("CONTINUE");
  };
  engine.onDraftPrompt = (choices, quota, done) => {
    done([]);
  };

  engine.handleVictory();
  assert.strictEqual(graduateCalled, true);
  assert.strictEqual(engine.standardRunThinkMs, victoryThinkSnapshot);
  assert.strictEqual(engine.isEndlessMode, true);

  engine.runThinkMs += 4000;
  assert.strictEqual(engine.runThinkMs, victoryThinkSnapshot + 4000);
  assert.strictEqual(engine.standardRunThinkMs, victoryThinkSnapshot);

  const payload = engine.finishBattle();
  assert.strictEqual(payload.round_reached, 31);
  assert.strictEqual(payload.think_ms, engine.runThinkMs);
  assert.strictEqual(payload.standard_run_think_ms, victoryThinkSnapshot);
  assert.strictEqual(payload.major, "CS");
  assert.strictEqual(payload.difficulty, "hard");
  assert.deepStrictEqual(payload.mutators, ["speed_demon"]);
  assert.strictEqual(payload.pinnacle_cleared, true);

  console.log("ALL P21 COMBAT ENGINE TESTS PASSED SUCCESSFULLY.");
}

runEngineTests();
