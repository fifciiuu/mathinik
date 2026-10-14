const STANDARD_RUN_LENGTH = 30;

const DAMAGE_TYPES = Object.freeze({
  PHYSICAL: "PHYSICAL",
  MAGIC: "MAGIC",
  TRUE: "TRUE",
});

class EffectRegistry {
  constructor(engine) {
    this.engine = engine;
    this.handlers = {
      ON_CORRECT_SOLVE: [],
      ON_TURN_START: [],
      ON_BEFORE_DAMAGE: [],
      ON_DAMAGE_DEALT: [],
      ON_STAGGER_BREAK: [],
    };
    this.registerBuiltins();
  }

  register(hookName, handler) {
    if (!this.handlers[hookName]) {
      this.handlers[hookName] = [];
    }
    this.handlers[hookName].push(handler);
  }

  triggerHook(hookName, context) {
    const list = this.handlers[hookName] || [];
    for (let i = 0; i < list.length; i++) {
      list[i](this.engine, context);
    }
  }

  registerBuiltins() {
    this.register("ON_TURN_START", (engine, ctx) => {
      if (engine.player && engine.player.major === "ACCT") {
        if (engine.player.shield && engine.player.shield > 0) {
          engine.player.shield = Math.round(engine.player.shield * 1.05);
        }
      }
    });

    this.register("ON_BEFORE_DAMAGE", (engine, ctx) => {
      if (ctx.isReflect) return;
      if (
        ctx.target === engine.player &&
        engine.player.major === "FINE_ARTS" &&
        engine.player.shield > 0
      ) {
        ctx.amount = Math.max(1, ctx.amount - 4);
      }
      if (
        ctx.target === engine.player &&
        engine.player.reinforcedConcreteBuff
      ) {
        engine.player.reinforcedConcreteBuff = false;
        const convertedShield = Math.round(ctx.amount * 0.5);
        engine.player.shield = (engine.player.shield || 0) + convertedShield;
        ctx.amount = Math.max(0, ctx.amount - convertedShield);
        engine.log(
          `Reinforced Concrete: Converted 50% incoming damage (${convertedShield}) into temporary Shield!`,
        );
      }
      if (
        ctx.target === engine.player &&
        engine.player.major === "LAW" &&
        !ctx.isReflect &&
        ctx.amount > 0
      ) {
        const reflectDmg = Math.max(1, Math.round(ctx.amount * 0.3));
        engine.applyDamageTo(
          engine.enemy,
          reflectDmg,
          DAMAGE_TYPES.TRUE,
          engine.player,
          { isReflect: true },
        );
        engine.log(
          `Tort Liability: Reflected 30% damage (${reflectDmg}) back to attacker as True Damage!`,
        );
        engine.onDamageText(reflectDmg, false, "enemy", DAMAGE_TYPES.TRUE);
      }
    });

    this.register("ON_CORRECT_SOLVE", (engine, ctx) => {
      const major = engine.player.major;
      if (major === "CRAM" || major === "CRAMMER") {
        if (engine.player.hp / engine.player.maxHp <= 0.35) {
          ctx.finalDamage = Math.round((ctx.finalDamage || 0) * 1.3);
          engine.log(
            "Exam Panic Adrenaline: Low HP desperation boosted attack damage +30%!",
          );
        }
      } else if (major === "CS") {
        if (ctx.isFastSolve) {
          ctx.advancePct = (ctx.advancePct || 0) + 15;
          engine.log(
            "Pipelined Execution: Algorithm pipelining advanced timeline +15% AV!",
          );
        }
      } else if (major === "ENG") {
        if (engine.enemy && engine.enemy.shield > 0) {
          ctx.finalDamage = Math.round((ctx.finalDamage || 0) * 1.25);
          engine.log(
            "Torque Overload: High-resonance torque crushed barrier for +25% shield damage!",
          );
        }
      } else if (major === "ACCT") {
        engine.player.shield = (engine.player.shield || 0) + 4;
        engine.log(
          "Liquid Assets: Audit ledger generated +4 temporary Shield.",
        );
        if (ctx.isFastSolve) {
          engine.applyActionDelay(engine.enemy, 10);
          engine.applyActionAdvance(engine.player, 10);
          engine.log(
            "Forensic Audit: Seized 10 Action Value from enemy timeline!",
          );
        }
      } else if (major === "PHYS") {
        if (ctx.isFastSolve) {
          ctx.advancePct = (ctx.advancePct || 0) + 25;
          engine.log(
            "Quantum Superposition: Relativistic +25% burst and 25% AV warp!",
          );
        }
      } else if (major === "MED") {
        engine.healPlayer(6);
        if (ctx.isFastSolve) {
          engine.healPlayer(6);
          if (engine.player.statuses && engine.player.statuses.length > 0) {
            const removed = engine.player.statuses.shift();
            engine.log(`Cellular Mitosis: Purged ${removed.type || "debuff"}!`);
          }
        }
      } else if (major === "ARCH") {
        engine.player.perspectiveStacks =
          (engine.player.perspectiveStacks || 0) + 1;
        if (engine.player.perspectiveStacks >= 3) {
          ctx.isBlueprintCollapse = true;
          ctx.damageType = DAMAGE_TYPES.TRUE;
          engine.player.perspectiveStacks = 0;
          engine.log(
            "Blueprint Collapse: Perspective fulfilled! Attack will strike as True Damage and shred enemy defenses.",
          );
          if (
            engine.hasPerk("arch_monolithic_pillar") ||
            engine.hasPerk("arch_axonometric")
          ) {
            ctx.finalDamage = (ctx.finalDamage || 0) + 35;
          }
        }
        if (ctx.isFastSolve) {
          engine.applyActionAdvance(engine.player, 15);
          engine.log(
            "Golden Ratio: Spatial symmetry refunded 15 Action Value.",
          );
        }
      } else if (major === "PHIL") {
        if (ctx.isFastSolve) {
          engine.applyActionDelay(engine.enemy, 15);
          engine.log(
            "Socratic Doubt: Cognitive dilemma delayed enemy by +15 AV.",
          );
        }
      } else if (major === "CIVIL") {
        let shieldGain = 3;
        if (engine.hasRelic("relic_babbage_difference_engine")) shieldGain += 3;
        engine.player.shield = (engine.player.shield || 0) + shieldGain;
        engine.log(`Structural Integrity: Reinforced +${shieldGain} Shield.`);
        if (ctx.isFastSolve) {
          engine.player.reinforcedConcreteBuff = true;
          engine.log(
            "Reinforced Concrete: 50% of incoming damage on next hit will convert to Shield.",
          );
        }
      } else if (major === "CRIM") {
        if (
          engine.enemy &&
          engine.enemy.currentIntent &&
          engine.enemy.currentIntent.type &&
          engine.enemy.currentIntent.type.includes("ATTACK")
        ) {
          const crimInterception = engine.hasPerk("crim_miranda_verdict")
            ? 2.0
            : 1.25;
          ctx.finalDamage = Math.round(
            (ctx.finalDamage || 0) * crimInterception,
          );
          engine.log(
            `Caught Red-Handed: Intercepted enemy attack charge with ${crimInterception}x damage!`,
          );
        }
        if (ctx.isFastSolve) {
          engine.applyActionDelay(engine.enemy, 10);
          engine.applyStatus(engine.enemy, {
            type: "WEAK",
            value: 0.25,
            duration: 2,
          });
          engine.log(
            "Subdue and Detain: Target handcuffed! Delayed by +10 AV and weakened by -25% attack damage.",
          );
        }
      } else if (major === "KINES") {
        engine.player.kineticMomentumStacks = Math.min(
          5,
          (engine.player.kineticMomentumStacks || 0) + 1,
        );
        const atkPerStack = engine.hasPerk("kines_grip_tape_bat") ? 4 : 2;
        ctx.finalDamage =
          (ctx.finalDamage || 0) +
          engine.player.kineticMomentumStacks * atkPerStack;
        engine.log(
          `Kinetic Momentum: Stack ${engine.player.kineticMomentumStacks}/5 (+${engine.player.kineticMomentumStacks * atkPerStack} DMG, +${engine.player.kineticMomentumStacks * 3} SPD).`,
        );
        if (
          engine.player.kineticMomentumStacks >= 5 &&
          engine.hasPerk("kines_grand_slam_strike")
        ) {
          ctx.finalDamage = Math.round((ctx.finalDamage || 0) * 2.2);
          engine.applyActionDelay(engine.enemy, 35);
          engine.player.kineticMomentumStacks = 0;
          engine.log(
            "Grand Slam Strike: Max Momentum unleashed a 2.2x catastrophic blow and delayed enemy +35 AV!",
          );
        }
        if (ctx.isFastSolve) {
          const avKnockback = engine.hasPerk("kines_composite_slugger")
            ? 30
            : 20;
          engine.applyActionDelay(engine.enemy, avKnockback);
          engine.log(
            `Out of the Park: Home-run swing knocked enemy back +${avKnockback} AV!`,
          );
        }
      } else if (major === "CHEF") {
        const shredAmount = engine.hasPerk("chef_seasoned_skillet") ? 8 : 4;
        if (engine.enemy && engine.enemy.shield > 0) {
          const shredded = Math.min(engine.enemy.shield, shredAmount);
          engine.enemy.shield -= shredded;
          engine.log(
            `Tenderize: Skillet smash stripped ${shredded} enemy shield!`,
          );
        }
        if (
          engine.enemy &&
          engine.enemy.statuses &&
          engine.enemy.statuses.some((s) => s.type === "BURN") &&
          engine.hasPerk("chef_whetstone_cleaver")
        ) {
          ctx.finalDamage = Math.round((ctx.finalDamage || 0) * 1.4);
          engine.log(
            "Whetstone Cleaver: Searing strike dealt +40% bonus damage against burning target!",
          );
        }
        if (ctx.isFastSolve) {
          engine.applyStatus(engine.enemy, {
            type: "BURN",
            value: 8,
            duration: 2,
          });
          engine.healPlayer(6);
          engine.log(
            "Flambe Sizzle: Cleaver ignited target with Burn and restored 6 HP!",
          );
        }
      } else if (major === "ARCHAE") {
        if (engine.enemy && (engine.enemy.isBoss || engine.enemy.isMiniBoss)) {
          const bossBonus = engine.hasPerk("archae_carbon_excavator")
            ? 0.35
            : 0.2;
          ctx.finalDamage = Math.round(
            (ctx.finalDamage || 0) * (1 + bossBonus),
          );
          engine.log(
            `Carbon Dating: Heavy excavation strike dealt +${Math.round(bossBonus * 100)}% bonus damage against boss!`,
          );
        }
        if (ctx.isFastSolve) {
          const unearthChance = engine.hasPerk("archae_ancient_relic_vault")
            ? 1.0
            : 0.4;
          if (Math.random() < unearthChance) {
            const relicShield = engine.hasPerk("archae_ancient_relic_vault")
              ? 16
              : 12;
            engine.player.shield = (engine.player.shield || 0) + relicShield;
            engine.applyActionAdvance(engine.player, 15);
            engine.log(
              `Relic Unearth: Unearthed an ancient artifact granting +${relicShield} Shield and 15 AV advance!`,
            );
          }
        }
      } else if (major === "FINE_ARTS") {
        if (engine.enemy) {
          engine.applyStatus(engine.enemy, {
            type: "VULNERABLE",
            value: 0.15,
            duration: 2,
          });
          engine.log(
            "Aesthetic Critique: Chiseled target flaw, inflicting Vulnerable (+15% damage taken)!",
          );
        }
        if (ctx.isFastSolve) {
          ctx.finalDamage = Math.round((ctx.finalDamage || 0) * 1.3);
          engine.player.shield = (engine.player.shield || 0) + 5;
          engine.log(
            "Magnum Opus: Masterwork strike dealt +30% bonus damage and forged +5 Shield!",
          );
          if (engine.hasPerk("finearts_magnum_opus")) {
            ctx.finalDamage = (ctx.finalDamage || 0) + 45;
            engine.player.shield = (engine.player.shield || 0) + 25;
            engine.log(
              "Monumental Sculpture: Statuary dealt 45 true damage and forged +25 Shield!",
            );
          }
        }
      } else if (major === "DENT") {
        if (ctx.isFastSolve) {
          ctx.isDentFastSolve = true;
          ctx.damageType = DAMAGE_TYPES.TRUE;
          const slowVal = engine.hasPerk("dent_novocaine_mist") ? 25 : 15;
          engine.applyStatus(engine.enemy, {
            type: "SLOW",
            value: slowVal,
            duration: 2,
          });
          engine.log(
            `Root Canal: Point-blank extraction dealt direct True Damage and numbed enemy (-${slowVal} Speed for 2 turns)!`,
          );
        }
      } else if (major === "AGRI") {
        engine.player.shield = (engine.player.shield || 0) + 2;
        engine.healPlayer(3);
        engine.log(
          "Reap and Sow: Heavy timber strike reinforced +2 Shield and healed 3 HP.",
        );
        if (ctx.isFastSolve) {
          ctx.finalDamage = Math.round((ctx.finalDamage || 0) * 1.3);
          engine.applyStatus(engine.enemy, {
            type: "BLEED",
            value: 8,
            duration: 2,
          });
          const currentGrowth = engine.player.agriBonusMaxHp || 0;
          if (currentGrowth < 30) {
            engine.player.agriBonusMaxHp = currentGrowth + 1;
            engine.player.maxHp += 1;
            engine.player.hp += 1;
            engine.log(
              "Timber Cleave: Cultivated +1 permanent Max HP (growth cap: 30) and inflicted Bleed!",
            );
          } else {
            engine.log(
              "Timber Cleave: Felled target with heavy cleave and inflicted Bleed!",
            );
          }
          if (engine.hasPerk("agri_bumper_harvest")) {
            ctx.finalDamage = (ctx.finalDamage || 0) + 40;
            engine.applyActionDelay(engine.enemy, 20);
          }
        }
      } else if (major === "GEO") {
        engine.player.shield = (engine.player.shield || 0) + 3;
        engine.log(
          "Mineral Armor: Correct solve forged +3 Shield from bedrock deposits.",
        );
        if (ctx.isFastSolve) {
          ctx.finalDamage = (ctx.finalDamage || 0) + 15;
          engine.applyActionDelay(engine.enemy, 15);
          engine.log(
            "Tectonic Tremor: Seismic shockwave dealt +15 tremor damage and knocked enemy back +15 AV!",
          );
          if (engine.hasPerk("geo_tectonic_faultline")) {
            ctx.finalDamage = (ctx.finalDamage || 0) + 30;
            engine.applyActionDelay(engine.enemy, 20);
            engine.log(
              "Tectonic Faultline: Monumental earthquake ruptured the ground for +30 true damage and +20 AV delay!",
            );
          }
        }
      } else if (major === "CHEM") {
        engine.applyStatus(engine.enemy, {
          type: "BURN",
          value: 8,
          duration: 2,
        });
        engine.log(
          `Exothermic Catalysis: Volatile reagent ignited ${engine.enemy.name} with Corrosive Burn!`,
        );
        if (
          engine.hasPerk("chem_supercritical_fluid") &&
          engine.enemy &&
          (engine.enemy.statuses || []).some((s) => s.type === "BURN")
        ) {
          ctx.finalDamage = Math.round((ctx.finalDamage || 0) * 1.8);
          engine.log(
            "Supercritical Fluid: Exothermic detonation dealt 1.8x bonus damage against burning target!",
          );
        }
        if (ctx.isFastSolve) {
          ctx.finalDamage = Math.round((ctx.finalDamage || 0) * 1.25);
          engine.applyStatus(engine.enemy, {
            type: "WEAK",
            value: 0.2,
            duration: 2,
          });
          engine.log(
            "Catalytic Burst: Explosive reaction dealt +25% bonus damage and weakened enemy by -20%!",
          );
        }
      } else if (major === "BIOCHEM") {
        if (ctx.isFastSolve) {
          engine.healPlayer(4);
          engine.applyStatus(engine.enemy, {
            type: "BURN",
            value: 6,
            duration: 2,
          });
          engine.log(
            "Enzymatic Catalysis: Restored 4 HP and sprayed corrosive reagent mist!",
          );
        }
      } else if (major === "DATA_SCI") {
        if (ctx.isFastSolve) {
          ctx.advancePct = (ctx.advancePct || 0) + 10;
          engine.log(
            "Gradient Convergence: Fast optimization advanced action value +10%!",
          );
        }
      } else if (major === "ROBOTICS") {
        engine.player.shield = (engine.player.shield || 0) + 3;
        if (ctx.isFastSolve) {
          engine.applyActionDelay(engine.enemy, 10);
          engine.log(
            "EMP Discharge: Shockwave delayed enemy +10 AV and built +3 Shield!",
          );
        }
      } else if (major === "ASTRO") {
        if (ctx.isFastSolve) {
          ctx.finalDamage = Math.round((ctx.finalDamage || 0) * 1.2);
          engine.log(
            "Gravitational Collapse: Stellar lensing dealt +20% astronomical critical damage!",
          );
        }
      } else if (major === "NEURO") {
        if (ctx.isFastSolve) {
          engine.applyActionDelay(engine.enemy, 15);
          engine.log(
            "Action Potential: Synaptic micro-discharge stunned enemy timeline +15 AV!",
          );
        }
      } else if (major === "MATERIALS") {
        engine.player.def = (engine.player.def || 0) + 2;
        engine.log(
          "Work Hardening: Lattice deformation fortified +2 permanent DEF!",
        );
      } else if (major === "CYBER") {
        if (ctx.isFastSolve) {
          ctx.damageType = DAMAGE_TYPES.TRUE;
          engine.log(
            "Zero-Day Exploit: Kernel exploit struck directly as True Damage!",
          );
        }
      } else if (major === "FORENSICS") {
        if (ctx.isFastSolve) {
          ctx.damageType = DAMAGE_TYPES.TRUE;
          engine.log(
            "Ballistic Pathology: Conclusive evidence struck directly as True Damage!",
          );
        }
      } else if (major === "QUANT") {
        if (ctx.isFastSolve) {
          ctx.damageType = DAMAGE_TYPES.TRUE;
          ctx.advancePct = (ctx.advancePct || 0) + 5;
          engine.log(
            "High-Frequency Arbitrage: Microsecond execution dealt True Damage & +5% AV advance!",
          );
        }
      } else if (major === "LAW") {
        if (ctx.isFastSolve) {
          ctx.isLawFastSolve = true;
          ctx.damageType = DAMAGE_TYPES.TRUE;
          engine.player.shield = (engine.player.shield || 0) + 14;
          if (engine.enemy) {
            engine.enemy.atkBuffNext = -0.2;
          }
          engine.log(
            "Summary Judgment: Injunction struck as True Damage, granted +14 Shield and suppressed enemy next attack by 20%!",
          );
        }
      } else if (major === "PHARM") {
        if (engine.enemy) {
          engine.applyStatus(engine.enemy, {
            type: "SEPSIS",
            value: 8,
            duration: 3,
            stacks: 1,
          });
          engine.log(
            "Chemical Sepsis: Injected compounding toxicity (8 damage / turn)!",
          );
          if (ctx.isFastSolve) {
            const activeSepsis = (engine.enemy.statuses || []).find(
              (s) => s.type === "SEPSIS",
            );
            if (activeSepsis) {
              const totalRemaining =
                (activeSepsis.value || 8) * (activeSepsis.duration || 1);
              const shockDmg = Math.max(1, Math.round(totalRemaining * 0.5));
              engine.applyDamageTo(
                engine.enemy,
                shockDmg,
                DAMAGE_TYPES.TRUE,
                engine.player,
                { isReflect: true },
              );
              activeSepsis.duration = 3;
              engine.log(
                `Lethal Dosage Shock: Detonated 50% Sepsis toxicity for ${shockDmg} True Damage & refreshed duration!`,
              );
              engine.onDamageText(shockDmg, true, "enemy", DAMAGE_TYPES.TRUE);
            }
          }
        }
      } else if (major === "GENETICS") {
        const h = engine.player.stanceHistory || [];
        const swapped = h.length >= 2 && h[h.length - 1] !== h[h.length - 2];
        if (swapped) {
          engine.player.shield = (engine.player.shield || 0) + 15;
          engine.log(
            "Adaptive Codon Synthesis: Stance transition synthesized +15 Shield!",
          );
        }
        if (ctx.isFastSolve) {
          engine.healPlayer(5);
          ctx.finalDamage = Math.round((ctx.finalDamage || 0) * 1.15);
          engine.log(
            "Telomere Rejuvenation: Restored +5 HP and spliced +15% bonus strike damage!",
          );
        }
      }
    });

    this.register("ON_DAMAGE_DEALT", (engine, ctx) => {
      if (
        ctx.isBlueprintCollapse &&
        ctx.playerDamageType === DAMAGE_TYPES.TRUE
      ) {
        engine.applyStatus(engine.enemy, {
          type: "ARMOR_BREAK",
          value: 15,
          duration: 3,
        });
        if (
          engine.hasPerk("arch_monolithic_pillar") ||
          engine.hasPerk("arch_axonometric")
        ) {
          engine.enemy.def = Math.max(0, (engine.enemy.def || 0) - 10);
          engine.enemy.res = Math.max(0, (engine.enemy.res || 0) - 10);
          engine.log(
            `Blueprint Collapse: Demolished structural defenses for ${ctx.finalDamage} True Damage (-15 DEF/RES debuff and permanently shredded -10 DEF/RES)!`,
          );
        } else {
          engine.log(
            `Blueprint Collapse: Demolished structural defenses for ${ctx.finalDamage} True Damage (-15 DEF & RES for 3 turns)!`,
          );
        }
      }
    });

    this.register("ON_STAGGER_BREAK", (engine, ctx) => {
      if (
        engine.hasPerk("thesis_singularity_bleed") &&
        engine.enemy &&
        engine.enemy.statuses
      ) {
        const dotTypes = ["BURN", "BLEED", "POISON"];
        let totalDetonationDmg = 0;
        const preservedStatuses = [];
        for (const s of engine.enemy.statuses) {
          if (dotTypes.includes(s.type)) {
            const tickVal = Number(s.value) || 0;
            const dur = Number(s.duration) || 1;
            totalDetonationDmg += tickVal * dur;
          } else {
            preservedStatuses.push(s);
          }
        }
        if (totalDetonationDmg > 0) {
          engine.enemy.statuses = preservedStatuses;
          engine.applyDamageTo(
            engine.enemy,
            totalDetonationDmg,
            DAMAGE_TYPES.TRUE,
            engine.player,
          );
          engine.log(
            `Singularity Bleed: Detonated active DoTs for ${totalDetonationDmg} True Damage!`,
          );
          engine.onDamageText(
            totalDetonationDmg,
            true,
            "enemy",
            DAMAGE_TYPES.TRUE,
          );
        }
      }
    });
  }
}

class CombatEngine {
  constructor(options = {}) {
    this.mathEngine =
      options.mathEngine ||
      (typeof MathEngine !== "undefined" ? new MathEngine() : null);
    this.sfx =
      options.sfx || (typeof SfxSynth !== "undefined" ? new SfxSynth() : null);
    this.isSync = !!options.isSync;
    this.isTutorial = !!options.isTutorial;

    this.round = 1;
    this.realm = options.realm || "OVERWORLD";
    this.tier = (options.tier || options.difficulty || "medium").toUpperCase();
    this.targetFps =
      options.targetFps ||
      (typeof settingsManager !== "undefined" && settingsManager
        ? settingsManager.targetFps
        : 60);

    this.player = {
      name: "Player",
      major:
        ((options.major || options.candidateMajor) === "CRAMMER"
          ? "CRAM"
          : options.major || options.candidateMajor) || "CRAM",
      combatClass: "RANGED",
      get isMelee() {
        if (this.combatClass === "HYBRID") {
          return Boolean(
            this.weapons && this.currentWeapon === this.weapons[1],
          );
        }
        return this.combatClass === "MELEE";
      },
      maxHp: 100,
      hp: 100,
      atk: 15,
      agi: 0,
      spd: 100,
      def: 0,
      res: 0,
      pen: 0,
      shield: 0,
      currentAv: 0,
      combo: 0,
      maxCombo: 0,
      fastSolvesCount: 0,
      totalSolvesCount: 0,
      statuses: [],
      ownedPerks: [],
      activeSetFamilies: [],
      hasManualSetOverrides: false,
      setMilestones: {},
      activeVerbs: {
        rerollCharges: 0,
        autoSolveCharges: 0,
      },
      relics: [],
    };

    this.enemy = null;
    this.currentProblem = null;
    this.problemStartTime = null;
    this.runThinkMs = 0;
    this.standardRunThinkMs = null;
    this.roundSplitCumulativeThinkMs = [];
    this.operationMetrics = {
      ADD: [],
      SUB: [],
      MUL: [],
      DIV: [],
      FRAC: [],
      MOD: [],
    };
    this.runTotalSolves = 0;
    this.runTotalCorrect = 0;
    this.lastQuestionThinkMs = 0;
    this.careerStatsRecorded = false;
    this.difficulty = options.difficulty || "medium";
    this.mutators = options.mutators || [];
    this.dynamicMathScaling = Boolean(options.dynamicMathScaling);
    this.turnTimerId = null;
    this.remainingTurnSeconds = 0;
    this.state = "IDLE";
    this.pinnacleCleared = false;
    this.runDiagnostics = {
      totalDmgDealt: 0,
      penDmgDealt: 0,
      trueDmgDealt: 0,
      dotDmgDealt: 0,
      ccTurnsApplied: 0,
      damageTaken: 0,
      mitigatedDmg: 0,
      fastSolves: 0,
      thinkTimeTotal: 0,
      thinkTimeCount: 0,
      highestStreak: 0,
    };

    const rawStateChange = options.onStateChange || (() => {});
    this.onStateChange = (state) => {
      rawStateChange(state);
      if (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) {
        window.Mathinik.Core.EventBus.emit("STATE_CHANGE", state);
        if (state && state.avTimeline) {
          window.Mathinik.Core.EventBus.emit("TIMELINE_TICK", {
            timeline: state.avTimeline,
            currentState: state,
          });
        }
      }
    };
    this.onImpact = options.onImpact || (() => {});
    const rawCombatLog = options.onCombatLog || (() => {});
    this.onCombatLog = (msg) => {
      rawCombatLog(msg);
      if (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) {
        window.Mathinik.Core.EventBus.emit("COMBAT_LOG", { message: msg });
      }
    };
    const rawDamageText = options.onDamageText || (() => {});
    this.onDamageText = (text, isCrit, target, damageType, delay) => {
      rawDamageText(text, isCrit, target, damageType, delay);
      if (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) {
        window.Mathinik.Core.EventBus.emit("DAMAGE_TEXT", {
          text,
          isCrit,
          target,
          damageType,
          delay,
        });
      }
    };
    this.onDraftPrompt = options.onDraftPrompt || (() => {});
    this.onVictory = options.onVictory || (() => {});
    const rawDefeat = options.onDefeat || (() => {});
    this.onDefeat = (data) => {
      rawDefeat(data);
      if (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) {
        window.Mathinik.Core.EventBus.emit("DEFEAT", data);
      }
    };
    const rawPlayerAttackCast =
      options.onPlayerAttackCast || options.onPlayerSpellCast || (() => {});
    this.onPlayerAttackCast = (data) => {
      rawPlayerAttackCast(data);
      if (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) {
        window.Mathinik.Core.EventBus.emit("PLAYER_ATTACK", data);
      }
    };
    const rawEnemySpellCast = options.onEnemySpellCast || (() => {});
    this.onEnemySpellCast = (data) => {
      rawEnemySpellCast(data);
      if (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) {
        window.Mathinik.Core.EventBus.emit("ENEMY_CAST", data);
      }
    };
    this.onEnemyEquationRevealed =
      options.onEnemyEquationRevealed || (() => {});
    this.onProblemReady = options.onProblemReady || (() => {});
    this.onPlayerBlunder = options.onPlayerBlunder || (() => {});
    this.onEnemyReaction = options.onEnemyReaction || (() => {});
    this.onEnemyDefeatAnimation = options.onEnemyDefeatAnimation || (() => {});
    this.onPlayerDefeatAnimation =
      options.onPlayerDefeatAnimation || (() => {});
    this.onRoundTransition = options.onRoundTransition || ((cb) => cb());
    this.onRelicAcquired = options.onRelicAcquired || ((relic, done) => done());
    this.onGraduatePrompt =
      options.onGraduatePrompt || ((data, done) => done("GRADUATE"));
    this.onAutoSolve = options.onAutoSolve || (() => {});
    this.onStatusTick = options.onStatusTick || (() => {});
    this.onBossEncounter = options.onBossEncounter || (() => {});
    const rawShieldBreak = options.onShieldBreak || (() => {});
    this.onShieldBreak = (data) => {
      rawShieldBreak(data);
      if (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) {
        window.Mathinik.Core.EventBus.emit("SHIELD_BREAK", data);
      }
    };
    const rawStaggerBreak = options.onStaggerBreak || (() => {});
    this.onStaggerBreak = (data) => {
      rawStaggerBreak(data);
      if (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) {
        window.Mathinik.Core.EventBus.emit("STAGGER_BREAK", data);
      }
    };
    this.onComposureRefill = options.onComposureRefill || (() => {});
    this.onComposureLock = options.onComposureLock || (() => {});
    this.onStanceChange = options.onStanceChange || (() => {});
    this.onBlunderPressurePulse = options.onBlunderPressurePulse || (() => {});
    this.onActionAdvance = options.onActionAdvance || (() => {});
    this.onSetActivated = options.onSetActivated || (() => {});
    this.onBgmTempoAccelerate = options.onBgmTempoAccelerate || (() => {});
    this.onBgmTempoReset = options.onBgmTempoReset || (() => {});
    this.isBgmAccelerated = false;
    this.isPlayerCriticalAccelerated = false;
    this.isTurnResolving = false;
    this.isEndlessMode = false;
    this.animationPacing = options.animationPacing || "normal";
    this.timelineTurnCount = options.timelineTurnCount || 8;
    this.playerActionCount = 0;
    this.enemyActionCount = 0;
    this.isPauseQueued = false;
    this.effectRegistry = new EffectRegistry(this);
    this.initPlayerMajor(this.player.major);
    if (this.hasMutator("all_nighter")) {
      this.player.spd = (this.player.spd || 100) + 25;
      this.player.atk = Math.round((this.player.atk || 15) * 1.5);
    }
    if (this.hasMutator("honor_code")) {
      this.player.atk = Math.round((this.player.atk || 15) * 1.2);
    }
    if (this.hasMutator("mandatory_attendance")) {
      this.player.agi = 10;
    }
    if (this.hasMutator("bitwise_blackout")) {
      this.player.pen = (this.player.pen || 0) + 12;
    }
  }

