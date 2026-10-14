class BattleMain {
  constructor(options = {}) {
    this.options = options;
    this.eventBus = (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) || null;
    this.sfx = (typeof window !== "undefined" && window.settingsManager && window.settingsManager.sfx) || (typeof SfxSynth !== "undefined" ? new SfxSynth() : null);
    this.arena = null;
    this.input = null;
    this.modals = null;
    this.bridge = null;
    this.engine = null;
  }

  init() {
    try {
      if (typeof ArenaViewController !== "undefined") {
        this.arena = new ArenaViewController();
      }
      if (typeof InputController !== "undefined") {
        this.input = new InputController({ eventBus: this.eventBus, sfx: this.sfx });
        this.input.mount();
      }
      if (typeof CombatModalController !== "undefined") {
        this.modals = new CombatModalController({ eventBus: this.eventBus, sfx: this.sfx });
        this.modals.mount();
      }
      if (typeof CombatUIBridge !== "undefined") {
        this.bridge = new CombatUIBridge(null, this.arena, { eventBus: this.eventBus });
      }
      if (this.eventBus && typeof this.eventBus.on === "function") {
        this.eventBus.on("ENGINE_READY", (engine) => {
          this.engine = engine;
          if (this.bridge) this.bridge.setEngine(engine);
        });
      }
      if (typeof window !== "undefined" && window.combatEngine) {
        this.engine = window.combatEngine;
        if (this.bridge) this.bridge.setEngine(this.engine);
      } else if (!this.engine && typeof CombatEngine !== "undefined" && this.options.autoInstantiate) {
        const cfg = BattleMain.getSanitizedConfig();
        const mathEngine = typeof MathEngine !== "undefined" ? new MathEngine() : null;
        this.engine = new CombatEngine({
          mathEngine: mathEngine,
          sfx: this.sfx,
          major: cfg.major,
          realm: cfg.realm,
          tier: cfg.difficulty.toUpperCase(),
          difficulty: cfg.difficulty,
        });
        if (typeof window !== "undefined") {
          window.combatEngine = this.engine;
        }
        if (this.bridge) this.bridge.setEngine(this.engine);
      }
    } catch (e) {}
  }

  static getSanitizedConfig() {
    let cfg = (typeof window !== "undefined" && window.BATTLE_CONFIG) || {};
    const urlParams = typeof window !== "undefined" && window.location ? new URLSearchParams(window.location.search) : new URLSearchParams();
    const sanitize = (val, paramKey, fallback) => {
      if (!val || typeof val !== "string" || val.includes("{{") || val.includes("}}")) {
        return urlParams.get(paramKey) || fallback;
      }
      return val;
    };
    return {
      major: sanitize(cfg.major, "major", "CRAM"),
      realm: sanitize(cfg.realm, "realm", "OVERWORLD"),
      difficulty: sanitize(cfg.difficulty, "difficulty", "medium"),
      player_name: sanitize(cfg.player_name, "player_name", "Student")
    };
  }
}

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.BattleMain = BattleMain;
  window.BattleMain = BattleMain;

  document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("battleContainer")) {
      window.battleApp = new BattleMain();
      window.battleApp.init();
    }
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = BattleMain;
}

