class CombatUIBridge {
  constructor(engine = null, arenaViewController = null, options = {}) {
    this.engine = engine;
    this.arena = arenaViewController;
    this.options = options;
    this.eventBus = options.eventBus || (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) || null;
    this.boundListeners = [];
    this.activeAfflictions = [];

    if (this.eventBus) {
      this.bindEventBus();
    }
  }

  setEngine(engine) {
    this.engine = engine;
  }

  setArenaViewController(arena) {
    this.arena = arena;
  }

  setEventBus(bus) {
    this.unbindEventBus();
    this.eventBus = bus;
    if (this.eventBus) {
      this.bindEventBus();
    }
  }

  bindEventBus() {
    if (!this.eventBus || typeof this.eventBus.on !== "function") return;

    const onPlayerAttack = (payload) => {
      if (this.arena) {
        this.arena.triggerMotion("player", "attack");
      }
    };
    const offPlayerAttack = this.eventBus.on("PLAYER_ATTACK", onPlayerAttack);
    this.boundListeners.push(offPlayerAttack);

    const onEnemyCast = (payload) => {
      if (this.arena) {
        this.arena.triggerMotion("enemy", "attack");
      }
    };
    const offEnemyCast = this.eventBus.on("ENEMY_CAST", onEnemyCast);
    this.boundListeners.push(offEnemyCast);

    const onDamageText = (payload) => {
      if (this.arena && payload) {
        const target = payload.target === "player" ? "player" : "enemy";
        const amt =
          payload.amount !== undefined
            ? payload.amount
            : payload.damage !== undefined
              ? payload.damage
              : payload.finalDamage !== undefined
                ? payload.finalDamage
                : payload.finalAmount !== undefined
                  ? payload.finalAmount
                  : 0;
        const type = payload.damageType || "PHYSICAL";
        const isCrit = Boolean(payload.isCrit);
        this.arena.spawnFloatingCombatText(target, amt, type, isCrit);
      }
    };
    const offDamageText = this.eventBus.on("DAMAGE_TEXT", onDamageText);
    this.boundListeners.push(offDamageText);

    const onDefeat = (payload) => {
      if (this.arena && payload) {
        const target = payload.loser === "player" || payload.target === "player" ? "player" : "enemy";
        this.arena.triggerMotion(target, "defeat");
      }
    };
    const offDefeat = this.eventBus.on("DEFEAT", onDefeat);
    this.boundListeners.push(offDefeat);

    const onShieldBreak = (payload) => {
      if (this.arena) {
        const target = payload && payload.target === "player" ? "player" : "enemy";
        if (typeof this.arena.triggerShieldShatterFX === "function") {
          this.arena.triggerShieldShatterFX(target);
        } else {
          this.arena.triggerMotion(target, "melee_impact");
        }
      }
    };
    const offShieldBreak = this.eventBus.on("SHIELD_BREAK", onShieldBreak);
    this.boundListeners.push(offShieldBreak);

    const onStaggerBreak = (payload) => {
      if (this.arena) {
        const target = payload && payload.target === "player" ? "player" : "enemy";
        if (typeof this.arena.triggerShieldShatterFX === "function") {
          this.arena.triggerShieldShatterFX(target);
        } else {
          this.arena.triggerMotion(target, "melee_impact");
        }
      }
    };
    const offStaggerBreak = this.eventBus.on("STAGGER_BREAK", onStaggerBreak);
    this.boundListeners.push(offStaggerBreak);
  }

  unbindEventBus() {
    this.boundListeners.forEach((unsub) => {
      if (typeof unsub === "function") {
        unsub();
      }
    });
    this.boundListeners = [];
  }

