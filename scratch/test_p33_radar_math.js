const assert = require("assert");
const globalJs = require("../static/js/global.js");

const { computeRadarRadius, renderAcademicRadarSvg, renderOperationStatsGrid } =
  globalJs;

assert.strictEqual(typeof computeRadarRadius, "function");
assert.strictEqual(typeof renderAcademicRadarSvg, "function");
assert.strictEqual(typeof renderOperationStatsGrid, "function");

assert.strictEqual(computeRadarRadius(1000), 1.0);
assert.strictEqual(computeRadarRadius(10000), 0.15);
assert.strictEqual(computeRadarRadius(5500), 0.575);

assert.strictEqual(computeRadarRadius(500), 1.0);
assert.strictEqual(computeRadarRadius(0), 1.0);
assert.strictEqual(computeRadarRadius(-200), 1.0);
assert.strictEqual(computeRadarRadius(12000), 0.15);
assert.strictEqual(computeRadarRadius(25000), 0.15);
assert.strictEqual(computeRadarRadius(null), 0.15);
assert.strictEqual(computeRadarRadius(undefined), 0.15);
assert.strictEqual(computeRadarRadius(NaN), 0.15);

const emptyStats = {
  ADD: { count: 0, totalMs: 0, avgMs: null },
  SUB: { count: 0, totalMs: 0, avgMs: null },
  MUL: { count: 0, totalMs: 0, avgMs: null },
  DIV: { count: 0, totalMs: 0, avgMs: null },
  FRAC: { count: 0, totalMs: 0, avgMs: null },
  MOD: { count: 0, totalMs: 0, avgMs: null },
};

const emptySvg = renderAcademicRadarSvg(emptyStats);
assert.ok(emptySvg.includes("<svg"), "Must contain svg element");
assert.ok(
  emptySvg.includes('viewBox="0 0 460 320"'),
  "Must have correct viewBox",
);
assert.ok(emptySvg.includes("radar-rings"), "Must have radar rings");
assert.ok(emptySvg.includes("radar-spokes"), "Must have radar spokes");
assert.ok(emptySvg.includes("radar-poly"), "Must have radar poly");
assert.ok(emptySvg.includes("radar-nodes"), "Must have radar nodes");
assert.ok(emptySvg.includes("radar-labels"), "Must have radar labels");

const fullStats = {
  ADD: { count: 25, totalMs: 37500, avgMs: 1500 },
  SUB: { count: 18, totalMs: 45000, avgMs: 2500 },
  MUL: { count: 30, totalMs: 30000, avgMs: 1000 },
  DIV: { count: 12, totalMs: 66000, avgMs: 5500 },
  FRAC: { count: 8, totalMs: 64000, avgMs: 8000 },
  MOD: { count: 5, totalMs: 50000, avgMs: 10000 },
};

const fullSvg = renderAcademicRadarSvg(fullStats);
assert.ok(fullSvg.includes("evaluated"), "Must have evaluated labels");
assert.ok(
  fullSvg.includes("1,500ms"),
  "Must show formatted think time in title",
);

const mockContainer = {};
renderOperationStatsGrid(
  { operationStats: fullStats, totalSolves: 98, totalCorrect: 92 },
  mockContainer,
  { isCareer: true },
);
assert.ok(
  mockContainer.innerHTML.includes("transcript-metrics-banner"),
  "Must render banner for career mode",
);
assert.ok(
  mockContainer.innerHTML.includes("93.9%"),
  "Must compute career accuracy",
);
assert.ok(
  mockContainer.innerHTML.includes("AVERAGE THINK TIME"),
  "Must render AVERAGE THINK TIME",
);
assert.ok(
  mockContainer.innerHTML.includes("TOTAL SOLVES"),
  "Must render TOTAL SOLVES",
);
assert.ok(
  mockContainer.innerHTML.includes("HONOR ROLL • FASTEST"),
  "Must identify fastest operation MUL",
);
assert.ok(
  mockContainer.innerHTML.includes("REMEDIAL REQUIRED"),
  "Must identify slowest operation MOD",
);
assert.ok(
  mockContainer.innerHTML.includes(
    '<div class="transcript-op-title">ADDITION</div>',
  ),
  "Must render canonical ADDITION title",
);
assert.ok(
  !mockContainer.innerHTML.includes("ADD • ADDITION"),
  "Must debloat shortcut prefixes",
);

const battleSummary = {
  medians: {
    ADD: 1200,
    SUB: 2200,
    MUL: null,
    DIV: null,
    FRAC: null,
    MOD: null,
  },
  counts: { ADD: 4, SUB: 2, MUL: 0, DIV: 0, FRAC: 0, MOD: 0 },
  honorRoll: "ADD",
  remediation: "SUB",
};
const battleContainer = {
  classList: { contains: (cls) => cls === "transcript-operations-grid" },
};
renderOperationStatsGrid(battleSummary, battleContainer, {
  isBattleSummary: true,
  summary: battleSummary,
});
assert.ok(
  !battleContainer.innerHTML.includes("transcript-metrics-banner"),
  "Battle mode must not inject duplicate banner",
);
assert.ok(
  battleContainer.innerHTML.includes("transcript-op-card"),
  "Battle mode must render op cards",
);
assert.ok(
  battleContainer.innerHTML.includes("HONOR ROLL • FASTEST"),
  "Battle mode must render precomputed honor roll",
);
assert.ok(
  battleContainer.innerHTML.includes("REMEDIAL REQUIRED"),
  "Battle mode must render precomputed remediation",
);

const singleOpStats = {
  operationStats: {
    ADD: { count: 5, avgMs: 1400 },
    SUB: { count: 0, avgMs: null },
  },
};
const singleContainer = {};
renderOperationStatsGrid(singleOpStats, singleContainer, {});
assert.ok(
  !singleContainer.innerHTML.includes("HONOR ROLL"),
  "Must suppress badges if fewer than 2 operations are evaluated",
);
assert.ok(
  !singleContainer.innerHTML.includes("REMEDIAL"),
  "Must suppress remediation if fewer than 2 operations are evaluated",
);

console.log("ALL P33 RADAR MATH AND SHARED MATRIX TESTS PASSED!");
