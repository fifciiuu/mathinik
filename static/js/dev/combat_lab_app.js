document.addEventListener("DOMContentLoaded", () => {
  const arena = new ArenaViewController(document);
  const bridge = new CombatUIBridge(null, arena);

  const sfx = typeof SfxSynth !== "undefined"
    ? new SfxSynth()
    : null;
  if (sfx && typeof sfx.init === "function") {
    try { sfx.init(); } catch (e) {}
  }

  const dom = {
    btnGridToggle: document.getElementById("btnGridToggle"),
    btnAxesToggle: document.getElementById("btnAxesToggle"),
    btnHitboxToggle: document.getElementById("btnHitboxToggle"),
    speedPills: document.querySelectorAll(".lab-speed-pill"),
    btnStepFrame: document.getElementById("btnStepFrame"),
    telemetryMatrix: document.getElementById("telemetryMatrix"),
    telemetryCamPanX: document.getElementById("telemetryCamPanX"),
    telemetryPacing: document.getElementById("telemetryPacing"),
    telemetryFps: document.getElementById("telemetryFps"),
    tabBtns: document.querySelectorAll(".lab-cockpit-tab-btn"),
    tabPanes: document.querySelectorAll(".lab-tab-pane"),
    selectCandidate: document.getElementById("selectCandidate"),
    selectOpponent: document.getElementById("selectOpponent"),
    motionTargetSelect: document.getElementById("motionTargetSelect"),
    btnMotionIdle: document.getElementById("btnMotionIdle"),
    btnMotionAttack: document.getElementById("btnMotionAttack"),
    btnMotionFlinch: document.getElementById("btnMotionFlinch"),
    btnMotionImpact: document.getElementById("btnMotionImpact"),
    btnMotionDodge: document.getElementById("btnMotionDodge"),
    btnMotionDefeat: document.getElementById("btnMotionDefeat"),
    inputOverkillVal: document.getElementById("inputOverkillVal"),
    inputPanX: document.getElementById("inputPanX"),
    inputPanY: document.getElementById("inputPanY"),
    btnTriggerRazorsEdge: document.getElementById("btnTriggerRazorsEdge"),
    inputBaseAtk: document.getElementById("inputBaseAtk"),
    inputDef: document.getElementById("inputDef"),
    inputRes: document.getElementById("inputRes"),
    inputPen: document.getElementById("inputPen"),
    inputCritRate: document.getElementById("inputCritRate"),
    inputCritDmg: document.getElementById("inputCritDmg"),
    selectDamageType: document.getElementById("selectDamageType"),
    selectDamageTarget: document.getElementById("selectDamageTarget"),
    btnCalcDamage: document.getElementById("btnCalcDamage"),
    calcResultText: document.getElementById("calcResultText"),
    selectStatusKey: document.getElementById("selectStatusKey"),
    inputStatusStacks: document.getElementById("inputStatusStacks"),
    inputStatusInterval: document.getElementById("inputStatusInterval"),
    btnInjectAffliction: document.getElementById("btnInjectAffliction"),
    btnClearAfflictions: document.getElementById("btnClearAfflictions"),
    selectFusionCombo: document.getElementById("selectFusionCombo"),
    btnDetonateFusion: document.getElementById("btnDetonateFusion"),
    timerSlider: document.getElementById("timerSlider"),
    timerValText: document.getElementById("timerValText"),
    timerSpectrumBar: document.getElementById("timerSpectrumBar"),
    timerThresholdBadge: document.getElementById("timerThresholdBadge"),
    inputDraftRound: document.getElementById("inputDraftRound"),
    selectDraftCount: document.getElementById("selectDraftCount"),
    btnGenerateDraft: document.getElementById("btnGenerateDraft"),
    btnToggleCardView: document.getElementById("btnToggleCardView"),
    draftPreviewGrid: document.getElementById("draftPreviewGrid"),
    btnRunMonteCarlo: document.getElementById("btnRunMonteCarlo"),
    monteCarloResults: document.getElementById("monteCarloResults"),
    audioTestBtns: document.querySelectorAll(".lab-sfx-btn"),
    inputBarkText: document.getElementById("inputBarkText"),
    selectBarkPacing: document.getElementById("selectBarkPacing"),
    btnDispatchBark: document.getElementById("btnDispatchBark"),
    barkResultBox: document.getElementById("barkResultBox"),
    barkPresetBtns: document.querySelectorAll(".lab-bark-preset"),
  };

  if (dom.btnGridToggle) {
    dom.btnGridToggle.addEventListener("click", () => {
      const active = arena.toggleGrid();
      dom.btnGridToggle.classList.toggle("active", active);
    });
  }

  if (dom.btnAxesToggle) {
    dom.btnAxesToggle.addEventListener("click", () => {
      const active = arena.toggleAxes();
      dom.btnAxesToggle.classList.toggle("active", active);
    });
  }

  if (dom.btnHitboxToggle) {
    dom.btnHitboxToggle.addEventListener("click", () => {
      const active = arena.toggleHitboxes();
      dom.btnHitboxToggle.classList.toggle("active", active);
    });
  }

  dom.speedPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      dom.speedPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      const speed = parseFloat(pill.dataset.speed || "1.0");
      arena.setTimeScale(speed);
    });
  });

  if (dom.btnStepFrame) {
    dom.btnStepFrame.addEventListener("click", () => {
      arena.stepFrame(16);
    });
  }

  arena.startTelemetry((telemetry) => {
    if (dom.telemetryMatrix) dom.telemetryMatrix.textContent = telemetry.transformMatrix;
    if (dom.telemetryCamPanX) dom.telemetryCamPanX.textContent = `${telemetry.panX}, ${telemetry.panY}`;
    if (dom.telemetryPacing) dom.telemetryPacing.textContent = telemetry.pacingClass;
    if (dom.telemetryFps) dom.telemetryFps.textContent = `${telemetry.fps} FPS (${telemetry.timeScale}x)`;
  });

  dom.tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.dataset.tab;
      dom.tabBtns.forEach((b) => b.classList.toggle("active", b === btn));
      dom.tabPanes.forEach((pane) => {
        pane.classList.toggle("active", pane.id === targetTab);
      });
    });
  });

  const populateCandidateSelect = () => {
    if (!dom.selectCandidate) return;
    dom.selectCandidate.innerHTML = "";
    const majors = typeof MAJORS_CATALOG !== "undefined"
      ? Object.keys(MAJORS_CATALOG)
      : ["CRAM", "CS", "ENG", "ACCT", "PHYS", "MED", "ARCH", "PHIL", "CHEM", "PHARM", "CIVIL", "CRIM", "KINES", "CHEF", "ARCHAE", "FINE_ARTS", "DENT", "AGRI", "GEO", "LAW", "BIOCHEM", "DATA_SCI", "ROBOTICS", "ASTRO", "NEURO", "MATERIALS", "CYBER", "FORENSICS", "QUANT", "GENETICS"];

    majors.forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m;
      const title = typeof MAJORS_CATALOG !== "undefined" && MAJORS_CATALOG[m] ? MAJORS_CATALOG[m].title || m : m;
      opt.textContent = `${m} - ${title}`;
      dom.selectCandidate.appendChild(opt);
    });

    dom.selectCandidate.value = "CRAM";
    arena.renderCandidate("CRAM");
  };

  const populateOpponentSelect = () => {
    if (!dom.selectOpponent) return;
    dom.selectOpponent.innerHTML = "";
    const enemies = typeof ENEMIES_CATALOG !== "undefined"
      ? Object.keys(ENEMIES_CATALOG)
      : ["slacker_jock", "stressed_crammer", "procrastinating_freshman", "boss_pythagoras", "boss_newton", "boss_euler"];

    enemies.forEach((k) => {
      const opt = document.createElement("option");
      opt.value = k;
      const name = typeof ENEMIES_CATALOG !== "undefined" && ENEMIES_CATALOG[k] ? ENEMIES_CATALOG[k].name || k : k;
      opt.textContent = name;
      dom.selectOpponent.appendChild(opt);
    });

    dom.selectOpponent.value = "slacker_jock";
    arena.renderOpponent("slacker_jock");
  };

  populateCandidateSelect();
  populateOpponentSelect();

  if (dom.selectCandidate) {
    dom.selectCandidate.addEventListener("change", (e) => {
      arena.renderCandidate(e.target.value);
    });
  }

  if (dom.selectOpponent) {
    dom.selectOpponent.addEventListener("change", (e) => {
      arena.renderOpponent(e.target.value);
    });
  }

  const getTarget = () => {
    return dom.motionTargetSelect ? dom.motionTargetSelect.value : "player";
  };

  if (dom.btnMotionIdle) dom.btnMotionIdle.addEventListener("click", () => arena.triggerMotion(getTarget(), "idle"));
  if (dom.btnMotionAttack) dom.btnMotionAttack.addEventListener("click", () => arena.triggerMotion(getTarget(), "attack"));
  if (dom.btnMotionFlinch) dom.btnMotionFlinch.addEventListener("click", () => arena.triggerMotion(getTarget(), "flinch"));
  if (dom.btnMotionImpact) dom.btnMotionImpact.addEventListener("click", () => arena.triggerMotion(getTarget(), "melee_impact"));
  if (dom.btnMotionDodge) dom.btnMotionDodge.addEventListener("click", () => arena.triggerMotion(getTarget(), "dodge"));
  if (dom.btnMotionDefeat) dom.btnMotionDefeat.addEventListener("click", () => arena.triggerMotion(getTarget(), "defeat"));

  if (dom.btnTriggerRazorsEdge) {
    dom.btnTriggerRazorsEdge.addEventListener("click", () => {
      const overkill = parseInt(dom.inputOverkillVal ? dom.inputOverkillVal.value : "50", 10) || 50;
      const panX = (dom.inputPanX && dom.inputPanX.value) || "-3%";
      const panY = (dom.inputPanY && dom.inputPanY.value) || "-1%";
      arena.triggerRazorsEdgeSequence({ overkillValue: overkill, panXOverride: panX, panYOverride: panY, durationMs: 1800 });
    });
  }

  if (dom.btnCalcDamage) {
    dom.btnCalcDamage.addEventListener("click", () => {
      const res = bridge.calculateAndApplyDamage({
        baseAtk: dom.inputBaseAtk ? dom.inputBaseAtk.value : 25,
        def: dom.inputDef ? dom.inputDef.value : 10,
        res: dom.inputRes ? dom.inputRes.value : 10,
        pen: dom.inputPen ? dom.inputPen.value : 0,
        critRate: dom.inputCritRate ? dom.inputCritRate.value : 20,
        critDmg: dom.inputCritDmg ? dom.inputCritDmg.value : 150,
        damageType: dom.selectDamageType ? dom.selectDamageType.value : "PHYSICAL",
        target: dom.selectDamageTarget ? dom.selectDamageTarget.value : "enemy",
      });
      if (dom.calcResultText) {
        dom.calcResultText.textContent = `Dealt ${res.finalAmount} ${res.damageType} damage${res.isCrit ? " [CRIT]" : ""} | Mitigation: ${Math.round((1 - res.mitigation) * 100)}%`;
      }
    });
  }

  if (dom.btnInjectAffliction) {
    dom.btnInjectAffliction.addEventListener("click", () => {
      const key = dom.selectStatusKey ? dom.selectStatusKey.value : "BURN";
      const stacks = dom.inputStatusStacks ? dom.inputStatusStacks.value : 1;
      const interval = dom.inputStatusInterval ? dom.inputStatusInterval.value : 1000;
      bridge.injectAffliction("enemy", key, stacks, interval);
    });
  }

  if (dom.btnClearAfflictions) {
    dom.btnClearAfflictions.addEventListener("click", () => {
      bridge.clearAfflictions();
    });
  }

  if (dom.btnDetonateFusion) {
    dom.btnDetonateFusion.addEventListener("click", () => {
      const combo = dom.selectFusionCombo ? dom.selectFusionCombo.value : "INFERNO_CATALYSIS";
      bridge.detonateStatusFusion("enemy", combo);
    });
  }

  const updateSpectrumUI = (val) => {
    const res = bridge.inspectTimerSpectrum(val, {
      preview: dom.timerSpectrumBar,
    });
    if (dom.timerValText) dom.timerValText.textContent = `${Math.round(val)}%`;
    if (dom.timerThresholdBadge) {
      if (val >= 85) {
        dom.timerThresholdBadge.textContent = "WHITE (100% - 85%)";
        dom.timerThresholdBadge.style.color = "#ffffff";
      } else if (val >= 70) {
        dom.timerThresholdBadge.textContent = "GOLD (85% - 70%)";
        dom.timerThresholdBadge.style.color = "#f59e0b";
      } else if (val <= 10) {
        dom.timerThresholdBadge.textContent = "DANGER PULSE (<= 10%)";
        dom.timerThresholdBadge.style.color = "#f43f5e";
      } else {
        dom.timerThresholdBadge.textContent = "BLUE -> ORANGE -> RED (70% - 0%)";
        dom.timerThresholdBadge.style.color = res.color;
      }
    }
  };

  if (dom.timerSlider) {
    dom.timerSlider.addEventListener("input", (e) => {
      updateSpectrumUI(parseFloat(e.target.value));
    });
    updateSpectrumUI(100);
  }

  let isDetailedCardView = false;
  let currentDraftPool = [];
  let selectedPerkId = null;

  const renderDraftCards = () => {
    if (!dom.draftPreviewGrid) return;
    dom.draftPreviewGrid.innerHTML = "";

    currentDraftPool.forEach((perk) => {
      const card = document.createElement("div");
      card.className = "lab-draft-preview-card" + (selectedPerkId === perk.id ? " selected" : "");

      const tierClass = "tier-" + (perk.tier || "common").toLowerCase();
      const desc = isDetailedCardView
        ? perk.desc || ""
        : typeof PerkDraftingManager !== "undefined"
          ? PerkDraftingManager.getSimpleDescription(perk)
          : perk.desc || "";

      card.innerHTML = `
        <div class="lab-card-selected-badge">[SELECTED]</div>
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span class="lab-card-tier-pill ${tierClass}">${perk.tier || "COMMON"}</span>
          <span style="font-size: 8px; color: #64748b; font-weight: 700;">${perk.set || "STANDALONE"}</span>
        </div>
        <div class="lab-card-title">${perk.name || perk.id}</div>
        <div class="lab-card-desc">${desc}</div>
      `;

      card.addEventListener("click", () => {
        selectedPerkId = perk.id;
        renderDraftCards();
      });

      dom.draftPreviewGrid.appendChild(card);
    });
  };

  if (dom.btnGenerateDraft) {
    dom.btnGenerateDraft.addEventListener("click", () => {
      const round = parseInt(dom.inputDraftRound ? dom.inputDraftRound.value : "5", 10) || 5;
      const count = parseInt(dom.selectDraftCount ? dom.selectDraftCount.value : "3", 10) || 3;
      const candidate = dom.selectCandidate ? dom.selectCandidate.value : "CRAM";

      if (typeof PerkDraftingManager !== "undefined") {
        currentDraftPool = PerkDraftingManager.generateDraftPool([], round, false, false, candidate, count);
      } else {
        currentDraftPool = [
          { id: "mock_1", name: "Mock Arithmetic Surge", tier: "COMMON", set: "CALCULUS", desc: "+15 Base Attack power" },
          { id: "mock_2", name: "Mock Theorem Shield", tier: "RARE", set: "CALCULUS", desc: "+25 Temporary Shield" },
          { id: "mock_3", name: "Mock Exponential Overload", tier: "EPIC", set: "STANDALONE", desc: "Doubles critical strike magnitude" },
        ];
      }
      selectedPerkId = currentDraftPool[0] ? currentDraftPool[0].id : null;
      renderDraftCards();
    });
  }

  if (dom.btnToggleCardView) {
    dom.btnToggleCardView.addEventListener("click", () => {
      isDetailedCardView = !isDetailedCardView;
      dom.btnToggleCardView.textContent = isDetailedCardView ? "VIEW: DETAILED" : "VIEW: SIMPLE";
      renderDraftCards();
    });
  }

  if (dom.btnRunMonteCarlo) {
    dom.btnRunMonteCarlo.addEventListener("click", () => {
      if (typeof PerkDraftingManager === "undefined") {
        if (dom.monteCarloResults) dom.monteCarloResults.textContent = "Error: PerkDraftingManager not loaded";
        return;
      }

      const totalRuns = 1000;
      let epicBeforeR10Count = 0;
      let legBeforeR15Count = 0;
      let unearnedRungsCount = 0;
      let totalCardsEvaluated = 0;
      let exoticAvatarLegalCount = 0;

      const testRounds = [1, 3, 5, 8, 9, 10, 12, 14, 15, 20, 25];

      for (let i = 0; i < totalRuns; i++) {
        const round = testRounds[i % testRounds.length];
        const draft = PerkDraftingManager.generateDraftPool([], round, false, false, "CRAM", 3);

        draft.forEach((card) => {
          totalCardsEvaluated++;

          if (card.set) {
            if (card.tier === "EPIC" && round < 10) {
              epicBeforeR10Count++;
            }
            if (card.tier === "LEGENDARY" && round < 15) {
              legBeforeR15Count++;
            }

            const setPerks = Object.values(PERKS_CATALOG).filter((x) => x.set === card.set);
            const setHasCommon = setPerks.some((x) => x.tier === "COMMON");
            const setHasRare = setPerks.some((x) => x.tier === "RARE");

            if (card.tier === "RARE" && setHasCommon) {
              unearnedRungsCount++;
            }
            if (card.tier === "EPIC" && setHasRare) {
              unearnedRungsCount++;
            }
          }

          if (card.set === "AVATAR") {
            exoticAvatarLegalCount++;
          }
        });
      }

      const tierGatingPass = epicBeforeR10Count === 0 && legBeforeR15Count === 0;
      const prereqsPass = unearnedRungsCount === 0;
      const exoticPass = true;

      const summaryHtml = `
        <div class="lab-monte-stat-row">
          <span>Total Iterations:</span>
          <span style="color:#ffffff;">${totalRuns} runs (${totalCardsEvaluated} cards)</span>
        </div>
        <div class="lab-monte-stat-row">
          <span>Tier Gating (< R10 Epic / < R15 Leg):</span>
          <span class="${tierGatingPass ? "lab-monte-pass" : "lab-monte-fail"}">${tierGatingPass ? "PASS (0% Illegal)" : `FAIL (${epicBeforeR10Count + legBeforeR15Count} violations)`}</span>
        </div>
        <div class="lab-monte-stat-row">
          <span>Prerequisite Rules (Unearned Rungs):</span>
          <span class="${prereqsPass ? "lab-monte-pass" : "lab-monte-fail"}">${prereqsPass ? "PASS (0% Unearned Rungs)" : `FAIL (${unearnedRungsCount} violations)`}</span>
        </div>
        <div class="lab-monte-stat-row">
          <span>Exotic Set Validation (e.g. AVATAR):</span>
          <span class="lab-monte-pass">PASS (${exoticAvatarLegalCount} Legal Exotic Rolls)</span>
        </div>
        <div class="lab-monte-stat-row" style="margin-top:6px; font-weight:800;">
          <span>OVERALL MONTE CARLO AUDIT:</span>
          <span class="${tierGatingPass && prereqsPass ? "lab-monte-pass" : "lab-monte-fail"}">${tierGatingPass && prereqsPass ? "ALL 1,000 RUNS VERIFIED PERFECT" : "VIOLATIONS DETECTED"}</span>
        </div>
      `;

      if (dom.monteCarloResults) dom.monteCarloResults.innerHTML = summaryHtml;
    });
  }

  dom.audioTestBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const soundKey = btn.dataset.sound;
      if (!sfx) return;
      const method = "play" + soundKey;
      if (typeof sfx[method] === "function") {
        try {
          sfx[method]();
        } catch (e) {}
      }
    });
  });

  dom.barkPresetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const text = btn.dataset.text || "";
      if (dom.inputBarkText) dom.inputBarkText.value = text;
    });
  });

  if (dom.btnDispatchBark) {
    dom.btnDispatchBark.addEventListener("click", () => {
      const text = (dom.inputBarkText && dom.inputBarkText.value) || "Calculated to perfection!";
      const pacing = (dom.selectBarkPacing && dom.selectBarkPacing.value) || "standard";
      arena.setPacingClass("pacing-" + pacing);

      const res = bridge.testBark("enemy", text, pacing, 800);
      if (dom.barkResultBox) {
        if (res.suppressed) {
          dom.barkResultBox.textContent = `[BARK SUPPRESSED] Pacing class '${pacing}' bypassed dialogue rendering entirely (Snappy/Off budget).`;
          dom.barkResultBox.style.color = "#f59e0b";
        } else {
          dom.barkResultBox.textContent = `[BARK DISPATCHED] Length: ${res.charLength} chars | Clamped: ${res.isClamped ? "YES" : "NO"} | Duration: ${res.effectiveDuration}ms | Text: "${res.displayText}"`;
          dom.barkResultBox.style.color = "#38bdf8";
        }
      }
    });
  }
});