  calculateAndApplyDamage(params = {}) {
    const baseAtk = Math.max(0, Number(params.baseAtk) || 20);
    const def = Math.max(0, Number(params.def !== undefined ? params.def : params.targetDef) || 0);
    const res = Math.max(0, Number(params.res !== undefined ? params.res : params.targetRes) || 0);
    const pen = Math.max(0, Math.min(100, Number(params.pen !== undefined ? params.pen : params.penPct) || 0));
    const critRate = Math.max(0, Math.min(100, Number(params.critRate) || 0));
    const critDmg = Math.max(100, Number(params.critDmg) || 150);
    const damageType = String(params.damageType || "PHYSICAL").toUpperCase();
    const target = params.target || "enemy";

    let mitigation = 1.0;
    let effectiveDef = 0;
    let effectiveRes = 0;

    if (damageType === "PHYSICAL") {
      effectiveDef = Math.max(0, def * (1 - pen / 100));
      mitigation = 100 / (100 + effectiveDef);
    } else if (damageType === "MAGIC" || damageType === "ARCANE") {
      effectiveRes = Math.max(0, res * (1 - pen / 100));
      mitigation = 100 / (100 + effectiveRes);
    } else if (damageType === "TRUE") {
      mitigation = 1.0;
    }

    const unmitigated = baseAtk;
    const mitigated = unmitigated * mitigation;
    const roll = Math.random() * 100;
    const isCrit = roll < critRate;
    const finalAmount = isCrit
      ? Math.round(mitigated * (critDmg / 100))
      : Math.round(mitigated);

    if (this.arena) {
      this.arena.spawnFloatingCombatText(target, finalAmount, damageType, isCrit);
      this.arena.triggerMotion(target, "flinch");
    }

    if (this.eventBus) {
      this.eventBus.emit("COMBAT_LOG", {
        message: `[CALC] ${damageType} strike deals ${finalAmount} damage${isCrit ? " (CRITICAL!)" : ""} [Mitigation: ${Math.round((1 - mitigation) * 100)}%]`,
      });
    }

    return {
      baseAtk,
      def,
      res,
      pen,
      targetDef: def,
      targetRes: res,
      penPct: pen,
      damageType,
      mitigation,
      effectiveDef,
      effectiveRes,
      unmitigated,
      isCrit,
      finalAmount,
      finalDamage: finalAmount,
    };
  }

  injectAffliction(target = "enemy", statusKey = "BURN", stacks = 1, intervalMs = 1000) {
    const validStatuses = [
      "CAUTERIZE", "VOLATILE_COMBUSTION", "ACIDIC_PYRE", "HEMOTOXIN", "GANGRENE", "CYTOTOXIC_SHOCK", "CATATONIA",
      "BURN", "BLEED", "POISON", "SEPSIS",
      "DISGRACED", "SLOW", "WEAK", "ARMOR_BREAK", "VULNERABLE", "SLEEP", "STUN", "GRIEVOUS_WOUNDS",
      "SHIELD", "HASTE", "EMPOWER", "FORTIFY", "WARD", "PIERCE"
    ];
    const normalizedKey = String(statusKey).toUpperCase();
    if (!validStatuses.includes(normalizedKey)) return null;

    const count = Math.max(1, Number(stacks) || 1);
    const record = {
      id: "aff_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
      target,
      statusKey: normalizedKey,
      stacks: count,
      intervalMs: Math.max(200, Number(intervalMs) || 1000),
      created: Date.now(),
      timerId: null,
    };

    record.timerId = setInterval(() => {
      if (this.arena) {
        const tickAmt = normalizedKey === "BURN" ? 8 * record.stacks
          : normalizedKey === "BLEED" ? 6 * record.stacks
          : normalizedKey === "POISON" ? 5 * record.stacks
          : normalizedKey === "SEPSIS" ? 7 * record.stacks
          : 0;
        if (tickAmt > 0) {
          const tickType = normalizedKey === "BURN" ? "MAGIC" : "PHYSICAL";
          this.arena.spawnFloatingCombatText(target, tickAmt, tickType, false);
          this.arena.triggerMotion(target, "flinch");
        }
      }
      if (this.eventBus) {
        this.eventBus.emit("COMBAT_LOG", {
          message: `[STATUS] ${normalizedKey} ticks on ${target} (${record.stacks} stack${record.stacks > 1 ? "s" : ""})`,
        });
      }
    }, record.intervalMs);

    this.activeAfflictions.push(record);

    if (this.eventBus) {
      this.eventBus.emit("COMBAT_LOG", {
        message: `[INJECT] Applied ${record.stacks}x ${normalizedKey} to ${target}.`,
      });
    }

    return record;
  }

  clearAfflictions() {
    this.activeAfflictions.forEach((rec) => {
      if (rec.timerId) clearInterval(rec.timerId);
    });
    this.activeAfflictions = [];
  }

