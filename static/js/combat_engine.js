class CombatEngine {
  constructor(options = {}) {
    this.mathEngine =
      options.mathEngine ||
      (typeof MathEngine !== "undefined" ? new MathEngine() : null);
    this.sfx =
      options.sfx || (typeof SfxSynth !== "undefined" ? new SfxSynth() : null);
    this.isSync = !!options.isSync;

    this.floor = 1;
    this.realm = options.realm || "OVERWORLD";
    this.tier = options.tier || "EASY";

    this.player = {
      name: "Player",
      major: options.major || "CRAMMER",
      maxHp: 100,
      hp: 100,
      atk: 15,
      agi: 0,
      spd: 100,
      shield: 0,
      currentAv: 0,
      combo: 0,
      maxCombo: 0,
      fastSolvesCount: 0,
      totalSolvesCount: 0,
      statuses: [],
      ownedPerks: [],
      activeVerbs: {
        rerollCharges: 0,
        autoSolveCharges: 0,
      },
    };

    this.enemy = null;
    this.currentProblem = null;
    this.problemStartTime = null;
    this.turnTimerId = null;
    this.remainingTurnSeconds = 0;
    this.state = "IDLE";

    this.onStateChange = options.onStateChange || (() => {});
    this.onCombatLog = options.onCombatLog || (() => {});
    this.onDamageText = options.onDamageText || (() => {});
    this.onDraftPrompt = options.onDraftPrompt || (() => {});
    this.onVictory = options.onVictory || (() => {});
    this.onDefeat = options.onDefeat || (() => {});
    this.onPlayerSpellCast = options.onPlayerSpellCast || (() => {});
    this.onEnemySpellCast = options.onEnemySpellCast || (() => {});
    this.onEnemyEquationRevealed =
      options.onEnemyEquationRevealed || (() => {});
    this.onProblemReady = options.onProblemReady || (() => {});
    this.onPlayerBlunder = options.onPlayerBlunder || (() => {});
    this.onEnemyReaction = options.onEnemyReaction || (() => {});
    this.onEnemyDefeatAnimation = options.onEnemyDefeatAnimation || (() => {});
    this.onPlayerDefeatAnimation = options.onPlayerDefeatAnimation || (() => {});
    this.onRoundTransition = options.onRoundTransition || ((cb) => cb());
    this.animationPacing = options.animationPacing || "full";
    this.timelineTurnCount = options.timelineTurnCount || 8;
    this.playerActionCount = 0;
    this.enemyActionCount = 0;
    this.isPauseQueued = false;
    this.initPlayerMajor(this.player.major);
  }

  setAnimationPacing(pacing) {
    if (["full", "reduced", "off"].includes(pacing)) {
      this.animationPacing = pacing;
    }
  }

  calculateBaseAv(spd) {
    const safeSpd = Math.max(10, spd);
    return 10000 / safeSpd;
  }

  initPlayerMajor(majorKey) {
    this.major = majorKey || "CRAMMER";
    this.player.major = this.major;
    if (majorKey === "CS") {
      this.player.maxHp = 90;
      this.player.hp = 90;
      this.player.atk = 16;
      this.player.spd = 110;
    } else if (majorKey === "ENG") {
      this.player.maxHp = 110;
      this.player.hp = 110;
      this.player.atk = 17;
      this.player.spd = 90;
    } else if (majorKey === "ACCT") {
      this.player.maxHp = 100;
      this.player.hp = 100;
      this.player.atk = 14;
      this.player.spd = 105;
    } else if (majorKey === "PHYS") {
      this.player.maxHp = 85;
      this.player.hp = 85;
      this.player.atk = 19;
      this.player.spd = 112;
    } else if (majorKey === "MED") {
      this.player.maxHp = 110;
      this.player.hp = 110;
      this.player.atk = 14;
      this.player.spd = 96;
    } else {
      this.player.maxHp = 100;
      this.player.hp = 100;
      this.player.atk = 15;
      this.player.spd = 100;
    }
  }

  startBattle(enemyTemplateKey) {
    const catalog =
      typeof ENEMIES_CATALOG !== "undefined" ? ENEMIES_CATALOG : {};
    let template = catalog[enemyTemplateKey];

    if (!template) {
      const keys = Object.keys(catalog);
      template = catalog[keys[0]];
    }

    this.enemy = {
      id: template.id,
      name: template.name,
      realm: template.realm,
      tier: template.tier,
      isBoss: !!template.isBoss,
      isMiniBoss: !!template.isMiniBoss,
      maxHp: template.hp,
      hp: template.hp,
      atk: template.atk,
      spd: template.spd,
      shield: 0,
      currentAv: 0,
      assetKey: template.assetKey,
      intentsPool: template.intents,
      currentIntent: null,
      statuses: [],
    };

    this.player.currentAv = this.calculateBaseAv(this.player.spd);
    this.enemy.currentAv = this.calculateBaseAv(this.enemy.spd) + 12;
    this.player.shield = 0;
    this.playerActionCount = 0;
    this.enemyActionCount = 0;
    this.player.pepTalkUsed = false;
    this.player.eventHorizonUsed = false;

    const setBonuses =
      typeof PerkDraftingManager !== "undefined"
        ? PerkDraftingManager.getActiveSetBonuses(this.player.ownedPerks)
        : [];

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

    this.rollEnemyIntent();
    this.state = "IN_COMBAT";
    this.log(`Battle started against ${this.enemy.name}!`);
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
    this.enemy.currentIntent = pool[Math.floor(Math.random() * pool.length)];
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

    const minAv = Math.min(this.player.currentAv, this.enemy.currentAv);
    if (minAv > 0) {
      this.player.currentAv = Math.max(0, this.player.currentAv - minAv);
      this.enemy.currentAv = Math.max(0, this.enemy.currentAv - minAv);
    }

    this.notifyState();

    const pacing = this.animationPacing || "full";
    if (this.player.currentAv <= this.enemy.currentAv) {
      if (this.isSync || pacing === "off") {
        this.startPlayerTurn();
      } else {
        setTimeout(
          () => {
            this.startPlayerTurn();
          },
          pacing === "reduced" ? 250 : 550,
        );
      }
    } else {
      if (this.isSync || pacing === "off") {
        this.executeEnemyTurn();
      } else {
        setTimeout(
          () => {
            this.executeEnemyTurn();
          },
          pacing === "reduced" ? 300 : 650,
        );
      }
    }
  }

  startPlayerTurn() {
    this.state = "PLAYER_TURN";
    this.processStatuses(this.player, "Player");

    if (this.player.hp <= 0) {
      this.handleDefeat();
      return;
    }

    this.currentProblem = this.mathEngine.generateProblem(
      this.tier,
      this.realm,
    );

    if (this.currentProblem.isSpike) {
      if (this.sfx) this.sfx.playSpikeWarning();
      this.log("Spike Question alert: Bonus damage and heightened intensity!");
    }

    this.remainingTurnSeconds = this.currentProblem.timeLimit;
    this.problemStartTime = Date.now();

    this.notifyState();

    if (this.isSync) {
      this.startTurnCountdown();
    } else {
      const pacing = this.animationPacing || "full";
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
  }

  startTurnCountdown() {
    this.clearTurnCountdown();
    this.turnTimerId = setInterval(() => {
      if (this.state !== "PLAYER_TURN") {
        this.clearTurnCountdown();
        return;
      }
      this.remainingTurnSeconds -= 1;
      this.notifyState();

      if (this.remainingTurnSeconds <= 0) {
        this.clearTurnCountdown();
        this.handleTurnTimeout();
      }
    }, 1000);
  }

  clearTurnCountdown() {
    if (this.turnTimerId) {
      clearInterval(this.turnTimerId);
      this.turnTimerId = null;
    }
  }

  submitAnswer(rawInput) {
    if (this.state !== "PLAYER_TURN" || !this.currentProblem) {
      return null;
    }
    this.clearTurnCountdown();

    const elapsedSeconds = (Date.now() - this.problemStartTime) / 1000;
    let windowMod = 0;
    if (this.player.major === "CS") {
      windowMod += 0.03;
    } else if (this.player.major === "ENG") {
      windowMod -= 0.02;
    }

    const evaluation = this.mathEngine.evaluateSubmission({
      problem: this.currentProblem,
      rawInput: rawInput,
      elapsedSeconds: elapsedSeconds,
      fastSolveWindowModifier: windowMod,
    });

    if (evaluation.correct) {
      this.handleCorrectAnswer(evaluation);
    } else {
      this.handleWrongAnswer(evaluation);
    }

    return evaluation;
  }

  handleCorrectAnswer(evalResult) {
    this.player.combo += 1;
    if (this.player.combo > this.player.maxCombo) {
      this.player.maxCombo = this.player.combo;
    }
    this.player.totalSolvesCount += 1;

    const setBonuses =
      typeof PerkDraftingManager !== "undefined"
        ? PerkDraftingManager.getActiveSetBonuses(this.player.ownedPerks)
        : [];

    const isSpike = !!(this.currentProblem && this.currentProblem.isSpike);

    if (this.enemy) {
      let baseRate = 0.05;
      let baseCap = 0.30;
      let maxCap = 0.50;
      if (this.enemy.isBoss) {
        baseRate = 0.01;
        baseCap = 0.15;
        maxCap = 0.30;
      } else if (this.enemy.isMiniBoss) {
        baseRate = 0.02;
        baseCap = 0.25;
        maxCap = 0.40;
      }
      let capBonus = 0;
      setBonuses.forEach((b) => {
        if (b.bonus.type === "INTIMIDATION_2PC") capBonus += b.bonus.capBonus || 0.1;
        if (b.bonus.type === "INTIMIDATION_3PC") capBonus += b.bonus.capBonus || 0.2;
      });
      const effectiveCap = Math.min(maxCap, baseCap + capBonus);
      const maxPressure = Math.max(0, effectiveCap - baseRate);

      const pressureDelta = isSpike ? 0.12 : 0.05;
      let pressureMult = 1.0;
      if (setBonuses.some((b) => b.bonus.type === "INTIMIDATION_2PC")) {
        pressureMult = 1.5;
      }
      if (setBonuses.some((b) => b.bonus.type === "INTIMIDATION_3PC")) {
        pressureMult = 2.0;
      }

      if (isSpike && setBonuses.some((b) => b.bonus.type === "INTIMIDATION_3PC")) {
        this.enemy.blunderPressure = maxPressure;
        this.log("Total Intimidation: Red solve instantly maximized enemy blunder pressure!");
      } else {
        this.enemy.blunderPressure = Math.min(
          maxPressure,
          (this.enemy.blunderPressure || 0) + pressureDelta * pressureMult,
        );
      }

      const reactionCat = isSpike
        ? "player_red_solve"
        : evalResult.isFastSolve
          ? "player_crit"
          : "player_hit";

      const enemyId = this.enemy.id || "";
      let reactionQuote = "";
      const catalog =
        typeof ENEMY_DIALOGUE_CATALOG !== "undefined"
          ? ENEMY_DIALOGUE_CATALOG
          : typeof require !== "undefined"
            ? require("./data/enemy_dialogue_catalog.js")
            : null;

      if (catalog) {
        if (
          catalog.bosses &&
          catalog.bosses[enemyId] &&
          catalog.bosses[enemyId][reactionCat] &&
          catalog.bosses[enemyId][reactionCat].length > 0
        ) {
          const pool = catalog.bosses[enemyId][reactionCat];
          reactionQuote = pool[Math.floor(Math.random() * pool.length)];
        } else if (catalog.generic && catalog.generic[reactionCat]) {
          const pool = catalog.generic[reactionCat];
          reactionQuote = pool[Math.floor(Math.random() * pool.length)];
        }
      }

      if (reactionQuote && this.onEnemyReaction) {
        this.onEnemyReaction({
          enemyName: this.enemy.name,
          enemyId: enemyId,
          quote: reactionQuote,
          reactionType: reactionCat,
        });
      }
    }

    let baseDamage = this.player.atk;
    const comboMultiplier = 1.0 + Math.min(10, this.player.combo - 1) * 0.1;
    let finalDamage = Math.round(
      baseDamage * comboMultiplier * evalResult.scoreMultiplier,
    );

    if (this.hasPerk("legendary_all_nighter")) {
      finalDamage = Math.round(finalDamage * 1.5);
    }
    if (this.hasPerk("epic_double_major")) {
      finalDamage = Math.round(finalDamage * 1.2);
    }
    if (
      this.hasPerk("alchemist_catalyst") &&
      this.enemy &&
      this.enemy.statuses &&
      this.enemy.statuses.length > 0
    ) {
      finalDamage = Math.round(finalDamage * 1.3);
    }

    const isEnemySleeping =
      this.enemy &&
      (this.enemy.statuses || []).some((s) => s.type === "SLEEP");
    if (
      isEnemySleeping &&
      setBonuses.some((b) => b.bonus.type === "ANESTHESIOLOGIST_3PC")
    ) {
      finalDamage = Math.round(finalDamage * 2.0);
      this.log("Deep REM Hypnosis: Waking strike dealt a 2.0x Critical Strike!");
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
        finalDamage = Math.round(finalDamage * (1 + amp));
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
      finalDamage = Math.round(finalDamage * 1.2);
      this.log("Chronostatic Drag: +20% damage bonus against Slowed target!");
    }

    if (
      this.hasPerk("anesthesia_propofol") &&
      this.enemy &&
      (this.enemy.statuses || []).some((s) => s.type === "WEAK")
    ) {
      this.healPlayer(8);
      this.applyActionAdvance(this.player, 5);
      this.applyActionDelay(this.enemy, 5);
      this.log("Sedative Feedback: Restored 8 HP and stole 5 AV from Weakened target!");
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
      finalDamage = Math.round(finalDamage * 1.3);
      this.log("Normal Distribution: +30% mid-window bonus damage!");
    }

    if (this.hasPerk("legendary_fibonacci")) {
      const fibStages = [0, 0.1, 0.2, 0.35, 0.55];
      const stageIdx = Math.min(
        fibStages.length - 1,
        Math.max(0, this.player.combo - 1),
      );
      if (fibStages[stageIdx] > 0) {
        finalDamage = Math.round(finalDamage * (1 + fibStages[stageIdx]));
      }
    }

    if (this.hasPerk("stat_monte_carlo") && Math.random() < 0.25) {
      finalDamage = Math.round(finalDamage * 1.5);
      this.applyActionAdvance(this.player, 30);
      this.log(
        "Monte Carlo Engine: Lucky Roll triggered (1.5x DMG & +30% Action Advance)!",
      );
    }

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

    setBonuses.forEach((b) => {
      if (
        b.bonus.type === "CRAMMER_SYNERGY" &&
        this.player.hp / this.player.maxHp <= 0.5
      ) {
        finalDamage = Math.round(finalDamage * 1.45);
      }
      if (b.bonus.type === "SCHOLAR_SYNERGY" && b.bonus.heal) {
        this.healPlayer(b.bonus.heal);
      }
      if (
        b.bonus.type === "ASTRONOMER_SYNERGY" &&
        this.player.totalSolvesCount % 3 === 0
      ) {
        finalDamage = Math.round(finalDamage * 2.0);
        if (this.enemy) {
          this.enemy.shield = Math.max(0, this.enemy.shield - 25);
        }
        this.log(
          "Singularity Collapse: 2.0x Spacetime critical strike and shredded 25 enemy Shield!",
        );
      }
    });

    if (this.player.major === "MED") {
      this.healPlayer(6);
      if (evalResult.isFastSolve) {
        this.healPlayer(6);
        if (this.player.statuses && this.player.statuses.length > 0) {
          const removed = this.player.statuses.shift();
          this.log(`Cellular Mitosis: Purged ${removed.type || "debuff"}!`);
        }
      }
    }

    if (evalResult.isFastSolve) {
      let critMult = 1.0;
      if (this.player.major === "PHYS") critMult += 0.25;
      if (this.hasPerk("logician_truth_table")) critMult += 0.15;
      if (this.hasPerk("rare_highlighter_trio")) critMult += 0.25;
      if (critMult > 1.0) {
        finalDamage = Math.round(finalDamage * critMult);
      }

      this.player.fastSolvesCount += 1;
      this.player.agi = Math.min(5, this.player.agi + 1);

      let advancePct = evalResult.actionAdvancePercent;
      if (this.player.major === "PHYS") {
        advancePct += 25;
        this.log(
          "Quantum Superposition: Relativistic +25% burst and 25% AV warp!",
        );
      }
      if (this.hasPerk("overclock_core")) {
        advancePct += 20;
      }
      setBonuses.forEach((b) => {
        if (b.bonus.type === "OVERCLOCKER_SYNERGY" && b.bonus.extraAdvance) {
          advancePct += b.bonus.extraAdvance;
        }
      });

      this.applyActionAdvance(this.player, advancePct);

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
        this.player.spd += 2;
        this.log("Turing's Oracle: +2 permanent SPD.");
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
        this.player.statuses = [];
        this.healPlayer(12);
        this.log("Centrifuge Filter: Purged all debuffs and restored 12 HP!");
      }
      if (setBonuses.some((b) => b.bonus.type === "ALCHEMIST_SYNERGY")) {
        this.applyDamageTo(this.enemy, 25);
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
      if (setBonuses.some((b) => b.bonus.type === "TOXICOLOGIST_3PC")) {
        this.applyStatus(this.enemy, {
          type: "POISON",
          value: 10,
          duration: 3,
        });
        this.log(`Lethal Toxicity: Inflicted Poison on ${this.enemy.name}!`);
      } else if (
        evalResult.isFastSolve &&
        setBonuses.some((b) => b.bonus.type === "TOXICOLOGIST_2PC") &&
        Math.random() < 0.3
      ) {
        this.applyStatus(this.enemy, {
          type: "POISON",
          value: 8,
          duration: 3,
        });
        this.log(`Corrosive Residue: Inflicted Poison on ${this.enemy.name}!`);
      }

      if (
        evalResult.isFastSolve &&
        setBonuses.some((b) => b.bonus.type === "PHLEBOTOMIST_2PC")
      ) {
        this.applyStatus(this.enemy, {
          type: "BLEED",
          value: 10,
          duration: 3,
          ruptureVal: 8,
        });
        this.log(`Arterial Puncture: Inflicted Bleed on ${this.enemy.name}!`);
      }

      if (
        this.player.combo >= 2 &&
        setBonuses.some((b) => b.bonus.type === "THERMODYNAMICIST_2PC")
      ) {
        const hadBurn = (this.enemy.statuses || []).some(
          (s) => s.type === "BURN",
        );
        if (
          hadBurn &&
          setBonuses.some((b) => b.bonus.type === "THERMODYNAMICIST_3PC")
        ) {
          this.triggerBurnDetonation(this.enemy);
        }
        this.applyStatus(this.enemy, {
          type: "BURN",
          value: 12,
          duration: 2,
          shieldMelt: 15,
        });
        this.log(`Thermal Convection: Ignited ${this.enemy.name} with Burn!`);
      }

      if (evalResult.isFastSolve) {
        const halothane = this.hasPerk("anesthesia_halothane");
        const anesth2pc = setBonuses.some(
          (b) => b.bonus.type === "ANESTHESIOLOGIST_2PC",
        );
        if (
          (halothane && Math.random() < 0.25) ||
          (anesth2pc && Math.random() < 0.3)
        ) {
          this.applyStatus(this.enemy, {
            type: "WEAK",
            value: 0.25,
            duration: 2,
          });
          this.log(
            `Sedative Mist: Inflicted Weak (-25% DMG) on ${this.enemy.name}!`,
          );
        }
      }

      if (
        evalResult.isFastSolve &&
        (this.hasPerk("chrono_hourglass") ||
          setBonuses.some((b) => b.bonus.type === "CHRONOMANCER_2PC"))
      ) {
        this.applyActionDelay(this.enemy, 25);
        this.applyStatus(this.enemy, {
          type: "SLOW",
          value: 0.2,
          duration: 2,
        });
        this.log(
          `Chronostatic Drag: Inflicted Slow on ${this.enemy.name} (+25 AV delay)!`,
        );
      }

      if (this.hasPerk("chrono_pendulum")) {
        const adv = Math.min(40, this.player.combo * 10);
        if (adv > 0) {
          this.applyActionAdvance(this.player, adv);
          this.log(
            `Pendulum Acceleration: Advanced player action by +${adv}% AV!`,
          );
        }
      }

      if (
        (this.hasPerk("chrono_paradox_loop") ||
          setBonuses.some((b) => b.bonus.type === "CHRONOMANCER_3PC")) &&
        this.player.totalSolvesCount > 0 &&
        this.player.totalSolvesCount % 4 === 0
      ) {
        this.applyStatus(this.enemy, {
          type: "STUN",
          duration: 1,
        });
        this.log(
          `Temporal Stasis: 4th solve reached! Inflicted STUN on ${this.enemy.name}!`,
        );
        if (setBonuses.some((b) => b.bonus.type === "CHRONOMANCER_3PC")) {
          this.enemy.shield = 0;
          this.log(
            `Temporal Stasis: Shredded all of ${this.enemy.name}'s shield!`,
          );
        }
      }
    }

    if (this.hasPerk("alchemist_flask")) {
      this.applyStatus(this.enemy, {
        type: "ACID_BURN",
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

    const isLateSolve = rem < totalTime * 0.4;
    if (isLateSolve) {
      const fraction = Math.max(0, rem / (totalTime * 0.4));
      const dudMultiplier = 0.1 + 0.9 * Math.pow(fraction, 1.8);
      finalDamage = Math.max(1, Math.round(finalDamage * dudMultiplier));
    }

    if (evalResult.isFastSolve) {
      if (this.sfx) this.sfx.playFastSolve();
      this.log(
        `Fast Solve: Critical Hit deals ${finalDamage} damage! Combo: x${this.player.combo}!`,
      );
      this.onDamageText(finalDamage, true, "enemy");
    } else {
      if (this.sfx) this.sfx.playCorrect(this.player.combo);
      this.log(
        `Correct Answer: Dealt ${finalDamage} damage. Combo: x${this.player.combo}.`,
      );
      this.onDamageText(finalDamage, false, "enemy");
    }

    const totalLifestealRate =
      typeof PerkDraftingManager !== "undefined"
        ? PerkDraftingManager.calculateTotalLifesteal(this.player.ownedPerks)
        : 0;
    const effectiveLifesteal = Math.min(1.0, totalLifestealRate);
    if (effectiveLifesteal > 0 && finalDamage > 0) {
      const rawHeal = Math.max(1, Math.round(finalDamage * effectiveLifesteal));
      const missingHp = this.player.maxHp - this.player.hp;
      this.healPlayer(rawHeal);
      this.log(
        `Drain: Restored ${rawHeal} HP (${Math.round(effectiveLifesteal * 100)}% lifesteal).`,
      );
      if (
        rawHeal > missingHp &&
        setBonuses.some((b) => b.bonus.type === "HEMATOLOGIST_SYNERGY")
      ) {
        const excessHeal = rawHeal - missingHp;
        const addedShield = Math.min(30 - this.player.shield, excessHeal);
        if (addedShield > 0) {
          this.player.shield += addedShield;
          this.log(
            `Complete Hemodialysis: Converted ${addedShield} overheal into Shield.`,
          );
        }
      }
    }

    this.onPlayerSpellCast({
      equation: `${this.currentProblem.prompt} = ${this.currentProblem.correctAnswer}`,
      isCrit: evalResult.isFastSolve,
      damage: finalDamage,
      major: this.major,
      isLateSolve: isLateSolve,
    });

    this.applyDamageTo(this.enemy, finalDamage);

    const baseInterval = this.calculateBaseAv(this.player.spd);
    this.player.currentAv += baseInterval;
    this.playerActionCount++;

    const pacing = this.animationPacing || "full";
    let postTurnDelay = 950;
    if (isLateSolve) postTurnDelay = 1250;
    if (evalResult.isFastSolve) postTurnDelay += 100;
    if (pacing === "reduced") postTurnDelay = 450;
    else if (pacing === "off") postTurnDelay = 0;

    if (this.isSync || postTurnDelay === 0) {
      this.finishPlayerTurn();
    } else {
      setTimeout(() => {
        this.finishPlayerTurn();
      }, postTurnDelay);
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
    const isDangerZone = rem <= totalTime * 0.25;
    let selfDamage = 0;

    const promptText =
      (this.currentProblem && this.currentProblem.prompt) || "question";

    if (isDangerZone) {
      selfDamage = 10;
      this.applyDamageTo(this.player, selfDamage);
      this.onDamageText(selfDamage, false, "player");
      this.log(
        `Panic mistake in the danger zone on ${promptText}! Wand backfired for ${selfDamage} damage.`,
      );
    } else {
      this.log(
        `Mistake on ${promptText}. Action lost. Combo and Agility reset.`,
      );
    }

    this.onDamageText("MISS", false, "enemy");
    this.onPlayerBlunder({
      reason: "WRONG",
      isDangerZone: isDangerZone,
      selfDamage: selfDamage,
    });

    this.player.combo = 0;
    this.player.agi = 0;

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

    const pacing = this.animationPacing || "full";
    const postTurnDelay =
      pacing === "off" ? 0 : pacing === "reduced" ? 200 : 500;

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

    const selfDamage = 10;
    this.applyDamageTo(this.player, selfDamage);
    this.onDamageText(selfDamage, false, "player");
    this.onDamageText("TIMEOUT", false, "player");
    this.onPlayerBlunder({
      reason: "TIMEOUT",
      isDangerZone: true,
      selfDamage: selfDamage,
    });

    this.log(
      `Time expired on ${this.currentProblem ? this.currentProblem.prompt : "question"}. Overloaded spell backfired for ${selfDamage} damage!`,
    );

    this.player.combo = 0;
    this.player.agi = 0;

    const baseInterval = this.calculateBaseAv(this.player.spd);
    this.player.currentAv += baseInterval;
    this.playerActionCount++;

    const pacing = this.animationPacing || "full";
    const postTurnDelay =
      pacing === "off" ? 0 : pacing === "reduced" ? 200 : 500;

    if (this.isSync || postTurnDelay === 0) {
      this.finishPlayerTurn();
    } else {
      setTimeout(() => {
        this.finishPlayerTurn();
      }, postTurnDelay);
    }
  }

  finishPlayerTurn() {
    this.currentProblem = null;
    this.clearTurnCountdown();
    this.state = "IN_COMBAT";
    this.notifyState();

    if (this.enemy.hp <= 0) {
      this.handleVictory();
    } else {
      this.stepTimeline();
    }
  }

  executeEnemyTurn() {
    if (this.state !== "IN_COMBAT" || !this.enemy || this.enemy.hp <= 0) {
      return;
    }

    this.processStatuses(this.enemy, this.enemy.name);
    if (this.enemy.hp <= 0) {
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
      this.applyDamageTo(this.enemy, bleedSt.ruptureVal);
      this.log(
        `Arterial Rupture: ${this.enemy.name} took ${bleedSt.ruptureVal} rupture damage upon acting!`,
      );
      this.onDamageText(bleedSt.ruptureVal, false, "enemy");
      if (this.enemy.hp <= 0) {
        this.handleVictory();
        return;
      }
    }

    const intent = this.enemy.currentIntent;
    if (!intent) {
      this.finishEnemyTurn();
      return;
    }

    const spell = this.generateEnemyEquationSpell();

    const pacing = this.animationPacing || "full";
    let enemySpeechMs = 1500;
    let spellFlightMs = 450;
    if (pacing === "reduced") {
      enemySpeechMs = 500;
      spellFlightMs = 200;
    } else if (pacing === "off") {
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
      });
    }

    let attackDuration = 880;
    const isPhysicalRush =
      this.enemy.assetKey &&
      (this.enemy.assetKey.includes("jock") ||
        this.enemy.assetKey.includes("slacker")) &&
      (intent.attackStyle === "MELEE" ||
        (intent.label && intent.label.toLowerCase().includes("tackle")));

    if (spell.isBlunder && spell.blunderType !== "BACKFIRE") {
      attackDuration = 1180;
    } else if (isPhysicalRush) {
      attackDuration = 820;
    }
    if (pacing === "reduced") attackDuration = 400;
    else if (pacing === "off") attackDuration = 0;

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
  }

  finishEnemyTurn() {
    if (!this.enemy) return;
    let effectiveSpd = this.enemy.spd;
    const setBonuses =
      typeof PerkDraftingManager !== "undefined" &&
      this.player &&
      this.player.ownedPerks
        ? PerkDraftingManager.getActiveSetBonuses(this.player.ownedPerks)
        : [];
    if ((this.enemy.statuses || []).some((s) => s.type === "SLOW")) {
      effectiveSpd = Math.max(10, Math.round(effectiveSpd * 0.8));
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

    this.rollEnemyIntent();
    this.notifyState();

    if (this.player.hp <= 0) {
      this.handleDefeat();
    } else {
      this.stepTimeline();
    }
  }

  generateProceduralEnemyEquation(tier, isBlunder, realm) {
    let spellText = "";
    if (realm === "NETHERCORE") {
      if (tier === "NIGHTMARE") {
        const roll = Math.floor(Math.random() * 4);
        if (roll === 0) {
          const a = Math.floor(Math.random() * 128) + 16;
          const b = Math.floor(Math.random() * 15) + 1;
          const res = ((a << 2) ^ b) & 0xffff;
          const hexA = a.toString(16).toUpperCase();
          const hexB = b.toString(16).toUpperCase();
          const hexRes = res.toString(16).toUpperCase();
          if (isBlunder) {
            spellText = `MOV EAX, 0x${hexA}; SHL EAX, 2; XOR EAX, 0x${hexB} ⇒ GPF?! 0xDEADBEEF!`;
          } else {
            spellText = `MOV EAX, 0x${hexA}; SHL EAX, 2; XOR EAX, 0x${hexB} ⇒ EAX = 0x${hexRes}!`;
          }
        } else if (roll === 1) {
          const state = Math.random() < 0.5 ? "|0⟩" : "|1⟩";
          if (isBlunder) {
            spellText = `H${state} ⊗ Pauli_X ⇒ Decoherence?! State = null!`;
          } else {
            spellText = `H${state} ⊗ Pauli_X ⇒ (|01⟩ + |11⟩)/√2 (State Coherent)!`;
          }
        } else if (roll === 2) {
          const c1 = Math.floor(Math.random() * 4) + 2;
          const c2 = Math.floor(Math.random() * 4) + 2;
          const res = c1 + c2;
          if (isBlunder) {
            spellText = `(λm.λn.λf.λx.m f (n f x)) c${c1} c${c2} ⇒ Stack Overflow?!`;
          } else {
            spellText = `(λm.λn.λf.λx.m f (n f x)) c${c1} c${c2} ⇒ c${res} (Church Numerals)!`;
          }
        } else {
          const nList = [256, 512, 1024, 2048];
          const n = nList[Math.floor(Math.random() * nList.length)];
          const bits = Math.round(Math.log2(n));
          if (isBlunder) {
            spellText = `H(X) = log₂(N)[N=${n}] ⇒ Entropy < 0?! Second Law violation!`;
          } else {
            spellText = `H(X) = log₂(N)[N=${n}] = ${bits}.00 bits/symbol!`;
          }
        }
      } else if (tier === "HARD") {
        const roll = Math.floor(Math.random() * 4);
        if (roll === 0) {
          const bases = [3, 5, 7];
          const exps = [3, 4];
          const mods = [11, 13, 17, 19];
          const base = bases[Math.floor(Math.random() * bases.length)];
          const exp = exps[Math.floor(Math.random() * exps.length)];
          const mod = mods[Math.floor(Math.random() * mods.length)];
          const res = Math.pow(base, exp) % mod;
          if (isBlunder) {
            spellText = `(${base}^${exp}) mod ${mod} = 0?! Coprime factor collapse!`;
          } else {
            spellText = `(${base}^${exp}) mod ${mod} = ${res}! Key authenticated!`;
          }
        } else if (roll === 1) {
          const a = Math.floor(Math.random() * 240) + 10;
          const b = Math.floor(Math.random() * 240) + 10;
          const res = (~a | ~b) & 0xff;
          const hexA = a.toString(16).toUpperCase().padStart(2, "0");
          const hexB = b.toString(16).toUpperCase().padStart(2, "0");
          const hexRes = res.toString(16).toUpperCase().padStart(2, "0");
          if (isBlunder) {
            spellText = `¬(0x${hexA} ∧ 0x${hexB}) = 0x00?! Logic gate array fried!`;
          } else {
            spellText = `¬(0x${hexA} ∧ 0x${hexB}) ≡ 0x${hexRes} (De Morgan verified)!`;
          }
        } else if (roll === 2) {
          const d = Math.floor(Math.random() * 250) + 5;
          const crc = ((d << 8) ^ 0x1021) & 0xffff;
          const hexD = d.toString(16).toUpperCase().padStart(2, "0");
          const hexCrc = crc.toString(16).toUpperCase().padStart(4, "0");
          if (isBlunder) {
            spellText = `CRC16(0x${hexD}, 0x1021) mismatch?! Frame corrupted at 0x${hexD}!`;
          } else {
            spellText = `CRC16(0x${hexD}, 0x1021) = 0x${hexCrc} [Frame Valid]!`;
          }
        } else {
          const val = Math.floor(Math.random() * 60000) + 1000;
          const res = (val & 0x0f00) >> 8;
          const hexVal = val.toString(16).toUpperCase().padStart(4, "0");
          const hexRes = res.toString(16).toUpperCase().padStart(2, "0");
          if (isBlunder) {
            spellText = `(0x${hexVal} & 0x0F00) >> 8 = 0xFF?! Bus alignment fault!`;
          } else {
            spellText = `(0x${hexVal} & 0x0F00) >> 8 = 0x${hexRes} (${res})!`;
          }
        }
      } else if (tier === "MEDIUM") {
        const roll = Math.floor(Math.random() * 4);
        if (roll === 0) {
          const val = Math.floor(Math.random() * 240) + 10;
          const res = ~val & 0xff;
          const hexVal = val.toString(16).toUpperCase().padStart(2, "0");
          const hexRes = res.toString(16).toUpperCase().padStart(2, "0");
          if (isBlunder) {
            spellText = `~0x${hexVal} & 0xFF = -0?! Sign bit inverted!`;
          } else {
            spellText = `~0x${hexVal} & 0xFF = 0x${hexRes} (${res})!`;
          }
        } else if (roll === 1) {
          const val = Math.floor(Math.random() * 255) + 1;
          const count = val.toString(2).split("1").length - 1;
          const hexVal = val.toString(16).toUpperCase().padStart(2, "0");
          if (isBlunder) {
            spellText = `popcount(0x${hexVal}) = NaN?! Bit cascade failure!`;
          } else {
            spellText = `popcount(0x${hexVal}) = ${count} bits active!`;
          }
        } else if (roll === 2) {
          const hi = Math.floor(Math.random() * 14) + 1;
          const lo = Math.floor(Math.random() * 14) + 1;
          const packed = (hi << 4) | lo;
          const hexHi = hi.toString(16).toUpperCase();
          const hexLo = lo.toString(16).toUpperCase();
          const hexPacked = packed.toString(16).toUpperCase().padStart(2, "0");
          if (isBlunder) {
            spellText = `(0x${hexHi} << 4) | 0x${hexLo} = 0x00?! Nibble pack collision!`;
          } else {
            spellText = `(0x${hexHi} << 4) | 0x${hexLo} = 0x${hexPacked} (${packed})!`;
          }
        } else {
          const a = Math.floor(Math.random() * 14) + 1;
          const b = Math.floor(Math.random() * 14) + 1;
          const res = ~(a & b) & 0x0f;
          const binA = a.toString(2).padStart(4, "0");
          const binB = b.toString(2).padStart(4, "0");
          const binRes = res.toString(2).padStart(4, "0");
          if (isBlunder) {
            spellText = `0b${binA} NAND 0b${binB} = 0b1111?! Voltage sag!`;
          } else {
            spellText = `0b${binA} NAND 0b${binB} = 0b${binRes}!`;
          }
        }
      } else {
        const roll = Math.floor(Math.random() * 4);
        if (roll === 0) {
          const a = Math.floor(Math.random() * 12) + 4;
          const b = Math.floor(Math.random() * 12) + 4;
          const op = Math.random() < 0.5 ? "&" : "|";
          const res = op === "&" ? a & b : a | b;
          const binA = a.toString(2).padStart(4, "0");
          const binB = b.toString(2).padStart(4, "0");
          const binRes = res.toString(2).padStart(4, "0");
          if (isBlunder) {
            spellText = `0b${binA} ${op} 0b${binB} = 0b1111?! Parity bit corrupted!`;
          } else {
            spellText = `0b${binA} ${op} 0b${binB} = 0b${binRes} (${res})!`;
          }
        } else if (roll === 1) {
          const a = Math.floor(Math.random() * 180) + 20;
          const b = Math.floor(Math.random() * 80) + 10;
          const res = a + b;
          const hexA = a.toString(16).toUpperCase().padStart(2, "0");
          const hexB = b.toString(16).toUpperCase().padStart(2, "0");
          const hexRes = res.toString(16).toUpperCase();
          if (isBlunder) {
            spellText = `0x${hexA} + 0x${hexB} = 0xZZ?! Hex overflow!`;
          } else {
            spellText = `0x${hexA} + 0x${hexB} = 0x${hexRes} (${res})!`;
          }
        } else if (roll === 2) {
          const a = Math.floor(Math.random() * 7) + 1;
          const shift = Math.floor(Math.random() * 3) + 1;
          const c = Math.floor(Math.random() * 8) + 1;
          const res = (a << shift) + c;
          const binA = a.toString(2).padStart(4, "0");
          if (isBlunder) {
            spellText = `(0b${binA} << ${shift + 8}) = -1?! Register underflow!`;
          } else {
            spellText = `(0b${binA} << ${shift}) + ${c} = ${res} (0x${res.toString(16).toUpperCase()})!`;
          }
        } else {
          const a = Math.floor(Math.random() * 14) + 1;
          const b = Math.floor(Math.random() * 14) + 1;
          const res = a ^ b;
          const binA = a.toString(2).padStart(4, "0");
          const binB = b.toString(2).padStart(4, "0");
          const binRes = res.toString(2).padStart(4, "0");
          if (isBlunder) {
            spellText = `0b${binA} ^ 0b${binB} = 0b0000?! Inverter fuse blown!`;
          } else {
            spellText = `0b${binA} ^ 0b${binB} = 0b${binRes} (${res})!`;
          }
        }
      }
      return spellText;
    }

    if (tier === "NIGHTMARE") {
      const roll = Math.floor(Math.random() * 4);
      if (roll === 0) {
        const u = Math.floor(Math.random() * 3) + 2;
        const k = Math.floor(Math.random() * 3) + 1;
        const a = 2 * k;
        const b = Math.floor(Math.random() * 3) + 1;
        const correctVal = k * u * u - b * u;
        if (isBlunder) {
          spellText = `∫₀^${u} (${a}x - ${b})dx = -${Math.abs(correctVal) + 23}?! Diverges!`;
        } else {
          spellText = `∫₀^${u} (${a}x - ${b})dx = ${correctVal}!`;
        }
      } else if (roll === 1) {
        const a = Math.floor(Math.random() * 4) + 2;
        const b = Math.floor(Math.random() * 4) + 2;
        const c = Math.floor(Math.random() * 4) + 2;
        const correctVal = 2 * a + 2 * b + 2 * c;
        if (isBlunder) {
          spellText = `∇ · (${a}x²î + ${b}y²ĵ + ${c}z²k̂) = ∞?! Divergence!`;
        } else {
          spellText = `∇ · (${a}x²î + ${b}y²ĵ + ${c}z²k̂)|_{(1,1,1)} = ${correctVal}!`;
        }
      } else if (roll === 2) {
        const a = Math.floor(Math.random() * 4) + 2;
        const b = Math.floor(Math.random() * 4) + 2;
        if (isBlunder) {
          spellText = `∮_C (${a}y dx - ${b}x dy) = 0/0?! Singular vortex!`;
        } else {
          spellText = `∮_C (${a}y dx - ${b}x dy) = -${a + b}π!`;
        }
      } else {
        const a = Math.floor(Math.random() * 5) + 3;
        const b = Math.floor(Math.random() * 3) + 2;
        const val = -1 + a * a * b;
        if (isBlunder) {
          spellText = `e^{iπ} + ${a}² × ${b} = +1?! Euler sign rupture!`;
        } else {
          spellText = `e^{iπ} + ${a}² × ${b} = ${val}!`;
        }
      }
    } else if (tier === "HARD") {
      const roll = Math.floor(Math.random() * 4);
      if (roll === 0) {
        const a = Math.floor(Math.random() * 3) + 2;
        const b = Math.floor(Math.random() * 3) + 2;
        const c = Math.floor(Math.random() * 5) + 3;
        const x = 2;
        const correctVal = 3 * a * x * x - 2 * b * x + c;
        if (isBlunder) {
          spellText = `d/dx(${a}x³ - ${b}x² + ${c}x)|_{x=2} = 0?! Cuspidal!`;
        } else {
          spellText = `d/dx(${a}x³ - ${b}x² + ${c}x)|_{x=2} = ${correctVal}!`;
        }
      } else if (roll === 1) {
        const n = Math.floor(Math.random() * 2) + 3;
        const a = Math.floor(Math.random() * 3) + 1;
        const b = Math.floor(Math.random() * 3) + 1;
        const correctVal = a * ((n * (n + 1)) / 2) + b * n;
        if (isBlunder) {
          spellText = `∑_{k=1}^${n} (${a}k + ${b}) = -${correctVal + 19}?!`;
        } else {
          spellText = `∑_{k=1}^${n} (${a}k + ${b}) = ${correctVal}!`;
        }
      } else if (roll === 2) {
        const a = Math.floor(Math.random() * 4) + 2;
        const b = Math.floor(Math.random() * 3) + 1;
        const c = Math.floor(Math.random() * 3) + 1;
        const d = Math.floor(Math.random() * 4) + 2;
        const k = Math.floor(Math.random() * 3) + 2;
        const correctVal = a * d - b * c + k * k;
        if (isBlunder) {
          spellText = `det([${a} ${b}; ${c} ${d}]) + ${k}² = Singular?!`;
        } else {
          spellText = `det([${a} ${b}; ${c} ${d}]) + ${k}² = ${correctVal}!`;
        }
      } else {
        const b = Math.floor(Math.random() * 2) + 2;
        const k = Math.floor(Math.random() * 3) + 2;
        const a = b * k;
        const c = Math.floor(Math.random() * 3) + 2;
        const correctVal = k + c * c;
        if (isBlunder) {
          spellText = `lim[x→0](sin(${a}x)/${b}x) + ${c}² = undefined?!`;
        } else {
          spellText = `lim[x→0](sin(${a}x)/${b}x) + ${c}² = ${correctVal}!`;
        }
      }
    } else if (tier === "MEDIUM") {
      const roll = Math.floor(Math.random() * 4);
      if (roll === 0) {
        const roots = [16, 25, 36, 49, 64, 81, 100, 121, 144];
        const sq = roots[Math.floor(Math.random() * roots.length)];
        const root = Math.round(Math.sqrt(sq));
        const a = Math.floor(Math.random() * 3) + 2;
        const b = Math.floor(Math.random() * 3) + 1;
        const c = Math.floor(Math.random() * 6) + 2;
        const correctVal = root + a * a * b - c;
        if (isBlunder) {
          spellText = `√(-${sq}) + ${a}² × ${b} - ${c} = NaN?! Domain err!`;
        } else {
          spellText = `√(${sq}) + ${a}² × ${b} - ${c} = ${correctVal}!`;
        }
      } else if (roll === 1) {
        const pows = [8, 16, 32, 64, 128];
        const pow = pows[Math.floor(Math.random() * pows.length)];
        const logVal = Math.round(Math.log2(pow));
        const a = Math.floor(Math.random() * 4) + 2;
        const b = Math.floor(Math.random() * 4) + 2;
        const correctVal = logVal + a * b;
        if (isBlunder) {
          spellText = `log₂(-${pow}) + ${a} × ${b} = 0?! Domain err!`;
        } else {
          spellText = `log₂(${pow}) + ${a} × ${b} = ${correctVal}!`;
        }
      } else if (roll === 2) {
        const pairs = [
          [4, 2, 12],
          [5, 3, 20],
          [6, 4, 30],
          [4, 3, 4],
        ];
        const p = pairs[Math.floor(Math.random() * pairs.length)];
        const a = p[0];
        const b = p[1];
        const factRatio = p[2];
        const c = Math.floor(Math.random() * 4) + 2;
        const correctVal = factRatio + c * c;
        if (isBlunder) {
          spellText = `(${a}! ÷ ${b}!) + ${c}² = ${correctVal + 17}?!`;
        } else {
          spellText = `(${a}! ÷ ${b}!) + ${c}² = ${correctVal}!`;
        }
      } else {
        const a = Math.floor(Math.random() * 3) + 3;
        const c = 2;
        const b = a * a * a - 10 * c;
        const correctVal = 10;
        if (isBlunder) {
          spellText = `(${a}³ - ${b}) ÷ ${c} = -14?!`;
        } else {
          spellText = `(${a}³ - ${b}) ÷ ${c} = ${correctVal}!`;
        }
      }
    } else {
      const roll = Math.floor(Math.random() * 4);
      if (roll === 0) {
        const a = Math.floor(Math.random() * 12) + 3;
        const b = Math.floor(Math.random() * 6) + 2;
        const c = Math.floor(Math.random() * 15) + 3;
        const correctVal = a * b - c;
        if (isBlunder) {
          spellText = `(${a} × ${b}) - ${c} = ${correctVal + 9}?!`;
        } else {
          spellText = `(${a} × ${b}) - ${c} = ${correctVal}!`;
        }
      } else if (roll === 1) {
        const a = Math.floor(Math.random() * 8) + 2;
        const b = Math.floor(Math.random() * 8) + 2;
        const c = Math.floor(Math.random() * 4) + 2;
        const d = Math.floor(Math.random() * 10) + 2;
        const correctVal = (a + b) * c - d;
        if (isBlunder) {
          spellText = `(${a} + ${b}) × ${c} - ${d} = ${correctVal - 8}?!`;
        } else {
          spellText = `(${a} + ${b}) × ${c} - ${d} = ${correctVal}!`;
        }
      } else if (roll === 2) {
        const a = Math.floor(Math.random() * 6) + 3;
        const b = Math.floor(Math.random() * 4) + 2;
        const c = Math.floor(Math.random() * 5) + 2;
        const d = Math.floor(Math.random() * 4) + 2;
        const correctVal = a + c * d;
        if (isBlunder) {
          spellText = `(${a * b} ÷ ${b}) + ${c} × ${d} = ${correctVal + 14}?!`;
        } else {
          spellText = `(${a * b} ÷ ${b}) + ${c} × ${d} = ${correctVal}!`;
        }
      } else {
        const a = Math.floor(Math.random() * 5) + 3;
        const b = Math.floor(Math.random() * 6) + 2;
        const c = Math.floor(Math.random() * 8) + 2;
        const correctVal = a * a - b + c;
        if (isBlunder) {
          spellText = `(${a}² - ${b}) + ${c} = ${correctVal + 12}?!`;
        } else {
          spellText = `(${a}² - ${b}) + ${c} = ${correctVal}!`;
        }
      }
    }
    return spellText;
  }

  generateEnemyEquationSpell() {
    let baseRate = 0.05;
    let baseCap = 0.30;
    let maxCap = 0.50;

    if (this.enemy.isBoss) {
      baseRate = 0.01;
      baseCap = 0.15;
      maxCap = 0.30;
      if (this.hasPerk("intimidation_prestige")) {
        baseRate += 0.08;
      }
    } else if (this.enemy.isMiniBoss) {
      baseRate = 0.02;
      baseCap = 0.25;
      maxCap = 0.40;
      if (this.hasPerk("intimidation_presence")) {
        baseRate += 0.1;
      }
    } else {
      if (this.enemy.tier === "MEDIUM") {
        baseRate = 0.08;
      } else if (
        this.enemy.tier === "HARD" ||
        this.enemy.tier === "NIGHTMARE"
      ) {
        baseRate = 0.05;
      }
      if (this.hasPerk("intimidation_stare")) {
        baseRate += 0.12;
      }
    }

    if (this.hasPerk("stat_loaded_die")) {
      baseRate += 0.1;
      baseCap += 0.05;
    }
    if (this.hasPerk("epic_socratic_paradox")) {
      baseRate += 0.1;
      baseCap += 0.05;
    }

    const setBonuses =
      typeof PerkDraftingManager !== "undefined"
        ? PerkDraftingManager.getActiveSetBonuses(this.player.ownedPerks)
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

    const redChance = this.enemy.isBoss
      ? 0.3
      : this.enemy.isMiniBoss
        ? 0.25
        : 0.2;
    const isRedEquation = Math.random() < redChance;

    if (isRedEquation) {
      blunderChance += 0.15;
    }

    this.enemy.currentBlunderRate = blunderChance;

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
    if (isBlunder) {
      outcomeType = isBackfire ? "self_damage" : "dud";
    } else if (isEnemyCrit) {
      outcomeType = "crit";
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
        "F = dp/dt = m(d²r/dt²) ⇒ G(M₁M₂)/r² = 9.81 m/s²!",
        "∫₀⁴ (3t² - 2t)dt = 48! Fluxion resolved!",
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
        "R_μν - 1/2 R g_μν + Λ g_μν = (8πG/c⁴) T_μν ⇒ E = mc²!",
        "t' = t / √(1 - v²/c²) ⇒ Time Dilation γ = 2.50!",
      ];
      const blunders = [
        "v > c?! Tachyonic imaginary mass singularity!",
        "E = mc² ⇒ m = 0/0?! Spacetime rip!",
      ];
      equationStr = isBlunder
        ? blunders[Math.floor(Math.random() * blunders.length)]
        : solves[Math.floor(Math.random() * solves.length)];
    } else if (
      enemyId === "boss_pythagoras" ||
      enemyId === "pop_quiz_terror"
    ) {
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
    } else {
      equationStr = this.generateProceduralEnemyEquation(
        tier,
        isBlunder,
        realm,
      );
    }

    let quoteStr = "";
    const catalog =
      typeof ENEMY_DIALOGUE_CATALOG !== "undefined"
        ? ENEMY_DIALOGUE_CATALOG
        : typeof require !== "undefined"
          ? require("./data/enemy_dialogue_catalog.js")
          : null;

    if (catalog) {
      if (
        catalog.bosses &&
        catalog.bosses[enemyId] &&
        catalog.bosses[enemyId][outcomeType] &&
        catalog.bosses[enemyId][outcomeType].length > 0
      ) {
        const pool = catalog.bosses[enemyId][outcomeType];
        quoteStr = pool[Math.floor(Math.random() * pool.length)];
      } else if (catalog.generic && catalog.generic[outcomeType]) {
        const pool = catalog.generic[outcomeType];
        quoteStr = pool[Math.floor(Math.random() * pool.length)];
      }
    }

    if (!quoteStr) {
      if (outcomeType === "self_damage") quoteStr = "Backfire! *boom*";
      else if (outcomeType === "dud") quoteStr = "Dud! *cough*";
      else if (outcomeType === "crit") quoteStr = "CRITICAL CALCULATION!";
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
    const spell = precomputedSpell || this.generateEnemyEquationSpell();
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

      const setBonuses =
        typeof PerkDraftingManager !== "undefined"
          ? PerkDraftingManager.getActiveSetBonuses(this.player.ownedPerks)
          : [];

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
        this.applyDamageTo(this.enemy, 30);
        this.log(
          `Hemorrhagic Shock: ${this.enemy.name} blundered while bleeding and suffered 30 rupture true damage!`,
        );
        this.onDamageText(30, true, "enemy");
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
        this.applyDamageTo(this.enemy, backfireSelfDamage);
        this.log(
          `${this.enemy.name} suffered a catastrophic blunder! The spell backfired for ${backfireSelfDamage} self-damage and caused a stumble (+${avPenalty} AV delay)!`,
        );
        this.onDamageText(`+${avPenalty} AV`, false, "enemy");
        this.onDamageText(backfireSelfDamage, false, "enemy");

        if (isStatSynergy) {
          this.applyActionAdvance(this.player, 100);
          this.log("Law of Large Numbers: Instant player turn triggered!");
        }
      }
    }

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
      label: intent.label,
      intentType: intent.type,
      attackStyle:
        intent.attackStyle ||
        (intent.label && intent.label.toLowerCase().includes("tackle")
          ? "MELEE"
          : "RANGED"),
      selfDamage: backfireSelfDamage,
    });

    if (isBackfire) {
      return;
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
      const delayVal = spell.isBlunder
        ? Math.max(5, Math.round(intent.value * 0.4))
        : intent.value;
      this.applyActionDelay(this.player, delayVal);
      if (spell.isBlunder) {
        this.log(
          `${this.enemy.name} fumbled the calculation! Delayed player by only ${delayVal} AV.`,
        );
      } else {
        this.log(
          `${this.enemy.name} used ${intent.label}: Delayed player action by ${delayVal} AV.`,
        );
      }
      return;
    }

    if (intent.type === "DEBUFF_POISON") {
      const dur = spell.isBlunder ? 1 : intent.duration || 3;
      this.applyStatus(this.player, {
        type: "POISON",
        value: intent.value,
        duration: dur,
      });
      if (spell.isBlunder) {
        this.log(
          `${this.enemy.name} fumbled the formula! Poison duration reduced to 1 turn.`,
        );
      } else {
        this.log(
          `${this.enemy.name} used ${intent.label}: Inflicted Poison on player.`,
        );
      }
      return;
    }

    let baseValue = intent.value || this.enemy.atk;
    let rawDamage = Math.max(1, Math.round(baseValue * spell.damageMod));
    if (isEnemyCrit) {
      rawDamage = Math.round(rawDamage * 1.4);
    }
    if ((this.enemy.statuses || []).some((s) => s.type === "WEAK")) {
      rawDamage = Math.max(1, Math.round(rawDamage * 0.75));
      this.log(`${this.enemy.name}'s attack power is weakened by -25%!`);
    }

    let dodgeRate = this.player.agi * 0.06;
    if (this.hasPerk("rare_anti_glare_screen")) {
      dodgeRate += 0.08;
    }
    const setBonuses =
      typeof PerkDraftingManager !== "undefined"
        ? PerkDraftingManager.getActiveSetBonuses(this.player.ownedPerks)
        : [];

    setBonuses.forEach((b) => {
      if (
        b.bonus.type === "CRAMMER_SYNERGY" &&
        this.player.hp / this.player.maxHp <= 0.5
      ) {
        dodgeRate += b.bonus.dodgeBoost || 0.15;
      }
    });

    dodgeRate = Math.min(0.55, dodgeRate);

    if (Math.random() < dodgeRate) {
      if (this.sfx) this.sfx.playDodge();
      this.log(`Dodged: ${this.enemy.name}'s ${intent.label} missed cleanly!`);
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

    if (this.sfx) {
      this.sfx.playEnemyAttack();
      this.sfx.playPlayerHurt();
    }
    this.onDamageText(rawDamage, isEnemyCrit, "player");

    this.applyDamageTo(this.player, rawDamage);

    if (intent.debuff === "SLOW") {
      this.applyActionDelay(this.player, intent.debuffVal || 20);
      this.log(
        `Strict grading delayed player action by ${intent.debuffVal || 20} AV.`,
      );
    }
    if (intent.type === "ATTACK_POISON") {
      this.applyStatus(this.player, {
        type: "POISON",
        value: intent.debuffVal || 8,
        duration: intent.duration || 2,
      });
    }
  }

  applyDamageTo(target, amount) {
    const prevShield = target.shield;
    let unblocked = amount;
    if (target.shield > 0) {
      if (target.shield >= unblocked) {
        target.shield -= unblocked;
        unblocked = 0;
      } else {
        unblocked -= target.shield;
        target.shield = 0;
      }
    }

    if (target === this.enemy && prevShield > 0 && target.shield === 0) {
      const setBonuses =
        typeof PerkDraftingManager !== "undefined" &&
        this.player &&
        this.player.ownedPerks
          ? PerkDraftingManager.getActiveSetBonuses(this.player.ownedPerks)
          : [];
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

    if (unblocked > 0) {
      target.hp = Math.max(0, target.hp - unblocked);
      const sleepIndex = (target.statuses || []).findIndex(
        (s) => s.type === "SLEEP",
      );
      if (sleepIndex !== -1) {
        target.statuses.splice(sleepIndex, 1);
        this.log(`${target.name} woke up from damage!`);
      }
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
        this.player.hp = 1;
        this.player.shield += 40;
        this.applyActionAdvance(this.player, 100);
        this.log(
          "Epinephrine Auto-Injector: Lethal blow prevented! Survived at 1 HP with 40 Shield and immediate turn!",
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
  }

  healPlayer(amount) {
    if (!amount || amount <= 0) return;
    const prev = this.player.hp;
    this.player.hp = Math.min(this.player.maxHp, this.player.hp + amount);
    const diff = this.player.hp - prev;
    if (diff > 0) {
      this.onDamageText(`+${diff}`, false, "player", "HEAL");
    }
  }

  applyActionAdvance(target, percent) {
    const baseInterval = this.calculateBaseAv(target.spd);
    const reduction = baseInterval * (percent / 100);
    target.currentAv = Math.max(0, target.currentAv - reduction);
  }

  applyActionDelay(target, avAmount) {
    target.currentAv += avAmount;
  }

  applyStatus(target, statusObj) {
    target.statuses.push({ ...statusObj });
  }

  triggerBurnDetonation(target) {
    if (!target) return;
    const dmg = 35;
    this.applyDamageTo(target, dmg);
    this.applyActionDelay(target, 20);
    this.log("Thermal Runaway: Burn detonated for " + dmg + " damage and delayed target by +20 AV!");
    this.onDamageText(dmg, true, target === this.player ? "player" : "enemy");
  }

  processStatuses(target, targetName) {
    if (!target || !target.statuses) return;
    const isTargetEnemy = target === this.enemy;
    const setBonuses =
      typeof PerkDraftingManager !== "undefined" && this.player && this.player.ownedPerks
        ? PerkDraftingManager.getActiveSetBonuses(this.player.ownedPerks)
        : [];
    const remaining = [];
    target.statuses.forEach((st) => {
      if (st.type === "POISON") {
        target.hp = Math.max(0, target.hp - st.value);
        this.log(`${targetName} took ${st.value} Poison damage.`);
        st.duration -= 1;
        if (st.duration > 0) {
          remaining.push(st);
        }
      } else if (st.type === "BLEED") {
        let dmg = st.value || 10;
        if (isTargetEnemy) {
          const phlebo3pc = setBonuses.find((b) => b.bonus.type === "PHLEBOTOMIST_3PC");
          if (phlebo3pc) {
            const scaling = 1 + (this.player.combo || 0) * 0.15;
            dmg = Math.round(dmg * scaling);
          }
        }
        target.hp = Math.max(0, target.hp - dmg);
        this.log(`${targetName} took ${dmg} Bleed damage.`);
        st.duration -= 1;
        if (st.duration > 0) {
          remaining.push(st);
        }
      } else if (st.type === "BURN") {
        const dmg = st.value || 12;
        target.hp = Math.max(0, target.hp - dmg);
        if (st.shieldMelt && target.shield > 0) {
          const melted = Math.min(target.shield, st.shieldMelt);
          target.shield -= melted;
          this.log(`Thermal Convection: Melted ${melted} of ${targetName}'s shield!`);
        }
        this.log(`${targetName} took ${dmg} Burn damage.`);
        st.duration -= 1;
        if (st.duration > 0) {
          remaining.push(st);
        } else {
          if (isTargetEnemy && setBonuses.some((b) => b.bonus.type === "THERMODYNAMICIST_3PC")) {
            this.triggerBurnDetonation(target);
          }
        }
      } else if (st.type === "SLEEP") {
        st.duration -= 1;
        if (st.duration > 0) {
          remaining.push(st);
        }
      } else if (st.type === "STUN") {
        st.duration -= 1;
        if (st.duration > 0) {
          remaining.push(st);
        }
      } else if (st.type === "WEAK") {
        st.duration -= 1;
        if (st.duration > 0) {
          remaining.push(st);
        }
      } else if (st.type === "SLOW") {
        st.duration -= 1;
        if (st.duration > 0) {
          remaining.push(st);
        }
      } else {
        remaining.push(st);
      }
    });
    target.statuses = remaining;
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
    );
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
    this.submitAnswer(this.currentProblem.correctAnswer);
    this.log("Emergency Cheat Sheet: Problem auto-solved.");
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
    const catalog = typeof PERKS_CATALOG !== "undefined" ? PERKS_CATALOG : {};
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
    }

    if (perk.type === "FLAT_STAT_DUAL") {
      if (perk.stat1 === "spd") this.player.spd += perk.val1;
      if (perk.stat1 === "maxHp") {
        this.player.maxHp += perk.val1;
        this.player.hp += perk.val1;
      }
      if (perk.stat2 === "maxHp") {
        this.player.maxHp += perk.val2;
        this.player.hp += perk.val2;
      }
      if (perk.stat2 === "atk") this.player.atk += perk.val2;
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

    if (perkId === "legendary_all_nighter") {
      this.player.spd += 25;
    }

    this.updateLifestealAndSpeed();
    this.log(`Acquired ${perk.name}! ${perk.desc}`);
    this.notifyState();
  }

  updateLifestealAndSpeed() {
    this.player.lifesteal =
      typeof PerkDraftingManager !== "undefined"
        ? PerkDraftingManager.calculateTotalLifesteal(this.player.ownedPerks)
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
    this.state = "VICTORY";
    this.clearTurnCountdown();
    if (this.sfx) this.sfx.playVictory();
    this.log(`Victory in Round ${this.floor}! ${this.enemy.name} defeated.`);

    const enemyId = (this.enemy && this.enemy.id) || "";
    let defeatQuote = "";
    const catalog =
      typeof ENEMY_DIALOGUE_CATALOG !== "undefined"
        ? ENEMY_DIALOGUE_CATALOG
        : typeof require !== "undefined"
          ? require("./data/enemy_dialogue_catalog.js")
          : null;

    if (catalog) {
      if (
        catalog.bosses &&
        catalog.bosses[enemyId] &&
        catalog.bosses[enemyId].defeat &&
        catalog.bosses[enemyId].defeat.length > 0
      ) {
        const pool = catalog.bosses[enemyId].defeat;
        defeatQuote = pool[Math.floor(Math.random() * pool.length)];
      } else if (catalog.generic && catalog.generic.defeat) {
        const pool = catalog.generic.defeat;
        defeatQuote = pool[Math.floor(Math.random() * pool.length)];
      }
    }
    if (!defeatQuote) {
      defeatQuote = "My calculation... was flawed... *collapses*";
    }

    const pacing = this.animationPacing || "full";
    let animMs = 1200;
    let pauseMs = 1000;
    if (pacing === "reduced") {
      animMs = 500;
      pauseMs = 400;
    } else if (pacing === "off" || this.isSync) {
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
      if (this.hasPerk("legendary_all_nighter")) {
        this.log(
          "All-Nighter Marathon: Health persistence active (+50% DMG, +25 SPD).",
        );
      } else {
        this.player.hp = this.player.maxHp;
        this.log("Round cleared: Health fully restored to maximum!");
        this.onDamageText("+FULL HP", false, "player");
      }

      const draftChoices =
        typeof PerkDraftingManager !== "undefined"
          ? PerkDraftingManager.generateDraftPool(
              this.player.ownedPerks,
              this.floor,
              this.enemy.isBoss,
            )
          : [];

      this.onDraftPrompt(draftChoices, (selectedPerkId) => {
        if (selectedPerkId) {
          this.addPerk(selectedPerkId);
        }
        this.advanceFloor();
      });

      this.notifyState();
    };

    if (totalWait === 0) {
      proceedToDraft();
    } else {
      setTimeout(() => {
        proceedToDraft();
      }, totalWait);
    }
  }

  advanceFloor() {
    this.floor += 1;
    if (this.floor >= 8) {
      this.tier = "NIGHTMARE";
    } else if (this.floor >= 5) {
      this.tier = "HARD";
    } else if (this.floor >= 3) {
      this.tier = "MEDIUM";
    } else {
      this.tier = "EASY";
    }

    if (!this.hasPerk("legendary_all_nighter")) {
      this.player.hp = this.player.maxHp;
    }

    const nextEnemyKey = this.selectEnemyForFloor(this.floor, this.realm);
    this.onRoundTransition(() => {
      this.startBattle(nextEnemyKey);
    });
  }

  selectEnemyForFloor(floor, realm) {
    if (realm === "OVERWORLD") {
      const overworldFloorRoster = [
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
        "boss_einstein",
      ];
      const index = Math.max(
        0,
        Math.min(overworldFloorRoster.length - 1, floor - 1),
      );
      return overworldFloorRoster[index];
    }

    const nethercoreFloorRoster = [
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
      "boss_turing",
    ];
    const netherIndex = Math.max(
      0,
      Math.min(nethercoreFloorRoster.length - 1, floor - 1),
    );
    return nethercoreFloorRoster[netherIndex];
  }

  handleDefeat() {
    this.state = "DEFEAT";
    this.clearTurnCountdown();
    if (this.sfx) this.sfx.playDefeat();
    this.log(`Defeat in Round ${this.floor}. Academic probation enforced.`);

    let defeatQuote = "";
    const catalog =
      typeof ENEMY_DIALOGUE_CATALOG !== "undefined"
        ? ENEMY_DIALOGUE_CATALOG
        : typeof require !== "undefined"
          ? require("./data/enemy_dialogue_catalog.js")
          : null;

    if (catalog && catalog.player && catalog.player.defeat && catalog.player.defeat.length > 0) {
      const pool = catalog.player.defeat;
      defeatQuote = pool[Math.floor(Math.random() * pool.length)];
    }
    if (!defeatQuote) {
      defeatQuote = "My calculation... was incomplete... *collapses*";
    }

    const pacing = this.animationPacing || "full";
    let animMs = 1200;
    let pauseMs = 1000;
    if (pacing === "reduced") {
      animMs = 500;
      pauseMs = 400;
    } else if (pacing === "off" || this.isSync) {
      animMs = 0;
      pauseMs = 0;
    }

    if (this.onPlayerDefeatAnimation) {
      this.onPlayerDefeatAnimation({
        quote: defeatQuote,
        duration: animMs,
      });
    }

    const totalWait = animMs + pauseMs;

    const finalizeDefeat = () => {
      this.notifyState();
      this.onDefeat({
        round: this.floor,
        floor: this.floor,
        maxCombo: this.player.maxCombo,
        fastSolves: this.player.fastSolvesCount,
        totalSolves: this.player.totalSolvesCount,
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

  notifyState() {
    this.onStateChange({
      state: this.state,
      floor: this.floor,
      realm: this.realm,
      tier: this.tier,
      player: { ...this.player },
      enemy: this.enemy ? { ...this.enemy } : null,
      currentProblem: this.currentProblem,
      remainingTurnSeconds: this.remainingTurnSeconds,
      avTimeline: this.getAvTimelineData(this.timelineTurnCount),
      isPauseQueued: this.isPauseQueued,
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

if (typeof module !== "undefined" && module.exports) {
  module.exports = CombatEngine;
} else if (typeof window !== "undefined") {
  window.CombatEngine = CombatEngine;
}
