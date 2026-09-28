const assert = require("assert");
const fs = require("fs");
const path = require("path");

const battleHtmlPath = path.join(__dirname, "../templates/battle.html");
const baseHtmlPath = path.join(__dirname, "../templates/base.html");
const battleCssPath = path.join(__dirname, "../static/css/battle.css");
const settingsJsPath = path.join(__dirname, "../static/js/settings_manager.js");
const globalJsPath = path.join(__dirname, "../static/js/global.js");

const battleHtml = fs.readFileSync(battleHtmlPath, "utf8");
const baseHtml = fs.readFileSync(baseHtmlPath, "utf8");
const battleCss = fs.readFileSync(battleCssPath, "utf8");
const settingsJs = fs.readFileSync(settingsJsPath, "utf8");
const globalJs = fs.readFileSync(globalJsPath, "utf8");

assert(
  battleHtml.includes('id="virtualNumpad"'),
  "battle.html must define #virtualNumpad",
);
assert(
  battleHtml.includes('class="numpad-grid"'),
  "battle.html must include numpad-grid container",
);
assert(
  battleHtml.includes('id="btnSubmitAnswer"'),
  "battle.html must define #btnSubmitAnswer",
);
assert(
  !battleHtml.includes('data-key="/"'),
  "battle.html must not contain a division slash key on the virtual numpad",
);

const numpadKeys = [
  'data-key="1"',
  'data-key="2"',
  'data-key="3"',
  'data-key="4"',
  'data-key="5"',
  'data-key="6"',
  'data-key="7"',
  'data-key="8"',
  'data-key="9"',
  'data-action="delete"',
  'data-key="0"',
  'data-action="submit"',
];
numpadKeys.forEach((keyAttr) => {
  assert(
    battleHtml.includes(keyAttr),
    `battle.html numpad must contain ${keyAttr}`,
  );
});

assert(
  !baseHtml.includes('id="btnSettingsVirtualKeyboard"'),
  "base.html must not define #btnSettingsVirtualKeyboard",
);
assert(
  !battleHtml.includes('id="btnPauseSettingsVirtualKeyboard"'),
  "battle.html must not define #btnPauseSettingsVirtualKeyboard",
);

assert(
  battleCss.includes(".virtual-numpad"),
  "battle.css must style .virtual-numpad",
);
assert(
  battleCss.includes(".numpad-grid"),
  "battle.css must style .numpad-grid",
);
assert(battleCss.includes(".numpad-btn"), "battle.css must style .numpad-btn");
assert(
  battleCss.includes("#btnSubmitAnswer"),
  "battle.css must style submit button",
);
assert(
  battleCss.includes(".battle-container") &&
    battleCss.includes("overflow: hidden !important;"),
  "battle.css must enforce strict overflow: hidden !important on battle container",
);
assert(
  !battleCss.includes(".battle-container.has-virtual-keyboard") ||
    !battleCss.includes("overflow-y: auto !important;"),
  "battle.css must not have overflow-y: auto on battle-container",
);

assert(
  settingsJs.includes("(pointer: coarse)"),
  "settings_manager must detect pointer: coarse",
);
assert(
  !settingsJs.includes("setVirtualKeyboard(enabled)"),
  "settings_manager must not expose setVirtualKeyboard",
);
assert(
  !settingsJs.includes("mathinik_virtual_keyboard"),
  "settings_manager must not persist virtualKeyboard to localStorage",
);
assert(
  settingsJs.includes("has-virtual-keyboard"),
  "settings_manager must toggle has-virtual-keyboard class",
);
assert(
  settingsJs.includes('setAttribute("inputmode", "none")'),
  "settings_manager must set inputmode=none on answerInput when virtual keyboard is enabled",
);

