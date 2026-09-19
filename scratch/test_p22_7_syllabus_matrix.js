const assert = require("assert");
const fs = require("fs");
const path = require("path");

console.log(
  "=== BATCH P22.7 TEST SUITE: SYLLABUS MATRIX & SETTINGS ERGONOMICS ===",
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
  createElement(tag) {
    return {
      tagName: tag.toUpperCase(),
      className: "",
      textContent: "",
      title: "",
      style: {},
      children: [],
      appendChild(child) {
        this.children.push(child);
        return child;
      },
      querySelector(sel) {
        return null;
      },
      querySelectorAll(sel) {
        return [];
      },
    };
  },
  addEventListener(event, cb) {
    if (event === "DOMContentLoaded" && typeof cb === "function") {
      cb();
    }
  },
  removeEventListener() {},
};

global.window = {
  dispatchEvent() {},
  addEventListener() {},
};

const SettingsManager = require("../static/js/settings_manager.js");
const perksCatalogModule = require("../static/js/data/perks_catalog.js");
global.PERKS_CATALOG = perksCatalogModule.PERKS_CATALOG;
global.PERK_SETS = perksCatalogModule.PERK_SETS;

console.log("\n[Test 1] SettingsManager Animation Pacing Triad & Setter...");
const sm = new SettingsManager();

assert.strictEqual(typeof sm.setAnimPacing, "function");
sm.setAnimPacing("off");
assert.strictEqual(sm.animPacing, "off");
assert.strictEqual(global.localStorage.getItem("mathinik_pacing"), "off");

sm.setAnimPacing("reduced");
assert.strictEqual(sm.animPacing, "reduced");

sm.setAnimPacing("full");
assert.strictEqual(sm.animPacing, "full");

sm.setAnimPacing("normal");
assert.strictEqual(sm.animPacing, "full");

console.log("PASS: Animation pacing standardized to off/reduced/full.");

console.log(
  "\n[Test 2] Three-Tier Setting Order: Left-to-Right off -> reduced -> full...",
);
const baseHtml = fs.readFileSync(
  path.join(__dirname, "../templates/base.html"),
  "utf-8",
);
const battleHtml = fs.readFileSync(
  path.join(__dirname, "../templates/battle.html"),
  "utf-8",
);

function assertGridOrder(html, gridId) {
  const gridStart = html.indexOf(`id="${gridId}"`);
  assert.ok(gridStart !== -1, `Grid ${gridId} must exist`);
  const block = html.slice(gridStart, gridStart + 1600);
  const offIdx = block.indexOf('data-value="off"');
  const reducedIdx = block.indexOf('data-value="reduced"');
  const fullIdx = block.indexOf('data-value="full"');
  assert.ok(offIdx !== -1, `${gridId} must contain data-value="off"`);
  assert.ok(reducedIdx !== -1, `${gridId} must contain data-value="reduced"`);
  assert.ok(fullIdx !== -1, `${gridId} must contain data-value="full"`);
  assert.ok(
    offIdx < reducedIdx && reducedIdx < fullIdx,
    `${gridId} buttons must follow left-to-right off -> reduced -> full order`,
  );
}

assertGridOrder(baseHtml, "shakeOptions");
assertGridOrder(baseHtml, "vfxOptions");
assertGridOrder(baseHtml, "animPacingOptions");

assertGridOrder(battleHtml, "pauseShakeOptions");
assertGridOrder(battleHtml, "pauseVfxOptions");
assertGridOrder(battleHtml, "pauseAnimPacingOptions");

console.log("PASS: All 3-tier setting grids ordered off -> reduced -> full.");

console.log("\n[Test 3] Preset Description Caption Purge...");
assert.strictEqual(
  baseHtml.includes('id="presetCaption"'),
  false,
  "base.html must not contain #presetCaption",
);
assert.strictEqual(
  battleHtml.includes('id="pausePresetCaption"'),
  false,
  "battle.html must not contain #pausePresetCaption",
);

console.log("PASS: Static preset captions completely purged.");

console.log(
  "\n[Test 4] Syllabus Matrix DOM Generation & Descending Rarity 3-Slot Grid...",
);

const globalJs = fs.readFileSync(
  path.join(__dirname, "../static/js/global.js"),
  "utf-8",
);

assert.ok(
  globalJs.includes("function renderSyllabusMatrix"),
  "global.js must define renderSyllabusMatrix",
);
assert.ok(
  globalJs.includes("function cleanPerkName"),
  "global.js must define cleanPerkName",
);

const cleanPerkStart = globalJs.indexOf("function cleanPerkName");
const renderSyllabusStart = globalJs.indexOf("function renderSyllabusMatrix");
const showRunEndSummaryStart = globalJs.indexOf("function showRunEndSummary");
assert.ok(cleanPerkStart !== -1, "cleanPerkName function must be present");
assert.ok(
  renderSyllabusStart !== -1,
  "renderSyllabusMatrix function must be present",
);

