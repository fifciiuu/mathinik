const assert = require("assert");
const fs = require("fs");
const path = require("path");

const CombatEngine = require("../static/js/combat_engine.js");
const globalJs = require("../static/js/global.js");

function testOperationMetricsBucketingAndNormalization() {
  const engine = new CombatEngine({ isSync: true });

  assert.ok(engine.operationMetrics, "operationMetrics must be initialized");
  const expectedKeys = ["ADD", "SUB", "MUL", "DIV", "FRAC", "MOD"];
  expectedKeys.forEach((key) => {
    assert.ok(
      Array.isArray(engine.operationMetrics[key]),
      `operationMetrics.${key} must be an array`,
    );
    assert.strictEqual(engine.operationMetrics[key].length, 0);
  });

  engine.handleCorrectAnswer({
    problem: { topic: "ADD" },
    thinkMs: 1200,
  });
  engine.handleCorrectAnswer({
    problem: { topic: "sub" },
    thinkMs: 1800,
  });
  engine.handleCorrectAnswer({
    problem: { topic: "Mul" },
    thinkMs: 950,
  });
  engine.handleCorrectAnswer({
    problem: { topic: "DIV" },
    thinkMs: 2100,
  });
  engine.handleCorrectAnswer({
    problem: { topic: "frac" },
    thinkMs: 2500,
  });
  engine.handleCorrectAnswer({
    problem: { topic: "MOD" },
    thinkMs: 1400,
  });

  engine.handleCorrectAnswer({
    problem: { topic: "BIN2DEC" },
    thinkMs: 3000,
  });
  engine.handleCorrectAnswer({
    problem: { topic: "BIT_AND" },
    thinkMs: 3200,
  });

  assert.strictEqual(engine.operationMetrics.ADD.length, 1);
  assert.strictEqual(engine.operationMetrics.ADD[0], 1200);
  assert.strictEqual(engine.operationMetrics.SUB.length, 1);
  assert.strictEqual(engine.operationMetrics.SUB[0], 1800);
  assert.strictEqual(engine.operationMetrics.MUL.length, 1);
  assert.strictEqual(engine.operationMetrics.MUL[0], 950);
  assert.strictEqual(engine.operationMetrics.DIV.length, 1);
  assert.strictEqual(engine.operationMetrics.DIV[0], 2100);
  assert.strictEqual(engine.operationMetrics.FRAC.length, 1);
  assert.strictEqual(engine.operationMetrics.FRAC[0], 2500);
  assert.strictEqual(engine.operationMetrics.MOD.length, 1);
  assert.strictEqual(engine.operationMetrics.MOD[0], 1400);

  assert.strictEqual(engine.operationMetrics.BIN2DEC, undefined);
  assert.strictEqual(engine.operationMetrics.BIT_AND, undefined);

  console.log("PASS: testOperationMetricsBucketingAndNormalization");
}

function testMedianCalculationOddEvenEmpty() {
  const engine = new CombatEngine({});

  engine.operationMetrics.ADD = [100, 300, 200];
  engine.operationMetrics.SUB = [100, 200, 300, 400];
  engine.operationMetrics.MUL = [150];
  engine.operationMetrics.DIV = [];
  engine.operationMetrics.FRAC = [500, 700];
  engine.operationMetrics.MOD = [];

  engine.runTotalSolves = 10;
  engine.runTotalCorrect = 9;

  const summary = engine.getOperationSummary();

  assert.strictEqual(summary.medians.ADD, 200);
  assert.strictEqual(summary.medians.SUB, 250);
  assert.strictEqual(summary.medians.MUL, 150);
  assert.strictEqual(summary.medians.DIV, null);
  assert.strictEqual(summary.medians.FRAC, 600);
  assert.strictEqual(summary.medians.MOD, null);

  assert.strictEqual(summary.counts.ADD, 3);
  assert.strictEqual(summary.counts.SUB, 4);
  assert.strictEqual(summary.counts.MUL, 1);
  assert.strictEqual(summary.counts.DIV, 0);
  assert.strictEqual(summary.counts.FRAC, 2);
  assert.strictEqual(summary.counts.MOD, 0);

  const all = [100, 300, 200, 100, 200, 300, 400, 150, 500, 700].sort(
    (a, b) => a - b,
  );
  const mid = Math.floor(all.length / 2);
  const expectedOverall = (all[mid - 1] + all[mid]) / 2;
  assert.strictEqual(summary.overallMedianThinkMs, expectedOverall);

  console.log("PASS: testMedianCalculationOddEvenEmpty");
}