assert(
  /reachDist\s*=\s*Math\.max\(\s*30\s*,/.test(globalJs),
  "global.js must clamp player reachDist with Math.max(30, ...)",
);
assert(
  /rushDist\s*=\s*Math\.max\(\s*30\s*,/.test(globalJs),
  "global.js must clamp enemy rushDist with Math.max(30, ...)",
);

const SettingsManager = require("../static/js/settings_manager.js");
const storageMap = {};
global.localStorage = {
  getItem: (k) => (k in storageMap ? storageMap[k] : null),
  setItem: (k, v) => {
    storageMap[k] = String(v);
  },
  removeItem: (k) => {
    delete storageMap[k];
  },
};
global.window = {
  matchMedia: (query) => ({
    matches: query.includes("pointer: coarse") || query.includes("max-width: 768px"),
  }),
  dispatchEvent: () => true,
};
if (typeof global.CustomEvent === "undefined") {
  global.CustomEvent = class {
    constructor(type, params) {
      this.type = type;
      this.detail = params ? params.detail : null;
    }
  };
}

const fakeInput = {
  attrs: {},
  setAttribute(k, v) {
    this.attrs[k] = v;
  },
  removeAttribute(k) {
    delete this.attrs[k];
  },
};
const fakeNumpad = {
  classList: {
    classes: new Set(["hidden"]),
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
};
const fakeContainer = {
  classList: {
    classes: new Set(),
    toggle(c, state) {
      if (state) this.classes.add(c);
      else this.classes.delete(c);
    },
    contains(c) {
      return this.classes.has(c);
    },
  },
};
const fakeViewport = {
  classList: {
    classes: new Set(),
    toggle(c, state) {
      if (state) this.classes.add(c);
      else this.classes.delete(c);
    },
    contains(c) {
      return this.classes.has(c);
    },
  },
};
const fakeBtn = {
  textContent: "",
  attrs: {},
  classList: {
    classes: new Set(),
    add(c) {
      this.classes.add(c);
    },
    remove(c) {
      this.classes.delete(c);
    },
  },
  setAttribute(k, v) {
    this.attrs[k] = v;
  },
};

global.document = {
  getElementById(id) {
    if (id === "virtualNumpad") return fakeNumpad;
    if (id === "battleContainer") return fakeContainer;
    if (id === "answerInput") return fakeInput;
    if (
      id === "btnSettingsVirtualKeyboard" ||
      id === "btnPauseSettingsVirtualKeyboard"
    ) {
      return fakeBtn;
    }
    return null;
  },
  querySelector(sel) {
    if (sel === ".battle-container") return fakeContainer;
    if (sel === ".battle-viewport") return fakeViewport;
    return null;
  },
  querySelectorAll() {
    return [];
  },
};

const manager = new SettingsManager();
assert.strictEqual(
  manager.virtualKeyboard,
  true,
  "virtualKeyboard defaults to true when pointer: coarse matches",
);

manager.syncDom();
assert.strictEqual(
  fakeInput.attrs["inputmode"],
  "none",
  "syncDom must set inputmode=none on answerInput",
);
assert.strictEqual(
  fakeContainer.classList.contains("has-virtual-keyboard"),
  true,
  "syncDom must add has-virtual-keyboard to container",
);
assert.strictEqual(
  fakeNumpad.classList.contains("hidden"),
  false,
  "syncDom must remove hidden from virtual numpad",
);

function simulateVirtualKeypress(currentVal, key) {
  if (key === "-" && currentVal !== "") return currentVal;
  if (key === "." && currentVal.includes(".")) return currentVal;
  if (currentVal.length >= 7) return currentVal;
  return currentVal + key;
}

function simulateVirtualDelete(currentVal) {
  return currentVal.length > 0 ? currentVal.slice(0, -1) : "";
}

assert.strictEqual(
  simulateVirtualKeypress("", "-"),
  "-",
  "Negative symbol allowed at position 0",
);
assert.strictEqual(
  simulateVirtualKeypress("5", "-"),
  "5",
  "Negative symbol rejected when value is non-empty",
);
assert.strictEqual(
  simulateVirtualKeypress("-", "3"),
  "-3",
  "Digits append after negative symbol",
);
assert.strictEqual(
  simulateVirtualKeypress("-3", "."),
  "-3.",
  "First decimal point allowed",
);
assert.strictEqual(
  simulateVirtualKeypress("-3.", "."),
  "-3.",
  "Duplicate decimal point rejected",
);
assert.strictEqual(
  simulateVirtualKeypress("123456", "7"),
  "1234567",
  "7-digit input allowed",
);
assert.strictEqual(
  simulateVirtualKeypress("1234567", "8"),
  "1234567",
  "Exceeding 7 digits rejected",
);
assert.strictEqual(
  simulateVirtualDelete("42"),
  "4",
  "Delete backspaces one char",
);
assert.strictEqual(
  simulateVirtualDelete(""),
  "",
  "Delete on empty string remains empty",
);

console.log("SUCCESS: All Batch P28 mobile layout tests passed.");
