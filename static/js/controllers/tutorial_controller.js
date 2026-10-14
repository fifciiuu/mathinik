const TutorialController = (function () {
  let currentStep = 1;
  let playerHp = 100;
  let playerMaxHp = 100;
  let enemyHp = 200;
  let enemyMaxHp = 200;
  let enemyComposure = 60;
  let enemyMaxComposure = 60;
  let enemyShield = 0;
  let activeDotStacks = [];
  let currentEquation = null;
  let questionStartTime = 0;
  let solveTimerInterval = null;
  let dotInterval = null;
  let consecutiveFastSolves = 0;
  let synth = null;

  const STEPS = [
    {
      id: 1,
      title: "STAGE 01: SPEED ZONES & FAST-SOLVE CRITS",
      instruction: "Solve the equation within the cyan zone (< 1.5s) to trigger a FAST-SOLVE CRITICAL STRIKE. Times over 3.0s decay to standard impact.",
      targetGoal: "Land 2 Fast-Solve Crits (Progress: 0/2)",
      targetCount: 2
    },
    {
      id: 2,
      title: "STAGE 02: DOT FUSIONS & AFFLICTIONS",
      instruction: "Targeted strikes ignite elemental fusions. Correct answers apply Burn and Sepsis stacks that tick periodic elemental damage.",
      targetGoal: "Apply DoT Stacks and trigger 3 ticks (Progress: 0/3)",
      targetCount: 3
    },
    {
      id: 3,
      title: "STAGE 03: COMPOSURE BREAK & STAGGER",
      instruction: "Adversaries possess a Composure Poise Bar. Rapid calculations deplete composure. Shattering it to 0 triggers COMPOSURE BREAK (+100% vulnerability).",
      targetGoal: "Deplete Composure Bar to 0 and shatter defense",
      targetCount: 1
    },
    {
      id: 4,
      title: "PROTOCOL CONCLUDED: MATRICULATION CERTIFIED",
      instruction: "Tactical onboarding complete. Speed zones, DoT fusions, and Composure break mechanics verified. You are cleared for active collegiate combat.",
      targetGoal: "Certification Granted",
      targetCount: 1
    }
  ];

  function init() {
    if (typeof SfxSynth !== "undefined") {
      synth = new SfxSynth();
      try {
        synth.init();
      } catch (e) {}
    }
    renderRigs();
    bindEvents();
    startStep(1);
    startDotHeartbeat();
  }

  function renderRigs() {
    const playerRig = document.getElementById("tutPlayerRig");
    const enemyRig = document.getElementById("tutEnemyRig");
    const compositor = typeof CharacterCompositor !== "undefined"
      ? CharacterCompositor
      : (typeof window !== "undefined" && window.CharacterCompositor);

    if (compositor && typeof compositor.render === "function") {
      if (playerRig) {
        playerRig.innerHTML = compositor.render("CRAM", 120, "player", { isMelee: true });
      }
      if (enemyRig) {
        enemyRig.innerHTML = compositor.render("slacker_jock", 120, "enemy", {});
      }
    }
  }

  function bindEvents() {
    const input = document.getElementById("tutInput");
    const submitBtn = document.getElementById("tutSubmitBtn");
    const keypad = document.getElementById("tutKeypad");

    if (input) {
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          submitAnswer();
        }
      });
      input.focus();
    }

    if (submitBtn) {
      submitBtn.addEventListener("click", function () {
        submitAnswer();
      });
    }

    if (keypad) {
      keypad.addEventListener("click", function (e) {
        const btn = e.target.closest("button");
        if (!btn) return;
        const key = btn.getAttribute("data-key");
        if (!key) return;
        handleKeypadPress(key);
      });
    }
  }

  function handleKeypadPress(key) {
    const input = document.getElementById("tutInput");
    if (!input) return;
    if (key === "backspace" || key === "clear") {
      input.value = "";
    } else if (key === "enter") {
      submitAnswer();
    } else {
      input.value += key;
    }
    input.focus();
  }

  function startStep(stepNum) {
    currentStep = stepNum;
    consecutiveFastSolves = 0;
    const stepConfig = STEPS[stepNum - 1];

    const titleEl = document.getElementById("tutStepTitle");
    const instrEl = document.getElementById("tutStepInstruction");
    const goalEl = document.getElementById("tutStepGoal");
    const bannerEl = document.getElementById("tutInstructionCard");
    const completeActions = document.getElementById("tutCompletionActions");
    const combatArea = document.getElementById("tutCombatArea");

    if (titleEl) titleEl.textContent = stepConfig.title;
    if (instrEl) instrEl.textContent = stepConfig.instruction;
    if (goalEl) goalEl.textContent = stepConfig.targetGoal;

    if (stepNum === 4) {
      if (completeActions) completeActions.style.display = "flex";
      if (combatArea) combatArea.style.opacity = "0.4";
      if (bannerEl) bannerEl.classList.add("tut-banner-cleared");
      return;
    }

    if (completeActions) completeActions.style.display = "none";
    if (combatArea) combatArea.style.opacity = "1";

    if (stepNum === 1) {
      enemyHp = 200;
      enemyMaxHp = 200;
      enemyComposure = 60;
      enemyShield = 0;
    } else if (stepNum === 2) {
      enemyHp = 180;
      enemyMaxHp = 180;
      activeDotStacks = [];
    } else if (stepNum === 3) {
      enemyHp = 150;
      enemyMaxHp = 150;
      enemyComposure = 40;
      enemyMaxComposure = 40;
      enemyShield = 30;
    }

    updateHpBars();
    spawnEquation();
  }

  function spawnEquation() {
    let a, b, op, ans;
    if (currentStep === 1) {
      a = Math.floor(Math.random() * 8) + 2;
      b = Math.floor(Math.random() * 8) + 2;
      op = "+";
      ans = a + b;
    } else if (currentStep === 2) {
      a = Math.floor(Math.random() * 9) + 3;
      b = Math.floor(Math.random() * 6) + 2;
      op = "x";
      ans = a * b;
    } else {
      a = Math.floor(Math.random() * 15) + 10;
      b = Math.floor(Math.random() * 9) + 4;
      op = "-";
      ans = a - b;
    }

    currentEquation = {
      prompt: a + " " + op + " " + b + " = ?",
      answer: ans
    };

    const eqEl = document.getElementById("tutEquation");
    const inputEl = document.getElementById("tutInput");
    if (eqEl) eqEl.textContent = currentEquation.prompt;
    if (inputEl) {
      inputEl.value = "";
      inputEl.focus();
    }

    questionStartTime = performance.now();
    startTimerGauge();
  }

  function startTimerGauge() {
    if (solveTimerInterval) clearInterval(solveTimerInterval);
    const gaugeFill = document.getElementById("tutTimerFill");
    const gaugeValue = document.getElementById("tutTimerValue");
    const totalTimeMs = 5000;

    solveTimerInterval = setInterval(function () {
      const elapsed = performance.now() - questionStartTime;
      const remaining = Math.max(0, totalTimeMs - elapsed);
      const pct = (remaining / totalTimeMs) * 100;

      if (gaugeFill) {
        gaugeFill.style.width = pct + "%";
        if (pct >= 85) {
          gaugeFill.style.background = "#ffffff";
        } else if (pct >= 70) {
          gaugeFill.style.background = "#f59e0b";
        } else if (pct >= 11) {
          gaugeFill.style.background = "#38bdf8";
        } else {
          gaugeFill.style.background = "#ef4444";
        }
      }

      if (gaugeValue) {
        gaugeValue.textContent = (remaining / 1000).toFixed(1) + "s";
      }

      if (remaining <= 0) {
        clearInterval(solveTimerInterval);
        handleTimeout();
      }
    }, 50);
  }

  function handleTimeout() {
    showCombatFloatingText("TIMEOUT", "#ef4444", "center");
    playerHp = Math.max(1, playerHp - 10);
    updateHpBars();
    spawnEquation();
  }

  function submitAnswer() {
    if (!currentEquation) return;
    const inputEl = document.getElementById("tutInput");
    if (!inputEl) return;
    const val = parseInt(inputEl.value.trim(), 10);
    if (isNaN(val)) return;

    if (solveTimerInterval) clearInterval(solveTimerInterval);
    const solveTimeMs = performance.now() - questionStartTime;

    if (val === currentEquation.answer) {
      handleCorrectAnswer(solveTimeMs);
    } else {
      handleWrongAnswer();
    }
  }

  function handleCorrectAnswer(solveTimeMs) {
    const isFastSolve = solveTimeMs < 1500;
    const stepConfig = STEPS[currentStep - 1];

    if (currentStep === 1) {
      if (isFastSolve) {
        consecutiveFastSolves++;
        const dmg = 45;
        enemyHp = Math.max(0, enemyHp - dmg);
        showCombatFloatingText("FAST-SOLVE CRIT! -" + dmg, "#38bdf8", "enemy");
        triggerKineticPunch("enemy");
        if (synth && synth.playStreakHarmonic) synth.playStreakHarmonic(consecutiveFastSolves);
      } else {
        const dmg = 25;
        enemyHp = Math.max(0, enemyHp - dmg);
        showCombatFloatingText("STANDARD HIT -" + dmg, "#94a3b8", "enemy");
        if (synth && synth.playSlashMelee) synth.playSlashMelee();
      }

      const goalEl = document.getElementById("tutStepGoal");
      if (goalEl) goalEl.textContent = "Land 2 Fast-Solve Crits (Progress: " + consecutiveFastSolves + "/2)";

      if (consecutiveFastSolves >= stepConfig.targetCount) {
        setTimeout(function () {
          startStep(2);
        }, 1200);
        return;
      }
    } else if (currentStep === 2) {
      const dmg = 30;
      enemyHp = Math.max(0, enemyHp - dmg);
      enemyShield = 0;
      showCombatFloatingText("ACIDIC PYRE FUSION! -" + dmg, "#10b981", "enemy");

      activeDotStacks.push({ type: "ACIDIC PYRE", ticksRemaining: 3, dmgPerTick: 20 });
      renderStatusTray();
      if (synth && synth.playTrueDamageStrike) synth.playTrueDamageStrike();

      consecutiveFastSolves++;
      const goalEl = document.getElementById("tutStepGoal");
      if (goalEl) goalEl.textContent = "Apply DoT Stacks and trigger 3 ticks (Progress: " + consecutiveFastSolves + "/3)";

      if (consecutiveFastSolves >= stepConfig.targetCount) {
        setTimeout(function () {
          startStep(3);
        }, 1500);
        return;
      }
    } else if (currentStep === 3) {
      const composureDmg = 25;
      enemyComposure = Math.max(0, enemyComposure - composureDmg);
      if (enemyShield > 0) {
        enemyShield = Math.max(0, enemyShield - 15);
      }

      if (enemyComposure <= 0) {
        const breakDmg = 90;
        enemyHp = Math.max(0, enemyHp - breakDmg);
        showCombatFloatingText("COMPOSURE BREAK! -" + breakDmg, "#f59e0b", "enemy");
        triggerKineticPunch("enemy");
        if (synth && synth.playShieldShatter) synth.playShieldShatter();
        consecutiveFastSolves++;
        updateHpBars();

        setTimeout(function () {
          startStep(4);
        }, 1600);
        return;
      } else {
        const dmg = 20;
        enemyHp = Math.max(0, enemyHp - dmg);
        showCombatFloatingText("POISE CHIPPED -" + composureDmg, "#38bdf8", "enemy");
        if (synth && synth.playSlashMelee) synth.playSlashMelee();
      }
    }

    updateHpBars();
    setTimeout(function () {
      spawnEquation();
    }, 600);
  }

  function handleWrongAnswer() {
    showCombatFloatingText("DEFLECTED", "#fb7185", "player");
    playerHp = Math.max(1, playerHp - 15);
    updateHpBars();
    const inputEl = document.getElementById("tutInput");
    if (inputEl) {
      inputEl.value = "";
      inputEl.focus();
    }
  }

  function startDotHeartbeat() {
    if (dotInterval) clearInterval(dotInterval);
    dotInterval = setInterval(function () {
      if (activeDotStacks.length === 0) return;
      let totalTickDmg = 0;
      for (let i = activeDotStacks.length - 1; i >= 0; i--) {
        const stack = activeDotStacks[i];
        totalTickDmg += stack.dmgPerTick;
        stack.ticksRemaining--;
        if (stack.ticksRemaining <= 0) {
          activeDotStacks.splice(i, 1);
        }
      }

      if (totalTickDmg > 0) {
        enemyHp = Math.max(0, enemyHp - totalTickDmg);
        showCombatFloatingText("DoT FUSION -" + totalTickDmg, "#ec4899", "enemy");
        updateHpBars();
        renderStatusTray();
      }
    }, 1000);
  }

  function renderStatusTray() {
    const tray = document.getElementById("tutStatusTray");
    if (!tray) return;
    tray.innerHTML = "";
    activeDotStacks.forEach(function (stack) {
      const badge = document.createElement("span");
      badge.className = "tut-status-pill";
      if (stack.type === "ACIDIC PYRE") {
        badge.style.background = "rgba(16, 185, 129, 0.25)";
        badge.style.borderColor = "#10b981";
        badge.style.color = "#34d399";
        badge.textContent = "[ACIDIC PYRE] (" + stack.ticksRemaining + ")";
      } else if (stack.type === "BURN") {
        badge.style.background = "rgba(239, 68, 68, 0.25)";
        badge.style.borderColor = "#ef4444";
        badge.style.color = "#f87171";
        badge.textContent = stack.type + " (" + stack.ticksRemaining + ")";
      } else {
        badge.style.background = "rgba(132, 204, 22, 0.25)";
        badge.style.borderColor = "#84cc16";
        badge.style.color = "#a3e635";
        badge.textContent = stack.type + " (" + stack.ticksRemaining + ")";
      }
      tray.appendChild(badge);
    });
  }

  function updateHpBars() {
    const pFill = document.getElementById("tutPlayerHpFill");
    const pVal = document.getElementById("tutPlayerHpVal");
    const eFill = document.getElementById("tutEnemyHpFill");
    const eVal = document.getElementById("tutEnemyHpVal");
    const compFill = document.getElementById("tutEnemyComposureFill");
    const compVal = document.getElementById("tutEnemyComposureVal");

    playerHp = Math.max(1, playerHp);

    if (pFill) pFill.style.width = Math.max(1, (playerHp / playerMaxHp) * 100) + "%";
    if (pVal) pVal.textContent = playerHp + " / " + playerMaxHp;

    if (eFill) eFill.style.width = Math.max(0, (enemyHp / enemyMaxHp) * 100) + "%";
    if (eVal) eVal.textContent = enemyHp + " / " + enemyMaxHp;

    if (compFill) compFill.style.width = Math.max(0, (enemyComposure / enemyMaxComposure) * 100) + "%";
    if (compVal) compVal.textContent = enemyComposure + " / " + enemyMaxComposure;
  }

  function showCombatFloatingText(text, color, target) {
    const stage = document.getElementById("tutStageOverlay");
    if (!stage) return;
    const floater = document.createElement("div");
    floater.className = "tut-floating-text";
    floater.style.color = color;
    floater.textContent = text;

    if (target === "enemy") {
      floater.style.left = "75%";
      floater.style.top = "40%";
    } else if (target === "player") {
      floater.style.left = "25%";
      floater.style.top = "40%";
    } else {
      floater.style.left = "50%";
      floater.style.top = "30%";
      floater.style.transform = "translateX(-50%)";
    }

    stage.appendChild(floater);
    setTimeout(function () {
      floater.remove();
    }, 900);
  }

  function triggerKineticPunch(target) {
    const rig = document.getElementById(target === "enemy" ? "tutEnemyRig" : "tutPlayerRig");
    if (!rig) return;
    rig.classList.remove("kinetic-punch-shake");
    void rig.offsetWidth;
    rig.classList.add("kinetic-punch-shake");
  }

  return {
    init: init,
    startStep: startStep,
    submitAnswer: submitAnswer,
    handleKeypadPress: handleKeypadPress,
    getPlayerHp: function () {
      return playerHp;
    },
    getEnemyHp: function () {
      return enemyHp;
    },
    getEnemyComposure: function () {
      return enemyComposure;
    },
    getCurrentStep: function () {
      return currentStep;
    }
  };
})();

if (typeof window !== "undefined") {
  window.TutorialController = TutorialController;
  document.addEventListener("DOMContentLoaded", function () {
    TutorialController.init();
  });
}