  get currentRound() {
    return this.round;
  }

  get currentCumulativeThinkMs() {
    return this.runThinkMs || 0;
  }

  hasMutator(key) {
    return Boolean(
      this.mutators &&
      Array.isArray(this.mutators) &&
      this.mutators.includes(key),
    );
  }

  getMaxAgi() {
    return this.hasRelic("relic_kinetic_overdrive") ? 5 : 3;
  }

  hasRelic(relicId) {
    return (
      this.player &&
      Array.isArray(this.player.relics) &&
      this.player.relics.includes(relicId)
    );
  }

  get floor() {
    return this.round;
  }

  set floor(val) {
    this.round = val;
  }

  setAnimationPacing(pacing) {
    let p = (pacing || "").toLowerCase();
    if (p === "off") p = "snappy";
    if (p === "reduced") p = "standard";
    if (p === "full" || p === "normal") p = "cinematic";
    if (["snappy", "standard", "cinematic"].includes(p)) {
      this.animationPacing = p;
    }
  }

  setTargetFps(fps) {
    this.targetFps = fps;
  }

  calculateBaseAv(spd) {
    const safeSpd = Math.max(10, spd);
    return 10000 / safeSpd;
  }

  calculateEnemyBlunderChance(isRedEquation = false) {
    if (!this.enemy) return 0;
    let baseRate = 0.04;
    let baseCap = 0.35;
    let maxCap = 0.55;

    if (this.enemy.isBoss || this.enemy.tier === "BOSS") {
      baseRate = 0.01;
      baseCap = 0.15;
      maxCap = 0.35;
    } else if (this.enemy.isMiniBoss || this.enemy.tier === "MINIBOSS") {
      baseRate = 0.02;
      baseCap = 0.25;
      maxCap = 0.45;
    }

    if (this.hasPerk("intimidation_stare")) {
      baseRate += 0.03;
    }
    if (this.hasPerk("intimidation_presence")) {
      baseRate += 0.06;
    }
    if (this.hasPerk("intimidation_prestige")) {
      baseRate += 0.1;
    }

    if (this.hasPerk("stat_loaded_die")) {
      baseRate += 0.1;
      baseCap += 0.05;
    }
    if (this.player && this.player.major === "PHIL") {
      baseRate += 0.1;
    }
    if (this.hasPerk("epic_socratic_paradox")) {
      baseRate += 0.1;
      baseCap += 0.05;
    }

    const setBonuses = this.getActiveSetBonuses
      ? this.getActiveSetBonuses()
      : [];
    let capBonus = 0;
    setBonuses.forEach((b) => {
      if (b.bonus.type === "INTIMIDATION_2PC") {
        capBonus += b.bonus.capBonus || 0.1;
      }
      if (b.bonus.type === "INTIMIDATION_3PC") {
        capBonus += b.bonus.capBonus || 0.2;
      }
    });

    const effectiveCap = Math.min(maxCap, baseCap + capBonus);
    this.enemy.blunderPressure = this.enemy.blunderPressure || 0.0;
    let blunderChance = Math.min(
      effectiveCap,
      baseRate + this.enemy.blunderPressure,
    );
    if (isRedEquation) {
      blunderChance = Math.min(1.0, blunderChance + 0.05);
    }
    this.enemy.currentBlunderRate = blunderChance;
    return blunderChance;
  }

  getEnemyBlunderChance(isRedEquation = false) {
    return this.calculateEnemyBlunderChance(isRedEquation);
  }

  initPlayerMajor(majorKey) {
    if (majorKey === "CRAMMER") majorKey = "CRAM";
    this.major = majorKey || "CRAM";
    this.player.major = this.major;
    this.player.combatClass = "RANGED";
    Object.defineProperty(this.player, "isMelee", {
      get() {
        if (this.combatClass === "HYBRID") {
          return Boolean(
            this.weapons && this.currentWeapon === this.weapons[1],
          );
        }
        return this.combatClass === "MELEE";
      },
      configurable: true,
      enumerable: true,
    });

    let catalog = typeof MAJORS_CATALOG !== "undefined" ? MAJORS_CATALOG : null;
    if (!catalog && typeof require !== "undefined") {
      try {
        catalog = require("./data/majors_catalog.js").MAJORS_CATALOG;
      } catch (e) {}
    }

    const majorData = catalog
      ? catalog[this.player.major || this.major || majorKey]
      : null;
    if (majorData) {
      this.player.maxHp = majorData.hp;
      this.player.hp = majorData.hp;
      this.player.atk = majorData.atk;
      this.player.spd = majorData.spd;
      this.player.def = majorData.def;
      this.player.res = majorData.res;
      this.player.pen = majorData.pen;
      this.player.starterAffliction = majorData.starterAffliction;
      this.player.afflictionColor = majorData.afflictionColor;
      if (majorData.weapons) this.player.weapons = [...majorData.weapons];
      this.player.heroKey = majorData.heroKey || "student_crammer";
    } else {
      this.player.maxHp = 106;
      this.player.hp = 106;
      this.player.atk = 24;
      this.player.spd = 110;
      this.player.def = 6;
      this.player.res = 14;
      this.player.pen = 0;
      this.player.weapons = ["student_crammer"];
      this.player.heroKey = "student_crammer";
    }

    if (!this.player.ownedPerks) this.player.ownedPerks = [];
    if (majorData && majorData.starterAffliction) {
      const aff = majorData.starterAffliction;
      const grant = (pid) => {
        if (!this.player.ownedPerks.includes(pid)) {
          this.addPerk(pid);
        }
      };
      if (aff === "dot_burn") {
        grant("thermo_burner");
        grant("thermo_convection");
      } else if (aff === "dot_bleed") {
        grant("phlebotomy_lancet");
        grant("phlebotomy_tourniquet");
      } else if (aff === "dot_poison") {
        grant("toxicology_vial");
        grant("toxicology_corrosive");
      } else if (aff === "dot_sepsis") {
        grant("necrotic_scalpel");
        grant("necrotic_culture");
      } else {
        grant(aff);
      }
      this.syncSetFamilyActivations();
    }
  }

  rollProceduralStance() {
    if (
      this.player.combatClass !== "HYBRID" ||
      !this.player.weapons ||
      this.player.weapons.length < 2
    ) {
      this.player.activeAttackStyle = this.player.isMelee ? "MELEE" : "RANGED";
      return this.player.activeAttackStyle;
    }
    if (!Array.isArray(this.player.stanceHistory)) {
      this.player.stanceHistory = [this.player.activeAttackStyle || "RANGED"];
    }
    const h = this.player.stanceHistory;
    const len = h.length;
    let nextStyle = null;

    if (len >= 2 && h[len - 1] === "RANGED" && h[len - 2] === "RANGED") {
      nextStyle = "MELEE";
    } else if (len >= 2 && h[len - 1] === "MELEE" && h[len - 2] === "MELEE") {
      nextStyle = "RANGED";
    } else if (
      len >= 3 &&
      h[len - 1] === "MELEE" &&
      h[len - 2] === "RANGED" &&
      h[len - 3] === "RANGED"
    ) {
      nextStyle = "RANGED";
    } else if (
      len >= 3 &&
      h[len - 1] === "RANGED" &&
      h[len - 2] === "MELEE" &&
      h[len - 3] === "MELEE"
    ) {
      nextStyle = "MELEE";
    } else {
      nextStyle = Math.random() < 0.5 ? "RANGED" : "MELEE";
    }

    h.push(nextStyle);
    if (h.length > 30) h.shift();

    this.player.activeAttackStyle = nextStyle;
    this.player.weaponIndex = nextStyle === "RANGED" ? 0 : 1;
    this.player.currentWeapon = this.player.weapons[this.player.weaponIndex];
    this.player.activeWeapon = this.player.currentWeapon;

    if (this.onStanceChange) {
      this.onStanceChange({
        major: this.player.major,
        attackStyle: nextStyle,
        currentWeapon: this.player.currentWeapon,
        weaponIndex: this.player.weaponIndex,
      });
    }

    return nextStyle;
  }

  checkAdaptiveBgmTempo() {
    const bossDesperate = Boolean(
      this.enemy &&
      (this.enemy.isBoss || this.enemy.isMiniBoss) &&
      this.enemy.isDesperate,
    );
    const playerCritical = Boolean(
      this.player &&
      this.player.maxHp > 0 &&
      this.player.hp / this.player.maxHp <= 0.25,
    );
    const playerRecovered = Boolean(
      this.player &&
      this.player.maxHp > 0 &&
      this.player.hp / this.player.maxHp >= 0.35,
    );

    if (this.sfx && typeof this.sfx.setCriticalHpState === "function") {
      this.sfx.setCriticalHpState(playerCritical);
    }

    if (playerCritical) {
      this.isPlayerCriticalAccelerated = true;
    } else if (playerRecovered) {
      this.isPlayerCriticalAccelerated = false;
    }

    if ((bossDesperate || playerCritical) && !this.isBgmAccelerated) {
      this.isBgmAccelerated = true;
      this.onBgmTempoAccelerate();
    } else if (
      !bossDesperate &&
      (this.isPlayerCriticalAccelerated
        ? playerRecovered
        : playerRecovered ||
          (this.player &&
            this.player.hp / this.player.maxHp > 0.25 &&
            !playerCritical)) &&
      this.isBgmAccelerated
    ) {
      this.isBgmAccelerated = false;
      this.isPlayerCriticalAccelerated = false;
      this.onBgmTempoReset();
    }
  }

  startBattle(enemyTemplateKey) {
    if (this.sfx && typeof this.sfx.setCriticalHpState === "function") {
      this.sfx.setCriticalHpState(false);
    }
    const catalog =
      typeof ENEMIES_CATALOG !== "undefined"
        ? ENEMIES_CATALOG
        : typeof require !== "undefined"
          ? require("./data/enemies_catalog.js").ENEMIES_CATALOG ||
            require("./data/enemies_catalog.js")
          : {};
    let template =
      typeof enemyTemplateKey === "object" && enemyTemplateKey !== null
        ? enemyTemplateKey
        : catalog[enemyTemplateKey];

    if (!template) {
      const keys = Object.keys(catalog);
      template = catalog[keys[0]];
    }

    if (typeof localStorage !== "undefined") {
      try {
        const storedMajors = JSON.parse(
          localStorage.getItem("mathinik_used_majors") || "[]",
        );
        const currentMajor = this.player.major || "CRAM";
        if (!storedMajors.includes(currentMajor)) {
          storedMajors.push(currentMajor);
          localStorage.setItem(
            "mathinik_used_majors",
            JSON.stringify(storedMajors),
          );
        }
      } catch (e) {}
    }

    const compStacks =
      template.composureStacks ||
      (template.isPinnacleBoss || template.rank === "PINNACLE BOSS" || template.id === "boss_einstein" || template.id === "boss_turing"
        ? 10
        : template.isTitanBoss || template.rank === "TITAN BOSS"
          ? 6
          : template.isBoss || template.rank === "BOSS"
            ? 3
            : 1);

    this.enemy = {
      id: template.id,
      name: template.name,
      academicMoniker: template.academicMoniker || template.moniker || "",
      moniker: template.moniker || template.academicMoniker || "",
      realm: template.realm,
      tier: template.tier,
      rank: template.rank || (template.isPinnacleBoss ? "PINNACLE BOSS" : template.isTitanBoss ? "TITAN BOSS" : template.isBoss ? "BOSS" : "STANDARD"),
      isBoss: !!(template.isBoss || template.tier === "BOSS" || template.isTitanBoss || template.isPinnacleBoss || template.rank === "BOSS" || template.rank === "TITAN BOSS" || template.rank === "PINNACLE BOSS"),
      isTitanBoss: !!(template.isTitanBoss || template.rank === "TITAN BOSS"),
      isPinnacleBoss: !!(template.isPinnacleBoss || template.rank === "PINNACLE BOSS" || template.tier === "PINNACLE"),
      isMiniBoss: false,
      isDesperate: false,
      maxHp: template.hp,
      hp: template.hp,
      atk: template.atk,
      spd: template.spd,
      def: template.def || 0,
      res: template.res || 0,
      pen: template.pen || 0,
      combatClass: template.combatClass || "RANGED",
      attackStyle: template.attackStyle || template.combatClass || "RANGED",
      shield: template.shield || 0,
      currentAv: 0,
      assetKey: template.assetKey,
      intentsPool: template.intents,
      intentIndex: -1,
      resetIntentLoopOnRecovery: false,
      currentIntent: null,
      statuses: [],
      composure: {
        maxStacks: compStacks,
        currentStackIndex: compStacks,
        maxStackValue: 100,
        currentStackValue: 100,
      },
      isStaggered: false,
      staggerTurns: 0,
      isRecoveringComposure: false,
    };

    if (
      this.hasMutator("tenure_review") &&
      (this.enemy.isBoss || this.enemy.isMiniBoss)
    ) {
      this.enemy.maxHp = Math.round(this.enemy.maxHp * 1.25);
      this.enemy.hp = this.enemy.maxHp;
      this.enemy.composure.maxStacks += 1;
      this.enemy.composure.currentStackIndex = this.enemy.composure.maxStacks;
    }

    this.player.currentAv = this.calculateBaseAv(this.player.spd);
    this.enemy.currentAv = this.calculateBaseAv(this.enemy.spd) + 12;
    this.player.shield = 0;
    this.playerActionCount = 0;
    this.enemyActionCount = 0;
    this.player.pepTalkUsed = false;
    this.player.eventHorizonUsed = false;
    this.player.turingNegatedThisRound = false;
    this.player.perspectiveStacks = 0;

    if (this.round > STANDARD_RUN_LENGTH) {
      const cycle = Math.floor((this.round - 1) / STANDARD_RUN_LENGTH);
      if (cycle >= 1) {
        if (this.enemy.isBoss || this.enemy.isMiniBoss) {
          this.enemy.name = "Ascended " + this.enemy.name;
          this.enemy.isAscended = true;
        }
        const hpMult =
          1 + cycle * 0.25 + ((this.round - 1) % STANDARD_RUN_LENGTH) * 0.02;
        const atkMult =
          1 + cycle * 0.18 + ((this.round - 1) % STANDARD_RUN_LENGTH) * 0.015;
        const spdMult = 1 + cycle * 0.06;
        this.enemy.maxHp = Math.round(this.enemy.maxHp * hpMult);
        this.enemy.hp = this.enemy.maxHp;
        this.enemy.atk = Math.round(this.enemy.atk * atkMult);
        this.enemy.spd = Math.round(this.enemy.spd * spdMult);
        this.enemy.baseAv = this.calculateBaseAv(this.enemy.spd);
        this.enemy.currentAv = this.enemy.baseAv + 12;
      }
    }

    const setBonuses = this.getActiveSetBonuses();

    setBonuses.forEach((b) => {
      if (b.bonus.type === "SCHOLAR_SYNERGY" && b.bonus.shield) {
        this.player.shield += b.bonus.shield;
      }
      if (b.bonus.type === "OVERCLOCKER_SYNERGY" && b.bonus.instantFirstTurn) {
        this.player.currentAv = 0;
      }
      if (b.bonus.type === "ARCHIVIST_SYNERGY") {
        this.player.activeVerbs.autoSolveCharges =
          (this.player.activeVerbs.autoSolveCharges || 0) +
          (b.bonus.skipCharges || 1);
        this.player.activeVerbs.rerollCharges =
          (this.player.activeVerbs.rerollCharges || 0) +
          (b.bonus.rerollCharges || 1);
      }
    });

    if (this.hasPerk("rare_study_snack")) {
      this.healPlayer(15);
      this.log("Electrolyte Gummy Pack: Restored 15 HP at battle start.");
    }
    if (this.hasPerk("neutral_composite_exoskeleton")) {
      this.player.shield = (this.player.shield || 0) + 15;
      this.log("Composite Exoskeleton: Deployed +15 Shield at battle start.");
    }

    this.rollEnemyIntent();
    this.state = "IN_COMBAT";
    this.log(`Battle started against ${this.enemy.name}!`);

    const isBossEncounter = !!(
      this.enemy.isBoss ||
      this.enemy.isTitanBoss ||
      this.enemy.isPinnacleBoss ||
      this.enemy.tier === "BOSS" ||
      this.enemy.tier === "MINIBOSS" ||
      this.enemy.isMiniBoss ||
      this.round % 5 === 0
    );
    if (isBossEncounter && this.onBossEncounter) {
      let tierCategory = "boss";
      if (
        this.round === STANDARD_RUN_LENGTH ||
        this.enemy.isPinnacleBoss ||
        this.enemy.rank === "PINNACLE BOSS" ||
        this.enemy.tier === "PINNACLE" ||
        (this.enemy.tier === "BOSS" && this.round >= STANDARD_RUN_LENGTH)
      ) {
        tierCategory = "pinnacle";
      } else if (
        this.enemy.isTitanBoss ||
        this.enemy.rank === "TITAN BOSS" ||
        this.round === 10 ||
        this.round === 20
      ) {
        tierCategory = "titan";
      }
      this.onBossEncounter({
        enemy: this.enemy,
        round: this.round,
        tierCategory: tierCategory,
        name: this.enemy.name,
        moniker: this.enemy.moniker || this.enemy.realm || "ACADEMIC TITAN",
      });
    }

    this.checkAdaptiveBgmTempo();
    this.notifyState();
    this.stepTimeline();
  }

  rollEnemyIntent() {
    if (
      !this.enemy ||
      !this.enemy.intentsPool ||
      this.enemy.intentsPool.length === 0
    ) {
      return;
    }
    const pool = this.enemy.intentsPool;
    if (typeof this.enemy.intentIndex !== "number") {
      this.enemy.intentIndex = -1;
    }
    if (this.enemy.resetIntentLoopOnRecovery) {
      this.enemy.intentIndex = 0;
      this.enemy.resetIntentLoopOnRecovery = false;
    } else {
      this.enemy.intentIndex = (this.enemy.intentIndex + 1) % pool.length;
    }
    const picked = pool[this.enemy.intentIndex];
    let turns = picked.turnsRemaining || picked.chargeTurns || 1;
    if (this.enemy.isDesperate && turns > 1) {
      turns = Math.max(1, turns - 1);
    }
    this.enemy.currentIntent = {
      ...picked,
      damageType: picked.damageType || DAMAGE_TYPES.PHYSICAL,
      attackStyle:
        picked.attackStyle ||
        this.enemy.attackStyle ||
        this.enemy.combatClass ||
        "RANGED",
      turnsRemaining: turns,
    };
  }

  stepTimeline() {
    if (this.state !== "IN_COMBAT" || !this.enemy) {
      return;
    }

    if (this.player.hp <= 0) {
      this.handleDefeat();
      return;
    }
    if (this.enemy.hp <= 0) {
      this.handleVictory();
      return;
    }

    if (this.isPauseQueued) {
      this.pauseCombat();
      return;
    }

    if (this.enemy.isStaggered && !this.enemy.isRecoveringComposure) {
      if (this.enemy.staggerTurns <= 0) {
        this.startComposureRecovery();
        return;
      }
    }

    const minAv = Math.min(this.player.currentAv, this.enemy.currentAv);
    if (minAv > 0) {
      this.player.currentAv = Math.max(0, this.player.currentAv - minAv);
      this.enemy.currentAv = Math.max(0, this.enemy.currentAv - minAv);
    }

    this.notifyState();

    const pacing = this.animationPacing || "normal";
    if (this.timelineTimer) {
      clearTimeout(this.timelineTimer);
      this.timelineTimer = null;
    }
    if (this.player.currentAv <= this.enemy.currentAv) {
      if (this.isSync || pacing === "off") {
        this.startPlayerTurn();
      } else {
        this.timelineTimer = setTimeout(
          () => {
            this.timelineTimer = null;
            this.startPlayerTurn();
          },
          pacing === "reduced" ? 250 : 550,
        );
      }
    } else {
      if (this.isSync || pacing === "off") {
        this.executeEnemyTurn();
      } else {
        this.timelineTimer = setTimeout(
          () => {
            this.timelineTimer = null;
            this.executeEnemyTurn();
          },
          pacing === "reduced" ? 300 : 650,
        );
      }
    }
  }

  startPlayerTurn() {
    this.state = "PLAYER_TURN";
    if (this.player.buffProcCooldown > 0) {
      this.player.buffProcCooldown -= 1;
    }
    if (this.player.hardCcCooldown > 0) {
      this.player.hardCcCooldown -= 1;
    }
    if (this.effectRegistry) {
      this.effectRegistry.triggerHook("ON_TURN_START", { entity: this.player });
    }
    if (
      this.hasRelic("relic_neumann_quantum_core") &&
      this.player.currentAv <= (this.enemy ? this.enemy.currentAv : Infinity)
    ) {
      this.player.shield = (this.player.shield || 0) + 10;
      this.log("Quantum Core: Generated +10 Shield from stored AV timing.");
    }
    const dotTicks = this.processStatuses(this.player, "Player");

    if (this.player.hp <= 0) {
      this.handleDefeat();
      return;
    }

    const proceedToEquation = () => {
      this.isProcessingDoT = false;
      this.rollProceduralStance();
      const isThreatTurn = Boolean(
        this.enemy?.currentIntent?.isUltimate ||
        this.enemy?.currentIntent?.undodgeable,
      );
      const origSpikeChance = this.mathEngine.spikeChance;
      const origConsecutive = this.mathEngine.consecutiveSpikes;
      if (isThreatTurn) {
        this.mathEngine.spikeChance = 0.85;
        this.mathEngine.consecutiveSpikes = 0;
      }
      this.currentProblem = this.mathEngine.generateProblem(
        this.tier,
        this.realm,
        {
          mutators: this.mutators,
          hasFloatingPoint: this.hasMutator("floating_point"),
          chainedTerms: this.hasMutator("pop_quiz") ? 1 : 0,
          maskedOperatorChance: this.hasMutator("surprise_inspection")
            ? 0.2
            : 0,
          compositeModuli: this.hasMutator("recursion_depth"),
        },
      );
      if (this.hasMutator("floating_point")) {
        this.currentProblem.timeLimit =
          (this.currentProblem.timeLimit || 30) + 10;
      }
      if (
        isThreatTurn &&
        !this.currentProblem.isSpike &&
        Math.random() < 0.85
      ) {
        this.currentProblem.isSpike = true;
        this.currentProblem.damageMultiplier = 1.5;
        this.currentProblem.goldMultiplier = 1.5;
      }
      if (isThreatTurn) {
        this.mathEngine.spikeChance = origSpikeChance;
        this.mathEngine.consecutiveSpikes = origConsecutive;
      }

      if (this.currentProblem.isSpike) {
        if (this.sfx) this.sfx.playSpikeWarning();
        this.log(
          "Spike Question alert: Bonus damage and heightened intensity!",
        );
      }

      this.remainingTurnSeconds = this.currentProblem.timeLimit;
      this.problemStartTime = Date.now();

      this.notifyState();

      if (this.isSync) {
        this.startTurnCountdown();
      } else {
        const pacing = this.animationPacing || "normal";
        let twMs = 700;
        if (pacing === "reduced") twMs = 200;
        else if (pacing === "off") twMs = 0;

        if (this.onProblemReady) {
          this.onProblemReady({
            problem: this.currentProblem,
            typewriterMs: twMs,
          });
        }

        if (twMs === 0) {
          if (this.state === "PLAYER_TURN" && this.currentProblem) {
            this.problemStartTime = Date.now();
            this.startTurnCountdown();
          }
        } else {
          setTimeout(() => {
            if (this.state === "PLAYER_TURN" && this.currentProblem) {
              this.problemStartTime = Date.now();
              this.startTurnCountdown();
            }
          }, twMs);
        }
      }
    };

    if (dotTicks.length > 0 && !this.isSync && this.animationPacing !== "off") {
      this.isProcessingDoT = true;
      this.notifyState();
      this.dispatchStaggeredDotTicks(dotTicks, () => {
        this.notifyState();
        if (this.player.hp <= 0) {
          this.handleDefeat();
          return;
        }
        proceedToEquation();
      });
    } else {
      this.isProcessingDoT = false;
      dotTicks.forEach((tick) => {
        this.onStatusTick(tick);
      });
      this.notifyState();
      proceedToEquation();
    }
  }

  startTurnCountdown() {
    this.clearTurnCountdown();
    this.turnTimerId = setInterval(() => {
      if (this.state !== "PLAYER_TURN") {
        this.clearTurnCountdown();
        return;
      }
      this.remainingTurnSeconds -= 1;
      if (
        this.hasMutator("entropy_leak") &&
        this.remainingTurnSeconds % 2 === 0 &&
        this.player.hp > 1
      ) {
        this.player.hp = Math.max(1, this.player.hp - 1);
        this.onDamageText("-1", false, "player", "TRUE");
      }
      this.notifyState();

      if (this.remainingTurnSeconds <= 0) {
        this.clearTurnCountdown();
        this.handleTurnTimeout();
      }
    }, 1000);
    if (this.turnTimerId && typeof this.turnTimerId.unref === "function") {
      this.turnTimerId.unref();
    }
  }

  clearTurnCountdown() {
    if (this.turnTimerId) {
      clearInterval(this.turnTimerId);
      this.turnTimerId = null;
    }
  }

  submitAnswer(rawInput, options = {}) {
    if (this.state !== "PLAYER_TURN" || !this.currentProblem) {
      return null;
    }
    this.clearTurnCountdown();
    this.state = "RESOLVING_PLAYER_ACTION";

    if (!this.problemStartTime) {
      this.problemStartTime = Date.now();
    }
    const elapsedSeconds =
      options && options.forcedElapsed !== undefined
        ? options.forcedElapsed
        : Math.max(0, (Date.now() - this.problemStartTime) / 1000);
    const solveElapsedMs =
      options && options.forcedElapsed !== undefined
        ? Math.round(options.forcedElapsed * 1000)
        : Math.max(0, Date.now() - this.problemStartTime);
    this.lastQuestionThinkMs = Math.max(0, solveElapsedMs);
    this.runThinkMs = (this.runThinkMs || 0) + this.lastQuestionThinkMs;
    if (this.runDiagnostics) {
      this.runDiagnostics.thinkTimeTotal += this.lastQuestionThinkMs;
      this.runDiagnostics.thinkTimeCount += 1;
    }
    let windowMod = 0;
    if (this.player.major === "CS") {
      windowMod += 0.03;
    } else if (this.player.major === "ENG") {
      windowMod -= 0.02;
    }
    if (this.hasMutator("blind_grading")) {
      windowMod += 0.25;
    } else if (this.hasMutator("strict_proctor")) {
      windowMod -= 0.35;
    }

    const evaluation = this.mathEngine.evaluateSubmission({
      problem: this.currentProblem,
      rawInput: rawInput,
      elapsedSeconds: elapsedSeconds,
      fastSolveWindowModifier: windowMod,
    });
    if (options && options.isAutoSolve) {
      evaluation.isAutoSolve = true;
      evaluation.isFastSolve = false;
      evaluation.isCrit = false;
      evaluation.remainingRatio = 0.5;
      evaluation.timeRatio = 0.5;
    }

    if (evaluation.correct) {
      this.handleCorrectAnswer(evaluation);
    } else {
      this.handleWrongAnswer(evaluation);
    }

    return evaluation;
  }

  applyComposureDamage(evalResult) {
    if (!this.enemy || !this.enemy.composure) return;
    if (this.enemy.isStaggered || this.enemy.isRecoveringComposure) return;

    const comp = this.enemy.composure;
    const isCritOrFast = Boolean(evalResult.isFastSolve || evalResult.isCrit);
    const isSpike = Boolean(this.currentProblem && this.currentProblem.isSpike);

    let baseDamage = isCritOrFast ? 51 : 34;
    let totalDmg = baseDamage;
    if (isSpike) {
      totalDmg += comp.maxStackValue;
      this.log("Spike Payoff: Massive composure nuke (+100% stack value)!");
    }
    if (evalResult.isFastSolve && this.hasRelic("relic_kinetic_overdrive")) {
      const aoeComposure = Math.max(1, Math.round(comp.maxStackValue * 0.15));
      totalDmg += aoeComposure;
      this.log(
        `Kinetic Overdrive: Passive AoE acceleration cracked +${aoeComposure} posture damage!`,
      );
    }
    if (
      isCritOrFast &&
      (this.hasPerk("thesis_mental_shortcut") ||
        this.hasPerk("neutral_stagger_catalyst"))
    ) {
      totalDmg += comp.maxStackValue;
      this.log("Posture Shatter: Crit crack chipped +1 full composure stack!");
    }
    if (evalResult.isFastSolve && this.hasPerk("neutral_diamond_tip_drill")) {
      totalDmg += Math.round(comp.maxStackValue * 0.25);
    }

    let remainingDmg = totalDmg;
    while (remainingDmg > 0 && comp.currentStackIndex > 0) {
      if (remainingDmg >= comp.currentStackValue) {
        remainingDmg -= comp.currentStackValue;
        comp.currentStackIndex -= 1;
        if (this.hasPerk("thesis_chain_reaction")) {
          this.remainingTurnSeconds = (this.remainingTurnSeconds || 0) + 3;
          this.player.agi = (this.player.agi || 0) + 1;
          this.log(
            "Chain Reaction: Posture stack shattered! Refunded +3s and granted +1 Agi pip.",
          );
        }
        if (comp.currentStackIndex > 0) {
          comp.currentStackValue = comp.maxStackValue;
          this.log(
            `Composure layer broken! ${comp.currentStackIndex}x stacks remaining.`,
          );
        } else {
          comp.currentStackValue = 0;
          this.triggerStaggerBreak();
          break;
        }
      } else {
        comp.currentStackValue -= remainingDmg;
        remainingDmg = 0;
      }
    }
    this.notifyState();
  }

