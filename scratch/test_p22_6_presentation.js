const assert = require("assert");
const fs = require("fs");
const path = require("path");

console.log(
  "=== BATCH P22.6 TEST SUITE: PRESENTATION, SET SYNERGIES & SETTINGS MATRIX ===",
);

global.localStorage = {
  _store: {},
  getItem(key) {
    return this._store[key] || null;
  },
  setItem(key, val) {
    this._store[key] = String(val);
  },
  removeItem(key) {
    delete this._store[key];
  },
  clear() {
    this._store = {};
  },
};

global.sessionStorage = {
  _store: {},
  getItem(key) {
    return this._store[key] || null;
  },
  setItem(key, val) {
    this._store[key] = String(val);
  },
  removeItem(key) {
    delete this._store[key];
  },
  clear() {
    this._store = {};
  },
};

global.document = {
  body: {
    classList: {
      _classes: new Set(),
      add(...cls) {
        cls.forEach((c) => this._classes.add(c));
      },
      remove(...cls) {
        cls.forEach((c) => this._classes.delete(c));
      },
      contains(c) {
        return this._classes.has(c);
      },
      toggle(c, force) {
        if (force !== undefined) {
          if (force) this._classes.add(c);
          else this._classes.delete(c);
          return force;
        }
        if (this._classes.has(c)) {
          this._classes.delete(c);
          return false;
        } else {
          this._classes.add(c);
          return true;
        }
      },
    },
  },
  querySelectorAll() {
    return [];
  },
  getElementById() {
    return null;
  },
};

global.window = {
  dispatchEvent() {},
  addEventListener() {},
};

const SettingsManager = require("../static/js/settings_manager.js");

console.log("\n[Test 1] Canonical Graphics Preset Matrix in Lockstep...");
const sm = new SettingsManager();

sm.setGraphicsPreset("low");
assert.strictEqual(sm.vfxQuality, "off");
assert.strictEqual(sm.screenShake, "off");
assert.strictEqual(sm.vignette, "off");
assert.strictEqual(sm.particles, "off");
sm.evaluateGraphicsPreset();
assert.strictEqual(sm.graphicsPreset, "low");
assert.strictEqual(document.body.classList.contains("vfx-off"), true);
assert.strictEqual(document.body.classList.contains("vfx-reduced"), false);
assert.strictEqual(document.body.classList.contains("vfx-full"), false);

sm.particles = false;
sm.evaluateGraphicsPreset();
assert.strictEqual(sm.graphicsPreset, "low");

sm.setGraphicsPreset("medium");
assert.strictEqual(sm.vfxQuality, "reduced");
assert.strictEqual(sm.screenShake, "reduced");
assert.strictEqual(sm.vignette, "off");
assert.strictEqual(sm.particles, "on");
sm.evaluateGraphicsPreset();
assert.strictEqual(sm.graphicsPreset, "medium");
assert.strictEqual(document.body.classList.contains("vfx-off"), false);
assert.strictEqual(document.body.classList.contains("vfx-reduced"), true);

sm.particles = true;
sm.evaluateGraphicsPreset();
assert.strictEqual(sm.graphicsPreset, "medium");

sm.setGraphicsPreset("high");
assert.strictEqual(sm.vfxQuality, "full");
assert.strictEqual(sm.screenShake, "full");
assert.strictEqual(sm.vignette, "on");
assert.strictEqual(sm.particles, "on");
sm.evaluateGraphicsPreset();
assert.strictEqual(sm.graphicsPreset, "high");
assert.strictEqual(document.body.classList.contains("vfx-full"), true);

sm.vfxQuality = "custom_test";
sm.evaluateGraphicsPreset();
assert.strictEqual(sm.graphicsPreset, "custom");
console.log(
  "PASS: Graphics preset matrix verified in lockstep across all tiers.",
);

console.log("\n[Test 2] CSS Assertions for Corridor Mode & Defeat Syllabus...");
const cssContent = fs.readFileSync(
  path.join(__dirname, "../static/css/battle.css"),
  "utf-8",
);

assert.ok(
  cssContent.includes(".answer-input-wrapper.corridor-mode #answerInput") &&
    cssContent.includes("display: none !important;"),
  "CSS must suppress #answerInput under .answer-input-wrapper.corridor-mode",
);

assert.ok(
  cssContent.includes(".answer-input-wrapper.corridor-mode #equationEquals") &&
    cssContent.includes("display: none !important;"),
  "CSS must suppress #equationEquals under .answer-input-wrapper.corridor-mode",
);

assert.ok(
  cssContent.includes(".answer-input-wrapper.corridor-mode #problemDisplay") &&
    cssContent.includes("letter-spacing: 0.15em;"),
  "CSS must center and format #problemDisplay under corridor-mode",
);

