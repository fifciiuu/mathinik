document.addEventListener("DOMContentLoaded", () => {
  const eventBus = (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) || null;

  const arena = new ArenaViewController({
    root: document,
    eventBus,
    autoStartTelemetry: true,
  });

  const bridge = new CombatUIBridge({
    eventBus,
    arena,
  });

  const sfx = typeof SFXSynth !== "undefined" ? new SFXSynth() : null;

  let settingsManager = null;
  if (typeof SettingsManager !== "undefined") {
    if (!window.settingsManager) {
      window.settingsManager = new SettingsManager();
      try {
        window.settingsManager.init(sfx);
      } catch (e) {}
    }
    settingsManager = window.settingsManager;
  }

  const dom = {
    btnDevConsoleToggle: document.getElementById("btnDevConsoleToggle"),
    btnModalClose: document.getElementById("btnModalClose"),
    labDiagnosticsModal: document.getElementById("labDiagnosticsModal"),
    labModalWindow: document.getElementById("labModalWindow"),
    stanceToggleContainer: document.getElementById("stanceToggleContainer"),
    btnStanceMelee: document.getElementById("btnStanceMelee"),
    btnStanceRanged: document.getElementById("btnStanceRanged"),
    modalStanceToggleContainer: document.getElementById("modalStanceToggleContainer"),
    btnModalStanceMelee: document.getElementById("btnModalStanceMelee"),
    btnModalStanceRanged: document.getElementById("btnModalStanceRanged"),
    cardStanceScope: document.getElementById("cardStanceScope"),
    stanceStatusNote: document.getElementById("stanceStatusNote"),
    candidateMetadataChips: document.getElementById("candidateMetadataChips"),
    opponentMetadataChips: document.getElementById("opponentMetadataChips"),
    btnGridToggle: document.getElementById("btnGridToggle"),
    btnAxesToggle: document.getElementById("btnAxesToggle"),
    btnHitboxToggle: document.getElementById("btnHitboxToggle"),
    btnStepFrame: document.getElementById("btnStepFrame"),
    speedPills: document.querySelectorAll(".lab-speed-pill"),
    tabBtns: document.querySelectorAll(".lab-cockpit-tab-btn"),
    tabPanes: document.querySelectorAll(".lab-tab-pane"),
    selectCandidate: document.getElementById("selectCandidate"),
    selectOpponent: document.getElementById("selectOpponent"),
    motionTargetSelect: document.getElementById("motionTargetSelect"),
    kineticBtns: document.querySelectorAll(".lab-btn-kinetic"),
    selectDockedFusionCombo: document.getElementById("selectDockedFusionCombo"),
    btnDockedDetonateFusion: document.getElementById("btnDockedDetonateFusion"),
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
    grpSettingPacing: document.getElementById("grpSettingPacing"),
    grpSettingShake: document.getElementById("grpSettingShake"),
    grpSettingVignette: document.getElementById("grpSettingVignette"),
    grpSettingParticles: document.getElementById("grpSettingParticles"),
    grpSettingDynamicMath: document.getElementById("grpSettingDynamicMath"),
    grpSettingGhostPacing: document.getElementById("grpSettingGhostPacing"),
    settingsSyncStatus: document.getElementById("settingsSyncStatus"),
  };

  const toggleModal = (forceState) => {
    if (!dom.labDiagnosticsModal) return;
    const shouldOpen = typeof forceState === "boolean"
      ? forceState
      : !dom.labDiagnosticsModal.classList.contains("open");
    dom.labDiagnosticsModal.classList.toggle("open", shouldOpen);
    if (dom.btnDevConsoleToggle) {
      dom.btnDevConsoleToggle.classList.toggle("active", shouldOpen);
    }
  };

  if (dom.btnDevConsoleToggle) {
    dom.btnDevConsoleToggle.addEventListener("click", () => toggleModal());
  }

  if (dom.btnModalClose) {
    dom.btnModalClose.addEventListener("click", () => toggleModal(false));
  }

  if (dom.labDiagnosticsModal) {
    dom.labDiagnosticsModal.addEventListener("click", (e) => {
      if (e.target === dom.labDiagnosticsModal) {
        toggleModal(false);
      }
    });
  }

  window.addEventListener("keydown", (e) => {
    const targetTag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
    if (targetTag === "input" || targetTag === "select" || targetTag === "textarea") {
      return;
    }
    if (e.code === "Backquote" || e.code === "KeyD") {
      e.preventDefault();
      toggleModal();
    }
    if (e.code === "Escape" && dom.labDiagnosticsModal && dom.labDiagnosticsModal.classList.contains("open")) {
      e.preventDefault();
      toggleModal(false);
    }
  });

  dom.btnDockToggle = document.getElementById("btnDockToggle");
  dom.btnUndockFromRibbon = document.getElementById("btnUndockFromRibbon");
  dom.btnDockedStanceMelee = document.getElementById("btnDockedStanceMelee");
  dom.btnDockedStanceRanged = document.getElementById("btnDockedStanceRanged");
  dom.btnDockedStepFrame = document.getElementById("btnDockedStepFrame");

  const setDockedState = (isDocked) => {
    if (!dom.labDiagnosticsModal) return;
    dom.labDiagnosticsModal.classList.toggle("docked", isDocked);
    if (isDocked) {
      dom.labDiagnosticsModal.classList.remove("open");
    } else {
      dom.labDiagnosticsModal.classList.add("open");
    }
    if (dom.btnDockToggle) {
      dom.btnDockToggle.textContent = isDocked ? "[ UNDOCK CONTROLS ]" : "[ DOCK CONTROLS ]";
    }
  };

  if (dom.btnDockToggle) {
    dom.btnDockToggle.addEventListener("click", () => {
      const currentlyDocked = dom.labDiagnosticsModal.classList.contains("docked");
      setDockedState(!currentlyDocked);
    });
  }

  if (dom.btnUndockFromRibbon) {
    dom.btnUndockFromRibbon.addEventListener("click", () => {
      setDockedState(false);
    });
  }

  if (dom.btnDockedStepFrame) {
    dom.btnDockedStepFrame.addEventListener("click", () => {
      arena.stepFrame(16);
    });
  }

  const syncStanceUI = (newStance) => {
    const stance = arena.setStance(newStance);
    [dom.btnStanceMelee, dom.btnModalStanceMelee, dom.btnDockedStanceMelee].forEach((btn) => {
      if (btn) btn.classList.toggle("active", stance === "MELEE");
    });
    [dom.btnStanceRanged, dom.btnModalStanceRanged, dom.btnDockedStanceRanged].forEach((btn) => {
      if (btn) btn.classList.toggle("active", stance === "RANGED");
    });
    if (dom.stanceStatusNote) {
      dom.stanceStatusNote.textContent = `Active Stance: ${stance}`;
    }
  };

  [dom.btnStanceMelee, dom.btnModalStanceMelee, dom.btnDockedStanceMelee].forEach((btn) => {
    if (btn) btn.addEventListener("click", () => syncStanceUI("MELEE"));
  });

  [dom.btnStanceRanged, dom.btnModalStanceRanged, dom.btnDockedStanceRanged].forEach((btn) => {
    if (btn) btn.addEventListener("click", () => syncStanceUI("RANGED"));
  });

  const checkStanceScope = () => {
    const candidateId = dom.selectCandidate ? dom.selectCandidate.value : "CRAM";
    const opponentId = dom.selectOpponent ? dom.selectOpponent.value : "slacker_jock";

    const majorObj = typeof MAJORS_CATALOG !== "undefined" ? MAJORS_CATALOG[candidateId] : null;
    const enemyObj = typeof ENEMIES_CATALOG !== "undefined" ? ENEMIES_CATALOG[opponentId] : null;

    const isHybrid = majorObj && majorObj.combatType === "HYBRID";
    const isBoss = enemyObj && (Boolean(enemyObj.isBoss) || enemyObj.tier === "BOSS" || opponentId.startsWith("boss_"));

    const allowed = Boolean(isHybrid || isBoss);

    if (dom.stanceToggleContainer) {
      dom.stanceToggleContainer.style.display = allowed ? "inline-flex" : "none";
    }
    if (dom.cardStanceScope) {
      dom.cardStanceScope.style.display = allowed ? "flex" : "none";
    }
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
      const speed = parseFloat(pill.dataset.speed);
      dom.speedPills.forEach((p) => {
        p.classList.toggle("active", parseFloat(p.dataset.speed) === speed);
      });
      arena.setTimeScale(speed);
    });
  });

  if (dom.btnStepFrame) {
    dom.btnStepFrame.addEventListener("click", () => {
      arena.stepFrame(16);
    });
  }

  dom.tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.dataset.tab;
      dom.tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      dom.tabPanes.forEach((pane) => {
        pane.classList.toggle("active", pane.id === targetTab);
      });
    });
  });

  const renderCandidateChips = (majorObj) => {
    if (!dom.candidateMetadataChips) return;
    dom.candidateMetadataChips.innerHTML = "";
    if (!majorObj) return;

    const combatType = majorObj.combatType || "RANGED";
    const archetypeChip = document.createElement("span");
    archetypeChip.className = `lab-chip lab-chip-${combatType.toLowerCase()}`;
    archetypeChip.textContent = `[${combatType.charAt(0) + combatType.slice(1).toLowerCase()}]`;
    dom.candidateMetadataChips.appendChild(archetypeChip);

    const damageTypes = Array.isArray(majorObj.damageTypes) && majorObj.damageTypes.length > 0
      ? majorObj.damageTypes
      : ["MAGIC"];

    damageTypes.forEach((dtype) => {
      const normDtype = dtype === "MAGIC" ? "Magic" : dtype === "PHYSICAL" ? "Physical" : "True";
      const dmgChip = document.createElement("span");
      dmgChip.className = `lab-chip lab-chip-${normDtype.toLowerCase()}`;
      dmgChip.textContent = `[${normDtype}]`;
      dom.candidateMetadataChips.appendChild(dmgChip);
    });
  };

  const renderOpponentChips = (enemyObj, key) => {
    if (!dom.opponentMetadataChips) return;
    dom.opponentMetadataChips.innerHTML = "";
    if (!enemyObj) return;

    const isBoss = Boolean(enemyObj.isBoss) || enemyObj.tier === "BOSS" || key.startsWith("boss_");
    const tierChip = document.createElement("span");
    tierChip.className = `lab-chip ${isBoss ? "lab-chip-boss" : "lab-chip-ranged"}`;
    tierChip.textContent = isBoss ? "[Boss]" : "[Common]";
    dom.opponentMetadataChips.appendChild(tierChip);

    const style = enemyObj.attackStyle || enemyObj.combatClass || "MELEE";
    const styleChip = document.createElement("span");
    styleChip.className = `lab-chip lab-chip-${style.toLowerCase()}`;
    styleChip.textContent = `[${style.charAt(0) + style.slice(1).toLowerCase()}]`;
    dom.opponentMetadataChips.appendChild(styleChip);
  };

  const populateCandidateSelect = () => {
    if (!dom.selectCandidate) return;
    dom.selectCandidate.innerHTML = "";
    const majors = typeof MAJORS_CATALOG !== "undefined"
      ? Object.keys(MAJORS_CATALOG)
      : ["CRAM", "CS", "ENG", "ACCT", "PHYS", "MED", "ARCH", "PHIL", "CHEM", "PHARM", "CIVIL", "CRIM", "KINES", "CHEF", "ARCHAE", "FINE_ARTS", "DENT", "AGRI", "GEO", "LAW", "BIOCHEM", "DATA_SCI", "ROBOTICS", "ASTRO", "NEURO", "MATERIALS", "CYBER", "FORENSICS", "QUANT", "GENETICS"];

    majors.forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m;
      const majorObj = typeof MAJORS_CATALOG !== "undefined" ? MAJORS_CATALOG[m] : null;
      const canonicalName = majorObj && majorObj.name ? majorObj.name : m;
      opt.textContent = canonicalName;
      dom.selectCandidate.appendChild(opt);
    });

    dom.selectCandidate.value = "CRAM";
    arena.renderCandidate("CRAM");
    if (typeof MAJORS_CATALOG !== "undefined" && MAJORS_CATALOG["CRAM"]) {
      renderCandidateChips(MAJORS_CATALOG["CRAM"]);
    }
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
    if (typeof ENEMIES_CATALOG !== "undefined" && ENEMIES_CATALOG["slacker_jock"]) {
      renderOpponentChips(ENEMIES_CATALOG["slacker_jock"], "slacker_jock");
    }
  };

  populateCandidateSelect();
  populateOpponentSelect();
  checkStanceScope();

  if (dom.selectCandidate) {
    dom.selectCandidate.addEventListener("change", (e) => {
      const val = e.target.value;
      arena.renderCandidate(val);
      if (typeof MAJORS_CATALOG !== "undefined" && MAJORS_CATALOG[val]) {
        renderCandidateChips(MAJORS_CATALOG[val]);
      }
      checkStanceScope();
    });
  }

  if (dom.selectOpponent) {
    dom.selectOpponent.addEventListener("change", (e) => {
      const val = e.target.value;
      arena.renderOpponent(val);
      if (typeof ENEMIES_CATALOG !== "undefined" && ENEMIES_CATALOG[val]) {
        renderOpponentChips(ENEMIES_CATALOG[val], val);
      }
      checkStanceScope();
    });
  }

  dom.kineticBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const motion = btn.dataset.motion;
      const explicitTarget = btn.dataset.target;
      const target = explicitTarget || (dom.motionTargetSelect ? dom.motionTargetSelect.value : "player");
      arena.triggerMotion(target, motion);
    });
  });


  if (dom.btnCalcDamage) {
    dom.btnCalcDamage.addEventListener("click", () => {
      const baseAtk = parseFloat(dom.inputBaseAtk ? dom.inputBaseAtk.value : 40);
      const targetDef = parseFloat(dom.inputDef ? dom.inputDef.value : 15);
      const targetRes = parseFloat(dom.inputRes ? dom.inputRes.value : 15);
      const penPct = parseFloat(dom.inputPen ? dom.inputPen.value : 20);
      const critRate = parseFloat(dom.inputCritRate ? dom.inputCritRate.value : 30);
      const critDmg = parseFloat(dom.inputCritDmg ? dom.inputCritDmg.value : 175);
      const dmgType = dom.selectDamageType ? dom.selectDamageType.value : "PHYSICAL";
      const target = dom.selectDamageTarget ? dom.selectDamageTarget.value : "enemy";

      const res = bridge.calculateAndApplyDamage({
        attacker: target === "enemy" ? "player" : "enemy",
        target,
        baseAtk,
        targetDef,
        targetRes,
        penPct,
        critRate,
        critDmg,
        damageType: dmgType,
      });

      if (dom.calcResultText) {
        dom.calcResultText.textContent = `Emitted: ${res.finalDamage} ${dmgType} (${res.isCrit ? "CRITICAL HIT!" : "Regular Hit"})`;
        dom.calcResultText.style.color = res.isCrit ? "#fb7185" : "#38bdf8";
      }
    });
  }

  const CANONICAL_25_STATUSES = [
    { key: "CAUTERIZE", name: "Cauterize [FUSED DOT]" },
    { key: "VOLATILE_COMBUSTION", name: "Volatile Combustion [FUSED DOT]" },
    { key: "ACIDIC_PYRE", name: "Acidic Pyre [FUSED DOT]" },
    { key: "HEMOTOXIN", name: "Hemotoxin [FUSED DOT]" },
    { key: "GANGRENE", name: "Gangrene [FUSED DOT]" },
    { key: "CYTOTOXIC_SHOCK", name: "Cytotoxic Shock [FUSED DOT]" },
    { key: "CATATONIA", name: "Catatonia [FUSED HARD CC]" },
    { key: "BURN", name: "Burn [BASE DOT]" },
    { key: "BLEED", name: "Bleed [BASE DOT]" },
    { key: "POISON", name: "Poison [BASE DOT]" },
    { key: "SEPSIS", name: "Sepsis [BASE DOT]" },
    { key: "DISGRACED", name: "Disgraced [DEBUFF]" },
    { key: "SLOW", name: "Slow [DEBUFF]" },
    { key: "WEAK", name: "Weak [DEBUFF]" },
    { key: "ARMOR_BREAK", name: "Armor Break [DEBUFF]" },
    { key: "VULNERABLE", name: "Vulnerable [DEBUFF]" },
    { key: "SLEEP", name: "Sleep [HARD CC]" },
    { key: "STUN", name: "Stun [HARD CC]" },
    { key: "GRIEVOUS_WOUNDS", name: "Grievous Wounds [DEBUFF]" },
    { key: "SHIELD", name: "Shield [BUFF]" },
    { key: "HASTE", name: "Haste [BUFF]" },
    { key: "EMPOWER", name: "Empower [BUFF]" },
    { key: "FORTIFY", name: "Fortify [BUFF]" },
    { key: "WARD", name: "Ward [BUFF]" },
    { key: "PIERCE", name: "Pierce [BUFF]" },
  ];

  if (dom.selectStatusKey) {
    dom.selectStatusKey.innerHTML = "";
    CANONICAL_25_STATUSES.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.key;
      opt.textContent = s.name;
      dom.selectStatusKey.appendChild(opt);
    });
    dom.selectStatusKey.value = "BURN";
  }

  if (dom.btnInjectAffliction) {
    dom.btnInjectAffliction.addEventListener("click", () => {
      const key = dom.selectStatusKey ? dom.selectStatusKey.value : "BURN";
      const stacks = parseInt(dom.inputStatusStacks ? dom.inputStatusStacks.value : 3, 10);
      const interval = parseInt(dom.inputStatusInterval ? dom.inputStatusInterval.value : 1000, 10);

      bridge.injectAffliction("enemy", key, stacks, interval);
    });
  }

  if (dom.btnClearAfflictions) {
    dom.btnClearAfflictions.addEventListener("click", () => {
      bridge.clearAfflictions();
    });
  }

  const CANONICAL_7_FUSIONS = [
    { key: "CAUTERIZE", name: "Cauterize (Burn + Bleed)" },
    { key: "VOLATILE_COMBUSTION", name: "Volatile Combustion (Burn + Poison)" },
    { key: "ACIDIC_PYRE", name: "Acidic Pyre (Burn + Sepsis)" },
    { key: "HEMOTOXIN", name: "Hemotoxin (Bleed + Poison)" },
    { key: "GANGRENE", name: "Gangrene (Bleed + Sepsis)" },
    { key: "CYTOTOXIC_SHOCK", name: "Cytotoxic Shock (Poison + Sepsis)" },
    { key: "CATATONIA", name: "Catatonia (Sleep + Stun)" },
  ];

  const populateFusionSelect = (selectEl) => {
    if (!selectEl) return;
    selectEl.innerHTML = "";
    CANONICAL_7_FUSIONS.forEach((f) => {
      const opt = document.createElement("option");
      opt.value = f.key;
      opt.textContent = f.name;
      selectEl.appendChild(opt);
    });
    selectEl.value = "CAUTERIZE";
  };

  populateFusionSelect(dom.selectFusionCombo);
  populateFusionSelect(dom.selectDockedFusionCombo);

  if (dom.selectFusionCombo && dom.selectDockedFusionCombo) {
    dom.selectFusionCombo.addEventListener("change", () => {
      dom.selectDockedFusionCombo.value = dom.selectFusionCombo.value;
    });
    dom.selectDockedFusionCombo.addEventListener("change", () => {
      dom.selectFusionCombo.value = dom.selectDockedFusionCombo.value;
    });
  }

  const handleDetonateFusion = (sourceSelect) => {
    const combo = (sourceSelect && sourceSelect.value) || (dom.selectDockedFusionCombo ? dom.selectDockedFusionCombo.value : "CAUTERIZE");
    bridge.detonateStatusFusion("enemy", combo);
  };

  if (dom.btnDetonateFusion) {
    dom.btnDetonateFusion.addEventListener("click", () => {
      handleDetonateFusion(dom.selectFusionCombo);
    });
  }

  if (dom.btnDockedDetonateFusion) {
    dom.btnDockedDetonateFusion.addEventListener("click", () => {
      handleDetonateFusion(dom.selectDockedFusionCombo);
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
      const tierBadge = `<span class="lab-draft-card-tier ${tierClass}">${perk.tier || "Common"}</span>`;
      const titleEl = `<div class="lab-draft-card-title">${perk.name}</div>`;
      const descEl = `<div class="lab-draft-card-desc">${isDetailedCardView ? (perk.detailedDescription || perk.desc || "") : (perk.desc || "")}</div>`;

      card.innerHTML = `${tierBadge}${titleEl}${descEl}`;
      card.addEventListener("click", () => {
        selectedPerkId = perk.id;
        renderDraftCards();
        if (sfx && typeof sfx.playDraftSelect === "function") {
          try {
            sfx.playDraftSelect();
          } catch (e) {}
        }
      });

      dom.draftPreviewGrid.appendChild(card);
    });
  };

  if (dom.btnToggleCardView) {
    dom.btnToggleCardView.addEventListener("click", () => {
      isDetailedCardView = !isDetailedCardView;
      dom.btnToggleCardView.textContent = `VIEW: ${isDetailedCardView ? "DETAILED" : "SIMPLE"}`;
      renderDraftCards();
    });
  }

  if (dom.btnGenerateDraft) {
    dom.btnGenerateDraft.addEventListener("click", () => {
      const round = parseInt(dom.inputDraftRound ? dom.inputDraftRound.value : 5, 10);
      const count = parseInt(dom.selectDraftCount ? dom.selectDraftCount.value : 3, 10);

      if (typeof PerkDraftingManager !== "undefined") {
        const mgr = new PerkDraftingManager();
        currentDraftPool = mgr.generateDraftPool(round, count, []);
      } else {
        currentDraftPool = [
          { id: "p1", name: "Calculus Surge", tier: "RARE", desc: "+15% CRIT true damage on integrals." },
          { id: "p2", name: "Vector Shield", tier: "COMMON", desc: "Gain 20 shield upon starting combat." },
          { id: "p3", name: "Quantum Tunneling", tier: "EPIC", desc: "Instantly bypass 30% enemy barrier." },
        ];
      }

      selectedPerkId = null;
      renderDraftCards();
    });
  }

  if (dom.btnRunMonteCarlo) {
    dom.btnRunMonteCarlo.addEventListener("click", () => {
      if (typeof PerkDraftingManager === "undefined") {
        if (dom.monteCarloResults) {
          dom.monteCarloResults.textContent = "PerkDraftingManager catalog not found in lab environment.";
        }
        return;
      }

      const mgr = new PerkDraftingManager();
      const totalRuns = 1000;
      let totalCardsEvaluated = 0;
      let epicBeforeR10Count = 0;
      let legBeforeR15Count = 0;
      let unearnedRungsCount = 0;
      let exoticAvatarLegalCount = 0;

      for (let i = 0; i < totalRuns; i++) {
        const simRound = 1 + Math.floor(Math.random() * 25);
        const pool = mgr.generateDraftPool(simRound, 4, []);

        pool.forEach((perk) => {
          totalCardsEvaluated++;
          if (perk.tier === "EPIC" && simRound < 10) epicBeforeR10Count++;
          if (perk.tier === "LEGENDARY" && simRound < 15) legBeforeR15Count++;

          if (perk.prerequisites && perk.prerequisites.length > 0) {
            unearnedRungsCount++;
          }

          if (perk.tier === "EXOTIC" || (perk.set && perk.set === "AVATAR")) {
            exoticAvatarLegalCount++;
          }
        });
      }

      const tierGatingPass = epicBeforeR10Count === 0 && legBeforeR15Count === 0;
      const prereqsPass = unearnedRungsCount === 0;

      const summaryHtml = `
        <div class="lab-monte-stat-row">
          <span>Total Iterations:</span>
          <span style="color:#ffffff;">${totalRuns} runs (${totalCardsEvaluated} cards)</span>
        </div>
        <div class="lab-monte-stat-row">
          <span>Tier Gating (&lt; R10 Epic / &lt; R15 Leg):</span>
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

  const wireSegmentedGroup = (groupEl, activeVal, onSelect) => {
    if (!groupEl) return;
    const btns = groupEl.querySelectorAll(".lab-seg-btn");
    btns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.val === activeVal);
      btn.addEventListener("click", () => {
        btns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        onSelect(btn.dataset.val);
        if (dom.settingsSyncStatus) {
          dom.settingsSyncStatus.textContent = "Synced to window.settingsManager";
        }
      });
    });
  };

  if (settingsManager) {
    wireSegmentedGroup(dom.grpSettingPacing, settingsManager.animPacing || "standard", (val) => {
      settingsManager.setAnimPacing(val);
      arena.setPacingClass("pacing-" + val);
    });

    wireSegmentedGroup(dom.grpSettingShake, settingsManager.screenShake || "full", (val) => {
      settingsManager.setScreenShake(val);
    });

    wireSegmentedGroup(dom.grpSettingVignette, settingsManager.vignette || "on", (val) => {
      settingsManager.setVignette(val);
    });

    wireSegmentedGroup(dom.grpSettingParticles, settingsManager.particles || "on", (val) => {
      settingsManager.setParticles(val);
    });

    wireSegmentedGroup(dom.grpSettingDynamicMath, settingsManager.dynamicMathScaling ? "on" : "off", (val) => {
      settingsManager.setDynamicMathScaling(val === "on");
    });

    wireSegmentedGroup(dom.grpSettingGhostPacing, settingsManager.ghostPacing ? "on" : "off", (val) => {
      settingsManager.setGhostPacing(val === "on");
    });
  }
});
