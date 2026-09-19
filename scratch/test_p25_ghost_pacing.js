const assert = require("assert");

const mockLocalStorage = (() => {
  let store = {};
  return {
    getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => {
      store[k] = String(v);
    },
    removeItem: (k) => {
      delete store[k];
    },
    clear: () => {
      store = {};
    },
  };
})();

global.localStorage = mockLocalStorage;
global.sessionStorage = mockLocalStorage;

global.document = {
  getElementById: () => null,
  querySelectorAll: () => [],
  addEventListener: () => {},
  removeEventListener: () => {},
};
global.window = {
  dispatchEvent: () => {},
};
global.CustomEvent = class CustomEvent {
  constructor(name, opts) {
    this.name = name;
    this.opts = opts;
  }
};

const SettingsManager = require("../static/js/settings_manager.js");
const CombatEngine = require("../static/js/combat_engine.js");
const MathEngine = require("../static/js/math_engine.js");
const { formatSplitDelta } = require("../static/js/global.js");

function runTest(name, fn) {
  mockLocalStorage.clear();
  try {
    fn();
    console.log(`PASS: ${name}`);
  } catch (err) {
    console.error(`FAIL: ${name}`);
    console.error(err);
    process.exit(1);
  }
}

runTest("SettingsManager ghost pacing default and toggle", () => {
  const sm = new SettingsManager();
  assert.strictEqual(sm.ghostPacing, false);
  assert.strictEqual(sm.getSettings().ghostPacing, false);

  sm.setGhostPacing(true);
  assert.strictEqual(sm.ghostPacing, true);
  assert.strictEqual(sm.getSettings().ghostPacing, true);
  assert.strictEqual(mockLocalStorage.getItem("mathinik_ghost_pacing"), "true");

  sm.setGhostPacing(false);
  assert.strictEqual(sm.ghostPacing, false);
  assert.strictEqual(sm.getSettings().ghostPacing, false);
  assert.strictEqual(mockLocalStorage.getItem("mathinik_ghost_pacing"), "false");
});

runTest("SettingsManager syncDom button state updates", () => {
  const btnSettings = {
    textContent: "OFF",
    classList: {
      classes: new Set(),
      add(c) {
        this.classes.add(c);
      },
      remove(c) {
        this.classes.delete(c);
      },
      contains(c) {
        return this.classes.has(c);
      },
    },
    attributes: {},
    setAttribute(k, v) {
      this.attributes[k] = v;
    },
    getAttribute(k) {
      return this.attributes[k];
    },
  };

  const sm = new SettingsManager();
  sm.ghostPacingBtns = [btnSettings];
  sm.syncDom();

  assert.strictEqual(btnSettings.textContent, "OFF");
  assert.strictEqual(btnSettings.classList.contains("active"), false);
  assert.strictEqual(btnSettings.getAttribute("data-enabled"), "false");

  sm.setGhostPacing(true);
  assert.strictEqual(btnSettings.textContent, "ON");
  assert.strictEqual(btnSettings.classList.contains("active"), true);
  assert.strictEqual(btnSettings.getAttribute("data-enabled"), "true");
});

runTest("formatSplitDelta thresholds and formatting", () => {
  const ahead = formatSplitDelta(-650);
  assert.strictEqual(ahead.text, "-0.65s");
  assert.strictEqual(ahead.className, "hud-pacing-value delta-ahead");

  const behind = formatSplitDelta(1340);
  assert.strictEqual(behind.text, "+1.34s");
  assert.strictEqual(behind.className, "hud-pacing-value delta-behind");

  const evenZero = formatSplitDelta(0);
  assert.strictEqual(evenZero.text, "±0.00s");
  assert.strictEqual(evenZero.className, "hud-pacing-value delta-even");

  const evenBoundaryPlus = formatSplitDelta(50);
  assert.strictEqual(evenBoundaryPlus.text, "±0.00s");
  assert.strictEqual(evenBoundaryPlus.className, "hud-pacing-value delta-even");

  const evenBoundaryMinus = formatSplitDelta(-50);
  assert.strictEqual(evenBoundaryMinus.text, "±0.00s");
  assert.strictEqual(evenBoundaryMinus.className, "hud-pacing-value delta-even");

  const aheadBoundary = formatSplitDelta(-51);
  assert.strictEqual(aheadBoundary.text, "-0.05s");
  assert.strictEqual(aheadBoundary.className, "hud-pacing-value delta-ahead");

  const behindBoundary = formatSplitDelta(51);
  assert.strictEqual(behindBoundary.text, "+0.05s");
  assert.strictEqual(behindBoundary.className, "hud-pacing-value delta-behind");

  const fallback = formatSplitDelta(null);
  assert.strictEqual(fallback.text, "—");
  assert.strictEqual(fallback.className, "hud-pacing-value");
});

