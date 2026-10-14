const PvpController = (function () {
  let currentState = "WAITING";
  let userRole = "host";
  let roomId = "CHAMBER-8F2A";
  let isGuestReady = false;
  let ruleDeck = {
    pacing: "CINEMATIC",
    solveClock: 12.0,
    firstMoveShield: 10,
    mutators: ["TENSION DECAY", "HEAVY STEP", "AXIOM OVERLOAD"]
  };
  let selectedMajor = "CRAM";
  let opponentMajor = "ASTRO";
  let currentDraftTier = 1;
  let draftedPerks = [];
  let tierTimer = 20;
  let tierTimerInterval = null;
  let faceoffTimer = 30;
  let faceoffInterval = null;
  let p1Hp = 110;
  let p1MaxHp = 110;
  let p1Shield = 0;
  let p2Hp = 105;
  let p2MaxHp = 105;
  let p2Shield = 10;
  let currentEquation = null;
  let equationStartTime = 0;
  let combatClockInterval = null;
  let p1DamageDealt = 0;
  let p2DamageDealt = 0;
  let p1Solves = 0;
  let p1FastStreak = 0;
  let p1PeakStreak = 0;
  let rematchVotes = 0;
  let hasVotedRematch = false;
  let isMobile = false;

  const DRAFT_TIERS = [
    { tier: 1, name: "TIER 01: COMMON PERKS", quota: 5, pool: [
      { id: "c1", name: "Kinetic Shard", desc: "+5 Base ATK" },
      { id: "c2", name: "Axiom Thread", desc: "+10 Base Max HP" },
      { id: "c3", name: "Iron Ward", desc: "+5 Shield Cap" },
      { id: "c4", name: "Quick Step", desc: "+3 Action Value Adv" },
      { id: "c5", name: "Spark Catalyst", desc: "+5% Burn Chance" },
      { id: "c6", name: "Poise Plating", desc: "+8 Composure Resist" },
      { id: "c7", name: "Focus Lens", desc: "+10% Fast Solve Window" },
      { id: "c8", name: "Tension Grip", desc: "+4 Crit Damage" },
      { id: "c9", name: "Vital Spark", desc: "Regen 2 HP on Crit" },
      { id: "c10", name: "Buffer Wire", desc: "Absorb 4 Initial Damage" }
    ]},
    { tier: 2, name: "TIER 02: RARE PERKS", quota: 4, pool: [
      { id: "r1", name: "Kinetic Buffer", desc: "+15 Max Shield" },
      { id: "r2", name: "Axiom Resonator", desc: "+25% Crit vs Shield" },
      { id: "r3", name: "Synaptic Surge", desc: "+10 Action Value Adv" },
      { id: "r4", name: "Armor Breaker", desc: "-10 Enemy DEF" },
      { id: "r5", name: "Thermal Core", desc: "Burn ticks +50%" },
      { id: "r6", name: "Tension Coil", desc: "Fast Solve +1 Pip" },
      { id: "r7", name: "Empower Mantle", desc: "Turn 1 Empowered" },
      { id: "r8", name: "Ward Dynamo", desc: "+15 Base RES" }
    ]},
    { tier: 3, name: "TIER 03: EPIC PERKS", quota: 3, pool: [
      { id: "e1", name: "Singularity Conduit", desc: "Crits trigger True Damage shockwave" },
      { id: "e2", name: "Overclocked Synapse", desc: "Solve time < 1.0s grants extra turn" },
      { id: "e3", name: "Aegis Matrix", desc: "Shield break stuns attacker for 1 tick" },
      { id: "e4", name: "Entropy Catalyst", desc: "Status effects stack infinitely" },
      { id: "e5", name: "Null Ward", desc: "Immunity to first 2 debuffs" },
      { id: "e6", name: "Relativistic Burst", desc: "+35% Damage in Fast Zone" }
    ]},
    { tier: 4, name: "TIER 04: LEGENDARY PERKS", quota: 1, pool: [
      { id: "l1", name: "Crown of the Valedictorian", desc: "All equations grant +100% Kinetic Punch" },
      { id: "l2", name: "Infinite Convergence", desc: "Every 3rd solve deals 3x True Damage" },
      { id: "l3", name: "Absolute Invariant", desc: "Cannot drop below 1 HP on Turn 1-3" }
    ]}
  ];

  function init() {
    const params = new URLSearchParams(window.location.search);
    userRole = (params.get("role") || "host").toLowerCase();
    roomId = params.get("room") || "CHAMBER-8F2A";
    isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

    const roomPill = document.getElementById("pvpRoomIdText");
    if (roomPill) roomPill.textContent = roomId;

    bindUIEvents();
    renderHumanoidRigs();
    switchStage("WAITING");
    syncRoomState();
  }

  function switchStage(stageName) {
    if (debriefSyncInterval) {
      clearInterval(debriefSyncInterval);
      debriefSyncInterval = null;
    }
    if (combatPollInterval && stageName !== "COMBAT") {
      clearInterval(combatPollInterval);
      combatPollInterval = null;
    }
    currentState = stageName;
    const stages = ["WAITING", "FACEOFF", "DRAFT", "COMBAT", "DEBRIEF"];
    stages.forEach(function (s) {
      const el = document.getElementById("pvpStage" + s);
      if (el) {
        if (s === stageName) {
          el.classList.add("active");
        } else {
          el.classList.remove("active");
        }
      }
    });

    if (stageName === "WAITING") {
      updateWaitingRoomUI();
      renderHumanoidRigs();
    } else if (stageName === "FACEOFF") {
      startFaceoffPhase();
      renderHumanoidRigs();
    } else if (stageName === "DRAFT") {
      startDraftPhase();
    } else if (stageName === "COMBAT") {
      startCombatPhase();
      renderHumanoidRigs();
    } else if (stageName === "DEBRIEF") {
      renderDebrief();
    }
  }

  function bindUIEvents() {
    const btnReadyToggle = document.getElementById("btnPvpReadyToggle");
    const btnLaunchDuel = document.getElementById("btnPvpLaunchDuel");
    const btnLockMajor = document.getElementById("btnPvpLockMajor");
    const btnConfirmTier = document.getElementById("btnPvpConfirmTier");
    const btnSurrender = document.getElementById("btnPvpSurrender");
    const btnConfirmSurrender = document.getElementById("btnConfirmSurrender");
    const btnCancelSurrender = document.getElementById("btnCancelSurrender");
    const btnRematch = document.getElementById("btnPvpRematch");
    const btnReturnWaiting = document.getElementById("btnPvpReturnWaiting");
    const btnCombatInput = document.getElementById("pvpCombatSubmit");
    const combatInputEl = document.getElementById("pvpCombatInput");
    const keypad = document.getElementById("pvpOnscreenKeypad");

    if (btnConfirmSurrender) {
      btnConfirmSurrender.addEventListener("click", function () {
        const modal = document.getElementById("pvpSurrenderModal");
        if (modal) modal.style.display = "none";
        endCombat("DEFEATED");
      });
    }

    if (btnCancelSurrender) {
      btnCancelSurrender.addEventListener("click", function () {
        const modal = document.getElementById("pvpSurrenderModal");
        if (modal) modal.style.display = "none";
      });
    }

    if (btnReadyToggle) {
      btnReadyToggle.addEventListener("click", function () {
        isGuestReady = !isGuestReady;
        updateWaitingRoomUI();
      });
    }

    if (btnLaunchDuel) {
      btnLaunchDuel.addEventListener("click", function () {
        if (userRole === "host" && isGuestReady) {
          switchStage("FACEOFF");
        }
      });
    }

    if (btnLockMajor) {
      btnLockMajor.addEventListener("click", function () {
        if (faceoffInterval) clearInterval(faceoffInterval);
        switchStage("DRAFT");
      });
    }

    if (btnConfirmTier) {
      btnConfirmTier.addEventListener("click", function () {
        advanceDraftTier();
      });
    }

    if (btnSurrender) {
      btnSurrender.addEventListener("click", function () {
        handleSurrender();
      });
    }

    if (btnRematch) {
      btnRematch.addEventListener("click", function () {
        handleRematchVote();
      });
    }

    if (btnReturnWaiting) {
      btnReturnWaiting.addEventListener("click", function () {
        switchStage("WAITING");
      });
    }

    if (combatInputEl) {
      combatInputEl.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          submitCombatAnswer();
        }
      });
    }

    if (btnCombatInput) {
      btnCombatInput.addEventListener("click", function () {
        submitCombatAnswer();
      });
    }

    if (keypad) {
      keypad.addEventListener("click", function (e) {
        const btn = e.target.closest("button");
        if (!btn) return;
        const key = btn.getAttribute("data-key");
        if (!key) return;
        const input = document.getElementById("pvpCombatInput");
        if (!input) return;
        if (key === "clear") {
          input.value = "";
        } else if (key === "enter") {
          submitCombatAnswer();
        } else {
          input.value += key;
        }
        input.focus();
      });
    }

    const majorsContainer = document.getElementById("pvpMajorsList");
    if (majorsContainer) {
      majorsContainer.addEventListener("click", function (e) {
        const btn = e.target.closest(".pvp-major-btn");
        if (!btn) return;
        const majorKey = btn.getAttribute("data-major");
        selectMajor(majorKey);
      });
    }
  }

  function modifyRuleDeck(key, val) {
    if (isGuestReady) {
      isGuestReady = false;
      showRevocationWarning();
    }
    ruleDeck[key] = val;
    updateWaitingRoomUI();
  }

  function showRevocationWarning() {
    const banner = document.getElementById("pvpSafeguardBanner");
    if (banner) {
      banner.textContent = "[SAFEGUARD TRIGGERED] Rule modified: Guest readiness revoked.";
      banner.style.color = "#fb7185";
      setTimeout(function () {
        banner.textContent = "[SAFEGUARD ACTIVE] Changing any rule or mutator revokes Guest Readiness immediately.";
        banner.style.color = "#94a3b8";
      }, 3000);
    }
  }

  function updateWaitingRoomUI() {
    const readyBadge = document.getElementById("pvpGuestReadyBadge");
    const launchBtn = document.getElementById("btnPvpLaunchDuel");
    const readyToggleBtn = document.getElementById("btnPvpReadyToggle");

    if (readyBadge) {
      if (isGuestReady) {
        readyBadge.textContent = "READY";
        readyBadge.className = "pvp-ready-badge ready";
      } else {
        readyBadge.textContent = "WAITING";
        readyBadge.className = "pvp-ready-badge waiting";
      }
    }

    if (launchBtn) {
      launchBtn.disabled = !isGuestReady;
    }

    if (readyToggleBtn) {
      readyToggleBtn.textContent = isGuestReady ? "REVOKE READINESS" : "CONFIRM READINESS";
    }
  }

  function startFaceoffPhase() {
    faceoffTimer = 30;
    const timerEl = document.getElementById("pvpFaceoffClock");
    if (timerEl) timerEl.textContent = "30.0s REMAINING [SYNCED]";

    if (faceoffInterval) clearInterval(faceoffInterval);
    faceoffInterval = setInterval(function () {
      faceoffTimer -= 0.1;
      if (timerEl) timerEl.textContent = Math.max(0, faceoffTimer).toFixed(1) + "s REMAINING [SYNCED]";
      if (faceoffTimer <= 0) {
        clearInterval(faceoffInterval);
        switchStage("DRAFT");
      }
    }, 100);
  }

  let equippedStarterPerks = [];

  function renderHumanoidRigs() {
    if (typeof CharacterCompositor === "undefined" || typeof CharacterCompositor.render !== "function") return;
    const p1Bust = document.getElementById("pvpP1Bust");
    const p2Bust = document.getElementById("pvpP2Bust");
    const p1Rig = document.getElementById("pvpP1CombatRig");
    const p2Rig = document.getElementById("pvpP2CombatRig");

    if (p1Bust) p1Bust.innerHTML = CharacterCompositor.render(selectedMajor, 80, "player");
    if (p2Bust) p2Bust.innerHTML = CharacterCompositor.render(opponentMajor, 80, "enemy");
    if (p1Rig) p1Rig.innerHTML = CharacterCompositor.render(selectedMajor, 70, "player");
    if (p2Rig) p2Rig.innerHTML = CharacterCompositor.render(opponentMajor, 70, "enemy");
  }

  function getTierPool(tierNum) {
    const tierMap = ["COMMON", "RARE", "EPIC", "LEGENDARY"];
    const targetTier = tierMap[tierNum - 1];
    if (typeof PERKS_CATALOG !== "undefined") {
      const perks = Object.values(PERKS_CATALOG).filter(function (p) {
        return p.tier === targetTier && !draftedPerks.includes(p.id);
      });
      if (perks.length > 0) {
        return perks.map(function (p) {
          return {
            id: p.id,
            name: p.name,
            desc: p.desc || p.name
          };
        });
      }
    }
    return DRAFT_TIERS[tierNum - 1].pool;
  }

  function selectMajor(majorKey) {
    selectedMajor = majorKey;
    const btns = document.querySelectorAll(".pvp-major-btn");
    btns.forEach(function (b) {
      if (b.getAttribute("data-major") === majorKey) {
        b.classList.add("selected");
      } else {
        b.classList.remove("selected");
      }
    });

    const previewName = document.getElementById("pvpPreviewMajorName");
    if (previewName) previewName.textContent = majorKey;

    const normKey = majorKey === "CRAM" ? "CRAMMER" : majorKey;
    if (typeof PERKS_CATALOG !== "undefined") {
      equippedStarterPerks = Object.values(PERKS_CATALOG).filter(function (p) {
        return p.set === normKey || p.set === majorKey || p.major === normKey || p.major === majorKey;
      });
      equippedStarterPerks.forEach(function (p) {
        if (!draftedPerks.includes(p.id)) {
          draftedPerks.push(p.id);
        }
      });
    }

    renderHumanoidRigs();
  }

  function startDraftPhase() {
    currentDraftTier = 1;
    draftedPerks = [];
    renderDraftTier(1);
  }

  function renderDraftTier(tierNum) {
    currentDraftTier = tierNum;
    tierTimer = 20;
    const tierConfig = DRAFT_TIERS[tierNum - 1];

    const titleEl = document.getElementById("pvpDraftTierTitle");
    const progressEl = document.getElementById("pvpDraftProgress");
    const timerEl = document.getElementById("pvpDraftClock");
    const grid = document.getElementById("pvpDraftGrid");
    const confirmBtn = document.getElementById("btnPvpConfirmTier");

    if (titleEl) titleEl.textContent = tierConfig.name + " (SELECT " + tierConfig.quota + ")";
    if (progressEl) progressEl.textContent = "Tier " + tierNum + " of 4 • Drafted: " + draftedPerks.length + "/13";
    if (confirmBtn) confirmBtn.disabled = true;

    if (grid) {
      grid.innerHTML = "";
      const pool = getTierPool(tierNum);
      pool.forEach(function (perk) {
        const card = document.createElement("div");
        card.className = "pvp-perk-card";
        card.setAttribute("data-id", perk.id);
        card.innerHTML = "<div class='pvp-perk-name'>" + perk.name + "</div><div class='pvp-perk-desc'>" + perk.desc + "</div>";
        card.addEventListener("click", function () {
          togglePerkSelection(card, perk, tierConfig.quota);
        });
        grid.appendChild(card);
      });
    }

    if (tierTimerInterval) clearInterval(tierTimerInterval);
    tierTimerInterval = setInterval(function () {
      tierTimer -= 0.1;
      if (timerEl) timerEl.textContent = Math.max(0, tierTimer).toFixed(1) + "s REMAINING";
      if (tierTimer <= 0) {
        clearInterval(tierTimerInterval);
        autoFillTierAndAdvance(tierConfig);
      }
    }, 100);
  }

  function togglePerkSelection(cardEl, perk, quota) {
    const isSelected = cardEl.classList.contains("selected");
    const currentTierSelected = document.querySelectorAll(".pvp-perk-card.selected").length;

    if (isSelected) {
      cardEl.classList.remove("selected");
    } else {
      if (currentTierSelected < quota) {
        cardEl.classList.add("selected");
      }
    }

    const confirmBtn = document.getElementById("btnPvpConfirmTier");
    const newSelectedCount = document.querySelectorAll(".pvp-perk-card.selected").length;
    if (confirmBtn) {
      confirmBtn.disabled = newSelectedCount < quota;
    }
  }

  function autoFillTierAndAdvance(tierConfig) {
    const cards = Array.from(document.querySelectorAll(".pvp-perk-card"));
    for (let i = 0; i < cards.length; i++) {
      const selectedCount = document.querySelectorAll(".pvp-perk-card.selected").length;
      if (selectedCount >= tierConfig.quota) break;
      cards[i].classList.add("selected");
    }
    advanceDraftTier();
  }

  function advanceDraftTier() {
    if (tierTimerInterval) clearInterval(tierTimerInterval);
    const selectedCards = document.querySelectorAll(".pvp-perk-card.selected");
    selectedCards.forEach(function (c) {
      draftedPerks.push(c.getAttribute("data-id"));
    });

    if (currentDraftTier < 4) {
      renderDraftTier(currentDraftTier + 1);
    } else {
      switchStage("COMBAT");
    }
  }

  let combatPollInterval = null;
  let debriefSyncInterval = null;
  let lastProcessedEventCount = 0;

  function startCombatPhase() {
    p1Hp = 110;
    p1MaxHp = 110;
    p1Shield = 0;
    p2Hp = 105;
    p2MaxHp = 105;
    p2Shield = 10;
    p1DamageDealt = 0;
    p2DamageDealt = 0;
    p1Solves = 0;
    p1FastStreak = 0;
    p1PeakStreak = 0;
    lastProcessedEventCount = 0;

    updateCombatTelemetry();
    spawnCombatEquation();

    if (combatPollInterval) clearInterval(combatPollInterval);
    combatPollInterval = setInterval(function () {
      if (currentState !== "COMBAT") {
        clearInterval(combatPollInterval);
        return;
      }
      if (typeof fetch === "function") {
        fetch("/api/pvp/room/" + roomId)
          .then(function (res) { return res.json(); })
          .then(function (data) {
            if (data && data.room && Array.isArray(data.room.events)) {
              const myRole = userRole === "host" ? "p1" : "p2";
              const events = data.room.events;
              for (let i = lastProcessedEventCount; i < events.length; i++) {
                const ev = events[i];
                if (ev.target === myRole) {
                  applyDamageToPlayer1(ev.damage || 0);
                  updateCombatTelemetry();
                  if (p1Hp <= 0) {
                    clearInterval(combatPollInterval);
                    endCombat("DEFEATED");
                    break;
                  }
                }
              }
              lastProcessedEventCount = events.length;
            }
          })
          .catch(function () {});
      }
    }, 1000);
  }

  function spawnCombatEquation() {
    const a = Math.floor(Math.random() * 12) + 3;
    const b = Math.floor(Math.random() * 9) + 2;
    currentEquation = {
      prompt: a + " × " + b + " = ?",
      ans: a * b
    };

    const eqEl = document.getElementById("pvpEquationPrompt");
    const inputEl = document.getElementById("pvpCombatInput");
    if (eqEl) eqEl.textContent = currentEquation.prompt;
    if (inputEl) {
      inputEl.value = "";
      inputEl.focus();
    }

    equationStartTime = performance.now();
  }

  function submitCombatAnswer() {
    if (!currentEquation) return;
    const input = document.getElementById("pvpCombatInput");
    if (!input) return;
    const val = parseInt(input.value.trim(), 10);
    if (isNaN(val)) return;

    const rawSolveMs = performance.now() - equationStartTime;
    const graceMs = isMobile ? 150 : 0;
    const effectiveSolveMs = Math.max(0, rawSolveMs - graceMs);

    if (val === currentEquation.ans) {
      p1Solves++;
      let dmg = 22;
      if (effectiveSolveMs < 1500) {
        dmg = 40;
        p1FastStreak++;
        if (p1FastStreak > p1PeakStreak) p1PeakStreak = p1FastStreak;
      } else {
        p1FastStreak = 0;
      }

      applyDamageToPlayer2(dmg);
      p1DamageDealt += dmg;
      updateCombatTelemetry();

      if (typeof fetch === "function") {
        fetch("/api/pvp/room/" + roomId, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "damage",
            source: userRole === "host" ? "p1" : "p2",
            target: userRole === "host" ? "p2" : "p1",
            damage: dmg
          })
        }).catch(function () {});
      }

      if (p2Hp <= 0) {
        endCombat("VICTORY");
        return;
      }
    } else {
      p1FastStreak = 0;
    }

    spawnCombatEquation();
  }

  function applyDamageToPlayer2(dmg) {
    if (p2Shield > 0) {
      const absorbed = Math.min(p2Shield, dmg);
      p2Shield -= absorbed;
      dmg -= absorbed;
    }
    p2Hp = Math.max(0, p2Hp - dmg);
  }

  function applyDamageToPlayer1(dmg) {
    if (p1Shield > 0) {
      const absorbed = Math.min(p1Shield, dmg);
      p1Shield -= absorbed;
      dmg -= absorbed;
    }
    p1Hp = Math.max(0, p1Hp - dmg);
    p2DamageDealt += dmg;
  }

  function handleSurrender() {
    const modal = document.getElementById("pvpSurrenderModal");
    if (modal) {
      modal.style.display = "flex";
    }
  }

  function updateCombatTelemetry() {
    const p1HpFill = document.getElementById("pvpP1HpFill");
    const p1HpVal = document.getElementById("pvpP1HpVal");
    const p1ShieldVal = document.getElementById("pvpP1ShieldVal");

    const p2HpFill = document.getElementById("pvpP2HpFill");
    const p2HpVal = document.getElementById("pvpP2HpVal");
    const p2ShieldVal = document.getElementById("pvpP2ShieldVal");

    if (p1HpFill) p1HpFill.style.width = Math.max(0, (p1Hp / p1MaxHp) * 100) + "%";
    if (p1HpVal) p1HpVal.textContent = p1Hp + " / " + p1MaxHp;
    if (p1ShieldVal) p1ShieldVal.textContent = p1Shield;

    if (p2HpFill) p2HpFill.style.width = Math.max(0, (p2Hp / p2MaxHp) * 100) + "%";
    if (p2HpVal) p2HpVal.textContent = p2Hp + " / " + p2MaxHp;
    if (p2ShieldVal) p2ShieldVal.textContent = p2Shield;
  }

  function endCombat(outcome) {
    if (combatClockInterval) clearInterval(combatClockInterval);
    if (combatPollInterval) clearInterval(combatPollInterval);
    switchStage("DEBRIEF");
  }

  function renderDebrief() {
    const banner = document.getElementById("pvpDebriefOutcome");
    const p1DmgEl = document.getElementById("pvpP1TotalDmg");
    const p1PaceEl = document.getElementById("pvpP1AvgPace");
    const p1StreakEl = document.getElementById("pvpP1PeakStreak");
    const p1RemHp = document.getElementById("pvpP1RemHp");

    const p2DmgEl = document.getElementById("pvpP2TotalDmg");
    const p2PaceEl = document.getElementById("pvpP2AvgPace");
    const p2RemHp = document.getElementById("pvpP2RemHp");

    const isWin = p2Hp <= 0;
    if (banner) {
      banner.textContent = isWin ? "OUTCOME: VICTORY (CONQUERED OPPONENT)" : "OUTCOME: DEFEATED (OPPONENT PREVAILED)";
      banner.style.color = isWin ? "#10b981" : "#fb7185";
    }

    if (p1DmgEl) p1DmgEl.textContent = p1DamageDealt;
    if (p1PaceEl) p1PaceEl.textContent = p1Solves > 0 ? "1.24s Avg" : "—";
    if (p1StreakEl) p1StreakEl.textContent = p1PeakStreak + "x";
    if (p1RemHp) p1RemHp.textContent = p1Hp + " HP";

    if (p2DmgEl) p2DmgEl.textContent = p2DamageDealt;
    if (p2PaceEl) p2PaceEl.textContent = "1.48s Avg";
    if (p2RemHp) p2RemHp.textContent = p2Hp + " HP";

    rematchVotes = 0;
    hasVotedRematch = false;
    const rematchBtn = document.getElementById("btnPvpRematch");
    if (rematchBtn) rematchBtn.textContent = "[ REQUEST REMATCH (0/2) ]";

    try {
      let ledger = [];
      const rawLedger = localStorage.getItem("mathinik_pvp_ledger");
      if (rawLedger) ledger = JSON.parse(rawLedger) || [];
      ledger.unshift({
        roomId: roomId,
        outcome: isWin ? "VICTORY" : "DEFEAT",
        major: selectedMajor,
        opponentMajor: opponentMajor,
        opponent: userRole === "host" ? "Scholar_7109" : "Student_0492",
        damageDealt: p1DamageDealt,
        damageTaken: p2DamageDealt,
        solves: p1Solves,
        peakStreak: p1PeakStreak,
        date: new Date().toISOString()
      });
      localStorage.setItem("mathinik_pvp_ledger", JSON.stringify(ledger.slice(0, 50)));
    } catch (e) {}

    if (debriefSyncInterval) clearInterval(debriefSyncInterval);
    debriefSyncInterval = setInterval(function () {
      if (currentState !== "DEBRIEF") {
        clearInterval(debriefSyncInterval);
        return;
      }
      if (typeof fetch === "function") {
        fetch("/api/pvp/room/" + roomId)
          .then(function (res) { return res.json(); })
          .then(function (data) {
            if (data && data.room) {
              const votes = data.room.rematch_votes || [];
              if (rematchBtn && votes.length > 0) {
                rematchBtn.textContent = "[ REQUEST REMATCH (" + votes.length + "/2) ]";
              }
              if (data.room.status === "FACEOFF") {
                clearInterval(debriefSyncInterval);
                switchStage("FACEOFF");
              }
            }
          })
          .catch(function () {});
      }
    }, 1200);
  }

  function handleRematchVote() {
    if (hasVotedRematch) return;
    hasVotedRematch = true;
    rematchVotes++;
    const rematchBtn = document.getElementById("btnPvpRematch");
    if (rematchBtn) rematchBtn.textContent = "[ REQUEST REMATCH (1/2) ]";

    if (typeof fetch === "function") {
      fetch("/api/pvp/room/" + roomId, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "rematch_vote",
          player: userRole === "host" ? "p1" : "p2"
        })
      })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (data && data.room) {
            const votes = data.room.rematch_votes || [];
            if (rematchBtn) {
              rematchBtn.textContent = "[ REQUEST REMATCH (" + votes.length + "/2) ]";
            }
            if (data.room.status === "FACEOFF") {
              if (debriefSyncInterval) clearInterval(debriefSyncInterval);
              switchStage("FACEOFF");
            }
          }
        })
        .catch(function () {});
    }
  }

  function syncRoomState() {
    if (typeof fetch === "function") {
      fetch("/api/pvp/room/" + roomId)
        .then(function (res) {
          return res.json();
        })
        .then(function (data) {
          if (data && data.room) {
            if (data.room.pacing) ruleDeck.pacing = data.room.pacing;
            if (data.room.solve_clock) ruleDeck.solveClock = data.room.solve_clock;
          }
        })
        .catch(function () {});
    }
  }

  return {
    init: init,
    switchStage: switchStage,
    modifyRuleDeck: modifyRuleDeck,
    selectMajor: selectMajor,
    submitCombatAnswer: submitCombatAnswer,
    getCurrentState: function () {
      return currentState;
    },
    getP1Hp: function () {
      return p1Hp;
    },
    getP2Shield: function () {
      return p2Shield;
    },
    getIsGuestReady: function () {
      return isGuestReady;
    }
  };
})();

if (typeof window !== "undefined") {
  window.PvpController = PvpController;
  document.addEventListener("DOMContentLoaded", function () {
    PvpController.init();
  });
}