assert.ok(
  cssContent.includes(".syllabus-thesis-spotlight"),
  "CSS must define .syllabus-thesis-spotlight",
);
assert.ok(
  cssContent.includes(".syllabus-thesis-spotlight.unattained"),
  "CSS must define .syllabus-thesis-spotlight.unattained",
);
assert.ok(
  cssContent.includes(".syllabus-set-cluster"),
  "CSS must define .syllabus-set-cluster",
);
assert.ok(
  cssContent.includes(".set-cluster-cards") &&
    cssContent.includes("flex-wrap: nowrap;"),
  "CSS must lock chain link axis with flex-wrap: nowrap on .set-cluster-cards",
);
assert.ok(
  cssContent.includes(".set-chain-link") && cssContent.includes("width: 20px;"),
  "CSS must style .set-chain-link with 20px width",
);
assert.ok(
  cssContent.includes(".badge-thesis") && cssContent.includes("#f43f5e"),
  "CSS must style .badge-thesis with crimson color #f43f5e",
);
assert.ok(
  cssContent.includes(".badge-legendary") && cssContent.includes("#facc15"),
  "CSS must style .badge-legendary with gold color #facc15",
);
assert.ok(
  cssContent.includes(".badge-epic") && cssContent.includes("#a855f7"),
  "CSS must style .badge-epic with purple color #a855f7",
);
assert.ok(
  cssContent.includes(".badge-rare") && cssContent.includes("#38bdf8"),
  "CSS must style .badge-rare with cyan color #38bdf8",
);
assert.ok(
  cssContent.includes(".badge-common") && cssContent.includes("#94a3b8"),
  "CSS must style .badge-common with slate color #94a3b8",
);
assert.ok(
  cssContent.includes(".badge-mystery") && cssContent.includes("#64748b"),
  "CSS must style .badge-mystery with dimmed color #64748b",
);

console.log("PASS: All CSS layout and syllabus rules verified.");

console.log("\n[Test 3] Template Assertions for battle.html...");
const htmlContent = fs.readFileSync(
  path.join(__dirname, "../templates/battle.html"),
  "utf-8",
);

assert.ok(
  htmlContent.includes('class="answer-input-wrapper equation-display"') &&
    htmlContent.includes('id="problemPromptBox"'),
  "battle.html must include equation-display class on problemPromptBox",
);
assert.ok(
  htmlContent.includes('class="fighter-pod enemy-pod" id="enemyFighterPod"') ||
    (htmlContent.includes('class="fighter-pod enemy-pod"') &&
      htmlContent.includes('id="enemyFighterPod"')),
  "battle.html must include enemy-pod class on enemyFighterPod",
);
console.log("PASS: battle.html markup invariants verified.");

console.log(
  "\n[Test 4] Syllabus Partitioning Logic & Split Linear-Gradients...",
);
const globalJsContent = fs.readFileSync(
  path.join(__dirname, "../static/js/global.js"),
  "utf-8",
);

assert.ok(
  (globalJsContent.includes("syllabus-thesis-spotlight") ||
    globalJsContent.includes("syllabus-thesis-grid")) &&
    (globalJsContent.includes("[???]") || globalJsContent.includes("[ ??? ]")),
  "global.js must render [???] placeholder in unattained thesis spotlight",
);

assert.ok(
  globalJsContent.includes("syllabus-set-cluster") &&
    globalJsContent.includes("set-chain-link") &&
    globalJsContent.includes("linear-gradient(to right,"),
  "global.js must render .syllabus-set-cluster and .set-chain-link with split linear-gradients",
);

assert.ok(
  globalJsContent.includes("syllabus-standalone-container"),
  "global.js must render .syllabus-standalone-container for orphan and standalone perks",
);

console.log("PASS: Syllabus partitioning logic verified in global.js.");

console.log(
  "\n[Test 5] Proportional Combat Hit FX (Shockwave Scales: 27, 18, 12 & Suppression)...",
);

assert.ok(
  globalJsContent.includes(
    "triggerCombatShockwave(enemySlot, shockScale, vBias)",
  ),
  "global.js must invoke triggerCombatShockwave on player hits",
);

assert.ok(
  globalJsContent.includes(
    "triggerCombatShockwave(playerSlot, shockScale, 0.48)",
  ),
  "global.js must invoke triggerCombatShockwave on enemy hits",
);

assert.ok(
  globalJsContent.includes("const shockScale = spellData.isCrit ? 27 : 18;"),
  "global.js must assign scale 27 for player crits and 18 for player normal hits",
);

assert.ok(
  globalJsContent.includes("const shockScale = spellData.isCrit ? 18 : 12;"),
  "global.js must assign scale 18 for enemy crits and 12 for enemy normal hits",
);

assert.ok(
  globalJsContent.includes("isEnemySuppressed") &&
    globalJsContent.includes("spellData.isBlunder"),
  "global.js must suppress shockwaves on enemy blunder",
);

assert.ok(
  globalJsContent.includes("isSuppressed") &&
    globalJsContent.includes("spellData.isDud"),
  "global.js must suppress shockwaves on player dud",
);

console.log("PASS: 3-tier shockwave scales and suppression verified.");

console.log(
  "\nSUCCESS: All P22.6 Presentation & Set Synergy tests passed successfully!",
);