function testHonorRollAndRemediationThresholds() {
  const engineEmpty = new CombatEngine({});
  const summaryEmpty = engineEmpty.getOperationSummary();
  assert.strictEqual(summaryEmpty.honorRoll, null);
  assert.strictEqual(summaryEmpty.remediation, null);

  const engineOne = new CombatEngine({});
  engineOne.operationMetrics.ADD = [1200, 1400];
  engineOne.runTotalSolves = 2;
  engineOne.runTotalCorrect = 2;
  const summaryOne = engineOne.getOperationSummary();
  assert.strictEqual(summaryOne.honorRoll, null);
  assert.strictEqual(summaryOne.remediation, null);

  const engineMulti = new CombatEngine({});
  engineMulti.operationMetrics.ADD = [1200];
  engineMulti.operationMetrics.SUB = [1800];
  engineMulti.operationMetrics.MUL = [800];
  engineMulti.operationMetrics.DIV = [2200];
  engineMulti.operationMetrics.FRAC = [];
  engineMulti.operationMetrics.MOD = [];
  engineMulti.runTotalSolves = 4;
  engineMulti.runTotalCorrect = 3;

  const summaryMulti = engineMulti.getOperationSummary();
  assert.strictEqual(summaryMulti.honorRoll, "MUL");
  assert.strictEqual(summaryMulti.remediation, "DIV");
  assert.strictEqual(summaryMulti.accuracy, 75);

  console.log("PASS: testHonorRollAndRemediationThresholds");
}

function testCareerStoragePipelineAndSafeguards() {
  const mockStorage = {};
  global.localStorage = {
    getItem: (key) => mockStorage[key] || null,
    setItem: (key, val) => {
      mockStorage[key] = String(val);
    },
    removeItem: (key) => {
      delete mockStorage[key];
    },
    clear: () => {
      Object.keys(mockStorage).forEach((k) => delete mockStorage[k]);
    },
  };

  const updateFn = globalJs.updateCareerAnalytics;
  assert.strictEqual(
    typeof updateFn,
    "function",
    "updateCareerAnalytics must be exported",
  );

  const run1 = {
    totalSolves: 10,
    totalCorrect: 9,
    operationStats: {
      ADD: { count: 3, totalMs: 3000 },
      SUB: { count: 2, totalMs: 4000 },
      MUL: { count: 5, totalMs: 4500 },
      DIV: { count: 0, totalMs: 0 },
      FRAC: { count: 0, totalMs: 0 },
      MOD: { count: 0, totalMs: 0 },
    },
  };

  const career1 = updateFn(run1);
  assert.ok(career1, "career object returned");
  assert.strictEqual(career1.totalExamsCompleted, 1);
  assert.strictEqual(career1.totalSolves, 10);
  assert.strictEqual(career1.totalCorrect, 9);
  assert.strictEqual(career1.operationStats.ADD.count, 3);
  assert.strictEqual(career1.operationStats.ADD.totalMs, 3000);
  assert.strictEqual(career1.operationStats.ADD.avgMs, 1000);
  assert.strictEqual(career1.operationStats.SUB.count, 2);
  assert.strictEqual(career1.operationStats.SUB.totalMs, 4000);
  assert.strictEqual(career1.operationStats.SUB.avgMs, 2000);
  assert.strictEqual(career1.operationStats.MUL.count, 5);
  assert.strictEqual(career1.operationStats.MUL.totalMs, 4500);
  assert.strictEqual(career1.operationStats.MUL.avgMs, 900);
  assert.strictEqual(career1.operationStats.DIV.count, 0);
  assert.strictEqual(career1.operationStats.DIV.avgMs, null);

  const duplicate = updateFn(run1);
  assert.strictEqual(
    duplicate,
    null,
    "Duplicate call with same runSummary must return null (idempotency guard)",
  );
  assert.strictEqual(career1.totalExamsCompleted, 1);

  const run2 = {
    totalSolves: 8,
    totalCorrect: 8,
    operationStats: {
      ADD: { count: 1, totalMs: 1200 },
      SUB: { count: 1, totalMs: 1600 },
      MUL: { count: 2, totalMs: 1500 },
      DIV: { count: 4, totalMs: 8000 },
      FRAC: { count: 0, totalMs: 0 },
      MOD: { count: 0, totalMs: 0 },
    },
  };

  const career2 = updateFn(run2);
  assert.strictEqual(career2.totalExamsCompleted, 2);
  assert.strictEqual(career2.totalSolves, 18);
  assert.strictEqual(career2.totalCorrect, 17);
  assert.strictEqual(career2.operationStats.ADD.count, 4);
  assert.strictEqual(career2.operationStats.ADD.totalMs, 4200);
  assert.strictEqual(career2.operationStats.ADD.avgMs, 1050);
  assert.strictEqual(career2.operationStats.DIV.count, 4);
  assert.strictEqual(career2.operationStats.DIV.totalMs, 8000);
  assert.strictEqual(career2.operationStats.DIV.avgMs, 2000);

  const persistedRaw = mockStorage["mathinik_career_analytics"];
  assert.ok(persistedRaw, "mathinik_career_analytics in localStorage");
  assert.ok(
    !persistedRaw.includes("[1200"),
    "No raw array timestamps persisted (lean storage invariant)",
  );

  const lastTranscriptRaw = mockStorage["mathinik_last_transcript"];
  assert.ok(lastTranscriptRaw, "mathinik_last_transcript in localStorage");

  console.log("PASS: testCareerStoragePipelineAndSafeguards");
}