const syllabusCode = globalJs.slice(cleanPerkStart, showRunEndSummaryStart);
const fn = new Function(
  "PERKS_CATALOG",
  "PERK_SETS",
  "document",
  "window",
  `${syllabusCode}; return { cleanPerkName, renderSyllabusMatrix };`,
);
const extracted = fn(
  global.PERKS_CATALOG,
  global.PERK_SETS,
  global.document,
  global.window,
);
const extractCleanPerkName = extracted.cleanPerkName;
const extractRenderSyllabus = extracted.renderSyllabusMatrix;

assert.strictEqual(
  extractCleanPerkName("Graduate Thesis: Mental Shortcut (Thesis)"),
  "Mental Shortcut",
);
assert.strictEqual(
  extractCleanPerkName("Matrix Inversion (Legendary)"),
  "Matrix Inversion",
);
assert.strictEqual(extractCleanPerkName("Quick Sort (Rare)"), "Quick Sort");

const containerEmpty = global.document.createElement("div");
extractRenderSyllabus(containerEmpty, []);
assert.strictEqual(containerEmpty.children.length, 1);
const emptyThesisGrid = containerEmpty.children[0];
assert.ok(emptyThesisGrid.className.includes("syllabus-thesis-grid"));
assert.strictEqual(emptyThesisGrid.children.length, 6);
emptyThesisGrid.children.forEach((slot) => {
  assert.strictEqual(slot.className, "badge badge-mystery");
  assert.strictEqual(slot.textContent, "[ ??? ]");
});

const containerDrafted = global.document.createElement("div");
extractRenderSyllabus(containerDrafted, [
  "thesis_mental_shortcut",
  "scholar_spectacles",
  "rare_blood_donor",
]);

assert.strictEqual(containerDrafted.children.length, 3);
const thesisGrid = containerDrafted.children[0];
assert.strictEqual(thesisGrid.children.length, 6);
const firstThesisSlot = thesisGrid.children[0];
assert.strictEqual(firstThesisSlot.className, "badge badge-thesis");
assert.strictEqual(firstThesisSlot.textContent, "Mental Shortcut");

const setsGrid = containerDrafted.children[1];
assert.ok(setsGrid.className.includes("syllabus-sets-grid"));
assert.strictEqual(setsGrid.children.length, 1);
const cluster = setsGrid.children[0];
const titleEl = cluster.children[0];
assert.strictEqual(titleEl.textContent, "SCHOLAR SET (1/3)");

const cardsEl = cluster.children[1];
assert.strictEqual(cardsEl.children.length, 5);
const slot1 = cardsEl.children[0];
const link1 = cardsEl.children[1];
const slot2 = cardsEl.children[2];
const link2 = cardsEl.children[3];
const slot3 = cardsEl.children[4];

assert.ok(slot1.className.includes("badge-rare"));
assert.strictEqual(slot1.textContent, "Prism Spectacles");
assert.strictEqual(link1.className, "set-chain-link");
assert.strictEqual(slot2.className, "badge badge-mystery");
assert.strictEqual(slot2.textContent, "[ ??? ]");
assert.strictEqual(link2.className, "set-chain-link");
assert.strictEqual(slot3.className, "badge badge-mystery");
assert.strictEqual(slot3.textContent, "[ ??? ]");

assert.ok(
  link1.style.background.includes("linear-gradient(to right,"),
  "Chain links must use linear-gradient",
);
assert.ok(
  link1.style.background.includes("50%"),
  "Chain links must use sharp 50% split",
);
assert.ok(
  link1.style.background.includes("#1e293b"),
  "Chain link to unacquired slot must use #1e293b",
);

const standaloneContainer = containerDrafted.children[2];
assert.ok(
  standaloneContainer.className.includes("syllabus-standalone-container"),
);
assert.strictEqual(standaloneContainer.children.length, 1);
assert.strictEqual(
  standaloneContainer.children[0].textContent,
  "Blood Donor's Honor",
);

console.log("PASS: Syllabus matrix DOM generation verified.");

console.log("\n[Test 5] CSS Verification for Matrix & Scroll Framing...");
const css = fs.readFileSync(
  path.join(__dirname, "../static/css/battle.css"),
  "utf-8",
);

assert.ok(css.includes(".defeat-modal-scroll-wrap"));
assert.ok(css.includes(".graduate-modal-scroll-wrap"));
assert.ok(css.includes(".syllabus-thesis-grid"));
assert.ok(css.includes(".syllabus-sets-grid"));
assert.ok(css.includes(".set-cluster-cards"));
assert.ok(css.includes(".set-chain-link"));
assert.ok(css.includes(".badge-mystery"));
assert.ok(css.includes(".defeat-action-btn"));

assert.ok(css.includes("repeat(6, 1fr)"));
assert.ok(css.includes("repeat(3, 1fr)"));
assert.ok(css.includes("flex-wrap: nowrap;"));

console.log("PASS: CSS matrix rules and scroll framing verified.");

console.log(
  "\nSUCCESS: All P22.7 Syllabus Matrix & Ergonomics tests passed successfully!",
);
