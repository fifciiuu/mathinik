class ModalManager {
  constructor() {
    this.modalStack = [];
    this.isKeyBound = false;
    this.closeDelayMs = 190;
    this.bindKeyListeners();
  }

  resolveElement(target) {
    if (!target) return null;
    if (typeof target === "string") {
      return document.getElementById(target) || document.querySelector(target);
    }
    return target;
  }

  open(target) {
    const modalEl = this.resolveElement(target);
    if (!modalEl) return null;

    modalEl.classList.remove("closing");
    modalEl.classList.add("active");

    const idx = this.modalStack.indexOf(modalEl);
    if (idx !== -1) {
      this.modalStack.splice(idx, 1);
    }
    this.modalStack.push(modalEl);

    const focusable = modalEl.querySelector("button, input, select, textarea, [tabindex]:not([tabindex='-1'])");
    if (focusable) {
      try {
        focusable.focus();
      } catch (e) {}
    }

    return modalEl;
  }

  close(target) {
    const modalEl = this.resolveElement(target);
    if (!modalEl) return null;

    const idx = this.modalStack.indexOf(modalEl);
    if (idx !== -1) {
      this.modalStack.splice(idx, 1);
    }

    modalEl.classList.add("closing");
    setTimeout(() => {
      modalEl.classList.remove("active");
      modalEl.classList.remove("closing");
    }, this.closeDelayMs);

    return modalEl;
  }

  closeTop() {
    if (this.modalStack.length === 0) return null;
    const topEl = this.modalStack[this.modalStack.length - 1];
    return this.close(topEl);
  }

  bindKeyListeners() {
    if (this.isKeyBound || typeof window === "undefined") return;
    this.isKeyBound = true;
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.modalStack.length > 0) {
        this.closeTop();
      }
    });
  }

  serializeCompletedRun(runSummary = {}) {
    if (typeof sessionStorage !== "undefined") {
      try {
        sessionStorage.setItem("mathinik_completed_run", JSON.stringify(runSummary));
      } catch (e) {}
    }
  }

  renderCompactPostBattle(modalEl, options = {}) {
    const el = this.resolveElement(modalEl);
    if (!el) return;

    const {
      isVictory = false,
      roundsCleared = 0,
      finalTime = "00:00",
      causeOfDeath = "Academic Probation",
      onContinueEndless = null,
      onDebrief = null
    } = options;

    const titleText = isVictory ? "SUMMA CUM LAUDE" : "ACADEMIC PROBATION";
    const titleClass = isVictory ? "text-cyan" : "text-rose";

    const titleEl = el.querySelector(".post-battle-title") || el.querySelector("h2");
    if (titleEl) {
      titleEl.textContent = titleText;
      titleEl.className = `post-battle-title ${titleClass}`;
    }

    const roundsEl = el.querySelector(".rounds-cleared-val");
    if (roundsEl) roundsEl.textContent = `${roundsCleared}`;

    const timeEl = el.querySelector(".final-time-val");
    if (timeEl) timeEl.textContent = `${finalTime}`;

    const causeEl = el.querySelector(".cause-of-death-val");
    if (causeEl) causeEl.textContent = isVictory ? "Final Boss Vanquished" : causeOfDeath;

    const endlessBtn = el.querySelector(".btn-continue-endless");
    if (endlessBtn) {
      endlessBtn.style.display = isVictory ? "inline-flex" : "none";
      if (onContinueEndless) {
        endlessBtn.onclick = (e) => {
          e.preventDefault();
          this.close(el);
          onContinueEndless();
        };
      }
    }

    const debriefBtn = el.querySelector(".btn-examine-debrief");
    if (debriefBtn) {
      debriefBtn.onclick = (e) => {
        e.preventDefault();
        this.serializeCompletedRun(options.runSummary || {
          isVictory,
          roundsCleared,
          finalTime,
          causeOfDeath
        });
        if (onDebrief) {
          onDebrief();
        } else if (typeof window !== "undefined") {
          window.location.href = "/debrief";
        }
      };
    }
  }
}

const defaultModalManager = new ModalManager();

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.UI = window.Mathinik.UI || {};
  window.Mathinik.UI.ModalManager = defaultModalManager;
  window.ModalManager = defaultModalManager;
  window.ModalManagerClass = ModalManager;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    ModalManager,
    defaultModalManager
  };
}