function testBattleHtmlTranscriptModalElements() {
  const htmlPath = path.join(__dirname, "../templates/battle.html");
  const html = fs.readFileSync(htmlPath, "utf-8");

  assert.ok(
    html.includes('id="btnDefeatViewTranscript"'),
    "btnDefeatViewTranscript must be present in battle.html",
  );
  assert.ok(
    html.includes('id="btnGraduateViewTranscript"'),
    "btnGraduateViewTranscript must be present in battle.html",
  );
  assert.ok(
    html.includes('id="modalAcademicTranscript"'),
    "modalAcademicTranscript must be present in battle.html",
  );
  assert.ok(
    html.includes("ACADEMIC DIPLOMA TRANSCRIPT • CANDIDATE DOSSIER"),
    "Modal title must be present",
  );
  assert.ok(
    html.includes('id="transcriptOverallMedian"'),
    "transcriptOverallMedian must be present",
  );
  assert.ok(
    html.includes('id="transcriptOverallAccuracy"'),
    "transcriptOverallAccuracy must be present",
  );
  assert.ok(
    html.includes('id="transcriptExamStatus"'),
    "transcriptExamStatus must be present",
  );
  assert.ok(
    html.includes('id="transcriptOperationsGrid"'),
    "transcriptOperationsGrid must be present",
  );
  assert.ok(
    html.includes('id="btnTranscriptBack"'),
    "btnTranscriptBack must be present",
  );
  assert.ok(
    html.includes('id="btnTranscriptRestart"'),
    "btnTranscriptRestart must be present",
  );

  console.log("PASS: testBattleHtmlTranscriptModalElements");
}

function testBattleCssTranscriptRules() {
  const cssPath = path.join(__dirname, "../static/css/battle.css");
  const css = fs.readFileSync(cssPath, "utf-8");

  assert.ok(
    css.includes("#modalAcademicTranscript .modal-content"),
    "#modalAcademicTranscript sizing must be in battle.css",
  );
  assert.ok(
    css.includes(".transcript-modal-scroll-wrap"),
    ".transcript-modal-scroll-wrap must be in battle.css",
  );
  assert.ok(
    css.includes(".transcript-operations-grid"),
    ".transcript-operations-grid must be in battle.css",
  );
  assert.ok(
    css.includes(".transcript-op-card"),
    ".transcript-op-card must be in battle.css",
  );
  assert.ok(
    css.includes(".badge-honor-roll"),
    ".badge-honor-roll must be in battle.css",
  );
  assert.ok(
    css.includes(".badge-remediation"),
    ".badge-remediation must be in battle.css",
  );

  console.log("PASS: testBattleCssTranscriptRules");
}

function runAll() {
  testOperationMetricsBucketingAndNormalization();
  testMedianCalculationOddEvenEmpty();
  testHonorRollAndRemediationThresholds();
  testCareerStoragePipelineAndSafeguards();
  testBattleHtmlTranscriptModalElements();
  testBattleCssTranscriptRules();
  console.log("\nALL P24 ANALYTICS TESTS PASSED CLEANLY!\n");
}

runAll();
