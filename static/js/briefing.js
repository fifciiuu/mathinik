(function () {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const cfg = window.BRIEFING_CONFIG || {};
  let activeMajor = cfg.major || "CRAM";
  if (activeMajor === "CRAMMER") activeMajor = "CRAM";
  let activeRealm = cfg.realm || "OVERWORLD";
  let activeDifficulty = cfg.difficulty || "EASY";

  try {
    const savedDiff = sessionStorage.getItem("mathinik_difficulty");
    if (
      savedDiff &&
      ["easy", "medium", "hard", "nightmare"].includes(savedDiff)
    ) {
      activeDifficulty = savedDiff;
    }
  } catch (e) {}

  let activeMutators = [];
  try {
    const rawMutators = sessionStorage.getItem("mathinik_active_mutators");
    if (rawMutators) {
      activeMutators = JSON.parse(rawMutators);
      if (!Array.isArray(activeMutators)) activeMutators = [];
    }
  } catch (e) {}

  if (typeof MUTATORS_CATALOG !== "undefined") {
    activeMutators = activeMutators.filter((id) => {
      const m = MUTATORS_CATALOG[id];
      return m && (m.scope === "GENERAL" || m.scope === activeRealm);
    });
  }

  let currentStageIndex = 1;
  let tab2Unlocked = true;
  let tab3Unlocked = false;

  let selectedMilestoneRound = 5;

  const MILESTONE_CONFIG = [
    {
      round: 5,
      label: "R05 BOSS",
      tier: "BOSS",
      spanId: "msR05",
      overworldId: "boss_pythagoras",
      nethercoreId: "boss_babbage",
      defaultLore:
        "First major milestone testing foundational geometric and mechanical computing theorems.",
    },
    {
      round: 10,
      label: "R10 TITAN BOSS",
      tier: "TITAN BOSS",
      spanId: "msR10",
      overworldId: "boss_newton",
      nethercoreId: "boss_tesla",
      defaultLore:
        "Academy gatekeeper wielding classical mechanics and electromagnetic field cascades.",
    },
    {
      round: 15,
      label: "R15 BOSS",
      tier: "BOSS",
      spanId: "msR15",
      overworldId: "boss_gauss",
      nethercoreId: "boss_lovelace",
      defaultLore:
        "Intermediate checkpoint demanding rapid modular arithmetic and analytical engine mastery.",
    },
    {
      round: 20,
      label: "R20 TITAN BOSS",
      tier: "TITAN BOSS",
      spanId: "msR20",
      overworldId: "boss_euler",
      nethercoreId: "boss_neumann",
      defaultLore:
        "High-tier curriculum master executing topological network flow and architecture synthesis.",
    },
    {
      round: 25,
      label: "R25 BOSS",
      tier: "BOSS",
      spanId: "msR25",
      overworldId: "boss_descartes",
      nethercoreId: "boss_shannon",
      defaultLore:
        "Penultimate milestone evaluating Cartesian coordinate systems and information entropy limiters.",
    },
    {
      round: 30,
      label: "R30 PINNACLE BOSS",
      tier: "PINNACLE BOSS",
      spanId: "msR30",
      overworldId: "boss_einstein",
      nethercoreId: "boss_turing",
      defaultLore:
        "Pinnacle curriculum titan demanding comprehensive relativistic metric collapse or halting state resolution.",
    },
  ];

  const MUTATOR_ICONS_SVG = {
    CLOCK:
      '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',
    GRID: '<rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect>',
    EYE_OFF:
      '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>',
    LIST_PLUS:
      '<line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="16" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line><line x1="19" y1="16" x2="19" y2="22"></line><line x1="16" y1="19" x2="22" y2="19"></line>',
    SHIELD_ALERT:
      '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>',
    STOPWATCH:
      '<circle cx="12" cy="13" r="8"></circle><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="5" x2="12" y2="2"></line><line x1="10" y1="2" x2="14" y2="2"></line>',
    TRENDING_UP:
      '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline>',
    HELP_CIRCLE:
      '<circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line>',
    USER_CHECK:
      '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><polyline points="17 11 19 13 23 9"></polyline>',
    AWARD:
      '<circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>',
    TERMINAL_OFF:
      '<polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line><line x1="2" y1="2" x2="22" y2="22"></line>',
    ACTIVITY: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>',
    REFRESH_CW:
      '<polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>',
    ALERT_OCTAGON:
      '<polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"></polygon><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>',
    CODE_ERROR:
      '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>',
  };

  const TITAN_CALLSIGNS = {
    slacker_jock: "THE CAMPUS LOITERER",
    silicon_freshman: "THE CORRUPTED DAEMON",
    boss_pythagoras: "HYPERBOREAN APOLLO",
    boss_babbage: "THE GRANDFATHER OF MODERN COMPUTING",
    boss_newton: "GRAVITY'S ABSOLUTE SOVEREIGN",
    boss_tesla: "HUMANITY'S GREATEST SCIENTIST",
    boss_gauss: "THE NORTH STAR OF ARITHMETIC",
    boss_lovelace: "ENCHANTRESS OF NUMBERS",
    boss_euler: "THE BLIND SEER OF INFINITY",
    boss_neumann: "WALKING CALCULATION",
    boss_descartes: "COGITO'S VANGUARD",
    boss_shannon: "FATHER OF INFORMATION THEORY",
    boss_einstein: "THE WARPER OF SPACETIME",
    boss_turing: "THE UNIVERSAL ORACLE",
  };

  function getSignatureStatusInfo(p) {
    if (!p) return { label: "HASTE", color: "#06b6d4" };

    const rawAff = p.starterAffliction || "";
    let cleanKey = rawAff
      .replace(/^(buff_|debuff_|dot_|cc_)/, "")
      .toUpperCase();

    const affObj =
      typeof AFFLICTIONS_CATALOG !== "undefined"
        ? AFFLICTIONS_CATALOG[cleanKey]
        : null;

    if (affObj) {
      return {
        label: (affObj.name || cleanKey).toUpperCase(),
        color: affObj.primaryColor || affObj.color || p.afflictionColor || "#38bdf8",
      };
    }

    if (cleanKey && cleanKey.length > 0) {
      return {
        label: cleanKey.replace(/_/g, " "),
        color: p.afflictionColor || "#38bdf8",
      };
    }

    return { label: "HASTE", color: "#06b6d4" };
  }

  function triggerShowcaseTransition() {
    const avatar = document.getElementById("showcaseAvatarBust");
    const right = document.querySelector(".showcase-stage-right");
    [avatar, right].forEach((el) => {
      if (!el) return;
      el.classList.remove("showcase-animating");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.classList.add("showcase-animating");
        });
      });
    });
  }

  function renderMajorsGrid() {
    const container = document.getElementById("majorsGridContainer");
    if (!container || typeof MAJORS_CATALOG === "undefined") return;
    container.innerHTML = "";

    Object.entries(MAJORS_CATALOG).forEach(([key, m]) => {
      const card = document.createElement("div");
      card.className = `major-card-compact ${key === activeMajor ? "selected" : ""}`;
      card.setAttribute("data-major", key);
      card.setAttribute("data-combat-type", m.combatType);

      const combatBadgeCls =
        m.combatType === "MELEE"
          ? "badge-melee"
          : m.combatType === "HYBRID"
            ? "badge-hybrid"
            : "badge-ranged";

      let badgesHtml = `<span class="badge-capsule ${combatBadgeCls}">${m.combatType}</span>`;
      (m.damageTypes || ["PHYSICAL"]).forEach((dt) => {
        const cls =
          dt === "PHYSICAL"
            ? "badge-damage-physical"
            : dt === "MAGIC"
              ? "badge-damage-magic"
              : "badge-damage-true";
        badgesHtml += `<span class="badge-capsule ${cls}">${dt}</span>`;
      });

      const iconSvg =
        typeof GeometryFactory !== "undefined"
          ? GeometryFactory.getMajorSvg(key)
          : "";

      const moniker = (m.combatRole || m.role || "GENERAL")
        .replace(/_/g, " ")
        .toUpperCase();

      const totalBadges = 1 + (m.damageTypes || ["PHYSICAL"]).length;
      const tripleCls = totalBadges >= 3 ? " has-triple-badges" : "";

      card.innerHTML = `
        <div class="major-card-compact-head">
          <div class="major-card-compact-icon">
            ${iconSvg}
          </div>
        </div>
        <div class="major-card-compact-name">${m.title || m.name}</div>
        <div class="major-card-compact-moniker">[${moniker}]</div>
        <div class="major-card-compact-badges${tripleCls}">
          ${badgesHtml}
        </div>
      `;

      card.addEventListener("click", () => {
        selectMajor(key);
      });

      container.appendChild(card);
    });
  }

  function renderShowcaseCarousel() {
    const strip = document.getElementById("showcaseCarouselStrip");
    if (!strip || typeof MAJORS_CATALOG === "undefined") return;
    strip.innerHTML = "";

    Object.entries(MAJORS_CATALOG).forEach(([key, m]) => {
      const item = document.createElement("div");
      item.className = `showcase-thumb-item ${key === activeMajor ? "active" : ""}`;
      item.setAttribute("data-major", key);

      const iconSvg =
        typeof GeometryFactory !== "undefined"
          ? GeometryFactory.getMajorSvg(key)
          : "";

      item.innerHTML = `
        <div class="showcase-thumb-icon">${iconSvg}</div>
        <div class="showcase-thumb-label">${m.title || m.name}</div>
      `;

      item.addEventListener("click", () => {
        selectMajor(key);
      });

      strip.appendChild(item);
    });
  }

  function selectMajor(key) {
    if (typeof MAJORS_CATALOG === "undefined" || !MAJORS_CATALOG[key]) return;
    activeMajor = key;
    tab2Unlocked = true;
    const pillRealm = document.getElementById("pillTabRealm");
    if (pillRealm) pillRealm.classList.remove("locked");

    document.querySelectorAll(".major-card-compact").forEach((c) => {
      c.classList.toggle("selected", c.getAttribute("data-major") === key);
    });
    document.querySelectorAll(".showcase-thumb-item").forEach((thumb) => {
      thumb.classList.toggle("active", thumb.getAttribute("data-major") === key);
    });

    renderCandidateDossier();
    triggerShowcaseTransition();
    updateBottomDock();
  }

  function cycleShowcaseMajor(direction) {
    if (typeof MAJORS_CATALOG === "undefined") return;
    const keys = Object.keys(MAJORS_CATALOG);
    if (!keys.length) return;
    const currentIdx = keys.indexOf(activeMajor);
    const validIdx = currentIdx !== -1 ? currentIdx : 0;
    const nextIdx = (validIdx + direction + keys.length) % keys.length;
    selectMajor(keys[nextIdx]);
  }

  function renderCandidateDossier() {
    const p =
      typeof MAJORS_CATALOG !== "undefined" && MAJORS_CATALOG[activeMajor]
        ? MAJORS_CATALOG[activeMajor]
        : typeof MAJORS_CATALOG !== "undefined"
          ? MAJORS_CATALOG.CRAM
          : null;
    if (!p) return;

    const avatarBox = document.getElementById("briefingAvatarContainer");
    if (avatarBox && typeof GeometryFactory !== "undefined") {
      avatarBox.innerHTML = GeometryFactory.renderHumanoidCharacter(
        p.heroKey || "student_crammer",
        80,
        "player",
      );
    }

    const statusInfo = getSignatureStatusInfo(p);
    const monikerStr = (p.combatRole || p.role || "GENERAL")
      .replace(/_/g, " ")
      .toUpperCase();

    const titleEl = document.getElementById("briefingMajorTitle");
    if (titleEl) titleEl.textContent = (p.title || p.name).toUpperCase();

    const cBadge = document.getElementById("briefingCombatBadge");
    if (cBadge) {
      cBadge.textContent = p.combatType;
      cBadge.className = `badge-capsule ${p.combatType === "MELEE" ? "badge-melee" : p.combatType === "HYBRID" ? "badge-hybrid" : "badge-ranged"}`;
    }

    const roleBadge = document.getElementById("briefingRoleBadge");
    if (roleBadge) roleBadge.textContent = `[${monikerStr}]`;

    const specialtyBadge = document.getElementById("briefingSpecialtyBadge");
    if (specialtyBadge) {
      specialtyBadge.textContent = `[ ${statusInfo.label} ]`;
      specialtyBadge.style.borderColor = statusInfo.color;
      specialtyBadge.style.color = statusInfo.color;
      specialtyBadge.style.backgroundColor = `${statusInfo.color}20`;
      specialtyBadge.style.boxShadow = `0 0 8px ${statusInfo.color}40`;
    }

    const dmgContainer = document.getElementById("briefingDamageBadges");
    if (dmgContainer) {
      let dmgHtml = "";
      (p.damageTypes || ["PHYSICAL"]).forEach((dt) => {
        const cls =
          dt === "PHYSICAL"
            ? "badge-damage-physical"
            : dt === "MAGIC"
              ? "badge-damage-magic"
              : "badge-damage-true";
        dmgHtml += `<span class="badge-capsule ${cls}">${dt}</span> `;
      });
      dmgContainer.innerHTML = dmgHtml;
    }

    const loreBox = document.getElementById("briefingLoreBox");
    if (loreBox) loreBox.textContent = p.desc;

    const sHp = document.getElementById("statHp");
    if (sHp) sHp.textContent = p.hp;
    const sAtk = document.getElementById("statAtk");
    if (sAtk) sAtk.textContent = p.atk;
    const sSpd = document.getElementById("statSpd");
    if (sSpd) sSpd.textContent = p.spd;
    const sDef = document.getElementById("statDef");
    if (sDef) sDef.textContent = p.def || 0;
    const sRes = document.getElementById("statRes");
    if (sRes) sRes.textContent = p.res || 0;
    const sPen = document.getElementById("statPen");
    if (sPen) sPen.textContent = p.pen || 0;

    const tName = document.getElementById("briefingTraitName");
    if (tName) tName.textContent = p.traitName;
    const tDesc = document.getElementById("briefingTraitDesc");
    if (tDesc) tDesc.textContent = p.traitDesc;
    const fsName = document.getElementById("briefingFastSolveName");
    if (fsName) fsName.textContent = p.fastSolveName;
    const fsDesc = document.getElementById("briefingFastSolveDesc");
    if (fsDesc) fsDesc.textContent = p.fastSolveDesc;

    const showcaseAvatar = document.getElementById("showcaseAvatarBust");
    if (showcaseAvatar && typeof GeometryFactory !== "undefined") {
      showcaseAvatar.innerHTML = GeometryFactory.renderHumanoidCharacter(
        p.heroKey || "student_crammer",
        180,
        "player",
      );
    }

    const scTitle = document.getElementById("showcaseMajorTitle");
    if (scTitle) scTitle.textContent = (p.title || p.name).toUpperCase();

    const scRole = document.getElementById("showcaseRoleBadge");
    if (scRole) scRole.textContent = `[${monikerStr}]`;

    const scCombat = document.getElementById("showcaseCombatBadge");
    if (scCombat) {
      scCombat.textContent = p.combatType;
      scCombat.className = `badge-capsule ${p.combatType === "MELEE" ? "badge-melee" : p.combatType === "HYBRID" ? "badge-hybrid" : "badge-ranged"}`;
    }

    const scDmg = document.getElementById("showcaseDamageBadges");
    if (scDmg) {
      let dHtml = "";
      (p.damageTypes || ["PHYSICAL"]).forEach((dt) => {
        const cls =
          dt === "PHYSICAL"
            ? "badge-damage-physical"
            : dt === "MAGIC"
              ? "badge-damage-magic"
              : "badge-damage-true";
        dHtml += `<span class="badge-capsule ${cls}">${dt}</span> `;
      });
      scDmg.innerHTML = dHtml;
    }

    const scSpecialtyBadge = document.getElementById("showcaseSpecialtyBadge");
    if (scSpecialtyBadge) {
      scSpecialtyBadge.textContent = `[ ${statusInfo.label} ]`;
      scSpecialtyBadge.style.borderColor = statusInfo.color;
      scSpecialtyBadge.style.color = statusInfo.color;
      scSpecialtyBadge.style.backgroundColor = `${statusInfo.color}20`;
      scSpecialtyBadge.style.boxShadow = `0 0 8px ${statusInfo.color}40`;
    }

    const scPedestalQuote = document.getElementById("showcasePedestalQuote");
    if (scPedestalQuote) {
      scPedestalQuote.textContent = `"${p.desc}"`;
    }

    const scLore = document.getElementById("showcaseLoreBox");
    if (scLore) scLore.textContent = p.desc;

    const scHp = document.getElementById("showcaseStatHp");
    if (scHp) scHp.textContent = p.hp;
    const scAtk = document.getElementById("showcaseStatAtk");
    if (scAtk) scAtk.textContent = p.atk;
    const scSpd = document.getElementById("showcaseStatSpd");
    if (scSpd) scSpd.textContent = p.spd;
    const scDef = document.getElementById("showcaseStatDef");
    if (scDef) scDef.textContent = p.def || 0;
    const scRes = document.getElementById("showcaseStatRes");
    if (scRes) scRes.textContent = p.res || 0;
    const scPen = document.getElementById("showcaseStatPen");
    if (scPen) scPen.textContent = p.pen || 0;

    const bHp = document.getElementById("showcaseBarHp");
    if (bHp)
      bHp.style.width = `${Math.min(100, Math.max(15, (p.hp / 140) * 100))}%`;
    const bAtk = document.getElementById("showcaseBarAtk");
    if (bAtk)
      bAtk.style.width = `${Math.min(100, Math.max(15, (p.atk / 30) * 100))}%`;
    const bSpd = document.getElementById("showcaseBarSpd");
    if (bSpd)
      bSpd.style.width = `${Math.min(100, Math.max(15, (p.spd / 130) * 100))}%`;
    const bDef = document.getElementById("showcaseBarDef");
    if (bDef)
      bDef.style.width = `${Math.min(100, Math.max(10, ((p.def || 0) / 25) * 100))}%`;
    const bRes = document.getElementById("showcaseBarRes");
    if (bRes)
      bRes.style.width = `${Math.min(100, Math.max(10, ((p.res || 0) / 25) * 100))}%`;
    const bPen = document.getElementById("showcaseBarPen");
    if (bPen)
      bPen.style.width = `${Math.min(100, Math.max(10, ((p.pen || 0) / 20) * 100))}%`;

    const scTraitName = document.getElementById("showcaseTraitName");
    if (scTraitName) scTraitName.textContent = p.traitName;
    const scTraitDesc = document.getElementById("showcaseTraitDesc");
    if (scTraitDesc) scTraitDesc.textContent = p.traitDesc;
    const scFsName = document.getElementById("showcaseFastSolveName");
    if (scFsName) scFsName.textContent = p.fastSolveName;
    const scFsDesc = document.getElementById("showcaseFastSolveDesc");
    if (scFsDesc) scFsDesc.textContent = p.fastSolveDesc;

    document.querySelectorAll(".showcase-thumb-item").forEach((thumb) => {
      thumb.classList.toggle(
        "active",
        thumb.getAttribute("data-major") === activeMajor,
      );
    });
  }

  function cycleReconBoss(direction) {
    const currentIdx = MILESTONE_CONFIG.findIndex(
      (c) => c.round === selectedMilestoneRound,
    );
    const validIdx = currentIdx !== -1 ? currentIdx : 0;
    const nextIdx =
      (validIdx + direction + MILESTONE_CONFIG.length) %
      MILESTONE_CONFIG.length;
    selectedMilestoneRound = MILESTONE_CONFIG[nextIdx].round;
    renderReconAndMilestones();
  }
  window.cycleReconBoss = cycleReconBoss;

  function renderReconAndMilestones() {
    MILESTONE_CONFIG.forEach((cfg) => {
      const eid =
        activeRealm === "OVERWORLD" ? cfg.overworldId : cfg.nethercoreId;
      const enemy =
        typeof ENEMIES_CATALOG !== "undefined" ? ENEMIES_CATALOG[eid] : null;
      const span = document.getElementById(cfg.spanId);
      if (span) {
        span.textContent = enemy ? enemy.name : eid;
      }
    });

    const activeCfg =
      MILESTONE_CONFIG.find((c) => c.round === selectedMilestoneRound) ||
      MILESTONE_CONFIG[0];
    const enemyId =
      activeRealm === "OVERWORLD"
        ? activeCfg.overworldId
        : activeCfg.nethercoreId;
    const enemy =
      typeof ENEMIES_CATALOG !== "undefined" ? ENEMIES_CATALOG[enemyId] : null;

    let tierCls = "tier-boss";
    if (activeCfg.tier === "TITAN BOSS") {
      tierCls = "tier-titan";
    } else if (activeCfg.tier === "PINNACLE BOSS") {
      tierCls = "tier-pinnacle";
    }

    const threatCard = document.getElementById("reconThreatCard");
    if (threatCard) {
      threatCard.classList.remove("tier-boss", "tier-titan", "tier-pinnacle");
      threatCard.classList.add(tierCls);
    }

    const roundTag = document.getElementById("reconRoundTag");
    if (roundTag) {
      roundTag.className = `recon-round-tag recon-boss-tag ${tierCls}`;
      roundTag.textContent = `ROUND ${activeCfg.round} ENCOUNTER • ${activeCfg.tier}`;
    }

    const stepCounter = document.getElementById("reconStepCounter");
    if (stepCounter) {
      const idx = MILESTONE_CONFIG.findIndex(
        (c) => c.round === selectedMilestoneRound,
      );
      const pos = idx !== -1 ? idx + 1 : 1;
      stepCounter.textContent = `${pos}/${MILESTONE_CONFIG.length}`;
    }

    const enemyNameEl = document.getElementById("reconEnemyName");
    if (enemyNameEl) {
      enemyNameEl.textContent = enemy ? enemy.name : enemyId;
    }

    const statsEl = document.getElementById("reconEnemyStats");
    if (statsEl) {
      const hp = (enemy && enemy.hp) || 0;
      const atk = (enemy && enemy.atk) || 0;
      const spd = (enemy && enemy.spd) || 0;
      const def = (enemy && enemy.def) || 0;
      const res = (enemy && enemy.res) || 0;
      const pen = (enemy && enemy.pen) || 0;
      statsEl.innerHTML = `
        <span class="stat-chip stat-chip-hp">HP <b>${hp}</b></span>
        <span class="stat-chip stat-chip-atk">ATK <b>${atk}</b></span>
        <span class="stat-chip stat-chip-spd">SPD <b>${spd}</b></span>
        <span class="stat-chip stat-chip-def">DEF <b>${def}</b></span>
        <span class="stat-chip stat-chip-res">RES <b>${res}</b></span>
        <span class="stat-chip stat-chip-pen">PEN <b>${pen}</b></span>
      `;
    }

    const loreEl = document.getElementById("reconLoreText");
    if (loreEl) {
      loreEl.textContent =
        (enemy && (enemy.lore || enemy.desc)) || activeCfg.defaultLore;
    }

    const reconAvatarBox = document.getElementById("reconAvatarBox");
    if (reconAvatarBox && typeof GeometryFactory !== "undefined") {
      const assetKey = (enemy && enemy.assetKey) || enemyId;
      reconAvatarBox.innerHTML = GeometryFactory.renderHumanoidCharacter(
        assetKey,
        70,
        "inspect",
      );
    }

    const callsign =
      (enemy && (enemy.moniker || enemy.academicMoniker)) ||
      TITAN_CALLSIGNS[enemyId] ||
      (enemy ? enemy.name.toUpperCase() : "UNKNOWN HOSTILE");
    const callsignEl = document.getElementById("reconCallsign");
    if (callsignEl) {
      callsignEl.textContent = callsign;
    }

    const intelTitle = document.getElementById("realmIntelTitle");
    const intelBody = document.getElementById("realmIntelBody");
    if (intelTitle && intelBody) {
      intelTitle.textContent = `${(enemy ? enemy.name : enemyId).toUpperCase()} :: TACTICAL THREAT ASSESSMENT`;
      intelBody.textContent =
        (enemy && (enemy.lore || enemy.desc)) || activeCfg.defaultLore;
    }

    const hazardsList = document.getElementById("reconHazardsList");
    if (hazardsList) {
      const intents = (enemy && enemy.intents) || [];
      if (intents.length === 0) {
        hazardsList.innerHTML =
          '<span class="hazards-empty" style="font-size: 11px; color: var(--text-muted);">Standard direct arithmetic strikes telegraphed.</span>';
      } else {
        hazardsList.innerHTML = intents
          .map((it) => {
            const dmgType = (
              it.damageType ||
              it.type ||
              "PHYSICAL"
            ).toUpperCase();
            const dmgCls = `badge-damage-${dmgType.toLowerCase()}`;
            const hName = it.name || it.label || it.type || "Hostile Strike";
            const hDesc = it.desc || "Hostile operational strike telegraphed.";
            return `<div class="recon-hazard-card"><div class="recon-hazard-row-1"><span class="badge-damage ${dmgCls}">[${dmgType}]</span> <strong class="recon-hazard-title">${hName}</strong></div><div class="recon-hazard-row-2">${hDesc}</div></div>`;
          })
          .join("");
      }
    }
  }

  function renderMutatorsGrid() {
    const container = document.getElementById("mutatorsCatalogGrid");
    if (!container || typeof MUTATORS_CATALOG === "undefined") return;
    container.innerHTML = "";

    const activeFilterBtn = document.querySelector(".scope-filter-btn.active");
    const activeScope = activeFilterBtn
      ? activeFilterBtn.getAttribute("data-scope")
      : "ALL";

    Object.values(MUTATORS_CATALOG).forEach((m) => {
      if (activeScope !== "ALL" && m.scope !== activeScope) {
        return;
      }

      const isRealmIncompatible =
        m.scope !== "GENERAL" && m.scope !== activeRealm;
      const isEngaged = activeMutators.includes(m.id);

      const card = document.createElement("div");
      card.className = `mutator-toggle-card ${isEngaged ? "active" : ""} ${isRealmIncompatible ? "locked-realm" : ""}`;
      card.setAttribute("data-mutator", m.id);
      card.setAttribute("data-scope", m.scope);

      const iconSvg = MUTATOR_ICONS_SVG[m.icon] || MUTATOR_ICONS_SVG.CLOCK;
      const scopeCls =
        m.scope === "OVERWORLD"
          ? "scope-overworld"
          : m.scope === "NETHERCORE"
            ? "scope-nethercore"
            : "scope-general";
      const statusText = isRealmIncompatible
        ? "REALM LOCKED"
        : isEngaged
          ? "ENGAGED"
          : "STANDBY";

      card.innerHTML = `
        <div class="mutator-card-header">
          <span class="mutator-card-title">${m.name}</span>
          <span class="mutator-status-pill">${statusText}</span>
        </div>
        <div class="mutator-card-top">
          <div class="mutator-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${iconSvg}</svg>
          </div>
          <div class="mutator-badges">
            <span class="mutator-scope-badge ${scopeCls}">${m.scope}</span>
            <span class="mutator-tag-badge">${m.tag}</span>
          </div>
        </div>
        <div class="mutator-effects-box">
          <div class="mutator-effect-positive">
            <svg class="effect-icon-pos" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            <span>${m.descPositive}</span>
          </div>
          <div class="mutator-effect-negative">
            <svg class="effect-icon-neg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            <span>${m.descNegative}</span>
          </div>
        </div>
      `;

      card.addEventListener("click", () => {
        if (isRealmIncompatible) return;
        toggleMutator(m.id);
      });

      container.appendChild(card);
    });

    renderActiveDeck();
  }

  function renderActiveDeck() {
    const countEl = document.getElementById("activeDeckCount");
    const chipsEl = document.getElementById("activeDeckChips");
    if (!countEl || !chipsEl) return;

    countEl.textContent = `${activeMutators.length} Engaged`;

    if (activeMutators.length === 0) {
      chipsEl.innerHTML =
        '<span class="deck-empty-label">Standard Curriculum (0 Modifiers Active)</span>';
      return;
    }

    let chipsHtml = "";
    activeMutators.forEach((id) => {
      const m =
        typeof MUTATORS_CATALOG !== "undefined" ? MUTATORS_CATALOG[id] : null;
      const label = m ? m.name : id.toUpperCase();
      chipsHtml += `
        <div class="active-mutator-chip" data-mutator="${id}">
          <span>${label}</span>
          <button type="button" class="btn-remove-mutator" data-remove="${id}" title="Remove modifier"><svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>
        </div>
      `;
    });
    chipsEl.innerHTML = chipsHtml;

    chipsEl.querySelectorAll(".btn-remove-mutator").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const removeId = btn.getAttribute("data-remove");
        toggleMutator(removeId);
      });
    });
  }

  function toggleMutator(key) {
    if (activeMutators.includes(key)) {
      activeMutators = activeMutators.filter((m) => m !== key);
    } else {
      activeMutators.push(key);
    }
    try {
      sessionStorage.setItem(
        "mathinik_active_mutators",
        JSON.stringify(activeMutators),
      );
    } catch (e) {}

    renderMutatorsGrid();
    updateBottomDock();
  }

  function syncRealmAndDifficultyUI() {
    const cardOW = document.getElementById("cardOverworld");
    const cardNC = document.getElementById("cardNethercore");
    if (activeRealm === "OVERWORLD") {
      if (cardOW) cardOW.classList.add("active");
      if (cardNC) cardNC.classList.remove("active");
    } else {
      if (cardNC) cardNC.classList.add("active");
      if (cardOW) cardOW.classList.remove("active");
    }

    const isDynamicScaling =
      (typeof window !== "undefined" &&
        window.settingsManager &&
        window.settingsManager.dynamicMathScaling) ||
      (typeof localStorage !== "undefined" &&
        localStorage.getItem("mathinik_dynamic_scaling") === "true");

    document.querySelectorAll(".diff-pill-btn").forEach((btn) => {
      if (isDynamicScaling) {
        btn.style.opacity = "0.45";
        btn.style.pointerEvents = "none";
      } else {
        btn.style.opacity = "";
        btn.style.pointerEvents = "";
      }
      if (btn.getAttribute("data-difficulty") === activeDifficulty) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    renderReconAndMilestones();
    updateBottomDock();
  }

  function handleRealmSwitch(newRealm) {
    if (activeRealm !== newRealm) {
      activeRealm = newRealm;
      if (typeof MUTATORS_CATALOG !== "undefined") {
        activeMutators = activeMutators.filter((id) => {
          const m = MUTATORS_CATALOG[id];
          return m && (m.scope === "GENERAL" || m.scope === activeRealm);
        });
      }
      try {
        sessionStorage.setItem(
          "mathinik_active_mutators",
          JSON.stringify(activeMutators),
        );
        sessionStorage.setItem("mathinik_realm", activeRealm);
      } catch (e) {}
    }

    tab3Unlocked = true;
    const pTab = document.getElementById("pillTabMutators");
    if (pTab) pTab.classList.remove("locked");
    syncRealmAndDifficultyUI();
    renderMutatorsGrid();
  }

  function updateBottomDock() {
    const p =
      typeof MAJORS_CATALOG !== "undefined" && MAJORS_CATALOG[activeMajor]
        ? MAJORS_CATALOG[activeMajor]
        : null;
    if (p) {
      const dName = document.getElementById("dockMajorName");
      if (dName) dName.textContent = p.title || p.name;
      const cBadge = document.getElementById("dockCombatBadge");
      if (cBadge) {
        cBadge.textContent = p.combatType;
        cBadge.className = `major-combat-badge ${p.combatType === "MELEE" ? "badge-melee" : p.combatType === "HYBRID" ? "badge-hybrid" : "badge-ranged"}`;
      }
      const dTypes = p.damageTypes || ["PHYSICAL"];
      const dmgBadge = document.getElementById("dockDmgBadge");
      if (dmgBadge) {
        let dmgHtml = "";
        dTypes.forEach((dt) => {
          const cls =
            dt === "PHYSICAL"
              ? "badge-dmg-physical"
              : dt === "MAGIC"
                ? "badge-dmg-magic"
                : "badge-dmg-true";
          dmgHtml += `<span class="badge-capsule ${cls}">${dt}</span>`;
        });
        dmgBadge.innerHTML = dmgHtml;
      }
    }

    const rName = document.getElementById("dockRealmName");
    if (rName) {
      rName.textContent =
        activeRealm === "OVERWORLD" ? "THE OVERWORLD" : "THE NETHERCORE";
    }
    const diffName = document.getElementById("dockDiffName");
    if (diffName) diffName.textContent = activeDifficulty.toUpperCase();
    const mCount = document.getElementById("dockMutatorsCount");
    if (mCount) mCount.textContent = `${activeMutators.length} ACTIVE`;

    const btnBack = document.getElementById("dockBtnBack");
    const btnProceed = document.getElementById("dockBtnProceed");
    const btnLaunch = document.getElementById("btnCommenceExam");

    if (currentStageIndex === 1) {
      if (btnBack) btnBack.classList.add("hidden");
      if (btnProceed) {
        btnProceed.classList.remove("hidden");
        btnProceed.textContent = "PROCEED TO REALM SELECTION";
      }
      if (btnLaunch) btnLaunch.classList.add("hidden");
    } else if (currentStageIndex === 2) {
      if (btnBack) {
        btnBack.classList.remove("hidden");
        btnBack.textContent = "CHANGE DISCIPLINE";
      }
      if (btnProceed) {
        btnProceed.classList.remove("hidden");
        btnProceed.textContent = "PROCEED TO MUTATORS";
      }
      if (btnLaunch) btnLaunch.classList.add("hidden");
    } else if (currentStageIndex === 3) {
      if (btnBack) {
        btnBack.classList.remove("hidden");
        btnBack.textContent = "BACK TO REALM";
      }
      if (btnProceed) btnProceed.classList.add("hidden");
      if (btnLaunch) btnLaunch.classList.remove("hidden");
    }
  }

  function switchStage(stageNum) {
    if (stageNum === 2 && !tab2Unlocked) return;
    if (stageNum === 3 && !tab3Unlocked) return;

    currentStageIndex = stageNum;

    const pDisc = document.getElementById("tabPaneDiscipline");
    const pRealm = document.getElementById("tabPaneRealm");
    const pMut = document.getElementById("tabPaneMutators");
    if (pDisc) pDisc.classList.toggle("active", stageNum === 1);
    if (pRealm) pRealm.classList.toggle("active", stageNum === 2);
    if (pMut) pMut.classList.toggle("active", stageNum === 3);

    const pill1 = document.getElementById("pillTabDiscipline");
    const pill2 = document.getElementById("pillTabRealm");
    const pill3 = document.getElementById("pillTabMutators");

    if (pill1) {
      pill1.classList.toggle("active", stageNum === 1);
      pill1.classList.toggle("completed", stageNum > 1);
    }
    if (pill2) {
      pill2.classList.toggle("active", stageNum === 2);
      pill2.classList.toggle("completed", stageNum > 2);
      pill2.classList.toggle("locked", !tab2Unlocked);
    }
    if (pill3) {
      pill3.classList.toggle("active", stageNum === 3);
      pill3.classList.toggle("locked", !tab3Unlocked);
    }

    updateBottomDock();
  }

  function bindEvents() {
    const pill1 = document.getElementById("pillTabDiscipline");
    if (pill1) pill1.addEventListener("click", () => switchStage(1));
    const pill2 = document.getElementById("pillTabRealm");
    if (pill2) pill2.addEventListener("click", () => switchStage(2));
    const pill3 = document.getElementById("pillTabMutators");
    if (pill3) pill3.addEventListener("click", () => switchStage(3));

    const btnProceed = document.getElementById("dockBtnProceed");
    if (btnProceed) {
      btnProceed.addEventListener("click", () => {
        if (currentStageIndex === 1) {
          tab2Unlocked = true;
          const pR = document.getElementById("pillTabRealm");
          if (pR) pR.classList.remove("locked");
          switchStage(2);
        } else if (currentStageIndex === 2) {
          tab3Unlocked = true;
          const pM = document.getElementById("pillTabMutators");
          if (pM) pM.classList.remove("locked");
          switchStage(3);
        }
      });
    }

    const btnBack = document.getElementById("dockBtnBack");
    if (btnBack) {
      btnBack.addEventListener("click", () => {
        if (currentStageIndex === 2) {
          switchStage(1);
        } else if (currentStageIndex === 3) {
          switchStage(2);
        }
      });
    }

    const cardOW = document.getElementById("cardOverworld");
    if (cardOW) {
      cardOW.addEventListener("click", () => handleRealmSwitch("OVERWORLD"));
    }
    const cardNC = document.getElementById("cardNethercore");
    if (cardNC) {
      cardNC.addEventListener("click", () => handleRealmSwitch("NETHERCORE"));
    }

    document.querySelectorAll(".diff-pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDifficulty = btn.getAttribute("data-difficulty");
        try {
          sessionStorage.setItem("mathinik_difficulty", activeDifficulty);
        } catch (e) {}
        syncRealmAndDifficultyUI();
      });
    });

    document.querySelectorAll(".role-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll(".role-filter-btn")
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const f = btn.getAttribute("data-filter");
        document.querySelectorAll(".major-card-compact").forEach((card) => {
          if (f === "ALL" || card.getAttribute("data-combat-type") === f) {
            card.classList.remove("hidden");
          } else {
            card.classList.add("hidden");
          }
        });
      });
    });

    document.querySelectorAll(".scope-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll(".scope-filter-btn")
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderMutatorsGrid();
      });
    });

    const btnCommenceExam = document.getElementById("btnCommenceExam");
    if (btnCommenceExam) {
      btnCommenceExam.addEventListener("click", () => {
        if (window.settingsManager && window.settingsManager.sfx) {
          window.settingsManager.sfx.ensureReady();
          if (window.settingsManager.sfx.playKeyClick) {
            window.settingsManager.sfx.playKeyClick();
          }
        }
        try {
          sessionStorage.setItem(
            "mathinik_active_mutators",
            JSON.stringify(activeMutators),
          );
          sessionStorage.setItem("mathinik_realm", activeRealm);
          sessionStorage.setItem("mathinik_difficulty", activeDifficulty);
        } catch (e) {}

        const examSeedInput = document.getElementById("examSeedInput");
        let seedParam = "";
        if (examSeedInput && examSeedInput.value.trim()) {
          const sVal = examSeedInput.value.trim().toUpperCase();
          try {
            sessionStorage.setItem("mathinik_exam_seed", sVal);
          } catch (e) {}
          seedParam = `&seed=${encodeURIComponent(sVal)}`;
        }

        const mutParam =
          activeMutators.length > 0
            ? `&mutators=${encodeURIComponent(activeMutators.join(","))}`
            : "";
        const targetUrl = `/battle?major=${activeMajor}&realm=${activeRealm}&difficulty=${activeDifficulty}${mutParam}${seedParam}`;
        if (typeof window.navigateWithCurtain === "function") {
          window.navigateWithCurtain(targetUrl, "briefingCurtain");
        } else {
          window.location.href = targetUrl;
        }
      });
    }

    const btnBriefingSettings = document.getElementById("btnBriefingSettings");
    if (btnBriefingSettings) {
      btnBriefingSettings.addEventListener("click", () => {
        if (window.settingsManager) {
          window.settingsManager.open();
        }
      });
    }

    const btnReconPrev = document.getElementById("btnReconPrev");
    if (btnReconPrev) {
      btnReconPrev.addEventListener("click", () => cycleReconBoss(-1));
    }
    const btnReconNext = document.getElementById("btnReconNext");
    if (btnReconNext) {
      btnReconNext.addEventListener("click", () => cycleReconBoss(1));
    }

    const btnViewShowcase = document.getElementById("btnViewShowcase");
    if (btnViewShowcase) {
      btnViewShowcase.addEventListener("click", () => setViewMode("showcase"));
    }
    const btnViewMatrix = document.getElementById("btnViewMatrix");
    if (btnViewMatrix) {
      btnViewMatrix.addEventListener("click", () => setViewMode("matrix"));
    }

    const btnScPrev = document.getElementById("btnShowcasePrev");
    if (btnScPrev) {
      btnScPrev.addEventListener("click", () => cycleShowcaseMajor(-1));
    }
    const btnScNext = document.getElementById("btnShowcaseNext");
    if (btnScNext) {
      btnScNext.addEventListener("click", () => cycleShowcaseMajor(1));
    }

    const btnGenSeed = document.getElementById("btnGenerateExamSeed");
    if (btnGenSeed) {
      btnGenSeed.addEventListener("click", () => {
        const hex = Math.floor(Math.random() * 0xffff)
          .toString(16)
          .toUpperCase()
          .padStart(4, "0");
        const seedStr = `EXAM-${hex}`;
        const input = document.getElementById("examSeedInput");
        if (input) {
          input.value = seedStr;
          try {
            sessionStorage.setItem("mathinik_exam_seed", seedStr);
          } catch (e) {}
        }
      });
    }

    window.addEventListener("keydown", (e) => {
      if (currentStageIndex !== 1) return;
      if (briefingViewMode !== "showcase") return;
      const settingsModal = document.getElementById("settingsModal");
      if (settingsModal && settingsModal.classList.contains("active")) return;
      const modalBackdrop = document.querySelector(
        ".modal-backdrop:not([style*='display: none'])",
      );
      if (modalBackdrop) return;
      if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName))
        return;
      if (e.key === "ArrowLeft") {
        cycleShowcaseMajor(-1);
      } else if (e.key === "ArrowRight") {
        cycleShowcaseMajor(1);
      }
    });
  }

  let briefingViewMode = "showcase";
  try {
    const savedMode = localStorage.getItem("mathinik_briefing_view_mode");
    if (savedMode === "matrix" || savedMode === "showcase") {
      briefingViewMode = savedMode;
    }
  } catch (e) {}

  function setViewMode(mode) {
    briefingViewMode = mode;
    try {
      localStorage.setItem("mathinik_briefing_view_mode", mode);
    } catch (e) {}

    const isShowcase = mode === "showcase";
    const btnShowcase = document.getElementById("btnViewShowcase");
    const btnMatrix = document.getElementById("btnViewMatrix");
    const stageShowcase = document.getElementById("briefingShowcaseStage");
    const stageMatrix = document.getElementById("briefingMatrixStage");

    if (btnShowcase) btnShowcase.classList.toggle("active", isShowcase);
    if (btnMatrix) btnMatrix.classList.toggle("active", !isShowcase);
    if (stageShowcase) stageShowcase.classList.toggle("hidden", !isShowcase);
    if (stageMatrix) stageMatrix.classList.toggle("hidden", isShowcase);
    const filterRow = document.getElementById("disciplineFilterRow");
    if (filterRow) filterRow.style.display = isShowcase ? "none" : "flex";
  }

  function init() {
    bindEvents();
    renderMajorsGrid();
    renderShowcaseCarousel();
    renderCandidateDossier();
    setViewMode(briefingViewMode);
    syncRealmAndDifficultyUI();
    renderMutatorsGrid();
    updateBottomDock();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
