class InputController {
  constructor(options = {}) {
    this.options = options;
    this.eventBus = options.eventBus || (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) || null;
    this.sfx = options.sfx || null;
    this.onSubmit = options.onSubmit || null;
    this.onInput = options.onInput || null;
    this.onPause = options.onPause || null;
    this.onReroll = options.onReroll || null;
    this.onSkip = options.onSkip || null;

    this.inputEl = null;
    this.formEl = null;
    this.numpadEl = null;
    this.pipsContainer = null;
    this.enabled = true;
    this.lastSubmitTime = 0;
    this.debounceMs = options.debounceMs || 50;

    this.boundKeyHandler = this.handleKeyDown.bind(this);
    this.boundNumpadHandler = this.handleNumpadClick.bind(this);
    this.boundFormHandler = this.handleFormSubmit.bind(this);
  }

  mount(root = (typeof document !== "undefined" ? document : null)) {
    if (!root) return;
    try {
      this.inputEl = root.getElementById ? root.getElementById("answerInput") : root.querySelector("#answerInput");
      this.formEl = root.getElementById ? root.getElementById("answerForm") : root.querySelector("#answerForm");
      this.numpadEl = root.getElementById ? root.getElementById("virtualNumpad") : root.querySelector("#virtualNumpad");
      this.pipsContainer = root.getElementById ? root.getElementById("agiPipsContainer") : root.querySelector("#agiPipsContainer");

      if (this.formEl) {
        this.formEl.addEventListener("submit", this.boundFormHandler);
      }
      if (this.inputEl) {
        this.inputEl.addEventListener("keydown", this.boundKeyHandler);
      }
      if (this.numpadEl) {
        this.numpadEl.addEventListener("click", this.boundNumpadHandler);
        this.numpadEl.addEventListener("pointerdown", (e) => e.preventDefault());
        this.numpadEl.addEventListener("mousedown", (e) => e.preventDefault());
      }
      if (typeof window !== "undefined") {
        window.addEventListener("keydown", this.boundKeyHandler);
      }
    } catch (e) {}
  }

  unmount() {
    try {
      if (this.formEl) {
        this.formEl.removeEventListener("submit", this.boundFormHandler);
      }
      if (this.inputEl) {
        this.inputEl.removeEventListener("keydown", this.boundKeyHandler);
      }
      if (this.numpadEl) {
        this.numpadEl.removeEventListener("click", this.boundNumpadHandler);
      }
      if (typeof window !== "undefined") {
        window.removeEventListener("keydown", this.boundKeyHandler);
      }
    } catch (e) {}
  }

  handleFormSubmit(e) {
    if (e && typeof e.preventDefault === "function") {
      e.preventDefault();
    }
    this.submit();
  }

  handleKeyDown(e) {
    if (!this.enabled || !e) return;
    const key = e.key;
    if (key === "Escape") {
      if (typeof this.onPause === "function") {
        this.onPause();
      }
      if (this.eventBus && typeof this.eventBus.emit === "function") {
        this.eventBus.emit("INPUT_PAUSE", {});
      }
      return;
    }
    if (key === "Enter") {
      if (e.target === this.inputEl || e.target === (typeof document !== "undefined" ? document.body : null)) {
        if (typeof e.preventDefault === "function") e.preventDefault();
        this.submit();
      }
      return;
    }
    if (e.target !== this.inputEl && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (/^[0-9a-fA-F]$/.test(key) || key === "-" || key === "." || key === "/") {
        this.appendKey(key);
      } else if (key === "Backspace") {
        this.backspace();
      }
    }
  }

  handleNumpadClick(e) {
    if (!this.enabled || !e || !e.target) return;
    try {
      const btn = e.target.closest("button");
      if (!btn) return;
      const key = btn.getAttribute("data-key");
      const action = btn.getAttribute("data-action");
      if (key) {
        this.appendKey(key);
      } else if (action === "delete" || action === "backspace") {
        this.backspace();
      } else if (action === "submit") {
        this.submit();
      }
    } catch (err) {}
  }

  appendKey(char) {
    if (!this.enabled) return;
    try {
      const cur = this.getValue();
      if (char === "-" && cur !== "") return;
      if (char === "." && cur.includes(".")) return;
      if (char === "/" && cur.includes("/")) return;
      if (cur.length >= 7) return;
      this.setValue(cur + char);
      if (this.sfx && typeof this.sfx.playKeyClick === "function") {
        this.sfx.playKeyClick();
      }
      if (typeof this.onInput === "function") {
        this.onInput(this.getValue());
      }
      if (this.eventBus && typeof this.eventBus.emit === "function") {
        this.eventBus.emit("INPUT_CHANGE", { value: this.getValue() });
      }
    } catch (e) {}
  }

  backspace() {
    if (!this.enabled) return;
    try {
      const cur = this.getValue();
      if (cur.length > 0) {
        this.setValue(cur.slice(0, -1));
        if (this.sfx && typeof this.sfx.playKeyClick === "function") {
          this.sfx.playKeyClick();
        }
        if (typeof this.onInput === "function") {
          this.onInput(this.getValue());
        }
        if (this.eventBus && typeof this.eventBus.emit === "function") {
          this.eventBus.emit("INPUT_CHANGE", { value: this.getValue() });
        }
      }
    } catch (e) {}
  }

  clear() {
    this.setValue("");
    if (this.eventBus && typeof this.eventBus.emit === "function") {
      this.eventBus.emit("INPUT_CLEAR", {});
    }
  }

  getValue() {
    if (!this.inputEl) return "";
    return this.inputEl.value || "";
  }

  setValue(val) {
    if (this.inputEl) {
      this.inputEl.value = val;
      try {
        this.inputEl.dispatchEvent(new Event("input", { bubbles: true }));
      } catch (e) {}
    }
  }

  submit() {
    const now = performance.now();
    if (now - this.lastSubmitTime < this.debounceMs) {
      return;
    }
    this.lastSubmitTime = now;
    const val = this.getValue().trim();
    if (val === "") return;
    if (typeof this.onSubmit === "function") {
      this.onSubmit(val);
    }
    if (this.eventBus && typeof this.eventBus.emit === "function") {
      this.eventBus.emit("INPUT_SUBMIT", { value: val });
    }
  }

  renderAgilityPips(count = 0, max = 3) {
    if (!this.pipsContainer) return;
    try {
      const safeCount = Math.max(0, Math.min(count, max));
      let html = "";
      for (let i = 0; i < max; i++) {
        const active = i < safeCount;
        html += `<span class="agi-pip ${active ? "active" : ""}" style="display:inline-block;width:6px;height:6px;border-radius:50%;background:${active ? "#38bdf8" : "rgba(255,255,255,0.18)"};box-shadow:${active ? "0 0 6px #38bdf8" : "none"};transition:all 0.15s ease;"></span>`;
      }
      this.pipsContainer.innerHTML = html;
    } catch (e) {}
  }
}

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.Controllers = window.Mathinik.Controllers || {};
  window.Mathinik.Controllers.InputController = InputController;
  window.InputController = InputController;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = InputController;
}