  triggerStaggerBreak() {
    if (!this.enemy) return;
    this.enemy.currentIntent = null;
    this.enemy.intentIndex = 0;
    this.enemy.resetIntentLoopOnRecovery = true;
    this.enemy.isStaggered = true;
    this.enemy.staggerTurns = 1;
    this.applyStatus(this.enemy, { type: "STAGGER", duration: 1, value: 0 });

    const oneTurnAv = this.calculateBaseAv
      ? this.calculateBaseAv(this.enemy.spd)
      : this.enemy.baseAv || 100;
    this.applyActionDelay(this.enemy, oneTurnAv);

    this.log(
      `STAGGER BREAK! ${this.enemy.name}'s posture was shattered! Pending actions cancelled and delayed by 1 turn.`,
    );

    if (
      this.hasMutator("tenure_review") &&
      (this.enemy.isBoss || this.enemy.isMiniBoss)
    ) {
      const tenureDmg = Math.round(this.enemy.maxHp * 0.25);
      this.applyDamageTo(this.enemy, tenureDmg, DAMAGE_TYPES.TRUE, this.player);
      this.log(
        `Tenure Review: Boss posture shattered! Discharged ${tenureDmg} True Damage (25% max HP)!`,
      );
    }

    if (this.effectRegistry) {
      this.effectRegistry.triggerHook("ON_STAGGER_BREAK", {
        enemy: this.enemy,
        composure: this.enemy.composure,
      });
    }

    if (this.onStaggerBreak) {
      this.onStaggerBreak({
        enemy: this.enemy,
        composure: this.enemy.composure,
      });
    }
  }

  startComposureRecovery() {
    if (!this.enemy || !this.enemy.composure) return;
    this.clearTurnCountdown();
    this.enemy.isRecoveringComposure = true;

    if (this.onComposureLock) {
      this.onComposureLock(true);
    }

    const pacing = this.animationPacing || "normal";
    let refillDurationMs = 2500;
    if (this.isSync || pacing === "off") {
      refillDurationMs = 0;
    } else if (pacing === "reduced") {
      refillDurationMs = 1000;
    }

    const completeRecovery = () => {
      if (!this.enemy) return;
      const comp = this.enemy.composure;
      comp.currentStackIndex = comp.maxStacks;
      comp.currentStackValue = comp.maxStackValue;
      this.enemy.isStaggered = false;
      this.enemy.isRecoveringComposure = false;
      this.enemy.statuses = (this.enemy.statuses || []).filter(
        (s) => s.type !== "STAGGER",
      );

      this.log(`${this.enemy.name}'s composure has fully recovered.`);

      if (this.onComposureLock) {
        this.onComposureLock(false);
      }

      this.notifyState();
      this.stepTimeline();
    };

    if (this.onComposureRefill) {
      this.onComposureRefill({
        durationMs: refillDurationMs,
        maxStacks: this.enemy.composure.maxStacks,
      });
    }

    if (refillDurationMs === 0) {
      completeRecovery();
    } else {
      setTimeout(completeRecovery, refillDurationMs);
    }
  }

  handleCorrectAnswer(evalResult) {
    this.isTurnResolving = true;
    this.runTotalSolves = (this.runTotalSolves || 0) + 1;
    this.runTotalCorrect = (this.runTotalCorrect || 0) + 1;
    const problem = (evalResult && evalResult.problem) || this.currentProblem;
    const topic = String((problem && problem.topic) || "").toUpperCase();
    if (
      topic &&
      this.operationMetrics &&
      Array.isArray(this.operationMetrics[topic])
    ) {
      let thinkMs = 0;
      if (evalResult && typeof evalResult.thinkMs === "number") {
        thinkMs = evalResult.thinkMs;
      } else if (
        typeof this.lastQuestionThinkMs === "number" &&
        this.lastQuestionThinkMs > 0
      ) {
        thinkMs = this.lastQuestionThinkMs;
      } else if (this.problemStartTime) {
        thinkMs = Math.max(0, Date.now() - this.problemStartTime);
      }
      this.operationMetrics[topic].push(thinkMs);
    }
    this.player.combo += 1;
    if (this.player.combo > this.player.maxCombo) {
      this.player.maxCombo = this.player.combo;
    }
    if (this.runDiagnostics) {
      this.runDiagnostics.highestStreak = Math.max(
        this.runDiagnostics.highestStreak,
        this.player.combo,
      );
    }
    this.player.totalSolvesCount += 1;

    this.applyComposureDamage(evalResult);

    const setBonuses = this.getActiveSetBonuses();

    const isSpike = !!(this.currentProblem && this.currentProblem.isSpike);

    if (isSpike) {
      if (evalResult.isFastSolve) {
        this.player.agi = Math.min(
          this.getMaxAgi(),
          (this.player.agi || 0) + 2,
        );
        this.log("Spike Precision: Fast solve awarded +2 Agility pips!");
      } else {
        this.player.agi = Math.min(
          this.getMaxAgi(),
          (this.player.agi || 0) + 1,
        );
        this.log("Spike Overcome: Solved awarded +1 Agility pip!");
      }
    }

    if (this.enemy) {
      let baseRate = 0.04;
      let baseCap = 0.35;
      let maxCap = 0.55;
      if (this.enemy.isBoss) {
        baseRate = 0.01;
        baseCap = 0.15;
        maxCap = 0.35;
      } else if (this.enemy.isMiniBoss) {
        baseRate = 0.02;
        baseCap = 0.25;
        maxCap = 0.45;
      }
      let capBonus = 0;
      setBonuses.forEach((b) => {
        if (b.bonus.type === "INTIMIDATION_2PC")
          capBonus += b.bonus.capBonus || 0.1;
        if (b.bonus.type === "INTIMIDATION_3PC")
          capBonus += b.bonus.capBonus || 0.2;
      });
      const effectiveCap = Math.min(maxCap, baseCap + capBonus);
      const maxPressure = Math.max(0, effectiveCap - baseRate);

      let pressureDelta = isSpike ? 0.12 : 0.05;
      if (evalResult.isFastSolve) {
        pressureDelta += 0.02;
      }
      if (this.player.combo > 0 && this.player.combo % 5 === 0) {
        pressureDelta += 0.01;
      }
      let pressureMult = 1.0;
      if (setBonuses.some((b) => b.bonus.type === "INTIMIDATION_2PC")) {
        pressureMult = 1.5;
      }
      if (setBonuses.some((b) => b.bonus.type === "INTIMIDATION_3PC")) {
        pressureMult = 2.0;
      }

      if (
        isSpike &&
        setBonuses.some((b) => b.bonus.type === "INTIMIDATION_3PC")
      ) {
        this.enemy.blunderPressure = maxPressure;
        this.log(
          "Total Intimidation: Red solve instantly maximized enemy blunder pressure!",
        );
      } else {
        this.enemy.blunderPressure = Math.min(
          maxPressure,
          (this.enemy.blunderPressure || 0) + pressureDelta * pressureMult,
        );
      }

      if (evalResult.isFastSolve || isSpike) {
        if (this.onBlunderPressurePulse) {
          this.onBlunderPressurePulse();
        }
      }

      const reactionCat = isSpike
        ? "player_red_solve"
        : evalResult.isFastSolve
          ? "player_crit"
          : "player_hit";

      const enemyId = this.enemy.id || "";
      const reactionQuote = this.getEnemyDialogueQuote(enemyId, reactionCat);

      if (reactionQuote && this.onEnemyReaction) {
        this.onEnemyReaction({
          enemyName: this.enemy.name,
          enemyId: enemyId,
          quote: reactionQuote,
          reactionType: reactionCat,
        });
      }
    }

    const baseDamage = 34;
    if (
      this.enemy &&
      this.enemy.statuses &&
      this.enemy.statuses.some((s) => s.type === "CATATONIA")
    ) {
      evalResult.isFastSolve = true;
      evalResult.isCrit = true;
    }
    const isFastSolve = Boolean(evalResult && evalResult.isFastSolve);
    let scoreMult = isFastSolve
      ? 1.5
      : evalResult && evalResult.scoreMultiplier !== undefined
        ? evalResult.scoreMultiplier
        : 1.0;
    if (this.hasMutator("bell_curve")) {
      if (isFastSolve) {
        scoreMult = 1.0;
      } else if (!evalResult.isDud) {
        scoreMult *= 1.25;
      }
    }

    const comboCap = this.hasPerk("thesis_asymptotic_mastery") ? 0.9 : 0.6;
    const comboBonus = Math.min(
      comboCap,
      Math.round(Math.sqrt(Math.max(0, (this.player.combo || 1) - 1)) * 20) /
        100,
    );
    const comboMultiplier = 1.0 + comboBonus;

    let additiveBonusSum = 0;

    if (this.hasMutator("all_nighter")) {
      additiveBonusSum += 0.5;
    }
    if (isFastSolve && this.hasMutator("floating_point")) {
      additiveBonusSum += 0.25;
    }
    if (isFastSolve && this.hasMutator("strict_proctor")) {
      additiveBonusSum += 0.4;
    }
    if (
      this.hasMutator("buffer_overflow") &&
      evalResult &&
      evalResult.elapsedSeconds !== undefined &&
      evalResult.elapsedSeconds <= 3
    ) {
      additiveBonusSum += 0.25;
    }
    if (this.hasPerk("epic_double_major")) {
      additiveBonusSum += 0.2;
    }
    if (
      this.hasPerk("alchemist_catalyst") &&
      this.enemy &&
      this.enemy.statuses &&
      this.enemy.statuses.length > 0
    ) {
      additiveBonusSum += 0.3;
    }

    const isEnemySleeping =
      this.enemy && (this.enemy.statuses || []).some((s) => s.type === "SLEEP");
    const isEnemyStunned =
      this.enemy &&
      ((this.enemy.statuses || []).some((s) => s.type === "STUN") ||
        this.enemy.isStaggered);
    if (
      (isEnemySleeping || isEnemyStunned) &&
      setBonuses.some((b) => b.bonus.type === "ANESTHESIOLOGIST_3PC")
    ) {
      additiveBonusSum += 1.0;
      this.log(
        "Deep REM Hypnosis: +100% bonus damage against compromised target!",
      );
    }

    if (
      this.enemy &&
      setBonuses.some((b) => b.bonus.type === "TOXICOLOGIST_3PC")
    ) {
      const poisonStacks = (this.enemy.statuses || []).filter(
        (s) => s.type === "POISON",
      ).length;
      if (poisonStacks > 0) {
        const amp = Math.min(0.5, poisonStacks * 0.1);
        additiveBonusSum += amp;
        this.log(
          `Lethal Toxicity: +${Math.round(amp * 100)}% direct DMG from Poison corrosion!`,
        );
      }
    }

    if (
      this.enemy &&
      (this.enemy.statuses || []).some((s) => s.type === "SLOW") &&
      setBonuses.some((b) => b.bonus.type === "CHRONOMANCER_2PC")
    ) {
      additiveBonusSum += 0.2;
      this.log("Chronostatic Drag: +20% damage bonus against Slowed target!");
    }

    if (this.hasPerk("acct_forensic_ledger") && (this.player.combo || 0) >= 5) {
      additiveBonusSum += 0.4;
      this.log("Forensic Balance Sheet: +40% bonus damage from 5x+ combo!");
    }

    if (
      this.hasPerk("anesthesia_propofol") &&
      this.enemy &&
      (this.enemy.statuses || []).some((s) => s.type === "WEAK")
    ) {
      this.healPlayer(8);
      this.applyActionAdvance(this.player, 5);
      this.applyActionDelay(this.enemy, 5);
      this.log(
        "Sedative Feedback: Restored 8 HP and stole 5 AV from Weakened target!",
      );
    }

    const totalTime =
      (this.currentProblem && this.currentProblem.timeLimit) || 30;
    const rem =
      this.remainingTurnSeconds !== undefined
        ? this.remainingTurnSeconds
        : totalTime;

    if (
      this.hasPerk("stat_bell_curve") &&
      rem >= totalTime * 0.4 &&
      rem <= totalTime * 0.75
    ) {
      additiveBonusSum += 0.3;
      this.log("Normal Distribution: +30% mid-window bonus damage!");
    }

    if (this.hasPerk("legendary_fibonacci")) {
      const fibStages = [0, 0.1, 0.2, 0.35, 0.55];
      const stageIdx = Math.min(
        fibStages.length - 1,
        Math.max(0, (this.player.combo || 1) - 1),
      );
      if (fibStages[stageIdx] > 0) {
        additiveBonusSum += fibStages[stageIdx];
      }
    }

    if (this.hasPerk("stat_monte_carlo") && Math.random() < 0.25) {
      additiveBonusSum += 0.5;
      this.applyActionAdvance(this.player, 30);
      this.log(
        "Monte Carlo Engine: Lucky Roll triggered (+50% DMG & +30% Action Advance)!",
      );
    }

    setBonuses.forEach((b) => {
      if (
        (b.bonus.type === "CRAM_SYNERGY" ||
          b.bonus.type === "CRAMMER_SYNERGY") &&
        this.player.hp / this.player.maxHp <= 0.5
      ) {
        additiveBonusSum += 0.45;
      }
      if (b.bonus.type === "SCHOLAR_SYNERGY" && b.bonus.heal) {
        this.healPlayer(b.bonus.heal);
      }
      if (
        b.bonus.type === "ASTRONOMER_SYNERGY" &&
        this.player.totalSolvesCount % 3 === 0
      ) {
        additiveBonusSum += 1.0;
        if (this.enemy) {
          this.enemy.shield = Math.max(0, this.enemy.shield - 25);
        }
        this.log(
          "Singularity Collapse: +100% Spacetime critical strike and shredded 25 enemy Shield!",
        );
      }
    });

    if (this.hasRelic("relic_gauss_bell_compass")) {
      additiveBonusSum += 0.25;
    }

    if (isFastSolve) {
      if (this.player.major === "PHYS") additiveBonusSum += 0.25;
      if (this.hasRelic("relic_pythagoras_tetractys")) additiveBonusSum += 0.35;
      if (this.hasPerk("logician_truth_table")) additiveBonusSum += 0.15;
      if (this.hasPerk("rare_highlighter_trio")) additiveBonusSum += 0.25;
      if (this.hasPerk("thesis_quantum_supremacy")) additiveBonusSum += 0.25;
      if (setBonuses.some((b) => b.bonus.type === "QUANT_SYNERGY")) {
        additiveBonusSum += 0.3;
      }
    }

    if (
      this.hasPerk("neutral_void_piercer") &&
      this.enemy &&
      ((this.enemy.def || 0) >= 25 || (this.enemy.res || 0) >= 25)
    ) {
      additiveBonusSum += 0.2;
    }

    let finalDamage = Math.round(
      baseDamage * comboMultiplier * scoreMult * (1 + additiveBonusSum),
    );

    if (
      this.hasPerk("epic_endothermic_barrier") &&
      this.player.storedDamage &&
      this.player.storedDamage > 0
    ) {
      finalDamage += this.player.storedDamage;
      this.log(
        "Endothermic Barrier: Released " +
          this.player.storedDamage +
          " stored energy into attack!",
      );
      this.player.storedDamage = 0;
    }

    if (
      this.hasRelic("relic_babbage_difference_engine") &&
      this.player.major !== "CIVIL"
    ) {
      this.player.shield = (this.player.shield || 0) + 3;
      this.log(
        "Babbage's Difference Engine: Clockwork calculation reinforced +3 Shield.",
      );
    }

    if (this.hasPerk("thesis_peer_review")) {
      if (this.player.statuses && this.player.statuses.length > 0) {
        const debuffIdx = this.player.statuses.findIndex((s) => !s.isBuff);
        if (debuffIdx !== -1) {
          const cleansed = this.player.statuses.splice(debuffIdx, 1)[0];
          this.log(`Peer Review: Cleansed ${cleansed.type} debuff!`);
        }
      }
      this.player.shield = (this.player.shield || 0) + 15;
      this.log("Peer Review: Fortified +15 Shield!");
    }

    let isBlueprintCollapse = false;
    let isDentFastSolve = false;
    let isLawFastSolve = false;
    const solveContext = {
      isBlueprintCollapse: false,
      isDentFastSolve: false,
      isLawFastSolve: false,
      isFastSolve: Boolean(evalResult && evalResult.isFastSolve),
      isCrit: Boolean(evalResult && evalResult.isFastSolve),
      finalDamage: finalDamage,
      advancePct: evalResult.actionAdvancePercent || 0,
      damageType: null,
      evalResult: evalResult,
      isMelee: Boolean(this.player.isMelee),
    };
    if (this.effectRegistry) {
      this.effectRegistry.triggerHook("ON_CORRECT_SOLVE", solveContext);
      isBlueprintCollapse = solveContext.isBlueprintCollapse;
      isDentFastSolve = solveContext.isDentFastSolve;
      isLawFastSolve = solveContext.isLawFastSolve;
      finalDamage = solveContext.finalDamage;
    }

    if (this.hasRelic("relic_newton_gravitational_core")) {
      this.applyActionDelay(this.enemy, 12);
      this.log(
        "Newton's Gravitational Core: Universal drag delayed enemy by +12 AV.",
      );
    }

    if (this.hasRelic("relic_tesla_resonant_coil")) {
      this.player.teslaSolveCount = (this.player.teslaSolveCount || 0) + 1;
      if (this.player.teslaSolveCount % 2 === 0) {
        this.applyDamageTo(this.enemy, 16, DAMAGE_TYPES.TRUE);
        this.log(
          "Tesla's Resonant Coil: High-frequency induction discharged 16 true damage!",
        );
        this.onDamageText(16, true, "enemy", DAMAGE_TYPES.TRUE);
      }
    }

    const isUltraFast = Boolean(
      (evalResult && evalResult.remainingRatio >= 0.85) ||
        (evalResult && evalResult.isUltraFast) ||
        (evalResult && evalResult.solveTier === "ultrafast"),
    );

    if (isUltraFast) {
      this.player.fastSolveCount = (this.player.fastSolveCount || 0) + 1;
      this.player.fastSolvesCount = this.player.fastSolveCount;
      if (this.runDiagnostics) {
        this.runDiagnostics.fastSolves += 1;
      }
      this.player.agi = Math.min(this.getMaxAgi(), (this.player.agi || 0) + 2);
      this.log("Ultra-Fast Solve: Awarded +2 Agility pips!");
      this.log("[CRIT] Ultra-Fast execution! Critical precision achieved.");
    } else if (evalResult.isFastSolve) {
      this.player.fastSolveCount = (this.player.fastSolveCount || 0) + 1;
      this.player.fastSolvesCount = this.player.fastSolveCount;
      if (this.runDiagnostics) {
        this.runDiagnostics.fastSolves += 1;
      }
      this.player.agi = Math.min(this.getMaxAgi(), (this.player.agi || 0) + 1);
      this.log("Fast Solve: Awarded +1 Agility pip!");
    } else {
      const isDud = Boolean(
        (evalResult && evalResult.remainingRatio !== undefined && evalResult.remainingRatio <= 0.10) ||
        (evalResult && evalResult.isDud)
      );
      if (isDud) {
        this.player.agi = Math.max(0, (this.player.agi || 0) - 1);
        this.log("Dud Solve: Deducted -1 Agility pip!");
      }
    }

    if (evalResult.isFastSolve) {
      let advancePct =
        (solveContext && solveContext.advancePct) ||
        evalResult.actionAdvancePercent ||
        0;

      if (this.hasPerk("overclock_core")) {
        advancePct += 20;
      }
      setBonuses.forEach((b) => {
        if (b.bonus.type === "OVERCLOCKER_SYNERGY" && b.bonus.extraAdvance) {
          advancePct += b.bonus.extraAdvance;
        }
      });

      if (advancePct > 0) this.applyActionAdvance(this.player, advancePct);

      if (this.hasPerk("scholar_spectacles")) {
        this.player.shield += 14;
        this.log("Prism Spectacles: +14 temporary Shield.");
      }
      if (this.hasPerk("rare_graphing_calculator")) {
        this.player.shield += 10;
        this.log("TI-84 Graphing Matrix: +10 temporary Shield.");
      }
      if (this.hasPerk("hematology_centrifuge")) {
        this.player.shield += 10;
      }
      if (this.hasPerk("legendary_turing")) {
        const turingGain = this.player.turingBonusSpd || 0;
        if (turingGain < 30) {
          this.player.turingBonusSpd = turingGain + 2;
          this.player.spd += 2;
          this.log("Turing's Oracle: +2 permanent SPD (cap: +30 SPD).");
        }
      }
      if (this.hasPerk("astronomer_slingshot")) {
        this.applyActionAdvance(this.player, 25);
        this.log("Gravitational Slingshot: +25 AV warp.");
      }
      if (this.hasPerk("epic_chronometer")) {
        this.applyActionDelay(this.enemy, 20);
        this.log("Relativistic Chronometer: Delayed enemy by +20 AV.");
      }
      if (
        this.hasPerk("alchemist_centrifuge") &&
        this.player.statuses &&
        this.player.statuses.length > 0
      ) {
        const debuffIndices = [];
        this.player.statuses.forEach((s, idx) => {
          if (
            !s.isBuff &&
            !["HASTE", "EMPOWER", "FORTIFY", "WARD", "PIERCE"].includes(s.type)
          ) {
            debuffIndices.push(idx);
          }
        });
        if (debuffIndices.length > 0) {
          const randIdx =
            debuffIndices[Math.floor(Math.random() * debuffIndices.length)];
          const removed = this.player.statuses.splice(randIdx, 1)[0];
          this.healPlayer(5);
          this.log(
            `Centrifuge Filter: Cleanse filtered ${removed.type} debuff and restored 5 HP!`,
          );
        } else {
          this.healPlayer(5);
          this.log("Centrifuge Filter: Restored 5 HP!");
        }
      }
      if (setBonuses.some((b) => b.bonus.type === "ALCHEMIST_SYNERGY")) {
        this.applyDamageTo(this.enemy, 25, DAMAGE_TYPES.MAGIC, this.player);
        this.applyStatus(this.enemy, {
          type: "VULNERABLE",
          value: 0.2,
          duration: 2,
        });
        this.log(
          "Exothermic Reaction: 25 splash DMG & target afflicted with Vulnerable (+20% DMG)!",
        );
      }
    }

    if (this.enemy) {
      if (
        this.hasPerk("thermo_plasma")
          ? Math.random() < 0.7
          : this.hasPerk("thermo_convection")
            ? Math.random() < 0.5
            : this.hasPerk("thermo_burner")
              ? Math.random() < 0.3
              : false
      ) {
        const dur = this.hasPerk("thermo_plasma")
          ? 4
          : this.hasPerk("thermo_convection")
            ? 3
            : 2;
        this.applyStatus(this.enemy, {
          type: "BURN",
          stacks: 1,
          duration: dur,
          shieldMelt: 15,
        });
        this.log(
          `Thermal Convection: Ignited ${this.enemy.name} with 1x Burn stack!`,
        );
      }

      if (
        this.hasPerk("phlebotomy_arterial")
          ? Math.random() < 0.7
          : this.hasPerk("phlebotomy_tourniquet")
            ? Math.random() < 0.5
            : this.hasPerk("phlebotomy_lancet")
              ? Math.random() < 0.3
              : false
      ) {
        const dur = this.hasPerk("phlebotomy_arterial")
          ? 4
          : this.hasPerk("phlebotomy_tourniquet")
            ? 3
            : 2;
        this.applyStatus(this.enemy, {
          type: "BLEED",
          stacks: 1,
          duration: dur,
        });
        this.log(
          `Arterial Puncture: Inflicted 1x Bleed stack on ${this.enemy.name}!`,
        );
      }

      if (
        this.hasPerk("toxicology_catalyst")
          ? Math.random() < 0.7
          : this.hasPerk("toxicology_corrosive")
            ? Math.random() < 0.5
            : this.hasPerk("toxicology_vial")
              ? Math.random() < 0.3
              : false
      ) {
        const dur = this.hasPerk("toxicology_catalyst")
          ? 4
          : this.hasPerk("toxicology_corrosive")
            ? 3
            : 2;
        this.applyStatus(this.enemy, {
          type: "POISON",
          stacks: 1,
          duration: dur,
        });
        this.log(
          `Toxicology Titration: Inflicted 1x Poison stack on ${this.enemy.name}!`,
        );
      }

      if (
        this.hasPerk("necrotic_sepsis_core")
          ? Math.random() < 0.7
          : this.hasPerk("necrotic_culture")
            ? Math.random() < 0.5
            : this.hasPerk("necrotic_scalpel")
              ? Math.random() < 0.3
              : false
      ) {
        const dur = this.hasPerk("necrotic_sepsis_core")
          ? 4
          : this.hasPerk("necrotic_culture")
            ? 3
            : 2;
        this.applyStatus(this.enemy, {
          type: "SEPSIS",
          stacks: 1,
          duration: dur,
        });
        this.log(
          `Necrotic Cascade: Inflicted 1x Sepsis stack on ${this.enemy.name}!`,
        );
      }

      if (evalResult.isFastSolve) {
        if (this.hasPerk("debuff_disgraced") && Math.random() < 0.25) {
          this.applyStatus(this.enemy, {
            type: "DISGRACED",
            duration: 3,
            value: 0.15,
          });
          this.log(
            `Academic Probation: Inflicted Disgraced (-15% DEF/RES) on ${this.enemy.name}!`,
          );
        }
        if (this.hasPerk("debuff_slow") && Math.random() < 0.25) {
          this.applyActionDelay(this.enemy, 15);
          this.applyStatus(this.enemy, {
            type: "SLOW",
            duration: 3,
            value: 0.2,
          });
          this.log(
            `Temporal Drag: Inflicted Slow on ${this.enemy.name} (+15 AV delay)!`,
          );
        }
        if (this.hasPerk("debuff_weak") && Math.random() < 0.25) {
          this.applyStatus(this.enemy, {
            type: "WEAK",
            duration: 3,
            value: 0.2,
          });
          this.log(
            `Enervation Rune: Inflicted Weak (-20% DMG) on ${this.enemy.name}!`,
          );
        }
        if (this.hasPerk("debuff_armor_break") && Math.random() < 0.25) {
          this.applyStatus(this.enemy, {
            type: "ARMOR_BREAK",
            duration: 3,
            value: 15,
          });
          this.log(
            `Sundered Armor: Inflicted Armor Break (-15 DEF) on ${this.enemy.name}!`,
          );
        }
        if (this.hasPerk("debuff_vulnerable") && Math.random() < 0.25) {
          this.applyStatus(this.enemy, {
            type: "VULNERABLE",
            duration: 3,
            value: 0.2,
          });
          this.log(
            `Exposed Weakpoint: Inflicted Vulnerable (+20% DMG taken) on ${this.enemy.name}!`,
          );
        }
        if (this.hasPerk("debuff_grievous_wounds") && Math.random() < 0.25) {
          this.applyStatus(this.enemy, {
            type: "GRIEVOUS_WOUNDS",
            duration: 3,
          });
          this.log(
            `Anti-Siphon Cross: Inflicted Grievous Wounds on ${this.enemy.name}!`,
          );
        }
        if (this.hasPerk("cc_stun") && Math.random() < 0.15) {
          if (!this.player.hardCcCooldown || this.player.hardCcCooldown <= 0) {
            this.applyStatus(this.enemy, { type: "STUN", duration: 1 });
            this.player.hardCcCooldown = 3;
            this.log(
              `Concussive Shock: Inflicted Stun for 1 turn on ${this.enemy.name}!`,
            );
          }
        }
        if (this.hasPerk("cc_sleep") && Math.random() < 0.15) {
          if (!this.player.hardCcCooldown || this.player.hardCcCooldown <= 0) {
            this.applyStatus(this.enemy, { type: "SLEEP", duration: 1 });
            this.player.hardCcCooldown = 3;
            this.log(
              `Somnambulist Mist: Inflicted Sleep for 1 turn on ${this.enemy.name}!`,
            );
          }
        }
      }

      const isUltraFast = Boolean(
        (evalResult && evalResult.remainingRatio >= 0.85) ||
        (evalResult && evalResult.isUltraFast) ||
        (evalResult && evalResult.solveTier === "ultrafast"),
      );
      if (isUltraFast) {
        this.triggerUltraFastBuffProc();
      }
    }

    if (this.hasMutator("pop_quiz")) {
      this.applyActionAdvance(this.player, 15);
      this.log("Pop Quiz: Correct solve advanced timeline +15% AV!");
    }
    if (this.hasMutator("surprise_inspection")) {
      this.player.shield = (this.player.shield || 0) + 10;
      this.log("Surprise Inspection: Generated +10 temporary Shield.");
    }
    if (this.hasMutator("entropy_leak") && this.enemy) {
      this.applyDamageTo(this.enemy, 15, DAMAGE_TYPES.TRUE, this.player);
      this.log("Entropy Leak: Discharged 15 True Damage shockwave!");
    }

    if (this.hasPerk("alchemist_flask")) {
      this.applyStatus(this.enemy, {
        type: "POISON",
        value: Math.max(3, Math.round(this.player.atk * 0.15)),
        duration: 2,
      });
    }

    if (this.hasPerk("legendary_newton_apple") && Math.random() < 0.25) {
      this.applyActionDelay(this.enemy, 25);
      this.log(
        "Newton's Gravitational Apple: Impact Stun delayed enemy by +25 AV!",
      );
    }

    const isLateSolve =
      !evalResult.isFastSolve &&
      Boolean(
        evalResult.isDud ||
        (this.remainingTurnSeconds > 0 && rem <= totalTime * 0.10) ||
        (evalResult.isAutoSolve && evalResult.isTimeout),
      );
    finalDamage = Math.max(1, finalDamage);

    let impactDelay = 820;
    if (this.player.isMelee) {
      if (evalResult.isFastSolve) {
        impactDelay = 680;
      } else if (isLateSolve) {
        impactDelay = 850;
      } else {
        impactDelay = 740;
      }
    } else if (isLateSolve) {
      impactDelay = 950;
    }
    const pacing = this.animationPacing || "standard";
    if (pacing === "reduced" || pacing === "standard") {
      impactDelay = this.player.isMelee ? 220 : 200;
    } else if (pacing === "off" || pacing === "snappy" || this.isSync) {
      impactDelay = 0;
    }

    let catalog = typeof MAJORS_CATALOG !== "undefined" ? MAJORS_CATALOG : null;
    if (!catalog && typeof require !== "undefined") {
      try {
        catalog = require("./data/majors_catalog.js").MAJORS_CATALOG;
      } catch (e) {}
    }
    let playerDamageType = DAMAGE_TYPES.PHYSICAL;
    if (
      catalog &&
      catalog[this.player.major] &&
      Array.isArray(catalog[this.player.major].damageTypes) &&
      catalog[this.player.major].damageTypes.length > 0
    ) {
      playerDamageType = catalog[this.player.major].damageTypes[0];
    } else if (this.player.combatClass === "RANGED") {
      playerDamageType = DAMAGE_TYPES.MAGIC;
    }
    if (solveContext && solveContext.damageType) {
      playerDamageType = solveContext.damageType;
    } else if (this.player.combatClass === "HYBRID") {
      if (this.player.major === "ASTRO" || this.player.major === "NEURO") {
        playerDamageType = DAMAGE_TYPES.MAGIC;
      } else if (this.player.major === "MATERIALS") {
        playerDamageType = DAMAGE_TYPES.PHYSICAL;
      } else if (this.player.major === "CYBER") {
        playerDamageType = evalResult.isFastSolve
          ? DAMAGE_TYPES.TRUE
          : DAMAGE_TYPES.MAGIC;
      } else if (
        this.player.major === "FORENSICS" ||
        this.player.major === "QUANT"
      ) {
        playerDamageType = evalResult.isFastSolve
          ? DAMAGE_TYPES.TRUE
          : DAMAGE_TYPES.PHYSICAL;
      } else if (
        this.player.major === "BIOCHEM" ||
        this.player.major === "DATA_SCI" ||
        this.player.major === "ROBOTICS" ||
        this.player.major === "GENETICS"
      ) {
        playerDamageType = this.player.isMelee
          ? DAMAGE_TYPES.PHYSICAL
          : DAMAGE_TYPES.MAGIC;
      }
    }
    if (
      isBlueprintCollapse ||
      isDentFastSolve ||
      isLawFastSolve ||
      (this.player.major === "LAW" && evalResult.isFastSolve) ||
      setBonuses.some(
        (b) => b.bonus.type === "DENT_SYNERGY" || b.bonus.alwaysTrueDamage,
      )
    ) {
      playerDamageType = DAMAGE_TYPES.TRUE;
    }
    if (this.hasPerk("thesis_quantum_supremacy") && evalResult.isFastSolve) {
      playerDamageType = DAMAGE_TYPES.TRUE;
      this.applyActionAdvance(this.player, 20);
    }
    if (
      setBonuses.some((b) => b.bonus.type === "QUANT_SYNERGY") &&
      evalResult.isFastSolve
    ) {
      playerDamageType = DAMAGE_TYPES.TRUE;
      this.applyActionAdvance(this.player, 25);
      this.log(
        "High-Frequency Arbitrage: Microsecond execution granted +30% True Damage and +25 AV advance!",
      );
    }

    let hits = 1;
    let hitPattern = null;
    let hitIntervalMs = 120;
    let finisherDelayMs = 240;
    let damageDistribution = [1.0];

    if (this.player.major === "CRAM" || this.player.major === "CRAMMER") {
      hits = 3;
      damageDistribution = [0.3, 0.3, 0.4];
      hitIntervalMs = 120;
      finisherDelayMs = 240;
      hitPattern = "LIGHT-LIGHT-HEAVY";
    } else if (this.player.major === "FINE_ARTS") {
      hits = 4;
      damageDistribution = [0.2, 0.2, 0.2, 0.4];
      hitIntervalMs = 110;
      finisherDelayMs = 220;
      hitPattern = "RAPID-CHISEL";
    } else if (this.player.major === "CYBER" && this.player.isMelee) {
      hits = 3;
      damageDistribution = [0.25, 0.25, 0.5];
      hitIntervalMs = 110;
      finisherDelayMs = 220;
    } else if (this.player.major === "DATA_SCI" && this.player.isMelee) {
      hits = 2;
      damageDistribution = [0.35, 0.65];
      hitIntervalMs = 130;
      finisherDelayMs = 240;
    }

    const hitDamages = [];
    let allocated = 0;
    for (let h = 0; h < hits; h++) {
      if (h === hits - 1) {
        hitDamages.push(Math.max(1, finalDamage - allocated));
      } else {
        const part = Math.max(
          1,
          Math.round(finalDamage * damageDistribution[h]),
        );
        allocated += part;
        hitDamages.push(part);
      }
    }

    if (evalResult.isFastSolve) {
      if (this.sfx) this.sfx.playFastSolve();
      this.log(
        `Fast Solve: Critical Hit deals ${finalDamage} damage! Combo: x${this.player.combo}!`,
      );
    } else {
      if (this.sfx) {
        if (typeof this.sfx.playStreakHarmonic === "function") {
          this.sfx.playStreakHarmonic(this.player.combo);
        } else {
          this.sfx.playCorrect(this.player.combo);
        }
      }
      this.log(
        `Correct Answer: Dealt ${finalDamage} damage. Combo: x${this.player.combo}.`,
      );
    }

    const rawVal =
      evalResult && evalResult.rawInput !== undefined
        ? evalResult.rawInput
        : this.currentProblem
          ? this.currentProblem.correctAnswer
          : "";
    const incant =
      this.currentProblem && this.currentProblem.prompt
        ? `(${this.currentProblem.prompt}) = ${this.currentProblem.correctAnswer}!`
        : `${rawVal}!`;

    this.onPlayerAttackCast({
      equation: this.currentProblem
        ? `${this.currentProblem.prompt} = ${this.currentProblem.correctAnswer}`
        : "",
      rawInput: rawVal,
      incantation: incant,
      isCrit: evalResult.isFastSolve,
      solveTier:
        evalResult.remainingRatio >= 0.85
          ? "ultrafast"
          : evalResult.remainingRatio >= 0.7
            ? "fast"
            : evalResult.remainingRatio > 0.4
              ? "standard"
              : "dud",
      remainingRatio: evalResult.remainingRatio,
      damage: finalDamage,
      damageType: playerDamageType,
      isUltraFast: Boolean(
        evalResult.remainingRatio >= 0.85 || evalResult.isUltraFast,
      ),
      isLateSolve: isLateSolve,
      isMelee: !!this.player.isMelee,
      combatClass: this.player.combatClass || "RANGED",
      attackStyle:
        this.player.activeAttackStyle ||
        (this.player.isMelee ? "MELEE" : "RANGED"),
      currentWeapon: this.player.currentWeapon || null,
      afflictionColor: this.player.afflictionColor || "#38bdf8",
      starterAffliction: this.player.starterAffliction || null,
      activeWeapon: this.player.currentWeapon || null,
      weapons: this.player.weapons || null,
      hits: hits,
      hitPattern: hitPattern,
      hitIntervalMs: hitIntervalMs,
      finisherDelayMs: finisherDelayMs,
      damageDistribution: damageDistribution,
      intentType: "ATTACK",
      appliedStatuses:
        this.enemy && this.enemy.statuses
          ? this.enemy.statuses.map((s) => s.type || s.id)
          : [],
      hasDebuff: Boolean(
        this.enemy && this.enemy.statuses && this.enemy.statuses.length > 0,
      ),
    });

    if (
      this.hasMutator("null_pointer") &&
      playerDamageType === DAMAGE_TYPES.PHYSICAL &&
      this.enemy &&
      Math.random() < 0.25
    ) {
      this.applyStatus(this.enemy, {
        type: "ARMOR_BREAK",
        value: 15,
        duration: 3,
      });
      this.log(
        `Null Pointer: Physical impact inflicted Armor Break on ${this.enemy.name}!`,
      );
    }

    const executePlayerDamage = (hDmg, hIndex = 0) => {
      this.applyDamageTo(this.enemy, hDmg, playerDamageType, this.player);
      this.onDamageText(
        hDmg,
        evalResult.isFastSolve,
        "enemy",
        playerDamageType,
        0,
      );
      this.triggerImpactSync({
        target: "enemy",
        damage: hDmg,
        damageType: playerDamageType,
        isFastSolve: evalResult.isFastSolve,
        currentHp: this.enemy ? this.enemy.hp : 0,
        maxHp: this.enemy ? this.enemy.maxHp : 100,
        shield: this.enemy ? this.enemy.shield || 0 : 0,
        hitIndex: hIndex,
        totalHits: hits,
      });
      if (this.enemy && this.enemy.hp <= 0) {
        if (this.hitTimers && this.hitTimers.length) {
          this.hitTimers.forEach((tid) => clearTimeout(tid));
          this.hitTimers = [];
        }
        if (this.playerPostTurnTimer) {
          clearTimeout(this.playerPostTurnTimer);
          this.playerPostTurnTimer = null;
        }
        if (this.timelineTimer) {
          clearTimeout(this.timelineTimer);
          this.timelineTimer = null;
        }
        this.finishPlayerTurn();
      }
    };

    const currentRoundAtAttack = this.round;
    this.hitTimers = [];
    if (this.isSync || pacing === "off" || pacing === "snappy") {
      for (let h = 0; h < hits; h++) {
        executePlayerDamage(hitDamages[h], h);
        if (this.enemy && this.enemy.hp <= 0) break;
      }
    } else {
      for (let h = 0; h < hits; h++) {
        const hDmg = hitDamages[h];
        const hDelay =
          h === 0
            ? impactDelay
            : h < hits - 1
              ? impactDelay + h * hitIntervalMs
              : impactDelay + (hits - 2) * hitIntervalMs + finisherDelayMs;
        if (hDelay === 0) {
          executePlayerDamage(hDmg, h);
          if (this.enemy && this.enemy.hp <= 0) break;
        } else {
          const tid = setTimeout(() => {
            executePlayerDamage(hDmg, h);
          }, hDelay);
          this.hitTimers.push(tid);
        }
      }
    }

    if (
      this.state === "VICTORY" ||
      this.round !== currentRoundAtAttack ||
      (this.enemy && this.enemy.hp <= 0)
    ) {
      if (this.state !== "VICTORY" && this.enemy && this.enemy.hp <= 0) {
        this.finishPlayerTurn();
      }
      return;
    }

    if (playerDamageType === DAMAGE_TYPES.TRUE) {
      if (this.effectRegistry) {
        this.effectRegistry.triggerHook("ON_DAMAGE_DEALT", {
          target: this.enemy,
          amount: finalDamage,
          finalDamage: finalDamage,
          type: DAMAGE_TYPES.TRUE,
          playerDamageType: DAMAGE_TYPES.TRUE,
          source: this.player,
          isBlueprintCollapse: isBlueprintCollapse,
        });
      }
      if (!isBlueprintCollapse) {
        this.log(
          `Root Canal Agony: Surgical strike dealt ${finalDamage} True Damage skipping enemy DEF & RES!`,
        );
      }
      const archSynergy = setBonuses.find(
        (b) => b.bonus.type === "ARCH_SYNERGY",
      );
      if (archSynergy) {
        this.applyDamageTo(this.enemy, 20, DAMAGE_TYPES.TRUE, this.player);
        this.applyStatus(this.enemy, {
          type: "ARMOR_BREAK",
          value: 10,
          duration: 3,
        });
        this.log(
          "Golden Section: Harmonic shockwave dealt 20 secondary True Damage and shredded 10 DEF & RES!",
        );
        this.onDamageText(20, true, "enemy", DAMAGE_TYPES.TRUE);
      }
    } else {
      const civilSynergy = setBonuses.find(
        (b) => b.bonus.type === "CIVIL_SYNERGY",
      );
      if (
        civilSynergy &&
        civilSynergy.bonus.shatterShield &&
        this.player.isMelee &&
        this.enemy.shield > 0
      ) {
        this.enemy.shield = 0;
        this.log(
          "Reinforced Girders: Heavy hammer smash shattered 100% of enemy shield!",
        );
      }
    }

    if (
      this.enemy &&
      this.enemy.hp > 0 &&
      evalResult.isFastSolve &&
      this.hasRelic("relic_neumann_quantum_core")
    ) {
      const bonusTrue = Math.max(1, Math.round(finalDamage * 0.2));
      this.applyDamageTo(this.enemy, bonusTrue, DAMAGE_TYPES.TRUE, this.player);
      this.log(
        `Von Neumann's Replicating Core: Replicated ${bonusTrue} bonus true damage!`,
      );
      this.onDamageText(bonusTrue, true, "enemy", DAMAGE_TYPES.TRUE);
    }

    if (this.enemy && this.enemy.hp > 0) {
      if (setBonuses.some((b) => b.bonus.type === "BIOCHEM_SYNERGY")) {
        this.applyDamageTo(this.enemy, 20, DAMAGE_TYPES.MAGIC, this.player);
        this.player.shield = (this.player.shield || 0) + 10;
        this.log(
          "Catalytic Overdrive: Weapon stance swap triggered enzymatic flash dealing 20 Magic Damage and granting +10 Shield!",
        );
        this.onDamageText(20, true, "enemy", DAMAGE_TYPES.MAGIC);
      }
      if (
        setBonuses.some((b) => b.bonus.type === "DATA_SCI_SYNERGY") &&
        this.player.totalSolvesCount > 0 &&
        this.player.totalSolvesCount % 3 === 0
      ) {
        this.applyActionDelay(this.enemy, 30);
        this.applyDamageTo(this.enemy, 25, DAMAGE_TYPES.MAGIC, this.player);
        this.log(
          "Global Convergence: 3rd solve reached! Delayed enemy +30 AV and dealt 25 bonus Magic Damage!",
        );
        this.onDamageText(25, true, "enemy", DAMAGE_TYPES.MAGIC);
      }
      if (setBonuses.some((b) => b.bonus.type === "ROBOTICS_SYNERGY")) {
        if (this.player.isMelee) {
          this.player.shield = (this.player.shield || 0) + 12;
          this.log(
            "Automated Assembly: Melee stance strike reinforced +12 Shield!",
          );
        } else {
          this.applyStatus(this.enemy, {
            type: "WEAK",
            value: 0.2,
            duration: 2,
          });
          this.log(
            `Automated Assembly: Ranged EMP blast shredded 20% of ${this.enemy.name}'s attack power!`,
          );
        }
      }
      if (
        evalResult.isFastSolve &&
        setBonuses.some((b) => b.bonus.type === "ASTRO_SYNERGY")
      ) {
        this.applyStatus(this.enemy, {
          type: "ARMOR_BREAK",
          value: 15,
          duration: 3,
        });
        this.applyDamageTo(this.enemy, 30, DAMAGE_TYPES.MAGIC, this.player);
        this.log(
          "Supernova Collapse: Critical strike shredded 15 RES and triggered 30 secondary Magic Damage!",
        );
        this.onDamageText(30, true, "enemy", DAMAGE_TYPES.MAGIC);
      }
      if (
        evalResult.isFastSolve &&
        setBonuses.some((b) => b.bonus.type === "CYBER_SYNERGY")
      ) {
        this.applyDamageTo(this.enemy, 35, DAMAGE_TYPES.TRUE, this.player);
        this.applyActionDelay(this.enemy, 20);
        this.log(
          "Root Access Breached: Exploit solve dealt 35 True Damage and delayed target +20 AV!",
        );
        this.onDamageText(35, true, "enemy", DAMAGE_TYPES.TRUE);
      }
      if (
        setBonuses.some((b) => b.bonus.type === "FORENSICS_SYNERGY") &&
        ((this.enemy.statuses || []).some(
          (s) =>
            s.type === "BLEED" ||
            s.type === "ARMOR_BREAK" ||
            s.type === "STAGGER",
        ) ||
          this.enemy.isStaggered)
      ) {
        this.applyDamageTo(this.enemy, 30, DAMAGE_TYPES.TRUE, this.player);
        this.applyStatus(this.enemy, {
          type: "VULNERABLE",
          value: 0.2,
          duration: 2,
        });
        this.log(
          "Incontrovertible Evidence: Pierced compromised enemy for 30 True Damage and inflicted Vulnerable (+20% damage taken)!",
        );
        this.onDamageText(30, true, "enemy", DAMAGE_TYPES.TRUE);
      }
    }

    const baseInterval = this.calculateBaseAv(this.player.spd);
    this.player.currentAv += baseInterval;
    this.playerActionCount++;

    let postTurnDelay = 450;
    if (
      evalResult &&
      (evalResult.isFastSolve || evalResult.remainingRatio >= 0.7)
    ) {
      postTurnDelay = 250;
    }
    const finalHitLandingMs =
      hits > 1
        ? impactDelay + (hits - 2) * hitIntervalMs + finisherDelayMs
        : impactDelay;
    postTurnDelay = finalHitLandingMs + 350;
    if (this.isSync || pacing === "off" || pacing === "snappy") {
      postTurnDelay = 0;
    }

    if (this.state === "VICTORY") {
      return;
    }

    if (this.enemy && this.enemy.hp <= 0) {
      this.finishPlayerTurn();
    } else if (this.isSync || postTurnDelay === 0) {
      this.finishPlayerTurn();
    } else {
      this.playerPostTurnTimer = setTimeout(() => {
        this.playerPostTurnTimer = null;
        this.finishPlayerTurn();
      }, postTurnDelay);
    }
  }

