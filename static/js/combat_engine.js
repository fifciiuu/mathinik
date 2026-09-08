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
          (this.player.activeVerbs.autoSolveCharges || 0) + (b.bonus.skipCharges || 1);
        this.player.activeVerbs.rerollCharges =
          (this.player.activeVerbs.rerollCharges || 0) + (b.bonus.rerollCharges || 1);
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
      this.log("Monte Carlo Engine: Lucky Roll triggered (1.5x DMG & +30% Action Advance)!");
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

    const setBonuses =
      typeof PerkDraftingManager !== "undefined"
        ? PerkDraftingManager.getActiveSetBonuses(this.player.ownedPerks)
        : [];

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
        if (
          b.bonus.type === "OVERCLOCKER_SYNERGY" &&
          b.bonus.extraAdvance
        ) {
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

    if (this.hasPerk("alchemist_flask")) {
      this.applyStatus(this.enemy, {
        type: "ACID_BURN",
        value: Math.max(3, Math.round(this.player.atk * 0.15)),
        duration: 2,
      });
    }

    if (this.hasPerk("legendary_newton_apple") && Math.random() < 0.25) {
      this.applyActionDelay(this.enemy, 25);
      this.log("Newton's Gravitational Apple: Impact Stun delayed enemy by +25 AV!");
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
          this.log(`Complete Hemodialysis: Converted ${addedShield} overheal into Shield.`);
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
        equation: spell.text,
        isBlunder: spell.isBlunder,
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
    const baseInterval = this.calculateBaseAv(this.enemy.spd);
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

  generateEnemyEquationSpell() {
    let blunderChance = 0.35;
    let blunderCap = 0.5;

    if (this.enemy.isBoss) {
      blunderChance = 0.02;
      blunderCap = 0.2;
      if (this.hasPerk("intimidation_prestige")) {
        blunderChance += 0.08;
      }
    } else if (this.enemy.isMiniBoss) {
      blunderChance = 0.08;
      blunderCap = 0.3;
      if (this.hasPerk("intimidation_presence")) {
        blunderChance += 0.1;
      }
    } else {
      if (this.enemy.tier === "MEDIUM") {
        blunderChance = 0.22;
      } else if (this.enemy.tier === "HARD" || this.enemy.tier === "NIGHTMARE") {
        blunderChance = 0.15;
      }
      if (this.hasPerk("intimidation_stare")) {
        blunderChance += 0.12;
      }
    }

    if (this.hasPerk("stat_loaded_die")) {
      blunderChance += 0.1;
    }
    if (this.hasPerk("epic_socratic_paradox")) {
      blunderChance += 0.1;
    }

    blunderChance = Math.min(blunderCap, blunderChance);
    this.enemy.currentBlunderRate = blunderChance;

    const isBlunder = Math.random() < blunderChance;
    const a = Math.floor(Math.random() * 12) + 2;
    const b = Math.floor(Math.random() * 9) + 2;
    const ops = ["+", "×", "-"];
    const op = ops[Math.floor(Math.random() * ops.length)];

    let correctVal = 0;
    if (op === "+") correctVal = a + b;
    else if (op === "×") correctVal = a * b;
    else correctVal = Math.max(0, a - b);

    if (isBlunder) {
      const offset =
        Math.random() > 0.5
          ? Math.floor(Math.random() * 4) + 1
          : -(Math.floor(Math.random() * 3) + 1);
      const wrongVal = Math.max(0, correctVal + offset);
      return {
        text: `${a} ${op} ${b} = ${wrongVal}?!`,
        isBlunder: true,
        damageMod: 0.35,
      };
    }

    return {
      text: `${a} ${op} ${b} = ${correctVal}!`,
      isBlunder: false,
      damageMod: 1.0,
    };
  }

  resolveEnemyIntent(intent, precomputedSpell) {
    const spell = precomputedSpell || this.generateEnemyEquationSpell();
    const isEnemyCrit = !spell.isBlunder && Math.random() < 0.15;

    let isBackfire = false;
    let backfireSelfDamage = 0;

    if (spell.isBlunder) {
      if (this.hasPerk("epic_socratic_paradox")) {
        this.player.shield += 10;
        this.log("Socratic Paradox: Gained 10 temporary Shield from enemy blunder.");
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

      let avLossChance = 0.25;
      if (this.enemy.isBoss) {
        avLossChance = 0.05;
      } else if (this.enemy.isMiniBoss) {
        avLossChance = 0.1;
      } else if (this.tier === "NIGHTMARE") {
        avLossChance = 0.08;
      } else if (this.tier === "HARD") {
        avLossChance = 0.14;
      } else if (this.tier === "MEDIUM") {
        avLossChance = 0.2;
      }

      const isStatSynergy = setBonuses.some(
        (b) => b.bonus.type === "STATISTICIAN_SYNERGY",
      );

      if (Math.random() < avLossChance || isStatSynergy) {
        isBackfire = true;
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
      equation: spell.text,
      isBlunder: spell.isBlunder,
      blunderType: spell.isBlunder
        ? isBackfire
          ? "BACKFIRE"
          : "FIZZLE"
        : null,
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
        this.log("Kneaded Eraser: Restored 12 HP & advanced next action by 15% on dodge.");
      }
      return;
    }

    if (spell.isBlunder) {
      this.log(
        `${this.enemy.name} miscalculated ("${spell.text}")! Weak spell dealt only ${rawDamage} damage.`,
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

    if (unblocked > 0) {
      target.hp = Math.max(0, target.hp - unblocked);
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

      if (
        this.player.hp > 0 &&
        this.player.hp / this.player.maxHp <= 0.35
      ) {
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
          this.log("Event Horizon: Singularity delayed enemy action by +40 AV!");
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

  processStatuses(target, targetName) {
    const remaining = [];
    target.statuses.forEach((st) => {
      if (st.type === "POISON") {
        target.hp = Math.max(0, target.hp - st.value);
        this.log(`${targetName} took ${st.value} Poison damage.`);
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
        "pop_quiz_terror",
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

    if (floor === 10) return "boss_tesla";
    if (floor === 15) return "boss_lovelace";
    if (floor === 20) return "boss_turing";
    if (floor === 5) return "robot_ta";
    if (floor === 7) return "thesis_panelist";

    const netherList = [
      "robot_ta",
      "stressed_crammer",
      "thesis_panelist",
      "department_chair",
    ];
    return netherList[(floor - 1) % netherList.length];
  }

  handleDefeat() {
    this.state = "DEFEAT";
    this.clearTurnCountdown();
    if (this.sfx) this.sfx.playDefeat();
    this.log(`Defeat in Round ${this.floor}. Academic probation enforced.`);
    this.notifyState();
    this.onDefeat({
      round: this.floor,
      floor: this.floor,
      maxCombo: this.player.maxCombo,
      fastSolves: this.player.fastSolvesCount,
      totalSolves: this.player.totalSolvesCount,
    });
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
