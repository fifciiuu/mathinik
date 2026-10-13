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
    this.hydratePerkCollection(run);
    this.bindExitActions();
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
          rankBanner.className = "candidate-rank-banner rank-victory";
        }
      } else {
        rankBanner.textContent = "ACADEMIC PROBATION";
        rankBanner.className = "candidate-rank-banner rank-defeat";
      }
    }

    const realmVal = String(run.realm || "OVERWORLD").toUpperCase();
    const realmEl = document.getElementById("debriefRealm");
    if (realmEl) realmEl.textContent = realmVal;

    const realmChip = document.getElementById("debriefRealmChip");
    if (realmChip) {
      realmChip.classList.remove("realm-overworld", "realm-nethercore");
      if (realmVal.includes("NETHER")) {
        realmChip.classList.add("realm-nethercore");
      } else {
        realmChip.classList.add("realm-overworld");
      }
    }

    const diffVal = String(run.difficulty || "MEDIUM").toUpperCase();
    const diffEl = document.getElementById("debriefDifficulty");
    if (diffEl) {
      diffEl.textContent = diffVal;
    }

    const diffChip = document.getElementById("debriefDifficultyChip");
    if (diffChip) {
      diffChip.classList.remove(
        "diff-easy",
        "diff-medium",
        "diff-normal",
        "diff-hard",
        "diff-nightmare",
      );
      if (diffVal.includes("EASY")) {
        diffChip.classList.add("diff-easy");
      } else if (diffVal.includes("HARD")) {
        diffChip.classList.add("diff-hard");
      } else if (diffVal.includes("NIGHTMARE")) {
        diffChip.classList.add("diff-nightmare");
      } else {
        diffChip.classList.add("diff-medium");
      }
    }

    const enemyEl = document.getElementById("debriefEnemyName");
    if (enemyEl) {
      const enemyName =
        run.enemyName ||
        run.opponent_name ||
        run.boss_name ||
        (run.opponent && run.opponent.name) ||
        (run.causeOfDeath && run.causeOfDeath.replace(/^Defeated by /i, "")) ||
        "THE ARCHIVIST";
      enemyEl.textContent = enemyName;
    }

    const causeEl =
      document.getElementById("debriefCauseOfDeath") ||
      document.getElementById("debriefStatusChip");
    const causeChip = document.getElementById("debriefCauseChip");
    const outcome = String(run.outcome || "").toUpperCase();
    const rounds = Number(run.roundsCleared || run.round_reached || 0);
    const isGraduate =
      rounds >= 30 ||
      outcome.includes("VICTORY") ||
      outcome.includes("GRADUATE");
    if (causeEl) {
      causeEl.textContent = isGraduate ? "GRADUATE" : "FAILED";
    }
    if (causeChip) {
      causeChip.classList.remove("status-graduate", "status-failed");
      causeChip.classList.add(isGraduate ? "status-graduate" : "status-failed");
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
    const ops = ["ADD", "SUB", "MUL", "DIV", "FRAC", "MOD"];
    const opNames = {
      ADD: "Addition",
      SUB: "Subtraction",
      MUL: "Multiplication",
      DIV: "Division",
      FRAC: "Fraction",
      MOD: "Modulo",
    };
    const stats =
      (run && (run.operationStats || (run.analytics && run.analytics.operationStats))) || {};
    const cx = options.viewBox === "0 0 320 320" ? (options.cx || 160) : (options.cx || 100);
    const cy = options.viewBox === "0 0 320 320" ? (options.cy || 160) : (options.cy || 100);
    const rMax = options.viewBox === "0 0 320 320" ? (options.radius || 110) : (options.radius || 56);
    const rLabel = options.viewBox === "0 0 320 320" ? (options.labelRadius || 135) : (options.labelRadius || 78);
    const viewBox = options.radius === 110 ? (options.viewBox || "0 0 320 320") : (options.viewBox || "0 0 200 200");

    const rings = [0.25, 0.5, 0.75, 1.0];
    let ringsHtml = "";
    rings.forEach((k) => {
      const pts = [];
      for (let j = 0; j < 6; j++) {
        const a = -Math.PI / 2 + j * (Math.PI / 3);
        pts.push(
          `${(cx + k * rMax * Math.cos(a)).toFixed(1)},${(cy + k * rMax * Math.sin(a)).toFixed(1)}`,
        );
      }
      ringsHtml += `<polygon points="${pts.join(" ")}" fill="none" stroke="rgba(148, 163, 184, 0.15)" stroke-width="1" />`;
    });

    let spokesHtml = "";
    for (let j = 0; j < 6; j++) {
      const a = -Math.PI / 2 + j * (Math.PI / 3);
      const sx = (cx + rMax * Math.cos(a)).toFixed(1);
      const sy = (cy + rMax * Math.sin(a)).toFixed(1);
      spokesHtml += `<line x1="${cx}" y1="${cy}" x2="${sx}" y2="${sy}" stroke="rgba(148, 163, 184, 0.18)" stroke-width="1" stroke-dasharray="3,3" />`;
    }

    const polyPoints = [];
    let nodesHtml = "";
    let labelsHtml = "";

    ops.forEach((op, i) => {
      const a = -Math.PI / 2 + i * (Math.PI / 3);
      const stat = stats[op] || {};
      const count = stat.count || 0;
      const avgMs = stat.avgMs || stat.medianMs || null;
      const isEval = count > 0 && avgMs !== null && avgMs > 0;
      let rNorm = 0.15;
      if (isEval) {
        const clamped = Math.min(9000, Math.max(0, avgMs - 1000));
        rNorm = 0.15 + 0.85 * (1 - clamped / 9000);
      }
      const px = (cx + rNorm * rMax * Math.cos(a)).toFixed(1);
      const py = (cy + rNorm * rMax * Math.sin(a)).toFixed(1);
      polyPoints.push(`${px},${py}`);

      if (isEval) {
        nodesHtml += `<circle cx="${px}" cy="${py}" r="4" fill="#38bdf8" stroke="#0f172a" stroke-width="1.5" class="radar-vertex-node"><title>${opNames[op]}: ${Math.round(avgMs)}ms (${count})</title></circle>`;
      } else {
        nodesHtml += `<circle cx="${px}" cy="${py}" r="3" fill="none" stroke="rgba(148, 163, 184, 0.4)" stroke-width="1" stroke-dasharray="2,2" class="radar-vertex-node-muted"><title>${opNames[op]}: Unevaluated</title></circle>`;
      }

      const lx = (cx + rLabel * Math.cos(a)).toFixed(1);
      const ly = (cy + rLabel * Math.sin(a)).toFixed(1);
      let anchor = "middle";
      let yAdj = 0;
      if (i === 0) {
        anchor = "middle";
        yAdj = -5;
      } else if (i === 3) {
        anchor = "middle";
        yAdj = 12;
      } else if (i === 1 || i === 2) {
        anchor = "start";
        yAdj = 3;
      } else {
        anchor = "end";
        yAdj = 3;
      }

      labelsHtml += `<text x="${lx}" y="${Number(ly) + yAdj}" text-anchor="${anchor}" fill="${isEval ? "#38bdf8" : "#94a3b8"}" font-size="0.75rem" font-weight="700" letter-spacing="0.05em" font-family="ui-monospace, monospace">${op}</text>`;
    });

    const polyHtml = `<polygon points="${polyPoints.join(" ")}" fill="rgba(56, 189, 248, 0.22)" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round" />`;

    return `
      <svg class="radar-chart-svg" viewBox="${viewBox}" width="100%" height="100%">
        <g class="radar-rings">${ringsHtml}</g>
        <g class="radar-spokes">${spokesHtml}</g>
        <g class="radar-poly">${polyHtml}</g>
        <g class="radar-nodes">${nodesHtml}</g>
        <g class="radar-labels">${labelsHtml}</g>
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
      statusEl.className =
        rounds >= 30
          ? "telemetry-pill-outcome status-pass"
          : "telemetry-pill-outcome status-remedial";
    }

    const totalSolvesEl = document.getElementById("transcriptTotalSolves");
    if (totalSolvesEl) {
      const solves =
        run.totalSolves ||
        run.solvesCount ||
        (run.diagnostics && run.diagnostics.totalSolves) ||
        run.fastSolves ||
        0;
      totalSolvesEl.textContent = String(solves);
    }

    const opsGrid = document.getElementById("transcriptOperationsGrid");
    if (opsGrid) {
      const ops = ["ADD", "SUB", "MUL", "DIV", "FRAC", "MOD"];
      const opLabels = {
        ADD: "ADDITION",
        SUB: "SUBTRACTION",
        MUL: "MULTIPLICATION",
        DIV: "DIVISION",
        FRAC: "FRACTION",
        MOD: "MODULO",
      };
      const stats =
        run.operationStats ||
        (run.analytics && run.analytics.operationStats) ||
        {};

      let gridHtml = "";
      ops.forEach((op) => {
        const stat = stats[op] || {};
        const count = stat.count || 0;
        let acc = 100;
        if (typeof stat.accuracy === "number") {
          acc = stat.accuracy;
        } else if (typeof stat.correct === "number" && count > 0) {
          acc = (stat.correct / count) * 100;
        }
        acc = Math.round(acc);
        const latencyMs = stat.avgMs || stat.medianMs || null;
        const latencyStr =
          latencyMs !== null && count > 0
            ? `${(latencyMs / 1000).toFixed(1)}s`
            : "—";
        const tierCls =
          acc >= 80
            ? "bar-tier-green"
            : acc >= 50
              ? "bar-tier-amber"
              : "bar-tier-red";

        let scoreDisplay = "—";
        let countDisplay = `${count} ${count === 1 ? "solve" : "solves"}`;

        if (count > 0) {
          if (typeof stat.score === "number") {
            scoreDisplay = String(Math.round(stat.score));
          } else {
            const latency = stat.avgMs || stat.medianMs || 1500;
            let mult = 1.0;
            if (latency > 2500) {
              mult = Math.max(0.5, 1.0 - (latency - 2500) / 7500);
            }
            const calculated = Math.min(
              100,
              Math.max(10, Math.round(acc * mult)),
            );
            scoreDisplay = String(calculated);
          }
        }

        gridHtml += `
          <div class="transcript-op-card">
            <div class="transcript-op-title">${opLabels[op]}</div>
            <div class="transcript-op-score">${scoreDisplay}</div>
            <div class="transcript-op-details">
              <span class="transcript-op-acc">${acc}%</span>
              <span class="transcript-op-latency">${latencyStr}</span>
            </div>
            <div class="transcript-op-bar-track">
              <div class="transcript-op-bar-fill ${tierCls}" style="width: ${count > 0 ? acc : 0}%;"></div>
            </div>
          </div>
        `;
      });

      opsGrid.innerHTML = gridHtml;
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
            const timeStr =
              typeof sp === "object" ? sp.splitTime || sp.time || "00:00" : String(sp);
            return `<div class="split-row"><span class="split-name">Round ${roundNum}</span><span class="split-time">${timeStr}</span></div>`;
          })
          .join("");
      } else {
        splitGrid.innerHTML =
          '<div class="split-row"><span class="split-name">Terminal Encounter Pace</span><span class="split-time">' +
          (run.totalTime || "00:00") +
          "</span></div>";
      }
    }
  }

  static hydratePerkCollection(run) {
    const catalog =
      (typeof window !== "undefined" && window.PERKS_CATALOG) ||
      (typeof PERKS_CATALOG !== "undefined" ? PERKS_CATALOG : {});
    const setsCatalog =
      (typeof window !== "undefined" && window.PERK_SETS) ||
      (typeof PERK_SETS !== "undefined" ? PERK_SETS : {});

    const rawPerks = run.ownedPerks || run.perks || [];
    const ownedIds = new Set();
    const uniquePerksMap = {};
    rawPerks.forEach((p) => {
      const id = typeof p === "string" ? p : p && (p.id || p.key);
      if (id && !ownedIds.has(id)) {
        ownedIds.add(id);
        uniquePerksMap[id] =
          typeof p === "object"
            ? p
            : catalog[id] || { id, name: id, tier: "COMMON" };
      }
    });

    const totalCount = ownedIds.size;
    const countBadge = document.getElementById("debriefPerksTotalCount");
    if (countBadge) {
      countBadge.textContent = `${totalCount} PERKS`;
    }

    const legacySyllabusCount = document.getElementById("debriefPerksCount");
    if (legacySyllabusCount) {
      legacySyllabusCount.textContent = `${totalCount} PERKS`;
    }

    const realmVal = String(run.realm || "OVERWORLD").toUpperCase();
    const isNethercore = realmVal.includes("NETHER");
    const bossList = isNethercore
      ? [
          { name: "Babbage", round: 5 },
          { name: "Tesla", round: 10 },
          { name: "Lovelace", round: 15 },
          { name: "Von Neumann", round: 20 },
          { name: "Shannon", round: 25 },
          { name: "Turing", round: 30 },
        ]
      : [
          { name: "Pythagoras", round: 5 },
          { name: "Newton", round: 10 },
          { name: "Gauss", round: 15 },
          { name: "Euler", round: 20 },
          { name: "Descartes", round: 25 },
          { name: "Einstein", round: 30 },
        ];

    const roundsCleared = Number(run.roundsCleared || run.round_reached || 0);
    const isBossDefeated = (boss) => {
      if (Array.isArray(run.defeatedBosses)) {
        if (
          run.defeatedBosses.includes(boss.name) ||
          run.defeatedBosses.includes(boss.round)
        ) {
          return true;
        }
      }
      return roundsCleared >= boss.round;
    };

    const renderBossRow = (rowBosses) => {
      let rowHtml = "";
      rowBosses.forEach((boss, idx) => {
        const def = isBossDefeated(boss);
        const pillCls = def ? "boss-defeated" : "boss-undefeated";
        rowHtml += `<div class="boss-relic-pill ${pillCls}">${boss.name}</div>`;
        if (idx < rowBosses.length - 1) {
          const nextDef = isBossDefeated(rowBosses[idx + 1]);
          let bridgeCls = "bridge-undefeated-undefeated";
          if (def && nextDef) {
            bridgeCls = "bridge-defeated-defeated";
          } else if (def && !nextDef) {
            bridgeCls = "bridge-defeated-undefeated";
          }
          rowHtml += `<div class="boss-relic-bridge ${bridgeCls}"></div>`;
        }
      });
      return `<div class="boss-relic-row">${rowHtml}</div>`;
    };

    const bossRelicsHtml = `
      <div class="boss-relic-mesh">
        ${renderBossRow(bossList.slice(0, 3))}
        ${renderBossRow(bossList.slice(3, 6))}
      </div>
    `;

    const bossContainer = document.getElementById("perkSectionBossRelics");
    if (bossContainer) {
      bossContainer.innerHTML = bossRelicsHtml;
    }

    const setPiecesMap = {};
    Object.values(catalog).forEach((perk) => {
      if (!perk || !perk.set) return;
      const sKey = perk.set;
      if (!setPiecesMap[sKey]) setPiecesMap[sKey] = [];
      setPiecesMap[sKey].push(perk);
    });

    const tierWeight = { COMMON: 1, RARE: 2, EPIC: 3, LEGENDARY: 4 };

    const active3pcSets = [];
    let completedSynergiesCount = 0;

    Object.keys(setsCatalog).forEach((setKey) => {
      if (setKey === "AVATAR") return;
      const pieces = (setPiecesMap[setKey] || []).slice().sort((a, b) => {
        return (tierWeight[a.tier] || 1) - (tierWeight[b.tier] || 1);
      });
      if (pieces.length === 0) return;

      const ownedInSet = pieces.filter((p) => ownedIds.has(p.id));
      if (ownedInSet.length === 0) return;

      const isCompleted = ownedInSet.length >= pieces.length;
      if (isCompleted) completedSynergiesCount++;

      const setScore =
        (isCompleted ? 1000 : 0) +
        ownedInSet.length * 100 +
        pieces.reduce((sum, p) => sum + (tierWeight[p.tier] || 1), 0);

      active3pcSets.push({ setKey, pieces, ownedInSet, isCompleted, setScore });
    });

    active3pcSets.sort((a, b) => b.setScore - a.setScore);

    const getSlotColor = (tier, isOwned) => {
      if (!isOwned) return "#334155";
      const t = String(tier || "COMMON").toUpperCase();
      if (t === "COMMON") return "#94a3b8";
      if (t === "RARE") return "#38bdf8";
      if (t === "EPIC") return "#c084fc";
      if (t === "LEGENDARY") return "#f59e0b";
      return "#94a3b8";
    };

    let setsHtml = "";
    active3pcSets.forEach(({ pieces }) => {
      let rowHtml = "";
      pieces.forEach((p, idx) => {
        const isOwned = ownedIds.has(p.id);
        const tier = String(p.tier || "common").toLowerCase();
        const activeCls = isOwned
          ? `slot-acquired slot-${tier} active node-${tier}`
          : "slot-unacquired dormant";
        rowHtml += `
          <div class="relic-slot-pill synergy-node-badge ${activeCls}">
            ${p.name}
          </div>
        `;
        if (idx < pieces.length - 1) {
          const nextPiece = pieces[idx + 1];
          const nextOwned = ownedIds.has(nextPiece.id);
          const colA = getSlotColor(p.tier, isOwned);
          const colB = getSlotColor(nextPiece.tier, nextOwned);
          const beamCls = isOwned && nextOwned ? "" : "dormant";
          rowHtml += `
            <div class="relic-slot-bridge synergy-beam-connector ${beamCls}" style="background: linear-gradient(90deg, ${colA}, ${colB});"></div>
          `;
        }
      });
      setsHtml += `<div class="relic-set-row synergy-linear-bridge">${rowHtml}</div>`;
    });

    const setsContainer = document.getElementById("perkSectionSets");
    if (setsContainer) {
      setsContainer.innerHTML = setsHtml;
    }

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
    let avatarHtml = "";

    if (avatarOwnedCount > 0 || (rawPerks.length === 0 && run._previewAvatar)) {
      if (avatarOwnedCount >= 7) completedSynergiesCount++;
      const leftAspects = avatarPieces.slice(0, 3);
      const rightAspects = avatarPieces.slice(3, 6);
      const coreId = avatarPieces[6];

      const renderCluster = (aspectIds) => {
        return aspectIds
          .map((pid) => {
            const p = catalog[pid] || { name: pid, tier: "EPIC" };
            const isOwned = ownedIds.has(pid);
            const activeCls = isOwned ? "active node-epic" : "dormant";
            return `<div class="synergy-node-badge relic-slot-pill ${activeCls}"><span>${p.name}</span></div>`;
          })
          .join("");
      };

      const corePerk = catalog[coreId] || { name: "Transcendence", tier: "LEGENDARY" };
      const isCoreOwned = ownedIds.has(coreId);
      const coreCls = isCoreOwned ? "active" : "dormant";

      avatarHtml = `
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

    const avatarContainer = document.getElementById("perkSectionAvatar");
    if (avatarContainer) {
      avatarContainer.innerHTML = avatarHtml;
    }

    const standaloneList = [];
    ownedIds.forEach((pid) => {
      const p =
        catalog[pid] || uniquePerksMap[pid] || { id: pid, name: pid, tier: "COMMON" };
      const setKey = p.set;
      if (
        !setKey ||
        !setsCatalog[setKey] ||
        setKey === "STANDALONE" ||
        setKey === "NONE"
      ) {
        standaloneList.push(p);
      }
    });

    standaloneList.sort((a, b) => {
      return (tierWeight[b.tier] || 1) - (tierWeight[a.tier] || 1);
    });

    let standaloneHtml = "";
    if (standaloneList.length > 0) {
      const cardsHtml = standaloneList
        .map((p) => {
          const tier = String(p.tier || "common").toLowerCase();
          const rawName = p.name || p.id || "Perk";
          const name = String(rawName)
            .replace(/^\[.*?\]\s*/, "")
            .replace(/^(perk_|buff_|debuff_|trait_|node_)/i, "")
            .replace(/_/g, " ")
            .trim();
          return `
            <div class="standalone-perk-pill syllabus-item-card tier-${tier} tier-border-${tier}">
              ${name}
            </div>
          `;
        })
        .join("");
      standaloneHtml = `<div class="standalone-perks-grid">${cardsHtml}</div>`;
    }

    const standaloneContainer = document.getElementById("perkSectionStandalone");
    if (standaloneContainer) {
      standaloneContainer.innerHTML = standaloneHtml;
    }

    if (totalCount === 0 && !avatarHtml && !setsHtml) {
      if (standaloneContainer) {
        standaloneContainer.innerHTML =
          '<div class="synergy-empty-banner">NO CURRICULUM PERKS ACQUIRED DURING THIS EVALUATION</div>';
      }
    }

    const legacySynCount = document.getElementById("debriefSynergiesCount");
    if (legacySynCount) {
      legacySynCount.textContent = `${completedSynergiesCount} ACTIVE`;
    }

    const legacyTrack = document.getElementById("synergyChainTrack");
    if (legacyTrack) {
      legacyTrack.innerHTML = setsHtml + avatarHtml;
    }

    const legacyGrid = document.getElementById("syllabusGrid");
    if (legacyGrid) {
      legacyGrid.innerHTML = standaloneHtml;
    }
  }

  static hydrateSynergies(run) {
    this.hydratePerkCollection(run);
  }

  static hydrateSyllabus(run) {
    this.hydratePerkCollection(run);
  }

  static bindExitActions() {
    const curtain =
      document.getElementById("debriefCurtain") ||
      document.getElementById("globalCurtain") ||
      document.querySelector(".cinematic-curtain");

    const navigateWithCurtain = (url) => {
      if (typeof window !== "undefined" && typeof window.navigateWithCurtain === "function") {
        window.navigateWithCurtain(url, "debriefCurtain");
        return;
      }
      try {
        sessionStorage.setItem("curtainPending", "true");
        sessionStorage.setItem("mathinik_curtain_transition", "1");
      } catch (err) {}
      if (curtain) {
        curtain.style.display = "block";
        curtain.style.pointerEvents = "auto";
        void curtain.offsetHeight;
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

  static get STAT_AXES() {
    return ["Speed", "Precision", "Mitigation", "Endurance", "Composure", "Burst"];
  }
}

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.UI = window.Mathinik.UI || {};
  window.Mathinik.UI.DebriefController = DebriefController;
  window.DebriefController = DebriefController;
  window.renderAcademicRadarSvg = (run, options) =>
    DebriefController.renderRadarSvg(run, options);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = DebriefController;
}