  handlePlayerBlunder(blunderData) {
    this.runTotalSolves = (this.runTotalSolves || 0) + 1;
    const problem = (blunderData && blunderData.problem) || this.currentProblem;
    const topic = String((problem && problem.topic) || "").toUpperCase();
    if (
      topic &&
      this.operationMetrics &&
      Array.isArray(this.operationMetrics[topic])
    ) {
      let thinkMs = 0;
      if (blunderData && typeof blunderData.thinkMs === "number") {
        thinkMs = blunderData.thinkMs;
      } else if (
        typeof this.lastQuestionThinkMs === "number" &&
        this.lastQuestionThinkMs > 0
      ) {
        thinkMs = this.lastQuestionThinkMs;
      } else if (this.problemStartTime) {
        thinkMs = Math.max(0, Date.now() - this.problemStartTime);
      }
      this.operationMetrics[topic].push(thinkMs);
    }
    if (this.onPlayerBlunder) {
      this.onPlayerBlunder(blunderData);
    }
  }

  handleWrongAnswer(evalResult) {
    if (this.sfx) this.sfx.playWrong();

    if (this.enemy) {
      this.enemy.blunderPressure = Math.max(
        0,
        (this.enemy.blunderPressure || 0) - 0.08,
      );
      this.log(
        `${this.enemy.name} breathed a sigh of relief as your streak broke! (-8% Blunder Pressure)`,
      );
    }

    const totalTime =
      (this.currentProblem && this.currentProblem.timeLimit) || 30;
    const rem =
      this.remainingTurnSeconds !== undefined
        ? this.remainingTurnSeconds
        : totalTime;
    const isDangerZone = rem <= totalTime * 0.10;
    let selfDamage = 0;

    if (
      this.hasRelic("relic_turing_halting_oracle") &&
      !this.player.turingNegatedThisRound
    ) {
      this.player.turingNegatedThisRound = true;
      this.log(
        "Turing's Halting Oracle: Decidability safeguard triggered! Blunder negated with 0 damage.",
      );
      this.onDamageText("NEGATED", false, "player");
      const isSpike = !!(this.currentProblem && this.currentProblem.isSpike);
      this.handlePlayerBlunder({
        reason: "WRONG",
        isDangerZone: false,
        isSpike: isSpike,
        selfDamage: 0,
        correctAnswer: this.currentProblem
          ? this.currentProblem.correctAnswer
          : null,
        prompt:
          (this.currentProblem && this.currentProblem.prompt) || "question",
        rawInput: evalResult ? evalResult.rawInput : null,
      });
      const baseInterval = this.calculateBaseAv(this.player.spd);
      this.player.currentAv += baseInterval;
      this.playerActionCount++;
      const pacing = this.animationPacing || "standard";
      const postTurnDelay =
        pacing === "off" || pacing === "snappy"
          ? 0
          : pacing === "reduced" || pacing === "standard"
            ? 200
            : 300;
      if (this.isSync || postTurnDelay === 0) {
        this.finishPlayerTurn();
      } else {
        setTimeout(() => {
          this.finishPlayerTurn();
        }, postTurnDelay);
      }
      return;
    }

    const promptText =
      (this.currentProblem && this.currentProblem.prompt) || "question";
    const correctAnswer =
      this.currentProblem && this.currentProblem.correctAnswer !== undefined
        ? this.currentProblem.correctAnswer
        : null;

    const isSpike = Boolean(this.currentProblem && this.currentProblem.isSpike);
    const isCatastrophic = Boolean(isDangerZone);

    if (isCatastrophic) {
      selfDamage = 10;
      if (this.hasPerk("robotics_pid_controller")) {
        selfDamage = Math.round(selfDamage * 0.8);
      }
      if (this.hasMutator("honor_code")) {
        selfDamage = Math.round(selfDamage * 1.5);
        this.player.shield = 0;
      }
      const absorbed = Math.min(this.player.shield || 0, selfDamage);
      this.player.shield -= absorbed;
      const unblocked = selfDamage - absorbed;
      const minHp = this.isTutorial ? 1 : 0;
      this.player.hp = Math.max(minHp, this.player.hp - unblocked);
      if (this.onDamageText) {
        this.onDamageText(selfDamage, false, "player", "PHYSICAL");
      }
      this.notifyState();
      if (isSpike) {
        this.applyStatus(this.player, {
          type: "VULNERABLE",
          value: 0.3,
          duration: 1,
        });
      }
      const agiPenalty = 1;
      this.player.agi = Math.max(0, (this.player.agi || 0) - agiPenalty);
      this.player.combo = 0;
      this.player.kineticMomentumStacks = 0;
      if (isSpike) {
        this.log(
          `Spike calculation overload in danger zone on ${promptText}! Correct answer: ${correctAnswer}. Suffered ${selfDamage} recoil damage, lost ${agiPenalty} Agility, and became Vulnerable!`,
        );
      } else {
        this.log(
          `Panic mistake in the danger zone on ${promptText}! Correct answer: ${correctAnswer}. Suffered ${selfDamage} recoil damage and lost ${agiPenalty} Agility!`,
        );
      }
    } else {
      selfDamage = 0;
      const agiPenalty = 1;
      this.player.agi = Math.max(0, (this.player.agi || 0) - agiPenalty);
      this.player.combo = Math.floor((this.player.combo || 0) / 2);
      this.player.kineticMomentumStacks = Math.floor(
        (this.player.kineticMomentumStacks || 0) / 2,
      );
      this.log(
        `Calculation misfire on ${promptText}. Correct answer: ${correctAnswer}. Spell fizzled with no recoil damage. Lost ${agiPenalty} Agility. Combo and momentum halved.`,
      );
    }

    this.onDamageText("MISS", false, "enemy");
    this.handlePlayerBlunder({
      reason: "WRONG",
      isDangerZone: isDangerZone,
      isSpike: isSpike,
      selfDamage: selfDamage,
      correctAnswer: correctAnswer,
      prompt: promptText,
      rawInput: evalResult ? evalResult.rawInput : null,
    });
    if (isSpike && this.player.hp > 0 && this.enemy) {
      const reactionQuote = this.getEnemyDialogueQuote(
        this.enemy.id || "",
        "spike_failure",
      );
      if (reactionQuote && this.onEnemyReaction) {
        this.onEnemyReaction({
          enemyName: this.enemy.name,
          enemyId: this.enemy.id || "",
          quote: reactionQuote,
          reactionType: "spike_failure",
        });
      }
    }

    if (
      this.player.hp === 0 &&
      this.hasPerk("epic_adrenaline_pen") &&
      !this.player.adrenalinePenUsed
    ) {
      this.player.adrenalinePenUsed = true;
      const reviveRatio = this.hasPerk("legendary_epinephrine_surge")
        ? 0.4
        : 0.2;
      this.player.hp = Math.max(1, Math.round(this.player.maxHp * reviveRatio));
      this.player.shield = (this.player.shield || 0) + 40;
      this.log(
        this.hasPerk("legendary_epinephrine_surge")
          ? `Epinephrine Surge: Lethal blunder prevented! Revived at ${this.player.hp} HP with 40 Shield!`
          : `Adrenaline Pen: Lethal blunder prevented! Revived at ${this.player.hp} HP with 40 Shield!`,
      );
      if (this.onDamageText) this.onDamageText("REVIVED!", true, "player");
    }

    this.notifyState();

    if (this.player.hp === 0) {
      this.handleDefeat();
      return;
    }

    if (this.hasPerk("legendary_euler") && !this.eulerUsed) {
      this.eulerUsed = true;
      const shieldGrant = Math.round(this.player.atk * 1.5);
      this.player.shield += shieldGrant;
      this.log(
        `Euler's Identity Shield absorbed mistake: Gained ${shieldGrant} Shield.`,
      );
    }

    const baseInterval = this.calculateBaseAv(this.player.spd);
    this.player.currentAv += baseInterval;
    this.playerActionCount++;

    const pacing = this.animationPacing || "standard";
    const postTurnDelay =
      pacing === "off" || pacing === "snappy"
        ? 0
        : pacing === "reduced" || pacing === "standard"
          ? 200
          : 300;

    if (this.isSync || postTurnDelay === 0) {
      this.finishPlayerTurn();
    } else {
      setTimeout(() => {
        this.finishPlayerTurn();
      }, postTurnDelay);
    }
  }

  handleTurnTimeout() {
    if (this.state !== "PLAYER_TURN") return;

    const currentInput = this.getCurrentInput ? this.getCurrentInput() : "";
    if (
      (!currentInput || currentInput.trim() === "") &&
      this.player.activeVerbs &&
      this.player.activeVerbs.autoSolveCharges > 0 &&
      this.currentProblem
    ) {
      this.player.activeVerbs.autoSolveCharges -= 1;
      const ans = this.currentProblem.correctAnswer;
      const limit = this.currentProblem.timeLimit || 30;
      if (this.onAutoSolve) {
        this.onAutoSolve({
          correctAnswer: ans,
          isTimeout: true,
        });
      }
      this.log(
        `Emergency Cheat Sheet: Auto-saved on timeout! Solved equation (${ans}) at dud damage.`,
      );
      this.submitAnswer(ans, {
        isAutoSolve: true,
        forcedElapsed: limit * 0.98,
      });
      return;
    }

    const timeLimitMs =
      ((this.currentProblem && this.currentProblem.timeLimit) || 30) * 1000;
    this.lastQuestionThinkMs = timeLimitMs;
    this.runThinkMs = (this.runThinkMs || 0) + timeLimitMs;

    if (this.sfx) this.sfx.playWrong();

    if (this.enemy) {
      this.enemy.blunderPressure = Math.max(
        0,
        (this.enemy.blunderPressure || 0) - 0.08,
      );
      this.log(
        `${this.enemy.name} breathed a sigh of relief as your streak broke! (-8% Blunder Pressure)`,
      );
    }

    let selfDamage = 10;
    if (
      this.hasRelic("relic_turing_halting_oracle") &&
      !this.player.turingNegatedThisRound
    ) {
      this.player.turingNegatedThisRound = true;
      this.log(
        "Turing's Halting Oracle: Decidability safeguard triggered! Timeout negated with 0 damage.",
      );
      this.onDamageText("NEGATED", false, "player");
      const isSpike = !!(this.currentProblem && this.currentProblem.isSpike);
      this.handlePlayerBlunder({
        reason: "TIMEOUT",
        isDangerZone: false,
        isSpike: isSpike,
        selfDamage: 0,
        correctAnswer: this.currentProblem
          ? this.currentProblem.correctAnswer
          : null,
        prompt:
          (this.currentProblem && this.currentProblem.prompt) || "question",
      });
      const baseInterval = this.calculateBaseAv(this.player.spd);
      this.player.currentAv += baseInterval;
      this.playerActionCount++;
      const pacing = this.animationPacing || "standard";
      const postTurnDelay =
        pacing === "off" || pacing === "snappy"
          ? 0
          : pacing === "reduced" || pacing === "standard"
            ? 200
            : 300;
      if (this.isSync || postTurnDelay === 0) {
        this.finishPlayerTurn();
      } else {
        setTimeout(() => {
          this.finishPlayerTurn();
        }, postTurnDelay);
      }
      return;
    }
    const promptText =
      this.currentProblem && this.currentProblem.prompt
        ? this.currentProblem.prompt
        : "question";
    const correctAnswer =
      this.currentProblem && this.currentProblem.correctAnswer !== undefined
        ? this.currentProblem.correctAnswer
        : null;

    const isSpike = Boolean(this.currentProblem && this.currentProblem.isSpike);
    const agiPenalty = 1;
    if (this.hasMutator("honor_code")) {
      selfDamage = Math.round(selfDamage * 1.5);
      this.player.shield = 0;
    }
    const absorbed = Math.min(this.player.shield || 0, selfDamage);
    this.player.shield -= absorbed;
    const unblocked = selfDamage - absorbed;
    const minHp = this.isTutorial ? 1 : 0;
    this.player.hp = Math.max(minHp, this.player.hp - unblocked);
    if (this.onDamageText) {
      this.onDamageText(selfDamage, false, "player", "PHYSICAL");
      this.onDamageText("TIMEOUT", false, "player");
    }
    this.notifyState();
    this.applyStatus(this.player, {
      type: "VULNERABLE",
      value: 0.3,
      duration: 1,
    });
    this.player.agi = Math.max(0, (this.player.agi || 0) - agiPenalty);
    this.player.combo = 0;
    this.player.kineticMomentumStacks = 0;

    this.handlePlayerBlunder({
      reason: "TIMEOUT",
      isDangerZone: true,
      isSpike: isSpike,
      selfDamage: selfDamage,
      correctAnswer: correctAnswer,
      prompt: promptText,
    });
    if (isSpike && this.player.hp > 0 && this.enemy) {
      const reactionQuote = this.getEnemyDialogueQuote(
        this.enemy.id || "",
        "spike_failure",
      );
      if (reactionQuote && this.onEnemyReaction) {
        this.onEnemyReaction({
          enemyName: this.enemy.name,
          enemyId: this.enemy.id || "",
          quote: reactionQuote,
          reactionType: "spike_failure",
        });
      }
    }

    this.log(
      `Time expired on ${promptText}. Correct answer: ${correctAnswer}. Overloaded spell backfired for ${selfDamage} recoil damage, lost ${agiPenalty} Agility, and became Vulnerable!`,
    );

    if (
      this.player.hp === 0 &&
      this.hasPerk("epic_adrenaline_pen") &&
      !this.player.adrenalinePenUsed
    ) {
      this.player.adrenalinePenUsed = true;
      const reviveRatio = this.hasPerk("legendary_epinephrine_surge")
        ? 0.4
        : 0.2;
      this.player.hp = Math.max(1, Math.round(this.player.maxHp * reviveRatio));
      this.player.shield = (this.player.shield || 0) + 40;
      this.log(
        this.hasPerk("legendary_epinephrine_surge")
          ? `Epinephrine Surge: Lethal timeout prevented! Revived at ${this.player.hp} HP with 40 Shield!`
          : `Adrenaline Pen: Lethal timeout prevented! Revived at ${this.player.hp} HP with 40 Shield!`,
      );
      if (this.onDamageText) this.onDamageText("REVIVED!", true, "player");
    }

    this.notifyState();

    if (this.player.hp === 0) {
      this.handleDefeat();
      return;
    }

    const baseInterval = this.calculateBaseAv(this.player.spd);
    this.player.currentAv += baseInterval;
    this.playerActionCount++;

    const pacing = this.animationPacing || "standard";
    const postTurnDelay =
      pacing === "off" || pacing === "snappy"
        ? 0
        : pacing === "reduced" || pacing === "standard"
          ? 200
          : 300;

    if (this.isSync || postTurnDelay === 0) {
      this.finishPlayerTurn();
    } else {
      setTimeout(() => {
        this.finishPlayerTurn();
      }, postTurnDelay);
    }
  }

