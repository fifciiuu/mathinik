class DebriefController {
  static init() {
    let run = null;
    const SM =
      (typeof window !== "undefined" &&
        window.Mathinik &&
        window.Mathinik.Core &&
        window.Mathinik.Core.StorageManager) ||
      (typeof StorageManager !== "undefined" ? StorageManager : null);

    if (SM) {
      run = SM.getCompletedRun();
      if (!run) {
        run = SM.getLastRun();
      }
    }

    if (!run) {
      if (typeof window !== "undefined") {
        window.location.href = "/";
      }
      return;
    }

    if (SM && typeof SM.recordRun === "function") {
      SM.recordRun(run);
    }
    if (typeof sessionStorage !== "undefined") {
      try {
        sessionStorage.removeItem("mathinik_battle_session");
      } catch (e) {}
    }

    this.hydrateSummary(run);
    this.hydrateRadar(run);
    this.hydrateTelemetry(run);
    this.hydrateSynergies(run);
    this.hydrateSyllabus(run);
    this.bindExitActions();

    const curtain = document.getElementById("debriefCurtain");
    if (curtain) {
      requestAnimationFrame(() => {
        curtain.classList.add("curtain-revealing");
        setTimeout(() => {
          curtain.classList.remove("active", "curtain-revealing");
        }, 360);
      });
    }
  }

  static hydrateSummary(run) {
    const nameEl = document.getElementById("candidatePlayerName");
    if (nameEl) {
      nameEl.textContent = run.playerName || run.player_name || "Student";
    }

    const majorEl = document.getElementById("candidateMajorBadge");
    const majorVal = run.major || "CRAM";
    if (majorEl) {
      majorEl.textContent = majorVal;
    }

    const rankBanner = document.getElementById("candidateGradRank");
    if (rankBanner) {
      const outcome = String(run.outcome || "").toUpperCase();
      const rounds = Number(run.roundsCleared || run.round_reached || 0);
      if (outcome === "VICTORY" || outcome === "GRADUATE" || rounds >= 30) {
        if (rounds > 30) {
          rankBanner.textContent = "HONORARY RETIREMENT";
          rankBanner.className = "candidate-rank-banner rank-endless";
        } else {
          rankBanner.textContent = "SUMMA CUM LAUDE";
          rankBanner.className = "candidate-rank-banner";
        }
      } else {
        rankBanner.textContent = "ACADEMIC PROBATION";
        rankBanner.className = "candidate-rank-banner rank-defeat";
      }
    }

    const realmEl = document.getElementById("debriefRealm");
    if (realmEl) realmEl.textContent = run.realm || "OVERWORLD";

    const diffEl = document.getElementById("debriefDifficulty");
    if (diffEl) {
      diffEl.textContent = String(run.difficulty || "MEDIUM").toUpperCase();
    }

    const causeEl = document.getElementById("debriefCauseOfDeath");
    if (causeEl) {
      causeEl.textContent = run.causeOfDeath || run.outcome || "GRADUATION";
    }

    const avatarBox = document.getElementById("candidateAvatarContainer");
    if (avatarBox) {
      const GF =
        (typeof window !== "undefined" &&
          window.Mathinik &&
          window.Mathinik.Render &&
          window.Mathinik.Render.GeometryFactory) ||
        (typeof GeometryFactory !== "undefined" ? GeometryFactory : null);

      if (GF && typeof GF.renderHumanoidCharacter === "function") {
        const majorKey = String(majorVal || "CRAM").toUpperCase();
        avatarBox.innerHTML = GF.renderHumanoidCharacter(
          majorKey,
          96,
          "player",
          {
            major: majorKey,
            gender: "neutral",
            scale: 0.8,
          },
        );
      } else if (GF && typeof GF.renderMajorEmblemSvg === "function") {
        avatarBox.innerHTML = GF.renderMajorEmblemSvg(majorVal, 48);
      }
    }
  }

  static renderRadarSvg(run, options = {}) {
    const cx = options.cx || 160;
    const cy = options.cy || 110;
    const r = options.radius || 75;
    const viewBox = options.viewBox || "0 0 320 220";

    const diag = (run && run.diagnostics) || {};
    const thinkMs = diag.avgThinkMs || (run && run.think_ms) || 1200;
    const speedScore = Math.max(0.2, Math.min(1.0, 1.0 - (thinkMs - 600) / 2400));
    const accuracy = Number(run && run.accuracy ? run.accuracy : 85);
    const precScore = Math.max(0.2, Math.min(1.0, accuracy / 100));
    const mitigated = Number(diag.mitigatedDmg || 0);
    const taken = Number(diag.damageTaken || 0);
    const mitScore = mitigated + taken > 0 ? Math.max(0.25, Math.min(1.0, mitigated / (mitigated + taken + 10) * 1.5)) : 0.5;
    const rounds = Number((run && (run.roundsCleared || run.round_reached)) || 30);
    const endurScore = Math.max(0.2, Math.min(1.0, rounds / 30));
    const outcome = String((run && run.outcome) || "").toUpperCase();
    const compScore = outcome.includes("DEFEAT") ? 0.45 : 0.9;
    const fastSolves = Number((run && run.fastSolves) || 5);
    const burstScore = Math.max(0.25, Math.min(1.0, 0.4 + (fastSolves / 20)));

    const axes = [
      { name: "Speed", score: speedScore, angle: -Math.PI / 2 },
      { name: "Precision", score: precScore, angle: -Math.PI / 6 },
      { name: "Mitigation", score: mitScore, angle: Math.PI / 6 },
      { name: "Endurance", score: endurScore, angle: Math.PI / 2 },
      { name: "Composure", score: compScore, angle: (5 * Math.PI) / 6 },
      { name: "Burst", score: burstScore, angle: (7 * Math.PI) / 6 },
    ];

    const rings = [0.25, 0.5, 0.75, 1.0];
    let ringPaths = "";
    rings.forEach((ringPct) => {
      const ringPts = axes
        .map((a) => {
          const x = cx + Math.cos(a.angle) * r * ringPct;
          const y = cy + Math.sin(a.angle) * r * ringPct;
          return `${x.toFixed(1)},${y.toFixed(1)}`;
        })
        .join(" ");
      ringPaths += `<polygon points="${ringPts}" fill="none" stroke="rgba(56, 189, 248, 0.15)" stroke-width="1"/>`;
    });

    let spokePaths = "";
    axes.forEach((a) => {
      const x = cx + Math.cos(a.angle) * r;
      const y = cy + Math.sin(a.angle) * r;
      spokePaths += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(56, 189, 248, 0.2)" stroke-width="1"/>`;
    });

    const polyPts = axes
      .map((a) => {
        const x = cx + Math.cos(a.angle) * r * a.score;
        const y = cy + Math.sin(a.angle) * r * a.score;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");

    let labelSvgs = "";
    axes.forEach((a) => {
      const lx = cx + Math.cos(a.angle) * (r + 18);
      const ly = cy + Math.sin(a.angle) * (r + 14) + 3;
      labelSvgs += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="#cbd5e1" font-size="9" font-weight="800" font-family="ui-monospace, monospace" text-anchor="middle" letter-spacing="0.5">${a.name}</text>`;
    });

    let vertexDots = "";
    axes.forEach((a) => {
      const vx = cx + Math.cos(a.angle) * r * a.score;
      const vy = cy + Math.sin(a.angle) * r * a.score;
      vertexDots += `<circle cx="${vx.toFixed(1)}" cy="${vy.toFixed(1)}" r="3" fill="#10b981" stroke="#38bdf8" stroke-width="1.5"/>`;
    });

    return `
      <svg class="radar-chart-svg" viewBox="${viewBox}" width="100%" height="100%">
        <defs>
          <radialGradient id="radarAreaGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.35"/>
            <stop offset="70%" stop-color="#10b981" stop-opacity="0.2"/>
            <stop offset="100%" stop-color="#10b981" stop-opacity="0.05"/>
          </radialGradient>
          <filter id="radarGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur"/>
            <feComposite in="SourceGraphic" in2="blur" operator="over"/>
          </filter>
        </defs>
        ${ringPaths}
        ${spokePaths}
        <polygon points="${polyPts}" fill="url(#radarAreaGradient)" stroke="#10b981" stroke-width="2" filter="url(#radarGlow)"/>
        ${vertexDots}
        ${labelSvgs}
      </svg>
    `;
  }

  static hydrateRadar(run) {
    const radarBox = document.getElementById("radarChartContainer");
    if (radarBox) {
      radarBox.innerHTML = this.renderRadarSvg(run);
    }

    const medianEl = document.getElementById("transcriptOverallMedian");
    if (medianEl) {
      const thinkMs = run.diagnostics?.avgThinkMs || run.think_ms || null;
      medianEl.textContent = thinkMs ? `${(thinkMs / 1000).toFixed(2)}s` : "1.45s";
    }

    const accEl = document.getElementById("transcriptOverallAccuracy");
    if (accEl) {
      accEl.textContent = run.accuracy ? `${run.accuracy}%` : "100%";
    }

    const statusEl = document.getElementById("transcriptExamStatus");
    if (statusEl) {
      const rounds = Number(run.roundsCleared || run.round_reached || 0);
      statusEl.textContent = rounds >= 30 ? "HONOR ROLL" : "REMEDIATION";
    }

    const opsGrid = document.getElementById("transcriptOperationsGrid");
    if (opsGrid) {
      const stats = run.operationStats || {};
      const renderOps =
        (typeof window !== "undefined" && window.renderOperationStatsGrid) || null;
      if (typeof renderOps === "function") {
        renderOps({ operationStats: stats }, opsGrid, {
          isCareer: false,
          showOverallHeader: false,
        });
      }
    }
  }

  static hydrateTelemetry(run) {
    const roundsEl = document.getElementById("debriefRoundsCleared");
    if (roundsEl) {
      roundsEl.textContent = run.roundsCleared || run.round_reached || "30";
    }

    const timeEl = document.getElementById("telemetryTotalTime");
    if (timeEl) {
      timeEl.textContent = run.totalTime || "00:00";
    }

    const accEl = document.getElementById("telemetryAccuracy");
    if (accEl) {
      accEl.textContent = run.accuracy ? `${run.accuracy}%` : "0%";
    }

    const solvesEl = document.getElementById("telemetrySolves");
    if (solvesEl) {
      solvesEl.textContent = run.fastSolves || "0";
    }

    const diag = run.diagnostics || {};
    const dmgDealtEl = document.getElementById("telemetryDmgDealt");
    if (dmgDealtEl) dmgDealtEl.textContent = diag.totalDmgDealt || "0";

    const dmgTakenEl = document.getElementById("telemetryDmgTaken");
    if (dmgTakenEl) dmgTakenEl.textContent = diag.damageTaken || "0";

    const mitigatedEl = document.getElementById("telemetryMitigated");
    if (mitigatedEl) mitigatedEl.textContent = diag.mitigatedDmg || "0";

    const splitGrid = document.getElementById("splitSummaryGrid");
    if (splitGrid) {
      const splits = run.splits || [];
      if (Array.isArray(splits) && splits.length > 0) {
        splitGrid.innerHTML = splits
          .map((sp, idx) => {
            const roundNum = idx + 1;
            const timeStr = typeof sp === "object" ? sp.splitTime || sp.time || "00:00" : String(sp);
            return `<div class="split-row"><span class="split-name">Round ${roundNum}</span><span class="split-time">${timeStr}</span></div>`;
          })
          .join("");
      } else {
        splitGrid.innerHTML = '<div class="split-row"><span class="split-name">Final Standard Split</span><span class="split-time">' + (run.totalTime || "00:00") + '</span></div>';
      }
    }
  }

  static hydrateSynergies(run) {
    const track = document.getElementById("synergyChainTrack");
    const countEl = document.getElementById("debriefSynergiesCount");
    if (!track) return;

    const catalog =
      (typeof window !== "undefined" && window.PERKS_CATALOG) ||
      (typeof PERKS_CATALOG !== "undefined" ? PERKS_CATALOG : {});
    const setsCatalog =
      (typeof window !== "undefined" && window.PERK_SETS) ||
      (typeof PERK_SETS !== "undefined" ? PERK_SETS : {});

    const rawPerks = run.ownedPerks || run.perks || [];
    const ownedIds = new Set();
    rawPerks.forEach((p) => {
      const id = typeof p === "string" ? p : p && (p.id || p.key);
      if (id) ownedIds.add(id);
    });

    const setPiecesMap = {};
    Object.values(catalog).forEach((perk) => {
      if (!perk || !perk.set) return;
      const sKey = perk.set;
      if (!setPiecesMap[sKey]) setPiecesMap[sKey] = [];
      setPiecesMap[sKey].push(perk);
    });

    let renderedHtml = "";
    let activeSynergiesCount = 0;

    const avatarPieces = (setsCatalog.AVATAR && setsCatalog.AVATAR.pieces) || [
      "buff_shield",
      "buff_haste",
      "buff_empower",
      "buff_fortify",
      "buff_ward",
      "buff_pierce",
      "buff_transcendence",
    ];

    const avatarOwnedCount = avatarPieces.filter((pid) => ownedIds.has(pid)).length;
    if (avatarOwnedCount > 0 || (rawPerks.length === 0 && run._previewAvatar)) {
      const isFull = avatarOwnedCount >= 7;
      if (isFull) activeSynergiesCount++;

      const leftAspects = avatarPieces.slice(0, 3);
      const rightAspects = avatarPieces.slice(3, 6);
      const coreId = avatarPieces[6];

      const renderCluster = (aspectIds) => {
        return aspectIds
          .map((pid) => {
            const p = catalog[pid] || { name: pid, tier: "EPIC" };
            const isOwned = ownedIds.has(pid);
            const activeCls = isOwned ? "active node-epic" : "dormant";
            return `<div class="synergy-node-badge ${activeCls}"><span style="color:var(--rarity-epic);">EPIC</span><span>${p.name}</span></div>`;
          })
          .join("");
      };

      const corePerk = catalog[coreId] || { name: "Transcendence", tier: "LEGENDARY" };
      const isCoreOwned = ownedIds.has(coreId);
      const coreCls = isCoreOwned ? "active" : "dormant";

      renderedHtml += `
        <div class="celestial-matrix-container">
          <div class="celestial-cluster">
            ${renderCluster(leftAspects)}
          </div>
          <div class="celestial-conduit-left ${avatarOwnedCount >= 3 ? "" : "dormant"}"></div>
          <div class="celestial-core-node ${coreCls}">
            <span style="font-size: 8.5px; font-weight: 800; color: #f59e0b;">AVATAR CORE</span>
            <span style="font-size: 11px; font-weight: 800;">${corePerk.name}</span>
            <span style="font-size: 8px; opacity: 0.85;">${avatarOwnedCount}/7 PIECES</span>
          </div>
          <div class="celestial-conduit-right ${avatarOwnedCount >= 6 ? "" : "dormant"}"></div>
          <div class="celestial-cluster">
            ${renderCluster(rightAspects)}
          </div>
        </div>
      `;
    }

    const processedSets = new Set(["AVATAR"]);
    Object.keys(setsCatalog).forEach((setKey) => {
      if (processedSets.has(setKey)) return;
      processedSets.add(setKey);

      const pieces = (setPiecesMap[setKey] || []).slice().sort((a, b) => {
        const order = { COMMON: 1, RARE: 2, EPIC: 3, LEGENDARY: 4 };
        return (order[a.tier] || 0) - (order[b.tier] || 0);
      });

      if (pieces.length === 0) return;

      const ownedInSet = pieces.filter((p) => ownedIds.has(p.id));
      if (ownedInSet.length === 0 && !run._showAllSynergies) return;

      const isCompleted = ownedInSet.length >= pieces.length;
      if (isCompleted) activeSynergiesCount++;

      const nodesHtml = pieces
        .map((p, idx) => {
          const isOwned = ownedIds.has(p.id);
          const tier = String(p.tier || "common").toLowerCase();
          const activeCls = isOwned ? `active node-${tier}` : "dormant";
          const nodeBadge = `
            <div class="synergy-node-badge ${activeCls}">
              <span class="tier-${tier}">${p.tier}</span>
              <span>${p.name}</span>
            </div>
          `;
          if (idx < pieces.length - 1) {
            const nextOwned = ownedIds.has(pieces[idx + 1].id);
            const beamCls = isOwned && nextOwned ? "" : "dormant";
            return `${nodeBadge}<div class="synergy-beam-connector ${beamCls}"></div>`;
          }
          return nodeBadge;
        })
        .join("");

      const setName = setsCatalog[setKey].name || `${setKey} Set`;
      renderedHtml += `
        <div class="synergy-linear-bridge">
          ${nodesHtml}
        </div>
      `;
    });

    if (!renderedHtml) {
      renderedHtml = '<div class="synergy-empty-banner">DORMANT SYNERGY RESONANCE • NO ACADEMIC SETS DETECTED</div>';
    }

    track.innerHTML = renderedHtml;
    if (countEl) {
      countEl.textContent = `${activeSynergiesCount} ACTIVE`;
    }
  }

  static hydrateSyllabus(run) {
    const syllabusGrid = document.getElementById("syllabusGrid");
    const countEl = document.getElementById("debriefPerksCount");
    const catalog =
      (typeof window !== "undefined" && window.PERKS_CATALOG) ||
      (typeof PERKS_CATALOG !== "undefined" ? PERKS_CATALOG : {});
    const rawPerks = run.ownedPerks || run.perks || [];

    if (countEl) {
      countEl.textContent = `${rawPerks.length} PERKS`;
    }

    if (syllabusGrid) {
      if (Array.isArray(rawPerks) && rawPerks.length > 0) {
        syllabusGrid.innerHTML = rawPerks
          .map((item) => {
            const perkId = typeof item === "string" ? item : item.id || item.key;
            const fullPerk = (perkId && catalog[perkId]) || (typeof item === "object" ? item : {});
            const tier = String(fullPerk.tier || item.tier || "common").toLowerCase();
            const name = fullPerk.name || item.name || perkId || "Academic Perk";
            const desc = fullPerk.desc || fullPerk.description || item.desc || "";
            const category = fullPerk.set || fullPerk.type || "DISCIPLINE";

            return `
              <div class="syllabus-item-card tier-border-${tier}">
                <div class="syllabus-item-header">
                  <span class="syllabus-item-tier tier-${tier}">${tier}</span>
                  <span class="syllabus-item-badge">${category}</span>
                </div>
                <span class="syllabus-item-name" title="${name}">${name}</span>
                <span class="syllabus-item-desc">${desc}</span>
              </div>
            `;
          })
          .join("");
      } else {
        syllabusGrid.innerHTML = '<div class="syllabus-item-card"><span class="syllabus-item-desc">No curriculum perks acquired during this evaluation.</span></div>';
      }
    }
  }

  static bindExitActions() {
    const curtain =
      document.getElementById("debriefCurtain") ||
      document.getElementById("globalCurtain") ||
      document.querySelector(".cinematic-curtain");

    const navigateWithCurtain = (url) => {
      try {
        sessionStorage.setItem("curtainPending", "true");
        sessionStorage.setItem("mathinik_curtain_transition", "1");
      } catch (err) {}
      if (curtain) {
        curtain.classList.remove("curtain-revealing");
        curtain.classList.add("active");
      }
      setTimeout(() => {
        window.location.href = url;
      }, curtain ? 320 : 0);
    };

    const btnRestart = document.getElementById("btnDebriefRestart");
    if (btnRestart) {
      btnRestart.addEventListener("click", (e) => {
        e.preventDefault();
        navigateWithCurtain("/briefing");
      });
    }

    const btnHome = document.getElementById("btnDebriefHome");
    if (btnHome) {
      btnHome.addEventListener("click", (e) => {
        e.preventDefault();
        navigateWithCurtain("/");
      });
    }
  }
}

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.UI = window.Mathinik.UI || {};
  window.Mathinik.UI.DebriefController = DebriefController;
  window.DebriefController = DebriefController;
  window.renderAcademicRadarSvg = (run, options) => DebriefController.renderRadarSvg(run, options);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = DebriefController;
}