  detonateStatusFusion(target = "enemy", comboName = "CAUTERIZE") {
    const fusions = {
      CAUTERIZE: {
        name: "Cauterize",
        req: ["BURN", "BLEED"],
        dmg: 80,
        type: "TRUE",
        desc: "Instant True damage burst and shreds enemy defense by 15%.",
      },
      VOLATILE_COMBUSTION: {
        name: "Volatile Combustion",
        req: ["BURN", "POISON"],
        dmg: 75,
        type: "TRUE",
        desc: "Thermal detonation dealing unmitigated damage and delaying target by +20 AV.",
      },
      ACIDIC_PYRE: {
        name: "Acidic Pyre",
        req: ["BURN", "SEPSIS"],
        dmg: 85,
        type: "MAGIC",
        desc: "Corrosive firestorm that completely vaporizes all active enemy shields and deals unmitigated fire burst.",
      },
      HEMOTOXIN: {
        name: "Hemotoxin",
        req: ["BLEED", "POISON"],
        dmg: 70,
        type: "PHYSICAL",
        desc: "Virulent circulatory venom dealing ongoing hybrid periodic damage and reducing speed by -15%.",
      },
      GANGRENE: {
        name: "Gangrene",
        req: ["BLEED", "SEPSIS"],
        dmg: 90,
        type: "PHYSICAL",
        desc: "Necrotic tissue collapse freezing composure recovery and sundering 10 DEF/RES.",
      },
      CYTOTOXIC_SHOCK: {
        name: "Cytotoxic Shock",
        req: ["POISON", "SEPSIS"],
        dmg: 95,
        type: "MAGIC",
        desc: "Virulent cellular lysis amplifying incoming damage vulnerability by +25%.",
      },
      CATATONIA: {
        name: "Catatonia",
        req: ["SLEEP", "STUN"],
        dmg: 60,
        type: "MAGIC",
        desc: "Neural syncope locks the target into complete paralysis.",
      },
    };

    const fusion = fusions[comboName] || fusions.CAUTERIZE;

    if (this.arena) {
      this.arena.spawnFloatingCombatText(target, fusion.dmg, fusion.type, true);
      this.arena.triggerMotion(target, "melee_impact");
    }

    if (this.eventBus) {
      this.eventBus.emit("COMBAT_LOG", {
        message: `[FUSION] *** ${fusion.name} *** DETONATED! (${fusion.dmg} ${fusion.type} Damage) - ${fusion.desc}`,
      });
    }

    return {
      comboName,
      name: fusion.name,
      damage: fusion.dmg,
      damageType: fusion.type,
      desc: fusion.desc,
    };
  }

  inspectTimerSpectrum(timerPct = 100, targetElements = {}) {
    const pct = Math.max(0, Math.min(100, Number(timerPct) || 0));
    let color = "#38bdf8";
    let glow = "0 0 16px rgba(56, 189, 248, 0.4)";
    let isDanger = false;

    if (pct >= 85) {
      color = "#ffffff";
      glow = "0 0 16px rgba(255, 255, 255, 0.5)";
    } else if (pct >= 70) {
      color = "#f59e0b";
      glow = "0 0 16px rgba(245, 158, 11, 0.45)";
    } else {
      if (pct <= 10) {
        isDanger = true;
      }
      if (pct >= 35) {
        const ratio = (70 - pct) / 35;
        const r = Math.round(56 + (249 - 56) * ratio);
        const g = Math.round(189 + (115 - 189) * ratio);
        const b = Math.round(248 + (22 - 248) * ratio);
        color = `rgb(${r}, ${g}, ${b})`;
        glow = `0 0 16px rgba(${r}, ${g}, ${b}, 0.5)`;
      } else {
        const ratio = Math.max(0, Math.min(1, (35 - pct) / 35));
        const r = Math.round(249 + (244 - 249) * ratio);
        const g = Math.round(115 + (63 - 115) * ratio);
        const b = Math.round(22 + (94 - 22) * ratio);
        color = `rgb(${r}, ${g}, ${b})`;
        glow = `0 0 16px rgba(${r}, ${g}, ${b}, 0.5)`;
      }
    }

    Object.values(targetElements).forEach((el) => {
      if (el && el.style) {
        el.style.setProperty("--timer-color", color);
        el.style.setProperty("--timer-glow", glow);
        if (el.classList) {
          el.classList.toggle("timer-pulse-danger", isDanger);
        }
      }
    });

    return {
      timerPct: pct,
      color,
      glow,
      isDanger,
    };
  }

  testBark(target = "enemy", text = "Calculated to perfection!", pacingClass = "standard", durationMs = 800) {
    const isSnappy = pacingClass === "snappy" || pacingClass === "pacing-snappy";
    if (isSnappy) {
      return {
        suppressed: true,
        reason: "pacing_suppressed",
        pacingClass,
        text,
      };
    }

    let effectiveDuration = durationMs;
    if (pacingClass === "standard" || pacingClass === "pacing-standard") {
      effectiveDuration = Math.min(800, durationMs);
    }

    const charLength = text.length;
    const isClamped = charLength > 120;
    const displayText = isClamped ? text.substring(0, 117) + "..." : text;

    if (this.arena) {
      this.arena.shoutBubble(target, displayText, effectiveDuration);
    }

    return {
      suppressed: false,
      effectiveDuration,
      displayText,
      charLength,
      isClamped,
    };
  }
}

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.Controllers = window.Mathinik.Controllers || {};
  window.Mathinik.Controllers.CombatUIBridge = CombatUIBridge;
  window.CombatUIBridge = CombatUIBridge;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = CombatUIBridge;
}