  finishPlayerTurn() {
    if (this.state === "VICTORY") {
      return;
    }
    if (this.playerPostTurnTimer) {
      clearTimeout(this.playerPostTurnTimer);
      this.playerPostTurnTimer = null;
    }
    this.currentProblem = null;
    this.clearTurnCountdown();
    this.state = "IN_COMBAT";
    this.isTurnResolving = false;
    if (this.enemy && this.enemy.isStaggered) {
      this.enemy.staggerTurns -= 1;
    }
    this.notifyState();

    if (this.enemy && this.enemy.hp <= 0) {
      this.handleVictory();
      return;
    } else if (this.enemy) {
      this.stepTimeline();
    }
  }

  executeEnemyTurn() {
    if (!this.enemy) {
      return;
    }
    if (this.enemy.hp <= 0) {
      if (this.state !== "VICTORY") {
        this.handleVictory();
      }
      return;
    }
    if (this.state !== "IN_COMBAT") {
      return;
    }
    this.isTurnResolving = true;

    const dotTicks = this.processStatuses(this.enemy, this.enemy.name);

    const proceedAfterDot = () => {
      if (this.enemy.hp <= 0) {
        this.enemy.currentIntent = null;
        this.handleVictory();
        return;
      }

      const sleepIdx = (this.enemy.statuses || []).findIndex(
        (s) => s.type === "SLEEP",
      );
      if (sleepIdx !== -1) {
        this.log(
          `${this.enemy.name} is incapacitated by Deep REM Sleep and skips their action!`,
        );
        this.finishEnemyTurn();
        return;
      }

      const staggerIdx = (this.enemy.statuses || []).findIndex(
        (s) => s.type === "STAGGER",
      );
      if (staggerIdx !== -1 || this.enemy.isStaggered) {
        this.log(`${this.enemy.name} is STAGGERED and skips their action!`);
        this.finishEnemyTurn();
        return;
      }

      const stunIdx = (this.enemy.statuses || []).findIndex(
        (s) => s.type === "STUN",
      );
      if (stunIdx !== -1) {
        this.log(
          `${this.enemy.name} is in Temporal Stasis (STUNNED) and skips their action!`,
        );
        this.finishEnemyTurn();
        return;
      }

      const bleedSt = (this.enemy.statuses || []).find(
        (s) => s.type === "BLEED",
      );
      if (bleedSt && bleedSt.ruptureVal) {
        this.applyDamageTo(
          this.enemy,
          bleedSt.ruptureVal,
          DAMAGE_TYPES.PHYSICAL,
          this.player,
        );
        this.log(
          `Arterial Rupture: ${this.enemy.name} took ${bleedSt.ruptureVal} rupture damage upon acting!`,
        );
        this.onDamageText(bleedSt.ruptureVal, false, "enemy");
        if (this.enemy.hp <= 0) {
          this.enemy.currentIntent = null;
          this.handleVictory();
          return;
        }
      }

      const intent = this.enemy.currentIntent;
      if (!intent) {
        this.finishEnemyTurn();
        return;
      }

      if (intent.turnsRemaining && intent.turnsRemaining > 1) {
        intent.turnsRemaining--;
        this.log(
          `${this.enemy.name} is focusing power for ${intent.label} (${intent.turnsRemaining}T remaining)...`,
        );
        this.notifyState();
        this.finishEnemyTurn();
        return;
      }

      const isUltimateIntent = Boolean(
        intent &&
        (intent.isUltimate ||
          intent.tier === "ULTIMATE" ||
          intent.tier === "ultimate"),
      );
      if (isUltimateIntent) {
        intent.undodgeable = true;
      }

      const spell = this.generateEnemyEquationSpell(intent);
      if (isUltimateIntent) {
        spell.isBlunder = false;
        spell.blunderType = null;
        spell.damageMod = 1.0;
        spell.isCrit = false;
        if (
          spell.outcomeType === "dud" ||
          spell.outcomeType === "self_damage" ||
          spell.outcomeType === "crit"
        ) {
          spell.outcomeType = "solve";
        }
      }

      const pacing = this.animationPacing || "standard";
      let enemySpeechMs = 1500;
      let spellFlightMs = 450;
      if (pacing === "reduced" || pacing === "standard") {
        enemySpeechMs = 500;
        spellFlightMs = 200;
      } else if (pacing === "off" || pacing === "snappy") {
        enemySpeechMs = 0;
        spellFlightMs = 0;
      }

      if (this.onEnemyEquationRevealed) {
        this.onEnemyEquationRevealed({
          enemyName: this.enemy.name,
          assetKey: this.enemy.assetKey,
          equation: spell.equation || spell.text,
          quote: spell.quote || "",
          outcomeType: spell.outcomeType || (spell.isBlunder ? "dud" : "solve"),
          isBlunder: spell.isBlunder,
          isCrit: spell.isCrit,
          duration: enemySpeechMs,
          intent: intent,
          damageType: intent.damageType || DAMAGE_TYPES.PHYSICAL,
        });
      }

      let attackDuration = 1750;
      const isPhysicalRush =
        this.enemy.assetKey &&
        (this.enemy.assetKey.includes("jock") ||
          this.enemy.assetKey.includes("slacker")) &&
        (intent.attackStyle === "MELEE" ||
          (intent.label && intent.label.toLowerCase().includes("tackle")));

      if (spell.isBlunder && spell.blunderType !== "BACKFIRE") {
        attackDuration = 1850;
      } else if (isPhysicalRush) {
        attackDuration = 1750;
      }
      if (intent.hits && intent.hits > 1) {
        const eHits = intent.hits;
        const hInt =
          typeof intent.hitIntervalMs === "number" ? intent.hitIntervalMs : 120;
        const fDel =
          typeof intent.finisherDelayMs === "number"
            ? intent.finisherDelayMs
            : 240;
        const flurryDur = 740 + (eHits - 2) * hInt + fDel + 450;
        attackDuration = Math.max(attackDuration, flurryDur);
      }
      if (pacing === "reduced" || pacing === "standard") attackDuration = 450;
      else if (pacing === "off" || pacing === "snappy") attackDuration = 0;

      if (this.isSync || enemySpeechMs === 0) {
        this.resolveEnemyIntent(intent, spell);
        this.finishEnemyTurn();
      } else {
        setTimeout(() => {
          if (this.enemy && this.enemy.hp > 0 && this.player.hp > 0) {
            this.resolveEnemyIntent(intent, spell);
            if (attackDuration === 0) {
              this.finishEnemyTurn();
            } else {
              setTimeout(() => {
                this.finishEnemyTurn();
              }, attackDuration);
            }
          }
        }, enemySpeechMs);
      }
    };

    if (
      dotTicks.length > 0 &&
      !this.isSync &&
      this.animationPacing !== "off" &&
      this.animationPacing !== "snappy"
    ) {
      this.dispatchStaggeredDotTicks(dotTicks, () => {
        this.notifyState();
        proceedAfterDot();
      });
    } else {
      dotTicks.forEach((tick) => {
        this.onStatusTick(tick);
      });
      this.notifyState();
      proceedAfterDot();
    }
  }

  finishEnemyTurn() {
    if (!this.enemy) return;
    this.isTurnResolving = false;
    if (this.enemy.isStaggered) {
      this.enemy.staggerTurns -= 1;
    }
    let effectiveSpd = this.enemy.spd;
    const setBonuses = this.getActiveSetBonuses();
    if ((this.enemy.statuses || []).some((s) => s.type === "SLOW")) {
      effectiveSpd = Math.max(10, Math.round(effectiveSpd * 0.8));
    }
    if (
      (this.enemy.statuses || []).some((s) => s.type === "BLEED") &&
      this.hasPerk("phlebotomy_arterial")
    ) {
      effectiveSpd = Math.max(10, effectiveSpd - 15);
    }
    if (
      (this.enemy.statuses || []).some((s) => s.type === "BURN") &&
      this.hasPerk("thermo_convection")
    ) {
      this.applyActionDelay(this.enemy, 15);
    }
    if (
      (this.enemy.statuses || []).some((s) => s.type === "WEAK") &&
      setBonuses.some((b) => b.bonus.type === "ANESTHESIOLOGIST_2PC")
    ) {
      effectiveSpd = Math.max(10, effectiveSpd - 20);
    }

    const baseInterval = this.calculateBaseAv(effectiveSpd);
    this.enemy.currentAv += baseInterval;
    this.enemyActionCount++;

    if (
      !this.enemy.currentIntent ||
      !this.enemy.currentIntent.turnsRemaining ||
      this.enemy.currentIntent.turnsRemaining <= 1
    ) {
      this.rollEnemyIntent();
    }
    this.notifyState();

    if (this.player.hp <= 0) {
      this.handleDefeat();
    } else {
      this.stepTimeline();
    }
  }

  generateProceduralEnemyEquation(tier, isBlunder, realm) {
    const generator =
      typeof EquationGenerator !== "undefined"
        ? EquationGenerator
        : typeof require !== "undefined"
          ? require("./data/equation_generator.js")
          : null;
    if (generator && generator.generateProceduralEnemyEquation) {
      return generator.generateProceduralEnemyEquation(tier, isBlunder, realm);
    }
    return isBlunder ? "1 + 1 = 3?!" : "1 + 1 = 2!";
  }

  getEnemyDialogueQuote(enemyId, category) {
    const catalog =
      typeof ENEMY_DIALOGUE_CATALOG !== "undefined"
        ? ENEMY_DIALOGUE_CATALOG
        : typeof require !== "undefined"
          ? require("./data/enemy_dialogue_catalog.js")
          : null;
    if (!catalog) return "";
    if (
      catalog.bosses &&
      catalog.bosses[enemyId] &&
      catalog.bosses[enemyId][category] &&
      catalog.bosses[enemyId][category].length > 0
    ) {
      const pool = catalog.bosses[enemyId][category];
      return pool[Math.floor(Math.random() * pool.length)];
    }
    if (
      catalog.generic &&
      catalog.generic[category] &&
      catalog.generic[category].length > 0
    ) {
      const pool = catalog.generic[category];
      return pool[Math.floor(Math.random() * pool.length)];
    }
    return "";
  }

  generateEnemyEquationSpell(intent = null) {
    const redChance = this.enemy.isBoss
      ? 0.3
      : this.enemy.isMiniBoss
        ? 0.25
        : 0.2;
    const isRedEquation = Math.random() < redChance;
    const blunderChance = this.calculateEnemyBlunderChance(isRedEquation);

    const isBlunder = Math.random() < blunderChance;
    const isBackfire = isBlunder && Math.random() < 0.25;
    const blunderType = isBlunder ? (isBackfire ? "BACKFIRE" : "DUD") : null;
    const damageMod = isBlunder ? (isBackfire ? 0 : 0.35) : 1.0;
    const isEnemyCrit = !isBlunder && isRedEquation;

    if (isEnemyCrit) {
      this.enemy.blunderPressure = Math.max(
        0,
        this.enemy.blunderPressure - 0.15,
      );
    }

    let outcomeType = "solve";
    const isDefensive = Boolean(
      intent &&
      (intent.type === "SHIELD" ||
        intent.isBuff ||
        intent.type === "BUFF" ||
        intent.type === "DEFEND"),
    );
    if (isBlunder) {
      outcomeType = isBackfire ? "self_damage" : "dud";
    } else if (isEnemyCrit) {
      outcomeType = "crit";
    } else if (isDefensive) {
      outcomeType = "defensive";
    }

    const enemyId = this.enemy.id || "";
    const tier = this.enemy.tier || "EASY";
    const realm = (this.enemy && this.enemy.realm) || this.realm || "OVERWORLD";
    let equationStr = "";

    if (enemyId === "boss_turing") {
      const solves = [
        "δ(q₀, w) ⊢* (q_accept, 1) ⇒ TM_Halt(M, w) = TRUE!",
        "2^ℵ₀ > ℵ₀ ⇒ Halting Problem Undecidable!",
        "K(s) ≤ |s| + c ⇒ Kolmogorov Complexity = 42!",
        "L = {0ⁿ1ⁿ | n ≥ 1} ⇒ Pumping Lemma holds!",
      ];
      const blunders = [
        "δ(q₀, w) ⊢* TM_Halt = UNDEFINED?! Halting paradox!",
        "K(s) ≤ -1?! Negative complexity crash!",
        "P = NP?! Proof rejected by Gödel!",
        "Infinite state loop: Machine stack blown?!",
      ];
      equationStr = isBlunder
        ? blunders[Math.floor(Math.random() * blunders.length)]
        : solves[Math.floor(Math.random() * solves.length)];
    } else if (enemyId === "boss_tesla") {
      const solves = [
        "∇ × B = μ₀(J + ε₀ ∂E/∂t) ⇒ Resonant_ω₀ = 284 kHz!",
        "f₀ = 1 / (2π√(LC)) ⇒ LC Resonance = 60 Hz!",
        "P = V·I·cos(θ) ⇒ Power Factor = 1.00!",
        "B = μ₀ n I ⇒ Magnetic Flux = 12.5 T!",
      ];
      const blunders = [
        "∇ × B = 0?! Open circuit spark blow!",
        "f₀ = 1 / (2π√(-LC))?! Imaginary frequency arc!",
        "Power Factor = 99.9?! Phase blown out!",
        "Arc gap discharge: -999 kV?!",
      ];
      equationStr = isBlunder
        ? blunders[Math.floor(Math.random() * blunders.length)]
        : solves[Math.floor(Math.random() * solves.length)];
    } else if (enemyId === "boss_babbage") {
      const solves = [
        "Δ⁴ f(x) = a₀ + ∑ c_k x^k ⇒ Engine_Ticks = 4096!",
        "d²y/dx² + P(x)dy/dx = Q(x) ⇒ Difference Gears = 8192!",
        "Punched Card Stream [0x3F] ⇒ Carry Lever Engaged!",
      ];
      const blunders = [
        "Difference Engine jammed! Gear_4 teeth stripped?! = ERR_OVERFLOW!",
        "Punchcard misalignment! Hole 7 missing?! = NULL!",
        "Crank arm snapped! Gear ratio = 0/0?!",
      ];
      equationStr = isBlunder
        ? blunders[Math.floor(Math.random() * blunders.length)]
        : solves[Math.floor(Math.random() * solves.length)];
    } else if (enemyId === "boss_lovelace") {
      const solves = [
        "B_n = -1/(n+1) ∑ C(n+1,k) B_k ⇒ B₆ = 1/42!",
        "Algorithm Subroutine [Loop_k]: Bernoulli(8) = -1/30!",
        "Analytical Sequence: f(n) = f(n-1) + f(n-2) ⇒ F₁₂ = 144!",
      ];
      const blunders = [
        "Analytical Engine card error! Bernoulli_B₆ = NULL?!",
        "Recursive loop depth exceeded! Memory blown?!",
        "C(n+1, k) < 0?! Combinatoric paradox!",
      ];
      equationStr = isBlunder
        ? blunders[Math.floor(Math.random() * blunders.length)]
        : solves[Math.floor(Math.random() * solves.length)];
    } else if (enemyId === "boss_newton") {
      const solves = [
        "F = dp/dt = m(d²r/dt²) = G(M₁M₂)/r² = 9.81 m/s²!",
        "∫(3t² - 2t)dt = 48! Fluxion resolved!",
      ];
      const blunders = [
        "Gravity reversed! G = -9.81 m/s²?! Apple flew upward!",
        "d/dt(0) = ∞?! Derivative singularity!",
      ];
      equationStr = isBlunder
        ? blunders[Math.floor(Math.random() * blunders.length)]
        : solves[Math.floor(Math.random() * solves.length)];
    } else if (enemyId === "boss_gauss") {
      const solves = [
        "∮ E · dA = Q_enc / ε₀ ⇒ ∑_{i=1}^{100} i = 5050!",
        "f(x) = (1/σ√(2π)) e^(-(x-μ)²/2σ²) ⇒ P(Z ≤ 0) = 0.50!",
      ];
      const blunders = [
        "Normal curve collapsed into flatline?! σ = 0!",
        "∑_{i=1}^{100} i = -1/12?! Modular breakdown!",
      ];
      equationStr = isBlunder
        ? blunders[Math.floor(Math.random() * blunders.length)]
        : solves[Math.floor(Math.random() * solves.length)];
    } else if (enemyId === "boss_einstein") {
      const solves = [
        "R_μν - (1/2)R g_μν = (8πG/c⁴)T_μν → E = mc²!",
        "t' = t / √(1 - v²/c²) → Time Dilation γ = 2.50!",
      ];
      const blunders = [
        "v > c?! Tachyonic imaginary mass singularity!",
        "E = mc² ⇒ m = 0/0?! Spacetime rip!",
      ];
      equationStr = isBlunder
        ? blunders[Math.floor(Math.random() * blunders.length)]
        : solves[Math.floor(Math.random() * solves.length)];
    } else if (enemyId === "boss_pythagoras") {
      const solves = [
        "3² + 4² = 5² ⇒ 9 + 16 = 25! Triangle harmonic resolved!",
        "a² + b² = c² ⇒ 5² + 12² = 13²! Pythagorean perfection!",
        "Tetractys: 1 + 2 + 3 + 4 = 10! The sacred decade!",
      ];
      const blunders = [
        "√2 is irrational?! Drown Hippasus! Geometric order ruined!",
        "3² + 4² = 24?! Right angle distorted!",
        "Beans detected in the diet?! Sacred harmony shattered!",
      ];
      equationStr = isBlunder
        ? blunders[Math.floor(Math.random() * blunders.length)]
        : solves[Math.floor(Math.random() * solves.length)];
    } else if (enemyId === "boss_euler") {
      const solves = [
        "e^{iπ} + 1 = 0 ⇒ Euler's Identity holds!",
        "V - E + F = 2 ⇒ Polyhedral formula verified!",
        "∑_{n=1}^∞ 1/n² = π²/6 ⇒ Basel problem resolved!",
      ];
      const blunders = [
        "e^{iπ} = 1?! Complex rotation inverted!",
        "V - E + F = 3?! Non-planar topology collapse!",
        "1 + 2 + 3 + ... = 0?! Divergent series blown!",
      ];
      equationStr = isBlunder
        ? blunders[Math.floor(Math.random() * blunders.length)]
        : solves[Math.floor(Math.random() * solves.length)];
    } else if (enemyId === "boss_descartes") {
      const solves = [
        "Cogito, ergo sum ⇒ (x, y, z) Coordinate orthogonalized!",
        "x² + y² = r² ⇒ Cartesian plane aligned!",
        "y - y₁ = m(x - x₁) ⇒ Analytical line traced!",
      ];
      const blunders = [
        "Dubito, ergo nihil?! Cartesian coordinates vanished!",
        "x/0 = y?! Coordinate axes torn apart!",
        "Evil demon deceived the senses?! Origin shifted!",
      ];
      equationStr = isBlunder
        ? blunders[Math.floor(Math.random() * blunders.length)]
        : solves[Math.floor(Math.random() * solves.length)];
    } else if (enemyId === "boss_neumann") {
      const solves = [
        "Minimax: max_x min_y xᵀAy = min_y max_x xᵀAy ⇒ Game solved!",
        "Von Neumann Architecture: Stored Program loaded!",
        "Self-Reproducing Automaton: 29-state cellular grid compiled!",
      ];
      const blunders = [
        "Memory collision! Program overwrote program counter?!",
        "Game value undefined?! Saddle point singularity!",
        "Cellular automaton exploded into runaway chaos?!",
      ];
      equationStr = isBlunder
        ? blunders[Math.floor(Math.random() * blunders.length)]
        : solves[Math.floor(Math.random() * solves.length)];
    } else if (enemyId === "boss_shannon") {
      const solves = [
        "H(X) = -∑ P(x) log₂ P(x) ⇒ Shannon Entropy minimized!",
        "C = B log₂(1 + S/N) ⇒ Channel Capacity maximized!",
        "Boolean logic synthesized: Relay switches closed!",
      ];
      const blunders = [
        "Signal-to-noise ratio = 0?! Pure white noise static!",
        "H(X) < 0?! Negative information paradox!",
        "Channel jammed! Bit error rate = 100%?!",
      ];
      equationStr = isBlunder
        ? blunders[Math.floor(Math.random() * blunders.length)]
        : solves[Math.floor(Math.random() * solves.length)];
    } else {
      equationStr = this.generateProceduralEnemyEquation(
        tier,
        isBlunder,
        realm,
      );
    }

    let quoteStr = this.getEnemyDialogueQuote(enemyId, outcomeType);

    if (!quoteStr) {
      if (outcomeType === "self_damage") quoteStr = "Backfire! *boom*";
      else if (outcomeType === "dud") quoteStr = "Dud! *cough*";
      else if (outcomeType === "crit") quoteStr = "CRITICAL CALCULATION!";
      else if (outcomeType === "defensive")
        quoteStr = "Defensive harmonics holding!";
      else quoteStr = "Calculated to perfection!";
    }

    return {
      text: `${equationStr} — "${quoteStr}"`,
      equation: equationStr,
      quote: quoteStr,
      outcomeType: outcomeType,
      isBlunder: isBlunder,
      isCrit: isEnemyCrit,
      isRedEquation: isRedEquation,
      blunderType: blunderType,
      damageMod: damageMod,
    };
  }

