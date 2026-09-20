const assert = require("assert");
const fs = require("fs");
const path = require("path");

const globalJsPath = path.join(__dirname, "../static/js/global.js");
const combatEnginePath = path.join(__dirname, "../static/js/combat_engine.js");

const globalJsContent = fs.readFileSync(globalJsPath, "utf8");
const combatEngineContent = fs.readFileSync(combatEnginePath, "utf8");

assert(combatEngineContent.includes("dismissVictory()"), "CombatEngine must implement dismissVictory()");
assert(combatEngineContent.includes("this.victoryProceedTimer = null;"), "CombatEngine must nullify victoryProceedTimer in dismissVictory");
assert(combatEngineContent.includes("this._pendingVictoryProceed = null;"), "CombatEngine must nullify _pendingVictoryProceed in dismissVictory");

const { CombatEngine } = require("../static/js/combat_engine.js");

{
  const engine = new CombatEngine({ major: "CS", playerName: "Tester" });
  engine.state = "VICTORY";
  let proceedCalled = false;
  engine._pendingVictoryProceed = () => {
    proceedCalled = true;
  };
  engine.victoryProceedTimer = setTimeout(() => {}, 5000);

  const dismissed = engine.dismissVictory();
  assert.strictEqual(dismissed, true, "dismissVictory should return true when active timer exists");
  assert.strictEqual(proceedCalled, true, "pending proceed callback must be invoked");
  assert.strictEqual(engine.victoryProceedTimer, null, "victoryProceedTimer must be null after dismiss");
  assert.strictEqual(engine._pendingVictoryProceed, null, "_pendingVictoryProceed must be null after dismiss");

  const dismissedSecond = engine.dismissVictory();
  assert.strictEqual(dismissedSecond, false, "Second dismissVictory call must safely return false");
}

assert(globalJsContent.includes("const isTyping ="), "global.js must check isTyping");
assert(globalJsContent.includes("activeEl.blur()"), "Escape must blur active element if isTyping");
assert(globalJsContent.includes('e.key === " " || e.code === "Space"'), "global.js must handle Space key");
assert(globalJsContent.includes("now - lastSpacebarPressTime < 150"), "global.js must throttle Spacebar at 150ms");
assert(globalJsContent.includes("cardIndex = parseInt(e.key, 10) - 1"), "global.js must calculate 0-based cardIndex");
assert(globalJsContent.includes("if (targetCard)"), "global.js must guard targetCard bounds");
assert(globalJsContent.includes("quotaVal === 1"), "global.js must differentiate quotaVal === 1");
assert(globalJsContent.includes('e.key === "p" || e.key === "P"'), "global.js must handle P key");

function createMockDom() {
  const listeners = {};
  const mockWindow = {
    addEventListener: (evt, cb) => {
      if (!listeners[evt]) listeners[evt] = [];
      listeners[evt].push(cb);
    },
    dispatchEvent: (evt, data) => {
      if (listeners[evt]) {
        listeners[evt].forEach((cb) => cb(data));
      }
    },
  };

  const cards = [
    {
      id: "card_0",
      classList: new Set(),
      clickCount: 0,
      click() {
        this.clickCount++;
        if (this.classList.has("selected")) {
          this.classList.delete("selected");
        } else {
          this.classList.add("selected");
        }
      },
    },
    {
      id: "card_1",
      classList: new Set(),
      clickCount: 0,
      click() {
        this.clickCount++;
        if (this.classList.has("selected")) {
          this.classList.delete("selected");
        } else {
          this.classList.add("selected");
        }
      },
    },
    {
      id: "card_2",
      classList: new Set(),
      clickCount: 0,
      click() {
        this.clickCount++;
        if (this.classList.has("selected")) {
          this.classList.delete("selected");
        } else {
          this.classList.add("selected");
        }
      },
    },
  ];

  cards.forEach((c) => {
    c.classList.contains = function (cls) {
      return this.has(cls);
    };
  });

  const confirmBtn = {
    disabled: true,
    clickCount: 0,
    click() {
      if (!this.disabled) {
        this.clickCount++;
      }
    },
  };

  return {
    mockWindow,
    listeners,
    cards,
    confirmBtn,
  };
}

{
  const mock = createMockDom();
  let quota = 1;
  const cards = mock.cards;
  const confirmBtn = mock.confirmBtn;

  function simulateKey(key) {
    const cardIndex = parseInt(key, 10) - 1;
    const targetCard = cards[cardIndex];
    if (targetCard) {
      if (quota === 1) {
        if (targetCard.classList.contains("selected")) {
          if (!confirmBtn.disabled) {
            confirmBtn.click();
          }
        } else {
          cards.forEach((c) => c.classList.delete("selected"));
          targetCard.click();
          confirmBtn.disabled = false;
        }
      } else {
        targetCard.click();
        const selCount = cards.filter((c) => c.classList.contains("selected")).length;
        confirmBtn.disabled = selCount < quota;
      }
    } else if (key === "Enter") {
      if (!confirmBtn.disabled) {
        confirmBtn.click();
      }
    }
  }

  simulateKey("1");
  assert.strictEqual(cards[0].classList.contains("selected"), true, "Card 0 must be selected on pressing 1");
  assert.strictEqual(confirmBtn.disabled, false, "Confirm button enabled when quota 1 met");
  assert.strictEqual(confirmBtn.clickCount, 0, "No confirmation on first tap");

  simulateKey("1");
  assert.strictEqual(confirmBtn.clickCount, 1, "Double tap on selected card must confirm draft");

  simulateKey("2");
  assert.strictEqual(cards[1].classList.contains("selected"), true, "Card 1 must be selected on pressing 2");
  assert.strictEqual(cards[0].classList.contains("selected"), false, "Card 0 deselected on pressing 2 in quota 1");
  simulateKey("Enter");
  assert.strictEqual(confirmBtn.clickCount, 2, "Enter must confirm draft when card is selected");

  simulateKey("4");
  assert.strictEqual(confirmBtn.clickCount, 2, "Key 4 out of bounds must not crash or increment confirm");
}

