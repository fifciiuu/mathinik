class CombatModalController {
  constructor(options = {}) {
    this.options = options;
    this.eventBus = options.eventBus || (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) || null;
    this.sfx = options.sfx || null;
    this.onForfeit = options.onForfeit || null;
    this.onResume = options.onResume || null;
    this.onDraftConfirm = options.onDraftConfirm || null;

    this.isPaused = false;
    this.isDrafting = false;
    this.isCountingDown = false;
    this.countdownTimer = null;

    this.dom = {
      pauseModal: null,
      btnPauseGame: null,
      btnPauseResume: null,
      btnClosePause: null,
      btnPauseForfeit: null,
      tabBtnIntel: null,
      tabBtnSettings: null,
      intelPane: null,
      settingsPane: null,
      countdownOverlay: null,
      countdownNumber: null,
      draftOverlay: null,
      draftCardsContainer: null,
      btnDraftConfirm: null,
      btnDraftShuffle: null,
      relicAwardModal: null,
      btnClaimRelic: null,
    };
  }

  mount(root = (typeof document !== "undefined" ? document : null)) {
    if (!root) return;
    try {
      const get = (id) => root.getElementById ? root.getElementById(id) : root.querySelector(`#${id}`);
      this.dom.pauseModal = get("pauseModal");
      this.dom.btnPauseGame = get("btnPauseGame");
      this.dom.btnPauseResume = get("btnPauseResume");
      this.dom.btnClosePause = get("btnClosePause");
      this.dom.btnPauseForfeit = get("btnPauseForfeit");
      this.dom.tabBtnIntel = get("tabBtnIntel");
      this.dom.tabBtnSettings = get("tabBtnSettings");
      this.dom.intelPane = get("pauseTabIntel") || get("pausePaneIntel");
      this.dom.settingsPane = get("pauseTabSettings") || get("pausePaneSettings");
      this.dom.countdownOverlay = get("countdownOverlay");
      this.dom.countdownNumber = get("countdownNumber");
      this.dom.draftOverlay = get("draftModal") || get("draftOverlay");
      this.dom.draftCardsContainer = get("draftChoicesGrid") || get("draftCardsContainer");
      this.dom.btnDraftConfirm = get("btnDraftConfirm");
      this.dom.btnDraftShuffle = get("btnDraftShuffle");
      this.dom.relicAwardModal = get("relicAwardModal");
      this.dom.btnClaimRelic = get("btnClaimRelic");

      this.bindListeners();
    } catch (e) {}
  }

  bindListeners() {
    try {
      if (this.dom.btnPauseGame) {
        this.dom.btnPauseGame.addEventListener("click", () => this.openPause());
      }
      if (this.dom.btnPauseResume) {
        this.dom.btnPauseResume.addEventListener("click", () => this.startResumeCountdown());
      }
      if (this.dom.btnClosePause) {
        this.dom.btnClosePause.addEventListener("click", () => this.startResumeCountdown());
      }
      if (this.dom.btnPauseForfeit) {
        this.dom.btnPauseForfeit.addEventListener("click", (e) => this.handleForfeit(e));
      }
      if (this.dom.tabBtnIntel && this.dom.tabBtnSettings) {
        this.dom.tabBtnIntel.addEventListener("click", () => this.switchTab("intel"));
        this.dom.tabBtnSettings.addEventListener("click", () => this.switchTab("settings"));
      }
    } catch (e) {}
  }

  switchTab(tab) {
    try {
      if (tab === "intel") {
        this.dom.tabBtnIntel?.classList.add("active");
        this.dom.tabBtnSettings?.classList.remove("active");
        this.dom.intelPane?.classList.remove("hidden");
        this.dom.settingsPane?.classList.add("hidden");
      } else {
        this.dom.tabBtnSettings?.classList.add("active");
        this.dom.tabBtnIntel?.classList.remove("active");
        this.dom.settingsPane?.classList.remove("hidden");
        this.dom.intelPane?.classList.add("hidden");
      }
    } catch (e) {}
  }

  openPause() {
    if (!this.dom.pauseModal) return;
    try {
      this.isPaused = true;
      this.dom.pauseModal.classList.remove("hidden");
      this.dom.pauseModal.classList.add("active");
      if (this.eventBus && typeof this.eventBus.emit === "function") {
        this.eventBus.emit("PAUSE_OPEN", {});
      }
    } catch (e) {}
  }

  closePause() {
    if (!this.dom.pauseModal) return;
    try {
      this.dom.pauseModal.classList.add("closing");
      setTimeout(() => {
        if (this.dom.pauseModal) {
          this.dom.pauseModal.classList.remove("active", "closing");
          this.dom.pauseModal.classList.add("hidden");
        }
        this.isPaused = false;
      }, 190);
    } catch (e) {}
  }

  startResumeCountdown() {
    if (this.isCountingDown) return;
    this.closePause();
    this.isCountingDown = true;
    let count = 3;

    try {
      if (this.dom.countdownOverlay && this.dom.countdownNumber) {
        this.dom.countdownOverlay.classList.remove("hidden");
        this.dom.countdownNumber.classList.remove("countdown-go");
        this.dom.countdownNumber.textContent = count;
      }
      if (this.sfx && typeof this.sfx.playKeyClick === "function") {
        this.sfx.playKeyClick();
      }

      this.countdownTimer = setInterval(() => {
        count--;
        if (count > 0) {
          if (this.dom.countdownNumber) {
            this.dom.countdownNumber.textContent = count;
          }
          if (this.sfx && typeof this.sfx.playKeyClick === "function") {
            this.sfx.playKeyClick();
          }
        } else if (count === 0) {
          if (this.dom.countdownNumber) {
            this.dom.countdownNumber.classList.add("countdown-go");
            this.dom.countdownNumber.textContent = "SOLVE!";
          }
          if (this.sfx && typeof this.sfx.playCorrect === "function") {
            this.sfx.playCorrect(1);
          }
        } else {
          clearInterval(this.countdownTimer);
          this.countdownTimer = null;
          this.isCountingDown = false;
          if (this.dom.countdownOverlay) {
            this.dom.countdownOverlay.classList.add("hidden");
          }
          if (typeof this.onResume === "function") {
            this.onResume();
          }
          if (this.eventBus && typeof this.eventBus.emit === "function") {
            this.eventBus.emit("PAUSE_RESUME", {});
          }
        }
      }, 700);
    } catch (e) {
      this.isCountingDown = false;
    }
  }

  handleForfeit(e) {
    if (typeof this.onForfeit === "function") {
      this.onForfeit(e);
    }
    if (this.eventBus && typeof this.eventBus.emit === "function") {
      this.eventBus.emit("SURRENDER", {});
    }
  }

  openDraft(cards = []) {
    if (!this.dom.draftOverlay) return;
    try {
      this.isDrafting = true;
      this.dom.draftOverlay.classList.remove("hidden");
      this.dom.draftOverlay.classList.add("active");
      if (this.eventBus && typeof this.eventBus.emit === "function") {
        this.eventBus.emit("DRAFT_OPEN", { cards });
      }
    } catch (e) {}
  }

  closeDraft() {
    if (!this.dom.draftOverlay) return;
    try {
      this.dom.draftOverlay.classList.add("closing");
      setTimeout(() => {
        if (this.dom.draftOverlay) {
          this.dom.draftOverlay.classList.remove("active", "closing");
          this.dom.draftOverlay.classList.add("hidden");
        }
        this.isDrafting = false;
      }, 190);
    } catch (e) {}
  }
}

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.Controllers = window.Mathinik.Controllers || {};
  window.Mathinik.Controllers.CombatModalController = CombatModalController;
  window.CombatModalController = CombatModalController;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = CombatModalController;
}