  resolveEnemyIntent(intent, precomputedSpell) {
    const isUltimateIntent = Boolean(
      intent &&
      (intent.isUltimate ||
        intent.tier === "ULTIMATE" ||
        intent.tier === "ultimate"),
    );
    if (isUltimateIntent && intent) {
      intent.undodgeable = true;
    }
    const spell = precomputedSpell || this.generateEnemyEquationSpell(intent);
    if (isUltimateIntent) {
      spell.isBlunder = false;
      spell.blunderType = null;
      spell.damageMod = 1.0;
      spell.isCrit = false;
      if (
        spell.outcomeType === "dud" ||
        spell.outcomeType === "self_damage" ||
        spell.outcomeType === "crit"
      ) {
        spell.outcomeType = "solve";
      }
    }
    const isEnemyCrit =
      spell.isCrit !== undefined
        ? spell.isCrit
        : !spell.isBlunder && Math.random() < 0.15;

    let isBackfire = false;
    let backfireSelfDamage = 0;

    if (spell.isBlunder) {
      if (this.hasPerk("epic_socratic_paradox")) {
        this.player.shield += 10;
        this.log(
          "Socratic Paradox: Gained 10 temporary Shield from enemy blunder.",
        );
      }

      const setBonuses = this.getActiveSetBonuses();

      if (setBonuses.some((b) => b.bonus.type === "DISCIPLINE_SYNERGY")) {
        this.applyActionDelay(this.enemy, 25);
        this.applyStatus(this.enemy, {
          type: "DISGRACED",
          value: 0.25,
          duration: 2,
        });
        this.log(
          `${this.enemy.name} is Disgraced by Academic Probation (+25 AV delay & defense reduced)!`,
        );
      }

      const isStatSynergy = setBonuses.some(
        (b) => b.bonus.type === "STATISTICIAN_SYNERGY",
      );

      if (isStatSynergy) {
        spell.blunderType = "BACKFIRE";
        spell.damageMod = 0;
      }

      if (
        setBonuses.some((b) => b.bonus.type === "PHLEBOTOMIST_3PC") &&
        (this.enemy.statuses || []).some((s) => s.type === "BLEED")
      ) {
        this.applyDamageTo(this.enemy, 30, DAMAGE_TYPES.TRUE);
        this.log(
          `Hemorrhagic Shock: ${this.enemy.name} blundered while bleeding and suffered 30 rupture true damage!`,
        );
        this.onDamageText(30, true, "enemy", DAMAGE_TYPES.TRUE);
      }

      isBackfire = spell.blunderType === "BACKFIRE";

      if (isBackfire) {
        const avPenalty = Math.max(
          20,
          Math.round(this.calculateBaseAv(this.enemy.spd) * 0.25),
        );
        this.applyActionDelay(this.enemy, avPenalty);
        backfireSelfDamage = isStatSynergy
          ? Math.max(5, Math.round(this.enemy.atk * 1.0))
          : Math.max(3, Math.round(this.enemy.atk * 0.5));
        if (this.player && this.player.major === "PHIL") {
          backfireSelfDamage = Math.round(backfireSelfDamage * 1.4);
        }
        this.applyDamageTo(
          this.enemy,
          backfireSelfDamage,
          DAMAGE_TYPES.TRUE,
          this.enemy,
          { isReflect: true },
        );
        this.log(
          `${this.enemy.name} suffered a catastrophic blunder! The spell backfired for ${backfireSelfDamage} self-damage and caused a stumble (+${avPenalty} AV delay)!`,
        );
        this.onDamageText(`+${avPenalty} AV`, false, "enemy");
        this.onDamageText(backfireSelfDamage, false, "enemy");

        const philSynergy = setBonuses.find(
          (b) => b.bonus.type === "PHIL_SYNERGY",
        );
        if (philSynergy && philSynergy.bonus.freezeSkillOnBlunder) {
          this.enemy.currentIntent = null;
          this.log("Aporia: Enemy skill charge frozen for 1 turn!");
        }

        if (isStatSynergy) {
          this.applyActionAdvance(this.player, 100);
          this.log("Law of Large Numbers: Instant player turn triggered!");
        }
      }
    }

    const isFallThroughDodgeable =
      (intent.type === "ATTACK" || intent.type === "ATTACK_POISON") &&
      !isBackfire &&
      !intent.undodgeable;

    const agi = Math.max(0, this.player.agi || 0);
    const pipDodge = agi <= 5 ? agi * 0.04 : 0.2 + (agi - 5) * 0.02;
    let perkDodge = 0;
    if (this.hasPerk("rare_anti_glare_screen")) {
      perkDodge += 0.08;
    }
    const setBonusesForDodge = this.getActiveSetBonuses();
    setBonusesForDodge.forEach((b) => {
      if (
        (b.bonus.type === "CRAM_SYNERGY" ||
          b.bonus.type === "CRAMMER_SYNERGY") &&
        this.player.hp / this.player.maxHp <= 0.5
      ) {
        perkDodge += b.bonus.dodgeBoost || 0.15;
      }
    });
    let buffDodge = 0;
    const dodgeRate = Math.min(0.55, pipDodge + perkDodge + buffDodge);
    const isDodged = isFallThroughDodgeable && Math.random() < dodgeRate;

    const hits = Math.max(1, intent.hits || 1);
    const hitPattern = intent.hitPattern || null;
    const hitIntervalMs =
      typeof intent.hitIntervalMs === "number" ? intent.hitIntervalMs : 120;
    const finisherDelayMs =
      typeof intent.finisherDelayMs === "number" ? intent.finisherDelayMs : 240;
    const damageDistribution =
      Array.isArray(intent.damageDistribution) &&
      intent.damageDistribution.length === hits
        ? intent.damageDistribution
        : Array(hits).fill(1 / hits);

    this.onEnemySpellCast({
      enemyName: this.enemy.name,
      assetKey: this.enemy.assetKey,
      equation: spell.equation || spell.text,
      quote: spell.quote || "",
      outcomeType:
        spell.outcomeType ||
        (spell.isBlunder
          ? isBackfire
            ? "self_damage"
            : "dud"
          : isEnemyCrit
            ? "crit"
            : "solve"),
      isBlunder: spell.isBlunder,
      blunderType: spell.isBlunder ? (isBackfire ? "BACKFIRE" : "DUD") : null,
      isBackfire: isBackfire,
      isCrit: isEnemyCrit,
      isDodged: isDodged,
      label: intent.label,
      intentType: intent.type,
      damageType: intent.damageType || DAMAGE_TYPES.PHYSICAL,
      attackStyle:
        intent.attackStyle ||
        (this.enemy && this.enemy.combatClass) ||
        "RANGED",
      selfDamage: backfireSelfDamage,
      hits: hits,
      hitPattern: hitPattern,
      hitIntervalMs: hitIntervalMs,
      finisherDelayMs: finisherDelayMs,
      damageDistribution: damageDistribution,
      isUltimate: Boolean(intent.isUltimate),
      undodgeable: Boolean(intent.undodgeable),
    });

    if (isBackfire) {
      if (intent.type === "DEBUFF_POISON" || intent.type === "ATTACK_POISON") {
        const halfDur = Math.max(1, Math.floor((intent.duration || 2) * 0.5));
        const halfVal = Math.max(
          1,
          Math.round((intent.debuffVal || intent.value || 8) * 0.5),
        );
        this.applyStatus(this.enemy, {
          type: "POISON",
          value: halfVal,
          duration: halfDur,
        });
        this.log(
          `${this.enemy.name}'s poison spell backfired! Afflicted self with Poison for ${halfDur} turns.`,
        );
      } else if (intent.type === "DEBUFF_SLOW" || intent.debuff === "SLOW") {
        const halfDelay = Math.max(
          1,
          Math.round((intent.debuffVal || intent.value || 20) * 0.5),
        );
        this.applyActionDelay(this.enemy, halfDelay);
        this.log(
          `${this.enemy.name}'s time dilation spell backfired! Delayed self by +${halfDelay} AV.`,
        );
      } else if (intent.type === "DEBUFF_WEAK" || intent.debuff === "WEAK") {
        const halfDur = Math.max(1, Math.floor((intent.duration || 2) * 0.5));
        const halfWeak = (intent.debuffVal || intent.value || 0.2) * 0.5;
        this.applyStatus(this.enemy, {
          type: "WEAK",
          value: halfWeak,
          duration: halfDur,
        });
        this.log(
          `${this.enemy.name}'s enfeebling spell backfired! Afflicted self with Weak for ${halfDur} turns.`,
        );
      }
      return;
    }

    if (intent.shield && intent.type !== "SHIELD") {
      this.enemy.shield = (this.enemy.shield || 0) + intent.shield;
      this.log(
        `${this.enemy.name} fortified defenses, gaining ${intent.shield} Shield!`,
      );
    }
    if (intent.isBuff && intent.type !== "BUFF_ATK") {
      this.enemy.atkBuffNext = intent.atkBuff || 0.25;
      this.log(
        `${this.enemy.name} surged with power (+${Math.round((intent.atkBuff || 0.25) * 100)}% for next turn)!`,
      );
    }

    if (intent.type === "SHIELD") {
      const shieldVal = spell.isBlunder
        ? Math.max(1, Math.round(intent.value * 0.4))
        : intent.value;
      this.enemy.shield += shieldVal;
      if (spell.isBlunder) {
        this.log(
          `${this.enemy.name} fumbled the defense equation! Only gained ${shieldVal} Shield.`,
        );
      } else {
        this.log(
          `${this.enemy.name} used ${intent.label} and gained ${shieldVal} Shield.`,
        );
      }
      return;
    }

    if (intent.type === "DEBUFF_SLOW") {
      if (spell.isBlunder) {
        this.log(
          `${this.enemy.name} fumbled the calculation! Delay failed to take hold.`,
        );
        return;
      }
      const delayVal = intent.value;
      this.applyActionDelay(this.player, delayVal);
      this.log(
        `${this.enemy.name} used ${intent.label}: Delayed player action by ${delayVal} AV.`,
      );
      return;
    }

    if (intent.type === "DEBUFF_POISON") {
      if (spell.isBlunder) {
        this.log(
          `${this.enemy.name} fumbled the formula! Poison failed to materialize.`,
        );
        return;
      }
      const dur = intent.duration || 3;
      this.applyStatus(this.player, {
        type: "POISON",
        value: intent.value,
        duration: dur,
      });
      this.log(
        `${this.enemy.name} used ${intent.label}: Inflicted Poison on player.`,
      );
      return;
    }

    if (intent.type === "SIPHON_HP") {
      let dmg = intent.value || this.enemy.atk;
      if (this.hasPerk("thesis_peer_review")) {
        dmg = Math.round(dmg * 0.8);
      }
      if (spell.isBlunder) dmg = Math.max(1, Math.round(dmg * 0.4));
      if (this.enemy.atkBuffNext) {
        dmg = Math.round(dmg * (1 + this.enemy.atkBuffNext));
        this.enemy.atkBuffNext = 0;
      }
      this.applyDamageTo(
        this.player,
        dmg,
        intent.damageType || DAMAGE_TYPES.PHYSICAL,
      );
      const siphoned = Math.max(1, Math.round(dmg * 0.5));
      const enemyMaxHp = this.enemy.maxHp || this.enemy.hp || 100;
      this.enemy.hp = Math.min(enemyMaxHp, this.enemy.hp + siphoned);
      this.log(
        `${this.enemy.name} used ${intent.label}: Dealt ${dmg} damage and siphoned ${siphoned} health!`,
      );
      this.onDamageText(
        dmg,
        false,
        "player",
        intent.damageType || DAMAGE_TYPES.PHYSICAL,
      );
      this.onDamageText(`+${siphoned} HP`, false, "enemy");
      return;
    }

    if (intent.type === "BUFF_ATK") {
      this.enemy.atkBuffNext = intent.value || 0.25;
      this.log(
        `${this.enemy.name} used ${intent.label}: Power surged by +${Math.round((intent.value || 0.25) * 100)}% for next turn!`,
      );
      this.onDamageText("+ATK CHARGE", false, "enemy");
      return;
    }

    if (intent.type === "DEBUFF_WEAK") {
      if (spell.isBlunder) {
        this.log(
          `${this.enemy.name} fumbled the incantation! Weak failed to inflict.`,
        );
        return;
      }
      const dur = intent.duration || 2;
      this.applyStatus(this.player, {
        type: "WEAK",
        value: intent.value || 0.2,
        duration: dur,
      });
      this.log(
        `${this.enemy.name} used ${intent.label}: Inflicted Weak (-20% damage) on player!`,
      );
      return;
    }

    let baseValue = intent.value || this.enemy.atk;
    if (this.hasPerk("thesis_peer_review")) {
      baseValue = Math.round(baseValue * 0.8);
    }
    let rawDamage = Math.max(1, Math.round(baseValue * spell.damageMod));
    if (this.enemy.atkBuffNext) {
      rawDamage = Math.round(rawDamage * (1 + this.enemy.atkBuffNext));
      this.enemy.atkBuffNext = 0;
    }
    if (isEnemyCrit) {
      rawDamage = Math.round(rawDamage * 1.4);
    }
    if ((this.enemy.statuses || []).some((s) => s.type === "WEAK")) {
      rawDamage = Math.max(1, Math.round(rawDamage * 0.75));
      this.log(`${this.enemy.name}'s attack power is weakened by -25%!`);
    }
    if (
      (this.enemy.statuses || []).some((s) => s.type === "BURN") &&
      this.hasPerk("thermo_convection")
    ) {
      rawDamage = Math.max(1, Math.round(rawDamage * 0.8));
      this.log(
        `${this.enemy.name}'s attack power is dampened by -20% from Adiabatic Expansion!`,
      );
    }

    if (hits === 1) {
      if (isDodged) {
        this.player.agi = Math.max(0, (this.player.agi || 0) - 1);
        if (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) {
          window.Mathinik.Core.EventBus.emit("DODGE_EVADE", { target: "player", enemyName: this.enemy.name });
        }
        if (this.sfx) this.sfx.playDodge();
        this.log(
          `Dodged: ${this.enemy.name}'s ${intent.label} missed cleanly!`,
        );
        this.onDamageText("DODGE!", true, "player");

        if (this.hasPerk("crammer_eraser")) {
          this.healPlayer(14);
          this.log("Correction Tape: Restored 14 HP on dodge.");
        }
        if (this.hasPerk("rare_rubber_eraser")) {
          this.healPlayer(12);
          this.applyActionAdvance(this.player, 15);
          this.log(
            "Kneaded Eraser: Restored 12 HP & advanced next action by 15% on dodge.",
          );
        }
        return;
      }

      if (spell.isBlunder) {
        this.log(
          `${this.enemy.name} miscalculated ("${spell.text}")! Weak dud spell dealt only ${rawDamage} damage.`,
        );
      } else if (isEnemyCrit) {
        this.log(
          `CRITICAL HIT! ${this.enemy.name} perfectly solved ("${spell.text}") dealing ${rawDamage} heavy damage!`,
        );
      } else {
        this.log(
          `${this.enemy.name} solved ("${spell.text}") dealing ${rawDamage} damage!`,
        );
      }

      let enemyImpactDelay = 740;
      const isMeleeIntent =
        intent.attackStyle === "MELEE" ||
        (intent.label &&
          (intent.label.toLowerCase().includes("tackle") ||
            intent.label.toLowerCase().includes("slam") ||
            intent.label.toLowerCase().includes("smash") ||
            intent.label.toLowerCase().includes("cleave") ||
            intent.label.toLowerCase().includes("strike") ||
            intent.label.toLowerCase().includes("bodycheck")));
      if (isMeleeIntent) {
        enemyImpactDelay = spell.isBlunder ? 850 : 740;
      } else {
        enemyImpactDelay = spell.isBlunder ? 850 : 740;
      }
      const pacingVal = this.animationPacing || "standard";
      if (pacingVal === "reduced" || pacingVal === "standard") {
        enemyImpactDelay = isMeleeIntent ? 220 : 200;
      } else if (pacingVal === "off" || pacingVal === "snappy" || this.isSync) {
        enemyImpactDelay = 0;
      }

      if (this.sfx) {
        this.sfx.playEnemyAttack();
        if (enemyImpactDelay === 0) {
          this.sfx.playPlayerHurt();
        } else {
          setTimeout(() => {
            if (this.sfx) this.sfx.playPlayerHurt();
          }, enemyImpactDelay);
        }
      }
      this.onDamageText(
        rawDamage,
        isEnemyCrit,
        "player",
        intent.damageType || DAMAGE_TYPES.PHYSICAL,
        enemyImpactDelay,
      );

      const resolveEnemyDamage = () => {
        this.applyDamageTo(
          this.player,
          rawDamage,
          intent.damageType || DAMAGE_TYPES.PHYSICAL,
          this.enemy,
        );

        if (spell.isBlunder) {
          if (
            intent.debuff ||
            intent.type === "ATTACK_POISON" ||
            intent.type === "ATTACK_DEBUFF"
          ) {
            this.log(`${this.enemy.name} fumbled the status affliction!`);
          }
        } else {
          if (intent.debuff === "SLOW") {
            this.applyActionDelay(this.player, intent.debuffVal || 20);
            this.log(
              `Strict grading delayed player action by ${intent.debuffVal || 20} AV.`,
            );
          } else if (intent.debuff === "WEAK") {
            this.applyStatus(this.player, {
              type: "WEAK",
              value: intent.debuffVal || 0.2,
              duration: intent.duration || 2,
            });
            this.log(`${this.enemy.name} inflicted Weak on player!`);
          }
          if (intent.type === "ATTACK_POISON") {
            this.applyStatus(this.player, {
              type: "POISON",
              value: intent.debuffVal || 8,
              duration: intent.duration || 2,
            });
          }
        }
        this.triggerImpactSync({
          target: "player",
          damage: rawDamage,
          damageType: intent.damageType || DAMAGE_TYPES.PHYSICAL,
          isEnemyCrit: isEnemyCrit,
          currentHp: this.player.hp,
          maxHp: this.player.maxHp,
          shield: this.player.shield || 0,
          hitIndex: 0,
          totalHits: 1,
        });
      };

      if (enemyImpactDelay === 0) {
        resolveEnemyDamage();
      } else {
        setTimeout(resolveEnemyDamage, enemyImpactDelay);
      }
    } else {
      const hitDamages = [];
      let allocated = 0;
      for (let h = 0; h < hits; h++) {
        if (h === hits - 1) {
          hitDamages.push(Math.max(1, rawDamage - allocated));
        } else {
          const part = Math.max(
            1,
            Math.round(rawDamage * damageDistribution[h]),
          );
          allocated += part;
          hitDamages.push(part);
        }
      }

      if (spell.isBlunder) {
        this.log(
          `${this.enemy.name} miscalculated ("${spell.text}")! Weak dud flurry dealt ${rawDamage} damage.`,
        );
      } else if (isEnemyCrit) {
        this.log(
          `CRITICAL HIT! ${this.enemy.name} perfectly solved ("${spell.text}") dealing ${rawDamage} damage across ${hits} strikes!`,
        );
      } else {
        this.log(
          `${this.enemy.name} solved ("${spell.text}") dealing ${rawDamage} damage across ${hits} strikes!`,
        );
      }

      let enemyImpactDelay = 740;
      const isMeleeIntent =
        intent.attackStyle === "MELEE" ||
        (intent.label &&
          (intent.label.toLowerCase().includes("tackle") ||
            intent.label.toLowerCase().includes("slam") ||
            intent.label.toLowerCase().includes("smash") ||
            intent.label.toLowerCase().includes("cleave") ||
            intent.label.toLowerCase().includes("strike") ||
            intent.label.toLowerCase().includes("bodycheck")));
      if (isMeleeIntent) {
        enemyImpactDelay = spell.isBlunder ? 850 : 740;
      } else {
        enemyImpactDelay = spell.isBlunder ? 850 : 740;
      }
      const pacingVal = this.animationPacing || "standard";
      if (pacingVal === "reduced" || pacingVal === "standard") {
        enemyImpactDelay = isMeleeIntent ? 220 : 200;
      } else if (pacingVal === "off" || pacingVal === "snappy" || this.isSync) {
        enemyImpactDelay = 0;
      }

      if (this.sfx) {
        this.sfx.playEnemyAttack();
      }

      const executeHit = (hIndex) => {
        const hDmg = hitDamages[hIndex];
        const isHitDodged =
          this.player.hp > 0 &&
          isFallThroughDodgeable &&
          !intent.undodgeable &&
          Math.random() < dodgeRate;

        if (isHitDodged) {
          this.player.agi = Math.max(0, (this.player.agi || 0) - 1);
          if (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) {
            window.Mathinik.Core.EventBus.emit("DODGE_EVADE", { target: "player", enemyName: this.enemy.name, hitIndex: hIndex });
          }
          if (this.sfx) this.sfx.playDodge();
          this.log(`Dodged: strike ${hIndex + 1}/${hits} missed!`);
          this.onDamageText("DODGE!", true, "player");
          this.triggerImpactSync({
            target: "player",
            damage: 0,
            damageType: intent.damageType || DAMAGE_TYPES.PHYSICAL,
            isDodged: true,
            currentHp: this.player.hp,
            maxHp: this.player.maxHp,
            shield: this.player.shield || 0,
            hitIndex: hIndex,
            totalHits: hits,
          });
        } else {
          this.applyDamageTo(
            this.player,
            hDmg,
            intent.damageType || DAMAGE_TYPES.PHYSICAL,
            this.enemy,
          );
          if (this.sfx) this.sfx.playPlayerHurt();
          this.onDamageText(
            hDmg,
            isEnemyCrit,
            "player",
            intent.damageType || DAMAGE_TYPES.PHYSICAL,
            0,
          );
          this.triggerImpactSync({
            target: "player",
            damage: hDmg,
            damageType: intent.damageType || DAMAGE_TYPES.PHYSICAL,
            isEnemyCrit: isEnemyCrit,
            currentHp: this.player.hp,
            maxHp: this.player.maxHp,
            shield: this.player.shield || 0,
            hitIndex: hIndex,
            totalHits: hits,
          });
        }

        if (hIndex === hits - 1) {
          if (spell.isBlunder) {
            if (
              intent.debuff ||
              intent.type === "ATTACK_POISON" ||
              intent.type === "ATTACK_DEBUFF"
            ) {
              this.log(`${this.enemy.name} fumbled the status affliction!`);
            }
          } else {
            if (intent.debuff === "SLOW") {
              this.applyActionDelay(this.player, intent.debuffVal || 20);
              this.log(
                `Strict grading delayed player action by ${intent.debuffVal || 20} AV.`,
              );
            } else if (intent.debuff === "WEAK") {
              this.applyStatus(this.player, {
                type: "WEAK",
                value: intent.debuffVal || 0.2,
                duration: intent.duration || 2,
              });
              this.log(`${this.enemy.name} inflicted Weak on player!`);
            }
            if (intent.type === "ATTACK_POISON") {
              this.applyStatus(this.player, {
                type: "POISON",
                value: intent.debuffVal || 8,
                duration: intent.duration || 2,
              });
            }
          }
        }
      };

      if (this.isSync || pacingVal === "off" || pacingVal === "snappy") {
        for (let h = 0; h < hits; h++) {
          executeHit(h);
        }
      } else {
        for (let h = 0; h < hits; h++) {
          const hDelay =
            h === 0
              ? enemyImpactDelay
              : h < hits - 1
                ? enemyImpactDelay + h * hitIntervalMs
                : enemyImpactDelay +
                  (hits - 2) * hitIntervalMs +
                  finisherDelayMs;
          if (hDelay === 0) {
            executeHit(h);
          } else {
            setTimeout(() => {
              executeHit(h);
            }, hDelay);
          }
        }
      }
    }
  }

  simulatePlayerAttack(
    target,
    totalDamage,
    damageType = DAMAGE_TYPES.PHYSICAL,
    hits = 1,
    hitDamages = null,
  ) {
    if (!target) {
      return {
        predictedRemainingHp: 0,
        simulatedHp: 0,
        overkill: 0,
        totalDamageDealt: 0,
      };
    }
    const resolvedAttacker = this.player || {};
    let simHp = target.hp;
    let simShield = target.shield || 0;
    const effectiveHits = hits || 1;
    const damages =
      Array.isArray(hitDamages) && hitDamages.length === effectiveHits
        ? hitDamages
        : [totalDamage];

    let totalDealtToHp = 0;

    for (let i = 0; i < damages.length; i++) {
      let amount = damages[i];
      let curType = damageType;

      let mitigatedDamage = amount;
      if (curType !== DAMAGE_TYPES.TRUE) {
        const K = 100;
        const pierceBonus = this.getStatusValue(resolvedAttacker, "PIERCE");
        const effectivePen = Math.max(
          0,
          (resolvedAttacker.pen || 0) + pierceBonus,
        );

        let rawStat = 0;
        const armorBreak = this.getStatusValue(target, "ARMOR_BREAK");
        if (curType === DAMAGE_TYPES.PHYSICAL) {
          rawStat = Math.max(
            0,
            (target.def || 0) +
              this.getStatusValue(target, "FORTIFY") -
              armorBreak,
          );
        } else if (curType === DAMAGE_TYPES.MAGIC) {
          rawStat = Math.max(
            0,
            (target.res || 0) +
              this.getStatusValue(target, "WARD") -
              armorBreak,
          );
          if (target === this.enemy && this.hasMutator("recursion_depth")) {
            rawStat = Math.floor(rawStat * 0.75);
          }
        }
        if (target.isStaggered || this.getStatus(target, "STAGGER")) {
          rawStat = 0;
        }
        if (
          resolvedAttacker === this.player &&
          this.player.combo >= 10 &&
          this.hasPerk("thesis_asymptotic_mastery")
        ) {
          rawStat = 0;
        }
        const disgraced =
          target.statuses && target.statuses.find((s) => s.type === "DISGRACED");
        if (disgraced) {
          rawStat = Math.floor(rawStat * (1 - (disgraced.value || 0.25)));
        }
        const effectiveStat = Math.max(0, rawStat || 0);
        const stat_after_pen = effectiveStat * (K / (K + effectivePen));
        const denom = stat_after_pen + K;
        let mitigationMult = denom > 0 ? 1 - stat_after_pen / denom : 1.0;
        mitigationMult = Math.min(1.0, Math.max(0.05, mitigationMult));
        mitigatedDamage = Math.max(
          1,
          Math.round(mitigatedDamage * mitigationMult),
        );
      }

      const vulnStatus =
        target.statuses && target.statuses.find((s) => s.type === "VULNERABLE");
      if (vulnStatus) {
        const vulnMult = 1 + (vulnStatus.value || 0.3);
        mitigatedDamage = Math.round(mitigatedDamage * vulnMult);
      }

      let unblocked = mitigatedDamage;
      if (curType !== DAMAGE_TYPES.TRUE && simShield > 0) {
        if (simShield >= unblocked) {
          simShield -= unblocked;
          unblocked = 0;
        } else {
          unblocked -= simShield;
          simShield = 0;
        }
      }

      totalDealtToHp += unblocked;
      simHp -= unblocked;
    }

    const predictedRemainingHp = Math.max(0, simHp);
    const overkill = simHp <= 0 ? Math.abs(simHp) : 0;

    return {
      predictedRemainingHp: predictedRemainingHp,
      simulatedHp: simHp,
      overkill: overkill,
      totalDamageDealt: totalDealtToHp,
    };
  }

  applyDamageTo(
    target,
    amount,
    damageType = DAMAGE_TYPES.PHYSICAL,
    attacker = null,
    options = {},
  ) {
    if (!target) return 0;
    const resolvedAttacker =
      attacker || (target === this.player ? this.enemy : this.player) || {};

    if (this.effectRegistry && !(options && options.isReflect)) {
      const beforeDmgCtx = {
        target,
        amount,
        damageType,
        attacker: resolvedAttacker,
        isReflect: Boolean(options && options.isReflect),
      };
      this.effectRegistry.triggerHook("ON_BEFORE_DAMAGE", beforeDmgCtx);
      amount = beforeDmgCtx.amount;
      damageType = beforeDmgCtx.damageType;
    }

    if (
      target === this.player &&
      this.enemy &&
      (this.enemy.isBoss || this.enemy.isMiniBoss) &&
      this.enemy.isDesperate &&
      (resolvedAttacker === this.enemy || attacker === this.enemy)
    ) {
      amount = Math.round(amount * 1.2);
    }

    let mitigatedDamage = amount;
    let effectivePen = 0;
    let effectiveStat = 0;

    if (damageType !== DAMAGE_TYPES.TRUE) {
      if (
        target === this.player &&
        this.hasRelic("relic_lovelace_analytical_loom")
      ) {
        this.player.shield = (this.player.shield || 0) + 4;
        this.log("Lovelace's Analytical Loom: Wove +4 Shield upon impact.");
      }

      const K = 100;
      const pierceBonus = this.getStatusValue(resolvedAttacker, "PIERCE");
      effectivePen = Math.max(0, (resolvedAttacker.pen || 0) + pierceBonus);

      let rawStat = 0;
      const armorBreak = this.getStatusValue(target, "ARMOR_BREAK");
      if (damageType === DAMAGE_TYPES.PHYSICAL) {
        rawStat = Math.max(
          0,
          (target.def || 0) +
            this.getStatusValue(target, "FORTIFY") -
            armorBreak,
        );
      } else if (damageType === DAMAGE_TYPES.MAGIC) {
        rawStat = Math.max(
          0,
          (target.res || 0) + this.getStatusValue(target, "WARD") - armorBreak,
        );
        if (target === this.enemy && this.hasMutator("recursion_depth")) {
          rawStat = Math.floor(rawStat * 0.75);
        }
      }
      if (armorBreak > 0) {
        const statLabel = damageType === DAMAGE_TYPES.PHYSICAL ? "DEF" : "RES";
        this.log(`[Armor Break: -${armorBreak} ${statLabel}]`);
      }
      if (target.isStaggered || this.getStatus(target, "STAGGER")) {
        rawStat = 0;
      }
      if (
        resolvedAttacker === this.player &&
        this.player.combo >= 10 &&
        this.hasPerk("thesis_asymptotic_mastery")
      ) {
        rawStat = 0;
      }
      const disgraced =
        target.statuses && target.statuses.find((s) => s.type === "DISGRACED");
      if (disgraced) {
        const disgracedPct = Math.round((disgraced.value || 0.25) * 100);
        rawStat = Math.floor(rawStat * (1 - (disgraced.value || 0.25)));
        this.log(`[Disgraced: -${disgracedPct}% Mitigation]`);
      }
      effectiveStat = Math.max(0, rawStat || 0);
      if (target === this.player && this.hasMutator("null_pointer")) {
        effectivePen = Math.max(effectivePen, Math.round(effectiveStat * 0.2));
      }
      const stat_after_pen = effectiveStat * (K / (K + effectivePen));
      const denom = stat_after_pen + K;
      let mitigationMult = denom > 0 ? 1 - stat_after_pen / denom : 1.0;
      mitigationMult = Math.min(1.0, Math.max(0.05, mitigationMult));
      if (target === this.player) {
        mitigationMult = Math.max(0.25, mitigationMult);
      }

      mitigatedDamage = Math.max(
        1,
        Math.round(mitigatedDamage * mitigationMult),
      );
    }

    const vulnStatus =
      target.statuses && target.statuses.find((s) => s.type === "VULNERABLE");
    if (vulnStatus) {
      const preVuln = mitigatedDamage;
      const vulnMult = 1 + (vulnStatus.value || 0.3);
      mitigatedDamage = Math.round(mitigatedDamage * vulnMult);
      const addedDmg = mitigatedDamage - preVuln;
      const vulnPct = Math.round((vulnStatus.value || 0.3) * 100);
      this.log(`[Vulnerable: +${vulnPct}% DMG (+${addedDmg})]`);
    }

    const prevShield = target.shield || 0;
    let unblocked = mitigatedDamage;
    if (damageType !== DAMAGE_TYPES.TRUE && target.shield > 0) {
      if (target.shield >= unblocked) {
        target.shield -= unblocked;
        unblocked = 0;
      } else {
        unblocked -= target.shield;
        target.shield = 0;
      }
    }

    if (
      damageType !== DAMAGE_TYPES.TRUE &&
      prevShield > 0 &&
      target.shield === 0
    ) {
      if (this.sfx && typeof this.sfx.playShieldBreak === "function") {
        this.sfx.playShieldBreak();
      }
      if (this.onShieldBreak) {
        this.onShieldBreak(target === this.player ? "player" : "enemy");
      }
      if (
        target === this.player &&
        this.getActiveSetBonuses().some(
          (b) => b.bonus.type === "MATERIALS_SYNERGY",
        )
      ) {
        this.applyStatus(this.player, {
          type: "FORTIFY",
          value: 20,
          duration: 3,
        });
        this.log(
          "Crystalline Work Hardening: Shield shatter forged +20 emergency DEF!",
        );
      }
      if (target === this.enemy) {
        if (resolvedAttacker === this.player) {
          this.healPlayer(5);
          this.log("Shatter Leech: Enemy shield shattered! Restored +5 HP.");
        }
        const setBonuses = this.getActiveSetBonuses();
        if (
          this.hasPerk("anesthesia_general") ||
          setBonuses.some((b) => b.bonus.type === "ANESTHESIOLOGIST_3PC")
        ) {
          this.applyStatus(this.enemy, { type: "SLEEP", duration: 2 });
          this.log(
            `Clinical Anesthesia: Shield shattered! ${this.enemy.name} fell into a deep coma (SLEEP for 2 turns)!`,
          );
        }
      }
    }

    const unblockedHpDamage = Math.max(0, unblocked);

    if (this.runDiagnostics) {
      if (resolvedAttacker === this.player && target === this.enemy) {
        this.runDiagnostics.totalDmgDealt += mitigatedDamage;
        if (damageType === DAMAGE_TYPES.TRUE) {
          this.runDiagnostics.trueDmgDealt += mitigatedDamage;
        } else if (effectivePen > 0) {
          const denomNoPen = effectiveStat + 100;
          const multNoPen =
            denomNoPen > 0 ? 1 - effectiveStat / denomNoPen : 1.0;
          const dmgWithoutPen = Math.max(1, Math.round(amount * multNoPen));
          const penGain = Math.max(0, mitigatedDamage - dmgWithoutPen);
          this.runDiagnostics.penDmgDealt += penGain;
        }
      } else if (target === this.player) {
        this.runDiagnostics.damageTaken += mitigatedDamage;
        const rawMitigated = Math.max(0, amount - mitigatedDamage);
        const shieldMitigated = Math.max(0, prevShield - (target.shield || 0));
        this.runDiagnostics.mitigatedDmg += rawMitigated + shieldMitigated;
      }
    }

    const rawLifesteal = Number(resolvedAttacker.lifesteal) || 0;
    let lifestealRate = rawLifesteal > 1 ? rawLifesteal / 100 : rawLifesteal;
    if (
      resolvedAttacker === this.enemy &&
      this.enemy &&
      (this.enemy.isBoss || this.enemy.isMiniBoss) &&
      this.enemy.isDesperate
    ) {
      lifestealRate += 0.15;
    }
    if (
      resolvedAttacker === this.enemy &&
      this.getStatus(this.enemy, "GRIEVOUS_WOUNDS")
    ) {
      lifestealRate = 0;
      const baseDots = ["BURN", "BLEED", "POISON", "SEPSIS"];
      const randomDot = baseDots[Math.floor(Math.random() * baseDots.length)];
      this.applyStatus(this.enemy, { type: randomDot, stacks: 1, duration: 1 });
      this.log(
        `${this.enemy.name}'s siphon was inverted by Grievous Wounds! Incurred 1 stack of ${randomDot}.`,
      );
    }

    if (lifestealRate > 0 && unblockedHpDamage > 0) {
      const lifestealHeal = Math.max(
        1,
        Math.round(unblockedHpDamage * lifestealRate),
      );
      if (resolvedAttacker === this.player) {
        const missingHp = this.player.maxHp - this.player.hp;
        this.healPlayer(lifestealHeal);
        this.log(
          `Drain: Restored ${lifestealHeal} HP (${Math.round(lifestealRate * 100)}% lifesteal against unblocked HP).`,
        );
        const setBonuses = this.getActiveSetBonuses();
        if (
          lifestealHeal > missingHp &&
          setBonuses.some((b) => b.bonus.type === "HEMATOLOGIST_SYNERGY")
        ) {
          const excessHeal = lifestealHeal - missingHp;
          const addedShield = Math.min(30 - this.player.shield, excessHeal);
          if (addedShield > 0) {
            this.player.shield += addedShield;
            this.log(
              `Complete Hemodialysis: Converted ${addedShield} overheal into Shield.`,
            );
          }
        }
      } else if (resolvedAttacker === this.enemy) {
        const enemyMaxHp = this.enemy.maxHp || 100;
        this.enemy.hp = Math.min(enemyMaxHp, this.enemy.hp + lifestealHeal);
        this.log(
          `${this.enemy.name} siphoned ${lifestealHeal} HP from unblocked damage.`,
        );
      }
    }

    if (unblocked > 0) {
      const minHp = this.isTutorial && target === this.player ? 1 : 0;
      target.hp = Math.max(minHp, target.hp - unblocked);
    }

    if (
      target === this.enemy &&
      (this.enemy.isBoss || this.enemy.isMiniBoss) &&
      this.enemy.maxHp > 0 &&
      this.enemy.hp / this.enemy.maxHp <= 0.3
    ) {
      this.enemy.isDesperate = true;
    }

    if (target === this.player) {
      if (this.hasPerk("epic_endothermic_barrier")) {
        this.player.storedDamage =
          (this.player.storedDamage || 0) + Math.round(amount * 0.25);
      }

      if (
        this.player.hp <= 0 &&
        this.hasPerk("epic_adrenaline_pen") &&
        !this.player.adrenalinePenUsed
      ) {
        this.player.adrenalinePenUsed = true;
        const reviveHp = this.hasPerk("legendary_epinephrine_surge")
          ? Math.max(1, Math.round(this.player.maxHp * 0.4))
          : 1;
        this.player.hp = reviveHp;
        this.player.shield += 40;
        this.applyActionAdvance(this.player, 100);
        this.log(
          this.hasPerk("legendary_epinephrine_surge")
            ? `Epinephrine Surge: Lethal blow prevented! Survived at ${reviveHp} HP with 40 Shield and immediate turn!`
            : "Epinephrine Auto-Injector: Lethal blow prevented! Survived at 1 HP with 40 Shield and immediate turn!",
        );
        this.onDamageText("REVIVED!", true, "player");
      }

      if (this.player.hp > 0 && this.player.hp / this.player.maxHp <= 0.35) {
        if (this.hasPerk("rare_pep_talk") && !this.player.pepTalkUsed) {
          this.player.pepTalkUsed = true;
          this.player.shield += 25;
          this.log("T.A. Office Hours: Emergency Shield +25 activated!");
        }
        if (
          this.hasPerk("astronomer_event_horizon") &&
          !this.player.eventHorizonUsed
        ) {
          this.player.eventHorizonUsed = true;
          this.applyActionDelay(this.enemy, 40);
          this.log(
            "Event Horizon: Singularity delayed enemy action by +40 AV!",
          );
        }
      }
    }
    if (this.effectRegistry) {
      this.effectRegistry.triggerHook("ON_DAMAGE_DEALT", {
        target,
        amount,
        mitigatedDamage,
        damageType,
        attacker: resolvedAttacker,
        unblocked,
        unblockedHpDamage,
      });
    }
    this.checkAdaptiveBgmTempo();
    return mitigatedDamage;
  }