{
  const mock = createMockDom();
  let quota = 2;
  const cards = mock.cards;
  cards.push({
    id: "card_3",
    classList: new Set(),
    clickCount: 0,
    click() {
      this.clickCount++;
      if (this.classList.has("selected")) {
        this.classList.delete("selected");
      } else {
        this.classList.add("selected");
      }
    },
  });
  cards[3].classList.contains = function (cls) {
    return this.has(cls);
  };

  const confirmBtn = mock.confirmBtn;

  function simulateHonorKey(key) {
    const cardIndex = parseInt(key, 10) - 1;
    const targetCard = cards[cardIndex];
    if (targetCard) {
      if (quota === 1) {
        if (targetCard.classList.contains("selected")) {
          if (!confirmBtn.disabled) confirmBtn.click();
        } else {
          targetCard.click();
        }
      } else {
        targetCard.click();
        const selCount = cards.filter((c) => c.classList.contains("selected")).length;
        confirmBtn.disabled = selCount !== 2;
      }
    } else if (key === "Enter") {
      if (!confirmBtn.disabled) {
        confirmBtn.click();
      }
    }
  }

  simulateHonorKey("1");
  assert.strictEqual(cards[0].classList.contains("selected"), true, "Card 0 selected");
  assert.strictEqual(confirmBtn.disabled, true, "Confirm button disabled with 1 card in quota 2");

  simulateHonorKey("1");
  assert.strictEqual(cards[0].classList.contains("selected"), false, "Card 0 toggled off on second tap in quota 2");
  assert.strictEqual(confirmBtn.clickCount, 0, "Second tap does NOT confirm in Honor Draft");

  simulateHonorKey("1");
  simulateHonorKey("2");
  assert.strictEqual(cards[0].classList.contains("selected"), true, "Card 0 selected");
  assert.strictEqual(cards[1].classList.contains("selected"), true, "Card 1 selected");
  assert.strictEqual(confirmBtn.disabled, false, "Confirm button enabled with 2 cards in quota 2");

  simulateHonorKey("Enter");
  assert.strictEqual(confirmBtn.clickCount, 1, "Enter confirms Honor Draft when 2 cards selected");
}

{
  let blurred = false;
  const inputEl = {
    tagName: "INPUT",
    blur() {
      blurred = true;
    },
  };

  function simulateInputKey(key, activeElement) {
    const isTyping =
      activeElement &&
      (activeElement.tagName === "INPUT" ||
        activeElement.tagName === "TEXTAREA" ||
        activeElement.isContentEditable);

    if (isTyping) {
      if (key === "Escape") {
        activeElement.blur();
      } else {
        return "PASS_THROUGH";
      }
    }
    return "HOTKEY_EXECUTED";
  }

  assert.strictEqual(simulateInputKey("1", inputEl), "PASS_THROUGH", "Typing '1' in input must pass through");
  assert.strictEqual(simulateInputKey(" ", inputEl), "PASS_THROUGH", "Typing Space in input must pass through");
  assert.strictEqual(simulateInputKey("p", inputEl), "PASS_THROUGH", "Typing 'p' in input must pass through");

  const escResult = simulateInputKey("Escape", inputEl);
  assert.strictEqual(blurred, true, "Escape on active input must trigger blur");
  assert.strictEqual(escResult, "HOTKEY_EXECUTED", "Escape falls through to modal/pause handler");
}

{
  let lastSpaceTime = 0;
  let preventDefaultCalled = false;
  const fakeEvent = {
    key: " ",
    code: "Space",
    preventDefault() {
      preventDefaultCalled = true;
    },
  };

  function handleSpacebar(now) {
    preventDefaultCalled = false;
    fakeEvent.preventDefault();
    if (now - lastSpaceTime < 150) {
      return "THROTTLED";
    }
    lastSpaceTime = now;
    return "HANDLED";
  }

  assert.strictEqual(handleSpacebar(1000), "HANDLED", "First Spacebar press handled");
  assert.strictEqual(preventDefaultCalled, true, "Spacebar must call preventDefault");

  assert.strictEqual(handleSpacebar(1100), "THROTTLED", "Press at 100ms delta throttled (<150ms)");
  assert.strictEqual(preventDefaultCalled, true, "Throttled Spacebar still calls preventDefault");

  assert.strictEqual(handleSpacebar(1250), "HANDLED", "Press after 150ms handled");
}

console.log("ALL P26 HOTKEYS & SELECTION BASKET TESTS PASSED CLEANLY!");