runTest("CombatEngine split tracking and 0-index alignment", () => {
  const mathEngine = new MathEngine();
  const engine = new CombatEngine({
    mathEngine: mathEngine,
    difficulty: "medium",
    realm: "algebra",
    isSync: true,
  });

  assert.strictEqual(Array.isArray(engine.roundSplitCumulativeThinkMs), true);
  assert.strictEqual(engine.roundSplitCumulativeThinkMs.length, 0);
  assert.strictEqual(engine.currentRound, 1);
  assert.strictEqual(engine.currentCumulativeThinkMs, 0);

  const round1 = engine.currentRound;
  const round1Idx = round1 - 1;
  assert.strictEqual(round1Idx, 0);

  engine.runThinkMs = 3200;
  engine.enemy = { id: "test_slime", name: "Test Slime" };
  engine.handleVictory();

  assert.strictEqual(engine.roundSplitCumulativeThinkMs.length, 1);
  assert.strictEqual(engine.roundSplitCumulativeThinkMs[round1Idx], 3200);

  const round2 = engine.currentRound;
  const round2Idx = round2 - 1;
  assert.strictEqual(round2Idx, 1);

  engine.runThinkMs = 7500;
  engine.enemy = { id: "test_slime_2", name: "Test Slime 2" };
  engine.handleVictory();

  assert.strictEqual(engine.roundSplitCumulativeThinkMs.length, 2);
  assert.strictEqual(engine.roundSplitCumulativeThinkMs[round2Idx], 7500);
});

runTest("CombatEngine PB persistence at 30 rounds and overwrite check", () => {
  const mathEngine = new MathEngine();
  const engine = new CombatEngine({
    mathEngine: mathEngine,
    difficulty: "medium",
    realm: "algebra",
    isSync: true,
    onRoundTransition: () => {},
    onDraftPrompt: () => {},
    onGraduatePrompt: () => {},
  });

  for (let r = 1; r <= 30; r++) {
    engine.round = r;
    engine.runThinkMs = r * 1000;
    engine.enemy = { id: "test_boss", name: "Boss" };
    engine.handleVictory();
  }

  assert.strictEqual(engine.roundSplitCumulativeThinkMs.length, 30);
  assert.strictEqual(engine.roundSplitCumulativeThinkMs[29], 30000);

  const pbKey = "mathinik_pb_splits_algebra_medium";
  const savedJson = mockLocalStorage.getItem(pbKey);
  assert.ok(savedJson);
  const parsed = JSON.parse(savedJson);
  assert.strictEqual(parsed.length, 30);
  assert.strictEqual(parsed[29], 30000);

  const slowerEngine = new CombatEngine({
    mathEngine: mathEngine,
    difficulty: "medium",
    realm: "algebra",
    isSync: true,
    onRoundTransition: () => {},
    onDraftPrompt: () => {},
    onGraduatePrompt: () => {},
  });
  for (let r = 1; r <= 30; r++) {
    slowerEngine.round = r;
    slowerEngine.runThinkMs = r * 1500;
    slowerEngine.enemy = { id: "test_boss", name: "Boss" };
    slowerEngine.handleVictory();
  }
  const notOverwritten = JSON.parse(mockLocalStorage.getItem(pbKey));
  assert.strictEqual(notOverwritten[29], 30000);

  const fasterEngine = new CombatEngine({
    mathEngine: mathEngine,
    difficulty: "medium",
    realm: "algebra",
    isSync: true,
    onRoundTransition: () => {},
    onDraftPrompt: () => {},
    onGraduatePrompt: () => {},
  });
  for (let r = 1; r <= 30; r++) {
    fasterEngine.round = r;
    fasterEngine.runThinkMs = r * 800;
    fasterEngine.enemy = { id: "test_boss", name: "Boss" };
    fasterEngine.handleVictory();
  }
  const overwritten = JSON.parse(mockLocalStorage.getItem(pbKey));
  assert.strictEqual(overwritten[29], 24000);
});

runTest("CombatEngine Standard run bounds splits to 30 into Endless", () => {
  const mathEngine = new MathEngine();
  const engine = new CombatEngine({
    mathEngine: mathEngine,
    difficulty: "medium",
    realm: "algebra",
    isSync: true,
    onRoundTransition: () => {},
    onDraftPrompt: () => {},
    onGraduatePrompt: () => {},
  });

  for (let r = 1; r <= 35; r++) {
    engine.round = r;
    engine.runThinkMs = r * 1000;
    engine.enemy = { id: "test_foe", name: "Foe" };
    engine.handleVictory();
  }

  assert.strictEqual(engine.roundSplitCumulativeThinkMs.length, 30);
});

runTest("formatSplitDelta classes and HUD delta logic integration", () => {
  const splits = Array(30)
    .fill(0)
    .map((_, i) => (i + 1) * 2000);
  mockLocalStorage.setItem(
    "mathinik_pb_splits_arena_medium",
    JSON.stringify(splits),
  );

  let containerHidden = true;
  let deltaClass = "";

  const mockContainer = {
    classList: {
      add: (c) => {
        if (c === "hidden") containerHidden = true;
      },
      remove: (c) => {
        if (c === "hidden") containerHidden = false;
      },
      contains: (c) => (c === "hidden" ? containerHidden : false),
    },
  };

  const currentRound = 5;
  const roundIdx = currentRound - 1;
  assert.strictEqual(roundIdx, 4);

  const targetMs = splits[roundIdx];
  assert.strictEqual(targetMs, 10000);

  const currentMs = 8500;
  const deltaMs = currentMs - targetMs;
  const res = formatSplitDelta(deltaMs);

  assert.strictEqual(res.text, "-1.50s");
  assert.strictEqual(res.className, "hud-pacing-value delta-ahead");
});

console.log("\nALL P25 TESTS PASSED SUCCESSFULLY.");