  healPlayer(amount) {
    if (!amount || amount <= 0) return;
    if (this.hasPerk("med_saline_drip")) {
      amount = Math.round(amount * 1.18);
    }
    if (this.getStatus(this.player, "GRIEVOUS_WOUNDS")) {
      amount = Math.round(amount * 0.5);
    }
    if (this.hasMutator("mandatory_attendance")) {
      amount = Math.round(amount * 0.65);
    }
    if (amount <= 0) return;
    const prev = this.player.hp;
    this.player.hp = Math.min(this.player.maxHp, this.player.hp + amount);
    const diff = this.player.hp - prev;
    if (diff > 0) {
      this.onDamageText(`+${diff}`, false, "player", "HEAL");
      this.triggerImpactSync({
        target: "player",
        isHeal: true,
        amount: diff,
        currentHp: this.player.hp,
        maxHp: this.player.maxHp,
        shield: this.player.shield || 0,
      });
    }
    this.checkAdaptiveBgmTempo();
  }

  calculateRoundClearHeal() {
    if (this.hasMutator("all_nighter")) return 0;
    if (this.round === STANDARD_RUN_LENGTH) {
      return this.player.maxHp;
    }
    const missingHp = Math.max(0, this.player.maxHp - this.player.hp);
    if (missingHp <= 0) return 0;
    if (
      this.round === 10 ||
      this.round === 20 ||
      (this.enemy && (this.enemy.isPinnacleBoss || this.enemy.isTitanBoss))
    ) {
      return Math.round(missingHp * 0.85);
    }
    if (this.enemy && (this.enemy.isBoss || this.enemy.isMiniBoss)) {
      return Math.round(missingHp * 0.6);
    }
    return Math.round(missingHp * 0.25);
  }

  applyActionAdvance(target, percent) {
    const unit =
      target === "player"
        ? this.player
        : target === "enemy"
          ? this.enemy
          : target;
    const baseInterval = this.calculateBaseAv(unit.spd);
    const reduction = baseInterval * (percent / 100);
    unit.currentAv = Math.max(0, unit.currentAv - reduction);
    if (this.onActionAdvance) {
      const targetName =
        unit === this.enemy || target === "enemy" ? "enemy" : "player";
      this.onActionAdvance({ target: targetName, percent });
    }
  }

  applyActionDelay(target, avAmount) {
    let delay = avAmount;
    if (target === this.player && this.hasPerk("neuro_myelin_sheath")) {
      delay = Math.round(delay * 0.8);
    }
    target.currentAv += delay;
  }

  getStatus(target, type) {
    if (!target || !target.statuses) return null;
    return target.statuses.find((s) => s.type === type) || null;
  }

  getStatusValue(target, type) {
    const st = this.getStatus(target, type);
    return st ? Number(st.value) || 0 : 0;
  }

  triggerUltraFastBuffProc() {
    if (this.player.buffProcCooldown > 0) return;
    const buffPerks = [
      "buff_shield",
      "buff_haste",
      "buff_empower",
      "buff_fortify",
      "buff_ward",
      "buff_pierce",
    ];
    const unlocked = buffPerks.filter((p) => this.hasPerk(p));
    if (unlocked.length === 0) return;

    const hasTranscendence = this.hasPerk("buff_transcendence");
    const count = unlocked.length + (hasTranscendence ? 1 : 0);

    let buffsToProc = [];
    if (count >= 7 || (hasTranscendence && unlocked.length === 6)) {
      buffsToProc = [...buffPerks];
    } else if (count >= 6 || unlocked.length === 6) {
      const shuffled = [...unlocked].sort(() => 0.5 - Math.random());
      buffsToProc = shuffled.slice(0, 3);
    } else if (count >= 4 || unlocked.length >= 4) {
      const shuffled = [...unlocked].sort(() => 0.5 - Math.random());
      buffsToProc = shuffled.slice(0, 2);
    } else {
      buffsToProc = [unlocked[Math.floor(Math.random() * unlocked.length)]];
    }

    const mult = hasTranscendence ? 1.25 : 1.0;
    buffsToProc.forEach((bId) => {
      if (bId === "buff_shield") {
        const shieldVal = Math.round(30 * mult);
        this.player.shield = (this.player.shield || 0) + shieldVal;
        this.applyStatus(this.player, {
          type: "SHIELD",
          value: shieldVal,
          duration: 5,
          isBuff: true,
        });
        this.log(
          `Avatar Aegis: Granted ${shieldVal} temporary Shield for 5 turns!`,
        );
      } else if (bId === "buff_haste") {
        this.applyStatus(this.player, {
          type: "HASTE",
          value: Math.round(25 * mult),
          duration: 5,
          isBuff: true,
        });
        this.log("Avatar Haste: Granted +25 SPD for 5 turns!");
      } else if (bId === "buff_empower") {
        this.applyStatus(this.player, {
          type: "EMPOWER",
          value: 0.3 * mult,
          duration: 5,
          isBuff: true,
        });
        this.log("Avatar Empower: Granted +30% Damage for 5 turns!");
      } else if (bId === "buff_fortify") {
        this.applyStatus(this.player, {
          type: "FORTIFY",
          value: Math.round(20 * mult),
          duration: 5,
          isBuff: true,
        });
        this.log("Avatar Fortify: Granted +20 DEF for 5 turns!");
      } else if (bId === "buff_ward") {
        this.applyStatus(this.player, {
          type: "WARD",
          value: Math.round(20 * mult),
          duration: 5,
          isBuff: true,
        });
        this.log("Avatar Ward: Granted +20 RES for 5 turns!");
      } else if (bId === "buff_pierce") {
        this.applyStatus(this.player, {
          type: "PIERCE",
          value: Math.round(15 * mult),
          duration: 5,
          isBuff: true,
        });
        this.log("Avatar Pierce: Granted +15 PEN for 5 turns!");
      }
    });

    this.player.buffProcCooldown = 5;
    this.updateLifestealAndSpeed();
    if (buffsToProc.length > 0) {
      if (typeof window !== "undefined" && typeof window.onCastPresentation === "function") {
        window.onCastPresentation("buff");
      }
    }
  }

  consumePrimer(target, type) {
    if (!target || !target.statuses) return;
    const st = target.statuses.find((s) => s.type === type);
    if (st) {
      st.stacks = (st.stacks || 1) - 1;
      if (st.stacks <= 0) {
        target.statuses = target.statuses.filter((s) => s !== st);
      } else {
        st.duration = st.stacks;
      }
    }
  }

  checkDoTFusions(target) {
    if (!target || !target.statuses) return;
    const hasBurn = target.statuses.some(
      (s) => s.type === "BURN" && (s.stacks || 1) > 0,
    );
    const hasBleed = target.statuses.some(
      (s) => s.type === "BLEED" && (s.stacks || 1) > 0,
    );
    const hasPoison = target.statuses.some(
      (s) => s.type === "POISON" && (s.stacks || 1) > 0,
    );
    const hasSepsis = target.statuses.some(
      (s) => s.type === "SEPSIS" && (s.stacks || 1) > 0,
    );

    const baseAtk = (this.player && this.player.atk) || 20;

    if (hasBurn && hasBleed) {
      this.consumePrimer(target, "BURN");
      this.consumePrimer(target, "BLEED");
      const burstDmg = Math.round(baseAtk * 1.5);
      this.applyDamageTo(target, burstDmg, DAMAGE_TYPES.TRUE, this.player);
      this.applyStatus(target, { type: "ARMOR_BREAK", value: 15, duration: 2 });
      this.log(
        `Combustion Synthesis: Burn + Bleed fused into CAUTERIZE! Dealt ${burstDmg} True damage & shredded DEF!`,
      );
    } else if (hasBurn && hasPoison) {
      this.consumePrimer(target, "BURN");
      this.consumePrimer(target, "POISON");
      const blastDmg = Math.round(baseAtk * 1.5);
      this.applyDamageTo(target, blastDmg, DAMAGE_TYPES.MAGIC, this.player);
      this.applyActionDelay(target, 20);
      this.log(
        `Combustion Synthesis: Burn + Poison fused into VOLATILE COMBUSTION! Dealt ${blastDmg} damage & delayed target by +20 AV!`,
      );
    } else if (hasBurn && hasSepsis) {
      this.consumePrimer(target, "BURN");
      this.consumePrimer(target, "SEPSIS");
      target.shield = 0;
      const fireDmg = Math.round(baseAtk * 1.5);
      this.applyDamageTo(target, fireDmg, DAMAGE_TYPES.TRUE, this.player);
      this.log(
        `Combustion Synthesis: Burn + Sepsis fused into ACIDIC PYRE! Vaporized active shields & dealt ${fireDmg} True fire damage!`,
      );
    } else if (hasBleed && hasPoison) {
      this.consumePrimer(target, "BLEED");
      this.consumePrimer(target, "POISON");
      const existing = target.statuses.find((s) => s.type === "HEMOTOXIN");
      if (existing) {
        existing.duration = 2;
      } else {
        target.statuses.push({
          type: "HEMOTOXIN",
          value: Math.round(baseAtk * 1.2),
          duration: 2,
          spdDrag: 0.15,
        });
      }
      this.log(
        "Combustion Synthesis: Bleed + Poison fused into HEMOTOXIN! Inflicted hybrid attrition & -15% Speed drag for 2 turns!",
      );
    } else if (hasBleed && hasSepsis) {
      this.consumePrimer(target, "BLEED");
      this.consumePrimer(target, "SEPSIS");
      const existing = target.statuses.find((s) => s.type === "GANGRENE");
      if (existing) {
        existing.duration = 2;
      } else {
        target.statuses.push({
          type: "GANGRENE",
          duration: 2,
          defShred: 10,
          resShred: 10,
        });
      }
      if (target.composure) target.composure.recoveryFrozen = true;
      this.log(
        "Combustion Synthesis: Bleed + Sepsis fused into GANGRENE! Froze composure recovery & shredded 10 DEF/RES for 2 turns!",
      );
    } else if (hasPoison && hasSepsis) {
      this.consumePrimer(target, "POISON");
      this.consumePrimer(target, "SEPSIS");
      const existing = target.statuses.find(
        (s) => s.type === "CYTOTOXIC_SHOCK",
      );
      if (existing) {
        existing.duration = 2;
      } else {
        target.statuses.push({
          type: "CYTOTOXIC_SHOCK",
          value: Math.round(baseAtk * 1.3),
          duration: 2,
        });
      }
      this.applyStatus(target, { type: "STUN", duration: 1 });
      this.log(
        "Combustion Synthesis: Poison + Sepsis fused into CYTOTOXIC SHOCK! Inflicted necrotic attrition & 1-turn Stun!",
      );
    }
  }

  checkCcFusions(target) {
    if (!target || !target.statuses) return;
    const hasStun = target.statuses.some((s) => s.type === "STUN");
    const hasSleep = target.statuses.some((s) => s.type === "SLEEP");
    if (hasStun && hasSleep) {
      target.statuses = target.statuses.filter(
        (s) => s.type !== "STUN" && s.type !== "SLEEP",
      );
      if (target.isDesperate) {
        this.applyActionDelay(target, 20);
        const shieldShred = Math.round((target.shield || 0) * 0.2);
        target.shield = Math.max(0, (target.shield || 0) - shieldShred);
        this.log(
          `HEAVY FATIGUE: ${target.name} resists CATATONIA! Pushed +20 AV down timeline and lost ${shieldShred} Shield!`,
        );
        return;
      }
      target.statuses.push({ type: "CATATONIA", duration: 1 });
      this.applyActionDelay(target, 30);
      target.shield = 0;
      target.statuses = target.statuses.filter(
        (s) =>
          !s.isBuff &&
          !["HASTE", "EMPOWER", "FORTIFY", "WARD", "PIERCE"].includes(s.type),
      );
      if (this.player) this.player.hardCcCooldown = 3;
      this.log(
        `NEURAL COMA! Stun + Sleep synthesized into CATATONIA! ${target.name} silenced, delayed by +30 AV, and all buffs/shields purged!`,
      );
    }
  }

  applyStatus(target, statusObj) {
    if (!target) return;
    if (!target.statuses) target.statuses = [];
    if (
      this.runDiagnostics &&
      target === this.enemy &&
      statusObj &&
      statusObj.type
    ) {
      const ccTypes = [
        "STUN",
        "SLEEP",
        "CATATONIA",
        "CONFUSION",
        "STAGGER",
        "PARALYSIS",
      ];
      if (ccTypes.includes(statusObj.type)) {
        const turns = Number(statusObj.duration) || 1;
        this.runDiagnostics.ccTurnsApplied += turns;
      }
    }
    const isBuff =
      Boolean(statusObj.isBuff) ||
      ["SHIELD", "HASTE", "EMPOWER", "FORTIFY", "WARD", "PIERCE"].includes(
        statusObj.type,
      );

    if (isBuff) {
      const existingBuff = target.statuses.find(
        (s) => s.type === statusObj.type,
      );
      if (existingBuff) {
        existingBuff.duration = Math.max(
          existingBuff.duration || 0,
          statusObj.duration || 0,
        );
        existingBuff.value = Math.max(
          existingBuff.value || 0,
          statusObj.value || 0,
        );
        if (target === this.player && typeof window !== "undefined" && typeof window.onCastPresentation === "function") {
          window.onCastPresentation("buff");
        }
        return;
      }
      target.statuses.push({ ...statusObj, isBuff: true });
      if (target === this.player && typeof window !== "undefined" && typeof window.onCastPresentation === "function") {
        window.onCastPresentation("buff");
      }
      return;
    }

    if (["BURN", "BLEED", "POISON", "SEPSIS"].includes(statusObj.type)) {
      const setBonuses = this.getActiveSetBonuses();
      const hasMastery = Boolean(
        (statusObj.type === "BURN" &&
          setBonuses.some((b) => b.bonus.type === "THERMODYNAMICIST_3PC")) ||
        (statusObj.type === "BLEED" &&
          setBonuses.some((b) => b.bonus.type === "PHLEBOTOMIST_3PC")) ||
        (statusObj.type === "POISON" &&
          setBonuses.some((b) => b.bonus.type === "TOXICOLOGIST_3PC")) ||
        (statusObj.type === "SEPSIS" &&
          setBonuses.some((b) => b.bonus.type === "NECROTICIST_3PC")),
      );
      const maxCap = hasMastery ? 5 : 3;
      const stacksToAdd = statusObj.stacks || 1;
      const existing = target.statuses.find((s) => s.type === statusObj.type);
      if (existing) {
        existing.stacks = Math.min(
          maxCap,
          (existing.stacks || 1) + stacksToAdd,
        );
        existing.duration = Math.max(
          existing.duration || 0,
          statusObj.duration || existing.stacks,
        );
        if (statusObj.shieldMelt) existing.shieldMelt = statusObj.shieldMelt;
        if (statusObj.value) existing.value = statusObj.value;
      } else {
        target.statuses.push({
          ...statusObj,
          stacks: Math.min(maxCap, statusObj.stacks || 1),
          duration: Math.max(statusObj.duration || 0, statusObj.stacks || 1),
        });
      }
      this.checkDoTFusions(target);
      return;
    }

    if (
      ["DISGRACED", "SLOW", "WEAK", "ARMOR_BREAK", "VULNERABLE"].includes(
        statusObj.type,
      )
    ) {
      const existing = target.statuses.find((s) => s.type === statusObj.type);
      if (existing) {
        existing.stacks = Math.min(3, (existing.stacks || 1) + 1);
        existing.duration = Math.max(
          existing.duration || 0,
          statusObj.duration || 3,
        );
        if (statusObj.value)
          existing.value = Math.max(existing.value || 0, statusObj.value);
        return;
      }
      target.statuses.push({ ...statusObj, stacks: 1 });
      return;
    }

    if (["STUN", "SLEEP", "CATATONIA"].includes(statusObj.type)) {
      if (target.isDesperate) {
        this.applyActionDelay(target, 20);
        const shieldShred = Math.round((target.shield || 0) * 0.2);
        target.shield = Math.max(0, (target.shield || 0) - shieldShred);
        this.log(
          `HEAVY FATIGUE: ${target.name} resists ${statusObj.type}! Pushed +20 AV down timeline and lost ${shieldShred} Shield!`,
        );
        return;
      }
      if (statusObj.type === "CATATONIA") {
        target.statuses.push({ ...statusObj });
        return;
      }
      const existing = target.statuses.find((s) => s.type === statusObj.type);
      if (existing) {
        existing.duration = Math.max(
          existing.duration || 0,
          statusObj.duration || 1,
        );
      } else {
        target.statuses.push({ ...statusObj });
      }
      this.checkCcFusions(target);
      return;
    }

    target.statuses.push({ ...statusObj });
  }

  triggerBurnDetonation(target) {
    if (!target) return;
    const dmg = Math.min(40, 35);
    this.applyDamageTo(target, dmg, DAMAGE_TYPES.MAGIC, this.player);
    this.applyActionDelay(target, 20);
    this.log(
      "Thermal Runaway: Burn detonated for " +
        dmg +
        " damage and delayed target by +20 AV!",
    );
    this.onDamageText(dmg, true, target === this.player ? "player" : "enemy");
  }

  processStatuses(target, targetName) {
    if (!target || !target.statuses) return [];
    const isTargetEnemy = target === this.enemy;
    const targetSide = isTargetEnemy ? "enemy" : "player";
    const setBonuses = this.getActiveSetBonuses();
    const remaining = [];
    const dotTicks = [];
    let enemyTickQuoteAttached = false;
    let wokeFromDot = null;
    const hasInitialSleep = target.statuses.some((s) => s.type === "SLEEP");

    const baseAtk = (this.player && this.player.atk) || 20;
    const mutatorHpMult =
      this.hasMutator("tenure_review") &&
      this.enemy &&
      (this.enemy.isBoss || this.enemy.isMiniBoss)
        ? 1.25
        : 1.0;
    const dmgClamp = Math.round(baseAtk * 3.0 * mutatorHpMult);

    target.statuses.forEach((st) => {
      if (["BURN", "BLEED", "POISON", "SEPSIS"].includes(st.type)) {
        const hasMastery = Boolean(
          (st.type === "BURN" &&
            setBonuses.some((b) => b.bonus.type === "THERMODYNAMICIST_3PC")) ||
          (st.type === "BLEED" &&
            setBonuses.some((b) => b.bonus.type === "PHLEBOTOMIST_3PC")) ||
          (st.type === "POISON" &&
            setBonuses.some((b) => b.bonus.type === "TOXICOLOGIST_3PC")) ||
          (st.type === "SEPSIS" &&
            setBonuses.some((b) => b.bonus.type === "NECROTICIST_3PC")),
        );
        const maxCap = hasMastery ? 5 : 3;
        const hpPct = hasMastery ? 0.035 : 0.02;
        const stacks = Math.max(1, Math.min(maxCap, Number(st.stacks) || 1));
        const rawDmg = Math.round((target.maxHp || 100) * hpPct * stacks);
        const dmg = Math.min(rawDmg, dmgClamp);

        const minHp = this.isTutorial && target === this.player ? 1 : 0;
        target.hp = Math.max(minHp, target.hp - dmg);
        if (this.runDiagnostics) {
          if (isTargetEnemy) {
            this.runDiagnostics.totalDmgDealt += dmg;
            this.runDiagnostics.dotDmgDealt += dmg;
          } else {
            this.runDiagnostics.damageTaken += dmg;
          }
        }
        if (st.type === "BURN" && st.shieldMelt && target.shield > 0) {
          const melted = Math.min(
            target.shield,
            (st.shieldMelt || 15) * stacks,
          );
          target.shield -= melted;
          this.log(
            `Thermal Convection: Melted ${melted} of ${targetName}'s shield!`,
          );
        }
        this.log(
          `${targetName} took ${dmg} ${st.type} damage (${stacks}x stacks).`,
        );
        if (hasInitialSleep && !wokeFromDot) {
          wokeFromDot = st.type;
        }
        let tickQuote = "";
        if (isTargetEnemy && target.hp > 0 && !enemyTickQuoteAttached) {
          tickQuote = this.getEnemyDialogueQuote(
            this.enemy ? this.enemy.id : "",
            "tick_damage",
          );
          if (tickQuote) enemyTickQuoteAttached = true;
        }
        dotTicks.push({
          type: st.type,
          damage: dmg,
          targetSide: targetSide,
          remainingHp: target.hp,
          quote: tickQuote,
        });

        st.stacks = stacks - 1;
        if (st.stacks > 0) {
          st.duration = st.stacks;
          remaining.push(st);
        }
      } else if (st.type === "HEMOTOXIN") {
        const dmg = Math.min(35, st.value || 15);
        const minHp = this.isTutorial && target === this.player ? 1 : 0;
        target.hp = Math.max(minHp, target.hp - dmg);
        if (this.runDiagnostics && isTargetEnemy) {
          this.runDiagnostics.totalDmgDealt += dmg;
          this.runDiagnostics.dotDmgDealt += dmg;
        }
        this.log(`${targetName} took ${dmg} Hemotoxin hybrid damage.`);
        if (hasInitialSleep && !wokeFromDot) wokeFromDot = "HEMOTOXIN";
        dotTicks.push({
          type: "HEMOTOXIN",
          damage: dmg,
          targetSide: targetSide,
          remainingHp: target.hp,
        });
        st.duration -= 1;
        if (st.duration > 0) remaining.push(st);
      } else if (st.type === "CYTOTOXIC_SHOCK") {
        const dmg = Math.min(40, st.value || 18);
        const minHp = this.isTutorial && target === this.player ? 1 : 0;
        target.hp = Math.max(minHp, target.hp - dmg);
        if (this.runDiagnostics && isTargetEnemy) {
          this.runDiagnostics.totalDmgDealt += dmg;
          this.runDiagnostics.dotDmgDealt += dmg;
        }
        this.log(`${targetName} took ${dmg} Cytotoxic Shock necrotic damage.`);
        if (hasInitialSleep && !wokeFromDot) wokeFromDot = "CYTOTOXIC_SHOCK";
        dotTicks.push({
          type: "CYTOTOXIC_SHOCK",
          damage: dmg,
          targetSide: targetSide,
          remainingHp: target.hp,
        });
        st.duration -= 1;
        if (st.duration > 0) remaining.push(st);
      } else if (st.type === "GANGRENE") {
        if (target.composure) target.composure.recoveryFrozen = true;
        st.duration -= 1;
        if (st.duration > 0) remaining.push(st);
      } else if (st.type === "CATATONIA") {
        st.duration -= 1;
        if (st.duration > 0) remaining.push(st);
      } else if (st.type === "SLEEP") {
        if (!wokeFromDot) {
          st.duration -= 1;
          if (st.duration > 0) remaining.push(st);
        }
      } else if (
        [
          "STUN",
          "WEAK",
          "ARMOR_BREAK",
          "SLOW",
          "VULNERABLE",
          "DISGRACED",
          "GRIEVOUS_WOUNDS",
        ].includes(st.type)
      ) {
        if (st.stacks) {
          st.stacks -= 1;
          if (st.stacks > 0) {
            st.duration = st.stacks;
            remaining.push(st);
          }
        } else {
          st.duration -= 1;
          if (st.duration > 0) remaining.push(st);
        }
      } else if (
        st.isBuff ||
        ["SHIELD", "HASTE", "EMPOWER", "FORTIFY", "WARD", "PIERCE"].includes(
          st.type,
        )
      ) {
        st.duration -= 1;
        if (st.duration > 0) {
          remaining.push(st);
        } else {
          this.log(`${targetName}'s ${st.type} buff has expired.`);
        }
      } else {
        remaining.push(st);
      }
    });

    if (wokeFromDot) {
      const sleepRemIdx = remaining.findIndex((s) => s.type === "SLEEP");
      if (sleepRemIdx !== -1) {
        remaining.splice(sleepRemIdx, 1);
      }
      this.log(`${targetName} woke up from ${wokeFromDot} irritation!`);
    }
    target.statuses = remaining;
    return dotTicks;
  }

  dispatchStaggeredDotTicks(ticks, onComplete) {
    const staggerMs = 220;
    ticks.forEach((tick, idx) => {
      setTimeout(() => {
        this.onStatusTick(tick);
        this.triggerImpactSync({
          target: tick.targetSide,
          damage: tick.damage || 0,
          damageType: "TRUE",
          isDotTick: true,
          statusType: tick.type,
          currentHp:
            tick.remainingHp !== undefined
              ? tick.remainingHp
              : tick.targetSide === "player"
                ? this.player.hp
                : this.enemy
                  ? this.enemy.hp
                  : 0,
          maxHp:
            tick.targetSide === "player"
              ? this.player.maxHp
              : this.enemy
                ? this.enemy.maxHp
                : 100,
          shield:
            tick.targetSide === "player"
              ? this.player.shield || 0
              : this.enemy
                ? this.enemy.shield || 0
                : 0,
        });
        if (
          tick.quote &&
          tick.targetSide === "enemy" &&
          this.enemy &&
          this.enemy.hp > 0
        ) {
          if (this.onEnemyReaction) {
            this.onEnemyReaction({
              enemyName: this.enemy.name,
              enemyId: this.enemy.id,
              quote: tick.quote,
              reactionType: "tick_damage",
            });
          }
        }
      }, idx * staggerMs);
    });
    const totalDelay = Math.max(650, (ticks.length - 1) * staggerMs + 650);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, totalDelay);
  }

  useVerbReroll() {
    if (
      this.state !== "PLAYER_TURN" ||
      this.player.activeVerbs.rerollCharges <= 0
    ) {
      return false;
    }
    this.player.activeVerbs.rerollCharges -= 1;
    this.clearTurnCountdown();
    this.currentProblem = this.mathEngine.generateProblem(
      this.tier,
      this.realm,
      {
        mutators: this.mutators,
        hasFloatingPoint: this.hasMutator("floating_point"),
        chainedTerms: this.hasMutator("pop_quiz") ? 1 : 0,
        maskedOperatorChance: this.hasMutator("surprise_inspection") ? 0.2 : 0,
        compositeModuli: this.hasMutator("recursion_depth"),
      },
    );
    if (this.hasMutator("floating_point")) {
      this.currentProblem.timeLimit =
        (this.currentProblem.timeLimit || 30) + 10;
    }
    this.remainingTurnSeconds = this.currentProblem.timeLimit;
    this.problemStartTime = Date.now();
    this.log("Reroll used: Fresh equation generated.");
    this.notifyState();
    this.startTurnCountdown();
    return true;
  }

  useVerbAutoSolve() {
    if (
      this.state !== "PLAYER_TURN" ||
      this.player.activeVerbs.autoSolveCharges <= 0 ||
      !this.currentProblem
    ) {
      return false;
    }
    this.player.activeVerbs.autoSolveCharges -= 1;
    const ans = this.currentProblem.correctAnswer;
    if (this.onAutoSolve) {
      this.onAutoSolve({
        correctAnswer: ans,
        isTimeout: false,
      });
    }
    this.submitAnswer(ans, { isAutoSolve: true });
    this.log(`Emergency Cheat Sheet: Problem auto-solved (${ans}).`);
    return true;
  }

  togglePauseQueue() {
    if (this.state === "PLAYER_TURN" || this.state === "IN_COMBAT") {
      this.isPauseQueued = !this.isPauseQueued;
      this.notifyState();
      return this.isPauseQueued;
    }
    return false;
  }

  pauseCombat() {
    this.state = "PAUSED";
    this.isPauseQueued = false;
    this.clearTurnCountdown();
    this.notifyState();
  }

  resumeCombat() {
    if (this.state !== "PAUSED") return;
    this.state = "IN_COMBAT";
    this.notifyState();
    this.stepTimeline();
  }

  hasPerk(perkId) {
    return this.player.ownedPerks.includes(perkId);
  }

  addPerk(perkId) {
    const catalog =
      typeof PERKS_CATALOG !== "undefined"
        ? PERKS_CATALOG
        : typeof require !== "undefined"
          ? require("./data/perks_catalog.js").PERKS_CATALOG
          : {};
    const perk = catalog[perkId];
    if (!perk) return;

    this.player.ownedPerks.push(perkId);

    if (perk.type === "FLAT_STAT") {
      if (perk.stat === "atk") this.player.atk += perk.value;
      if (perk.stat === "maxHp") {
        this.player.maxHp += perk.value;
        this.player.hp += perk.value;
      }
      if (perk.stat === "spd") this.player.spd += perk.value;
      if (perk.stat === "def")
        this.player.def = (this.player.def || 0) + perk.value;
      if (perk.stat === "res")
        this.player.res = (this.player.res || 0) + perk.value;
      if (perk.stat === "pen")
        this.player.pen = (this.player.pen || 0) + perk.value;
    }

    if (perk.type === "FLAT_STAT_DUAL") {
      const applyStat = (stat, val) => {
        if (stat === "spd") this.player.spd += val;
        else if (stat === "maxHp") {
          this.player.maxHp += val;
          this.player.hp += val;
        } else if (stat === "atk") this.player.atk += val;
        else if (stat === "def") this.player.def = (this.player.def || 0) + val;
        else if (stat === "res") this.player.res = (this.player.res || 0) + val;
        else if (stat === "pen") this.player.pen = (this.player.pen || 0) + val;
      };
      if (perk.stat1 && perk.val1) applyStat(perk.stat1, perk.val1);
      if (perk.stat2 && perk.val2) applyStat(perk.stat2, perk.val2);
    }

    if (perkId === "neutral_composite_exoskeleton") {
      this.player.def = (this.player.def || 0) + 18;
      this.player.res = (this.player.res || 0) + 18;
    }
    if (perkId === "neutral_diamond_tip_drill") {
      this.player.pen = (this.player.pen || 0) + 10;
    }
    if (perkId === "neutral_void_piercer") {
      this.player.pen = (this.player.pen || 0) + 18;
    }
    if (perkId === "neuro_myelin_sheath") {
      this.player.spd = (this.player.spd || 0) + 12;
    }

    if (perk.type === "DODGE_BOOST" && perk.spdVal) {
      this.player.spd += perk.spdVal;
    }

    if (perk.type === "SET_SCALING") {
      const distinctSets = Object.keys(
        typeof PerkDraftingManager !== "undefined"
          ? PerkDraftingManager.getSetCounts(this.player.ownedPerks)
          : {},
      ).length;
      this.player.atk += distinctSets * (perk.statPerSet || 4);
      this.player.spd += distinctSets * (perk.statPerSet || 4);
    }

    if (perk.type === "NEW_VERB") {
      if (perk.verb === "REROLL")
        this.player.activeVerbs.rerollCharges =
          (this.player.activeVerbs.rerollCharges || 0) + (perk.charges || 1);
      if (perk.verb === "AUTO_SOLVE")
        this.player.activeVerbs.autoSolveCharges =
          (this.player.activeVerbs.autoSolveCharges || 0) + (perk.charges || 1);
    }

    this.log(`Acquired ${perk.name}! ${perk.desc}`);
    if (perk.set) {
      this.syncSetFamilyActivations(perk.set);
    } else {
      this.updateLifestealAndSpeed();
    }
    this.notifyState();
  }

  getActiveSetBonuses() {
    const pdm =
      typeof PerkDraftingManager !== "undefined"
        ? PerkDraftingManager
        : typeof require !== "undefined"
          ? require("./data/perks_catalog.js").PerkDraftingManager
          : null;
    if (!pdm) return [];
    return pdm.getActiveSetBonuses(
      this.player.ownedPerks,
      this.player.activeSetFamilies,
    );
  }

  getSetRarityWeight(setName) {
    const tierWeights = { COMMON: 1, RARE: 2, EPIC: 3, LEGENDARY: 4 };
    let total = 0;
    const catalog =
      typeof PERKS_CATALOG !== "undefined"
        ? PERKS_CATALOG
        : typeof require !== "undefined"
          ? require("./data/perks_catalog.js").PERKS_CATALOG
          : {};
    (this.player.ownedPerks || []).forEach((id) => {
      const p = catalog[id];
      if (p && p.set === setName) {
        total += tierWeights[p.tier] || 1;
      }
    });
    return total;
  }

  checkSetSynergies(changedSetKey = null) {
    return this.syncSetFamilyActivations(changedSetKey);
  }

  syncSetFamilyActivations(changedSetKey = null) {
    const pdm =
      typeof PerkDraftingManager !== "undefined"
        ? PerkDraftingManager
        : typeof require !== "undefined"
          ? require("./data/perks_catalog.js").PerkDraftingManager
          : null;
    const counts = pdm ? pdm.getSetCounts(this.player.ownedPerks) : {};
    const perkSets =
      typeof PERK_SETS !== "undefined"
        ? PERK_SETS
        : typeof require !== "undefined"
          ? require("./data/perks_catalog.js").PERK_SETS
          : {};
    const isEndless = Boolean(
      this.isEndlessMode ||
      this.round > STANDARD_RUN_LENGTH ||
      (this.player && this.player.isEndless),
    );
    const maxActive = isEndless ? 6 : 4;

    const targetSetKeys = changedSetKey ? [changedSetKey] : Object.keys(counts);
    targetSetKeys.forEach((sKey) => {
      if (!perkSets[sKey]) return;
      const cnt = counts[sKey] || 0;
      const setDef = perkSets[sKey];
      const prevMilestone =
        (this.player.setMilestones && this.player.setMilestones[sKey]) || 0;
      if (cnt === 2 && setDef.twoPiece && prevMilestone < 2) {
        this.log(`[SET] Set ${setDef.name} (2/3) milestone reached!`);
        if (!this.player.setMilestones) this.player.setMilestones = {};
        this.player.setMilestones[sKey] = 2;
        if (this.onSetActivated) {
          this.onSetActivated({ setName: setDef.name, pieces: 2 });
        }
      } else if (cnt === 3 && prevMilestone < 3) {
        this.log(`[SET] Set ${setDef.name} (3/3) completed!`);
        if (!this.player.setMilestones) this.player.setMilestones = {};
        this.player.setMilestones[sKey] = 3;
        if (this.onSetActivated) {
          this.onSetActivated({ setName: setDef.name, pieces: 3 });
        }
      }
    });

    const eligibleSetKeys = Object.keys(counts).filter((key) => {
      const def = perkSets[key];
      if (!def) return false;
      const cnt = counts[key] || 0;
      return (cnt >= 2 && def.twoPiece) || cnt >= 3;
    });

    if (this.player.hasManualSetOverrides) {
      this.player.activeSetFamilies = this.player.activeSetFamilies.filter(
        (k) => eligibleSetKeys.includes(k),
      );
      if (
        changedSetKey &&
        eligibleSetKeys.includes(changedSetKey) &&
        !this.player.activeSetFamilies.includes(changedSetKey)
      ) {
        const name = perkSets[changedSetKey]?.name || changedSetKey;
        if (this.player.activeSetFamilies.length < maxActive) {
          this.player.activeSetFamilies.push(changedSetKey);
          this.log(
            `[SET] SET ACTIVATED: ${name} (${this.player.activeSetFamilies.length}/${maxActive})`,
          );
        } else {
          this.log(
            `[SET] SET NOT ACTIVATED! ${name} exceeds active set cap (${maxActive}/${maxActive}).`,
          );
        }
      }
    } else {
      eligibleSetKeys.sort((a, b) => {
        const weightA = this.getSetRarityWeight(a);
        const weightB = this.getSetRarityWeight(b);
        if (weightB !== weightA) return weightB - weightA;
        const recA = this.player.setMilestones[a] || 0;
        const recB = this.player.setMilestones[b] || 0;
        if (recB !== recA) return recB - recA;
        return a.localeCompare(b);
      });

      const prevActive = new Set(this.player.activeSetFamilies);
      const newActive = eligibleSetKeys.slice(0, maxActive);
      this.player.activeSetFamilies = newActive;

      if (changedSetKey) {
        const name = perkSets[changedSetKey]?.name || changedSetKey;
        if (
          newActive.includes(changedSetKey) &&
          !prevActive.has(changedSetKey)
        ) {
          this.log(
            `[SET] SET ACTIVATED: ${name} (${newActive.length}/${maxActive})`,
          );
        } else if (
          !newActive.includes(changedSetKey) &&
          eligibleSetKeys.includes(changedSetKey)
        ) {
          this.log(
            `[SET] SET NOT ACTIVATED! ${name} exceeds active set cap (${maxActive}/${maxActive}).`,
          );
        }
      }
    }

    this.updateLifestealAndSpeed();
  }

  toggleSetFamilyActivation(setName) {
    const perkSets = typeof PERK_SETS !== "undefined" ? PERK_SETS : {};
    const setDef = perkSets[setName];
    if (!setDef) return false;

    const counts =
      typeof PerkDraftingManager !== "undefined"
        ? PerkDraftingManager.getSetCounts(this.player.ownedPerks)
        : {};
    const cnt = counts[setName] || 0;
    const isEligible = (cnt >= 2 && setDef.twoPiece) || cnt >= 3;
    if (!isEligible) return false;

    this.player.hasManualSetOverrides = true;
    const maxActive =
      this.isEndlessMode || this.round > STANDARD_RUN_LENGTH ? 6 : 4;
    const idx = this.player.activeSetFamilies.indexOf(setName);

    if (idx !== -1) {
      this.player.activeSetFamilies.splice(idx, 1);
      this.log(`[SET] ${setDef.name} deactivated.`);
      this.updateLifestealAndSpeed();
      this.notifyState();
      return true;
    } else {
      if (this.player.activeSetFamilies.length >= maxActive) {
        this.log(
          `[SET] SET NOT ACTIVATED! Exceeds active set cap (${maxActive}/${maxActive}). Deactivate another set first.`,
        );
        this.updateLifestealAndSpeed();
        this.notifyState();
        return false;
      }
      this.player.activeSetFamilies.push(setName);
      this.log(
        `[SET] SET ACTIVATED: ${setDef.name} (${this.player.activeSetFamilies.length}/${maxActive})`,
      );
      this.updateLifestealAndSpeed();
      this.notifyState();
      return true;
    }
  }

  resetSetFamiliesToAuto() {
    this.player.hasManualSetOverrides = false;
    this.syncSetFamilyActivations();
    this.updateLifestealAndSpeed();
    this.notifyState();
  }

  updateLifestealAndSpeed() {
    this.player.lifesteal =
      typeof PerkDraftingManager !== "undefined"
        ? PerkDraftingManager.calculateTotalLifesteal(
            this.player.ownedPerks,
            this.player.activeSetFamilies,
          )
        : 0;

    if (this.hasPerk("epic_hypervolemia")) {
      const excessPct = Math.max(
        0,
        Math.round((this.player.lifesteal - 1.0) * 100),
      );
      const prevBonus = this.player.hypervolemiaSpeed || 0;
      const delta = excessPct - prevBonus;
      this.player.spd += delta;
      this.player.hypervolemiaSpeed = excessPct;
    }
  }

  handleVictory() {
    if (this.state === "VICTORY") {
      return;
    }
    this.isBgmAccelerated = false;
    this.isPlayerCriticalAccelerated = false;
    this.onBgmTempoReset();
    this.state = "VICTORY";
    this.clearTurnCountdown();
    if (
      this.roundSplitCumulativeThinkMs.length < this.round &&
      this.roundSplitCumulativeThinkMs.length < STANDARD_RUN_LENGTH
    ) {
      this.roundSplitCumulativeThinkMs.push(this.runThinkMs || 0);
    }
    if (this.sfx) this.sfx.playVictory();
    this.log(`Victory in Round ${this.round}! ${this.enemy.name} defeated.`);

    const enemyId = (this.enemy && this.enemy.id) || "";
    if (typeof localStorage !== "undefined" && enemyId) {
      try {
        const beaten = JSON.parse(
          localStorage.getItem("mathinik_beaten_enemies") || "[]",
        );
        if (!beaten.includes(enemyId)) {
          beaten.push(enemyId);
          localStorage.setItem(
            "mathinik_beaten_enemies",
            JSON.stringify(beaten),
          );
        }
      } catch (e) {}
    }
    let defeatQuote = this.getEnemyDialogueQuote(enemyId, "defeat");
    if (!defeatQuote) {
      defeatQuote = "My calculation... was flawed... *collapses*";
    }

    const pacing = this.animationPacing || "standard";
    let animMs = 450;
    let pauseMs = 200;
    if (pacing === "reduced" || pacing === "standard") {
      animMs = 250;
      pauseMs = 150;
    } else if (pacing === "off" || pacing === "snappy" || this.isSync) {
      animMs = 0;
      pauseMs = 0;
    }

    if (this.onEnemyDefeatAnimation) {
      this.onEnemyDefeatAnimation({
        enemyName: this.enemy ? this.enemy.name : "",
        enemyId: enemyId,
        quote: defeatQuote,
        duration: animMs,
      });
    }

    const totalWait = animMs + pauseMs;

    const proceedToDraft = () => {
      if (this.hasMutator("all_nighter")) {
        this.log(
          "All-Nighter Marathon: Health persistence active (+50% DMG, +25 SPD).",
        );
      } else {
        const healAmt = this.calculateRoundClearHeal();
        if (healAmt > 0) {
          const prevHp = this.player.hp;
          this.healPlayer(healAmt);
          const restored = this.player.hp - prevHp;
          if (restored > 0) {
            this.log(`Round cleared: Restored ${restored} HP.`);
          } else {
            this.log("Round cleared: Health already at maximum.");
          }
        } else {
          this.log("Round cleared: Health already at maximum.");
        }
      }

      const isEndless = this.isEndlessMode || this.round > STANDARD_RUN_LENGTH;
      const isDoubleDraft =
        (this.enemy && (this.enemy.isBoss || this.enemy.isMiniBoss)) ||
        (this.round % 5 === 0 && this.round < STANDARD_RUN_LENGTH);
      const draftCount = isDoubleDraft ? 4 : 3;
      const quota = isDoubleDraft ? 2 : 1;
      const draftChoices =
        typeof PerkDraftingManager !== "undefined"
          ? PerkDraftingManager.generateDraftPool(
              this.player.ownedPerks,
              this.round,
              Boolean(this.enemy && this.enemy.isBoss),
              isEndless,
              this.player.major,
              draftCount,
            )
          : [];

      if (draftChoices.length === 0) {
        this.log("All eligible perks mastered. Advancing to next round...");
        this.advanceRound();
        return;
      }

      this.onDraftPrompt(draftChoices, quota, (selectedPerkIds) => {
        const ids = Array.isArray(selectedPerkIds)
          ? selectedPerkIds
          : [selectedPerkIds];
        ids.forEach((id) => {
          if (id) {
            this.addPerk(id);
          }
        });
        this.advanceRound();
      });

      this.notifyState();
    };

    const checkBossRelicAndProceed = () => {
      let relicToAward = null;
      if (this.enemy) {
        const bossKey = this.enemy.id;
        const relicCatalog =
          typeof RELICS_CATALOG !== "undefined"
            ? RELICS_CATALOG
            : typeof require !== "undefined"
              ? require("./data/relics_catalog.js").RELICS_CATALOG
              : null;
        const bossMap =
          typeof BOSS_TO_RELIC_MAP !== "undefined"
            ? BOSS_TO_RELIC_MAP
            : typeof require !== "undefined"
              ? require("./data/relics_catalog.js").BOSS_TO_RELIC_MAP
              : null;

        if (bossMap && bossMap[bossKey] && relicCatalog) {
          const relicId = bossMap[bossKey];
          if (!this.player.relics.includes(relicId)) {
            this.player.relics.push(relicId);
            relicToAward = relicCatalog[relicId];
            this.log(`Academic Titan Relic Acquired: ${relicToAward.name}!`);
          }
        }
      }

      const afterRelicFlow = () => {
        if (this.round === STANDARD_RUN_LENGTH && !this.isEndlessMode) {
          if (this.standardRunThinkMs === null) {
            this.standardRunThinkMs = this.runThinkMs;
          }
          if (
            typeof localStorage !== "undefined" &&
            this.roundSplitCumulativeThinkMs.length === STANDARD_RUN_LENGTH
          ) {
            try {
              const rKey =
                "mathinik_pb_splits_" +
                (this.realm || "arena") +
                "_" +
                (this.difficulty || "medium");
              const rawPrior = localStorage.getItem(rKey);
              let shouldPersist = false;
              if (!rawPrior) {
                shouldPersist = true;
              } else {
                const parsedPrior = JSON.parse(rawPrior);
                if (
                  !Array.isArray(parsedPrior) ||
                  parsedPrior.length < STANDARD_RUN_LENGTH ||
                  typeof parsedPrior[STANDARD_RUN_LENGTH - 1] !== "number" ||
                  (this.runThinkMs || 0) < parsedPrior[STANDARD_RUN_LENGTH - 1]
                ) {
                  shouldPersist = true;
                }
              }
              if (shouldPersist) {
                localStorage.setItem(
                  rKey,
                  JSON.stringify(
                    this.roundSplitCumulativeThinkMs.slice(
                      0,
                      STANDARD_RUN_LENGTH,
                    ),
                  ),
                );
              }
            } catch (e) {}
          }
          this.pinnacleCleared = true;
          if (this.sfx && typeof this.sfx.startBgm === "function") {
            this.sfx.startBgm("victory");
          }
          this.onGraduatePrompt({ round: STANDARD_RUN_LENGTH }, (choice) => {
            if (choice === "GRADUATE") {
              this.state = "GRADUATED";
              this.log(
                "Degree Conferred: Graduated with highest academic honors!",
              );
              this.notifyState();
            } else {
              this.isEndlessMode = true;
              this.log(
                "Academic Convocation: Commencing Graduate Studies gauntlet!",
              );
              proceedToDraft();
            }
          });
        } else {
          proceedToDraft();
        }
      };

      if (relicToAward) {
        let relicHandled = false;
        const completeRelic = () => {
          if (relicHandled) return;
          relicHandled = true;
          this._pendingRelicDone = null;
          afterRelicFlow();
        };
        this._pendingRelicDone = completeRelic;
        this.onRelicAcquired(relicToAward, () => {
          completeRelic();
        });
      } else {
        afterRelicFlow();
      }
    };

    if (totalWait === 0) {
      checkBossRelicAndProceed();
    } else {
      this._pendingVictoryProceed = checkBossRelicAndProceed;
      this.victoryProceedTimer = setTimeout(() => {
        this.victoryProceedTimer = null;
        this._pendingVictoryProceed = null;
        checkBossRelicAndProceed();
      }, totalWait);
    }
  }

  dismissVictory() {
    if (
      this.state === "VICTORY" &&
      this.victoryProceedTimer &&
      this._pendingVictoryProceed
    ) {
      clearTimeout(this.victoryProceedTimer);
      const proceed = this._pendingVictoryProceed;
      this.victoryProceedTimer = null;
      this._pendingVictoryProceed = null;
      proceed();
      return true;
    }
    if (this.state === "VICTORY" && this._pendingRelicDone) {
      const finishRelic = this._pendingRelicDone;
      this._pendingRelicDone = null;
      finishRelic();
      return true;
    }
    return false;
  }

  advanceRound() {
    this.isBgmAccelerated = false;
    this.isPlayerCriticalAccelerated = false;
    this.onBgmTempoReset();
    if (
      this.roundSplitCumulativeThinkMs.length < this.round &&
      this.roundSplitCumulativeThinkMs.length < STANDARD_RUN_LENGTH
    ) {
      this.roundSplitCumulativeThinkMs.push(this.runThinkMs || 0);
    }
    this.round += 1;
    this.currentProblem = null;
    this.clearTurnCountdown();
    if (this.dynamicMathScaling) {
      if (this.round >= 15) {
        this.tier = "NIGHTMARE";
      } else if (this.round >= 10) {
        this.tier = "HARD";
      } else if (this.round >= 5) {
        this.tier = "MEDIUM";
      } else {
        this.tier = "EASY";
      }
    } else {
      this.tier = (this.difficulty || "medium").toUpperCase();
    }

    if (!this.player.hasManualSetOverrides) {
      this.syncSetFamilyActivations();
    }

    const nextEnemyKey = this.selectEnemyForRound(this.round, this.realm);
    this.onRoundTransition(() => {
      this.startBattle(nextEnemyKey);
    });
  }

  finishBattle() {
    return {
      round_reached: this.round,
      max_combo: (this.player && this.player.maxCombo) || 0,
      fast_solves: (this.player && this.player.fastSolvesCount) || 0,
      total_solves: (this.player && this.player.totalSolvesCount) || 0,
      pinnacle_cleared: Boolean(this.pinnacleCleared),
      think_ms: this.runThinkMs || 0,
      standard_run_think_ms: this.standardRunThinkMs,
      round_splits: [...this.roundSplitCumulativeThinkMs],
      major: (this.player && this.player.major) || null,
      perks:
        this.player && Array.isArray(this.player.ownedPerks)
          ? [...this.player.ownedPerks]
          : [],
      mutators: this.mutators ? [...this.mutators] : [],
      difficulty: this.difficulty || "medium",
      operation_summary: this.getOperationSummary(),
    };
  }

  getOperationSummary() {
    const computeMedian = (arr) => {
      if (!arr || arr.length === 0) return null;
      const sorted = [...arr].sort((a, b) => a - b);
      const mid = Math.floor(sorted.length / 2);
      if (sorted.length % 2 !== 0) {
        return sorted[mid];
      }
      return (sorted[mid - 1] + sorted[mid]) / 2;
    };

    const ops = ["ADD", "SUB", "MUL", "DIV", "FRAC", "MOD"];
    const medians = {};
    const counts = {};
    const totals = {};
    const operationStats = {};
    const allTimes = [];

    ops.forEach((op) => {
      const list = (this.operationMetrics && this.operationMetrics[op]) || [];
      const median = computeMedian(list);
      const count = list.length;
      const totalMs = list.reduce((a, b) => a + b, 0);
      medians[op] = median;
      counts[op] = count;
      totals[op] = totalMs;
      operationStats[op] = {
        count: count,
        totalMs: totalMs,
        avgMs: count > 0 ? Math.round(totalMs / count) : null,
      };
      allTimes.push(...list);
    });

    const overallMedianThinkMs = computeMedian(allTimes);
    const validOps = ops.filter(
      (op) => counts[op] >= 1 && medians[op] !== null,
    );
    let honorRoll = null;
    let remediation = null;

    if (validOps.length >= 2) {
      validOps.sort((a, b) => medians[a] - medians[b]);
      honorRoll = validOps[0];
      remediation = validOps[validOps.length - 1];
    }

    const totalSolves = this.runTotalSolves || 0;
    const totalCorrect = this.runTotalCorrect || 0;
    const accuracy = totalSolves > 0 ? (totalCorrect / totalSolves) * 100 : 0;

    return {
      medians,
      counts,
      totals,
      operationStats,
      honorRoll,
      remediation,
      accuracy,
      overallMedianThinkMs,
      totalSolves,
      totalCorrect,
    };
  }

  selectEnemyForRound(round, realm) {
    if (realm === "OVERWORLD") {
      const overworldRoundRoster = [
        "slacker_jock",
        "stressed_crammer",
        "procrastinating_freshman",
        "textbook_scalper",
        "boss_pythagoras",
        "honor_gatekeeper",
        "red_pen_perfectionist",
        "bell_curve_saboteur",
        "lab_report_grader",
        "boss_newton",
        "tenured_lecturer",
        "euclidean_purist",
        "probability_manipulator",
        "deans_list_enforcer",
        "boss_gauss",
        "axiomatic_inquisitor",
        "topology_knot_weaver",
        "prime_archon",
        "grand_provost_emeritus",
        "boss_euler",
        "stochastic_analyst",
        "differential_manifold",
        "abstract_algebraist",
        "spectral_theorist",
        "boss_descartes",
        "fourier_transformer",
        "complex_analyst",
        "hyperbolic_geometer",
        "provost_chancellor",
        "boss_einstein",
      ];
      const index = (round - 1) % overworldRoundRoster.length;
      return overworldRoundRoster[index];
    }

    const nethercoreRoundRoster = [
      "silicon_freshman",
      "overclocked_ta",
      "stack_overflow_lurker",
      "memory_leak_spectre",
      "boss_babbage",
      "bitwise_zealot",
      "algorithmic_arbitrator",
      "cybernetic_proctor",
      "recursive_daemon",
      "boss_tesla",
      "quantum_logic_warden",
      "heuristic_inquisitor",
      "cipherkeeper",
      "neural_net_overseer",
      "boss_lovelace",
      "asymptotic_executioner",
      "infinite_loop_harbinger",
      "entropy_devourer",
      "grand_compiler_archon",
      "boss_neumann",
      "distributed_consensus_node",
      "crypto_hash_miner",
      "kernel_panic_warden",
      "pipeline_hazard_spectre",
      "boss_shannon",
      "quantum_entangler",
      "garbage_collector_daemon",
      "zero_day_infiltrator",
      "monolithic_kernel_titan",
      "boss_turing",
    ];
    const netherIndex = (round - 1) % nethercoreRoundRoster.length;
    return nethercoreRoundRoster[netherIndex];
  }

  selectEnemyForFloor(floor, realm) {
    return this.selectEnemyForRound(floor, realm);
  }

  handleDefeat() {
    this.isBgmAccelerated = false;
    this.isPlayerCriticalAccelerated = false;
    this.onBgmTempoReset();
    this.state = "DEFEAT";
    this.clearTurnCountdown();
    if (this.sfx) this.sfx.playDefeat();
    this.log(`Defeat in Round ${this.round}. Academic probation enforced.`);

    let defeatQuote = "";
    const catalog =
      typeof ENEMY_DIALOGUE_CATALOG !== "undefined"
        ? ENEMY_DIALOGUE_CATALOG
        : typeof require !== "undefined"
          ? require("./data/enemy_dialogue_catalog.js")
          : null;

    if (
      catalog &&
      catalog.player &&
      catalog.player.defeat &&
      catalog.player.defeat.length > 0
    ) {
      const pool = catalog.player.defeat;
      defeatQuote = pool[Math.floor(Math.random() * pool.length)];
    }
    if (!defeatQuote) {
      defeatQuote = "My calculation... was incomplete... *collapses*";
    }

    const enemyId = (this.enemy && this.enemy.id) || "";
    let enemyVictoryQuote = this.getEnemyDialogueQuote(enemyId, "victory");
    if (!enemyVictoryQuote) {
      enemyVictoryQuote = "Class dismissed! Better luck next semester!";
    }

    const pacing = this.animationPacing || "standard";
    let animMs = 1200;
    let pauseMs = 1000;
    if (pacing === "reduced" || pacing === "standard") {
      animMs = 500;
      pauseMs = 400;
    } else if (pacing === "off" || pacing === "snappy" || this.isSync) {
      animMs = 0;
      pauseMs = 0;
    }

    if (this.onPlayerDefeatAnimation) {
      this.onPlayerDefeatAnimation({
        quote: defeatQuote,
        enemyQuote: enemyVictoryQuote,
        duration: animMs,
        pauseMs: pauseMs,
      });
    }

    const totalWait = animMs + pauseMs;

    const finalizeDefeat = () => {
      this.notifyState();
      this.onDefeat({
        round: this.round,
        floor: this.round,
        maxCombo: this.player.maxCombo,
        fastSolves: this.player.fastSolvesCount,
        totalSolves: this.player.totalSolvesCount,
        diagnostics: this.runDiagnostics,
      });
    };

    if (totalWait === 0) {
      finalizeDefeat();
    } else {
      setTimeout(() => {
        finalizeDefeat();
      }, totalWait);
    }
  }

  log(msg) {
    this.onCombatLog(msg);
  }

  checkBossDesperation() {
    if (
      this.enemy &&
      (this.enemy.isBoss || this.enemy.isMiniBoss) &&
      this.enemy.maxHp > 0 &&
      this.enemy.hp / this.enemy.maxHp <= 0.3
    ) {
      this.enemy.isDesperate = true;
    }
  }

  triggerImpactSync(payload = {}) {
    if (this.onImpact) {
      this.onImpact(payload);
    }
    this.notifyState();
  }

  notifyState() {
    this.checkBossDesperation();
    const isBlindGrading = this.hasMutator("blind_grading");
    let enemyPayload = null;
    if (this.enemy) {
      enemyPayload = {
        ...this.enemy,
        composure: this.enemy.composure ? { ...this.enemy.composure } : null,
      };
      if (isBlindGrading && enemyPayload.currentIntent) {
        enemyPayload.currentIntent = {
          ...enemyPayload.currentIntent,
          label: "???",
          desc: "Intent obscured by Blind Grading.",
        };
      }
    }
    const timelineData = this.getAvTimelineData(this.timelineTurnCount);
    if (isBlindGrading) {
      timelineData.forEach((item) => {
        item.av = null;
        item.avHidden = true;
      });
    }
    this.onStateChange({
      state: this.state,
      round: this.round,
      floor: this.round,
      realm: this.realm,
      tier: this.tier,
      player: { ...this.player },
      enemy: enemyPayload,
      currentProblem: this.currentProblem,
      remainingTurnSeconds: this.remainingTurnSeconds,
      avTimeline: timelineData,
      isPauseQueued: this.isPauseQueued,
      isProcessingDoT: Boolean(this.isProcessingDoT),
      hideEnemyIntents: isBlindGrading,
    });
  }

  getAvTimelineData(count) {
    if (!this.enemy) return [];
    const limit = count || this.timelineTurnCount || 8;
    const timeline = [];
    const pInterval = this.calculateBaseAv(this.player.spd);
    const eInterval = this.calculateBaseAv(this.enemy.spd);

    let simPlayerAv = this.player.currentAv;
    let simEnemyAv = this.enemy.currentAv;
    let pSeq = this.playerActionCount || 0;
    let eSeq = this.enemyActionCount || 0;

    for (let i = 0; i < limit; i++) {
      if (simPlayerAv <= simEnemyAv) {
        timeline.push({
          uid: `p_${pSeq}`,
          id: "player",
          name: this.player.name,
          av: Math.round(simPlayerAv),
          isPlayer: true,
          actionIndex: pSeq,
          turnIndex: i,
        });
        simPlayerAv += pInterval;
        pSeq++;
      } else {
        timeline.push({
          uid: `e_${eSeq}`,
          id: "enemy",
          name: this.enemy.name,
          av: Math.round(simEnemyAv),
          isPlayer: false,
          actionIndex: eSeq,
          turnIndex: i,
        });
        simEnemyAv += eInterval;
        eSeq++;
      }
    }
    return timeline;
  }
}

CombatEngine.DAMAGE_TYPES = DAMAGE_TYPES;
CombatEngine.STANDARD_RUN_LENGTH = STANDARD_RUN_LENGTH;
CombatEngine.EffectRegistry = EffectRegistry;

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.Engine = window.Mathinik.Engine || {};
  window.Mathinik.Engine.CombatEngine = CombatEngine;
  window.CombatEngine = CombatEngine;
  window.EffectRegistry = EffectRegistry;
  window.STANDARD_RUN_LENGTH = STANDARD_RUN_LENGTH;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = CombatEngine;
  module.exports.CombatEngine = CombatEngine;
  module.exports.EffectRegistry = EffectRegistry;
  module.exports.DAMAGE_TYPES = DAMAGE_TYPES;
  module.exports.STANDARD_RUN_LENGTH = STANDARD_RUN_LENGTH;
}
