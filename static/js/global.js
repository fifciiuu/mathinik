function formatTime(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const min = Math.floor(s / 60);
  const remainingSec = s % 60;
  return `${min}:${remainingSec.toString().padStart(2, "0")}`;
}

function updateCareerAnalytics(runSummary) {
  if (!runSummary) return null;
  if (runSummary._careerStatsRecorded) return null;
  if (
    typeof combatEngine !== "undefined" &&
    combatEngine &&
    combatEngine.careerStatsRecorded
  ) {
    return null;
  }
  runSummary._careerStatsRecorded = true;
  if (typeof combatEngine !== "undefined" && combatEngine) {
    combatEngine.careerStatsRecorded = true;
  }

  let career;
  try {
    const raw =
      typeof localStorage !== "undefined"
        ? localStorage.getItem("mathinik_career_analytics")
        : null;
    career = raw ? JSON.parse(raw) : null;
  } catch (e) {
    career = null;
  }

  if (!career || typeof career !== "object") {
    career = {
      totalExamsCompleted: 0,
      totalSolves: 0,
      totalCorrect: 0,
      operationStats: {
        ADD: { count: 0, totalMs: 0, avgMs: null },
        SUB: { count: 0, totalMs: 0, avgMs: null },
        MUL: { count: 0, totalMs: 0, avgMs: null },
        DIV: { count: 0, totalMs: 0, avgMs: null },
        FRAC: { count: 0, totalMs: 0, avgMs: null },
        MOD: { count: 0, totalMs: 0, avgMs: null },
      },
    };
  }

  if (!career.operationStats || typeof career.operationStats !== "object") {
    career.operationStats = {};
  }

  const ops = ["ADD", "SUB", "MUL", "DIV", "FRAC", "MOD"];
  ops.forEach((op) => {
    if (!career.operationStats[op]) {
      career.operationStats[op] = { count: 0, totalMs: 0, avgMs: null };
    }
  });

  career.totalExamsCompleted = (career.totalExamsCompleted || 0) + 1;
  if (runSummary && runSummary.outcome === "FORFEIT") {
    career.forfeits = (career.forfeits || 0) + 1;
    career.withdrawals = (career.withdrawals || 0) + 1;
  }
  career.totalSolves =
    (career.totalSolves || 0) + (runSummary.totalSolves || 0);
  career.totalCorrect =
    (career.totalCorrect || 0) + (runSummary.totalCorrect || 0);

  ops.forEach((op) => {
    let addCount = 0;
    let addMs = 0;
    if (runSummary.operationStats && runSummary.operationStats[op]) {
      addCount = runSummary.operationStats[op].count || 0;
      addMs = runSummary.operationStats[op].totalMs || 0;
    } else {
      if (runSummary.counts && typeof runSummary.counts[op] === "number") {
        addCount = runSummary.counts[op];
      }
      if (runSummary.totals && typeof runSummary.totals[op] === "number") {
        addMs = runSummary.totals[op];
      } else if (
        runSummary.medians &&
        typeof runSummary.medians[op] === "number"
      ) {
        addMs = runSummary.medians[op] * addCount;
      }
    }
    career.operationStats[op].count =
      (career.operationStats[op].count || 0) + addCount;
    career.operationStats[op].totalMs =
      (career.operationStats[op].totalMs || 0) + addMs;
    const c = career.operationStats[op].count;
    const t = career.operationStats[op].totalMs;
    career.operationStats[op].avgMs = c > 0 ? Math.round(t / c) : null;
  });

  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("mathinik_career_analytics", JSON.stringify(career));
      localStorage.setItem(
        "mathinik_last_transcript",
        JSON.stringify(runSummary),
      );
    }
  } catch (e) {}

  return career;
}

function formatSplitDelta(deltaMs) {
  if (typeof deltaMs !== "number" || isNaN(deltaMs)) {
    return { text: "—", className: "hud-pacing-value", deltaMs: 0 };
  }
  const deltaSec = (Math.abs(deltaMs) / 1000).toFixed(2);
  if (deltaMs < -50) {
    return {
      text: `-${deltaSec}s`,
      className: "hud-pacing-value delta-ahead",
      deltaMs,
    };
  } else if (deltaMs > 50) {
    return {
      text: `+${deltaSec}s`,
      className: "hud-pacing-value delta-behind",
      deltaMs,
    };
  } else {
    return {
      text: "±0.00s",
      className: "hud-pacing-value delta-even",
      deltaMs,
    };
  }
}

function computeRadarRadius(t) {
  if (typeof t !== "number" || isNaN(t)) return 0.15;
  const clamped = Math.min(9000, Math.max(0, t - 1000));
  const r = 0.15 + 0.85 * (1 - clamped / 9000);
  return Number(r.toFixed(4));
}

function renderAcademicRadarSvg(operationStats, options = {}) {
  const ops = ["ADD", "SUB", "MUL", "DIV", "FRAC", "MOD"];
  const safeStats = operationStats || {};
  const isCompact = Boolean(options.compact);
  const R_max = options.radius || (isCompact ? 56 : 105);
  const legacyPreset = {
    viewBox: "0 0 320 340",
    cy: isCompact ? 170 : 155,
    labelRadius: isCompact ? 125 : R_max + 18,
  };
  const viewBox =
    options.viewBox || (isCompact ? "0 0 240 240" : "0 0 460 320");
  const cx = options.cx || (isCompact ? 120 : 230);
  const cy = options.cy || (isCompact ? 120 : 155);
  const R_label = options.labelRadius || (isCompact ? 78 : R_max + 18);

  const rings = [0.25, 0.5, 0.75, 1.0];
  let ringsHtml = "";
  rings.forEach((k) => {
    const pts = [];
    for (let j = 0; j < 6; j++) {
      const a = -Math.PI / 2 + j * (Math.PI / 3);
      pts.push(
        `${(cx + k * R_max * Math.cos(a)).toFixed(1)},${(cy + k * R_max * Math.sin(a)).toFixed(1)}`,
      );
    }
    ringsHtml += `<polygon points="${pts.join(" ")}" fill="none" stroke="rgba(148, 163, 184, 0.15)" stroke-width="1" />`;
  });

  let spokesHtml = "";
  for (let j = 0; j < 6; j++) {
    const a = -Math.PI / 2 + j * (Math.PI / 3);
    const sx = (cx + R_max * Math.cos(a)).toFixed(1);
    const sy = (cy + R_max * Math.sin(a)).toFixed(1);
    spokesHtml += `<line x1="${cx}" y1="${cy}" x2="${sx}" y2="${sy}" stroke="rgba(148, 163, 184, 0.18)" stroke-width="1" stroke-dasharray="3,3" />`;
  }

  const polyPoints = [];
  let nodesHtml = "";
  let labelsHtml = "";

  ops.forEach((op, i) => {
    const a = -Math.PI / 2 + i * (Math.PI / 3);
    let stat = safeStats[op];
    let count = (stat && stat.count) || 0;
    let avgMs =
      stat && typeof stat.avgMs === "number"
        ? stat.avgMs
        : stat && typeof stat.medianMs === "number"
          ? stat.medianMs
          : null;
    const isEval = count > 0 && avgMs !== null && avgMs > 0;
    const rNorm = isEval ? computeRadarRadius(avgMs) : 0.15;
    const px = (cx + rNorm * R_max * Math.cos(a)).toFixed(1);
    const py = (cy + rNorm * R_max * Math.sin(a)).toFixed(1);

    polyPoints.push(`${px},${py}`);

    if (isEval) {
      const countSuffix = count === 1 ? "solve" : "solves";
      nodesHtml += `<circle cx="${px}" cy="${py}" r="4.5" fill="#38bdf8" stroke="#0f172a" stroke-width="2" class="radar-vertex-node" data-op="${op}" data-count="${count}" data-avg="${avgMs}"><title>${op}: ${avgMs.toLocaleString()}ms (${count} ${countSuffix})</title></circle>`;
    } else {
      nodesHtml += `<circle cx="${px}" cy="${py}" r="3.5" fill="none" stroke="rgba(148, 163, 184, 0.4)" stroke-width="1.5" stroke-dasharray="2,2" class="radar-vertex-node-muted" data-op="${op}"><title>${op}: UNEVALUATED</title></circle>`;
    }

    const lx = (cx + R_label * Math.cos(a)).toFixed(1);
    const ly = (cy + R_label * Math.sin(a)).toFixed(1);
    const anchor = isCompact
      ? "middle"
      : i === 0 || i === 3
        ? "middle"
        : i === 1 || i === 2
          ? "start"
          : "end";
    const yAdj = isCompact ? 0 : i === 0 ? -6 : i === 3 ? 14 : 4;

    labelsHtml += `<text x="${lx}" y="${Number(ly) + yAdj}" text-anchor="${anchor}" dominant-baseline="central" class="radar-axis-label ${isEval ? "evaluated" : "muted"}">${op}</text>`;
  });

  const polyHtml = `<polygon points="${polyPoints.join(" ")}" fill="rgba(56, 189, 248, 0.22)" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round" />`;

  return `
    <svg viewBox="${viewBox}" class="radar-svg" width="100%" height="100%">
      <g class="radar-rings">${ringsHtml}</g>
      <g class="radar-spokes">${spokesHtml}</g>
      <g class="radar-poly">${polyHtml}</g>
      <g class="radar-nodes">${nodesHtml}</g>
      <g class="radar-labels">${labelsHtml}</g>
    </svg>
    <div class="radar-legend-bar">
      <span>Perimeter: 100% (≤1.0s)</span>
      <span>•</span>
      <span>Floor: 15% (≥10.0s / Unevaluated)</span>
    </div>
  `;
}

function renderOperationStatsGrid(data, container, options = {}) {
  if (!container) return "";
  const ops = ["ADD", "SUB", "MUL", "DIV", "FRAC", "MOD"];
  const opLabels = {
    ADD: "ADDITION",
    SUB: "SUBTRACTION",
    MUL: "MULTIPLICATION",
    DIV: "DIVISION",
    FRAC: "FRACTIONS",
    MOD: "MODULO",
  };

  const safeData = data || {};
  let fastestOp =
    safeData.honorRoll ||
    (options.summary && options.summary.honorRoll) ||
    null;
  let slowestOp =
    safeData.remediation ||
    (options.summary && options.summary.remediation) ||
    null;

  const normalized = ops.map((op) => {
    let count = 0;
    let latencyMs = 0;

    if (safeData.operationStats && safeData.operationStats[op]) {
      count = safeData.operationStats[op].count || 0;
      latencyMs = safeData.operationStats[op].avgMs || 0;
      if (!latencyMs && safeData.operationStats[op].totalMs && count > 0) {
        latencyMs = Math.round(safeData.operationStats[op].totalMs / count);
      }
    } else if (safeData.medians) {
      latencyMs =
        safeData.medians[op] !== null && safeData.medians[op] !== undefined
          ? safeData.medians[op]
          : 0;
      count = (safeData.counts && safeData.counts[op]) || 0;
    } else if (safeData[op]) {
      count = safeData[op].count || 0;
      latencyMs = safeData[op].avgMs || safeData[op].medianMs || 0;
    }

    return { op, count, latencyMs };
  });

  if (!fastestOp && !slowestOp) {
    const evaluated = normalized.filter(
      (item) => item.count > 0 && item.latencyMs > 0,
    );
    if (evaluated.length >= 2) {
      evaluated.sort((a, b) => a.latencyMs - b.latencyMs);
      fastestOp = evaluated[0].op;
      slowestOp = evaluated[evaluated.length - 1].op;
    }
  }

  let bannerHtml = "";
  if (options.showOverallHeader || options.isCareer) {
    let accuracyText = "—";
    let globalAvgText = "—";
    if (typeof options.overallAccuracy === "number") {
      accuracyText = options.overallAccuracy.toFixed(1) + "%";
    } else if (safeData.accuracy !== undefined) {
      accuracyText = Number(safeData.accuracy).toFixed(1) + "%";
    } else if (safeData.totalSolves && safeData.totalSolves > 0) {
      const correct = safeData.totalCorrect || 0;
      accuracyText = ((correct / safeData.totalSolves) * 100).toFixed(1) + "%";
    }

    const totalMs = normalized.reduce(
      (sum, item) => sum + item.latencyMs * item.count,
      0,
    );
    const totalCount = normalized.reduce((sum, item) => sum + item.count, 0);
    if (totalCount > 0 && totalMs > 0) {
      globalAvgText = (totalMs / totalCount / 1000).toFixed(2) + "s";
    } else if (typeof options.overallAvgTime === "string") {
      globalAvgText = options.overallAvgTime;
    } else if (typeof safeData.overallMedianThinkMs === "number") {
      globalAvgText = (safeData.overallMedianThinkMs / 1000).toFixed(2) + "s";
    }

    bannerHtml = `
      <div class="transcript-metrics-banner">
        <div class="transcript-metric-item">
          <span class="metric-lbl">CAREER ACCURACY</span>
          <span class="metric-val">${accuracyText}</span>
        </div>
        <div class="transcript-metric-item">
          <span class="metric-lbl">AVERAGE THINK TIME</span>
          <span class="metric-val">${globalAvgText}</span>
        </div>
        <div class="transcript-metric-item">
          <span class="metric-lbl">TOTAL SOLVES</span>
          <span class="metric-val">${totalCount}</span>
        </div>
      </div>
    `;
  }

  let cardsHtml = "";
  normalized.forEach(({ op, count, latencyMs }) => {
    const timeDisplay =
      latencyMs > 0 ? (latencyMs / 1000).toFixed(2) + "s" : "—";
    const countSuffix = count === 1 ? "solve" : "solves";
    const countDisplay = `${count} ${countSuffix}`;

    let badgeHtml = "";
    if (fastestOp === op) {
      badgeHtml = '<div class="badge-honor-roll">HONOR ROLL</div>';
    } else if (slowestOp === op) {
      badgeHtml = '<div class="badge-remediation">REMEDIAL REQUIRED</div>';
    }

    cardsHtml += `
      <div class="transcript-op-card">
        <div class="transcript-op-title">${opLabels[op] || op}</div>
        <div class="transcript-op-time">${timeDisplay}</div>
        <div class="transcript-op-count">${countDisplay}</div>
        ${badgeHtml}
      </div>
    `;
  });

  const isAlreadyGrid =
    container.classList &&
    container.classList.contains("transcript-operations-grid");
  if (isAlreadyGrid) {
    container.innerHTML = cardsHtml;
  } else {
    container.innerHTML =
      bannerHtml + `<div class="transcript-operations-grid">${cardsHtml}</div>`;
  }

  return isAlreadyGrid
    ? cardsHtml
    : bannerHtml + `<div class="transcript-operations-grid">${cardsHtml}</div>`;
}

function initProfileTranscript() {
  const transcriptCard = document.getElementById("transcriptCard");
  if (!transcriptCard) return;

  const btnToggle = document.getElementById("btnToggleTranscriptView");
  const radarView = document.getElementById("transcriptRadarView");
  const detailsView = document.getElementById("transcriptDetailsView");

  let career = null;
  try {
    const raw = localStorage.getItem("mathinik_career_analytics");
    if (raw) career = JSON.parse(raw);
  } catch (e) {
    career = null;
  }
  if (!career || typeof career !== "object") {
    career = {
      totalExamsCompleted: 0,
      totalSolves: 0,
      totalCorrect: 0,
      operationStats: {},
    };
  }
  if (!career.operationStats || typeof career.operationStats !== "object") {
    career.operationStats = {};
  }
  const ops = ["ADD", "SUB", "MUL", "DIV", "FRAC", "MOD"];
  ops.forEach((op) => {
    if (!career.operationStats[op]) {
      career.operationStats[op] = { count: 0, totalMs: 0, avgMs: null };
    }
  });

  if (radarView) {
    radarView.innerHTML = renderAcademicRadarSvg(career.operationStats, {
      compact: true,
    });
  }

  if (detailsView) {
    renderOperationStatsGrid(career, detailsView, {
      isCareer: true,
      showOverallHeader: true,
    });
    detailsView.classList.remove("hidden");
  }

  if (btnToggle && radarView && detailsView) {
    btnToggle.addEventListener("click", () => {
      const isRadar = !radarView.classList.contains("hidden");
      if (isRadar) {
        radarView.classList.add("hidden");
        detailsView.classList.remove("hidden");
        btnToggle.textContent = "CAPABILITY GRAPH";
      } else {
        detailsView.classList.add("hidden");
        radarView.classList.remove("hidden");
        btnToggle.textContent = "NUMERICAL DETAILS";
      }
    });
  }

  const btnTabHonors = document.getElementById("btnTabHonors");
  const btnTabRecent = document.getElementById("btnTabRecent");
  const btnTabDuels = document.getElementById("btnTabDuels");
  const honorsTable = document.getElementById("honorsTable");
  const recentTable = document.getElementById("recentTable");
  const duelsTable = document.getElementById("duelsTable");

  if (btnTabHonors && btnTabRecent && honorsTable && recentTable) {
    btnTabHonors.addEventListener("click", () => {
      btnTabHonors.classList.add("active");
      btnTabRecent.classList.remove("active");
      if (btnTabDuels) btnTabDuels.classList.remove("active");
      honorsTable.classList.remove("hidden");
      recentTable.classList.add("hidden");
      if (duelsTable) duelsTable.classList.add("hidden");
    });
    btnTabRecent.addEventListener("click", () => {
      btnTabRecent.classList.add("active");
      btnTabHonors.classList.remove("active");
      if (btnTabDuels) btnTabDuels.classList.remove("active");
      recentTable.classList.remove("hidden");
      honorsTable.classList.add("hidden");
      if (duelsTable) duelsTable.classList.add("hidden");
    });
    if (btnTabDuels && duelsTable) {
      btnTabDuels.addEventListener("click", () => {
        btnTabDuels.classList.add("active");
        btnTabHonors.classList.remove("active");
        btnTabRecent.classList.remove("active");
        duelsTable.classList.remove("hidden");
        honorsTable.classList.add("hidden");
        recentTable.classList.add("hidden");
      });
    }
  }

  hydrateGuestHistoryTables();
}

function hydrateGuestHistoryTables() {
  const honorsTable = document.getElementById("honorsTable");
  const recentTable = document.getElementById("recentTable");
  if (!honorsTable && !recentTable) return;

  let guestRuns = [];
  let guestHonors = [];
  try {
    const rawR = localStorage.getItem("mathinik_guest_runs");
    if (rawR) guestRuns = JSON.parse(rawR) || [];
    const rawH = localStorage.getItem("mathinik_guest_honors");
    if (rawH) guestHonors = JSON.parse(rawH) || [];
  } catch (e) {}

  const buildRow = (r, isHonor) => {
    const realm = String(r.realm || "OVERWORLD").toUpperCase();
    const round = Number(r.round_reached || r.roundsCleared || 1);
    const outcome = String(r.outcome || "DEFEAT").toUpperCase();
    const combo = Number(r.max_combo || 0);
    const fast = Number(r.fast_solves || 0);
    const total = Number(r.total_solves || 0);
    const dtStr = r.created_at
      ? new Date(r.created_at).toLocaleDateString(undefined, {
          month: "short",
          day: "numeric",
        })
      : "RECENT";
    const badgeCls =
      outcome === "DEFEAT"
        ? "badge-rose"
        : outcome === "FORFEIT"
          ? "badge-gold"
          : "badge-emerald";
    const roundCol = isHonor ? "var(--accent-gold)" : "var(--accent-cyan)";
    return `
      <tr class="guest-hydrated-row">
        <td class="col-realm"><span class="badge badge-realm" style="font-size: 10px; padding: 2px 8px">${realm}</span></td>
        <td class="col-round" style="font-weight: 700; color: ${roundCol}">Round ${round}</td>
        <td class="col-outcome"><span class="badge ${badgeCls}" style="font-size: 10px; padding: 2px 8px">${outcome}</span></td>
        <td class="col-combo" style="color: var(--accent-gold); font-weight: 600">x${combo}</td>
        <td class="col-fast" style="color: var(--accent-emerald)">${fast}</td>
        <td class="col-total" style="color: var(--text-main)">${total}</td>
        <td class="col-date" style="color: var(--text-muted); font-size: 11px">${dtStr}</td>
      </tr>
    `;
  };

  if (honorsTable) {
    const tbody = honorsTable.querySelector("tbody");
    if (tbody) {
      const emptyEl = tbody.querySelector(".transcript-empty-state");
      if (emptyEl || tbody.children.length === 0) {
        const list =
          guestHonors.length > 0
            ? guestHonors
            : guestRuns.filter(
                (r) =>
                  r.outcome === "VICTORY" ||
                  r.outcome === "GRADUATE" ||
                  Number(r.round_reached || r.roundsCleared || 0) >= 30,
              );
        if (list.length > 0) {
          tbody.innerHTML = list.map((r) => buildRow(r, true)).join("");
        }
      }
    }
  }

  if (recentTable) {
    const tbody = recentTable.querySelector("tbody");
    if (tbody) {
      const emptyEl = tbody.querySelector(".transcript-empty-state");
      if (emptyEl || tbody.children.length === 0) {
        if (guestRuns.length > 0) {
          tbody.innerHTML = guestRuns.map((r) => buildRow(r, false)).join("");
        }
      }
    }
  }

  const duelsTable = document.getElementById("duelsTable");
  if (duelsTable) {
    const tbody = duelsTable.querySelector("tbody");
    if (tbody) {
      let duelRuns = [];
      try {
        const rawDuels = localStorage.getItem("mathinik_pvp_ledger");
        if (rawDuels) duelRuns = JSON.parse(rawDuels) || [];
      } catch (e) {}
      if (duelRuns.length > 0) {
        tbody.innerHTML = duelRuns.map((d) => {
          const outcome = String(d.outcome || "DEFEAT").toUpperCase();
          const badgeCls = outcome === "VICTORY" ? "badge-emerald" : "badge-rose";
          const chamber = String(d.roomId || "LAN").toUpperCase();
          const major = String(d.major || "CRAM").toUpperCase();
          const peak = Number(d.peakStreak || 0);
          const solves = Number(d.solves || 0);
          const damage = Number(d.damageDealt || 0);
          const dtStr = d.date
            ? new Date(d.date).toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
              })
            : "RECENT";
          return `
            <tr class="guest-hydrated-row">
              <td class="col-realm"><span class="badge badge-realm" style="font-size: 10px; padding: 2px 8px">${chamber}</span></td>
              <td class="col-round" style="font-weight: 700; color: var(--accent-cyan)">${major}</td>
              <td class="col-outcome"><span class="badge ${badgeCls}" style="font-size: 10px; padding: 2px 8px">${outcome}</span></td>
              <td class="col-combo" style="color: var(--accent-gold); font-weight: 600">x${peak}</td>
              <td class="col-fast" style="color: var(--accent-emerald)">${solves}</td>
              <td class="col-total" style="color: var(--text-main)">${damage}</td>
              <td class="col-date" style="color: var(--text-muted); font-size: 11px">${dtStr}</td>
            </tr>
          `;
        }).join("");
      }
    }
  }
}

function restoreBattleSession(sessionData, engineOptions = {}) {
  if (!sessionData) return null;
  const restored = JSON.parse(JSON.stringify(sessionData));
  const mathEngine =
    engineOptions.mathEngine ||
    (typeof MathEngine !== "undefined" ? new MathEngine() : null);
  if (restored.currentProblem && mathEngine) {
    const orig = restored.currentProblem;
    const newProb = mathEngine.generateProblem(
      orig.tier || 1,
      orig.op || "ADD",
    );
    if (orig.isSpike) {
      newProb.isSpike = true;
      newProb.damageMultiplier = 1.5;
      newProb.goldMultiplier = 1.5;
    }
    restored.currentProblem = newProb;
    restored.remainingTurnSeconds = newProb.timeLimit || 30;
  }
  return restored;
}

if (typeof window !== "undefined") {
  window.updateCareerAnalytics = updateCareerAnalytics;
  window.formatSplitDelta = formatSplitDelta;
  window.computeRadarRadius = computeRadarRadius;
  window.renderAcademicRadarSvg = renderAcademicRadarSvg;
  window.renderOperationStatsGrid = renderOperationStatsGrid;
  window.initProfileTranscript = initProfileTranscript;
  window.restoreBattleSession = restoreBattleSession;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports.updateCareerAnalytics = updateCareerAnalytics;
  module.exports.formatSplitDelta = formatSplitDelta;
  module.exports.computeRadarRadius = computeRadarRadius;
  module.exports.renderAcademicRadarSvg = renderAcademicRadarSvg;
  module.exports.renderOperationStatsGrid = renderOperationStatsGrid;
  module.exports.initProfileTranscript = initProfileTranscript;
  module.exports.restoreBattleSession = restoreBattleSession;
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    if (document.querySelector(".profile-container")) {
      initProfileTranscript();
    }
  });
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("battleContainer")) {
      return;
    }

    const config = window.BATTLE_CONFIG || {
      major: "CRAM",
      realm: "OVERWORLD",
    };
    const sfx =
      window.settingsManager && window.settingsManager.sfx
        ? window.settingsManager.sfx
        : new SfxSynth();
    if (window.settingsManager) {
      window.settingsManager.init(sfx);
    }
    const assetResolver = new AssetResolver(
      typeof ASSET_MANIFEST !== "undefined" ? ASSET_MANIFEST : {},
    );
    const mathEngine = new MathEngine();

    let isTutorial = false;
    let activeMutators = [];
    try {
      const urlParams = new URLSearchParams(window.location.search);
      isTutorial = urlParams.get("tutorial") === "1" || Boolean(config && config.is_tutorial);
      const urlMutators = urlParams.get("mutators");
      if (urlMutators) {
        activeMutators = urlMutators
          .split(",")
          .map((m) => m.trim())
          .filter(Boolean);
      } else {
        const rawMut = sessionStorage.getItem("mathinik_active_mutators");
        if (rawMut) {
          activeMutators = JSON.parse(rawMut);
          if (!Array.isArray(activeMutators)) activeMutators = [];
        }
      }
    } catch (e) {}

    const activeDifficulty = (
      config.difficulty ||
      sessionStorage.getItem("mathinik_difficulty") ||
      "medium"
    ).toLowerCase();
    const dynamicMathScaling = Boolean(
      window.settingsManager
        ? window.settingsManager.dynamicMathScaling
        : typeof localStorage !== "undefined" &&
            localStorage.getItem("mathinik_dynamic_scaling") === "true",
    );

    const activeRealm = config.realm || "OVERWORLD";
    const pbKey = "mathinik_pb_splits_" + activeRealm + "_" + activeDifficulty;
    let cachedPbSplits = null;
    try {
      const rawPb = localStorage.getItem(pbKey);
      if (rawPb) {
        const parsed = JSON.parse(rawPb);
        if (Array.isArray(parsed) && parsed.length === 30) {
          cachedPbSplits = parsed;
        }
      }
    } catch (e) {}

    let isEngineBootstrapped = false;
    let combatEngine = null;

    if (
      typeof window !== "undefined" &&
      window.Mathinik?.Core?.SceneManager &&
      typeof window.Mathinik.Core.SceneManager.registerScene === "function"
    ) {
      window.Mathinik.Core.SceneManager.registerScene("battle", {
        mount: () => {},
        unmount: () => {
          if (combatEngine && typeof combatEngine.pauseCombat === "function") {
            combatEngine.pauseCombat();
          }
        },
      });
      window.Mathinik.Core.SceneManager.transitionTo("battle");
    }

    const dom = {
      container: document.getElementById("battleContainer"),
      roundBadge:
        document.getElementById("roundBadge") ||
        document.getElementById("floorBadge"),
      floorBadge:
        document.getElementById("roundBadge") ||
        document.getElementById("floorBadge"),
      realmBadge: document.getElementById("realmBadge"),
      tierBadge: document.getElementById("tierBadge"),
      spikeBadge: document.getElementById("spikeBadge"),
      hudPacingContainer: document.getElementById("hudPacingContainer"),
      hudPacingDelta: document.getElementById("hudPacingDelta"),
      btnPauseGame: document.getElementById("btnPauseGame"),
      pauseBtnIcon: document.getElementById("pauseBtnIcon"),
      pauseBtnText: document.getElementById("pauseBtnText"),
      pauseModal: document.getElementById("pauseModal"),
      btnPauseResume: document.getElementById("btnPauseResume"),
      btnPauseForfeit: document.getElementById("btnPauseForfeit"),
      tabBtnIntel: document.getElementById("tabBtnIntel"),
      tabBtnSettings: document.getElementById("tabBtnSettings"),
      pauseTabIntel: document.getElementById("pauseTabIntel"),
      pauseTabSettings: document.getElementById("pauseTabSettings"),
      pausePlayerName: document.getElementById("pausePlayerName"),
      pausePlayerMajorBadge: document.getElementById("pausePlayerMajorBadge"),
      pausePlayerAbilitiesList: document.getElementById(
        "pausePlayerAbilitiesList",
      ),
      pausePlayerPerksList: document.getElementById("pausePlayerPerksList"),
      pausePerkSetsList: document.getElementById("pausePerkSetsList"),
      pauseActiveSetsCount: document.getElementById("pauseActiveSetsCount"),
      pauseMaxSetsCap: document.getElementById("pauseMaxSetsCap"),
      btnResetSetAuto: document.getElementById("btnResetSetAuto"),
      pauseEnemyTierBadge: document.getElementById("pauseEnemyTierBadge"),
      pauseEnemyName: document.getElementById("pauseEnemyName"),
      pauseActiveIntentBox: document.getElementById("pauseActiveIntentBox"),
      pauseIntentPill: document.getElementById("pauseIntentPill"),
      pauseIntentName: document.getElementById("pauseIntentName"),
      pauseIntentDesc: document.getElementById("pauseIntentDesc"),
      pauseEnemyAbilitiesList: document.getElementById(
        "pauseEnemyAbilitiesList",
      ),
      pauseBlunderFooter: document.getElementById("pauseBlunderFooter"),
      pauseBlunderText: document.getElementById("pauseBlunderText"),
      countdownOverlay: document.getElementById("countdownOverlay"),
      countdownNumber: document.getElementById("countdownNumber"),
      perkSetsBar: document.getElementById("perkSetsBar"),
      noSetsText: document.getElementById("noSetsText"),
      activeSetsList: document.getElementById("activeSetsList"),
      hallwayDuelStage: document.getElementById("hallwayDuelStage"),
      hallwayStageCamera: document.getElementById("hallwayStageCamera"),
      playerFighterPod: document.getElementById("playerFighterPod"),
      get playerBubble() {
        return document.getElementById("playerBubble");
      },
      enemyFighterPod: document.getElementById("enemyFighterPod"),
      get enemyBubble() {
        return document.getElementById("enemyBubble");
      },
      spellLane: document.getElementById("spellLane"),
      avTrack: document.getElementById("avTrack"),
      playerCard: document.getElementById("playerCard"),
      playerAvatarSlot: document.getElementById("playerAvatarSlot"),
      playerName: document.getElementById("playerName"),
      playerMajorBadge: document.getElementById("playerMajorBadge"),
      playerHpBar: document.getElementById("playerHpBar"),
      playerHpGhostBar: document.getElementById("playerHpGhostBar"),
      playerShieldBar: document.getElementById("playerShieldBar"),
      playerHpText: document.getElementById("playerHpText"),
      playerAtk: document.getElementById("playerAtk"),
      playerSpd: document.getElementById("playerSpd"),
      playerDrain: document.getElementById("playerDrain"),
      pausePlayerStatsGrid: document.getElementById("pausePlayerStatsGrid"),
      pauseEnemyStatsGrid: document.getElementById("pauseEnemyStatsGrid"),
      agiPipsContainer: document.getElementById("agiPipsContainer"),
      comboBadge: document.getElementById("comboBadge"),
      playerStatusTray:
        document.getElementById("playerStatusTray") ||
        document.getElementById("playerStatusList"),
      playerStatusList:
        document.getElementById("playerStatusTray") ||
        document.getElementById("playerStatusList"),
      enemyCard: document.getElementById("enemyCard"),
      enemyAvatarSlot: document.getElementById("enemyAvatarSlot"),
      enemyName: document.getElementById("enemyName"),
      enemyIntentTag: document.getElementById("enemyIntentTag"),
      enemyHpBar: document.getElementById("enemyHpBar"),
      enemyHpGhostBar: document.getElementById("enemyHpGhostBar"),
      enemyShieldBar: document.getElementById("enemyShieldBar"),
      enemyHpText: document.getElementById("enemyHpText"),
      enemyAtk: document.getElementById("enemyAtk"),
      enemyDef: document.getElementById("enemyDef"),
      enemyRes: document.getElementById("enemyRes"),
      enemySpd: document.getElementById("enemySpd"),
      enemyBlunder: document.getElementById("enemyBlunder"),
      enemyBossStatusRow: document.getElementById("enemyBossStatusRow"),
      enemyCardComposureOuter: document.getElementById(
        "enemyCardComposureOuter",
      ),
      enemyCardComposureTrack: document.getElementById(
        "enemyCardComposureTrack",
      ),
      enemyCardComposureFill: document.getElementById("enemyCardComposureFill"),
      enemyStatusTray:
        document.getElementById("enemyStatusTray") ||
        document.getElementById("enemyStatusList"),
      enemyStatusList:
        document.getElementById("enemyStatusTray") ||
        document.getElementById("enemyStatusList"),
      critShockwaveRing: document.getElementById("critShockwaveRing"),
      stageImpactFlash: document.getElementById("stageImpactFlash"),
      spikeImpactFlash: document.getElementById("spikeImpactFlash"),
      bossEncounterOverlay: document.getElementById("bossEncounterOverlay"),
      encounterStampBadge: document.getElementById("encounterStampBadge"),
      encounterBossName: document.getElementById("encounterBossName"),
      encounterBossMoniker: document.getElementById("encounterBossMoniker"),
      bossGrandBar: document.getElementById("bossGrandBar"),
      bossGrandName: document.getElementById("bossGrandName"),
      bossGrandMoniker: document.getElementById("bossGrandMoniker"),
      bossGrandHpFill: document.getElementById("bossGrandHpFill"),
      bossGrandHpGhost: document.getElementById("bossGrandHpGhost"),
      bossGrandShieldOverlay: document.getElementById("bossGrandShieldOverlay"),
      bossGrandHpText: document.getElementById("bossGrandHpText"),
      bossGrandShieldPill: document.getElementById("bossGrandShieldPill"),
      bossComposureTrack: document.getElementById("bossComposureTrack"),
      bossComposureFill: document.getElementById("bossComposureFill"),
      bossComposureUnderlay: document.getElementById("bossComposureUnderlay"),
      bossComposureBadge: document.getElementById("bossComposureBadge"),
      bossComposureState: document.getElementById("bossComposureState"),
      combatEquationBox: document.getElementById("combatEquationBox"),
      stageTelegraphBanner: document.getElementById("stageTelegraphBanner"),
      screenVignette:
        document.querySelector(".screen-vignette") ||
        document.getElementById("screenVignette"),
      spellStage: document.getElementById("spellStage"),
      turnTimerBar: document.getElementById("turnTimerBar"),
      problemPromptBox: document.getElementById("problemPromptBox"),
      problemDisplay: document.getElementById("problemDisplay"),
      equationEquals: document.getElementById("equationEquals"),
      problemHint: document.getElementById("problemHint"),
      playerRelicsShelf: document.getElementById("playerRelicsShelf"),
      pausePlayerRelicsList: document.getElementById("pausePlayerRelicsList"),
      relicAwardModal: document.getElementById("relicAwardModal"),
      relicAwardTitle: document.getElementById("relicAwardTitle"),
      relicAwardIconBox: document.getElementById("relicAwardIconBox"),
      relicAwardDesc: document.getElementById("relicAwardDesc"),
      relicAwardLore: document.getElementById("relicAwardLore"),
      btnClaimRelic: document.getElementById("btnClaimRelic"),
      graduateModal: document.getElementById("graduateModal"),
      btnGraduateHonors: document.getElementById("btnGraduateHonors"),
      btnGraduateStudies: document.getElementById("btnGraduateStudies"),
      answerForm: document.getElementById("answerForm"),
      answerInput: document.getElementById("answerInput"),
      btnSubmit:
        document.getElementById("btnSubmitAnswer") ||
        document.getElementById("btnSubmit"),
      virtualNumpad: document.getElementById("virtualNumpad"),
      virtualKeypad:
        document.getElementById("virtualNumpad") ||
        document.getElementById("virtualKeypad"),
      btnToggleScratchpad: document.getElementById("btnToggleScratchpad"),
      btnVerbReroll: document.getElementById("btnVerbReroll"),
      rerollCount: document.getElementById("rerollCount"),
      btnVerbSkip: document.getElementById("btnVerbSkip"),
      skipCount: document.getElementById("skipCount"),
      combatLogContainer: document.getElementById("combatLogContainer"),
      draftModal: document.getElementById("draftModal"),
      draftModalTitle: document.getElementById("draftModalTitle"),
      draftModalSubtitle: document.getElementById("draftModalSubtitle"),
      draftChoicesGrid: document.getElementById("draftChoicesGrid"),
      btnDraftShuffle: document.getElementById("btnDraftShuffle"),
      draftShuffleCount: document.getElementById("draftShuffleCount"),
      btnDraftConfirm: document.getElementById("btnDraftConfirm"),
      draftBasketCount: document.getElementById("draftBasketCount"),
      draftBasketQuota: document.getElementById("draftBasketQuota"),
      compactEndModal: document.getElementById("compactEndModal"),
      compactModalTitle: document.getElementById("compactModalTitle"),
      compactModalSubtitle: document.getElementById("compactModalSubtitle"),
      compactEndBadge: document.getElementById("compactEndBadge"),
      compactRoundsCleared: document.getElementById("compactRoundsCleared"),
      compactElapsedTime: document.getElementById("compactElapsedTime"),
      compactFinalBlow: document.getElementById("compactFinalBlow"),
      btnCompactExamineDebrief: document.getElementById("btnCompactExamineDebrief"),
      btnCompactContinueEndless: document.getElementById("btnCompactContinueEndless"),
      battleCurtain: document.getElementById("battleCurtain"),
      defeatModal:
        document.getElementById("compactEndModal") ||
        document.getElementById("defeatModal"),
      defeatRoundReached:
        document.getElementById("defeatRoundReached") ||
        document.getElementById("defeatFloorReached"),
      defeatFloorReached:
        document.getElementById("defeatRoundReached") ||
        document.getElementById("defeatFloorReached"),
      defeatMaxCombo: document.getElementById("defeatMaxCombo"),
      defeatFastSolves: document.getElementById("defeatFastSolves"),
      defeatModalTitle: document.getElementById("defeatModalTitle"),
      defeatModalSubtitle: document.getElementById("defeatModalSubtitle"),
      defeatAccuracyRate: document.getElementById("defeatAccuracyRate"),
      defeatTotalSolvesCount: document.getElementById("defeatTotalSolvesCount"),
      defeatPerksContainer: document.getElementById("defeatPerksContainer"),
      combatStatsOverview: document.getElementById("combatStatsOverview"),
      overviewPlayerGrid: document.getElementById("overviewPlayerGrid"),
      overviewEnemyGrid: document.getElementById("overviewEnemyGrid"),
      overviewPlayerName: document.getElementById("overviewPlayerName"),
      overviewEnemyName: document.getElementById("overviewEnemyName"),
      overviewEnemyBadge: document.getElementById("overviewEnemyBadge"),
      btnRestartRun: document.getElementById("btnRestartRun"),
      btnDefeatViewTranscript: document.getElementById(
        "btnDefeatViewTranscript",
      ),
      btnGraduateViewTranscript: document.getElementById(
        "btnGraduateViewTranscript",
      ),
      modalAcademicTranscript: document.getElementById(
        "modalAcademicTranscript",
      ),
      transcriptOverallMedian: document.getElementById(
        "transcriptOverallMedian",
      ),
      transcriptOverallAccuracy: document.getElementById(
        "transcriptOverallAccuracy",
      ),
      transcriptExamStatus: document.getElementById("transcriptExamStatus"),
      transcriptOperationsGrid: document.getElementById(
        "transcriptOperationsGrid",
      ),
      btnTranscriptBack: document.getElementById("btnTranscriptBack"),
      btnTranscriptRestart: document.getElementById("btnTranscriptRestart"),
      scratchpadModal: document.getElementById("scratchpadModal"),
      scratchpadCanvas: document.getElementById("scratchpadCanvas"),
      btnCloseScratchpad: document.getElementById("btnCloseScratchpad"),
      btnScratchDraw: document.getElementById("btnScratchDraw"),
      btnScratchErase: document.getElementById("btnScratchErase"),
      btnScratchClear: document.getElementById("btnScratchClear"),
    };

    if (dom.equationEquals) {
      dom.equationEquals.style.display = "none";
    }
    if (dom.tierBadge) {
      dom.tierBadge.textContent = activeDifficulty.toUpperCase();
    }
    if (dom.battleCurtain) {
      setTimeout(() => {
        dom.battleCurtain.classList.remove("active");
      }, 100);
    }

    let currentDraftCallback = null;
    let typewriterTimer = null;
    let isTypewriting = false;
    let lastEvadeIndex = 0;
    let lastPlayerAttackStyle = null;
    let bossEncounterTimer = null;
    let playerBubbleDismissTimer = null;
    let enemyBubbleDismissTimer = null;
    let activeTimerRafId = null;
    let castButtonFlashTimer = null;
    let draftShuffleClickHandler = null;
    let activeRelicDoneCallback = null;
    let activeGraduateDoneCallback = null;
    let draftConfirmClickHandler = null;
    let transcriptReturnModal = null;
    const lastKnownDurations = { player: {}, enemy: {} };

    const LEGIT_AFFLICTIONS = new Set([
      "BURN",
      "BLEED",
      "POISON",
      "SEPSIS",
      "SLOW",
      "WEAK",
      "VULNERABLE",
      "SLEEP",
      "STUN",
      "SHIELD",
      "HASTE",
      "EMPOWER",
      "FORTIFY",
      "WARD",
      "PIERCE",
      "ARMOR_BREAK",
      "DISGRACED",
    ]);

    const STATUS_DESCRIPTIONS = {
      BURN: {
        name: "Thermal Burn",
        type: "DEBUFF",
        stackCap: 3,
        decay: "1/turn",
        cleanse: true,
        desc: "Deals fire damage each turn. Melts shields.",
      },
      BLEED: {
        name: "Hemorrhage",
        type: "DEBUFF",
        stackCap: 5,
        decay: "1/turn",
        cleanse: true,
        desc: "Deals bleed damage each turn. Ruptures on action.",
      },
      POISON: {
        name: "Neurotoxin",
        type: "DEBUFF",
        stackCap: 5,
        decay: "1/turn",
        cleanse: true,
        desc: "Deals toxic damage each turn.",
      },
      SEPSIS: {
        name: "Chemical Sepsis",
        type: "DEBUFF",
        stackCap: 5,
        decay: "1/turn",
        cleanse: true,
        desc: "Inflicts escalating toxic damage per stack skipping mitigation.",
      },
      DISGRACED: {
        name: "Academic Probation",
        type: "DEBUFF",
        stackCap: 1,
        decay: "1/turn",
        cleanse: false,
        desc: "Candidate academic standing compromised; defense and resistance shredded by 25%.",
      },
      SLOW: {
        name: "Temporal Drag",
        type: "DEBUFF",
        stackCap: 3,
        decay: "1/turn",
        cleanse: true,
        desc: "Reduces speed by 20%.",
      },
      WEAK: {
        name: "Enfeeble",
        type: "DEBUFF",
        stackCap: 3,
        decay: "1/turn",
        cleanse: true,
        desc: "Reduces attack damage.",
      },
      ARMOR_BREAK: {
        name: "Armor Fracture",
        type: "DEBUFF",
        stackCap: 3,
        decay: "1/turn",
        cleanse: true,
        desc: "Reduces physical defense and magic resistance.",
      },
      VULNERABLE: {
        name: "Structural Vulnerability",
        type: "DEBUFF",
        stackCap: 3,
        decay: "1/turn",
        cleanse: true,
        desc: "Increases damage taken.",
      },
      SLEEP: {
        name: "Comatose",
        type: "DEBUFF",
        stackCap: 1,
        decay: "1/turn",
        cleanse: true,
        desc: "Skips action. Direct attacks do not wake; breaks on DoT irritation.",
      },
      STUN: {
        name: "Neural Stun",
        type: "DEBUFF",
        stackCap: 1,
        decay: "1/turn",
        cleanse: true,
        desc: "Skips action for 1 turn.",
      },
      SHIELD: {
        name: "Energy Barrier",
        type: "BUFF",
        stackCap: 1,
        decay: "Damage",
        cleanse: false,
        desc: "Absorbs incoming damage.",
      },
      HASTE: {
        name: "Hypervelocity",
        type: "BUFF",
        stackCap: 3,
        decay: "1/turn",
        cleanse: false,
        desc: "Increases speed.",
      },
      EMPOWER: {
        name: "Cognitive Surge",
        type: "BUFF",
        stackCap: 3,
        decay: "1/turn",
        cleanse: false,
        desc: "Increases attack damage potency.",
      },
      FORTIFY: {
        name: "Aegis Matrix",
        type: "BUFF",
        stackCap: 3,
        decay: "1/turn",
        cleanse: false,
        desc: "Increases physical defense (DEF).",
      },
      WARD: {
        name: "Prismatic Ward",
        type: "BUFF",
        stackCap: 3,
        decay: "1/turn",
        cleanse: false,
        desc: "Increases magic resistance (RES).",
      },
      PIERCE: {
        name: "Asymptotic Focus",
        type: "BUFF",
        stackCap: 3,
        decay: "1/turn",
        cleanse: false,
        desc: "Increases penetration (PEN), ignoring target DEF and RES.",
      },
    };

    const STAT_ROW_DEFINITIONS = [
      {
        id: "hp",
        label: "Health (HP)",
        tooltipTitle: "Health (HP)",
        tooltipDesc:
          "Current and maximum hit points. Reaching 0 HP results in defeat.",
        isTop: true,
        valClass: "stat-emerald",
        getValue: (entity) =>
          `${Math.round(entity.hp || 0)} / ${Math.round(entity.maxHp || 0)}`,
      },
      {
        id: "shield",
        label: "Shield",
        tooltipTitle: "Shield",
        tooltipDesc:
          "Barrier absorbing incoming damage before health is depleted.",
        isTop: true,
        valClass: "stat-cyan",
        getValue: (entity) => `${Math.round(entity.shield || 0)}`,
      },
      {
        id: "atk",
        label: "Attack (ATK)",
        tooltipTitle: "Attack (ATK)",
        tooltipDesc:
          "Base spell damage potency applied on correct equation solutions or enemy abilities.",
        valClass: "stat-rose",
        getValue: (entity) => `${Math.round(entity.atk || 0)}`,
      },
      {
        id: "def",
        label: "Defense (DEF)",
        tooltipTitle: "Defense (DEF)",
        tooltipDesc:
          "Reduces incoming physical damage via mitigation curve (K=100).",
        valClass: "stat-highlight",
        getValue: (entity) => {
          const baseDef = Math.round(entity.def || 0);
          const fortify = (entity.statuses || []).find(
            (s) => s.type === "FORTIFY",
          );
          if (fortify && fortify.value) {
            return `${baseDef} (+${Math.round(fortify.value)})`;
          }
          return `${baseDef}`;
        },
      },
      {
        id: "res",
        label: "Resistance (RES)",
        tooltipTitle: "Resistance (RES)",
        tooltipDesc:
          "Reduces incoming magic damage via mitigation curve (K=100).",
        valClass: "stat-cyan",
        getValue: (entity) => {
          const baseRes = Math.round(entity.res || 0);
          const ward = (entity.statuses || []).find((s) => s.type === "WARD");
          if (ward && ward.value) {
            return `${baseRes} (+${Math.round(ward.value)})`;
          }
          return `${baseRes}`;
        },
      },
      {
        id: "pen",
        label: "Penetration (PEN)",
        tooltipTitle: "Penetration (PEN)",
        tooltipDesc:
          "Ignores target DEF and RES via penetration formula (K=100). Never reduces shields.",
        valClass: "stat-rose",
        getValue: (entity) => {
          const basePen = Math.round(entity.pen || 0);
          const pierce = (entity.statuses || []).find(
            (s) => s.type === "PIERCE",
          );
          if (pierce && pierce.value) {
            return `${basePen} (+${Math.round(pierce.value)})`;
          }
          return `${basePen}`;
        },
      },
      {
        id: "spd",
        label: "Speed (SPD)",
        tooltipTitle: "Speed (SPD)",
        tooltipDesc:
          "Determines action frequency on the AV timeline. Higher speed reduces intervals between turns.",
        valClass: "stat-highlight",
        getValue: (entity, isPlayer) => {
          let spd = Math.round(entity.spd || 0);
          if (
            isPlayer &&
            entity.hypervolemiaSpeed &&
            entity.hypervolemiaSpeed > 0
          ) {
            return `${spd} (+${Math.round(entity.hypervolemiaSpeed)})`;
          }
          return `${spd}`;
        },
      },
      {
        id: "av",
        label: "Action Value",
        tooltipTitle: "Action Value",
        tooltipDesc:
          "Action Value countdown remaining until this combatant acts on the timeline.",
        valClass: "",
        getValue: (entity) => `${Math.round(entity.currentAv || 0)} AV`,
      },
      {
        id: "afflictions",
        label: "Afflictions",
        tooltipTitle: "Afflictions",
        tooltipDesc:
          "Active status effects altering combat efficiency (DoTs, debuffs, crowd controls).",
        isAffliction: true,
      },
      {
        id: "special_rng",
        getLabel: (isPlayer) =>
          isPlayer ? "Dodge Evasion" : "Blunder Vulnerability",
        getTooltipTitle: (isPlayer) =>
          isPlayer ? "Dodge Evasion" : "Blunder Vulnerability",
        getTooltipDesc: (isPlayer) =>
          isPlayer
            ? "Chance to completely evade an incoming attack. Scaled by Agility (AGI) and evasion perks."
            : "Probability the enemy fumbles an equation and inflicts blunder self-damage.",
        valClass: "stat-highlight",
        getValue: (entity, isPlayer) => {
          if (isPlayer) {
            const agi = Math.max(0, entity.agi || 0);
            const pipDodge = agi <= 5 ? agi * 0.04 : 0.2 + (agi - 5) * 0.02;
            let perkDodge = 0;
            if (
              entity.ownedPerks &&
              entity.ownedPerks.includes("rare_anti_glare_screen")
            ) {
              perkDodge += 0.08;
            }
            if (
              entity.activeSetFamilies &&
              entity.activeSetFamilies.includes("CRAMMER") &&
              entity.hp / (entity.maxHp || 1) <= 0.5
            ) {
              perkDodge += 0.15;
            }
            let buffDodge = 0;
            const dodgeRate = Math.min(0.55, pipDodge + perkDodge + buffDodge);
            return `${Math.round(dodgeRate * 100)}%`;
          } else {
            const blunderRate = Math.round(
              (combatEngine && combatEngine.calculateEnemyBlunderChance
                ? combatEngine.calculateEnemyBlunderChance()
                : combatEngine && combatEngine.getEnemyBlunderChance
                  ? combatEngine.getEnemyBlunderChance()
                  : entity.currentBlunderRate || 0.04) * 100,
            );
            return `${blunderRate}%`;
          }
        },
      },
      {
        id: "special_trait",
        getLabel: (isPlayer) =>
          isPlayer ? "Lifesteal / Drain" : "Active Intent",
        getTooltipTitle: (isPlayer) =>
          isPlayer ? "Lifesteal / Drain" : "Active Intent",
        getTooltipDesc: (isPlayer) =>
          isPlayer
            ? "Percentage of damage dealt restored as HP on correct equation solutions."
            : "The forecasted tactical move currently queued by the opponent.",
        getValClass: (isPlayer) => (isPlayer ? "stat-emerald" : ""),
        getValue: (entity, isPlayer) => {
          if (isPlayer) {
            const uncappedDrain = Math.round((entity.lifesteal || 0) * 100);
            if (uncappedDrain > 100) {
              const excess = uncappedDrain - 100;
              if (
                entity.ownedPerks &&
                entity.ownedPerks.includes("epic_hypervolemia")
              ) {
                return `100% (+${excess}%) ➔ +${excess} SPD`;
              }
              return `100% (+${excess}%)`;
            }
            return `${uncappedDrain}%`;
          } else {
            return entity.currentIntent
              ? escapeHtml(entity.currentIntent.label)
              : "Evaluating";
          }
        },
      },
    ];

    combatEngine = new CombatEngine({
      mathEngine: mathEngine,
      sfx: sfx,
      major: config.major,
      realm: config.realm,
      tier: activeDifficulty.toUpperCase(),
      difficulty: activeDifficulty,
      mutators: activeMutators,
      dynamicMathScaling: dynamicMathScaling,
      isTutorial: isTutorial,
      isSync: false,
      animationPacing: window.settingsManager
        ? window.settingsManager.animPacing
        : "normal",
      onStateChange: handleEngineStateChange,
      onImpact: handlePointOfImpactSync,
      onCombatLog: addCombatLogEntry,
      onDamageText: spawnDamageNumber,
      onDraftPrompt: handleDraftPrompt,
      onDefeat: handleDefeatEvent,
      onPlayerAttackCast: handlePlayerAttackCast,
      onPlayerBlunder: handlePlayerBlunder,
      onEnemySpellCast: handleEnemySpellCast,
      onEnemyEquationRevealed: handleEnemyEquationRevealed,
      onEnemyReaction: handleEnemyReaction,
      onEnemyDefeatAnimation: handleEnemyDefeatAnimation,
      onPlayerDefeatAnimation: handlePlayerDefeatAnimation,
      onProblemReady: handleProblemReady,
      onRoundTransition: handleRoundTransition,
      onRelicAcquired: handleRelicAcquired,
      onGraduatePrompt: handleGraduatePrompt,
      onAutoSolve: handleAutoSolveEvent,
      onStatusTick: handleStatusTick,
      onBossEncounter: handleBossEncounter,
      onShieldBreak: handleShieldBreak,
      onStaggerBreak: handleStaggerBreak,
      onComposureRefill: handleComposureRefill,
      onComposureLock: handleComposureLock,
      onStanceChange: handleStanceChange,
      onBlunderPressurePulse: triggerBlunderPressurePulse,
      onActionAdvance: handleActionAdvanceAnimation,
      onSetActivated: triggerSetBannerToast,
      onBgmTempoAccelerate: () => {
        if (sfx && typeof sfx.setAcceleratedBgmTempo === "function") {
          sfx.setAcceleratedBgmTempo();
        }
      },
      onBgmTempoReset: () => {
        if (sfx && typeof sfx.resetBgmTempo === "function") {
          sfx.resetBgmTempo();
        }
      },
    });

    combatEngine.onBlunderPressurePulse = triggerBlunderPressurePulse;
    combatEngine.onActionAdvance = handleActionAdvanceAnimation;
    combatEngine.onSetActivated = triggerSetBannerToast;
    combatEngine.getCurrentInput = () =>
      dom.answerInput ? dom.answerInput.value.trim() : "";
    window.combatEngine = combatEngine;
    if (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) {
      window.Mathinik.Core.EventBus.emit("ENGINE_READY", combatEngine);
    }
    combatEngine.initPlayerMajor(config.major);
    initPlayerAvatar();
    buildAgiPips();
    initScratchpad();
    try {
      bindUiEvents();
    } catch (err) {
      console.error("Non-fatal error in bindUiEvents:", err);
    }
    updateTimelineFit();
    slotEquationBoxForViewport();
    window.addEventListener("resize", () => {
      updateTimelineFit();
      slotEquationBoxForViewport();
    });
    if (typeof window !== "undefined" && window.matchMedia) {
      const coarseMql = window.matchMedia("(pointer: coarse)");
      if (coarseMql && typeof coarseMql.addEventListener === "function") {
        coarseMql.addEventListener("change", slotEquationBoxForViewport);
      }
    }

    isEngineBootstrapped = true;
    combatEngine.notifyState();

    let hydratedRound = 1;
    let cachedSession = null;
    try {
      if (typeof sessionStorage !== "undefined") {
        const rawSession = sessionStorage.getItem("mathinik_battle_session");
        if (rawSession) {
          cachedSession = JSON.parse(rawSession);
        }
      }
    } catch (e) {}

    if (
      cachedSession &&
      cachedSession.round &&
      cachedSession.round >= 1 &&
      cachedSession.player &&
      cachedSession.player.hp > 0
    ) {
      hydratedRound = cachedSession.round;
      combatEngine.round = hydratedRound;
      if (cachedSession.player) {
        if (cachedSession.player.hp !== undefined) combatEngine.player.hp = cachedSession.player.hp;
        if (cachedSession.player.maxHp !== undefined) combatEngine.player.maxHp = cachedSession.player.maxHp;
        if (cachedSession.player.shield !== undefined) combatEngine.player.shield = cachedSession.player.shield;
        if (cachedSession.player.atk !== undefined) combatEngine.player.atk = cachedSession.player.atk;
        if (cachedSession.player.spd !== undefined) combatEngine.player.spd = cachedSession.player.spd;
        if (cachedSession.player.def !== undefined) combatEngine.player.def = cachedSession.player.def;
        if (cachedSession.player.res !== undefined) combatEngine.player.res = cachedSession.player.res;
        if (cachedSession.player.pen !== undefined) combatEngine.player.pen = cachedSession.player.pen;
        if (cachedSession.player.agi !== undefined) combatEngine.player.agi = cachedSession.player.agi;
        if (cachedSession.player.score !== undefined) combatEngine.player.score = cachedSession.player.score;
        if (Array.isArray(cachedSession.player.ownedPerks)) {
          combatEngine.player.ownedPerks = [...cachedSession.player.ownedPerks];
        }
        if (Array.isArray(cachedSession.player.relics)) {
          if (!combatEngine.player.relics) combatEngine.player.relics = [];
          combatEngine.player.relics = [...cachedSession.player.relics];
        }
      }
      combatEngine.isTurnResolving = false;
      if (combatEngine.turnTimer) {
        clearInterval(combatEngine.turnTimer);
        combatEngine.turnTimer = null;
      }
      if (typeof combatEngine.syncSetFamilyActivations === "function") {
        combatEngine.syncSetFamilyActivations();
      }
    }

    combatEngine.notifyState();

    if (isTutorial) {
      const tutBanner = document.getElementById("tutorialOnboardingBanner");
      const tutPhase = document.getElementById("tutBannerPhase");
      const tutTitle = document.getElementById("tutBannerTitle");
      const tutDesc = document.getElementById("tutBannerDesc");
      const tutNextBtn = document.getElementById("btnTutBannerNext");

      const tutSteps = [
        {
          phase: "STAGE 1 / 3",
          title: "SPEED ZONES & FAST-SOLVE CRITS",
          desc: "Solve rapidly within the upper speed gauge to land guaranteed Critical Hits with massive bonus damage!",
          btn: "NEXT STAGE >"
        },
        {
          phase: "STAGE 2 / 3",
          title: "DOT FUSIONS: BURN + SEPSIS -> ACIDIC PYRE",
          desc: "Stack elemental afflictions to unleash devastating combinatorial fusions like Burn + Sepsis into Acidic Pyre!",
          btn: "NEXT STAGE >"
        },
        {
          phase: "STAGE 3 / 3",
          title: "COMPOSURE BREAK & STAGGER",
          desc: "Deplete the enemy composure gauge to trigger STAGGER, breaking their guard and delaying upcoming actions!",
          btn: "COMPLETE TUTORIAL"
        }
      ];

      let tutStepIdx = 0;
      const renderTutStep = (idx) => {
        if (!tutBanner) return;
        tutBanner.style.display = "flex";
        const step = tutSteps[idx];
        if (tutPhase) tutPhase.textContent = step.phase;
        if (tutTitle) tutTitle.textContent = step.title;
        if (tutDesc) tutDesc.textContent = step.desc;
        if (tutNextBtn) tutNextBtn.textContent = step.btn;
      };

      const finishTutorial = () => {
        try {
          localStorage.setItem("mathinik_tutorial_completed", "true");
        } catch (e) {}
        window.location.href = "/briefing";
      };

      if (tutBanner) {
        renderTutStep(0);
        if (tutNextBtn) {
          tutNextBtn.addEventListener("click", () => {
            tutStepIdx++;
            if (tutStepIdx < tutSteps.length) {
              renderTutStep(tutStepIdx);
            } else {
              finishTutorial();
            }
          });
        }
      }
    }

    startInitialCorridorTraversal(() => {
      combatEngine.startBattle(
        combatEngine.selectEnemyForRound(hydratedRound, config.realm),
      );
    });

    function startInitialCorridorTraversal(onArrive) {
      if (dom.problemPromptBox) {
        dom.problemPromptBox.classList.remove("defeat-mode");
      }
      if (dom.spellLane) {
        dom.spellLane.replaceChildren();
      }
      const isAnimOff =
        document.body.classList.contains("pacing-snappy") ||
        document.body.classList.contains("anim-off");
      const isAnimReduced =
        document.body.classList.contains("pacing-standard") ||
        document.body.classList.contains("anim-reduced");

      if (isAnimOff) {
        if (dom.problemPromptBox) {
          dom.problemPromptBox.classList.remove("corridor-mode");
        }
        if (typeof onArrive === "function") onArrive();
        return;
      }

      if (dom.problemPromptBox) {
        dom.problemPromptBox.classList.add("corridor-mode");
      }
      if (dom.problemDisplay) {
        dom.problemDisplay.textContent = "TRAVERSING CORRIDOR...";
      }
      if (dom.equationEquals) {
        dom.equationEquals.style.display = "none";
      }
      if (dom.playerBubble) {
        dom.playerBubble.classList.remove("visible");
        dom.playerBubble.classList.add("hidden");
      }
      if (dom.enemyBubble) {
        dom.enemyBubble.classList.remove("visible");
        dom.enemyBubble.classList.add("hidden");
      }
      if (dom.answerInput) {
        dom.answerInput.disabled = true;
        dom.answerInput.value = "";
      }
      if (dom.btnSubmit) {
        dom.btnSubmit.disabled = true;
      }
      if (dom.enemyFighterPod) {
        dom.enemyFighterPod.style.opacity = "0";
      }

      if (isAnimReduced) {
        setTimeout(() => {
          if (typeof onArrive === "function") onArrive();
          if (dom.enemyFighterPod) {
            dom.enemyFighterPod.style.opacity = "";
            dom.enemyFighterPod.classList.add("enemy-entering");
            setTimeout(() => {
              if (dom.enemyFighterPod) {
                dom.enemyFighterPod.classList.remove("enemy-entering");
              }
            }, 350);
          }
        }, 250);
        return;
      }

      if (dom.hallwayDuelStage) {
        dom.hallwayDuelStage.classList.add("hallway-traveling");
      }
      if (dom.playerAvatarSlot) {
        dom.playerAvatarSlot.classList.add("player-walking");
      }

      setTimeout(() => {
        if (dom.hallwayDuelStage) {
          dom.hallwayDuelStage.classList.remove("hallway-traveling");
        }
        if (dom.playerAvatarSlot) {
          dom.playerAvatarSlot.classList.remove("player-walking");
        }
        if (dom.enemyFighterPod) {
          dom.enemyFighterPod.style.opacity = "";
          dom.enemyFighterPod.classList.add("enemy-entering");
        }
        if (typeof onArrive === "function") onArrive();

        setTimeout(() => {
          if (dom.enemyFighterPod) {
            dom.enemyFighterPod.classList.remove("enemy-entering");
          }
        }, 550);
      }, 900);
    }

    function initPlayerAvatar() {
      let heroKey = "student_crammer";
      if (config.major === "CS") heroKey = "student_cs";
      else if (config.major === "ENG") heroKey = "student_eng";
      else if (config.major === "ACCT") heroKey = "student_acct";
      else if (config.major === "PHYS") heroKey = "student_phys";
      else if (config.major === "MED") heroKey = "student_med";
      else if (config.major === "CIVIL") heroKey = "student_civil";
      else if (config.major === "ARCH") heroKey = "student_arch";
      else if (config.major === "PHIL") heroKey = "student_phil";
      else if (config.major === "CRIM") heroKey = "student_crim";
      else if (config.major === "KINES") heroKey = "student_kines";
      else if (config.major === "CHEF") heroKey = "student_chef";
      else if (config.major === "ARCHAE") heroKey = "student_archae";
      else if (config.major === "FINE_ARTS") heroKey = "student_finearts";
      else if (config.major === "DENT") heroKey = "student_dent";
      else if (config.major === "AGRI") heroKey = "student_agri";
      else if (config.major === "GEO") heroKey = "student_geo";
      else if (config.major === "CHEM") heroKey = "student_chem";
      else if (config.major === "BIOCHEM") heroKey = "student_biochem";
      else if (config.major === "DATA_SCI") heroKey = "student_datasci";
      else if (config.major === "ROBOTICS") heroKey = "student_robotics";
      else if (config.major === "ASTRO") heroKey = "student_astro";
      else if (config.major === "NEURO") heroKey = "student_neuro";
      else if (config.major === "MATERIALS") heroKey = "student_materials";
      else if (config.major === "CYBER") heroKey = "student_cyber";
      else if (config.major === "FORENSICS") heroKey = "student_forensics";
      else if (config.major === "QUANT") heroKey = "student_quant";
      else if (config.major === "LAW") heroKey = "student_law";
      else if (config.major === "PHARM") heroKey = "student_pharm";
      else if (config.major === "GENETICS") heroKey = "student_genetics";

      if (dom.playerAvatarSlot) {
        dom.playerAvatarSlot.innerHTML = assetResolver.render(
          "hero",
          heroKey,
          72,
        );
        if (
          combatEngine &&
          combatEngine.player &&
          combatEngine.player.currentWeapon &&
          typeof GeometryFactory !== "undefined"
        ) {
          GeometryFactory.updateCharacterWeapon(
            dom.playerAvatarSlot,
            combatEngine.player.currentWeapon,
          );
        }
        dom.playerAvatarSlot.classList.remove("major-melee", "major-ranged");
        dom.playerAvatarSlot.classList.add(
          combatEngine && combatEngine.player && combatEngine.player.isMelee
            ? "major-melee"
            : "major-ranged",
        );
      }
    }

    function buildAgiPips() {
      if (!dom.agiPipsContainer) return;
      dom.agiPipsContainer.innerHTML = "";
      for (let i = 0; i < 5; i++) {
        const pip = document.createElement("div");
        pip.className = "agi-pip";
        pip.id = `agiPip_${i}`;
        dom.agiPipsContainer.appendChild(pip);
      }
    }

    function updateAgiPips(count) {
      const safeCount = Math.max(0, Math.min(10, count || 0));
      for (let i = 0; i < 5; i++) {
        const pip = document.getElementById(`agiPip_${i}`);
        if (pip) {
          if (i < safeCount) {
            pip.classList.add("filled");
          } else {
            pip.classList.remove("filled");
          }
          if (safeCount > 5 && i <= safeCount - 6) {
            pip.classList.add("overdrive");
          } else {
            pip.classList.remove("overdrive");
          }
        }
      }
    }

    function handlePointOfImpactSync(payload) {
      if (!payload) return;
      if (payload.target === "enemy" && combatEngine.enemy) {
        const hpPct = Math.max(
          0,
          Math.min(
            100,
            (combatEngine.enemy.hp / combatEngine.enemy.maxHp) * 100,
          ),
        );
        if (dom.enemyHpBar) dom.enemyHpBar.style.width = `${hpPct}%`;
        if (dom.enemyHpGhostBar) dom.enemyHpGhostBar.style.width = `${hpPct}%`;
        const shieldPct = Math.min(
          100,
          ((combatEngine.enemy.shield || 0) / combatEngine.enemy.maxHp) * 100,
        );
        if (dom.enemyShieldBar)
          dom.enemyShieldBar.style.width = `${shieldPct}%`;
        if (dom.enemyHpText) {
          dom.enemyHpText.textContent =
            (combatEngine.enemy.shield || 0) > 0
              ? `${combatEngine.enemy.hp} (+${combatEngine.enemy.shield}) / ${combatEngine.enemy.maxHp}`
              : `${combatEngine.enemy.hp} / ${combatEngine.enemy.maxHp}`;
        }
      } else if (payload.target === "player" && combatEngine.player) {
        const hpPct = Math.max(
          0,
          Math.min(
            100,
            (combatEngine.player.hp / combatEngine.player.maxHp) * 100,
          ),
        );
        if (dom.playerHpBar) dom.playerHpBar.style.width = `${hpPct}%`;
        if (dom.playerHpGhostBar)
          dom.playerHpGhostBar.style.width = `${hpPct}%`;
        const shieldPct = Math.min(
          100,
          ((combatEngine.player.shield || 0) / combatEngine.player.maxHp) * 100,
        );
        if (dom.playerShieldBar)
          dom.playerShieldBar.style.width = `${shieldPct}%`;
        if (dom.playerHpText) {
          dom.playerHpText.textContent =
            (combatEngine.player.shield || 0) > 0
              ? `${combatEngine.player.hp} (+${combatEngine.player.shield}) / ${combatEngine.player.maxHp}`
              : `${combatEngine.player.hp} / ${combatEngine.player.maxHp}`;
        }
      }
    }

    function applyDynamicTimerGlow(timerPct) {
      let color = "#38bdf8";
      let glow = "0 0 16px rgba(56, 189, 248, 0.4)";
      let isDanger = false;

      if (timerPct >= 85) {
        color = "#ffffff";
        glow = "0 0 16px rgba(255, 255, 255, 0.5)";
      } else if (timerPct >= 70) {
        color = "#f59e0b";
        glow = "0 0 16px rgba(245, 158, 11, 0.45)";
      } else {
        if (timerPct <= 10) {
          isDanger = true;
        }
        if (timerPct >= 35) {
          const ratio = (70 - timerPct) / 35;
          const r = Math.round(56 + (249 - 56) * ratio);
          const g = Math.round(189 + (115 - 189) * ratio);
          const b = Math.round(248 + (22 - 248) * ratio);
          color = `rgb(${r}, ${g}, ${b})`;
          glow = `0 0 16px rgba(${r}, ${g}, ${b}, 0.5)`;
        } else {
          const ratio = Math.max(0, Math.min(1, (35 - timerPct) / 35));
          const r = Math.round(249 + (244 - 249) * ratio);
          const g = Math.round(115 + (63 - 115) * ratio);
          const b = Math.round(22 + (94 - 22) * ratio);
          color = `rgb(${r}, ${g}, ${b})`;
          glow = `0 0 16px rgba(${r}, ${g}, ${b}, 0.5)`;
        }
      }

      if (dom.problemPromptBox) {
        dom.problemPromptBox.style.setProperty("--timer-color", color);
        dom.problemPromptBox.style.setProperty("--timer-glow", glow);
        if (isDanger) {
          dom.problemPromptBox.classList.add("timer-pulse-danger");
        } else {
          dom.problemPromptBox.classList.remove("timer-pulse-danger");
        }
      }
      if (dom.turnTimerBar) {
        dom.turnTimerBar.style.setProperty("--timer-color", color);
        dom.turnTimerBar.style.setProperty("--timer-glow", glow);
        dom.turnTimerBar.style.backgroundColor = color;
        dom.turnTimerBar.style.boxShadow = glow;
        if (isDanger) {
          dom.turnTimerBar.classList.add("timer-pulse-danger");
        } else {
          dom.turnTimerBar.classList.remove("timer-pulse-danger");
        }
      }
    }

    function resetDynamicTimerGlow() {
      if (dom.problemPromptBox) {
        dom.problemPromptBox.style.removeProperty("--timer-color");
        dom.problemPromptBox.style.removeProperty("--timer-glow");
        dom.problemPromptBox.classList.remove("timer-pulse-danger");
      }
      if (dom.turnTimerBar) {
        dom.turnTimerBar.style.removeProperty("--timer-color");
        dom.turnTimerBar.style.removeProperty("--timer-glow");
        dom.turnTimerBar.style.backgroundColor = "";
        dom.turnTimerBar.style.boxShadow = "";
        dom.turnTimerBar.classList.remove("timer-pulse-danger");
      }
    }

    function handleEngineStateChange(data) {
      if (!isEngineBootstrapped) return;
      const activeBadge = dom.roundBadge || dom.floorBadge;
      if (activeBadge)
        activeBadge.textContent = `Round ${data.round || data.floor}`;
      dom.realmBadge.textContent = data.realm;
      dom.tierBadge.textContent = data.tier;
      updateGhostPacingHud();

      if (data.currentProblem && data.currentProblem.isSpike) {
        dom.spikeBadge.style.display = "inline-flex";
        dom.problemPromptBox.classList.add("spike-box", "spike-siren");
        document.body.classList.add("spike-active");
      } else {
        dom.spikeBadge.style.display = "none";
        dom.problemPromptBox.classList.remove("spike-box", "spike-siren");
        document.body.classList.remove("spike-active");
      }

      renderAvTimeline(data.avTimeline, data.state);

      const player = data.player;
      if (player && player.ownedPerks) {
        updatePerkSetsDisplay(player.ownedPerks);
      }
      if (player) {
        updatePlayerIntelTooltip(player);
      }
      const playerHpPct = Math.max(
        0,
        Math.min(100, (player.hp / player.maxHp) * 100),
      );
      dom.playerHpBar.style.width = `${playerHpPct}%`;
      if (dom.playerHpGhostBar) {
        dom.playerHpGhostBar.style.width = `${playerHpPct}%`;
      }
      const playerShieldPct = Math.min(
        100,
        (player.shield / player.maxHp) * 100,
      );
      dom.playerShieldBar.style.width = `${playerShieldPct}%`;
      dom.playerHpText.textContent =
        player.shield > 0
          ? `${player.hp} (+${player.shield}) / ${player.maxHp}`
          : `${player.hp} / ${player.maxHp}`;
      dom.playerAtk.textContent = player.atk;
      dom.playerSpd.textContent = player.spd;
      if (dom.playerDrain) {
        const drainVal = Math.min(
          100,
          Math.round((player.lifesteal || 0) * 100),
        );
        dom.playerDrain.textContent = `${drainVal}%`;
      }
      dom.comboBadge.textContent = `x${player.combo} COMBO`;

      if (player.combo >= 6) {
        dom.comboBadge.classList.add("super-fire-aura");
        dom.comboBadge.classList.remove("fire-aura");
      } else if (player.combo >= 3) {
        dom.comboBadge.classList.add("fire-aura");
        dom.comboBadge.classList.remove("super-fire-aura");
      } else {
        dom.comboBadge.classList.remove("fire-aura", "super-fire-aura");
      }

      updateAgiPips(player.agi);

      dom.rerollCount.textContent = player.activeVerbs.rerollCharges || 0;
      dom.skipCount.textContent = player.activeVerbs.autoSolveCharges || 0;

      const enemy = data.enemy;
      if (enemy) {
        dom.enemyName.textContent = enemy.name;
        const enemyHpPct = Math.max(
          0,
          Math.min(100, (enemy.hp / enemy.maxHp) * 100),
        );
        dom.enemyHpBar.style.width = `${enemyHpPct}%`;
        if (dom.enemyHpGhostBar) {
          dom.enemyHpGhostBar.style.width = `${enemyHpPct}%`;
        }
        const enemyShieldPct = Math.min(
          100,
          (enemy.shield / enemy.maxHp) * 100,
        );
        dom.enemyShieldBar.style.width = `${enemyShieldPct}%`;
        dom.enemyHpText.textContent =
          enemy.shield > 0
            ? `${enemy.hp} (+${enemy.shield}) / ${enemy.maxHp}`
            : `${enemy.hp} / ${enemy.maxHp}`;
        dom.enemyAtk.textContent = enemy.atk;
        if (dom.enemyDef) dom.enemyDef.textContent = Math.round(enemy.def || 0);
        if (dom.enemyRes) dom.enemyRes.textContent = Math.round(enemy.res || 0);
        dom.enemySpd.textContent = enemy.spd;
        if (dom.enemyBlunder) {
          const blunderPct = Math.round(
            (combatEngine && combatEngine.calculateEnemyBlunderChance
              ? combatEngine.calculateEnemyBlunderChance()
              : combatEngine && combatEngine.getEnemyBlunderChance
                ? combatEngine.getEnemyBlunderChance()
                : Math.min(
                    0.5,
                    (enemy.baseBlunderRate || 0.08) +
                      (enemy.blunderPressure || 0),
                  )) * 100,
          );
          dom.enemyBlunder.textContent = `${blunderPct}%`;
        }

        dom.enemyAvatarSlot.innerHTML = assetResolver.render(
          "enemies",
          enemy.assetKey,
          72,
        );
        const bossAuras = [
          "boss-aura-einstein",
          "boss-aura-turing",
          "boss-aura-newton",
          "boss-aura-tesla",
          "boss-aura-gauss",
          "boss-aura-lovelace",
        ];
        dom.enemyAvatarSlot.classList.remove(...bossAuras);
        const isBossActive = !!(
          enemy.isBoss ||
          enemy.tier === "BOSS" ||
          enemy.tier === "MINIBOSS" ||
          enemy.isMiniBoss
        );
        document.body.classList.toggle("is-boss-active", isBossActive);
        if (dom.enemyCard)
          dom.enemyCard.classList.toggle("is-boss-active", isBossActive);
        if (dom.hallwayDuelStage)
          dom.hallwayDuelStage.classList.toggle("is-boss-active", isBossActive);

        if (isBossActive) {
          dom.enemyAvatarSlot.classList.add("is-boss");
          const bossKey = String(
            enemy.id || enemy.assetKey || "",
          ).toLowerCase();
          if (bossKey.includes("einstein")) {
            dom.enemyAvatarSlot.classList.add("boss-aura-einstein");
          } else if (bossKey.includes("turing")) {
            dom.enemyAvatarSlot.classList.add("boss-aura-turing");
          } else if (bossKey.includes("newton")) {
            dom.enemyAvatarSlot.classList.add("boss-aura-newton");
          } else if (bossKey.includes("tesla")) {
            dom.enemyAvatarSlot.classList.add("boss-aura-tesla");
          } else if (bossKey.includes("gauss")) {
            dom.enemyAvatarSlot.classList.add("boss-aura-gauss");
          } else if (bossKey.includes("lovelace")) {
            dom.enemyAvatarSlot.classList.add("boss-aura-lovelace");
          }
        } else {
          dom.enemyAvatarSlot.classList.remove("is-boss");
        }

        const comp = enemy.composure;

        if (isBossActive && dom.bossGrandBar) {
          dom.bossGrandBar.classList.remove("hidden");
          if (dom.bossGrandName)
            dom.bossGrandName.textContent = enemy.name || "TITAN";
          if (dom.bossGrandMoniker) {
            dom.bossGrandMoniker.textContent =
              enemy.academicMoniker ||
              enemy.moniker ||
              (enemy.isBoss ? "Academic Titan" : "Elite Adversary");
          }
          if (dom.bossGrandHpFill)
            dom.bossGrandHpFill.style.width = `${enemyHpPct}%`;
          if (dom.bossGrandHpGhost)
            dom.bossGrandHpGhost.style.width = `${enemyHpPct}%`;
          if (dom.bossGrandShieldOverlay)
            dom.bossGrandShieldOverlay.style.width = `${enemyShieldPct}%`;
          if (dom.bossGrandHpText) {
            dom.bossGrandHpText.textContent =
              enemy.shield > 0
                ? `${enemy.hp} (+${enemy.shield}) / ${enemy.maxHp}`
                : `${enemy.hp} / ${enemy.maxHp}`;
          }
          if (dom.bossGrandShieldPill) {
            if (enemy.shield > 0) {
              dom.bossGrandShieldPill.classList.remove("hidden");
              dom.bossGrandShieldPill.textContent = `+${enemy.shield} SHIELD`;
            } else {
              dom.bossGrandShieldPill.classList.add("hidden");
            }
          }

          const isDesperation = Boolean(
            enemy.isDesperate ||
            (enemy.maxHp > 0 && enemy.hp / enemy.maxHp <= 0.3),
          );
          dom.bossGrandBar.classList.toggle("boss-desperation", isDesperation);
          if (dom.screenVignette) {
            dom.screenVignette.classList.toggle(
              "boss-desperation-vignette",
              isDesperation,
            );
          }

          if (comp) {
            if (dom.bossComposureState) {
              if (enemy.isStaggered) {
                dom.bossComposureState.textContent = "[ STAGGERED ]";
                dom.bossComposureState.classList.add("staggered");
              } else {
                dom.bossComposureState.textContent = "[ COMPOSURE ]";
                dom.bossComposureState.classList.remove("staggered");
              }
            }
            if (dom.bossComposureBadge) {
              if (comp.maxStacks > 1) {
                dom.bossComposureBadge.classList.remove("hidden");
                dom.bossComposureBadge.textContent = `${comp.currentStackIndex}x`;
              } else {
                dom.bossComposureBadge.classList.add("hidden");
              }
            }
            const palette = [
              "comp-layer-crimson",
              "comp-layer-gold",
              "comp-layer-teal",
              "comp-layer-blue",
              "comp-layer-violet",
            ];
            const curIdx = Math.max(0, comp.currentStackIndex - 1) % 5;
            const curClass = palette[curIdx];
            const underIdx = comp.currentStackIndex - 2;
            const underClass =
              comp.currentStackIndex > 1
                ? palette[((underIdx % 5) + 5) % 5]
                : "comp-layer-empty";

            if (dom.bossComposureFill) {
              dom.bossComposureFill.className = `boss-composure-fill ${curClass}`;
              const fillPct = Math.max(
                0,
                Math.min(
                  100,
                  (comp.currentStackValue / comp.maxStackValue) * 100,
                ),
              );
              dom.bossComposureFill.style.width = `${fillPct}%`;
            }
            if (dom.bossComposureUnderlay) {
              dom.bossComposureUnderlay.className = `boss-composure-underlay ${underClass}`;
            }
          }
        } else {
          if (dom.bossGrandBar) dom.bossGrandBar.classList.add("hidden");
          if (dom.screenVignette)
            dom.screenVignette.classList.remove("boss-desperation-vignette");
          if (dom.enemyCardComposureFill && comp) {
            const fillPct = Math.max(
              0,
              Math.min(
                100,
                (comp.currentStackValue / comp.maxStackValue) * 100,
              ),
            );
            dom.enemyCardComposureFill.style.width = `${fillPct}%`;
          }
        }

        if (enemy.isStaggered) {
          dom.enemyIntentTag.className =
            "combatant-intent enemy-telegraph-box intent-staggered";
          const staggerIcon =
            typeof GeometryFactory !== "undefined" &&
            GeometryFactory.getIntentSvg
              ? GeometryFactory.getIntentSvg("DEFENSE", 14) + " "
              : "";
          dom.enemyIntentTag.innerHTML = `<span>${staggerIcon}STAGGERED</span>`;
          dom.enemyIntentTag.title =
            "Staggered: Actions cancelled, DEF and RES reduced to 0 for 1 turn!";
        } else if (enemy.currentIntent) {
          const intentMeta = getIntentVisualMeta(enemy.currentIntent);
          const isLong =
            enemy.currentIntent.label && enemy.currentIntent.label.length > 15;
          dom.enemyIntentTag.className = `combatant-intent enemy-telegraph-box intent-${intentMeta.tier}${isLong ? " intent-long" : ""}`;
          const delayIcon =
            typeof GeometryFactory !== "undefined" &&
            GeometryFactory.getIntentSvg
              ? GeometryFactory.getIntentSvg("DELAY", 12) + " "
              : "";
          const turnsBadge =
            enemy.currentIntent.turnsRemaining &&
            enemy.currentIntent.turnsRemaining > 1
              ? `<span class="intent-timer-badge">${delayIcon}${enemy.currentIntent.turnsRemaining}T</span>`
              : "";
          const hazardIcon =
            typeof GeometryFactory !== "undefined" &&
            GeometryFactory.getIntentSvg
              ? GeometryFactory.getIntentSvg("HAZARD", 14) + " "
              : "[!] ";
          const iconPrefix =
            intentMeta.tier === "ultimate" || enemy.currentIntent.isUltimate
              ? hazardIcon
              : "[!] ";
          dom.enemyIntentTag.innerHTML = `<span>${iconPrefix}${escapeHtml(enemy.currentIntent.label)}</span>${turnsBadge}`;
          dom.enemyIntentTag.title = enemy.currentIntent.desc || "";
        } else {
          dom.enemyIntentTag.className = "combatant-intent enemy-telegraph-box";
          dom.enemyIntentTag.innerHTML = "<span>[!] Evaluating...</span>";
          dom.enemyIntentTag.title = "";
        }
        updateEnemyIntelTooltip(enemy);
      }

      renderEntityStatuses(player.statuses, "player");
      if (data.enemy) {
        renderEntityStatuses(data.enemy.statuses, "enemy");
      }

      if (dom.btnPauseGame) {
        if (data.isPauseQueued) {
          dom.btnPauseGame.classList.add("pause-queued");
          if (dom.pauseBtnText) dom.pauseBtnText.textContent = " [QUEUED]";
        } else {
          dom.btnPauseGame.classList.remove("pause-queued");
          if (dom.pauseBtnText) dom.pauseBtnText.textContent = "";
        }
      }

      if (data.state === "PAUSED") {
        if (sfx && typeof sfx.setMuffled === "function") {
          sfx.setMuffled(true);
        }
        openModal(dom.pauseModal);
        updatePauseMenuIntel(data.player, data.enemy);
        if (window.settingsManager) {
          window.settingsManager.syncDom();
        }
      }

      if (data.currentProblem) {
        if (!isTypewriting) {
          dom.problemDisplay.innerHTML =
            data.currentProblem.displayHtml || data.currentProblem.prompt;
        }
        dom.problemHint.textContent = data.currentProblem.hint || "";

        const totalTime = data.currentProblem.timeLimit || 30;
        const rem =
          data.remainingTurnSeconds !== undefined
            ? data.remainingTurnSeconds
            : totalTime;
        const timerPct = Math.max(0, Math.min(100, (rem / totalTime) * 100));
        dom.turnTimerBar.style.transition = "";
        dom.turnTimerBar.style.height = `${timerPct}%`;
        dom.turnTimerBar.style.width = "100%";
        applyDynamicTimerGlow(timerPct);
        if (data.state === "PLAYER_TURN" && !activeTimerRafId) {
          activeTimerRafId = requestAnimationFrame(runContinuousTimerFrame);
        }
      } else {
        if (activeTimerRafId) {
          cancelAnimationFrame(activeTimerRafId);
          activeTimerRafId = null;
        }
        resetDynamicTimerGlow();
        dom.turnTimerBar.style.transition = "none";
        dom.turnTimerBar.style.height = "100%";
        dom.turnTimerBar.style.width = "100%";

        if (data.state === "VICTORY") {
          const roundNum =
            data.round || (combatEngine ? combatEngine.round : 1);
          const isRunComplete =
            (combatEngine && combatEngine.isEndlessMode && roundNum >= 30) ||
            (combatEngine && !combatEngine.isEndlessMode && roundNum >= 20) ||
            (combatEngine && combatEngine.state === "GRADUATED");
          if (sfx) {
            sfx.startBgm(isRunComplete ? "victory" : "calm");
          }
          dom.problemDisplay.textContent = "ROUND CLEARED";
        } else if (data.state === "DEFEAT") {
          if (sfx) sfx.startBgm("defeat");
          dom.problemDisplay.textContent = "EXAM FAILED";
          if (dom.problemPromptBox) {
            dom.problemPromptBox.classList.add("defeat-mode");
          }
        } else if (data.state === "GRADUATED") {
          if (sfx) sfx.startBgm("victory");
        }
      }

      if (
        (data.state === "PLAYER_TURN" || data.state === "IN_COMBAT") &&
        sfx &&
        sfx.bgmMode !== "battle"
      ) {
        if (typeof sfx.setMuffled === "function") sfx.setMuffled(false);
        sfx.startBgm("battle");
      }

      if (
        data.state === "PLAYER_TURN" &&
        data.currentProblem &&
        !data.isProcessingDoT &&
        !(combatEngine && combatEngine.isTurnResolving)
      ) {
        dom.answerInput.disabled = false;
        dom.btnSubmit.disabled = false;
        dom.answerInput.focus();
      } else {
        if (activeTimerRafId) {
          cancelAnimationFrame(activeTimerRafId);
          activeTimerRafId = null;
        }
        dom.answerInput.disabled = true;
        dom.btnSubmit.disabled = true;
        if (document.activeElement === dom.answerInput) {
          dom.answerInput.blur();
        }
      }

      try {
        if (
          typeof sessionStorage !== "undefined" &&
          combatEngine &&
          data.state !== "DEFEAT" &&
          data.state !== "VICTORY" &&
          data.state !== "GRADUATED"
        ) {
          const sessionPayload = {
            round: combatEngine.round || data.round || 1,
            realm: combatEngine.realm || data.realm || "OVERWORLD",
            tier: combatEngine.tier || data.tier || "STANDARD",
            difficulty: combatEngine.difficulty || "medium",
            major: combatEngine.major || (player ? player.major : "CRAM"),
            player: player
              ? {
                  name: player.name || "Cadet",
                  major: player.major || "CRAM",
                  hp: player.hp || 100,
                  maxHp: player.maxHp || 100,
                  shield: player.shield || 0,
                  atk: player.atk || 10,
                  spd: player.spd || 10,
                  def: player.def || 0,
                  res: player.res || 0,
                  pen: player.pen || 0,
                  agi: player.agi || 0,
                  score: (player && player.score) || 0,
                  relics: player && Array.isArray(player.relics) ? [...player.relics] : [],
                  ownedPerks: player.ownedPerks || [],
                }
              : null,
            enemy: data.enemy
              ? {
                  name: data.enemy.name,
                  hp: data.enemy.hp,
                  maxHp: data.enemy.maxHp,
                  shield: data.enemy.shield || 0,
                }
              : null,
            currentProblem: data.currentProblem
              ? {
                  op: data.currentProblem.op,
                  tier: data.currentProblem.tier,
                  isSpike: Boolean(data.currentProblem.isSpike),
                  timeLimit: data.currentProblem.timeLimit,
                }
              : null,
            activeMutators: combatEngine.mutators || [],
            timestamp: Date.now(),
          };
          sessionStorage.setItem(
            "mathinik_battle_session",
            JSON.stringify(sessionPayload),
          );
        }
      } catch (err) {}
    }

    function updateTimelineFit() {
      if (
        typeof window !== "undefined" &&
        window.Mathinik?.UI?.TimelineController
      ) {
        return window.Mathinik.UI.TimelineController.updateTimelineFit(
          dom.avTrack,
          combatEngine,
        );
      }
      if (!dom.avTrack) return 8;
      const h = dom.avTrack.clientHeight || 490;
      const count = Math.max(6, Math.floor((h - 8 + 4) / 46));
      if (combatEngine) combatEngine.timelineTurnCount = count;
      return count;
    }

    function slotEquationBoxForViewport() {
      const eqBox =
        dom.combatEquationBox || document.getElementById("combatEquationBox");
      const duelStage =
        dom.hallwayDuelStage || document.getElementById("hallwayDuelStage");
      const cockpitCol = document.querySelector(".arithmetic-cockpit-col");
      const numpad =
        dom.virtualNumpad || document.getElementById("virtualNumpad");

      if (!eqBox || !duelStage || !cockpitCol) return;

      const isMobileTouch =
        (typeof window !== "undefined" &&
          window.matchMedia &&
          window.matchMedia("(pointer: coarse)").matches) ||
        (typeof window !== "undefined" && window.innerWidth <= 768);

      if (isMobileTouch) {
        if (eqBox.parentElement !== cockpitCol) {
          if (numpad && numpad.parentElement === cockpitCol) {
            cockpitCol.insertBefore(eqBox, numpad);
          } else {
            cockpitCol.appendChild(eqBox);
          }
        }
      } else {
        if (eqBox.parentElement !== duelStage) {
          duelStage.appendChild(eqBox);
        }
      }
    }

    function createTimelineUnitElement(unit, isFirst) {
      if (
        typeof window !== "undefined" &&
        window.Mathinik?.UI?.TimelineController
      ) {
        return window.Mathinik.UI.TimelineController.createTimelineUnitElement(
          unit,
          isFirst,
        );
      }
      const unitEl = document.createElement("div");
      unitEl.className = `av-unit ${unit.isPlayer ? "unit-player" : "unit-enemy"}`;
      return unitEl;
    }

    function updateTimelineUnitElement(el, unit, isFirst) {
      if (
        typeof window !== "undefined" &&
        window.Mathinik?.UI?.TimelineController
      ) {
        window.Mathinik.UI.TimelineController.updateTimelineUnitElement(
          el,
          unit,
          isFirst,
        );
      }
    }

    function spawnEmeraldParticleTrail(targetEl) {
      if (
        typeof window !== "undefined" &&
        window.Mathinik?.UI?.TimelineController
      ) {
        window.Mathinik.UI.TimelineController.spawnEmeraldParticleTrail(
          targetEl,
          dom.avTrack,
        );
      }
    }

    function handleActionAdvanceAnimation(data) {
      if (
        typeof window !== "undefined" &&
        window.Mathinik?.UI?.TimelineController
      ) {
        window.Mathinik.UI.TimelineController.handleActionAdvanceAnimation(
          dom.avTrack,
          data,
        );
      }
    }

    function renderAvTimeline(timeline, currentState) {
      if (!isEngineBootstrapped) return;
      if (
        typeof window !== "undefined" &&
        window.Mathinik?.UI?.TimelineController
      ) {
        window.Mathinik.UI.TimelineController.render(
          dom.avTrack,
          timeline,
          currentState,
        );
      }
    }

    function clearPlayerBubble() {
      if (playerBubbleDismissTimer) {
        clearTimeout(playerBubbleDismissTimer);
        playerBubbleDismissTimer = null;
      }
      if (dom.playerBubble) {
        dom.playerBubble.classList.remove("visible");
        dom.playerBubble.classList.add("hidden");
        dom.playerBubble.textContent = "";
        dom.playerBubble.className = "speech-bubble hidden";
      }
    }

    function shoutPlayerBubble(text, durationMs = 1200, tierClass = "") {
      if (!dom.playerBubble) return;
      if (
        document.body.classList.contains("pacing-snappy") ||
        document.body.classList.contains("anim-off")
      ) {
        return;
      }
      if (playerBubbleDismissTimer) {
        clearTimeout(playerBubbleDismissTimer);
        playerBubbleDismissTimer = null;
      }
      let effectiveDuration = durationMs;
      if (
        document.body.classList.contains("pacing-standard") ||
        document.body.classList.contains("anim-reduced")
      ) {
        effectiveDuration = 800;
      }
      dom.playerBubble.className =
        "speech-bubble visible" + (tierClass ? " " + tierClass : "");
      dom.playerBubble.textContent = text;
      if (effectiveDuration > 0) {
        playerBubbleDismissTimer = setTimeout(() => {
          clearPlayerBubble();
        }, effectiveDuration);
      }
    }

    function clearEnemyBubble() {
      if (enemyBubbleDismissTimer) {
        clearTimeout(enemyBubbleDismissTimer);
        enemyBubbleDismissTimer = null;
      }
      if (dom.enemyBubble) {
        dom.enemyBubble.classList.remove("visible");
        dom.enemyBubble.classList.add("hidden");
        dom.enemyBubble.innerHTML = "";
        dom.enemyBubble.className = "speech-bubble bubble-enemy hidden";
      }
    }

    function shoutEnemyBubble(htmlContent, durationMs = 800, extraClass = "") {
      if (!dom.enemyBubble) return;
      if (
        document.body.classList.contains("pacing-snappy") ||
        document.body.classList.contains("anim-off")
      ) {
        return;
      }
      if (enemyBubbleDismissTimer) {
        clearTimeout(enemyBubbleDismissTimer);
        enemyBubbleDismissTimer = null;
      }
      let effectiveDuration = durationMs;
      if (
        document.body.classList.contains("pacing-standard") ||
        document.body.classList.contains("anim-reduced")
      ) {
        effectiveDuration = 800;
      }
      dom.enemyBubble.className =
        "speech-bubble bubble-enemy visible" +
        (extraClass ? " " + extraClass : "");
      dom.enemyBubble.innerHTML = htmlContent;
      if (effectiveDuration > 0) {
        enemyBubbleDismissTimer = setTimeout(() => {
          clearEnemyBubble();
        }, effectiveDuration);
      }
    }

    let lastTimerFrameTime = 0;
    function runContinuousTimerFrame(currentTime = performance.now()) {
      if (
        combatEngine &&
        combatEngine.state === "PLAYER_TURN" &&
        combatEngine.currentProblem &&
        combatEngine.problemStartTime
      ) {
        const targetFps =
          combatEngine.targetFps ||
          (typeof settingsManager !== "undefined" && settingsManager
            ? settingsManager.targetFps
            : 60);
        if (targetFps && targetFps !== "uncapped") {
          const fpsNum = Number(targetFps);
          if (currentTime - lastTimerFrameTime < (1000 / fpsNum) - 0.5) {
            activeTimerRafId = requestAnimationFrame(runContinuousTimerFrame);
            return;
          }
        }
        lastTimerFrameTime = currentTime;

        const totalTime = combatEngine.currentProblem.timeLimit || 30;
        const elapsedSec = (Date.now() - combatEngine.problemStartTime) / 1000;
        const rem = Math.max(0, totalTime - elapsedSec);
        const timerPct = Math.max(0, Math.min(100, (rem / totalTime) * 100));

        if (dom.turnTimerBar) {
          dom.turnTimerBar.style.height = `${timerPct}%`;
        }
        applyDynamicTimerGlow(timerPct);

        activeTimerRafId = requestAnimationFrame(runContinuousTimerFrame);
      } else {
        activeTimerRafId = null;
      }
    }

    function flashCastButton(label, toneClass, durationMs = 700) {
      const numpadCastBtn = dom.virtualNumpad
        ? dom.virtualNumpad.querySelector(".numpad-cast-btn")
        : null;
      if (!dom.btnSubmit && !numpadCastBtn) return;
      if (castButtonFlashTimer) {
        clearTimeout(castButtonFlashTimer);
        castButtonFlashTimer = null;
      }
      const defaultText = "CAST";
      const targetBtns = [dom.btnSubmit, numpadCastBtn].filter(Boolean);
      targetBtns.forEach((btn) => {
        btn.classList.remove(
          "cast-crit",
          "cast-hit",
          "cast-dud",
          "cast-fizzle",
          "cast-backfire",
        );
        btn.classList.add(toneClass);
        btn.textContent = label;
      });

      castButtonFlashTimer = setTimeout(() => {
        targetBtns.forEach((btn) => {
          btn.classList.remove(
            "cast-crit",
            "cast-hit",
            "cast-dud",
            "cast-fizzle",
            "cast-backfire",
          );
          btn.textContent = defaultText;
        });
        castButtonFlashTimer = null;
      }, durationMs);
    }

    function formatProblemEquationPrefix(problem) {
      if (!problem) return "";
      let expr = problem.displayHtml || problem.prompt || "";
      expr = expr.replace(/\s*=\s*$/, "").trim();

      if (
        combatEngine &&
        typeof combatEngine.hasPerk === "function" &&
        combatEngine.hasPerk("thesis_mental_shortcut")
      ) {
        if (expr.includes("^")) {
          expr = expr.replace(
            /\^/,
            '<span class="highest-precedence-gold">^</span>',
          );
        } else if (/[*/%]/.test(expr)) {
          expr = expr.replace(
            /([*/%])/,
            '<span class="highest-precedence-gold">$1</span>',
          );
        } else if (/[+-]/.test(expr)) {
          expr = expr.replace(
            /([+-])/,
            '<span class="highest-precedence-gold">$1</span>',
          );
        }
      }
      return expr;
    }

    function handleProblemReady(payload) {
      if (dom.problemPromptBox) {
        dom.problemPromptBox.classList.remove("corridor-mode");
      }
      if (dom.equationEquals) {
        dom.equationEquals.style.display = "";
      }
      clearPlayerBubble();
      if (dom.playerBubble) {
        dom.playerBubble.className =
          "speech-bubble visible bubble-tier-standard";
        dom.playerBubble.textContent = `${payload.problem.prompt} = ?`;
      }
      const text = payload.problem.prompt;
      const duration = payload.typewriterMs ?? 700;
      if (typewriterTimer) {
        clearInterval(typewriterTimer);
        typewriterTimer = null;
      }

      const formattedPrefix = formatProblemEquationPrefix(payload.problem);

      if (duration === 0) {
        isTypewriting = false;
        dom.problemDisplay.innerHTML = formattedPrefix;
        return;
      }

      const steps = text.length;
      const stepInterval = Math.max(
        12,
        Math.floor(duration / Math.max(1, steps)),
      );
      let idx = 0;
      isTypewriting = true;

      dom.problemDisplay.innerHTML = `<span class="typewriter-cursor"></span>`;

      typewriterTimer = setInterval(() => {
        idx++;
        if (sfx) {
          sfx.playTypewriterTick();
        }
        const slice = text.slice(0, idx);
        dom.problemDisplay.innerHTML = `${slice}<span class="typewriter-cursor"></span>`;
        if (idx >= steps) {
          clearInterval(typewriterTimer);
          typewriterTimer = null;
          isTypewriting = false;
          dom.problemDisplay.innerHTML = formattedPrefix;
        }
      }, stepInterval);
    }

    function handleEnemyEquationRevealed(payload) {
      if (dom.playerBubble) {
        dom.playerBubble.classList.remove("visible");
        dom.playerBubble.classList.add("hidden");
      }
      if (dom.enemyBubble) {
        let cls = "speech-bubble bubble-enemy visible";
        let pillText = "ENEMY CALCULATION";
        let pillCls = "pill-normal";

        const isCrit = payload.isCrit || payload.isRedEquation;
        const isBlunder = payload.isBlunder;
        const isBackfire =
          payload.blunderType === "BACKFIRE" ||
          (payload.outcomeType && payload.outcomeType.includes("self_damage"));

        if (isBackfire) {
          cls += " bubble-backfire bubble-tier-backfire";
          pillText = "CATASTROPHIC BACKFIRE";
          pillCls = "pill-backfire";
        } else if (isBlunder) {
          cls += " bubble-blunder bubble-tier-dud";
          pillText = "FORMULA BLUNDER";
          pillCls = "pill-blunder";
        } else if (isCrit) {
          cls += " bubble-enemy-crit bubble-red-equation bubble-tier-ultrafast";
          pillText = "CRITICAL THREAT";
          pillCls = "pill-crit";
        } else {
          cls += " bubble-enemy-normal bubble-tier-standard";
          pillText = "ENEMY CALCULATION";
          pillCls = "pill-normal";
        }

        const pillHtml = `<div class="bubble-pill ${pillCls}">${pillText}</div>`;
        const contentHtml = payload.quote
          ? `${pillHtml}<div class="bubble-equation">${escapeHtml(payload.equation)}</div><div class="bubble-quote quote-${escapeHtml(payload.outcomeType || "solve")}">"${escapeHtml(payload.quote)}"</div>`
          : `${pillHtml}<div class="bubble-equation">${escapeHtml(payload.equation)}</div>`;
        shoutEnemyBubble(
          contentHtml,
          1200,
          cls.replace("speech-bubble bubble-enemy visible", "").trim(),
        );
      }
    }

    function handleEnemyReaction(payload) {
      if (!dom.enemyBubble) return;
      let extraClass = "";
      if (payload.reactionType === "player_red_solve") {
        extraClass = "bubble-red-equation";
      }
      shoutEnemyBubble(
        `<div class="bubble-quote quote-${escapeHtml(payload.reactionType || "solve")}">"${escapeHtml(payload.quote)}"</div>`,
        1200,
        extraClass,
      );
    }

    function spawnDeathDustParticles(slot, count = 22) {
      if (!slot) return;
      if (
        document.body.classList.contains("vfx-off") ||
        document.body.classList.contains("pacing-snappy") ||
        document.body.classList.contains("anim-off") ||
        document.body.classList.contains("particles-off") ||
        document.body.classList.contains("perf-low")
      ) {
        return;
      }
      const host = dom.hallwayDuelStage || document.body;
      const slotRect = slot.getBoundingClientRect();
      const stageRect = host.getBoundingClientRect();
      const cx = slotRect.left + slotRect.width / 2 - stageRect.left;
      const cy = slotRect.top + slotRect.height * 0.75 - stageRect.top;

      const palette = [
        "#94a3b8",
        "#cbd5e1",
        "#f8fafc",
        "#e2e8f0",
        "#fbbf24",
        "#64748b",
      ];
      const isReduced =
        document.body.classList.contains("vfx-reduced") ||
        document.body.classList.contains("pacing-standard") ||
        document.body.classList.contains("anim-reduced");
      const actualCount = isReduced ? Math.floor(count / 2) : count;

      for (let i = 0; i < actualCount; i++) {
        const p = document.createElement("div");
        p.className = "death-dust-particle";
        const size = Math.floor(Math.random() * 5 + 3);
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        const ox = (Math.random() - 0.5) * slotRect.width * 0.7;
        const oy = (Math.random() - 0.5) * 16;
        p.style.left = `${cx + ox}px`;
        p.style.top = `${cy + oy}px`;
        const color = palette[Math.floor(Math.random() * palette.length)];
        p.style.background = color;
        p.style.boxShadow = `0 0 ${size * 2}px ${color}`;

        const driftX = (Math.random() - 0.5) * 60;
        const riseY = -(Math.random() * 50 + 35);
        p.style.setProperty("--drift-x", `${driftX}px`);
        p.style.setProperty("--rise-y", `${riseY}px`);
        const dur = (Math.random() * 0.4 + 0.9).toFixed(2);
        p.style.animationDuration = `${dur}s`;

        host.appendChild(p);
        setTimeout(() => p.remove(), parseFloat(dur) * 1000 + 100);
      }
    }

    function handleEnemyDefeatAnimation(payload) {
      if (dom.spellLane) {
        dom.spellLane.replaceChildren();
      }
      if (sfx && typeof sfx.playDeath === "function") {
        sfx.playDeath();
      }
      const isSnappy =
        document.body.classList.contains("pacing-snappy") ||
        document.body.classList.contains("anim-off");
      if (!isSnappy && dom.enemyBubble) {
        dom.enemyBubble.className =
          "speech-bubble bubble-enemy bubble-blunder visible";
        dom.enemyBubble.innerHTML = `
        <div class="bubble-quote quote-dud">"${escapeHtml(payload.quote || "")}"</div>
      `;
      }
      const enemySlot =
        dom.enemyAvatarSlot ||
        (dom.enemyFighterPod
          ? dom.enemyFighterPod.querySelector(".fighter-avatar-wrapper")
          : null);
      const stageFlash =
        dom.stageImpactFlash || document.getElementById("stageImpactFlash");
      if (stageFlash && !document.body.classList.contains("vfx-off")) {
        stageFlash.classList.remove("active", "melee-flash", "flash-active");
        void stageFlash.offsetWidth;
        stageFlash.classList.add("ultimate-impact-frame");
        setTimeout(() => {
          if (stageFlash) stageFlash.classList.remove("ultimate-impact-frame");
        }, 150);
      }
      applyHitStop(150);
      triggerCameraPunch(320);
      setTimeout(() => {
        if (enemySlot) {
          enemySlot.classList.remove(
            "character-flinch-enemy",
            "character-flinch-enemy-light",
            "enemy-melee-stumble",
            "enemy-blunder-fumble",
            "jock-slip-fumble",
          );
          void enemySlot.offsetWidth;
          enemySlot.classList.add("fighter-defeat-collapse", "enemy-collapse");
          const pacing = combatEngine.animationPacing || "standard";
          if (
            pacing !== "off" &&
            pacing !== "snappy" &&
            !document.body.classList.contains("vfx-off") &&
            !document.body.classList.contains("pacing-snappy") &&
            !document.body.classList.contains("anim-off")
          ) {
            const isReduced =
              pacing === "standard" ||
              pacing === "reduced" ||
              document.body.classList.contains("pacing-standard") ||
              document.body.classList.contains("anim-reduced");
            const dustDelay = isReduced ? 250 : 650;
            setTimeout(() => {
              spawnDeathDustParticles(enemySlot, isReduced ? 10 : 22);
            }, dustDelay);
          }
        }
      }, 150);
    }

    function handlePlayerDefeatAnimation(payload) {
      if (sfx && typeof sfx.playDeath === "function") {
        sfx.playDeath();
      }
      const isSnappy =
        document.body.classList.contains("pacing-snappy") ||
        document.body.classList.contains("anim-off");
      if (!isSnappy) {
        if (dom.playerBubble) {
          dom.playerBubble.className = "speech-bubble visible";
          dom.playerBubble.innerHTML = `
          <div class="bubble-quote quote-dud">"${escapeHtml(payload.quote || "")}"</div>
        `;
        }
        if (dom.enemyBubble && payload.enemyQuote) {
          dom.enemyBubble.className =
            "speech-bubble bubble-enemy bubble-enemy-normal visible";
          dom.enemyBubble.innerHTML = `
          <div class="bubble-quote quote-solve">"${escapeHtml(payload.enemyQuote)}"</div>
        `;
        }
      }
      const playerSlot =
        dom.playerAvatarSlot ||
        (dom.playerFighterPod
          ? dom.playerFighterPod.querySelector(".fighter-avatar-wrapper")
          : null);
      const stageFlash =
        dom.stageImpactFlash || document.getElementById("stageImpactFlash");
      if (stageFlash && !document.body.classList.contains("vfx-off")) {
        stageFlash.classList.remove("active", "melee-flash", "flash-active");
        void stageFlash.offsetWidth;
        stageFlash.classList.add("ultimate-impact-frame");
        setTimeout(() => {
          if (stageFlash) stageFlash.classList.remove("ultimate-impact-frame");
        }, 150);
      }
      applyHitStop(150);
      triggerCameraPunch(320);
      setTimeout(() => {
        if (playerSlot) {
          playerSlot.classList.remove(
            "character-flinch-player",
            "character-flinch-player-light",
            "player-melee-stumble",
            "player-melee-rush",
            "crit-rush",
            "player-wand-swing",
          );
          void playerSlot.offsetWidth;
          playerSlot.classList.add("fighter-defeat-collapse", "player-collapse");
          const pacing = combatEngine.animationPacing || "standard";
          if (
            pacing !== "off" &&
            pacing !== "snappy" &&
            !document.body.classList.contains("vfx-off") &&
            !document.body.classList.contains("pacing-snappy") &&
            !document.body.classList.contains("anim-off")
          ) {
            const isReduced =
              pacing === "standard" ||
              pacing === "reduced" ||
              document.body.classList.contains("pacing-standard") ||
              document.body.classList.contains("anim-reduced");
            const dustDelay = isReduced ? 250 : 650;
            setTimeout(() => {
              spawnDeathDustParticles(playerSlot, isReduced ? 10 : 22);
            }, dustDelay);
          }
        }
      }, 150);
    }

    function triggerScreenAura(auraClass) {
      const vignette = document.getElementById("screenVignette");
      if (!vignette) return;
      const isDesperate = vignette.classList.contains(
        "boss-desperation-vignette",
      );
      vignette.className =
        "screen-vignette " +
        auraClass +
        (isDesperate ? " boss-desperation-vignette" : "");
      setTimeout(() => {
        if (vignette) {
          const stillDesperate =
            combatEngine &&
            combatEngine.enemy &&
            combatEngine.enemy.isBoss &&
            combatEngine.enemy.isDesperate &&
            combatEngine.enemy.hp > 0;
          vignette.className =
            "screen-vignette" +
            (stillDesperate ? " boss-desperation-vignette" : "");
        }
      }, 600);
    }

    function onCastPresentation(tier) {
      if (!dom.playerAvatarSlot) return;
      const pacing =
        (combatEngine && combatEngine.animationPacing) || "standard";
      if (pacing === "off" || document.body.classList.contains("anim-off"))
        return;

      const normTier = (typeof tier === "string" ? tier : "").toLowerCase();
      const isUltraFast = normTier === "ultrafast" || normTier === "ultra";
      const isFast = normTier === "fast";
      const isCrit = normTier === "crit" || isUltraFast;
      const isBuff = normTier === "buff";

      if (isUltraFast || isFast || isCrit) {
        if (!document.body.classList.contains("vfx-off")) {
          dom.playerAvatarSlot.classList.remove("aura-flare-upward");
          void dom.playerAvatarSlot.offsetWidth;
          dom.playerAvatarSlot.classList.add("aura-flare-upward");
          setTimeout(() => {
            if (dom.playerAvatarSlot) {
              dom.playerAvatarSlot.classList.remove("aura-flare-upward");
            }
          }, 460);
        }
      }

      if (isCrit || isUltraFast) {
        if (!document.body.classList.contains("vfx-off")) {
          dom.playerAvatarSlot.classList.remove("player-cast-crit");
          void dom.playerAvatarSlot.offsetWidth;
          dom.playerAvatarSlot.classList.add("player-cast-crit");
          setTimeout(() => {
            if (dom.playerAvatarSlot) {
              dom.playerAvatarSlot.classList.remove("player-cast-crit");
            }
          }, 520);
        }
      }

      if (isBuff) {
        if (!document.body.classList.contains("vfx-off")) {
          dom.playerAvatarSlot.classList.remove(
            "stat-buff-pulse",
            "aura-flare-upward",
          );
          void dom.playerAvatarSlot.offsetWidth;
          dom.playerAvatarSlot.classList.add(
            "stat-buff-pulse",
            "aura-flare-upward",
          );
          if (dom.playerCard) {
            dom.playerCard.classList.remove("stat-buff-pulse");
            void dom.playerCard.offsetWidth;
            dom.playerCard.classList.add("stat-buff-pulse");
          }
          setTimeout(() => {
            if (dom.playerAvatarSlot) {
              dom.playerAvatarSlot.classList.remove(
                "stat-buff-pulse",
                "aura-flare-upward",
              );
            }
            if (dom.playerCard) {
              dom.playerCard.classList.remove("stat-buff-pulse");
            }
          }, 460);
        }
      }
    }
    window.onCastPresentation = onCastPresentation;

    let cameraPunchTimer = null;
    function triggerCameraPunch(durationMs = 280) {
      const camera =
        dom.hallwayStageCamera || document.getElementById("hallwayStageCamera");
      if (
        !camera ||
        document.body.classList.contains("shake-off") ||
        document.body.classList.contains("pacing-snappy")
      ) {
        return;
      }
      camera.classList.remove("camera-quick-punch");
      void camera.offsetWidth;
      camera.classList.add("camera-quick-punch");
      if (cameraPunchTimer) clearTimeout(cameraPunchTimer);
      cameraPunchTimer = setTimeout(() => {
        if (camera) {
          camera.classList.remove("camera-quick-punch");
        }
        cameraPunchTimer = null;
      }, durationMs);
    }

    let globalHitStopTimer = null;
    function applyHitStop(durationMs = 80) {
      const targetStage =
        dom.hallwayDuelStage ||
        dom.spellStage ||
        dom.container ||
        document.getElementById("hallwayDuelStage");
      if (targetStage) {
        targetStage.classList.add("impact-freeze");
      }
      if (globalHitStopTimer) {
        clearTimeout(globalHitStopTimer);
      }
      globalHitStopTimer = setTimeout(() => {
        if (targetStage) {
          targetStage.classList.remove("impact-freeze");
        }
        globalHitStopTimer = null;
      }, durationMs);
    }

    function triggerCombatShockwave(targetEl, scale = 8, vBias = 0.48) {
      const currentPacing =
        (combatEngine && combatEngine.animationPacing) || "standard";
      if (
        !dom.critShockwaveRing ||
        !dom.hallwayDuelStage ||
        !targetEl ||
        currentPacing === "off" ||
        currentPacing === "snappy" ||
        document.body.classList.contains("pacing-snappy") ||
        document.body.classList.contains("anim-off") ||
        document.body.classList.contains("vfx-off")
      ) {
        return;
      }
      const stageRect = dom.hallwayDuelStage.getBoundingClientRect();
      const slotRect = targetEl.getBoundingClientRect();
      const cx = slotRect.left + slotRect.width / 2 - stageRect.left;
      const cy = slotRect.top + slotRect.height * vBias - stageRect.top;
      const clampedScale = Math.min(12, Math.max(3, scale));
      dom.critShockwaveRing.style.left = `${cx}px`;
      dom.critShockwaveRing.style.top = `${cy}px`;
      dom.critShockwaveRing.style.setProperty(
        "--shock-scale",
        clampedScale.toString(),
      );
      dom.critShockwaveRing.classList.remove("active");
      void dom.critShockwaveRing.offsetWidth;
      dom.critShockwaveRing.classList.add("active");
      setTimeout(() => {
        if (dom.critShockwaveRing) {
          dom.critShockwaveRing.classList.remove("active");
          dom.critShockwaveRing.style.removeProperty("--shock-scale");
          dom.critShockwaveRing.style.removeProperty("left");
          dom.critShockwaveRing.style.removeProperty("top");
        }
      }, 600);
    }

    function triggerBlunderPressurePulse() {
      if (!dom.enemyBlunder) return;
      dom.enemyBlunder.classList.remove("blunder-pressure-pulse");
      void dom.enemyBlunder.offsetWidth;
      dom.enemyBlunder.classList.add("blunder-pressure-pulse");
      setTimeout(() => {
        if (dom.enemyBlunder) {
          dom.enemyBlunder.classList.remove("blunder-pressure-pulse");
        }
      }, 600);
    }

    function triggerSetBannerToast(payload) {
      const setName =
        payload && payload.setName
          ? payload.setName
          : typeof payload === "string"
            ? payload
            : "";
      const pieces = payload && payload.pieces ? payload.pieces : "";
      const banner = document.getElementById("toastSetBanner");
      const desc = document.getElementById("toastSetDesc");
      if (!banner) return;
      if (desc) {
        desc.textContent = `${setName || "Synergy"}${pieces ? ` (${pieces}pc)` : ""} Activated!`;
      }
      banner.classList.remove("hidden");
      void banner.offsetWidth;
      banner.classList.remove("banner-active");
      banner.classList.add("banner-active");
      setTimeout(() => {
        if (banner) {
          banner.classList.add("hidden");
          banner.classList.remove("banner-active");
        }
      }, 1200);
    }

    function handleAutoSolveEvent(data) {
      if (dom.answerInput) {
        dom.answerInput.value = String(data.correctAnswer);
        dom.answerInput.classList.add("input-correct");
        setTimeout(() => {
          if (dom.answerInput) {
            dom.answerInput.classList.remove("input-correct");
            dom.answerInput.value = "";
          }
        }, 900);
      }
      if (sfx) {
        sfx.playCorrect(
          combatEngine && combatEngine.player ? combatEngine.player.combo : 1,
        );
      }
    }

    function isInvalidSubmission(val) {
      const realm =
        combatEngine && combatEngine.realm ? combatEngine.realm : "OVERWORLD";
      if (realm === "NETHERCORE") return false;
      const problem = combatEngine && combatEngine.currentProblem;
      const allowed = new Set([
        "0",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "-",
        ".",
        "/",
      ]);
      if (problem && Array.isArray(problem.acceptedAnswers)) {
        problem.acceptedAnswers.forEach((ans) => {
          const str = String(ans).toLowerCase();
          for (let i = 0; i < str.length; i++) {
            allowed.add(str[i]);
          }
        });
      }
      const clean = val.replace(/\s+/g, "").toLowerCase();
      if (clean.length === 0) return true;
      for (let i = 0; i < clean.length; i++) {
        if (!allowed.has(clean[i])) {
          return true;
        }
      }
      return false;
    }

    function submitCurrentInput() {
      if (
        dom.answerInput.disabled ||
        combatEngine.isProcessingDoT ||
        combatEngine.isTurnResolving
      ) {
        return;
      }
      const val = dom.answerInput.value.trim();
      if (val === "") return;

      if (isInvalidSubmission(val)) {
        dom.answerInput.value = "";
        dom.answerInput.classList.add("input-shake");
        if (sfx) sfx.playFizzle();
        flashCastButton("FIZZLE", "cast-fizzle", 700);
        setTimeout(() => {
          if (dom.answerInput) {
            dom.answerInput.classList.remove("input-shake");
          }
        }, 400);
        return;
      }

      let chant = `${val}!`;
      const currProb = combatEngine.currentProblem;
      if (currProb && currProb.prompt) {
        const p = currProb.prompt.trim();
        if (
          p.includes("Solve for") ||
          p.includes("Convert") ||
          p.includes("Complement") ||
          p.includes("Signed")
        ) {
          chant = `${p} : ${val}!`;
        } else if (p.startsWith("(") && p.endsWith(")")) {
          chant = `${p} = ${val}!`;
        } else {
          chant = `(${p}) = ${val}!`;
        }
      }
      shoutPlayerBubble(chant, 1800);

      const evalResult = combatEngine.submitAnswer(val);
      if (evalResult) {
        if (evalResult.correct) {
          if (!evalResult.isAutoSolve) {
            const solveTier =
              evalResult.solveTier ||
              (evalResult.remainingRatio >= 0.85
                ? "ultrafast"
                : evalResult.isFastSolve || evalResult.remainingRatio >= 0.7
                  ? "fast"
                  : "standard");
            if (solveTier === "ultrafast") {
              onCastPresentation("ultrafast");
            } else if (solveTier === "fast" || evalResult.isFastSolve) {
              onCastPresentation("fast");
            } else if (evalResult.isCrit) {
              onCastPresentation("crit");
            }
            if (
              evalResult.isFastSolve ||
              (currProb && (currProb.isSpike || currProb.isSuperSpike))
            ) {
              triggerBlunderPressurePulse();
            }
            dom.answerInput.classList.add(
              evalResult.isFastSolve ? "input-crit" : "input-correct",
            );
            triggerScreenAura(
              evalResult.isFastSolve ? "glow-gold" : "glow-green",
            );
            if (evalResult.isDud) {
              flashCastButton("DUD", "cast-dud", 700);
            } else if (evalResult.isFastSolve) {
              flashCastButton("CRIT!", "cast-crit", 700);
            } else {
              flashCastButton("HIT!", "cast-hit", 700);
            }
            setTimeout(() => {
              dom.answerInput.classList.remove("input-correct", "input-crit");
            }, 500);
          }
        } else {
          dom.answerInput.classList.add("input-miss");
          triggerScreenAura("glow-light-red");
          setTimeout(() => {
            dom.answerInput.classList.remove("input-miss");
          }, 500);
        }
      }
      dom.answerInput.value = "";
    }

    function spawnSparkParticles(parentEl, count, major, isCrit) {
      if (
        !parentEl ||
        document.body.classList.contains("vfx-off") ||
        document.body.classList.contains("pacing-snappy") ||
        document.body.classList.contains("anim-off") ||
        document.body.classList.contains("particles-off") ||
        document.body.classList.contains("perf-low")
      ) {
        return;
      }
      const pacing = combatEngine.animationPacing || "standard";
      if (pacing === "off" || pacing === "snappy") return;
      const colors = {
        PHYS: ["#06b6d4", "#a855f7", "#ffffff", "#38bdf8"],
        MED: ["#10b981", "#f43f5e", "#6ee7b7", "#ffffff"],
        CS: ["#38bdf8", "#818cf8", "#67e8f9", "#ffffff"],
        ENG: ["#f97316", "#eab308", "#facc15", "#ffffff"],
        ACCT: ["#34d399", "#fbbf24", "#6ee7b7", "#ffffff"],
        CIVIL: ["#f97316", "#facc15", "#ea580c", "#ffffff"],
        ARCH: ["#06b6d4", "#38bdf8", "#f59e0b", "#ffffff"],
        PHIL: ["#c084fc", "#a855f7", "#e2e8f0", "#ffffff"],
        CRIM: ["#2563eb", "#3b82f6", "#60a5fa", "#ffffff"],
        KINES: ["#dc2626", "#ef4444", "#f87171", "#ffffff"],
        CHEF: ["#ea580c", "#f97316", "#fbbf24", "#ffffff"],
        ARCHAE: ["#d97706", "#b45309", "#f59e0b", "#ffffff"],
        FINE_ARTS: ["#c026d3", "#d946ef", "#f0abfc", "#ffffff"],
        DENT: ["#0d9488", "#14b8a6", "#2dd4bf", "#ffffff"],
        AGRI: ["#16a34a", "#22c55e", "#86efac", "#ffffff"],
        GEO: ["#d97706", "#78350f", "#fbbf24", "#ffffff"],
        CHEM: ["#34d399", "#065f46", "#6ee7b7", "#ffffff"],
        CRAM: ["#facc15", "#f59e0b", "#fbbf24", "#ffffff"],
        CRAMMER: ["#facc15", "#f59e0b", "#fbbf24", "#ffffff"],
        LAW: ["#f59e0b", "#d97706", "#fbbf24", "#ffffff"],
        PHARM: ["#10b981", "#059669", "#34d399", "#ffffff"],
        GENETICS: ["#06b6d4", "#0891b2", "#22d3ee", "#ffffff"],
        DARK: ["#ef4444", "#7f1d1d", "#dc2626", "#ffffff"],
        BIOCHEM: ["#10b981", "#059669", "#f43f5e", "#ffffff"],
        DATA_SCI: ["#0284c7", "#38bdf8", "#818cf8", "#ffffff"],
        ROBOTICS: ["#2563eb", "#3b82f6", "#60a5fa", "#ffffff"],
        ASTRO: ["#6366f1", "#818cf8", "#a5b4fc", "#ffffff"],
        NEURO: ["#8b5cf6", "#a855f7", "#c084fc", "#ffffff"],
        MATERIALS: ["#64748b", "#94a3b8", "#cbd5e1", "#ffffff"],
        CYBER: ["#22c55e", "#4ade80", "#86efac", "#ffffff"],
        FORENSICS: ["#a855f7", "#c084fc", "#e9d5ff", "#ffffff"],
        QUANT: ["#eab308", "#facc15", "#fef08a", "#ffffff"],
      };
      const palette = colors[major] || colors.CRAM || colors.CRAMMER;
      const rect = parentEl.getBoundingClientRect();
      const stageRect = (
        dom.hallwayDuelStage || document.body
      ).getBoundingClientRect();
      const cx = rect.left + rect.width / 2 - stageRect.left;
      const cy = rect.top + rect.height / 2 - stageRect.top;
      const host = dom.hallwayDuelStage || document.body;

      const actualCount =
        pacing === "reduced" ? Math.max(3, Math.floor(count / 2)) : count;
      for (let i = 0; i < actualCount; i++) {
        const spark = document.createElement("div");
        spark.className = "dynamic-spark-particle";
        const size = isCrit
          ? Math.floor(Math.random() * 8 + 6)
          : Math.floor(Math.random() * 6 + 4);
        spark.style.width = `${size}px`;
        spark.style.height = `${size}px`;
        spark.style.left = `${cx}px`;
        spark.style.top = `${cy}px`;
        const color = isCrit
          ? "#facc15"
          : palette[Math.floor(Math.random() * palette.length)];
        spark.style.background = color;
        spark.style.boxShadow = `0 0 ${size * 2}px ${color}`;

        const angle = Math.random() * 2 * Math.PI;
        const distance = isCrit
          ? Math.random() * 70 + 40
          : Math.random() * 45 + 20;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        spark.style.setProperty("--tx", `${tx}px`);
        spark.style.setProperty("--ty", `${ty}px`);

        host.appendChild(spark);
        setTimeout(() => spark.remove(), 460);
      }
    }

    function handleStanceChange(data) {
      if (!data) return;
      const isMelee = data.attackStyle === "MELEE";
      const currentAttackStyle = data.attackStyle;
      if (
        lastPlayerAttackStyle &&
        lastPlayerAttackStyle !== currentAttackStyle
      ) {
        if (dom.playerAvatarSlot) {
          dom.playerAvatarSlot.classList.add("weapon-swapping");
          if (sfx && typeof sfx.playTrickClick === "function") {
            sfx.playTrickClick();
          }
          setTimeout(() => {
            if (dom.playerAvatarSlot) {
              dom.playerAvatarSlot.classList.remove("weapon-swapping");
            }
          }, 550);
        }
      }
      lastPlayerAttackStyle = currentAttackStyle;

      if (
        data.currentWeapon &&
        dom.playerAvatarSlot &&
        typeof GeometryFactory !== "undefined"
      ) {
        GeometryFactory.updateCharacterWeapon(
          dom.playerAvatarSlot,
          data.currentWeapon,
        );
      }

      if (dom.playerAvatarSlot) {
        dom.playerAvatarSlot.classList.remove("major-melee", "major-ranged");
        dom.playerAvatarSlot.classList.add(
          isMelee ? "major-melee" : "major-ranged",
        );
      }
    }

    function handlePlayerAttackCast(spellData) {
      const candColor =
        (spellData && spellData.afflictionColor) ||
        (combatEngine &&
          combatEngine.player &&
          combatEngine.player.afflictionColor) ||
        "#38bdf8";
      document.documentElement.style.setProperty("--proj-tint", candColor);
      document.documentElement.style.setProperty("--impact-tint", candColor);
      const isMelee = Boolean(spellData.isMelee);
      if (sfx) {
        sfx.playSpellCast(spellData.major, spellData.isCrit, isMelee);
      }
      const pacing = combatEngine.animationPacing || "standard";

      const currentAttackStyle = isMelee ? "MELEE" : "RANGED";
      if (
        lastPlayerAttackStyle &&
        lastPlayerAttackStyle !== currentAttackStyle
      ) {
        if (dom.playerAvatarSlot) {
          dom.playerAvatarSlot.classList.add("weapon-swapping");
          if (sfx && typeof sfx.playTrickClick === "function") {
            sfx.playTrickClick();
          }
          setTimeout(() => {
            if (dom.playerAvatarSlot) {
              dom.playerAvatarSlot.classList.remove("weapon-swapping");
            }
          }, 550);
        }
      }
      lastPlayerAttackStyle = currentAttackStyle;

      if (
        spellData.currentWeapon &&
        dom.playerAvatarSlot &&
        typeof GeometryFactory !== "undefined"
      ) {
        GeometryFactory.updateCharacterWeapon(
          dom.playerAvatarSlot,
          spellData.currentWeapon,
        );
      }

      if (dom.playerAvatarSlot) {
        dom.playerAvatarSlot.classList.remove("major-melee", "major-ranged");
        dom.playerAvatarSlot.classList.add(
          isMelee ? "major-melee" : "major-ranged",
        );
      }

      if (dom.playerAvatarSlot) {
        if (isMelee) {
          if (dom.enemyAvatarSlot) {
            const pRect = dom.playerAvatarSlot.getBoundingClientRect();
            const eRect = dom.enemyAvatarSlot.getBoundingClientRect();
            const reachDist = Math.max(
              30,
              Math.round(eRect.left - pRect.left - eRect.width * 0.5 + 25),
            );
            dom.playerAvatarSlot.style.setProperty(
              "--rush-dist",
              `${reachDist}px`,
            );
          }

          const hits = Math.max(1, spellData.hits || 1);
          if (hits > 1 && pacing !== "off") {
            const hitIntervalMs =
              typeof spellData.hitIntervalMs === "number"
                ? spellData.hitIntervalMs
                : 120;
            let finisherDelayMs =
              typeof spellData.finisherDelayMs === "number"
                ? spellData.finisherDelayMs
                : 240;
            let impactDelay = spellData.isFastSolve
              ? 680
              : spellData.isLateSolve
                ? 850
                : 740;
            if (pacing === "reduced") impactDelay = 220;
            const finisherLandTime =
              impactDelay + (hits - 2) * hitIntervalMs + finisherDelayMs;
            const holdStartDelay = Math.min(
              impactDelay,
              pacing === "reduced" ? 180 : 320,
            );

            dom.playerAvatarSlot.classList.add("player-melee-rush");
            if (spellData.isCrit)
              dom.playerAvatarSlot.classList.add("crit-rush");

            setTimeout(() => {
              if (dom.playerAvatarSlot) {
                dom.playerAvatarSlot.classList.remove(
                  "player-melee-rush",
                  "crit-rush",
                );
                dom.playerAvatarSlot.classList.add("melee-lunge-hold");
              }
            }, holdStartDelay);

            setTimeout(() => {
              if (dom.playerAvatarSlot) {
                dom.playerAvatarSlot.classList.remove("melee-lunge-hold");
                dom.playerAvatarSlot.classList.add("melee-two-step-retreat");
                setTimeout(() => {
                  if (dom.playerAvatarSlot) {
                    dom.playerAvatarSlot.classList.remove(
                      "melee-two-step-retreat",
                    );
                    dom.playerAvatarSlot.style.removeProperty("--rush-dist");
                  }
                }, 450);
              }
            }, finisherLandTime);
          } else {
            let cleanupTimer = null;
            const cleanupMeleeLunge = () => {
              if (cleanupTimer) {
                clearTimeout(cleanupTimer);
                cleanupTimer = null;
              }
              if (dom.playerAvatarSlot) {
                dom.playerAvatarSlot.removeEventListener(
                  "animationend",
                  cleanupMeleeLunge,
                );
                dom.playerAvatarSlot.classList.remove(
                  "player-melee-stumble",
                  "player-melee-rush",
                  "crit-rush",
                );
                dom.playerAvatarSlot.style.removeProperty("--rush-dist");
              }
            };

            dom.playerAvatarSlot.addEventListener(
              "animationend",
              cleanupMeleeLunge,
              { once: true },
            );

            let meleeCleanTime =
              pacing === "reduced" ? 450 : spellData.isLateSolve ? 1850 : 1800;
            if (spellData.isLateSolve) {
              dom.playerAvatarSlot.classList.add("player-melee-stumble");
              cleanupTimer = setTimeout(cleanupMeleeLunge, meleeCleanTime);
            } else if (spellData.isCrit) {
              dom.playerAvatarSlot.classList.add(
                "player-melee-rush",
                "crit-rush",
              );
              cleanupTimer = setTimeout(cleanupMeleeLunge, meleeCleanTime);
            } else {
              dom.playerAvatarSlot.classList.add("player-melee-rush");
              cleanupTimer = setTimeout(cleanupMeleeLunge, meleeCleanTime);
            }
          }
        } else {
          dom.playerAvatarSlot.classList.add("player-wand-swing");
          const wandCleanTime = pacing === "reduced" ? 200 : 1650;
          setTimeout(() => {
            if (dom.playerAvatarSlot) {
              dom.playerAvatarSlot.classList.remove("player-wand-swing");
            }
          }, wandCleanTime);
        }
      }

      const majorKey = String(
        spellData.major ||
        (combatEngine && combatEngine.player && combatEngine.player.major) ||
        config.major ||
        "CRAMMER",
      ).toUpperCase();

      const MAJOR_COMBAT_QUIPS = {
        PHYS: [
          "Quantum collapse observed!",
          "Relativistic burst confirmed!",
          "Curving local geodesics!",
        ],
        CS: [
          "Zero compilation warnings!",
          "Buffer allocated & executed!",
          "Runtime optimized!",
        ],
        MATH: ["Q.E.D.!", "Proof established!", "Deduction absolute!"],
        CRAMMER: [
          "All-nighter paid off!",
          "Straight from the syllabus!",
          "Exam passed!",
        ],
        CHEM: [
          "Exothermic titration!",
          "Stoichiometric balance!",
          "Catalytic discharge!",
        ],
        BIOCHEM: [
          "Enzymatic synthesis!",
          "ATP surge activated!",
          "Molecular cascade!",
        ],
        MED: [
          "Clinical incision complete!",
          "Vital indicators secured!",
          "Surgical extraction!",
        ],
        CIVIL: [
          "Structural load verified!",
          "Tensile strength holding!",
          "Zero deflection!",
        ],
        ARCH: [
          "Golden ratio locked!",
          "Structural blueprint verified!",
          "Form follows function!",
        ],
        MATERIALS: [
          "Lattice defect cleared!",
          "Fullerene impact delivered!",
          "Work hardening active!",
        ],
        NEURO: [
          "Synaptic spike firing!",
          "Neural reflex dialed!",
          "Action potential peaked!",
        ],
        ROBOTICS: [
          "Zero backlash detected!",
          "Servo routine complete!",
          "Automated precision!",
        ],
        STAT: [
          "Statistically significant!",
          "Null hypothesis rejected!",
          "Variance minimized!",
        ],
        LAW: [
          "Precedent established!",
          "Summary judgment granted!",
          "Irrefutable argument!",
        ],
        FIN: [
          "Arbitrage executed!",
          "Compounding returns!",
          "Margin secured!",
        ],
      };

      const quipList =
        MAJOR_COMBAT_QUIPS[majorKey] || MAJOR_COMBAT_QUIPS.CRAMMER;
      const selectedQuip =
        quipList[Math.floor(Math.random() * quipList.length)];

      let bubbleTierClass = "bubble-tier-standard";
      let bubbleText = `${spellData.equation || spellData.incantation || ""} !`;

      if (spellData.solveTier === "ultrafast") {
        bubbleTierClass = "bubble-tier-ultrafast";
        bubbleText = `${selectedQuip} (${spellData.equation || spellData.rawInput}!)`;
      } else if (spellData.solveTier === "fast" || spellData.isCrit) {
        bubbleTierClass = "bubble-tier-fast";
        bubbleText = `${selectedQuip}`;
      } else if (spellData.solveTier === "dud" || spellData.isLateSolve) {
        bubbleTierClass = "bubble-tier-dud";
        bubbleText = `${spellData.equation || "Fumble"}...`;
      } else if (spellData.equation) {
        bubbleTierClass = "bubble-tier-standard";
        bubbleText = `${spellData.equation} !`;
      } else if (spellData.incantation) {
        bubbleTierClass = "bubble-tier-standard";
        bubbleText = `${spellData.incantation}`;
      }

      shoutPlayerBubble(bubbleText, 1200, bubbleTierClass);

      if (spellData.solveTier === "ultrafast") {
        onCastPresentation("ultrafast");
      } else if (spellData.solveTier === "fast") {
        onCastPresentation("fast");
      } else if (spellData.isCrit) {
        onCastPresentation("crit");
      }

      const triggerImpactEffects = (isMeleeImpact = false) => {
        const data = spellData;
        const target = combatEngine && combatEngine.enemy;
        const isKill = Boolean(
          data && (data.isKill || data.isLethal || (target && target.hp <= 0)),
        );
        const isSuppressed =
          Boolean(spellData.isDud) ||
          Boolean(spellData.isFizzle) ||
          spellData.outcomeType === "dud" ||
          spellData.outcomeType === "fizzle" ||
          spellData.outcomeType === "self_damage";

        if (!isSuppressed && !isMeleeImpact && !isMelee) {
          const enemySlot =
            dom.enemyAvatarSlot ||
            (dom.enemyFighterPod
              ? dom.enemyFighterPod.querySelector(".fighter-avatar-wrapper")
              : null);
          const isBoss =
            combatEngine && combatEngine.enemy && combatEngine.enemy.isBoss;
          const vBias = isBoss ? 0.38 : 0.48;
          const isDudOrGlance =
            Boolean(spellData.isDud) ||
            Boolean(spellData.isGlance) ||
            spellData.outcomeType === "dud";
          const shockScale = isDudOrGlance ? 4 : (spellData.isCrit ? 12 : 8);
          triggerCombatShockwave(enemySlot, shockScale, vBias);
        }

        const isUltraFastOrSpike = Boolean(
          spellData.solveTier === "ultrafast" ||
            spellData.isSpike ||
            (typeof spellData.timerPct === "number" && spellData.timerPct >= 85),
        );

        if (isKill) {
          const stageFlash =
            dom.stageImpactFlash || document.getElementById("stageImpactFlash");
          if (
            stageFlash &&
            pacing !== "off" &&
            !document.body.classList.contains("vfx-off")
          ) {
            stageFlash.classList.remove("active", "melee-flash", "flash-active");
            void stageFlash.offsetWidth;
            stageFlash.classList.add("ultimate-impact-frame");
            setTimeout(() => {
              if (stageFlash) {
                stageFlash.classList.remove("ultimate-impact-frame");
              }
            }, 150);
          }
          applyHitStop(150);
          triggerCameraPunch(320);
        } else if (isUltraFastOrSpike) {
          let spikeFlash =
            dom.spikeImpactFlash || document.getElementById("spikeImpactFlash");
          if (
            !spikeFlash &&
            (dom.hallwayStageCamera ||
              document.getElementById("hallwayStageCamera"))
          ) {
            spikeFlash = document.createElement("div");
            spikeFlash.className = "spike-impact-frame-flash";
            spikeFlash.id = "spikeImpactFlash";
            (
              dom.hallwayStageCamera ||
              document.getElementById("hallwayStageCamera")
            ).appendChild(spikeFlash);
            dom.spikeImpactFlash = spikeFlash;
          }
          if (
            spikeFlash &&
            pacing !== "off" &&
            !document.body.classList.contains("vfx-off")
          ) {
            spikeFlash.classList.remove("active");
            void spikeFlash.offsetWidth;
            spikeFlash.classList.add("active");
            setTimeout(() => {
              if (spikeFlash) {
                spikeFlash.classList.remove("active");
              }
            }, 100);
          }
          applyHitStop(60);
          triggerCameraPunch(320);
        } else if (spellData.isCrit) {
          const stageFlash =
            dom.stageImpactFlash || document.getElementById("stageImpactFlash");
          if (
            stageFlash &&
            pacing !== "off" &&
            !document.body.classList.contains("vfx-off")
          ) {
            if (isMeleeImpact) {
              stageFlash.classList.add("melee-flash");
            } else {
              stageFlash.classList.remove("melee-flash");
            }
            stageFlash.classList.remove("active");
            void stageFlash.offsetWidth;
            stageFlash.classList.add("active");
            setTimeout(() => {
              if (stageFlash) {
                stageFlash.classList.remove("active", "melee-flash");
              }
            }, 400);
          }
          applyHitStop(60);
          triggerCameraPunch(280);
        }

        if (
          (spellData.isCrit || isUltraFastOrSpike || isKill) &&
          dom.container &&
          pacing !== "off" &&
          pacing !== "snappy" &&
          !document.body.classList.contains("vfx-off") &&
          !document.body.classList.contains("shake-off")
        ) {
          dom.container.classList.add("violent-screen-rumble");
          setTimeout(() => {
            if (dom.container) {
              dom.container.classList.remove("violent-screen-rumble");
            }
          }, 400);
        }
        spawnSparkParticles(
          dom.enemyAvatarSlot || dom.enemyFighterPod,
          spellData.isCrit ? 14 : spellData.isLateSolve ? 4 : 7,
          spellData.major,
          spellData.isCrit,
        );
      };

      if (isMelee) {
        let meleeDelay =
          pacing === "off"
            ? 0
            : pacing === "reduced"
              ? spellData.isCrit
                ? 180
                : spellData.isLateSolve
                  ? 260
                  : 220
                : spellData.isCrit
                ? 680
                : spellData.isLateSolve
                  ? 850
                  : 740;
        const applyMeleeHit = () => {
          triggerImpactEffects(true);
          const enemySlot =
            dom.enemyAvatarSlot ||
            (dom.enemyFighterPod
              ? dom.enemyFighterPod.querySelector(".fighter-avatar-wrapper")
              : null);
          if (enemySlot) {
            const strikeClass = `strike-${(spellData.major || "civil").toLowerCase()}`;
            const strikeEl = document.createElement("div");
            strikeEl.className = `melee-strike-fx ${strikeClass}${spellData.isCrit ? " strike-crit" : ""}`;
            if (
              !document.body.classList.contains("vfx-off") &&
              !document.body.classList.contains("pacing-snappy") &&
              !document.body.classList.contains("anim-off") &&
              typeof GeometryFactory !== "undefined" &&
              typeof GeometryFactory.getAttackImpactSvg === "function"
            ) {
              strikeEl.innerHTML = GeometryFactory.getAttackImpactSvg(
                spellData.major,
                spellData.isCrit,
                true,
              );
            }
            enemySlot.appendChild(strikeEl);
            setTimeout(() => strikeEl.remove(), 400);

            const flinchClass = spellData.isLateSolve
              ? "character-flinch-enemy-light"
              : "character-flinch-enemy";
            enemySlot.classList.remove(
              "character-flinch-enemy",
              "character-flinch-enemy-light",
            );
            void enemySlot.offsetWidth;
            enemySlot.classList.add(flinchClass);
            setTimeout(
              () => {
                if (enemySlot) enemySlot.classList.remove(flinchClass);
              },
              spellData.isLateSolve ? 260 : 350,
            );
          }
        };
        if (meleeDelay === 0) {
          applyMeleeHit();
        } else {
          setTimeout(applyMeleeHit, meleeDelay);
        }
      } else if (pacing !== "off" && dom.spellLane) {
        const launchDelay = pacing === "reduced" ? 0 : 460;
        const isUltraFast = Boolean(
          spellData.isUltraFast || spellData.solveTier === "ultrafast",
        );
        let flightDuration =
          pacing === "reduced"
            ? spellData.isLateSolve
              ? 250
              : isUltraFast
                ? 160
                : 200
            : spellData.isLateSolve
              ? 490
              : isUltraFast
                ? 240
                : spellData.isCrit
                  ? 300
                  : 360;
        let chargeTip = null;
        if (
          launchDelay > 0 &&
          dom.playerAvatarSlot &&
          !spellData.isLateSolve &&
          !document.body.classList.contains("vfx-off")
        ) {
          chargeTip = document.createElement("div");
          const majorKey = (
            spellData.major === "CRAMMER" ? "cram" : spellData.major || "cram"
          ).toLowerCase();
          chargeTip.className = `projectile-charge-tip charge-${majorKey}${spellData.isCrit ? " charge-crit" : ""}`;
          chargeTip.style.right = "-4px";
          chargeTip.style.top = "calc(50% - 12px)";
          dom.playerAvatarSlot.appendChild(chargeTip);
        }
        const fireProjectile = () => {
          if (chargeTip) {
            chargeTip.remove();
            chargeTip = null;
          }
          const proj = document.createElement("div");
          if (spellData.isLateSolve) {
            proj.className = "spell-projectile spell-player-blunder";
          } else {
            const courseClass = `spell-${(spellData.major === "CRAMMER" ? "cram" : spellData.major || "cram").toLowerCase()}`;
            proj.className = `spell-projectile ${courseClass}${spellData.isCrit ? " crit" : ""}${isUltraFast ? " ultrafast" : ""}`;
          }

          const stageRect = (dom.hallwayDuelStage || dom.spellLane).getBoundingClientRect();
          const pSlot = dom.playerAvatarSlot || dom.playerFighterPod;
          const eSlot = dom.enemyAvatarSlot || dom.enemyFighterPod;
          const pRect = pSlot ? pSlot.getBoundingClientRect() : null;
          const eRect = eSlot ? eSlot.getBoundingClientRect() : null;
          const isBoss = Boolean(combatEngine && combatEngine.enemy && combatEngine.enemy.isBoss);

          const originX = pRect ? Math.round(pRect.left + pRect.width * 0.7 - stageRect.left) : Math.round(stageRect.width * 0.2);
          const originY = pRect ? Math.round(pRect.top + pRect.height * 0.45 - stageRect.top) : Math.round(stageRect.height * 0.45);
          const targetX = eRect ? Math.round(eRect.left + eRect.width * 0.3 - stageRect.left) : Math.round(stageRect.width * 0.82);
          const targetY = eRect ? Math.round(eRect.top + eRect.height * (isBoss ? 0.40 : 0.46) - stageRect.top) : originY;

          proj.style.left = `${originX}px`;
          proj.style.top = `${originY}px`;
          proj.style.setProperty("--fly-delta-x", `${targetX - originX}px`);
          proj.style.setProperty("--fly-delta-y", `${targetY - originY}px`);
          dom.spellLane.appendChild(proj);

          let trailInterval = null;
          if (
            !spellData.isLateSolve &&
            !document.body.classList.contains("vfx-off") &&
            !document.body.classList.contains("perf-low")
          ) {
            const isVfxReduced =
              document.body.classList.contains("vfx-reduced");
            const trailDelayMs = isVfxReduced ? 90 : 50;
            trailInterval = setInterval(() => {
              if (!proj.parentNode || !dom.spellLane) {
                clearInterval(trailInterval);
                return;
              }
              const pRect = proj.getBoundingClientRect();
              const lRect = dom.spellLane.getBoundingClientRect();
              const trail = document.createElement("div");
              trail.className = "projectile-trail-particle";
              const courseKey = (
                spellData.major === "CRAMMER"
                  ? "cram"
                  : spellData.major || "cram"
              ).toLowerCase();
              trail.style.background =
                courseKey === "cs"
                  ? "#22d3ee"
                  : courseKey === "eng"
                    ? "#f97316"
                    : courseKey === "acct"
                      ? "#facc15"
                      : "#a855f7";
              trail.style.boxShadow = `0 0 6px ${trail.style.background}`;
              trail.style.left = `${Math.round(pRect.left - lRect.left + pRect.width * 0.2)}px`;
              trail.style.top = `${Math.round(pRect.top - lRect.top + pRect.height * 0.3)}px`;
              dom.spellLane.appendChild(trail);
              setTimeout(() => trail.remove(), 350);
            }, trailDelayMs);
          }

          setTimeout(() => {
            if (trailInterval) {
              clearInterval(trailInterval);
              trailInterval = null;
            }
            proj.remove();
            if (spellData.isLateSolve) {
              const dudBurst = document.createElement("div");
              dudBurst.className = "dud-impact-burst";
              dudBurst.style.left = "82%";
              const burstContainer =
                dom.spellLane || dom.enemyAvatarSlot || dom.enemyFighterPod;
              if (burstContainer) {
                burstContainer.appendChild(dudBurst);
                setTimeout(() => dudBurst.remove(), 340);
              }
            } else if (
              !document.body.classList.contains("vfx-off") &&
              !document.body.classList.contains("pacing-snappy") &&
              !document.body.classList.contains("anim-off") &&
              typeof GeometryFactory !== "undefined" &&
              typeof GeometryFactory.getAttackImpactSvg === "function"
            ) {
              const enemySlot =
                dom.enemyAvatarSlot ||
                (dom.enemyFighterPod
                  ? dom.enemyFighterPod.querySelector(".fighter-avatar-wrapper")
                  : null) ||
                dom.spellLane;
              if (enemySlot) {
                const strikeClass = `strike-${(spellData.major || "math").toLowerCase()}`;
                const strikeEl = document.createElement("div");
                strikeEl.className = `melee-strike-fx ${strikeClass}${spellData.isCrit ? " strike-crit" : ""}`;
                strikeEl.innerHTML = GeometryFactory.getAttackImpactSvg(
                  spellData.major,
                  spellData.isCrit,
                  false,
                );
                enemySlot.appendChild(strikeEl);
                setTimeout(() => strikeEl.remove(), 400);
              }
            }
            triggerImpactEffects(false);
            if (dom.enemyAvatarSlot) {
              const flinchClass = spellData.isLateSolve
                ? "character-flinch-enemy-light"
                : "character-flinch-enemy";
              dom.enemyAvatarSlot.classList.add(flinchClass);
              setTimeout(
                () => {
                  if (dom.enemyAvatarSlot) {
                    dom.enemyAvatarSlot.classList.remove(flinchClass);
                  }
                },
                spellData.isLateSolve ? 260 : 350,
              );
            }
          }, flightDuration);
        };
        if (launchDelay === 0) {
          fireProjectile();
        } else {
          setTimeout(fireProjectile, launchDelay);
        }
      } else {
        triggerImpactEffects(false);
        if (
          !spellData.isLateSolve &&
          !document.body.classList.contains("vfx-off") &&
          !document.body.classList.contains("pacing-snappy") &&
          !document.body.classList.contains("anim-off") &&
          typeof GeometryFactory !== "undefined" &&
          typeof GeometryFactory.getAttackImpactSvg === "function"
        ) {
          const enemySlot =
            dom.enemyAvatarSlot ||
            (dom.enemyFighterPod
              ? dom.enemyFighterPod.querySelector(".fighter-avatar-wrapper")
              : null);
          if (enemySlot) {
            const strikeClass = `strike-${(spellData.major || "math").toLowerCase()}`;
            const strikeEl = document.createElement("div");
            strikeEl.className = `melee-strike-fx ${strikeClass}${spellData.isCrit ? " strike-crit" : ""}`;
            strikeEl.innerHTML = GeometryFactory.getAttackImpactSvg(
              spellData.major,
              spellData.isCrit,
              false,
            );
            enemySlot.appendChild(strikeEl);
            setTimeout(() => strikeEl.remove(), 400);
          }
        }
        if (dom.enemyAvatarSlot) {
          const flinchClass = spellData.isLateSolve
            ? "character-flinch-enemy-light"
            : "character-flinch-enemy";
          dom.enemyAvatarSlot.classList.add(flinchClass);
          setTimeout(
            () => {
              if (dom.enemyAvatarSlot) {
                dom.enemyAvatarSlot.classList.remove(flinchClass);
              }
            },
            spellData.isLateSolve ? 260 : 350,
          );
        }
      }
    }

    function handlePlayerBlunder(data) {
      const isCatastrophic =
        data &&
        (data.isDangerZone || data.reason === "TIMEOUT" || data.isSpike);

      if (isCatastrophic) {
        if (sfx && typeof sfx.playBackfire === "function") {
          sfx.playBackfire();
        }
        flashCastButton("BACKFIRE!", "cast-backfire", 700);
      } else {
        if (sfx && typeof sfx.playFizzle === "function") {
          sfx.playFizzle();
        }
        flashCastButton("FIZZLE", "cast-fizzle", 700);
      }

      if (
        dom.answerInput &&
        data &&
        data.correctAnswer !== null &&
        data.correctAnswer !== undefined
      ) {
        const origColor = dom.answerInput.style.color;
        const origDisabled = dom.answerInput.disabled;
        const origSubmitDisabled = dom.btnSubmit
          ? dom.btnSubmit.disabled
          : false;

        dom.answerInput.value = String(data.correctAnswer);
        dom.answerInput.style.color = "var(--danger, #ef4444)";
        dom.answerInput.disabled = true;
        if (dom.btnSubmit) dom.btnSubmit.disabled = true;

        setTimeout(() => {
          if (dom.answerInput) {
            dom.answerInput.style.color = origColor;
            dom.answerInput.disabled = origDisabled;
            if (dom.answerInput.value === String(data.correctAnswer)) {
              dom.answerInput.value = "";
            }
          }
          if (dom.btnSubmit) {
            dom.btnSubmit.disabled = origSubmitDisabled;
          }
        }, 750);
      }

      const isTimeout = data && data.reason === "TIMEOUT";
      const isBackfire =
        isTimeout ||
        Boolean(
          data && (data.isSpike || (data.selfDamage && data.selfDamage > 0)),
        );
      const promptStr = (data && data.prompt) || "Equation";
      const ansStr =
        data && data.correctAnswer !== null && data.correctAnswer !== undefined
          ? data.correctAnswer
          : "?";
      if (isBackfire) {
        shoutPlayerBubble(
          `${promptStr} = ${ansStr} ?!`,
          1800,
          "bubble-tier-backfire",
        );
      } else {
        shoutPlayerBubble(
          `${promptStr} = ${ansStr} ?`,
          1800,
          "bubble-tier-fizzle",
        );
      }

      const isMelee = combatEngine.player && combatEngine.player.isMelee;
      const isSpikeBackfire =
        data && (data.isSpike || (data.selfDamage && data.selfDamage > 0));
      const pacing = combatEngine.animationPacing || "normal";

      if (dom.playerAvatarSlot) {
        if (isSpikeBackfire) {
          dom.playerAvatarSlot.classList.add("player-spike-backfire");
          setTimeout(() => {
            if (dom.playerAvatarSlot) {
              dom.playerAvatarSlot.classList.remove("player-spike-backfire");
            }
          }, 650);
        } else if (isMelee && !isCatastrophic) {
          dom.playerAvatarSlot.classList.add("player-melee-whiff");
          setTimeout(() => {
            if (dom.playerAvatarSlot) {
              dom.playerAvatarSlot.classList.remove("player-melee-whiff");
            }
          }, 580);
        } else {
          dom.playerAvatarSlot.classList.add("player-blunder-fumble");
          setTimeout(() => {
            if (dom.playerAvatarSlot) {
              dom.playerAvatarSlot.classList.remove("player-blunder-fumble");
            }
          }, 750);
        }
      }

      if (isCatastrophic) {
        if (dom.playerAvatarSlot) {
          dom.playerAvatarSlot.classList.add("character-flinch-player");
          setTimeout(() => {
            if (dom.playerAvatarSlot) {
              dom.playerAvatarSlot.classList.remove("character-flinch-player");
            }
          }, 350);
        }
        if (
          dom.container &&
          pacing === "normal" &&
          !document.body.classList.contains("vfx-off") &&
          !document.body.classList.contains("shake-off")
        ) {
          dom.container.classList.add("shake-effect");
          setTimeout(() => {
            if (dom.container) {
              dom.container.classList.remove("shake-effect");
            }
          }, 320);
        }
        if (
          dom.playerFighterPod &&
          !document.body.classList.contains("vfx-off")
        ) {
          const poof = document.createElement("div");
          poof.className = "wand-backfire-poof";
          dom.playerFighterPod.appendChild(poof);
          setTimeout(() => poof.remove(), 600);
        }
      } else if (
        !isMelee &&
        pacing !== "off" &&
        dom.playerAvatarSlot &&
        !document.body.classList.contains("vfx-off")
      ) {
        const poof = document.createElement("div");
        poof.className = "wand-backfire-poof";
        poof.style.position = "absolute";
        poof.style.right = "-10px";
        poof.style.top = "30%";
        dom.playerAvatarSlot.appendChild(poof);
        setTimeout(() => poof.remove(), 500);
        spawnSparkParticles(dom.playerAvatarSlot, 4, "CRAMMER", false);
      }
    }

    function handleEnemySpellCast(spellData) {
      const isJock =
        spellData.assetKey &&
        (spellData.assetKey.includes("jock") ||
          spellData.assetKey.includes("slacker"));

      const pacing = combatEngine.animationPacing || "normal";

      if (spellData.isBlunder) {
        const isBackfire = spellData.blunderType === "BACKFIRE";

        if (isBackfire) {
          if (sfx && typeof sfx.playBackfire === "function") {
            sfx.playBackfire();
          }
          if (isJock) {
            if (dom.enemyAvatarSlot) {
              dom.enemyAvatarSlot.classList.add("jock-slip-fumble");
              setTimeout(() => {
                if (dom.enemyAvatarSlot) {
                  dom.enemyAvatarSlot.classList.remove("jock-slip-fumble");
                }
              }, 750);
            }
          } else {
            if (dom.enemyAvatarSlot) {
              dom.enemyAvatarSlot.classList.add("enemy-blunder-fumble");
              setTimeout(() => {
                if (dom.enemyAvatarSlot) {
                  dom.enemyAvatarSlot.classList.remove("enemy-blunder-fumble");
                }
              }, 750);
            }
          }

          if (
            dom.enemyAvatarSlot &&
            !document.body.classList.contains("vfx-off")
          ) {
            const poof = document.createElement("div");
            poof.className = "wand-backfire-poof";
            dom.enemyAvatarSlot.appendChild(poof);
            setTimeout(() => poof.remove(), 600);
          }
        } else {
          if (sfx && typeof sfx.playFizzle === "function") {
            sfx.playFizzle();
          }
          const isMeleeEnemy =
            (spellData.attackStyle ||
              (combatEngine &&
                combatEngine.enemy &&
                combatEngine.enemy.combatClass) ||
              "RANGED") === "MELEE";

          if (isMeleeEnemy) {
            if (dom.enemyAvatarSlot) {
              dom.enemyAvatarSlot.classList.add("enemy-melee-stumble");
              setTimeout(() => {
                if (dom.enemyAvatarSlot) {
                  dom.enemyAvatarSlot.classList.remove("enemy-melee-stumble");
                }
              }, 750);
            }
          } else if (isJock) {
            if (dom.enemyAvatarSlot) {
              dom.enemyAvatarSlot.classList.add("jock-slip-fumble");
              setTimeout(() => {
                if (dom.enemyAvatarSlot) {
                  dom.enemyAvatarSlot.classList.remove("jock-slip-fumble");
                }
              }, 750);
            }
          } else {
            if (dom.enemyAvatarSlot) {
              dom.enemyAvatarSlot.classList.add("enemy-blunder-fumble");
              setTimeout(() => {
                if (dom.enemyAvatarSlot) {
                  dom.enemyAvatarSlot.classList.remove("enemy-blunder-fumble");
                }
              }, 750);
            }
          }

          if (!isMeleeEnemy && pacing !== "off" && dom.spellLane) {
            const proj = document.createElement("div");
            proj.className = "spell-projectile spell-enemy-blunder";
            dom.spellLane.appendChild(proj);
            const flightDuration = pacing === "reduced" ? 320 : 750;
            setTimeout(() => {
              proj.remove();
              const dudBurst = document.createElement("div");
              dudBurst.className = "dud-impact-burst";
              dudBurst.style.left = "auto";
              dudBurst.style.right = "82%";
              const burstContainer =
                dom.spellLane || dom.playerAvatarSlot || dom.playerFighterPod;
              if (burstContainer) {
                burstContainer.appendChild(dudBurst);
                setTimeout(() => dudBurst.remove(), 340);
              }
              if (dom.playerAvatarSlot) {
                dom.playerAvatarSlot.classList.add(
                  "character-flinch-player-light",
                );
                setTimeout(() => {
                  if (dom.playerAvatarSlot) {
                    dom.playerAvatarSlot.classList.remove(
                      "character-flinch-player-light",
                    );
                  }
                }, 260);
              }
            }, flightDuration);
          }
        }
      } else {
        const isSelfBuff =
          spellData.intentType === "SHIELD" ||
          spellData.intentType === "BUFF_ATK" ||
          spellData.intentType === "HEAL";
        const isDebuff =
          spellData.intentType === "DEBUFF_SLOW" ||
          spellData.intentType === "DEBUFF_WEAK" ||
          spellData.intentType === "DEBUFF_POISON";

        const isMeleeAttack =
          (spellData.attackStyle ||
            (combatEngine &&
              combatEngine.enemy &&
              combatEngine.enemy.combatClass) ||
            "RANGED") === "MELEE";

        if (isSelfBuff) {
          const enemyId =
            (combatEngine && combatEngine.enemy && combatEngine.enemy.id) || "";
          if (
            (enemyId === "boss_einstein" ||
              (spellData.enemyName &&
                spellData.enemyName.includes("Einstein"))) &&
            spellData.label === "Relativistic Distortion"
          ) {
            if (sfx && typeof sfx.playRelativisticDistortion === "function") {
              sfx.playRelativisticDistortion();
            }
            if (dom.enemyAvatarSlot && typeof GeometryFactory !== "undefined") {
              const vfxEl = document.createElement("div");
              vfxEl.innerHTML = GeometryFactory.renderRelativisticDistortionSvg(
                {
                  size: 100,
                },
              );
              dom.enemyAvatarSlot.appendChild(vfxEl);
              setTimeout(() => vfxEl.remove(), 800);
            }
          } else if (
            (enemyId === "boss_turing" ||
              (spellData.enemyName &&
                spellData.enemyName.includes("Turing"))) &&
            spellData.label === "Parity Check"
          ) {
            if (sfx && typeof sfx.playParityCheck === "function") {
              sfx.playParityCheck();
            }
            if (dom.enemyAvatarSlot && typeof GeometryFactory !== "undefined") {
              const vfxEl = document.createElement("div");
              vfxEl.innerHTML = GeometryFactory.renderParityCheckReticleSvg({
                size: 100,
              });
              dom.enemyAvatarSlot.appendChild(vfxEl);
              setTimeout(() => vfxEl.remove(), 700);
            }
          }
          const buffAnimClass = isMeleeAttack
            ? "powerup-charge-pose"
            : "aura-flare-upward";
          if (dom.enemyAvatarSlot) {
            dom.enemyAvatarSlot.classList.add(buffAnimClass);
          }
          const buffDuration =
            pacing === "off" ? 0 : pacing === "reduced" ? 200 : 450;
          const finishSelfBuff = () => {
            if (dom.enemyAvatarSlot) {
              dom.enemyAvatarSlot.classList.remove(buffAnimClass);
            }
            spawnSparkParticles(
              dom.enemyAvatarSlot || dom.enemyFighterPod,
              6,
              "GOLD",
              false,
            );
          };
          if (buffDuration === 0) {
            finishSelfBuff();
          } else {
            setTimeout(finishSelfBuff, buffDuration);
          }
          return;
        }

        const bossEnemyId =
          (combatEngine && combatEngine.enemy && combatEngine.enemy.id) || "";
        const isEinsteinBoss =
          bossEnemyId === "boss_einstein" ||
          (spellData.enemyName && spellData.enemyName.includes("Einstein"));
        const isTuringBoss =
          bossEnemyId === "boss_turing" ||
          (spellData.enemyName && spellData.enemyName.includes("Turing"));

        if (isEinsteinBoss) {
          if (spellData.label === "Tensor Pierce") {
            if (sfx && typeof sfx.playTensorPierce === "function") {
              sfx.playTensorPierce();
            }
            if (dom.spellLane && typeof GeometryFactory !== "undefined") {
              const vfxEl = document.createElement("div");
              vfxEl.innerHTML = GeometryFactory.renderTensorPierceSvg({
                size: 130,
              });
              dom.spellLane.appendChild(vfxEl);
              setTimeout(() => vfxEl.remove(), 650);
            }
          } else if (spellData.label === "Brownian Flurry") {
            if (sfx && typeof sfx.playBrownianFlurry === "function") {
              sfx.playBrownianFlurry();
            }
            if (dom.spellLane && typeof GeometryFactory !== "undefined") {
              const vfxEl = document.createElement("div");
              vfxEl.innerHTML = GeometryFactory.renderBrownianShearSvg({
                size: 130,
              });
              dom.spellLane.appendChild(vfxEl);
              setTimeout(() => vfxEl.remove(), 600);
            }
          } else if (
            spellData.isUltimate ||
            spellData.label === "General Metric Collapse"
          ) {
            if (
              dom.container &&
              typeof GeometryFactory !== "undefined" &&
              pacing !== "off"
            ) {
              const overlay = document.createElement("div");
              overlay.className = "boss-ultimate-overlay einstein-phase-a";
              overlay.innerHTML =
                GeometryFactory.renderSingularityAccretionSvg();
              dom.container.appendChild(overlay);
              if (sfx && typeof sfx.playSubBassDrone === "function") {
                sfx.playSubBassDrone(1.4, 55);
              }

              setTimeout(() => {
                overlay.className = "boss-ultimate-overlay einstein-phase-b";
                const hInterval = spellData.hitIntervalMs || 120;
                for (let i = 0; i < 9; i++) {
                  setTimeout(() => {
                    if (sfx && typeof sfx.playSingularityPulse === "function") {
                      sfx.playSingularityPulse();
                    }
                  }, i * hInterval);
                }
                const climaxDelay =
                  (spellData.hits - 1) * hInterval +
                  (spellData.finisherDelayMs || 240);
                setTimeout(() => {
                  overlay.className = "boss-ultimate-overlay einstein-phase-c";
                  if (
                    sfx &&
                    typeof sfx.playSingularityDetonation === "function"
                  ) {
                    sfx.playSingularityDetonation();
                  }
                  if (dom.container) {
                    dom.container.classList.add("violent-screen-rumble");
                  }
                  setTimeout(() => {
                    if (dom.container) {
                      dom.container.classList.remove("violent-screen-rumble");
                    }
                    overlay.remove();
                  }, 900);
                }, climaxDelay);
              }, 1400);
            }
          }
        } else if (isTuringBoss) {
          if (spellData.label === "Bitwise Shift") {
            if (sfx && typeof sfx.playBitwiseShift === "function") {
              sfx.playBitwiseShift();
            }
            if (dom.spellLane && typeof GeometryFactory !== "undefined") {
              const vfxEl = document.createElement("div");
              vfxEl.innerHTML = GeometryFactory.renderBitwiseScanlineSvg({
                size: 130,
              });
              dom.spellLane.appendChild(vfxEl);
              setTimeout(() => vfxEl.remove(), 550);
            }
          } else if (spellData.label === "Register Overwrite") {
            if (sfx && typeof sfx.playRegisterOverwrite === "function") {
              sfx.playRegisterOverwrite();
            }
            if (dom.spellLane && typeof GeometryFactory !== "undefined") {
              const vfxEl = document.createElement("div");
              vfxEl.innerHTML = GeometryFactory.renderRegisterOverwriteSvg({
                size: 130,
              });
              dom.spellLane.appendChild(vfxEl);
              setTimeout(() => vfxEl.remove(), 650);
            }
          } else if (
            spellData.isUltimate ||
            spellData.label === "Halting State Cascade"
          ) {
            if (
              dom.container &&
              typeof GeometryFactory !== "undefined" &&
              pacing !== "off"
            ) {
              const overlay = document.createElement("div");
              overlay.className = "boss-ultimate-overlay turing-phase-a";
              overlay.innerHTML = GeometryFactory.renderHexTilesClusterSvg();
              dom.container.appendChild(overlay);
              if (sfx && typeof sfx.playClockAcceleration === "function") {
                sfx.playClockAcceleration();
              }

              setTimeout(() => {
                overlay.className = "boss-ultimate-overlay turing-phase-b";
                overlay.innerHTML = GeometryFactory.renderHexMemoryDumpSvg();
                const hInterval = spellData.hitIntervalMs || 120;
                for (let i = 0; i < 9; i++) {
                  setTimeout(() => {
                    if (sfx && typeof sfx.playGlitchBurst === "function") {
                      sfx.playGlitchBurst();
                    }
                  }, i * hInterval);
                }
                const climaxDelay =
                  (spellData.hits - 1) * hInterval +
                  (spellData.finisherDelayMs || 240);
                setTimeout(() => {
                  overlay.className = "boss-ultimate-overlay turing-phase-c";
                  if (sfx && typeof sfx.playKernelPanic === "function") {
                    sfx.playKernelPanic();
                  }
                  if (dom.container) {
                    dom.container.classList.add("violent-screen-rumble");
                  }
                  setTimeout(() => {
                    if (dom.container) {
                      dom.container.classList.remove("violent-screen-rumble");
                    }
                    overlay.remove();
                  }, 900);
                }, climaxDelay);
              }, 1400);
            }
          }
        }

        const isPhysicalRush = isMeleeAttack;
        if (isPhysicalRush && dom.enemyAvatarSlot && dom.playerAvatarSlot) {
          const eRect = dom.enemyAvatarSlot.getBoundingClientRect();
          const pRect = dom.playerAvatarSlot.getBoundingClientRect();
          const rushDist = Math.max(
            30,
            Math.round(
              eRect.left +
                eRect.width / 2 -
                (pRect.left + pRect.width / 2) -
                70,
            ),
          );
          dom.enemyAvatarSlot.style.setProperty(
            "--rush-dist",
            `-${rushDist}px`,
          );
        }
        const eHits = Math.max(1, spellData.hits || 1);
        const animClass = isPhysicalRush
          ? "enemy-melee-rush"
          : "enemy-wand-swing";
        const animDuration =
          pacing === "reduced"
            ? isPhysicalRush
              ? 420
              : 200
            : isPhysicalRush
              ? 1750
              : 1650;

        if (isPhysicalRush && eHits > 1 && pacing !== "off") {
          const hInt =
            typeof spellData.hitIntervalMs === "number"
              ? spellData.hitIntervalMs
              : 120;
          const fDel =
            typeof spellData.finisherDelayMs === "number"
              ? spellData.finisherDelayMs
              : 240;
          const eImpactDelay = pacing === "reduced" ? 220 : 740;
          const finisherLandTime = eImpactDelay + (eHits - 2) * hInt + fDel;
          const holdStartDelay = Math.min(
            eImpactDelay,
            pacing === "reduced" ? 180 : 320,
          );

          if (dom.enemyAvatarSlot) {
            dom.enemyAvatarSlot.classList.add("enemy-melee-rush");
            setTimeout(() => {
              if (dom.enemyAvatarSlot) {
                dom.enemyAvatarSlot.classList.remove("enemy-melee-rush");
                dom.enemyAvatarSlot.classList.add("melee-lunge-hold");
              }
            }, holdStartDelay);

            setTimeout(() => {
              if (dom.enemyAvatarSlot) {
                dom.enemyAvatarSlot.classList.remove("melee-lunge-hold");
                dom.enemyAvatarSlot.classList.add("melee-two-step-retreat");
                setTimeout(() => {
                  if (dom.enemyAvatarSlot) {
                    dom.enemyAvatarSlot.classList.remove(
                      "melee-two-step-retreat",
                    );
                    dom.enemyAvatarSlot.style.removeProperty("--rush-dist");
                  }
                }, 450);
              }
            }, finisherLandTime);
          }
        } else if (dom.enemyAvatarSlot) {
          dom.enemyAvatarSlot.classList.add(animClass);
          setTimeout(() => {
            if (dom.enemyAvatarSlot) {
              dom.enemyAvatarSlot.classList.remove(animClass);
              dom.enemyAvatarSlot.style.removeProperty("--rush-dist");
            }
          }, animDuration);
        }

        const triggerEnemyImpact = () => {
          if (spellData.isDodged) {
            const evadeAnims = [
              "character-evade-duck",
              "character-evade-sway",
              "character-evade-hop",
            ];
            const evadeClass = evadeAnims[lastEvadeIndex % evadeAnims.length];
            lastEvadeIndex++;
            if (dom.playerAvatarSlot) {
              dom.playerAvatarSlot.classList.add(evadeClass);
              setTimeout(() => {
                if (dom.playerAvatarSlot) {
                  dom.playerAvatarSlot.classList.remove(evadeClass);
                }
              }, 420);
            }
            return;
          }

          const isEnemyKill = Boolean(
            spellData.isKill ||
              spellData.isLethal ||
              (combatEngine &&
                combatEngine.player &&
                combatEngine.player.hp <= 0),
          );

          if (
            (spellData.isUltimate || isEnemyKill) &&
            !spellData.isBlunder &&
            !spellData.isDodged &&
            pacing !== "off" &&
            !document.body.classList.contains("vfx-off") &&
            !document.body.classList.contains("shake-off")
          ) {
            const stageFlash =
              dom.stageImpactFlash ||
              document.getElementById("stageImpactFlash");
            if (stageFlash) {
              stageFlash.classList.remove(
                "active",
                "melee-flash",
                "flash-active",
              );
              void stageFlash.offsetWidth;
              stageFlash.classList.add("ultimate-impact-frame");
              setTimeout(() => {
                if (stageFlash) {
                  stageFlash.classList.remove("ultimate-impact-frame");
                }
              }, 150);
            }
            applyHitStop(150);
            triggerCameraPunch(320);
          }

          const isBossOrMini =
            spellData.tier === "BOSS" ||
            spellData.tier === "MINIBOSS" ||
            (combatEngine &&
              combatEngine.currentEnemy &&
              (combatEngine.currentEnemy.tier === "BOSS" ||
                combatEngine.currentEnemy.tier === "MINIBOSS"));

          const isEnemySuppressed =
            Boolean(spellData.isBlunder) ||
            Boolean(spellData.isBackfire) ||
            Boolean(spellData.isDud) ||
            Boolean(spellData.isFizzle) ||
            spellData.outcomeType === "dud" ||
            spellData.outcomeType === "fizzle" ||
            spellData.outcomeType === "self_damage" ||
            spellData.blunderType === "BACKFIRE";

          if (!isEnemySuppressed) {
            const playerSlot =
              dom.playerAvatarSlot ||
              (dom.playerFighterPod
                ? dom.playerFighterPod.querySelector(".fighter-avatar-wrapper")
                : null);
            const isDudOrGlance =
              Boolean(spellData.isDud) ||
              Boolean(spellData.isFizzle) ||
              spellData.outcomeType === "dud" ||
              spellData.outcomeType === "fizzle";
            const shockScale = isDudOrGlance ? 4 : (spellData.isCrit ? 12 : 8);
            triggerCombatShockwave(playerSlot, shockScale, 0.48);
          }

          if (
            spellData.isCrit &&
            pacing !== "off" &&
            !document.body.classList.contains("vfx-off")
          ) {
            if (dom.stageImpactFlash) {
              dom.stageImpactFlash.classList.remove("active");
              void dom.stageImpactFlash.offsetWidth;
              dom.stageImpactFlash.classList.add("active");
              setTimeout(() => {
                if (dom.stageImpactFlash)
                  dom.stageImpactFlash.classList.remove("active");
              }, 400);
            }

            if (isBossOrMini) {
              if (dom.container && pacing === "normal") {
                dom.container.classList.add("violent-screen-rumble");
                setTimeout(() => {
                  if (dom.container) {
                    dom.container.classList.remove("violent-screen-rumble");
                  }
                }, 400);
              }
            } else {
              if (dom.container && pacing === "normal") {
                dom.container.classList.add("shake-effect");
                setTimeout(() => {
                  if (dom.container) {
                    dom.container.classList.remove("shake-effect");
                  }
                }, 320);
              }
            }
          }

          const sparkCount = spellData.isCrit
            ? isBossOrMini
              ? 14
              : 8
            : isDebuff
              ? 4
              : 6;

          spawnSparkParticles(
            dom.playerAvatarSlot || dom.playerFighterPod,
            sparkCount,
            isDebuff ? "PURPLE" : isPhysicalRush ? "GOLD" : "DARK",
            spellData.isCrit,
          );
          if (dom.playerAvatarSlot) {
            const flinchClass = isDebuff
              ? "character-flinch-player-light"
              : "character-flinch-player";
            dom.playerAvatarSlot.classList.add(flinchClass);
            setTimeout(
              () => {
                if (dom.playerAvatarSlot) {
                  dom.playerAvatarSlot.classList.remove(flinchClass);
                }
              },
              isDebuff ? 260 : 350,
            );
          }
        };

        if (isPhysicalRush) {
          const impactDelay =
            pacing === "off" ? 0 : pacing === "reduced" ? 220 : 740;
          if (impactDelay === 0) {
            triggerEnemyImpact();
          } else if (eHits > 1) {
            const hInt =
              typeof spellData.hitIntervalMs === "number"
                ? spellData.hitIntervalMs
                : 120;
            const fDel =
              typeof spellData.finisherDelayMs === "number"
                ? spellData.finisherDelayMs
                : 240;
            for (let h = 0; h < eHits; h++) {
              const hDelay =
                h === 0
                  ? impactDelay
                  : h < eHits - 1
                    ? impactDelay + h * hInt
                    : impactDelay + (eHits - 2) * hInt + fDel;
              setTimeout(() => {
                triggerEnemyImpact();
              }, hDelay);
            }
          } else {
            setTimeout(() => {
              triggerEnemyImpact();
            }, impactDelay);
          }
        } else {
          if (pacing !== "off" && dom.spellLane) {
            const launchDelay = pacing === "reduced" ? 0 : 460;
            const flightDuration =
              pacing === "reduced" ? 200 : isDebuff ? 440 : 360;
            const fireEnemyProj = () => {
              const proj = document.createElement("div");
              if (isDebuff) {
                proj.className = "spell-projectile spell-curse-orb";
              } else {
                const bossKey = String(
                  spellData.assetKey ||
                    (combatEngine.enemy && combatEngine.enemy.id) ||
                    "",
                ).toLowerCase();
                let projType = "spell-enemy-dark";
                if (bossKey.includes("einstein")) {
                  projType = "boss-einstein-solar-beam";
                } else if (bossKey.includes("turing")) {
                  projType = "boss-turing-matrix-stream";
                } else if (bossKey.includes("newton")) {
                  projType = "boss-newton-gravity-beam";
                } else if (bossKey.includes("tesla")) {
                  projType = "boss-tesla-lightning-lance";
                }
                proj.className = `spell-projectile ${projType}${spellData.isCrit ? " crit" : ""}`;
              }
              const stageRect = (dom.hallwayDuelStage || dom.spellLane).getBoundingClientRect();
              const pSlot = dom.playerAvatarSlot || dom.playerFighterPod;
              const eSlot = dom.enemyAvatarSlot || dom.enemyFighterPod;
              const pRect = pSlot ? pSlot.getBoundingClientRect() : null;
              const eRect = eSlot ? eSlot.getBoundingClientRect() : null;
              const isBoss = Boolean(combatEngine && combatEngine.enemy && combatEngine.enemy.isBoss);

              const originX = eRect ? Math.round(eRect.left + eRect.width * 0.3 - stageRect.left) : Math.round(stageRect.width * 0.82);
              const originY = eRect ? Math.round(eRect.top + eRect.height * (isBoss ? 0.40 : 0.46) - stageRect.top) : Math.round(stageRect.height * 0.45);
              const targetX = pRect ? Math.round(pRect.left + pRect.width * 0.7 - stageRect.left) : Math.round(stageRect.width * 0.2);
              const targetY = pRect ? Math.round(pRect.top + pRect.height * 0.45 - stageRect.top) : originY;

              proj.style.left = `${originX}px`;
              proj.style.top = `${originY}px`;
              proj.style.setProperty("--fly-delta-x", `${targetX - originX}px`);
              proj.style.setProperty("--fly-delta-y", `${targetY - originY}px`);
              dom.spellLane.appendChild(proj);
              setTimeout(() => {
                proj.remove();
                triggerEnemyImpact();
              }, flightDuration);
            };
            if (launchDelay === 0) {
              fireEnemyProj();
            } else {
              setTimeout(fireEnemyProj, launchDelay);
            }
          } else {
            triggerEnemyImpact();
          }
        }
      }
    }

    function updatePerkSetsDisplay(ownedPerks) {
      if (
        typeof PerkDraftingManager === "undefined" ||
        typeof PERK_SETS === "undefined"
      )
        return;
      if (!dom.activeSetsList) return;
      const counts = PerkDraftingManager.getSetCounts(ownedPerks);
      const setKeys = Object.keys(counts);

      if (setKeys.length === 0) {
        if (dom.noSetsText) dom.noSetsText.style.display = "inline";
        dom.activeSetsList.innerHTML = "";
        return;
      }

      if (dom.noSetsText) dom.noSetsText.style.display = "none";
      dom.activeSetsList.innerHTML = "";

      setKeys.forEach((setName) => {
        const count = counts[setName];
        const setDef = PERK_SETS[setName];
        if (!setDef) return;

        const tag = document.createElement("div");
        const activeClass =
          count >= 3 ? "active-3pc" : count >= 2 ? "active-2pc" : "";
        tag.className = `perk-set-tag ${activeClass}`;

        const desc =
          count >= 3
            ? setDef.threePieceDesc
            : count >= 2
              ? setDef.twoPieceDesc
              : "Need 2 pieces";
        tag.title = `${setDef.name} (${count}/3)\n${desc}`;
        tag.innerHTML = `<span>${setDef.name}</span> <b>${count}/3</b>`;
        dom.activeSetsList.appendChild(tag);
      });
    }

    function getIntentVisualMeta(intent) {
      if (!intent) {
        return { tier: "standard", color: "var(--accent-cyan)" };
      }
      const type = intent.type || "";
      const isBuff =
        type === "SHIELD" ||
        type === "BUFF_ATK" ||
        type === "HEAL" ||
        type === "HASTE" ||
        type === "EMPOWER" ||
        type === "FORTIFY" ||
        type === "WARD" ||
        type === "PIERCE" ||
        type.startsWith("BUFF") ||
        Boolean(intent.isBuff);
      if (isBuff) {
        return { tier: "buff", color: "var(--accent-emerald)" };
      }

      const isUltimate =
        Boolean(intent.isUltimate) ||
        intent.tier === "ULTIMATE" ||
        (intent.turnsRemaining && intent.turnsRemaining > 1) ||
        (intent.chargeTurns && intent.chargeTurns > 1) ||
        Boolean(intent.isEnrage) ||
        (typeof intent.value === "number" && intent.value >= 35);
      if (isUltimate) {
        return { tier: "ultimate", color: "var(--accent-crimson)" };
      }

      const isSpecial =
        type === "ATTACK_DEBUFF" ||
        type === "ATTACK_POISON" ||
        type === "SIPHON_HP" ||
        type.startsWith("DEBUFF") ||
        Boolean(intent.isSpecial) ||
        intent.tier === "SPECIAL" ||
        (typeof intent.value === "number" && intent.value >= 22);
      if (isSpecial) {
        return { tier: "special", color: "var(--accent-amber)" };
      }

      return { tier: "standard", color: "var(--accent-cyan)" };
    }

    function handleBossEncounter(encounterData) {
      if (!dom.bossEncounterOverlay || !encounterData) return;
      if (
        document.body.classList.contains("pacing-snappy") ||
        document.body.classList.contains("anim-off")
      ) {
        return;
      }

      if (bossEncounterTimer) {
        clearTimeout(bossEncounterTimer);
        bossEncounterTimer = null;
      }

      const tierClass =
        encounterData.tierCategory === "pinnacle"
          ? "tier-pinnacle"
          : encounterData.tierCategory === "titan"
            ? "tier-titan"
            : "tier-boss";

      const stampText =
        encounterData.tierCategory === "pinnacle"
          ? "PINNACLE BOSS DETECTED"
          : encounterData.tierCategory === "titan"
            ? "TITAN BOSS DETECTED"
            : "ACADEMIC BOSS DETECTED";

      if (dom.encounterStampBadge) {
        dom.encounterStampBadge.className = `encounter-stamp-badge ${tierClass}`;
        dom.encounterStampBadge.textContent = stampText;
      }
      if (dom.encounterBossName) {
        dom.encounterBossName.textContent = encounterData.name || "TITAN";
      }
      if (dom.encounterBossMoniker) {
        dom.encounterBossMoniker.textContent =
          encounterData.moniker || "ACADEMIC TITAN";
      }

      dom.bossEncounterOverlay.classList.add("active");

      if (sfx && typeof sfx.playEncounterStinger === "function") {
        sfx.playEncounterStinger();
      }

      if (!document.body.classList.contains("shake-off") && dom.container) {
        dom.container.classList.add("violent-screen-rumble");
        setTimeout(() => {
          if (dom.container) {
            dom.container.classList.remove("violent-screen-rumble");
          }
        }, 450);
      }

      const dismissOverlay = () => {
        if (bossEncounterTimer) {
          clearTimeout(bossEncounterTimer);
          bossEncounterTimer = null;
        }
        if (dom.bossEncounterOverlay) {
          dom.bossEncounterOverlay.classList.remove("active");
        }
        window.removeEventListener("keydown", dismissOverlay);
        if (dom.bossEncounterOverlay) {
          dom.bossEncounterOverlay.removeEventListener(
            "pointerdown",
            dismissOverlay,
          );
        }
      };

      const duration =
        document.body.classList.contains("pacing-standard") ||
        document.body.classList.contains("anim-reduced")
          ? 1200
          : 2600;

      bossEncounterTimer = setTimeout(dismissOverlay, duration);

      window.addEventListener("keydown", dismissOverlay, { once: true });
      dom.bossEncounterOverlay.addEventListener("pointerdown", dismissOverlay, {
        once: true,
      });
    }

    function handleShieldBreak(targetSide) {
      if (sfx && typeof sfx.playShieldBreak === "function") {
        sfx.playShieldBreak();
      }
      const isPlayer = String(targetSide).toLowerCase() === "player";
      const pod = isPlayer ? dom.playerFighterPod : dom.enemyFighterPod;
      if (pod) {
        const burst = document.createElement("div");
        burst.className = "shield-shatter-burst";
        pod.appendChild(burst);
        setTimeout(() => {
          if (burst.parentNode) burst.parentNode.removeChild(burst);
        }, 450);
        pod.classList.add("hit-flash");
        setTimeout(() => {
          if (pod) pod.classList.remove("hit-flash");
        }, 350);
        spawnSparkParticles(pod, 16, "CS", true);
      }
      applyHitStop(80);
      triggerCameraPunch(200);
    }

    function spawnGlassFractureParticles(parentEl) {
      if (
        !parentEl ||
        document.body.classList.contains("vfx-off") ||
        document.body.classList.contains("particles-off") ||
        document.body.classList.contains("perf-low")
      ) {
        return;
      }
      const pacing = combatEngine ? combatEngine.animationPacing : "normal";
      if (pacing === "off") return;

      const host = dom.hallwayDuelStage || document.body;
      const rect = parentEl.getBoundingClientRect();
      const stageRect = host.getBoundingClientRect();
      const cx = rect.left + rect.width / 2 - stageRect.left;
      const cy = rect.top + rect.height / 2 - stageRect.top;

      const count = pacing === "reduced" ? 6 : 14;
      for (let i = 0; i < count; i++) {
        const shard = document.createElement("div");
        shard.className = "glass-fracture-shard";
        const w = 4 + Math.random() * 8;
        const h = 8 + Math.random() * 12;
        shard.style.width = `${w}px`;
        shard.style.height = `${h}px`;
        shard.style.left = `${cx}px`;
        shard.style.top = `${cy}px`;

        const angle = Math.random() * 2 * Math.PI;
        const dist = 30 + Math.random() * 60;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist + 15;
        const rot = (Math.random() - 0.5) * 360;

        host.appendChild(shard);

        requestAnimationFrame(() => {
          shard.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(0.6)`;
          shard.style.opacity = "0";
        });

        setTimeout(() => {
          shard.remove();
        }, 500);
      }
    }

    function handleStaggerBreak(data) {
      if (sfx && typeof sfx.playStaggerBreak === "function") {
        sfx.playStaggerBreak();
      }
      const pod = dom.enemyFighterPod;
      if (pod) {
        const burst = document.createElement("div");
        burst.className = "shield-shatter-burst";
        pod.appendChild(burst);
        setTimeout(() => {
          if (burst.parentNode) burst.parentNode.removeChild(burst);
        }, 450);
      }
      applyHitStop(80);
      triggerCameraPunch(200);
      if (dom.bossComposureTrack) {
        dom.bossComposureTrack.classList.remove("stagger-break-shatter");
        void dom.bossComposureTrack.offsetWidth;
        dom.bossComposureTrack.classList.add("stagger-break-shatter");
      }
      if (dom.enemyCardComposureTrack) {
        dom.enemyCardComposureTrack.classList.remove("stagger-break-shatter");
        void dom.enemyCardComposureTrack.offsetWidth;
        dom.enemyCardComposureTrack.classList.add("stagger-break-shatter");
      }
      spawnGlassFractureParticles(
        dom.bossComposureTrack && dom.bossComposureTrack.offsetParent
          ? dom.bossComposureTrack
          : dom.enemyCardComposureTrack,
      );
      if (dom.stageTelegraphBanner) {
        dom.stageTelegraphBanner.innerHTML = "";
      }
      if (
        !document.body.classList.contains("shake-off") &&
        dom.container &&
        (combatEngine.animationPacing || "normal") === "normal"
      ) {
        dom.container.classList.add("shake-effect");
        setTimeout(() => {
          if (dom.container) dom.container.classList.remove("shake-effect");
        }, 320);
      }
    }

    function handleComposureLock(isLocked) {
      if (dom.answerInput) {
        dom.answerInput.disabled = Boolean(isLocked);
      }
      if (dom.btnSubmit) {
        dom.btnSubmit.disabled = Boolean(isLocked);
      }
    }

    function handleComposureRefill(data) {
      const duration = data.durationMs || 0;
      if (duration === 0) return;
      const stacks = data.maxStacks || 1;
      const interval = duration / stacks;

      if (dom.bossComposureFill) {
        dom.bossComposureFill.classList.remove("composure-layer-refill");
        void dom.bossComposureFill.offsetWidth;
        dom.bossComposureFill.classList.add("composure-layer-refill");
      }

      for (let i = 1; i <= stacks; i++) {
        setTimeout(
          () => {
            if (sfx && typeof sfx.playLayerSnap === "function") {
              sfx.playLayerSnap();
            }
          },
          Math.round(interval * (i - 0.5)),
        );
      }
    }

    function updateEnemyIntelTooltip(enemy) {
      if (!dom.enemyIntelTooltip || !enemy) return;

      const catalog =
        typeof ENEMIES_CATALOG !== "undefined" ? ENEMIES_CATALOG : {};
      const catalogEntry = catalog[enemy.id] || null;

      if (dom.intelEnemyName) {
        dom.intelEnemyName.textContent = enemy.name;
      }
      if (dom.intelEnemyMeta) {
        dom.intelEnemyMeta.textContent = `${enemy.realm || "OVERWORLD"} • ${enemy.tier || "EASY"}`;
      }
      if (dom.intelEnemyTierBadge) {
        dom.intelEnemyTierBadge.textContent = enemy.tier || "EASY";
      }

      if (enemy.currentIntent) {
        const intentMeta = getIntentVisualMeta(enemy.currentIntent);
        if (dom.intelIntentPill) {
          dom.intelIntentPill.className = `intel-intent-pill intent-${intentMeta.tier}`;
          dom.intelIntentPill.textContent =
            enemy.currentIntent.type || "ATTACK";
        }
        if (dom.intelIntentName) {
          dom.intelIntentName.textContent =
            enemy.currentIntent.label || "Action";
        }
        if (dom.intelIntentDesc) {
          dom.intelIntentDesc.textContent =
            enemy.currentIntent.desc || "Executes standard maneuver.";
        }
      }

      if (dom.intelAbilitiesList) {
        dom.intelAbilitiesList.innerHTML = "";
        const intents =
          (catalogEntry && catalogEntry.intents) || enemy.intentsPool || [];
        const deckRow = document.createElement("div");
        deckRow.className = "intel-ability-item";
        deckRow.innerHTML = `
        <div class="intel-ability-top">
          <span class="intel-ability-type-tag type-attack">DECK</span>
          <span class="intel-ability-name">${intents.length} Ability Cards in Deck</span>
        </div>
        <div class="intel-ability-desc">${escapeHtml(intents.map((it) => it.label).join(", "))}</div>
      `;
        dom.intelAbilitiesList.appendChild(deckRow);

        const footer = document.createElement("div");
        footer.className = "intel-summary-footer";
        footer.innerHTML = `<span>Press <b>❚❚ (ESC)</b> for full ability breakdown</span>`;
        dom.intelAbilitiesList.appendChild(footer);
      }

      if (dom.intelBlunderText) {
        const totalRate = Math.round(
          (combatEngine && combatEngine.calculateEnemyBlunderChance
            ? combatEngine.calculateEnemyBlunderChance()
            : combatEngine && combatEngine.getEnemyBlunderChance
              ? combatEngine.getEnemyBlunderChance()
              : 0.04) * 100,
        );
        dom.intelBlunderText.textContent = `Blunder Vulnerability: ${totalRate}% (Chance to fumble equations)`;
      }
    }

    function updatePlayerIntelTooltip(player) {
      if (!dom.playerIntelTooltip || !player) return;

      if (dom.intelPlayerName) {
        dom.intelPlayerName.textContent =
          (window.BATTLE_CONFIG && window.BATTLE_CONFIG.player_name) ||
          player.name ||
          (dom.playerName ? dom.playerName.textContent : "Student");
      }

      const major = player.major || "CRAMMER";
      let majorLabel = "General Crammer";
      let critWindowPct = 30;
      let traitQuick = "Standard balanced profile: 100 HP, 15 ATK, 100 SPD";

      if (major === "CS") {
        majorLabel = "Computer Science";
        traitQuick = "+3% Fast Solve Window, 110 SPD, 16 ATK, 90 HP";
        critWindowPct = 33;
      } else if (major === "ENG") {
        majorLabel = "Engineering";
        traitQuick = "110 HP, 17 ATK, 90 SPD, -2% Crit Window";
        critWindowPct = 28;
      } else if (major === "ACCT") {
        majorLabel = "Accountancy";
        traitQuick = "105 SPD, 14 ATK, 100 HP, Balanced Compound Stats";
        critWindowPct = 30;
      } else if (major === "PHYS") {
        majorLabel = "Theoretical Physics";
        traitQuick =
          "Quantum Superposition: +25% Crit Damage & +25% AV Advance on Fast Solves. 85 HP, 19 ATK, 112 SPD";
        critWindowPct = 20;
      } else if (major === "MED") {
        majorLabel = "Medical Sciences";
        traitQuick =
          "Cellular Mitosis: +6 HP heal on solve (+12 HP & cleanse on Fast Solves). 110 HP, 14 ATK, 96 SPD";
        critWindowPct = 20;
      }

      if (dom.intelPlayerMeta) {
        dom.intelPlayerMeta.textContent = `Quick Summary • ${majorLabel}`;
      }
      if (dom.intelPlayerBadge) {
        dom.intelPlayerBadge.textContent = major;
      }

      if (dom.intelPlayerAbilitiesList) {
        dom.intelPlayerAbilitiesList.innerHTML = `
        <div class="intel-ability-item">
          <div class="intel-ability-top">
            <span class="intel-ability-type-tag type-passive">TRAIT</span>
            <span class="intel-ability-name">${escapeHtml(majorLabel)}</span>
          </div>
          <div class="intel-ability-desc">${escapeHtml(traitQuick)}</div>
        </div>
        <div class="intel-ability-item">
          <div class="intel-ability-top">
            <span class="intel-ability-type-tag type-crit">CRIT</span>
            <span class="intel-ability-name">Fast Solve Window: ${critWindowPct}%</span>
          </div>
          <div class="intel-ability-desc">+50% Critical Spell Damage</div>
        </div>
        <div class="intel-ability-item">
          <div class="intel-ability-top">
            <span class="intel-ability-type-tag type-verb">TOOLS</span>
            <span class="intel-ability-name">Scratchpad • Reroll (${player.activeVerbs ? player.activeVerbs.rerollCharges || 0 : 0}) • Cheat Sheet (${player.activeVerbs ? player.activeVerbs.autoSolveCharges || 0 : 0})</span>
          </div>
        </div>
      `;
      }

      if (dom.intelPlayerPerksList) {
        dom.intelPlayerPerksList.innerHTML = "";
        const catalog =
          typeof PERKS_CATALOG !== "undefined" ? PERKS_CATALOG : {};
        const owned = player.ownedPerks || [];

        if (owned.length === 0) {
          const emptyEl = document.createElement("div");
          emptyEl.className = "intel-perks-empty";
          emptyEl.textContent = "No perks drafted yet.";
          dom.intelPlayerPerksList.appendChild(emptyEl);
        } else {
          const summaryEl = document.createElement("div");
          summaryEl.style.display = "flex";
          summaryEl.style.flexWrap = "wrap";
          summaryEl.style.gap = "4px";
          summaryEl.style.marginBottom = "4px";

          owned.forEach((perkId) => {
            const perk = catalog[perkId] || { name: perkId, tier: "COMMON" };
            const tag = document.createElement("span");
            tag.className = `intel-ability-type-tag intel-perk-item tier-${perk.tier || "COMMON"}`;
            tag.style.padding = "2px 5px";
            tag.textContent = perk.name;
            summaryEl.appendChild(tag);
          });
          dom.intelPlayerPerksList.appendChild(summaryEl);
        }

        const footer = document.createElement("div");
        footer.className = "intel-summary-footer";
        footer.innerHTML = `<span>Press <b>❚❚ (ESC)</b> for full details & deck</span>`;
        dom.intelPlayerPerksList.appendChild(footer);
      }
    }

    function getStatusDescription(type) {
      if (
        typeof STATUS_DESCRIPTIONS === "undefined" ||
        !STATUS_DESCRIPTIONS[type]
      )
        return "Active status effect.";
      const entry = STATUS_DESCRIPTIONS[type];
      return typeof entry === "object"
        ? entry.desc || entry.description || ""
        : entry;
    }

    function renderEntityStatItems(entity, isPlayer, gridEl) {
      if (
        typeof window !== "undefined" &&
        window.Mathinik?.UI?.IntelInspector
      ) {
        return window.Mathinik.UI.IntelInspector.renderEntityStatItems(
          entity,
          isPlayer,
          gridEl,
        );
      }
    }

    function renderCombatStatsOverview(
      player,
      enemy,
      playerGridEl,
      enemyGridEl,
    ) {
      if (
        typeof window !== "undefined" &&
        window.Mathinik?.UI?.IntelInspector
      ) {
        return window.Mathinik.UI.IntelInspector.renderCombatStatsOverview(
          player,
          enemy,
          playerGridEl,
          enemyGridEl,
        );
      }
    }

    function updatePauseMenuIntel(player, enemy) {
      if (!player) return;

      if (dom.pausePlayerName) {
        dom.pausePlayerName.textContent =
          (window.BATTLE_CONFIG && window.BATTLE_CONFIG.player_name) ||
          player.name ||
          (dom.playerName ? dom.playerName.textContent : "Student");
      }
      if (dom.pausePlayerMajorBadge) {
        dom.pausePlayerMajorBadge.textContent = `[${player.major === "CRAMMER" ? "CRAM" : player.major || "CRAM"}]`;
      }
      updateRelicsShelf();

      const major =
        (player.major === "CRAMMER" ? "CRAM" : player.major) || "CRAM";
      let majorLabel = "Crammer";
      let majorDesc =
        "Standard balanced profile: 100 HP, 15 ATK, 100 SPD, and a standard 30% fast solve critical window.";
      let critWindowPct = 30;

      if (major === "CS") {
        majorLabel = "Computer Science";
        majorDesc =
          "Algorithm Optimization: +3% wider Fast Solve critical window (33%), 110 SPD, 16 ATK, 90 Max HP.";
        critWindowPct = 33;
      } else if (major === "ENG") {
        majorLabel = "Engineering";
        majorDesc =
          "Heavy Architecture: 110 Max HP, 17 ATK, 90 SPD, with a tighter 28% fast solve critical window.";
        critWindowPct = 28;
      } else if (major === "ACCT") {
        majorLabel = "Accountancy";
        majorDesc =
          "Calculated Ledger: 105 SPD, 14 ATK, 100 Max HP, compounding balanced tactical play.";
        critWindowPct = 30;
      } else if (major === "PHYS") {
        majorLabel = "Theoretical Physics";
        majorDesc =
          "Quantum Superposition: High-risk glass cannon with 85 HP, 19 ATK, 112 SPD. Critical Fast Solves deal +75% bonus damage (1.75x total) and grant +25% Action Advance.";
        critWindowPct = 30;
      } else if (major === "MED") {
        majorLabel = "Medical Sciences";
        majorDesc =
          "Cellular Mitosis: Resilient survivalist with 110 HP, 14 ATK, 96 SPD. Regains +6 HP on every correct answer (+12 HP and immediate debuff cleanse on Fast Solves).";
        critWindowPct = 20;
      } else if (major === "CIVIL") {
        majorLabel = "Civil Engineering";
        majorDesc =
          "Structural Brawler: 120 HP, 14 ATK, 90 SPD. Wields physical sledgehammer melee attacks. +3 permanent Shield per solve; Fast Solves grant Reinforced Concrete converting 50% incoming damage to barrier.";
        critWindowPct = 20;
      } else if (major === "ARCH") {
        majorLabel = "Architecture";
        majorDesc =
          "Spatial Tactician: 95 HP, 16 ATK, 105 SPD. Solves stack Perspective; every 3rd solve unleashes Blueprint Collapse True Damage shredding defenses; Fast Solves refund 15 Action Value.";
        critWindowPct = 20;
      } else if (major === "PHIL") {
        majorLabel = "Philosophy";
        majorDesc =
          "Socratic Mindbender: 95 HP, 13 ATK, 115 SPD. Inflicts +10% enemy blunder pressure and amplifies Red Equation backfire; Fast Solves inflict Doubt (+15 AV enemy delay).";
        critWindowPct = 20;
      } else if (major === "CRIM") {
        majorLabel = "Criminology";
        majorDesc =
          "Tactical Subjugator: 105 HP, 15 ATK, 100 SPD. Physical baton melee. Deals +25% bonus interception damage vs enemy attack charges; Fast Solves delay enemy by +10 AV and weaken next attack by -25%.";
        critWindowPct = 20;
      } else if (major === "KINES") {
        majorLabel = "Sports Science";
        majorDesc =
          "Kinetic Slugger: 100 HP, 16 ATK, 108 SPD. Physical bat melee. Correct solves stack Kinetic Momentum (+3 SPD, +2 ATK, max 5); Fast Solves knock back enemy timeline by +20 AV.";
        critWindowPct = 20;
      } else if (major === "CHEF") {
        majorLabel = "Culinary Arts";
        majorDesc =
          "Iron Line Cook: 115 HP, 14 ATK, 95 SPD. Physical skillet melee. Smashes permanently strip 4 enemy shield; Fast Solves ignite target with Burn and restore +6 HP.";
        critWindowPct = 20;
      } else if (major === "ARCHAE") {
        majorLabel = "Archaeology";
        majorDesc =
          "Ruin Excavator: 95 HP, 17 ATK, 102 SPD. Physical pickaxe melee. Deals +20% bonus damage vs bosses; Fast Solves have 40% chance to unearth temporary combat relics.";
        critWindowPct = 20;
      } else if (major === "FINE_ARTS") {
        majorLabel = "Fine Arts";
        majorDesc =
          "Granite Sculptor: 110 HP, 15 ATK, 92 SPD. Physical chisel melee. Solves chisel flaws to inflict Vulnerable (+15% damage); Fast Solves unleash Magnum Opus (+30% bonus damage & +5 Shield); -4 damage while shielded.";
        critWindowPct = 20;
      } else if (major === "DENT") {
        majorLabel = "Dentistry";
        majorDesc =
          "Precision Orthodontist: 95 HP, 18 ATK, 104 SPD. Physical surgical drill melee. Critical hits convert to True Damage skipping DEF/RES; Fast Solves reduce enemy Speed by -15 SPD.";
        critWindowPct = 20;
      } else if (major === "AGRI") {
        majorLabel = "Agriculture";
        majorDesc =
          "Field Harvester: 115 HP, 15 ATK, 94 SPD. Physical timber axe melee. Solves grant +2 Shield and 3 HP heal; Fast Solves cleave for Bleed and cultivate +1 Max HP (capped at +30).";
        critWindowPct = 20;
      } else if (major === "GEO") {
        majorLabel = "Geology";
        majorDesc =
          "Bedrock Striker: 110 HP, 16 ATK, 96 SPD. Physical rock hammer melee. Correct solves forge +3 Shield via Mineral Armor; Fast Solves trigger Tectonic Tremor (+15 tremor damage and +15 AV delay).";
        critWindowPct = 20;
      } else if (major === "CHEM") {
        majorLabel = "Chemistry";
        majorDesc =
          "Reaction Catalyst: 90 HP, 17 ATK, 106 SPD. Ranged volatile flask spellcaster. Correct answers ignite enemy with Corrosive Acid; Fast Solves deal +25% explosive bonus damage and inflict Weak (-20% enemy damage).";
        critWindowPct = 20;
      } else if (major === "BIOCHEM") {
        majorLabel = "Biochemistry";
        majorDesc =
          "Enzymatic Synthesizer: 105 HP, 16 ATK, 102 SPD. Hybrid wand & scalpel. Fast Solves restore 4 HP and ignite target with Burn; seamlessly alternates between ranged titration and biological incision.";
        critWindowPct = 20;
      } else if (major === "DATA_SCI") {
        majorLabel = "Data Science";
        majorDesc =
          "Algorithmic Optimizer: 95 HP, 17 ATK, 108 SPD. Hybrid deck & tensor fist. Fast Solves grant +10% Action Value advance; converges tensor calculations with rapid physical computing.";
        critWindowPct = 20;
      } else if (major === "ROBOTICS") {
        majorLabel = "Robotics";
        majorDesc =
          "Mechatronic Pioneer: 110 HP, 16 ATK, 96 SPD, 5 DEF. Hybrid projector & hydraulic claw. Correct solves generate +3 Shield; Fast Solves discharge EMP shockwaves delaying enemy timeline by +10 AV.";
        critWindowPct = 20;
      } else if (major === "ASTRO") {
        majorLabel = "Astronomy";
        majorDesc =
          "Cosmic Cartographer: 90 HP, 20 ATK, 108 SPD, 5 RES, 14 PEN. Hybrid lens & sextant. Fast Solves trigger Gravitational Collapse dealing +20% astronomical critical damage.";
        critWindowPct = 20;
      } else if (major === "NEURO") {
        majorLabel = "Neuroscience";
        majorDesc =
          "Synaptic Infiltrator: 95 HP, 19 ATK, 112 SPD, 5 RES, 12 PEN. Hybrid transmitter & synapse probe. Fast Solves fire Action Potential micro-discharges stunning enemy timeline by +15 AV.";
        critWindowPct = 20;
      } else if (major === "MATERIALS") {
        majorLabel = "Materials Science";
        majorDesc =
          "Lattice Metallurgist: 120 HP, 18 ATK, 94 SPD, 10 DEF, 12 PEN. Hybrid accelerator & forge maul. Correct solves trigger Work Hardening granting +2 permanent DEF; strikes with heavy crushing force.";
        critWindowPct = 20;
      } else if (major === "CYBER") {
        majorLabel = "Cybersecurity";
        majorDesc =
          "Zero-Day Threat: 95 HP, 17 ATK, 106 SPD, 5 PEN. Hybrid injector & zero-day shank. Fast Solves execute Kernel Exploits dealing direct unmitigated True Damage.";
        critWindowPct = 20;
      } else if (major === "FORENSICS") {
        majorLabel = "Forensic Science";
        majorDesc =
          "Crime Scene Investigator: 105 HP, 17 ATK, 100 SPD, 5 DEF, 5 PEN. Hybrid spectroscopy lamp & autopsy blade. Fast Solves establish Ballistic Pathology striking directly for unmitigated True Damage.";
        critWindowPct = 20;
      } else if (major === "QUANT") {
        majorLabel = "Quantitative Finance";
        majorDesc =
          "Algorithmic Arbitrageur: 100 HP, 18 ATK, 104 SPD, 5 PEN. Hybrid ticker & bullion cestus. Fast Solves execute Microsecond Arbitrage dealing True Damage and advancing player timeline by +5% AV.";
        critWindowPct = 20;
      } else if (major === "LAW") {
        majorLabel = "Jurisprudence";
        majorDesc =
          "Constitutional Defender: 115 HP, 15 ATK, 96 SPD, 6 DEF, 4 RES. Physical gavel maul melee. Tort Liability reflects 30% incoming damage back as True Damage; Fast Solves grant +14 Shield and suppress enemy next attack by 20%.";
        critWindowPct = 20;
      } else if (major === "PHARM") {
        majorLabel = "Pharmacology";
        majorDesc =
          "Clinical Toxicologist: 90 HP, 17 ATK, 108 SPD, 4 RES, 8 PEN. Ranged titration pipette spellcaster. Attacks inflict compounding Chemical Sepsis; Fast Solves detonate 50% Sepsis toxicity for immediate True Damage.";
        critWindowPct = 20;
      } else if (major === "GENETICS") {
        majorLabel = "Molecular Genetics";
        majorDesc =
          "Adaptive Gene-Weaver: 100 HP, 18 ATK, 102 SPD, 4 DEF, 4 RES, 6 PEN. Hybrid CRISPR emitter & helix blade. Stance swaps synthesize +15 Shield; Fast Solves restore 5 HP and amplify strike damage by +15%.";
        critWindowPct = 20;
      }

      if (dom.pausePlayerStatsGrid && dom.pauseEnemyStatsGrid) {
        renderCombatStatsOverview(
          player,
          enemy,
          dom.pausePlayerStatsGrid,
          dom.pauseEnemyStatsGrid,
        );
      }

      const pauseMajorBox =
        document.getElementById("pauseMajorTraitBox") ||
        (dom && dom.pauseMajorTraitBox);
      if (pauseMajorBox) {
        pauseMajorBox.innerHTML = `
          <div class="pause-major-trait-card">
            <div class="pause-major-trait-header">
              <span class="pause-major-trait-tag">[${escapeHtml(major || "GEN")}]</span>
              <span class="pause-major-trait-name">${escapeHtml(majorLabel)} Discipline</span>
            </div>
            <div class="pause-major-trait-desc">${escapeHtml(majorDesc)}</div>
          </div>
        `;
      }

      if (dom.pausePerkSetsList) {
        dom.pausePerkSetsList.innerHTML = "";
        const owned = player.ownedPerks || [];
        const perkSets = typeof PERK_SETS !== "undefined" ? PERK_SETS : {};
        const counts =
          typeof PerkDraftingManager !== "undefined"
            ? PerkDraftingManager.getSetCounts(owned)
            : {};
        const activeFamilies = player.activeSetFamilies || [];
        const isEndless = Boolean(
          combatEngine &&
          (combatEngine.isEndlessMode ||
            combatEngine.round > 30 ||
            (player && player.isEndless)),
        );
        const maxActive = isEndless ? Infinity : 3;

        if (dom.pauseActiveSetsCount) {
          dom.pauseActiveSetsCount.textContent = isEndless
            ? "ALL"
            : activeFamilies.length;
        }
        if (dom.pauseMaxSetsCap) {
          dom.pauseMaxSetsCap.textContent = isEndless ? "ACTIVE" : maxActive;
        }

        if (dom.pauseActiveSetsCount) {
          dom.pauseActiveSetsCount.textContent = activeFamilies.length;
        }
        if (dom.pauseMaxSetsCap) {
          dom.pauseMaxSetsCap.textContent = maxActive;
        }
        if (dom.btnResetSetAuto) {
          dom.btnResetSetAuto.style.display = player.hasManualSetOverrides
            ? "inline-block"
            : "none";
        }

        const ownedSetNames = Object.keys(counts).filter(
          (setName) => counts[setName] > 0,
        );

        if (ownedSetNames.length === 0) {
          const emptyEl = document.createElement("div");
          emptyEl.className = "intel-perks-empty";
          emptyEl.textContent = "No set perks acquired yet.";
          dom.pausePerkSetsList.appendChild(emptyEl);
        } else {
          ownedSetNames.sort((a, b) => {
            const aActive = activeFamilies.includes(a);
            const bActive = activeFamilies.includes(b);
            if (aActive !== bActive) return bActive ? 1 : -1;
            const aWeight = combatEngine
              ? combatEngine.getSetRarityWeight(a)
              : 0;
            const bWeight = combatEngine
              ? combatEngine.getSetRarityWeight(b)
              : 0;
            if (bWeight !== aWeight) return bWeight - aWeight;
            return a.localeCompare(b);
          });

          ownedSetNames.forEach((setName) => {
            const setDef = perkSets[setName];
            if (!setDef) return;

            const count = counts[setName] || 0;
            const totalPieces =
              (Array.isArray(setDef.pieces) && setDef.pieces.length) || 3;
            const isEligible = (count >= 2 && setDef.twoPiece) || count >= 3;
            const isActive = activeFamilies.includes(setName);
            const weight = combatEngine
              ? combatEngine.getSetRarityWeight(setName)
              : 0;

            const card = document.createElement("div");
            card.className = `pause-set-card ${isActive ? "set-active" : "set-inactive"}`;

            let pipsHtml = '<div class="pause-set-pips">';
            for (let i = 1; i <= totalPieces; i++) {
              const isFilled = i <= count;
              const pieceId =
                Array.isArray(setDef.pieces) && setDef.pieces[i - 1]
                  ? setDef.pieces[i - 1]
                  : null;
              const piecePerk =
                pieceId && typeof PERKS_CATALOG !== "undefined"
                  ? PERKS_CATALOG[pieceId]
                  : null;
              const tier =
                piecePerk && piecePerk.tier
                  ? piecePerk.tier.toLowerCase()
                  : setDef.rarity
                    ? setDef.rarity.toLowerCase()
                    : i === 1
                      ? "common"
                      : i === 2
                        ? "rare"
                        : i === 3
                          ? "epic"
                          : "legendary";
              const pipClasses = [
                "pause-set-pip",
                `pip-tier-${tier}`,
                isFilled ? "pip-filled" : "",
              ]
                .filter(Boolean)
                .join(" ");
              pipsHtml += `<span class="${pipClasses}"></span>`;
            }
            pipsHtml += "</div>";

            let toggleBtnHtml = "";
            if (isEligible) {
              toggleBtnHtml = `<button type="button" class="btn-toggle-set pause-set-status-badge ${isActive ? "btn-set-active status-active" : "status-inactive"}" data-set="${escapeHtml(setName)}">${isActive ? "ACTIVE" : "INACTIVE"}</button>`;
            } else {
              toggleBtnHtml = `<span class="pause-set-status-badge status-inactive">INCOMPLETE</span>`;
            }

            const twoDesc =
              setDef.twoPieceDesc ||
              (setDef.twoPiece && setDef.twoPiece.desc) ||
              "";
            const threeDesc =
              setDef.threePieceDesc ||
              (setDef.threePiece && setDef.threePiece.desc) ||
              "";

            let descHtml = '<div class="pause-set-desc">';
            if (twoDesc) {
              const isTwoActive = isActive && count >= 2;
              descHtml += `<div class="${isTwoActive ? "synergy-active" : "synergy-inactive"}">2pc: ${escapeHtml(twoDesc)}</div>`;
            }
            if (threeDesc) {
              const isThreeActive = isActive && count >= 3;
              descHtml += `<div class="${isThreeActive ? "synergy-active" : "synergy-inactive"}">3pc: ${escapeHtml(threeDesc)}</div>`;
            }
            descHtml += "</div>";

            card.innerHTML = `
            <div class="pause-set-header">
              <div class="pause-set-title-wrap">
                <span class="pause-set-name">${escapeHtml(setDef.name)}</span>
                <span class="pause-set-weight-badge">★ ${weight}</span>
              </div>
              <div class="pause-set-controls">
                ${pipsHtml}
                ${toggleBtnHtml}
              </div>
            </div>
            ${descHtml}
          `;

            let synergyTooltipRows = "";
            if (twoDesc) {
              const twoStatus =
                count >= 2 ? (isActive ? "ACTIVE" : "INACTIVE") : `${count}/2`;
              synergyTooltipRows += `<div class="tooltip-row"><strong>2pc Synergy</strong>: [${twoStatus}] ${escapeHtml(twoDesc)}</div>`;
            }
            if (threeDesc) {
              const threeStatus =
                count >= 3 ? (isActive ? "ACTIVE" : "INACTIVE") : `${count}/3`;
              synergyTooltipRows += `<div class="tooltip-row"><strong>3pc Synergy</strong>: [${threeStatus}] ${escapeHtml(threeDesc)}</div>`;
            }

            function attachSynergyTooltip(targetEl) {
              if (!targetEl) return;
              let tooltipTimer = null;
              let tooltipEl = null;

              targetEl.addEventListener("mouseenter", () => {
                tooltipTimer = setTimeout(() => {
                  if (document.querySelector(".pause-set-weight-tooltip")) return;
                  tooltipEl = document.createElement("div");
                  tooltipEl.className = "pause-set-weight-tooltip";
                  tooltipEl.innerHTML = `
                    <div class="tooltip-title">${escapeHtml(setDef.name)} (Weight: ★ ${weight})</div>
                    ${synergyTooltipRows}
                    <div class="tooltip-hint">Higher weight prioritizes set pieces during perk drafting.</div>
                  `;
                  document.body.appendChild(tooltipEl);
                  const bRect = targetEl.getBoundingClientRect();
                  tooltipEl.style.position = "fixed";
                  tooltipEl.style.zIndex = "99999";
                  tooltipEl.style.left = `${Math.min(window.innerWidth - 300, Math.max(10, bRect.left - 40))}px`;
                  tooltipEl.style.top = `${Math.max(10, bRect.top - tooltipEl.offsetHeight - 8)}px`;
                }, 50);
              });

              targetEl.addEventListener("mouseleave", () => {
                if (tooltipTimer) {
                  clearTimeout(tooltipTimer);
                  tooltipTimer = null;
                }
                const existing = document.querySelectorAll(
                  ".pause-set-weight-tooltip",
                );
                existing.forEach((el) => el.remove());
                tooltipEl = null;
              });
            }

            attachSynergyTooltip(card.querySelector(".pause-set-header"));
            attachSynergyTooltip(card.querySelector(".pause-set-status-badge"));
            attachSynergyTooltip(card.querySelector(".pause-set-weight-badge"));

            dom.pausePerkSetsList.appendChild(card);
          });
        }
      }

      if (dom.pausePlayerPerksList) {
        dom.pausePlayerPerksList.innerHTML = "";
        const catalog =
          typeof PERKS_CATALOG !== "undefined" ? PERKS_CATALOG : {};
        const owned = player.ownedPerks || [];

        if (owned.length === 0) {
          const emptyEl = document.createElement("div");
          emptyEl.className = "intel-perks-empty";
          emptyEl.textContent =
            "No perks drafted yet. Win hallway encounters to select and draft combat perks.";
          dom.pausePlayerPerksList.appendChild(emptyEl);
        } else {
          owned.forEach((perkId) => {
            const perk = catalog[perkId] || {
              name: perkId,
              tier: "COMMON",
              desc: "",
            };
            const perkRow = document.createElement("div");
            const tierStr = (perk.tier || "COMMON").toLowerCase();
            const tierUpper = (perk.tier || "COMMON").toUpperCase();
            perkRow.className = `intel-perk-item tier-${tierUpper}`;
            perkRow.innerHTML = `
            <div class="intel-perk-top">
              <span class="intel-perk-title"><span class="pause-perk-tier-pill tier-${tierStr}">[${tierUpper}]</span>${escapeHtml(cleanPerkName(perk.name))}</span>
              <span class="intel-perk-tier">${escapeHtml(tierUpper)}</span>
            </div>
            <div class="intel-perk-desc">${escapeHtml(perk.desc || "")}</div>
          `;
            dom.pausePlayerPerksList.appendChild(perkRow);
          });
        }
      }

      if (enemy) {
        if (dom.pauseEnemyName) dom.pauseEnemyName.textContent = enemy.name;
        if (dom.pauseEnemyTierBadge)
          dom.pauseEnemyTierBadge.textContent = enemy.tier || "EASY";

        if (enemy.currentIntent) {
          const intentMeta = getIntentVisualMeta(enemy.currentIntent);
          if (dom.pauseIntentPill) {
            dom.pauseIntentPill.className = `intel-intent-pill intent-${intentMeta.tier}`;
            dom.pauseIntentPill.textContent =
              enemy.currentIntent.type || "ATTACK";
          }
          if (dom.pauseIntentName)
            dom.pauseIntentName.textContent =
              enemy.currentIntent.label || "Action";
          if (dom.pauseIntentDesc)
            dom.pauseIntentDesc.textContent =
              enemy.currentIntent.desc || "Executes standard maneuver.";
        }

        const catalog =
          typeof ENEMIES_CATALOG !== "undefined" ? ENEMIES_CATALOG : {};
        const catalogEntry = catalog[enemy.id] || null;

        if (dom.pauseEnemyAbilitiesList) {
          dom.pauseEnemyAbilitiesList.innerHTML = "";
          const intents =
            (catalogEntry && catalogEntry.intents) || enemy.intentsPool || [];
          intents.forEach((it) => {
            const row = document.createElement("div");
            row.className = "intel-ability-item";
            let typeClass = "type-attack";
            if (it.type.includes("SHIELD")) {
              typeClass = "type-shield";
            } else if (it.type.includes("DEBUFF")) {
              typeClass = "type-debuff";
            }
            row.innerHTML = `
            <div class="intel-ability-top">
              <span class="intel-ability-type-tag ${typeClass}">${it.type}</span>
              <span class="intel-ability-name">${escapeHtml(it.label)}</span>
            </div>
            <div class="intel-ability-desc">${escapeHtml(it.desc || "")}</div>
          `;
            dom.pauseEnemyAbilitiesList.appendChild(row);
          });
        }

        if (dom.pauseBlunderText) {
          const totalRate = Math.round(
            (combatEngine && combatEngine.calculateEnemyBlunderChance
              ? combatEngine.calculateEnemyBlunderChance()
              : combatEngine && combatEngine.getEnemyBlunderChance
                ? combatEngine.getEnemyBlunderChance()
                : 0.04) * 100,
          );
          dom.pauseBlunderText.innerHTML = `Blunder Vulnerability: <span class="blunder-metric-pill">${totalRate}%</span>`;
        }
      }
    }

    function escapeHtml(str) {
      const div = document.createElement("div");
      div.textContent = str;
      return div.innerHTML;
    }

    function addCombatLogEntry(msg) {
      if (
        typeof window !== "undefined" &&
        window.Mathinik?.UI?.CombatLogController
      ) {
        return window.Mathinik.UI.CombatLogController.addEntry(msg);
      }
    }

    function triggerPlayerHealBurst() {
      if (
        document.body.classList.contains("vfx-off") ||
        document.body.classList.contains("perf-low")
      ) {
        return;
      }
      const slot =
        dom.playerAvatarSlot ||
        (dom.playerFighterPod
          ? dom.playerFighterPod.querySelector(".fighter-avatar-wrapper")
          : null);
      if (!slot) return;

      const overlay = document.createElement("div");
      overlay.className = "heal-burst-overlay";
      overlay.innerHTML = `
      <svg class="heal-burst-svg" viewBox="0 0 100 100" fill="none">
        <path d="M42 15 H58 V42 H85 V58 H58 V85 H42 V58 H15 V42 H42 Z" fill="#10b981" fill-opacity="0.85"/>
        <circle cx="25" cy="25" r="4" fill="#6ee7b7"/>
        <circle cx="75" cy="25" r="3" fill="#6ee7b7"/>
        <circle cx="20" cy="75" r="3" fill="#a7f3d0"/>
        <circle cx="80" cy="75" r="4" fill="#a7f3d0"/>
        <path d="M50 5 L52 20 L50 35 L48 20 Z" fill="#34d399"/>
        <path d="M95 50 L80 52 L65 50 L80 48 Z" fill="#34d399"/>
        <path d="M50 95 L48 80 L50 65 L52 80 Z" fill="#34d399"/>
        <path d="M5 50 L20 48 L35 50 L20 52 Z" fill="#34d399"/>
      </svg>
    `;
      slot.appendChild(overlay);

      const pacing = (combatEngine && combatEngine.animationPacing) || "normal";
      const duration = pacing === "reduced" ? 300 : 550;
      setTimeout(() => {
        overlay.remove();
      }, duration);
    }

    function spawnDamageNumber(val, isCrit, targetSide, type, delay = 0) {
      if (delay && delay > 0) {
        setTimeout(() => {
          spawnDamageNumber(val, isCrit, targetSide, type, 0);
        }, delay);
        return;
      }
      const card = targetSide === "enemy" ? dom.enemyCard : dom.playerCard;
      const floatEl = document.createElement("div");
      floatEl.className = "floating-dmg-text";

      const isHeal = String(val).startsWith("+") || type === "HEAL";
      if (isHeal) {
        floatEl.classList.add("heal");
        floatEl.textContent = String(val).startsWith("+") ? val : `+${val}`;
        triggerScreenAura("glow-green");
        if (targetSide === "player") {
          triggerPlayerHealBurst();
        }
      } else if (val === "MISS" || val === "TIMEOUT") {
        floatEl.classList.add("miss");
        floatEl.textContent = val;
        triggerScreenAura("glow-light-red");
      } else if (val === "DODGE!") {
        floatEl.classList.add("dodge");
        floatEl.textContent = val;
      } else {
        floatEl.textContent = isCrit ? `CRIT! -${val}` : `-${val}`;
        if (isCrit) {
          floatEl.classList.add("crit");
        } else {
          floatEl.classList.add("normal");
        }
      }
      if (type) {
        floatEl.setAttribute("data-damage-type", type);
        if (type === "TRUE") {
          floatEl.classList.add("dmg-true");
        } else if (type === "PHYSICAL") {
          floatEl.classList.add("dmg-physical");
        } else if (type === "MAGIC") {
          floatEl.classList.add("dmg-magic");
        } else if (type === "HEAL") {
          floatEl.classList.add("dmg-heal");
        } else if (type === "BURN") {
          floatEl.classList.add("dmg-burn");
        } else if (type === "BLEED") {
          floatEl.classList.add("dmg-bleed");
        } else if (type === "POISON") {
          floatEl.classList.add("dmg-poison");
        }
      }

      const isBoss =
        targetSide === "enemy" &&
        combatEngine &&
        combatEngine.enemy &&
        (combatEngine.enemy.isBoss ||
          combatEngine.enemy.tier === "BOSS" ||
          combatEngine.enemy.isMiniBoss);
      const vBias = isBoss ? 0.22 : 0.3;

      const rect = card.getBoundingClientRect();
      floatEl.style.left = `${rect.left + rect.width * 0.4}px`;
      floatEl.style.top = `${rect.top + rect.height * vBias}px`;

      document.body.appendChild(floatEl);

      if (targetSide === "enemy") {
        if (val !== "MISS" && val !== "TIMEOUT") {
          dom.enemyCard.classList.add("hit-flash");
          triggerScreenAura(isCrit ? "glow-gold" : "glow-green");
          setTimeout(() => {
            dom.enemyCard.classList.remove("hit-flash");
          }, 350);
        }
      } else {
        if (val !== "DODGE!" && !isHeal) {
          dom.container.classList.add("shake-effect");
          triggerScreenAura(isCrit ? "glow-near-black" : "glow-dark-red");
          setTimeout(() => {
            dom.container.classList.remove("shake-effect");
          }, 300);
        }
      }

      setTimeout(() => {
        floatEl.remove();
      }, 800);
    }

    function handleStatusTick(data) {
      if (sfx && typeof sfx.playTick === "function") {
        sfx.playTick();
      }
      const targetSide =
        data.targetSide || (data.target === "enemy" ? "enemy" : "player");
      const targetSlot =
        targetSide === "enemy" ? dom.enemyAvatarSlot : dom.playerAvatarSlot;
      const targetCard =
        targetSide === "enemy" ? dom.enemyCard : dom.playerCard;

      if (
        targetSlot &&
        typeof GeometryFactory !== "undefined" &&
        GeometryFactory.renderDotBurstSvg
      ) {
        const burstHtml = GeometryFactory.renderDotBurstSvg(data.type, 90);
        if (burstHtml) {
          const burstEl = document.createElement("div");
          burstEl.className = "dot-burst-overlay";
          burstEl.innerHTML = burstHtml;
          targetSlot.style.position = "relative";
          targetSlot.appendChild(burstEl);
          setTimeout(() => burstEl.remove(), 650);
        }
      }

      if (targetSlot) {
        const flinchClass =
          targetSide === "enemy"
            ? "character-flinch-enemy-light"
            : "character-flinch-player-light";
        targetSlot.classList.remove(
          "character-flinch-enemy-light",
          "character-flinch-player-light",
        );
        void targetSlot.offsetWidth;
        targetSlot.classList.add(flinchClass);
        setTimeout(() => {
          if (targetSlot) targetSlot.classList.remove(flinchClass);
        }, 260);
      }

      const dotType = data.type;
      const dotClass = `dot-${dotType.toLowerCase()}`;
      const floatEl = document.createElement("div");
      floatEl.className = `floating-dmg-text ${dotClass}`;
      floatEl.textContent = `-${data.damage} ${dotType}`;

      if (targetCard) {
        const rect = targetCard.getBoundingClientRect();
        floatEl.style.left = `${rect.left + rect.width * 0.4}px`;
        floatEl.style.top = `${rect.top + rect.height * 0.3}px`;
      }
      document.body.appendChild(floatEl);
      setTimeout(() => floatEl.remove(), 800);

      const auraMap = {
        BURN: "glow-gold",
        BLEED: "glow-dark-red",
        POISON: "glow-green",
      };
      const aura = auraMap[dotType];
      if (aura) triggerScreenAura(aura);
    }

    function renderEntityStatuses(statuses, target) {
      if (!isEngineBootstrapped) return;
      if (
        typeof window !== "undefined" &&
        window.Mathinik?.UI?.StatusTrayController
      ) {
        return window.Mathinik.UI.StatusTrayController.render(
          statuses,
          target,
          dom,
        );
      }
    }

    function handleRoundTransition(done) {
      if (dom.problemPromptBox) {
        dom.problemPromptBox.classList.remove("defeat-mode");
      }
      if (sfx && typeof sfx.resetBgmTempo === "function") {
        sfx.resetBgmTempo();
      }
      updateGhostPacingHud();
      if (dom.spellLane) {
        dom.spellLane.replaceChildren();
      }
      const isAnimOff =
        document.body.classList.contains("pacing-snappy") ||
        document.body.classList.contains("anim-off");
      const isAnimReduced =
        document.body.classList.contains("pacing-standard") ||
        document.body.classList.contains("anim-reduced");

      if (isAnimOff) {
        if (dom.problemPromptBox) {
          dom.problemPromptBox.classList.remove("corridor-mode");
        }
        done();
        return;
      }

      if (dom.problemPromptBox) {
        dom.problemPromptBox.classList.add("corridor-mode");
      }

      if (dom.playerBubble) {
        dom.playerBubble.classList.remove("visible");
        dom.playerBubble.classList.add("hidden");
      }
      if (dom.enemyBubble) {
        dom.enemyBubble.classList.remove("visible");
        dom.enemyBubble.classList.add("hidden");
      }
      document
        .querySelectorAll(".death-dust-particle")
        .forEach((p) => p.remove());

      const playerSlot =
        dom.playerAvatarSlot ||
        (dom.playerFighterPod
          ? dom.playerFighterPod.querySelector(".fighter-avatar-wrapper")
          : null);
      if (playerSlot) {
        playerSlot.classList.remove(
          "fighter-defeat-collapse",
          "player-collapse",
        );
      }

      if (dom.equationEquals) {
        dom.equationEquals.style.display = "none";
      }

      if (isAnimReduced) {
        if (dom.enemyFighterPod) {
          dom.enemyFighterPod.classList.add("enemy-defeated-exit");
        }
        setTimeout(() => {
          if (dom.enemyFighterPod) {
            dom.enemyFighterPod.classList.remove("enemy-defeated-exit");
            dom.enemyFighterPod.style.opacity = "0";
          }
          if (dom.problemDisplay) {
            dom.problemDisplay.textContent = "TRAVERSING CORRIDOR...";
          }
          if (dom.equationEquals) {
            dom.equationEquals.style.display = "none";
          }
          done();
          if (dom.enemyFighterPod) {
            const newEnemySlot =
              dom.enemyAvatarSlot ||
              dom.enemyFighterPod.querySelector(".fighter-avatar-wrapper");
            if (newEnemySlot) {
              newEnemySlot.classList.remove(
                "fighter-defeat-collapse",
                "enemy-collapse",
              );
            }
            dom.enemyFighterPod.style.opacity = "";
            dom.enemyFighterPod.classList.add("enemy-entering");
            setTimeout(() => {
              if (dom.enemyFighterPod) {
                dom.enemyFighterPod.classList.remove("enemy-entering");
              }
            }, 350);
          }
        }, 200);
        return;
      }

      if (dom.enemyFighterPod) {
        dom.enemyFighterPod.classList.add("enemy-defeated-exit");
      }

      setTimeout(() => {
        if (dom.enemyFighterPod) {
          dom.enemyFighterPod.classList.remove("enemy-defeated-exit");
          dom.enemyFighterPod.style.opacity = "0";
        }
        if (dom.hallwayDuelStage) {
          dom.hallwayDuelStage.classList.add("hallway-traveling");
        }
        if (dom.playerAvatarSlot) {
          dom.playerAvatarSlot.classList.add("player-walking");
        }
        if (dom.problemDisplay) {
          dom.problemDisplay.textContent = "TRAVERSING CORRIDOR...";
        }
        if (dom.equationEquals) {
          dom.equationEquals.style.display = "none";
        }

        setTimeout(() => {
          if (dom.hallwayDuelStage) {
            dom.hallwayDuelStage.classList.remove("hallway-traveling");
          }
          if (dom.playerAvatarSlot) {
            dom.playerAvatarSlot.classList.remove("player-walking");
          }
          if (dom.enemyFighterPod) {
            const newEnemySlot =
              dom.enemyAvatarSlot ||
              dom.enemyFighterPod.querySelector(".fighter-avatar-wrapper");
            if (newEnemySlot) {
              newEnemySlot.classList.remove(
                "fighter-defeat-collapse",
                "enemy-collapse",
              );
            }
            dom.enemyFighterPod.style.opacity = "";
            dom.enemyFighterPod.classList.add("enemy-entering");
          }
          done();

          setTimeout(() => {
            if (dom.enemyFighterPod) {
              dom.enemyFighterPod.classList.remove("enemy-entering");
            }
          }, 550);
        }, 900);
      }, 300);
    }

    function updateRelicsShelf() {
      const ownedRelics =
        combatEngine && combatEngine.player && combatEngine.player.relics
          ? combatEngine.player.relics
          : [];
      const catalog =
        typeof RELICS_CATALOG !== "undefined" ? RELICS_CATALOG : {};

      if (dom.pausePlayerRelicsList) {
        dom.pausePlayerRelicsList.innerHTML = "";
        if (ownedRelics.length === 0) {
          const empty = document.createElement("div");
          empty.className = "pause-relics-empty";
          empty.textContent = "No Academic Titan Relics obtained.";
          dom.pausePlayerRelicsList.appendChild(empty);
        } else {
          ownedRelics.forEach((relicId) => {
            const relic = catalog[relicId];
            if (!relic) return;
            const card = document.createElement("div");
            card.className = "pause-relic-card";
            const iconSvg =
              typeof getRelicIconSvg !== "undefined"
                ? getRelicIconSvg(relic.id, 24, "#facc15")
                : `<span class="relic-chip-icon">◈</span>`;
            card.innerHTML = `
            <div class="pause-relic-header">
              <div class="pause-relic-icon-wrap">${iconSvg}</div>
              <div class="pause-relic-titles">
                <div class="pause-relic-name">${escapeHtml(relic.name)}</div>
                <div class="pause-relic-realm">${escapeHtml(relic.realm)} • Round ${relic.round} Academic Titan</div>
              </div>
            </div>
            <div class="pause-relic-desc">${escapeHtml(relic.desc)}</div>
            ${relic.lore ? `<div class="pause-relic-lore">${escapeHtml(relic.lore)}</div>` : ""}
          `;
            dom.pausePlayerRelicsList.appendChild(card);
          });
        }
      }
    }

    function handleRelicAcquired(relicData, done) {
      activeRelicDoneCallback = done;
      updateRelicsShelf();
      if (!dom.relicAwardModal) {
        if (done) done();
        return;
      }
      if (dom.relicAwardTitle) dom.relicAwardTitle.textContent = relicData.name;
      if (dom.relicAwardDesc) dom.relicAwardDesc.textContent = relicData.desc;
      if (dom.relicAwardLore)
        dom.relicAwardLore.textContent = relicData.lore || "";
      if (dom.relicAwardIconBox) {
        if (typeof getRelicIconSvg !== "undefined") {
          dom.relicAwardIconBox.innerHTML = getRelicIconSvg(
            relicData.id,
            44,
            "#facc15",
          );
        } else if (typeof GeometryFactory !== "undefined") {
          dom.relicAwardIconBox.innerHTML = GeometryFactory.getEmblemSvg(
            relicData.icon || "STAR",
            44,
            "#facc15",
          );
        }
      }
      openModal(dom.relicAwardModal);
      dom.relicAwardModal.classList.remove("hidden");
      if (dom.btnClaimRelic) {
        setTimeout(() => {
          if (dom.btnClaimRelic) dom.btnClaimRelic.focus();
        }, 50);
      }
    }

    if (dom.btnClaimRelic) {
      dom.btnClaimRelic.addEventListener("click", () => {
        if (dom.relicAwardModal) {
          closeModal(dom.relicAwardModal);
          dom.relicAwardModal.classList.add("hidden");
        }
        if (activeRelicDoneCallback) {
          const cb = activeRelicDoneCallback;
          activeRelicDoneCallback = null;
          cb();
        }
      });
    }

    function handleGraduatePrompt(data, done) {
      if (isTutorial) {
        try {
          localStorage.setItem("mathinik_tutorial_completed", "true");
        } catch (e) {}
        window.location.href = "/briefing";
        return;
      }
      if (sfx && typeof sfx.resetBgmTempo === "function") {
        sfx.resetBgmTempo();
      }
      checkAndSavePbSplits();
      updateGhostPacingHud();
      activeGraduateDoneCallback = done;

      const elapsedSec = (combatEngine && combatEngine.elapsedTime) || 0;
      const finalTimeStr = formatTime(elapsedSec);
      const totalQ =
        (combatEngine &&
          combatEngine.player &&
          combatEngine.player.totalQuestions) ||
        0;
      const correctA =
        (combatEngine &&
          combatEngine.player &&
          combatEngine.player.correctAnswers) ||
        0;
      const accuracyRate =
        totalQ > 0 ? Math.round((correctA / totalQ) * 100) : 100;
      const fastSolvesCount =
        (combatEngine &&
          combatEngine.player &&
          combatEngine.player.fastSolvesCount) ||
        0;

      const runSummary = {
        major:
          (combatEngine && combatEngine.player && combatEngine.player.major) ||
          config.major ||
          "CRAM",
        playerName:
          (combatEngine && combatEngine.player && combatEngine.player.name) ||
          config.player_name ||
          "Student",
        realm:
          (combatEngine && combatEngine.realm) || config.realm || "OVERWORLD",
        difficulty:
          (combatEngine && combatEngine.difficulty) ||
          config.difficulty ||
          "medium",
        roundsCleared: 30,
        totalTime: finalTimeStr,
        outcome: "VICTORY",
        causeOfDeath: "Thesis Defended (Valedictorian)",
        accuracy: accuracyRate,
        fastSolves: fastSolvesCount,
        totalSolves: correctA,
        operationStats:
          combatEngine && typeof combatEngine.getOperationSummary === "function"
            ? combatEngine.getOperationSummary()
            : {},
        ownedPerks:
          (combatEngine &&
            combatEngine.player &&
            combatEngine.player.ownedPerks) ||
          [],
        diagnostics: (combatEngine && combatEngine.runDiagnostics) || {},
        splits: (combatEngine && combatEngine.splits) || [],
      };

      const SM =
        (typeof window !== "undefined" &&
          window.Mathinik &&
          window.Mathinik.Core &&
          window.Mathinik.Core.StorageManager) ||
        (typeof StorageManager !== "undefined" ? StorageManager : null);

      if (SM && typeof SM.setCompletedRun === "function") {
        SM.setCompletedRun(runSummary);
      } else if (typeof sessionStorage !== "undefined") {
        try {
          sessionStorage.setItem(
            "mathinik_completed_run",
            JSON.stringify(runSummary),
          );
        } catch (e) {}
      }

      if (
        window.Mathinik &&
        window.Mathinik.UI &&
        window.Mathinik.UI.ModalManager &&
        dom.compactEndModal
      ) {
        window.Mathinik.UI.ModalManager.renderCompactPostBattle(
          dom.compactEndModal,
          {
            isVictory: true,
            roundsCleared: 30,
            finalTime: finalTimeStr,
            causeOfDeath: "Thesis Defended",
            runSummary: runSummary,
            onContinueEndless: () => {
              if (activeGraduateDoneCallback) {
                const cb = activeGraduateDoneCallback;
                activeGraduateDoneCallback = null;
                cb("CONTINUE");
              }
              updateGhostPacingHud();
            },
          },
        );
        openModal(dom.compactEndModal);
        return;
      }

      if (dom.graduateModal) {
        dom.graduateModal.classList.remove("hidden");
      } else if (done) {
        done("GRADUATE");
      }
    }

    if (dom.btnGraduateHonors) {
      dom.btnGraduateHonors.addEventListener("click", () => {
        checkAndSavePbSplits();
        if (dom.graduateModal) dom.graduateModal.classList.add("hidden");
        if (activeGraduateDoneCallback) {
          const cb = activeGraduateDoneCallback;
          activeGraduateDoneCallback = null;
          cb("GRADUATE");
        }
      });
    }

    if (dom.btnGraduateStudies) {
      dom.btnGraduateStudies.addEventListener("click", () => {
        if (dom.graduateModal) dom.graduateModal.classList.add("hidden");
        if (activeGraduateDoneCallback) {
          const cb = activeGraduateDoneCallback;
          activeGraduateDoneCallback = null;
          cb("CONTINUE");
        }
        updateGhostPacingHud();
      });
    }

    function handleDraftPrompt(
      initialDraftChoices,
      quotaOrCallback,
      maybeCallback,
    ) {
      if (sfx && typeof sfx.resetBgmTempo === "function") {
        sfx.resetBgmTempo();
      }
      let quota = 1;
      let callback = null;
      if (typeof quotaOrCallback === "function") {
        quota = 1;
        callback = quotaOrCallback;
      } else {
        quota = typeof quotaOrCallback === "number" ? quotaOrCallback : 1;
        callback = maybeCallback;
      }

      if (!initialDraftChoices || initialDraftChoices.length === 0) {
        if (callback) callback([]);
        return;
      }
      currentDraftCallback = callback;

      const ownedPerks =
        combatEngine && combatEngine.player && combatEngine.player.ownedPerks
          ? combatEngine.player.ownedPerks
          : [];
      const setCounts =
        typeof PerkDraftingManager !== "undefined" &&
        PerkDraftingManager.getSetCounts
          ? PerkDraftingManager.getSetCounts(ownedPerks)
          : {};

      const maxShuffles =
        combatEngine &&
        typeof combatEngine.hasPerk === "function" &&
        combatEngine.hasPerk("rare_add_drop_petition")
          ? 3
          : 2;
      let remainingShuffles = maxShuffles;

      let currentDraft = [...initialDraftChoices];
      const seenDraftPerkIds = new Set();
      currentDraft.forEach((p) => {
        if (p && p.id) seenDraftPerkIds.add(p.id);
      });

      let selectedBasket = [];

      const effectiveQuota = () => Math.min(quota, currentDraft.length);

      if (dom.draftModalTitle) {
        dom.draftModalTitle.textContent =
          quota > 1
            ? "HONOR SELECTION: DRAFT TWO PERKS"
            : "COURSE SELECTION: DRAFT A PERK";
      }
      if (dom.draftModalSubtitle) {
        dom.draftModalSubtitle.textContent =
          quota > 1
            ? "Honor Draft. Choose 2 syllabus upgrades to augment your build."
            : "Pass with honors. Choose 1 syllabus upgrade to augment your build.";
      }

      const btnToggleDesc = document.getElementById("btnDraftToggleDesc");
      let draftViewMode =
        localStorage.getItem("mathinik_draft_view_mode") || "DETAILED";
      function syncDraftViewModeUI() {
        if (!btnToggleDesc) return;
        const pills = btnToggleDesc.querySelectorAll(".draft-mode-pill");
        if (pills.length > 0) {
          pills.forEach((p) => {
            if (p.getAttribute("data-mode") === draftViewMode) {
              p.classList.add("active");
            } else {
              p.classList.remove("active");
            }
          });
        } else {
          btnToggleDesc.textContent = `VIEW: ${draftViewMode}`;
        }
      }
      if (btnToggleDesc) {
        syncDraftViewModeUI();
        btnToggleDesc.onclick = (e) => {
          const pill = e.target.closest(".draft-mode-pill");
          if (pill) {
            const targetMode = pill.getAttribute("data-mode");
            if (targetMode && targetMode !== draftViewMode) {
              draftViewMode = targetMode;
              localStorage.setItem("mathinik_draft_view_mode", draftViewMode);
              syncDraftViewModeUI();
              renderDraftCards(currentDraft);
            }
          } else {
            draftViewMode =
              draftViewMode === "DETAILED" ? "SIMPLE" : "DETAILED";
            localStorage.setItem("mathinik_draft_view_mode", draftViewMode);
            syncDraftViewModeUI();
            renderDraftCards(currentDraft);
          }
        };
      }

      function updateConfirmBtn() {
        const activeQuota = effectiveQuota();
        if (dom.draftBasketCount) {
          dom.draftBasketCount.textContent = selectedBasket.length;
        }
        if (dom.draftBasketQuota) {
          dom.draftBasketQuota.textContent = activeQuota;
        }
        if (dom.btnDraftConfirm) {
          const isReady = selectedBasket.length >= activeQuota;
          dom.btnDraftConfirm.disabled = !isReady;
          if (isReady) {
            dom.btnDraftConfirm.classList.add("ready-pulse");
          } else {
            dom.btnDraftConfirm.classList.remove("ready-pulse");
          }
        }
      }

      function updateShuffleBtn() {
        if (dom.draftShuffleCount) {
          dom.draftShuffleCount.textContent = remainingShuffles;
        }
        if (dom.btnDraftShuffle) {
          dom.btnDraftShuffle.disabled = remainingShuffles <= 0;
        }
      }

      function cleanupDraftListeners() {
        if (dom.btnDraftShuffle && draftShuffleClickHandler) {
          dom.btnDraftShuffle.removeEventListener(
            "click",
            draftShuffleClickHandler,
          );
          draftShuffleClickHandler = null;
        }
        if (dom.btnDraftConfirm && draftConfirmClickHandler) {
          dom.btnDraftConfirm.removeEventListener(
            "click",
            draftConfirmClickHandler,
          );
          draftConfirmClickHandler = null;
        }
      }

      function renderDraftCards(choices) {
        dom.draftChoicesGrid.innerHTML = "";
        if (choices.length >= 4) {
          dom.draftChoicesGrid.classList.add("cards-4");
        } else {
          dom.draftChoicesGrid.classList.remove("cards-4");
        }

        choices.forEach((perk) => {
          const card = document.createElement("div");
          const isSelected = selectedBasket.includes(perk.id);
          const playerMajor =
            (combatEngine &&
              combatEngine.player &&
              combatEngine.player.major) ||
            config.major;
          const isSameMajor = perk.major && perk.major === playerMajor;
          card.className = `perk-draft-card tier-${perk.tier}${isSelected ? " selected" : ""}${isSameMajor ? " same-major-recommended" : ""}${draftViewMode === "SIMPLE" ? " view-simple" : " view-detailed"}`;
          card.dataset.perkId = perk.id;

          const emblemSvg = assetResolver.render(
            "perks",
            perk.assetKey || "common_atk",
            56,
          );
          const count =
            perk.set && setCounts[perk.set] ? setCounts[perk.set] : 0;
          const setDef =
            perk.set && typeof PERK_SETS !== "undefined"
              ? PERK_SETS[perk.set]
              : null;
          const setPiecesCount =
            (setDef && Array.isArray(setDef.pieces) && setDef.pieces.length) ||
            3;
          const setTag = perk.set
            ? `<div class="perk-card-set">${setDef ? setDef.name : perk.set} (${count}/${setPiecesCount})</div>`
            : "";
          const capTag = perk.capNote
            ? `<div style="font-size:10px; font-weight:800; color:#f87171; margin-top:2px;">${escapeHtml(perk.capNote)}</div>`
            : "";
          const descContent =
            draftViewMode === "SIMPLE"
              ? (perk.simpleDesc ||
                (typeof PerkDraftingManager !== "undefined" &&
                typeof PerkDraftingManager.getSimpleDescription === "function"
                  ? PerkDraftingManager.getSimpleDescription(perk)
                  : perk.desc))
              : perk.desc;

          card.innerHTML = `
          <span class="draft-selected-badge">[SELECTED]</span>
          <div>${emblemSvg}</div>
          <div class="perk-card-title">${escapeHtml(cleanPerkName(perk.name))}</div>
          ${setTag}
          ${capTag}
          <div class="perk-card-desc">${descContent}</div>
        `;

          card.addEventListener("click", () => {
            const activeQuota = effectiveQuota();
            const idx = selectedBasket.indexOf(perk.id);
            if (idx !== -1) {
              selectedBasket.splice(idx, 1);
              card.classList.remove("selected");
              if (sfx && typeof sfx.playDraftSelect === "function") {
                sfx.playDraftSelect();
              }
            } else {
              if (selectedBasket.length < activeQuota) {
                selectedBasket.push(perk.id);
                card.classList.add("selected");
                if (sfx && typeof sfx.playDraftSelect === "function") {
                  sfx.playDraftSelect();
                }
              } else if (activeQuota === 1) {
                selectedBasket = [perk.id];
                const prev = dom.draftChoicesGrid.querySelectorAll(
                  ".perk-draft-card.selected",
                );
                prev.forEach((el) => el.classList.remove("selected"));
                card.classList.add("selected");
                if (sfx && typeof sfx.playDraftSelect === "function") {
                  sfx.playDraftSelect();
                }
              }
            }
            updateConfirmBtn();
          });

          dom.draftChoicesGrid.appendChild(card);
        });

        updateConfirmBtn();
        updateShuffleBtn();
      }

      cleanupDraftListeners();

      if (dom.btnDraftConfirm) {
        draftConfirmClickHandler = () => {
          const activeQuota = effectiveQuota();
          if (selectedBasket.length < activeQuota) return;
          if (sfx && typeof sfx.playDraftSelect === "function") {
            sfx.playDraftSelect();
          }
          cleanupDraftListeners();
          closeModal(dom.draftModal);
          if (currentDraftCallback) {
            const chosen = [...selectedBasket];
            currentDraftCallback = null;
            callback(chosen);
          }
        };
        dom.btnDraftConfirm.addEventListener("click", draftConfirmClickHandler);
      }

      if (dom.btnDraftShuffle) {
        draftShuffleClickHandler = () => {
          if (remainingShuffles <= 0) return;
          remainingShuffles -= 1;
          selectedBasket = [];
          updateConfirmBtn();
          if (sfx && typeof sfx.playReroll === "function") {
            sfx.playReroll();
          } else if (sfx && typeof sfx.playDraftSelect === "function") {
            sfx.playDraftSelect();
          }
          if (
            typeof PerkDraftingManager !== "undefined" &&
            typeof PerkDraftingManager.rerollDraftPool === "function"
          ) {
            currentDraft = PerkDraftingManager.rerollDraftPool(
              currentDraft,
              ownedPerks,
              Array.from(seenDraftPerkIds),
              combatEngine ? combatEngine.isEndlessMode : false,
              combatEngine ? combatEngine.player.major : null,
            );
            currentDraft.forEach((p) => {
              if (p && p.id) seenDraftPerkIds.add(p.id);
            });
          }
          renderDraftCards(currentDraft);
        };
        dom.btnDraftShuffle.addEventListener("click", draftShuffleClickHandler);
      }

      selectedBasket = [];
      updateConfirmBtn();
      renderDraftCards(currentDraft);
      openModal(dom.draftModal);
    }

    function cleanPerkName(rawName) {
      if (!rawName) return "";
      return rawName
        .replace(/^Graduate Thesis:\s*/i, "")
        .replace(/\s*\((Legendary|Epic|Rare|Common|Thesis)\)/gi, "")
        .trim();
    }

    function renderSyllabusMatrix(containerEl, ownedPerks) {
      if (!containerEl) return;
      containerEl.innerHTML = "";

      const owned = Array.isArray(ownedPerks) ? ownedPerks : [];
      const catalog =
        typeof PERKS_CATALOG !== "undefined"
          ? PERKS_CATALOG
          : typeof window !== "undefined" && window.PERKS_CATALOG
            ? window.PERKS_CATALOG
            : {};
      const perkSetsDef =
        typeof PERK_SETS !== "undefined"
          ? PERK_SETS
          : typeof window !== "undefined" && window.PERK_SETS
            ? window.PERK_SETS
            : {};

      const RARITY_COLORS = {
        THESIS: "#f43f5e",
        LEGENDARY: "#facc15",
        EPIC: "#c084fc",
        RARE: "#38bdf8",
        COMMON: "#94a3b8",
      };
      const MYSTERY_COLOR = "#1e293b";
      const FALLBACK_COLOR = "#94a3b8";

      const TIER_WEIGHTS = {
        THESIS: 5,
        LEGENDARY: 4,
        EPIC: 3,
        RARE: 2,
        COMMON: 1,
      };

      const ownedMap = new Map();
      const ownedIds = new Set();

      owned.forEach((item) => {
        if (item && typeof item === "object" && item.id) {
          const cat = catalog[item.id] || {};
          const isThesis =
            Boolean(item.isThesis || cat.isThesis) ||
            String(item.tier || cat.tier || "").toUpperCase() === "THESIS" ||
            String(item.id).startsWith("thesis_");
          const perkObj = {
            id: item.id,
            name: item.name || cat.name || item.id,
            tier: isThesis
              ? "THESIS"
              : String(item.tier || cat.tier || "COMMON").toUpperCase(),
            set: isThesis ? null : item.set || cat.set || null,
            isThesis: isThesis,
          };
          ownedMap.set(item.id, perkObj);
          ownedIds.add(item.id);
        } else if (item) {
          const id = String(item);
          const cat = catalog[id] || {};
          const isThesis =
            Boolean(cat.isThesis) ||
            String(cat.tier || "").toUpperCase() === "THESIS" ||
            id.startsWith("thesis_");
          const perkObj = {
            id: id,
            name: cat.name || id,
            tier: isThesis
              ? "THESIS"
              : String(cat.tier || "COMMON").toUpperCase(),
            set: isThesis ? null : cat.set || null,
            isThesis: isThesis,
          };
          ownedMap.set(id, perkObj);
          ownedIds.add(id);
        }
      });

      const CANONICAL_THESIS_IDS = [
        "thesis_mental_shortcut",
        "thesis_singularity_bleed",
        "thesis_chain_reaction",
        "thesis_quantum_supremacy",
        "thesis_peer_review",
        "thesis_asymptotic_mastery",
      ];

      const hasAnyThesis = CANONICAL_THESIS_IDS.some((tId) =>
        ownedIds.has(tId),
      );
      const thesisGridEl = document.createElement("div");
      thesisGridEl.className = hasAnyThesis
        ? "syllabus-thesis-grid syllabus-thesis-spotlight"
        : "syllabus-thesis-grid syllabus-thesis-spotlight unattained";

      CANONICAL_THESIS_IDS.forEach((thesisId) => {
        const cat = catalog[thesisId] || {};
        if (ownedIds.has(thesisId)) {
          const p = ownedMap.get(thesisId) || cat;
          const cleanName = cleanPerkName(p.name || cat.name || thesisId);
          const badge = document.createElement("span");
          badge.className = "badge badge-thesis";
          badge.textContent = cleanName;
          badge.title = p.name || cat.name || cleanName;
          thesisGridEl.appendChild(badge);
        } else {
          const placeholder = document.createElement("div");
          placeholder.className = "badge badge-mystery";
          placeholder.textContent = "[ ??? ]";
          placeholder.title = "Unacquired Thesis";
          thesisGridEl.appendChild(placeholder);
        }
      });

      Array.from(ownedMap.values()).forEach((p) => {
        if (p.tier === "THESIS" && !CANONICAL_THESIS_IDS.includes(p.id)) {
          const cleanName = cleanPerkName(p.name);
          const badge = document.createElement("span");
          badge.className = "badge badge-thesis";
          badge.textContent = cleanName;
          badge.title = p.name;
          thesisGridEl.appendChild(badge);
        }
      });

      containerEl.appendChild(thesisGridEl);

      const activeSetKeys = new Set();
      Array.from(ownedMap.values()).forEach((p) => {
        if (p.set && p.tier !== "THESIS") {
          activeSetKeys.add(p.set);
        }
      });

      const activeSetArray = Array.from(activeSetKeys);
      if (activeSetArray.length > 0) {
        const setsGridEl = document.createElement("div");
        setsGridEl.className =
          "syllabus-sets-grid syllabus-synergies-container";

        activeSetArray.sort((setA, setB) => {
          let countA = 0;
          let countB = 0;
          Object.keys(catalog).forEach((id) => {
            if (catalog[id].set === setA && ownedIds.has(id)) countA++;
            if (catalog[id].set === setB && ownedIds.has(id)) countB++;
          });
          if (countB !== countA) return countB - countA;
          return setA.localeCompare(setB);
        });

        activeSetArray.forEach((setKey) => {
          const clusterEl = document.createElement("div");
          clusterEl.className = "syllabus-set-cluster";

          const setDef = perkSetsDef[setKey];
          const setName = (
            setDef && setDef.name ? setDef.name : setKey
          ).toUpperCase();

          const canonicalPerks = Object.keys(catalog)
            .filter(
              (id) =>
                catalog[id].set === setKey && catalog[id].tier !== "THESIS",
            )
            .map((id) => ({
              id: id,
              name: catalog[id].name || id,
              tier: String(catalog[id].tier || "COMMON").toUpperCase(),
              set: setKey,
            }));

          Array.from(ownedMap.values()).forEach((op) => {
            if (
              op.set === setKey &&
              op.tier !== "THESIS" &&
              !canonicalPerks.some((cp) => cp.id === op.id)
            ) {
              canonicalPerks.push(op);
            }
          });

          canonicalPerks.sort((a, b) => {
            const wA = TIER_WEIGHTS[a.tier] || 1;
            const wB = TIER_WEIGHTS[b.tier] || 1;
            return wB - wA;
          });

          const totalPieces =
            (setDef && Array.isArray(setDef.pieces) && setDef.pieces.length) ||
            (setKey === "AVATAR" ? 7 : 3);
          const isWideSet = totalPieces > 3 || setKey === "AVATAR";

          if (isWideSet) {
            clusterEl.className =
              "syllabus-set-cluster syllabus-set-cluster-wide";
            clusterEl.style.gridColumn = "1 / -1";
            clusterEl.style.width = "100%";
          }

          while (canonicalPerks.length < totalPieces) {
            canonicalPerks.push({
              id: `placeholder_${setKey}_${canonicalPerks.length}`,
              name: "[ ??? ]",
              tier: "COMMON",
              set: setKey,
              isPlaceholder: true,
            });
          }
          if (canonicalPerks.length > totalPieces) {
            canonicalPerks.splice(totalPieces);
          }

          const ownedInSetCount = canonicalPerks.filter(
            (cp) => !cp.isPlaceholder && ownedIds.has(cp.id),
          ).length;

          const titleEl = document.createElement("div");
          titleEl.className = "set-cluster-title";
          titleEl.textContent = `${setName} (${ownedInSetCount}/${totalPieces})`;
          clusterEl.appendChild(titleEl);

          const cardsEl = document.createElement("div");
          cardsEl.className = "set-cluster-cards";
          if (isWideSet) {
            cardsEl.style.flexWrap = "wrap";
            cardsEl.style.justifyContent = "center";
          }

          canonicalPerks.forEach((perk, idx) => {
            const isSlotOwned = !perk.isPlaceholder && ownedIds.has(perk.id);

            if (idx > 0) {
              const prevPerk = canonicalPerks[idx - 1];
              const prevOwned =
                !prevPerk.isPlaceholder && ownedIds.has(prevPerk.id);
              const colorA = prevOwned
                ? RARITY_COLORS[prevPerk.tier] || FALLBACK_COLOR
                : MYSTERY_COLOR;
              const colorB = isSlotOwned
                ? RARITY_COLORS[perk.tier] || FALLBACK_COLOR
                : MYSTERY_COLOR;

              const linkEl = document.createElement("div");
              linkEl.className = "set-chain-link";
              linkEl.style.background = `linear-gradient(to right, ${colorA} 50%, ${colorB} 50%)`;
              cardsEl.appendChild(linkEl);
            }

            if (isSlotOwned) {
              const cleanName = cleanPerkName(perk.name);
              const chip = document.createElement("span");
              chip.className = `badge badge-${perk.tier.toLowerCase()}`;
              chip.textContent = cleanName;
              chip.title = perk.name;
              cardsEl.appendChild(chip);
            } else {
              const mysteryEl = document.createElement("div");
              mysteryEl.className = "badge badge-mystery";
              mysteryEl.textContent = "[ ??? ]";
              mysteryEl.title = "Unacquired Set Perk";
              cardsEl.appendChild(mysteryEl);
            }
          });

          clusterEl.appendChild(cardsEl);
          setsGridEl.appendChild(clusterEl);
        });

        containerEl.appendChild(setsGridEl);
      }

      const standalonePerks = Array.from(ownedMap.values())
        .filter((p) => p.tier !== "THESIS" && !p.set)
        .sort((a, b) => {
          const wA = TIER_WEIGHTS[a.tier] || 1;
          const wB = TIER_WEIGHTS[b.tier] || 1;
          return wB - wA;
        });

      if (standalonePerks.length > 0) {
        const standaloneContainer = document.createElement("div");
        standaloneContainer.className = "syllabus-standalone-container";
        standalonePerks.forEach((p) => {
          const cleanName = cleanPerkName(p.name);
          const chip = document.createElement("span");
          chip.className = `badge badge-${p.tier.toLowerCase()}`;
          chip.textContent = cleanName;
          chip.title = p.name;
          standaloneContainer.appendChild(chip);
        });
        containerEl.appendChild(standaloneContainer);
      }
    }

    if (typeof window !== "undefined") {
      window.cleanPerkName = cleanPerkName;
      window.renderSyllabusMatrix = renderSyllabusMatrix;
    }

    function checkAndSavePbSplits() {
      if (
        !combatEngine ||
        !combatEngine.roundSplitCumulativeThinkMs ||
        combatEngine.roundSplitCumulativeThinkMs.length < 30
      ) {
        return;
      }
      const splitsToSave = combatEngine.roundSplitCumulativeThinkMs.slice(
        0,
        30,
      );
      const currentFinal = splitsToSave[29];
      if (typeof currentFinal !== "number" || currentFinal <= 0) return;

      try {
        let shouldSave = false;
        const rawExisting = localStorage.getItem(pbKey);
        if (!rawExisting) {
          shouldSave = true;
        } else {
          const parsedExisting = JSON.parse(rawExisting);
          if (
            !Array.isArray(parsedExisting) ||
            parsedExisting.length < 30 ||
            typeof parsedExisting[29] !== "number" ||
            currentFinal < parsedExisting[29]
          ) {
            shouldSave = true;
          }
        }
        if (shouldSave) {
          localStorage.setItem(pbKey, JSON.stringify(splitsToSave));
          cachedPbSplits = splitsToSave;
        }
      } catch (e) {}
    }

    function updateGhostPacingHud() {
      if (!isEngineBootstrapped) return;
      const hudContainer =
        (dom && dom.hudPacingContainer) ||
        document.getElementById("hudPacingContainer");
      const hudDelta =
        (dom && dom.hudPacingDelta) ||
        document.getElementById("hudPacingDelta");
      if (!hudContainer || !hudDelta) return;

      const isPacingEnabled =
        window.settingsManager && window.settingsManager.ghostPacing;
      const isEndless =
        (combatEngine && combatEngine.isEndlessMode) ||
        (combatEngine && combatEngine.round > 30);

      if (!isPacingEnabled || isEndless) {
        hudContainer.classList.add("hidden");
        return;
      }

      hudContainer.classList.remove("hidden");

      if (!cachedPbSplits) {
        try {
          const rawPb = localStorage.getItem(pbKey);
          if (rawPb) {
            const parsed = JSON.parse(rawPb);
            if (Array.isArray(parsed) && parsed.length === 30) {
              cachedPbSplits = parsed;
            }
          }
        } catch (e) {}
      }

      if (!cachedPbSplits || cachedPbSplits.length === 0) {
        hudDelta.textContent = "—";
        hudDelta.className = "hud-pacing-value";
        return;
      }

      const currentRound = combatEngine
        ? combatEngine.currentRound !== undefined
          ? combatEngine.currentRound
          : combatEngine.round || 1
        : 1;
      const roundIdx = currentRound - 1;

      if (
        roundIdx < 0 ||
        roundIdx >= cachedPbSplits.length ||
        typeof cachedPbSplits[roundIdx] !== "number"
      ) {
        hudDelta.textContent = "—";
        hudDelta.className = "hud-pacing-value";
        return;
      }

      const currentMs = combatEngine
        ? combatEngine.currentCumulativeThinkMs !== undefined
          ? combatEngine.currentCumulativeThinkMs
          : combatEngine.runThinkMs || 0
        : 0;

      if (
        currentMs === 0 &&
        (!combatEngine ||
          !combatEngine.roundSplitCumulativeThinkMs ||
          combatEngine.roundSplitCumulativeThinkMs.length === 0)
      ) {
        hudDelta.textContent = "—";
        hudDelta.className = "hud-pacing-value";
        return;
      }

      const pbTargetMs = cachedPbSplits[roundIdx];
      const deltaMs = currentMs - pbTargetMs;
      const formatted = formatSplitDelta(deltaMs);

      hudDelta.textContent = formatted.text;
      hudDelta.className = formatted.className;

      hudDelta.classList.remove("delta-pulse");
      void hudDelta.offsetWidth;
      hudDelta.classList.add("delta-pulse");
    }

    if (typeof window !== "undefined") {
      window.updateGhostPacingHud = updateGhostPacingHud;
      window.checkAndSavePbSplits = checkAndSavePbSplits;
    }

    function showRunEndSummary(stats, outcome) {
      if (sfx && typeof sfx.resetBgmTempo === "function") {
        sfx.resetBgmTempo();
      }
      const roundVal =
        stats.round ||
        stats.floor ||
        (combatEngine ? combatEngine.round || combatEngine.floor : 1);
      if (roundVal >= 30) {
        checkAndSavePbSplits();
      }
      const maxCombo =
        stats.maxCombo !== undefined
          ? stats.maxCombo
          : combatEngine
            ? combatEngine.player.maxCombo
            : 0;
      const fastSolves =
        stats.fastSolves !== undefined
          ? stats.fastSolves
          : combatEngine
            ? combatEngine.player.fastSolvesCount
            : 0;
      const totalSolves =
        stats.totalSolves !== undefined
          ? stats.totalSolves
          : combatEngine
            ? combatEngine.player.totalSolvesCount
            : 0;

      const defTarget = dom.defeatRoundReached || dom.defeatFloorReached;
      if (defTarget) defTarget.textContent = roundVal;
      if (dom.defeatMaxCombo) dom.defeatMaxCombo.textContent = maxCombo;
      if (dom.defeatFastSolves) dom.defeatFastSolves.textContent = fastSolves;

      const fastRate =
        totalSolves > 0 ? Math.round((fastSolves / totalSolves) * 100) : 0;
      if (dom.defeatAccuracyRate) {
        dom.defeatAccuracyRate.textContent = `${fastRate}%`;
      }
      if (dom.defeatTotalSolvesCount) {
        dom.defeatTotalSolvesCount.textContent = `${totalSolves} problems solved`;
      }

      try {
        const lastRunData = {
          outcome: outcome || "DEFEAT",
          round: roundVal,
          maxCombo: maxCombo,
          fastSolves: fastSolves,
          totalSolves: totalSolves,
          accuracy: fastRate,
          major:
            combatEngine && combatEngine.player
              ? combatEngine.player.major
              : localStorage.getItem("mathinik_selected_major") || "CRAM",
          realm: combatEngine ? combatEngine.realm : "OVERWORLD",
          difficulty: combatEngine ? combatEngine.difficulty : "STANDARD",
          timestamp: Date.now(),
        };
        localStorage.setItem("mathinik_last_run", JSON.stringify(lastRunData));
        if (typeof sessionStorage !== "undefined") {
          sessionStorage.removeItem("mathinik_battle_session");
        }
      } catch (e) {}

      if (outcome === "GRADUATE") {
        if (dom.defeatModalTitle) {
          dom.defeatModalTitle.textContent = "HONORARY RETIREMENT";
          dom.defeatModalTitle.style.color = "var(--accent-gold)";
        }
        if (dom.defeatModalSubtitle) {
          dom.defeatModalSubtitle.textContent =
            "You have concluded your advanced graduate studies with emeritus distinction.";
        }
      } else if (outcome === "FORFEIT") {
        if (dom.defeatModalTitle) {
          dom.defeatModalTitle.textContent = "EXAM WITHDRAWAL";
          dom.defeatModalTitle.style.color = "var(--accent-gold)";
        }
        if (dom.defeatModalSubtitle) {
          dom.defeatModalSubtitle.textContent =
            "You have formally withdrawn from this examination session. Your performance has been logged to your academic transcript.";
        }
      } else {
        if (dom.defeatModalTitle) {
          dom.defeatModalTitle.textContent = "ACADEMIC PROBATION";
          dom.defeatModalTitle.style.color = "var(--accent-rose)";
        }
        if (dom.defeatModalSubtitle) {
          dom.defeatModalSubtitle.textContent =
            "You ran out of stamina before clearing the finals. Review syllabus and attempt examination again.";
        }
      }

      if (dom.combatStatsOverview) {
        if (dom.overviewPlayerName) {
          dom.overviewPlayerName.textContent =
            (window.BATTLE_CONFIG && window.BATTLE_CONFIG.player_name) ||
            (combatEngine && combatEngine.player && combatEngine.player.name) ||
            (dom.playerName ? dom.playerName.textContent : "Student");
        }
        if (dom.overviewEnemyName) {
          dom.overviewEnemyName.textContent =
            (combatEngine && combatEngine.enemy && combatEngine.enemy.name) ||
            (dom.enemyName ? dom.enemyName.textContent : "Opponent");
        }
        if (dom.overviewEnemyBadge) {
          dom.overviewEnemyBadge.textContent =
            (combatEngine && combatEngine.enemy && combatEngine.enemy.tier) ||
            "OPPONENT";
        }
        renderCombatStatsOverview(
          combatEngine ? combatEngine.player : null,
          combatEngine ? combatEngine.enemy : null,
          dom.overviewPlayerGrid,
          dom.overviewEnemyGrid,
        );
      }

      if (dom.defeatPerksContainer) {
        const owned =
          (combatEngine &&
            combatEngine.player &&
            combatEngine.player.ownedPerks) ||
          [];
        renderSyllabusMatrix(dom.defeatPerksContainer, owned);
      }

      const diagnostics = (combatEngine && combatEngine.runDiagnostics) || {};
      const diagTotalDmg = document.getElementById("diagTotalDmg");
      if (diagTotalDmg)
        diagTotalDmg.textContent = diagnostics.totalDmgDealt || 0;
      const diagPenDmg = document.getElementById("diagPenDmg");
      if (diagPenDmg) diagPenDmg.textContent = diagnostics.penDmgDealt || 0;
      const diagTrueDmg = document.getElementById("diagTrueDmg");
      if (diagTrueDmg) diagTrueDmg.textContent = diagnostics.trueDmgDealt || 0;
      const diagDotDmg = document.getElementById("diagDotDmg");
      if (diagDotDmg) diagDotDmg.textContent = diagnostics.dotDmgDealt || 0;
      const diagCcTurns = document.getElementById("diagCcTurns");
      if (diagCcTurns)
        diagCcTurns.textContent = `${diagnostics.ccTurnsApplied || 0}t`;

      const diagDmgTaken = document.getElementById("diagDmgTaken");
      if (diagDmgTaken) diagDmgTaken.textContent = diagnostics.damageTaken || 0;
      const diagMitigatedDmg = document.getElementById("diagMitigatedDmg");
      if (diagMitigatedDmg)
        diagMitigatedDmg.textContent = diagnostics.mitigatedDmg || 0;
      const diagFastSolvesMetric = document.getElementById(
        "diagFastSolvesMetric",
      );
      if (diagFastSolvesMetric)
        diagFastSolvesMetric.textContent = diagnostics.fastSolves || 0;
      const diagAvgThinkTime = document.getElementById("diagAvgThinkTime");
      if (diagAvgThinkTime) {
        const thinkCount = diagnostics.thinkTimeCount || 0;
        const avgSec =
          thinkCount > 0
            ? (diagnostics.thinkTimeTotal / thinkCount / 1000).toFixed(1)
            : "0.0";
        diagAvgThinkTime.textContent = `${avgSec}s`;
      }
      const diagHighestStreak = document.getElementById("diagHighestStreak");
      if (diagHighestStreak)
        diagHighestStreak.textContent = diagnostics.highestStreak || 0;

      const defeatRunRound = document.getElementById("defeatRunRound");
      if (defeatRunRound) defeatRunRound.textContent = roundVal;
      const defeatRunSolves = document.getElementById("defeatRunSolves");
      if (defeatRunSolves) defeatRunSolves.textContent = totalSolves;
      const defeatRunScore = document.getElementById("defeatRunScore");
      if (defeatRunScore)
        defeatRunScore.textContent =
          (combatEngine && combatEngine.player && combatEngine.player.score) ||
          0;
      const overviewPlayerBadge = document.getElementById(
        "overviewPlayerBadge",
      );
      if (overviewPlayerBadge && combatEngine && combatEngine.player) {
        overviewPlayerBadge.textContent = combatEngine.player.major || "CRAM";
      }

      const runSummary = {
        major:
          combatEngine && combatEngine.player
            ? combatEngine.player.major
            : config.major || "CRAM",
        playerName:
          (combatEngine && combatEngine.player && combatEngine.player.name) ||
          config.player_name ||
          "Student",
        realm: combatEngine ? combatEngine.realm : config.realm || "OVERWORLD",
        difficulty:
          combatEngine ? combatEngine.difficulty : config.difficulty || "medium",
        roundsCleared: roundVal,
        roundReached: roundVal,
        totalTime: formatTime(
          (combatEngine && combatEngine.elapsedTime) || 0,
        ),
        outcome: outcome || "DEFEAT",
        causeOfDeath:
          (combatEngine && combatEngine.enemy && combatEngine.enemy.name) ||
          (outcome === "FORFEIT" ? "Exam Withdrawal" : "Academic Probation"),
        accuracy: fastRate,
        fastSolves: fastSolves,
        totalSolves: totalSolves,
        operationStats:
          combatEngine && typeof combatEngine.getOperationSummary === "function"
            ? combatEngine.getOperationSummary()
            : {},
        ownedPerks:
          (combatEngine &&
            combatEngine.player &&
            combatEngine.player.ownedPerks) ||
          [],
        diagnostics: (combatEngine && combatEngine.runDiagnostics) || {},
        splits: (combatEngine && combatEngine.splits) || [],
      };

      const SM =
        (typeof window !== "undefined" &&
          window.Mathinik &&
          window.Mathinik.Core &&
          window.Mathinik.Core.StorageManager) ||
        (typeof StorageManager !== "undefined" ? StorageManager : null);

      if (SM && typeof SM.setCompletedRun === "function") {
        SM.setCompletedRun(runSummary);
      } else if (typeof sessionStorage !== "undefined") {
        try {
          sessionStorage.setItem(
            "mathinik_completed_run",
            JSON.stringify(runSummary),
          );
        } catch (e) {}
      }
      if (SM && typeof SM.recordRun === "function") {
        SM.recordRun(runSummary);
      }

      if (
        window.Mathinik &&
        window.Mathinik.UI &&
        window.Mathinik.UI.ModalManager &&
        dom.compactEndModal
      ) {
        window.Mathinik.UI.ModalManager.renderCompactPostBattle(
          dom.compactEndModal,
          {
            isVictory: outcome === "VICTORY" || outcome === "GRADUATE",
            roundsCleared: roundVal,
            finalTime: formatTime(
              (combatEngine && combatEngine.elapsedTime) || 0,
            ),
            causeOfDeath: runSummary.causeOfDeath,
            runSummary: runSummary,
          },
        );
        openModal(dom.compactEndModal);

        let debriefAutoRedirectTimer = null;
        const redirectToDebrief = () => {
          if (debriefAutoRedirectTimer) {
            clearTimeout(debriefAutoRedirectTimer);
            debriefAutoRedirectTimer = null;
          }
          if (typeof window !== "undefined") {
            if (isTutorial) {
              try {
                localStorage.setItem("mathinik_tutorial_completed", "true");
              } catch (e) {}
              window.location.href = "/briefing";
              return;
            }
            window.location.href = "/debrief";
          }
        };
        if (dom.btnCompactExamineDebrief) {
          dom.btnCompactExamineDebrief.onclick = (e) => {
            if (e) e.preventDefault();
            redirectToDebrief();
          };
        }
        debriefAutoRedirectTimer = setTimeout(redirectToDebrief, 10000);
      } else if (dom.defeatModal) {
        openModal(dom.defeatModal);
      }

      if (!combatEngine || !combatEngine.careerStatsRecorded) {
        const summary =
          combatEngine && typeof combatEngine.getOperationSummary === "function"
            ? combatEngine.getOperationSummary()
            : { counts: {}, totals: {}, medians: {}, operationStats: {} };
        summary.outcome = outcome;
        updateCareerAnalytics(summary);
      }

      const battleData =
        combatEngine && typeof combatEngine.finishBattle === "function"
          ? combatEngine.finishBattle()
          : {};

      const runRecordPayload = {
        id: "run_" + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
        realm: config.realm || "OVERWORLD",
        round_reached: roundVal,
        roundsCleared: roundVal,
        max_combo: maxCombo,
        fast_solves: fastSolves,
        total_solves: totalSolves,
        outcome: outcome || "DEFEAT",
        pinnacle_cleared: Boolean(
          combatEngine && combatEngine.pinnacleCleared,
        ),
        think_ms:
          battleData.think_ms !== undefined
            ? battleData.think_ms
            : combatEngine
              ? combatEngine.runThinkMs
              : 0,
        standard_run_think_ms:
          battleData.standard_run_think_ms !== undefined
            ? battleData.standard_run_think_ms
            : combatEngine
              ? combatEngine.standardRunThinkMs
              : null,
        major:
          battleData.major ||
          (combatEngine && combatEngine.player
            ? combatEngine.player.major
            : config.major),
        perks:
          battleData.perks ||
          (combatEngine && combatEngine.player
            ? combatEngine.player.ownedPerks
            : []),
        mutators:
          battleData.mutators || (combatEngine ? combatEngine.mutators : []),
        difficulty:
          battleData.difficulty ||
          (combatEngine
            ? combatEngine.difficulty
            : config.difficulty || "medium"),
        created_at: new Date().toISOString(),
      };

      try {
        let guestRuns = [];
        const rawRuns = localStorage.getItem("mathinik_guest_runs");
        if (rawRuns) guestRuns = JSON.parse(rawRuns) || [];
        guestRuns.unshift(runRecordPayload);
        if (guestRuns.length > 50) guestRuns = guestRuns.slice(0, 50);
        localStorage.setItem("mathinik_guest_runs", JSON.stringify(guestRuns));

        const isHonor =
          runRecordPayload.outcome === "VICTORY" ||
          runRecordPayload.outcome === "GRADUATE" ||
          runRecordPayload.round_reached >= 30;
        if (isHonor) {
          let guestHonors = [];
          const rawHonors = localStorage.getItem("mathinik_guest_honors");
          if (rawHonors) guestHonors = JSON.parse(rawHonors) || [];
          guestHonors.unshift(runRecordPayload);
          if (guestHonors.length > 50) guestHonors = guestHonors.slice(0, 50);
          localStorage.setItem("mathinik_guest_honors", JSON.stringify(guestHonors));
        }
      } catch (e) {}

      fetch("/api/run/record", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(runRecordPayload),
      }).catch(() => {});
    }

    function handleDefeatEvent(stats) {
      if (dom.problemPromptBox) {
        dom.problemPromptBox.classList.add("defeat-mode");
      }
      if (dom.problemDisplay) {
        dom.problemDisplay.textContent = "EXAM FAILED";
      }
      if (dom.pauseModal) {
        dom.pauseModal.classList.remove("active", "closing");
        dom.pauseModal.style.display = "none";
      }
      if (sfx && typeof sfx.resetBgmTempo === "function") {
        sfx.resetBgmTempo();
      }
      showRunEndSummary(stats, "DEFEAT");
    }

    function openModal(modalEl) {
      if (typeof window !== "undefined" && window.Mathinik?.UI?.ModalManager) {
        return window.Mathinik.UI.ModalManager.open(modalEl);
      }
      modalEl.classList.remove("closing");
      modalEl.classList.add("active");
    }

    function closeModal(modalEl) {
      if (typeof window !== "undefined" && window.Mathinik?.UI?.ModalManager) {
        return window.Mathinik.UI.ModalManager.close(modalEl);
      }
      modalEl.classList.add("closing");
      setTimeout(() => {
        modalEl.classList.remove("active");
        modalEl.classList.remove("closing");
      }, 190);
    }

    function bindUiEvents() {
      if (dom.answerForm) {
        dom.answerForm.addEventListener("submit", (e) => {
          e.preventDefault();
          submitCurrentInput();
        });
      }

      if (dom.answerInput) {
        dom.answerInput.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            if (
              dom.relicAwardModal &&
              (dom.relicAwardModal.classList.contains("active") ||
                !dom.relicAwardModal.classList.contains("hidden"))
            ) {
              if (dom.btnClaimRelic) dom.btnClaimRelic.click();
              return;
            }
            submitCurrentInput();
          }
        });
      }

      if (dom.virtualNumpad) {
        dom.virtualNumpad.addEventListener("pointerdown", (e) => {
          e.preventDefault();
        });
        dom.virtualNumpad.addEventListener("mousedown", (e) => {
          e.preventDefault();
        });
        dom.virtualNumpad.addEventListener("click", (e) => {
          const btn = e.target.closest("button");
          if (!btn || !dom.answerInput) return;
          if (dom.answerInput.disabled) return;
          const key = btn.getAttribute("data-key");
          const action = btn.getAttribute("data-action");
          if (key) {
            if (key === "-" && dom.answerInput.value !== "") return;
            if (key === "." && dom.answerInput.value.includes(".")) return;
            if (dom.answerInput.value.length >= 7) return;
            dom.answerInput.value += key;
            dom.answerInput.dispatchEvent(
              new Event("input", { bubbles: true }),
            );
            if (sfx && sfx.playKeyClick) sfx.playKeyClick();
          } else if (action === "delete") {
            if (dom.answerInput.value.length > 0) {
              dom.answerInput.value = dom.answerInput.value.slice(0, -1);
              dom.answerInput.dispatchEvent(
                new Event("input", { bubbles: true }),
              );
              if (sfx && sfx.playKeyClick) sfx.playKeyClick();
            }
          } else if (action === "submit") {
            submitCurrentInput();
          }
        });
      }

      let countdownTimer = null;
      let isCountingDown = false;
      let lastSpacebarPressTime = 0;

      function startResumeCountdown() {
        if (isCountingDown) return;
        closeModal(dom.pauseModal);
        isCountingDown = true;
        let count = 3;
        if (dom.countdownOverlay && dom.countdownNumber) {
          dom.countdownOverlay.classList.remove("hidden");
          dom.countdownNumber.classList.remove("countdown-go");
          dom.countdownNumber.textContent = count;
          dom.countdownNumber.style.animation = "none";
          void dom.countdownNumber.offsetWidth;
          dom.countdownNumber.style.animation = "";
        }
        sfx.playKeyClick();

        countdownTimer = setInterval(() => {
          count--;
          if (count > 0) {
            if (dom.countdownNumber) {
              dom.countdownNumber.classList.remove("countdown-go");
              dom.countdownNumber.textContent = count;
              dom.countdownNumber.style.animation = "none";
              void dom.countdownNumber.offsetWidth;
              dom.countdownNumber.style.animation = "";
            }
            sfx.playKeyClick();
          } else if (count === 0) {
            if (dom.countdownNumber) {
              dom.countdownNumber.classList.add("countdown-go");
              dom.countdownNumber.textContent = "GO!";
              dom.countdownNumber.style.animation = "none";
              void dom.countdownNumber.offsetWidth;
              dom.countdownNumber.style.animation = "";
            }
            sfx.playCorrect();
          } else {
            clearInterval(countdownTimer);
            countdownTimer = null;
            isCountingDown = false;
            if (dom.countdownOverlay) {
              dom.countdownOverlay.classList.add("hidden");
            }
            if (dom.countdownNumber) {
              dom.countdownNumber.classList.remove("countdown-go");
            }
            if (sfx) {
              if (typeof sfx.setMuffled === "function") {
                sfx.setMuffled(false);
              }
              sfx.startBgm("battle");
            }
            combatEngine.resumeCombat();
            if (dom.answerInput && !dom.answerInput.disabled) {
              dom.answerInput.focus();
            }
          }
        }, 1000);
      }

      function cancelResumeCountdown() {
        if (countdownTimer) {
          clearInterval(countdownTimer);
          countdownTimer = null;
        }
        isCountingDown = false;
        if (dom.countdownOverlay) {
          dom.countdownOverlay.classList.add("hidden");
        }
      }

      if (dom.btnPauseGame) {
        dom.btnPauseGame.addEventListener("click", () => {
          sfx.playKeyClick();
          if (isCountingDown) {
            cancelResumeCountdown();
            openModal(dom.pauseModal);
            return;
          }
          combatEngine.togglePauseQueue();
        });
      }

      if (dom.btnPauseResume) {
        dom.btnPauseResume.addEventListener("click", () => {
          sfx.playKeyClick();
          startResumeCountdown();
        });
      }

      if (dom.btnResetSetAuto) {
        dom.btnResetSetAuto.addEventListener("click", () => {
          sfx.playKeyClick();
          if (combatEngine) {
            combatEngine.resetSetFamiliesToAuto();
            updatePauseMenuIntel(combatEngine.player, combatEngine.enemy);
          }
        });
      }

      if (dom.pausePerkSetsList) {
        dom.pausePerkSetsList.addEventListener("click", (e) => {
          const btn = e.target.closest(".btn-toggle-set");
          if (!btn || btn.disabled) return;
          const setName = btn.dataset.set;
          if (setName && combatEngine) {
            sfx.playKeyClick();
            combatEngine.toggleSetFamilyActivation(setName);
            updatePauseMenuIntel(combatEngine.player, combatEngine.enemy);
          }
        });
      }

      if (dom.btnPauseForfeit) {
        dom.btnPauseForfeit.addEventListener("click", (e) => {
          e.preventDefault();
          sfx.playKeyClick();
          if (sfx && typeof sfx.teardownAudioContext === "function") {
            sfx.teardownAudioContext();
          }
          const isEndlessRetire =
            combatEngine &&
            (combatEngine.isEndlessMode ||
              combatEngine.pinnacleCleared ||
              (typeof STANDARD_RUN_LENGTH !== "undefined" &&
                combatEngine.round > STANDARD_RUN_LENGTH));
          if (sfx) {
            if (typeof sfx.setMuffled === "function") {
              sfx.setMuffled(false);
            }
            if (isEndlessRetire) {
              if (typeof sfx.startBgm === "function") {
                sfx.startBgm("victory");
              }
            } else {
              sfx.stopBgm();
            }
          }
          if (dom.pauseModal) {
            dom.pauseModal.classList.remove("active", "closing");
            dom.pauseModal.style.display = "none";
          }
          if (combatEngine) {
            combatEngine.clearTurnCountdown();
            combatEngine.state = isEndlessRetire ? "GRADUATED" : "DEFEAT";
          }
          if (!isEndlessRetire && dom.problemPromptBox) {
            dom.problemPromptBox.classList.add("defeat-mode");
            if (dom.problemDisplay) {
              dom.problemDisplay.textContent = "EXAM FAILED";
            }
          }
          showRunEndSummary(
            {
              round: combatEngine
                ? combatEngine.round || combatEngine.floor
                : 1,
              maxCombo:
                combatEngine && combatEngine.player
                  ? combatEngine.player.maxCombo
                  : 0,
              fastSolves:
                combatEngine && combatEngine.player
                  ? combatEngine.player.fastSolvesCount
                  : 0,
              totalSolves:
                combatEngine && combatEngine.player
                  ? combatEngine.player.totalSolvesCount
                  : 0,
            },
            isEndlessRetire ? "GRADUATE" : "FORFEIT",
          );
        });
      }

      if (dom.tabBtnIntel) {
        dom.tabBtnIntel.addEventListener("click", () => {
          sfx.playKeyClick();
          dom.tabBtnIntel.classList.add("active");
          if (dom.tabBtnSettings) dom.tabBtnSettings.classList.remove("active");
          if (dom.pauseTabIntel) dom.pauseTabIntel.classList.add("active");
          if (dom.pauseTabSettings)
            dom.pauseTabSettings.classList.remove("active");
        });
      }

      if (dom.tabBtnSettings) {
        dom.tabBtnSettings.addEventListener("click", () => {
          sfx.playKeyClick();
          dom.tabBtnSettings.classList.add("active");
          if (dom.tabBtnIntel) dom.tabBtnIntel.classList.remove("active");
          if (dom.pauseTabSettings)
            dom.pauseTabSettings.classList.add("active");
          if (dom.pauseTabIntel) dom.pauseTabIntel.classList.remove("active");
          if (window.settingsManager) {
            window.settingsManager.syncDom();
          }
        });
      }

      window.addEventListener("keydown", (e) => {
        const activeEl = document.activeElement;
        if (
          dom.relicAwardModal &&
          (dom.relicAwardModal.classList.contains("active") ||
            !dom.relicAwardModal.classList.contains("hidden"))
        ) {
          if (
            e.key === "Enter" ||
            e.key === " " ||
            e.code === "Space" ||
            e.key === "Escape"
          ) {
            e.preventDefault();
            if (activeEl && typeof activeEl.blur === "function") activeEl.blur();
            if (dom.btnClaimRelic) {
              dom.btnClaimRelic.click();
              return;
            }
          }
        }

        const isTyping =
          activeEl &&
          (activeEl.tagName === "INPUT" ||
            activeEl.tagName === "TEXTAREA" ||
            activeEl.isContentEditable);

        if (isTyping) {
          if (e.key === "Escape") {
            activeEl.blur();
          } else {
            return;
          }
        }

        if (!isTyping && (e.key === " " || e.code === "Space")) {
          e.preventDefault();
          const now = Date.now();
          if (now - lastSpacebarPressTime < 150) {
            return;
          }
          lastSpacebarPressTime = now;

          const hasPlayerBubble =
            dom.playerBubble && dom.playerBubble.classList.contains("visible");
          const hasEnemyBubble =
            dom.enemyBubble && dom.enemyBubble.classList.contains("visible");
          if (hasPlayerBubble || hasEnemyBubble) {
            clearPlayerBubble();
            if (
              dom.enemyBubble &&
              dom.enemyBubble.classList.contains("visible")
            ) {
              dom.enemyBubble.classList.remove("visible");
              dom.enemyBubble.classList.add("hidden");
            }
            return;
          }

          if (
            dom.relicAwardModal &&
            !dom.relicAwardModal.classList.contains("hidden")
          ) {
            if (dom.btnClaimRelic) {
              dom.btnClaimRelic.click();
              return;
            }
          }

          if (
            combatEngine &&
            typeof combatEngine.dismissVictory === "function"
          ) {
            if (combatEngine.dismissVictory()) {
              return;
            }
          }

          const toastSetBanner = document.getElementById("toastSetBanner");
          if (
            toastSetBanner &&
            toastSetBanner.classList.contains("banner-active")
          ) {
            toastSetBanner.classList.add("hidden");
            toastSetBanner.classList.remove("banner-active");
            return;
          }
          return;
        }

        const isDraftOpen =
          (dom.draftModal && dom.draftModal.classList.contains("active")) ||
          Boolean(
            document
              .getElementById("perkDraftModal")
              ?.classList.contains("active"),
          );

        if (isDraftOpen) {
          const cards = dom.draftChoicesGrid
            ? Array.from(
                dom.draftChoicesGrid.querySelectorAll(".perk-draft-card"),
              )
            : [];
          const quotaVal = dom.draftBasketQuota
            ? parseInt(dom.draftBasketQuota.textContent, 10) || 1
            : 1;

          if (["1", "2", "3", "4"].includes(e.key)) {
            e.preventDefault();
            const cardIndex = parseInt(e.key, 10) - 1;
            const targetCard = cards[cardIndex];
            if (targetCard) {
              if (quotaVal === 1) {
                if (targetCard.classList.contains("selected")) {
                  if (dom.btnDraftConfirm && !dom.btnDraftConfirm.disabled) {
                    dom.btnDraftConfirm.click();
                  }
                } else {
                  targetCard.click();
                }
              } else {
                targetCard.click();
              }
            }
            return;
          }

          if (e.key === "Enter") {
            e.preventDefault();
            if (dom.btnDraftConfirm && !dom.btnDraftConfirm.disabled) {
              dom.btnDraftConfirm.click();
            }
            return;
          }
        }

        if (e.key === "p" || e.key === "P") {
          e.preventDefault();
          if (isCountingDown) {
            cancelResumeCountdown();
            openModal(dom.pauseModal);
            return;
          }
          if (dom.pauseModal && dom.pauseModal.classList.contains("active")) {
            sfx.playKeyClick();
            startResumeCountdown();
            return;
          }
          if (
            combatEngine &&
            combatEngine.state !== "VICTORY" &&
            combatEngine.state !== "DEFEAT"
          ) {
            sfx.playKeyClick();
            combatEngine.togglePauseQueue();
            return;
          }
        }

        if (e.key === "Escape") {
          e.preventDefault();
          if (
            (dom.compactEndModal && dom.compactEndModal.classList.contains("active")) ||
            (dom.defeatModal && dom.defeatModal.classList.contains("active")) ||
            (combatEngine && (combatEngine.state === "DEFEAT" || combatEngine.state === "GRADUATED"))
          ) {
            return;
          }
          if (
            dom.scratchpadModal &&
            dom.scratchpadModal.classList.contains("active")
          ) {
            closeModal(dom.scratchpadModal);
            if (dom.answerInput && !dom.answerInput.disabled) {
              dom.answerInput.focus();
            }
            return;
          }
          if (
            dom.modalAcademicTranscript &&
            dom.modalAcademicTranscript.classList.contains("active")
          ) {
            closeTranscriptModal();
            return;
          }
          const settingsModal = document.getElementById("settingsModal");
          if (settingsModal && settingsModal.classList.contains("active")) {
            closeModal(settingsModal);
            return;
          }
          const mutatorsModal = document.getElementById("mutatorsModal");
          if (
            mutatorsModal &&
            (mutatorsModal.classList.contains("active") ||
              mutatorsModal.style.display === "flex")
          ) {
            mutatorsModal.style.display = "none";
            closeModal(mutatorsModal);
            return;
          }
          if (isCountingDown) {
            cancelResumeCountdown();
            openModal(dom.pauseModal);
            return;
          }
          if (dom.pauseModal && dom.pauseModal.classList.contains("active")) {
            startResumeCountdown();
            return;
          }
          if (
            combatEngine &&
            combatEngine.state !== "VICTORY" &&
            combatEngine.state !== "DEFEAT"
          ) {
            sfx.playKeyClick();
            combatEngine.togglePauseQueue();
            return;
          }
        }
      });

      window.addEventListener("settingsChange", (e) => {
        const detail = e.detail;
        if (combatEngine && detail.animPacing) {
          combatEngine.setAnimationPacing(detail.animPacing);
        }
      });

      if (dom.btnVerbReroll) {
        dom.btnVerbReroll.addEventListener("click", () => {
          sfx.playKeyClick();
          combatEngine.useVerbReroll();
        });
      }

      if (dom.btnVerbSkip) {
        dom.btnVerbSkip.addEventListener("click", () => {
          sfx.playKeyClick();
          combatEngine.useVerbAutoSolve();
        });
      }

      if (dom.btnRestartRun) {
        dom.btnRestartRun.addEventListener("click", () => {
          if (sfx && typeof sfx.teardownAudioContext === "function") {
            sfx.teardownAudioContext();
          }
          window.location.reload();
        });
      }

      if (dom.btnCompactExamineDebrief) {
        dom.btnCompactExamineDebrief.addEventListener("click", (e) => {
          e.preventDefault();
          if (typeof window !== "undefined") {
            if (isTutorial) {
              try {
                localStorage.setItem("mathinik_tutorial_completed", "true");
              } catch (e) {}
              window.location.href = "/briefing";
              return;
            }
            window.location.href = "/debrief";
          }
        });
      }

      const openAcademicTranscriptModal = (fromModal) => {
        transcriptReturnModal = fromModal;
        if (fromModal) {
          if (
            fromModal.classList &&
            fromModal.classList.contains("graduate-modal")
          ) {
            fromModal.classList.add("hidden");
          } else {
            closeModal(fromModal);
          }
        }

        const summary =
          combatEngine && typeof combatEngine.getOperationSummary === "function"
            ? combatEngine.getOperationSummary()
            : null;

        if (dom.transcriptOverallMedian) {
          dom.transcriptOverallMedian.textContent =
            summary && summary.overallMedianThinkMs !== null
              ? (summary.overallMedianThinkMs / 1000).toFixed(2) + "s"
              : "—";
        }

        if (dom.transcriptOverallAccuracy) {
          dom.transcriptOverallAccuracy.textContent = summary
            ? summary.accuracy.toFixed(1) + "%"
            : "0%";
        }

        if (dom.transcriptExamStatus) {
          const isConquered = Boolean(
            combatEngine &&
            (combatEngine.state === "GRADUATED" ||
              combatEngine.pinnacleCleared),
          );
          dom.transcriptExamStatus.textContent = isConquered
            ? "CONQUERED"
            : "TERMINATED";
          dom.transcriptExamStatus.style.color = isConquered
            ? "var(--accent-emerald, #10b981)"
            : "var(--accent-rose, #f43f5e)";
        }

        if (dom.transcriptOperationsGrid) {
          renderOperationStatsGrid(summary, dom.transcriptOperationsGrid, {
            isBattleSummary: true,
            summary,
          });
        }

        if (dom.modalAcademicTranscript) {
          openModal(dom.modalAcademicTranscript);
        }
      };

      if (dom.btnDefeatViewTranscript) {
        dom.btnDefeatViewTranscript.addEventListener("click", () => {
          sfx.playKeyClick();
          openAcademicTranscriptModal(dom.defeatModal);
        });
      }

      if (dom.btnGraduateViewTranscript) {
        dom.btnGraduateViewTranscript.addEventListener("click", () => {
          sfx.playKeyClick();
          openAcademicTranscriptModal(dom.graduateModal);
        });
      }

      function closeTranscriptModal() {
        sfx.playKeyClick();
        if (dom.modalAcademicTranscript) {
          closeModal(dom.modalAcademicTranscript);
        }
        if (transcriptReturnModal) {
          if (
            transcriptReturnModal.classList &&
            transcriptReturnModal.classList.contains("graduate-modal")
          ) {
            transcriptReturnModal.classList.remove("hidden");
          } else {
            openModal(transcriptReturnModal);
          }
        }
      }

      if (dom.btnTranscriptBack) {
        dom.btnTranscriptBack.addEventListener("click", closeTranscriptModal);
      }
      const btnCloseTranscript = document.getElementById("btnCloseTranscript");
      if (btnCloseTranscript) {
        btnCloseTranscript.addEventListener("click", closeTranscriptModal);
      }

      if (dom.btnTranscriptRestart) {
        dom.btnTranscriptRestart.addEventListener("click", () => {
          sfx.playKeyClick();
          if (sfx && typeof sfx.teardownAudioContext === "function") {
            sfx.teardownAudioContext();
          }
          window.location.reload();
        });
      }

      if (dom.btnToggleScratchpad) {
        dom.btnToggleScratchpad.addEventListener("click", () => {
          sfx.playKeyClick();
          openModal(dom.scratchpadModal);
        });
      }

      if (dom.btnCloseScratchpad) {
        dom.btnCloseScratchpad.addEventListener("click", () => {
          sfx.playKeyClick();
          closeModal(dom.scratchpadModal);
          if (dom.answerInput && !dom.answerInput.disabled) {
            dom.answerInput.focus();
          }
        });
      }

      const btnClosePause = document.getElementById("btnClosePause");
      if (btnClosePause) {
        btnClosePause.addEventListener("click", () => {
          sfx.playKeyClick();
          startResumeCountdown();
        });
      }

      document.addEventListener("click", (e) => {
        const closeBtn = e.target.closest('[data-action="close-modal"]');
        if (!closeBtn) return;
        if (
          closeBtn.id === "btnClosePause" ||
          closeBtn.closest("#pauseModal")
        ) {
          sfx.playKeyClick();
          startResumeCountdown();
          return;
        }
        if (
          closeBtn.id === "btnCloseTranscript" ||
          closeBtn.closest("#modalAcademicTranscript")
        ) {
          closeTranscriptModal();
          return;
        }
        if (
          closeBtn.id === "btnCloseScratchpad" ||
          closeBtn.closest("#scratchpadModal")
        ) {
          sfx.playKeyClick();
          if (dom.scratchpadModal) {
            closeModal(dom.scratchpadModal);
          }
          if (dom.answerInput && !dom.answerInput.disabled) {
            dom.answerInput.focus();
          }
          return;
        }
        const modalBackdrop = closeBtn.closest(
          ".modal-backdrop, .stacked-backdrop, .modal, .graduate-modal, .relic-award-modal",
        );
        if (modalBackdrop) {
          sfx.playKeyClick();
          closeModal(modalBackdrop);
        }
      });

      if (sfx) {
        sfx.ensureReady();
        sfx.startBgm("battle");
      }

      const startAudioOnInteraction = () => {
        if (sfx) {
          sfx.ensureReady();
          sfx.startBgm("battle");
        }
        window.removeEventListener("pointerdown", startAudioOnInteraction);
        window.removeEventListener("keydown", startAudioOnInteraction);
        window.removeEventListener("click", startAudioOnInteraction);
      };
      window.addEventListener("pointerdown", startAudioOnInteraction);
      window.addEventListener("keydown", startAudioOnInteraction);
      window.addEventListener("click", startAudioOnInteraction);

      document.addEventListener("click", (e) => {
        const el = e.target.closest(
          "button, a, .setting-card, .preset-pill-btn, .major-card, .virtual-key, .perk-draft-card",
        );
        if (el && sfx) {
          sfx.playKeyClick();
        }
      });

      if (dom.answerInput) {
        dom.answerInput.addEventListener("input", () => {
          if (sfx) {
            sfx.playTypewriterTick();
          }
        });
      }

      if (dom.container) {
        dom.container.addEventListener("click", (e) => {
          const tag = e.target.tagName;
          if (
            tag !== "BUTTON" &&
            tag !== "A" &&
            tag !== "INPUT" &&
            tag !== "CANVAS"
          ) {
            if (dom.answerInput && !dom.answerInput.disabled) {
              if (
                window.matchMedia &&
                window.matchMedia("(pointer: coarse)").matches
              ) {
                dom.answerInput.setAttribute("inputmode", "none");
              } else {
                dom.answerInput.removeAttribute("inputmode");
              }
              dom.answerInput.focus({ preventScroll: true });
            }
          }
        });
      }

      window.addEventListener("focus", () => {
        if (
          combatEngine &&
          combatEngine.state === "PLAYER_TURN" &&
          combatEngine.currentProblem &&
          !combatEngine.isProcessingDoT &&
          !combatEngine.isTurnResolving &&
          dom.answerInput &&
          !dom.answerInput.disabled
        ) {
          if (
            window.matchMedia &&
            window.matchMedia("(pointer: coarse)").matches
          ) {
            dom.answerInput.setAttribute("inputmode", "none");
          }
          dom.answerInput.focus({ preventScroll: true });
        }
      });

      window.addEventListener("beforeunload", () => {
        if (sfx && typeof sfx.teardownAudioContext === "function") {
          sfx.teardownAudioContext();
        }
      });

      window.addEventListener("pagehide", () => {
        if (sfx && typeof sfx.teardownAudioContext === "function") {
          sfx.teardownAudioContext();
        }
      });

      initPresetCaptionTracks();
    }

    function initPresetCaptionTracks() {
      const PRESET_CAPTIONS = {
        low: "Minimum juice, zero screen shake, maximum FPS for low-spec devices.",
        medium: "Balanced animations, subtle screen shake, smooth performance.",
        high: "Full cinematic weight, heavy impacts, dynamic lighting and screen shake.",
        custom: "Personalized visual, audio, and kinetic preferences.",
      };

      const presetTracks = [
        {
          track: document.getElementById("presetOptions"),
          caption: document.getElementById("presetCaption"),
        },
        {
          track: document.getElementById("pausePresetOptions"),
          caption: document.getElementById("pausePresetCaption"),
        },
      ];

      const updatePresetCaption = (presetKey, targetCaption) => {
        const text = PRESET_CAPTIONS[presetKey] || PRESET_CAPTIONS.medium;
        if (targetCaption) {
          targetCaption.textContent = text;
        } else {
          presetTracks.forEach(({ caption }) => {
            if (caption) caption.textContent = text;
          });
        }
      };

      const refreshTrackCaption = ({ track, caption }) => {
        if (!track || !caption) return;
        const activeBtn = track.querySelector("[data-preset].active");
        const activeKey = activeBtn
          ? activeBtn.getAttribute("data-preset")
          : "medium";
        caption.textContent =
          PRESET_CAPTIONS[activeKey] || PRESET_CAPTIONS.medium;
      };

      presetTracks.forEach((entry) => {
        const { track, caption } = entry;
        if (!track || !caption) return;

        track
          .querySelectorAll(".preset-pill-btn, [data-preset]")
          .forEach((btn) => {
            const presetKey = btn.getAttribute("data-preset");
            btn.addEventListener("mouseenter", () => {
              updatePresetCaption(presetKey, caption);
            });
            btn.addEventListener("mouseleave", () => {
              refreshTrackCaption(entry);
            });
            btn.addEventListener("click", () => {
              updatePresetCaption(presetKey, caption);
              setTimeout(() => {
                refreshTrackCaption(entry);
              }, 30);
            });
          });

        track.addEventListener("mouseleave", () => {
          refreshTrackCaption(entry);
        });

        refreshTrackCaption(entry);
      });

      document.querySelectorAll(".preset-pill-btn").forEach((btn) => {
        const presetKey = btn.getAttribute("data-preset");
        btn.addEventListener("mouseenter", () => {
          updatePresetCaption(presetKey);
        });
        btn.addEventListener("mouseleave", () => {
          presetTracks.forEach(refreshTrackCaption);
        });
        btn.addEventListener("click", () => {
          updatePresetCaption(presetKey);
          setTimeout(() => {
            presetTracks.forEach(refreshTrackCaption);
          }, 30);
        });
      });

      window.addEventListener("settingsChange", () => {
        presetTracks.forEach(refreshTrackCaption);
      });
    }

    function initScratchpad() {
      const canvas = dom.scratchpadCanvas;
      if (!canvas || !canvas.getContext) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      let isDrawing = false;
      let mode = "PEN";

      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawNibbleRuler(ctx);

      function drawNibbleRuler(c) {
        c.strokeStyle = "#334155";
        c.lineWidth = 1;
        c.strokeRect(10, 10, canvas.width - 20, 36);

        c.fillStyle = "#38bdf8";
        c.font = "bold 12px monospace";
        c.fillText("NIBBLE HELPER:  [ 8 ]  [ 4 ]  [ 2 ]  [ 1 ]", 24, 32);
      }

      canvas.addEventListener("mousedown", (e) => {
        isDrawing = true;
        ctx.beginPath();
        ctx.moveTo(e.offsetX, e.offsetY);
      });

      canvas.addEventListener("mousemove", (e) => {
        if (!isDrawing) return;
        ctx.strokeStyle = mode === "PEN" ? "#facc15" : "#0f172a";
        ctx.lineWidth = mode === "PEN" ? 3 : 16;
        ctx.lineCap = "round";
        ctx.lineTo(e.offsetX, e.offsetY);
        ctx.stroke();
      });

      window.addEventListener("mouseup", () => {
        isDrawing = false;
      });

      if (dom.btnScratchDraw) {
        dom.btnScratchDraw.addEventListener("click", () => {
          mode = "PEN";
          dom.btnScratchDraw.classList.add("btn-primary");
          if (dom.btnScratchErase) dom.btnScratchErase.classList.remove("btn-primary");
        });
      }

      if (dom.btnScratchErase) {
        dom.btnScratchErase.addEventListener("click", () => {
          mode = "ERASE";
          dom.btnScratchErase.classList.add("btn-primary");
          if (dom.btnScratchDraw) dom.btnScratchDraw.classList.remove("btn-primary");
        });
      }

      if (dom.btnScratchClear) {
        dom.btnScratchClear.addEventListener("click", () => {
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          drawNibbleRuler(ctx);
        });
      }
    }

    window.addEventListener("settingsChange", () => {
      updateGhostPacingHud();
    });

    updateGhostPacingHud();
  });
}

if (
  typeof window !== "undefined" &&
  typeof window.addEventListener === "function"
) {
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const activeModal = document.querySelector(
        ".settings-modal.active, .modal.active, #settingsModal.active",
      );
      if (activeModal) return;
      if (
        document.activeElement &&
        (document.activeElement.tagName === "INPUT" ||
          document.activeElement.tagName === "TEXTAREA")
      ) {
        document.activeElement.blur();
        return;
      }
      const p = window.location.pathname;
      if (
        p === "/codex" ||
        p === "/profile" ||
        p === "/leaderboard" ||
        p === "/briefing" ||
        p.startsWith("/codex/") ||
        p.startsWith("/profile/") ||
        p.startsWith("/leaderboard/") ||
        p.startsWith("/briefing/")
      ) {
        window.location.href = "/";
      }
    }
  });
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const profileAvatarWrapper = document.getElementById(
      "profileAvatarWrapper",
    );
    const pfpFileInput = document.getElementById("pfpFileInput");
    const btnCopyPlayerId = document.getElementById("btnCopyPlayerId");
    const pfpCropModal = document.getElementById("pfpCropModal");
    const cropZoomSlider = document.getElementById("cropZoomSlider");
    const btnCancelCrop = document.getElementById("btnCancelCrop");
    const btnApplyCrop = document.getElementById("btnApplyCrop");
    const btnCropModalClose = document.getElementById("btnCropModalClose");
    const pfpCropCanvas = document.getElementById("pfpCropCanvas");
    const btnRemovePfp = document.getElementById("btnRemovePfp");

    let loadedCropImage = null;
    let panX = 0;
    let panY = 0;
    let isPanning = false;
    let startX = 0;
    let startY = 0;

    function renderCropPreview() {
      if (!pfpCropCanvas || !loadedCropImage) return;
      const ctx = pfpCropCanvas.getContext("2d");
      const w = pfpCropCanvas.width;
      const h = pfpCropCanvas.height;
      ctx.clearRect(0, 0, w, h);

      const zoom = cropZoomSlider ? parseFloat(cropZoomSlider.value) || 1 : 1;
      const imgW = loadedCropImage.naturalWidth || loadedCropImage.width;
      const imgH = loadedCropImage.naturalHeight || loadedCropImage.height;
      const baseScale = Math.max(w / imgW, h / imgH);
      const scale = baseScale * zoom;

      const drawW = imgW * scale;
      const drawH = imgH * scale;

      const maxPanX = Math.max(0, (drawW - w) / 2);
      const maxPanY = Math.max(0, (drawH - h) / 2);

      panX = Math.max(-maxPanX, Math.min(maxPanX, panX));
      panY = Math.max(-maxPanY, Math.min(maxPanY, panY));

      const dx = (w - drawW) / 2 + panX;
      const dy = (h - drawH) / 2 + panY;

      ctx.save();
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(loadedCropImage, dx, dy, drawW, drawH);
      ctx.restore();
    }

    function closeCropModal() {
      if (pfpCropModal) pfpCropModal.classList.add("hidden");
      if (pfpFileInput) pfpFileInput.value = "";
      loadedCropImage = null;
      panX = 0;
      panY = 0;
      isPanning = false;
    }

    if (btnCancelCrop) btnCancelCrop.addEventListener("click", closeCropModal);
    if (btnCropModalClose)
      btnCropModalClose.addEventListener("click", closeCropModal);

    if (cropZoomSlider) {
      cropZoomSlider.addEventListener("input", renderCropPreview);
    }

    if (pfpCropCanvas) {
      pfpCropCanvas.style.cursor = "grab";

      pfpCropCanvas.addEventListener("mousedown", (e) => {
        if (!loadedCropImage) return;
        isPanning = true;
        startX = e.clientX - panX;
        startY = e.clientY - panY;
        pfpCropCanvas.style.cursor = "grabbing";
      });

      window.addEventListener("mousemove", (e) => {
        if (!isPanning) return;
        panX = e.clientX - startX;
        panY = e.clientY - startY;
        renderCropPreview();
      });

      window.addEventListener("mouseup", () => {
        if (isPanning) {
          isPanning = false;
          if (pfpCropCanvas) pfpCropCanvas.style.cursor = "grab";
        }
      });

      pfpCropCanvas.addEventListener(
        "touchstart",
        (e) => {
          if (!loadedCropImage || e.touches.length === 0) return;
          isPanning = true;
          startX = e.touches[0].clientX - panX;
          startY = e.touches[0].clientY - panY;
        },
        { passive: true },
      );

      window.addEventListener(
        "touchmove",
        (e) => {
          if (!isPanning || e.touches.length === 0) return;
          panX = e.touches[0].clientX - startX;
          panY = e.touches[0].clientY - startY;
          renderCropPreview();
        },
        { passive: true },
      );

      window.addEventListener("touchend", () => {
        isPanning = false;
      });
    }

    if (profileAvatarWrapper && pfpFileInput) {
      profileAvatarWrapper.addEventListener("click", () => {
        pfpFileInput.click();
      });

      pfpFileInput.addEventListener("change", () => {
        if (!pfpFileInput.files || pfpFileInput.files.length === 0) return;
        const file = pfpFileInput.files[0];
        if (file.size > 2 * 1024 * 1024) {
          alert("File size exceeds 2MB limit.");
          pfpFileInput.value = "";
          return;
        }
        const validMimes = ["image/png", "image/jpeg", "image/webp"];
        if (file.type && !validMimes.includes(file.type)) {
          alert("Only PNG, JPEG, and WEBP images are supported.");
          pfpFileInput.value = "";
          return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
          const img = new Image();
          img.onload = () => {
            loadedCropImage = img;
            panX = 0;
            panY = 0;
            if (cropZoomSlider) cropZoomSlider.value = 1;
            if (pfpCropModal) pfpCropModal.classList.remove("hidden");
            renderCropPreview();
          };
          img.src = e.target.result;
        };
        reader.readAsDataURL(file);
      });
    }

    if (btnApplyCrop && pfpCropCanvas) {
      btnApplyCrop.addEventListener("click", () => {
        pfpCropCanvas.toBlob(async (blob) => {
          if (!blob) return;
          const formData = new FormData();
          formData.append("pfp", blob, "avatar.png");
          try {
            const res = await fetch("/api/profile/pfp", {
              method: "POST",
              body: formData,
            });
            const data = await res.json();
            if (res.ok && data.success && data.pfp_url) {
              const avatarBox = document.getElementById("profileAvatar");
              if (avatarBox) {
                avatarBox.innerHTML = `<img src="${data.pfp_url}" alt="Student Avatar" class="profile-avatar-img" id="profileAvatarImg">`;
              }
              if (btnRemovePfp) {
                btnRemovePfp.classList.remove("hidden");
              }
              const homePfpImgs = document.querySelectorAll(
                "#homePfpPreview, #dossierPfpImage, .nav-pfp-img, .dossier-pfp-img",
              );
              homePfpImgs.forEach((img) => {
                img.src = data.pfp_url;
              });
              const fallbacks = document.querySelectorAll(
                "#homePfpFallback, #dossierPfpFallback",
              );
              fallbacks.forEach((svg) => {
                const img = document.createElement("img");
                img.src = data.pfp_url;
                img.className =
                  svg.id === "homePfpFallback"
                    ? "nav-pfp-img"
                    : "dossier-pfp-img";
                svg.replaceWith(img);
              });
              closeCropModal();
            } else {
              alert(data.error || "Failed to upload avatar.");
            }
          } catch (err) {
            alert("Failed to upload avatar.");
          }
        }, "image/png");
      });
    }

    const pfpRemoveConfirmModal = document.getElementById(
      "pfpRemoveConfirmModal",
    );
    const btnConfirmResetClose = document.getElementById(
      "btnConfirmResetClose",
    );
    const btnCancelRemovePfp = document.getElementById("btnCancelRemovePfp");
    const btnExecuteRemovePfp = document.getElementById("btnExecuteRemovePfp");

    function closePfpRemoveConfirmModal() {
      if (pfpRemoveConfirmModal) {
        pfpRemoveConfirmModal.classList.add("hidden");
      }
    }

    if (btnConfirmResetClose) {
      btnConfirmResetClose.addEventListener(
        "click",
        closePfpRemoveConfirmModal,
      );
    }
    if (btnCancelRemovePfp) {
      btnCancelRemovePfp.addEventListener("click", closePfpRemoveConfirmModal);
    }

    async function executeRemovePfp() {
      try {
        const res = await fetch("/api/profile/pfp", { method: "DELETE" });
        const data = await res.json();
        if (res.ok && data.success) {
          if (btnRemovePfp) {
            btnRemovePfp.classList.add("hidden");
          }
          const avatarBox = document.getElementById("profileAvatar");
          if (avatarBox) {
            const majorEl = document.querySelector(".major-pill-name");
            const majorKey = (majorEl && majorEl.textContent.trim()) || "CRAM";
            if (
              typeof GeometryFactory !== "undefined" &&
              typeof GeometryFactory.getMajorSvg === "function"
            ) {
              avatarBox.innerHTML = GeometryFactory.getMajorSvg(majorKey, {
                width: 44,
                height: 44,
                className: "profile-avatar-svg",
              });
            } else {
              avatarBox.innerHTML = `<svg class="profile-avatar-svg" id="profileAvatarSvg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`;
            }
          }
          const homeImgs = document.querySelectorAll(
            "#homePfpPreview, #dossierPfpImage, .nav-pfp-img, .dossier-pfp-img",
          );
          homeImgs.forEach((img) => {
            const fallback = document.createElement("div");
            fallback.className = "candidate-avatar-thumb";
            fallback.id = "homePfpFallback";
            fallback.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`;
            img.replaceWith(fallback);
          });
          closePfpRemoveConfirmModal();
        } else {
          alert(data.error || "Failed to remove photo.");
        }
      } catch (err) {
        alert("Failed to remove photo.");
      }
    }

    if (btnRemovePfp) {
      btnRemovePfp.addEventListener("click", (e) => {
        e.stopPropagation();
        if (pfpRemoveConfirmModal) {
          pfpRemoveConfirmModal.classList.remove("hidden");
        } else {
          executeRemovePfp();
        }
      });
    }

    if (btnExecuteRemovePfp) {
      btnExecuteRemovePfp.addEventListener("click", executeRemovePfp);
    }

    if (btnCopyPlayerId) {
      btnCopyPlayerId.addEventListener("click", async () => {
        const idValEl = document.getElementById("playerIdVal");
        const playerId =
          btnCopyPlayerId.getAttribute("data-player-id") ||
          (idValEl ? idValEl.textContent.trim() : "");
        if (!playerId || playerId === "N/A") return;

        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(playerId);
          } else {
            const temp = document.createElement("textarea");
            temp.value = playerId;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand("copy");
            document.body.removeChild(temp);
          }
          const origText = idValEl ? idValEl.textContent : "";
          if (idValEl) idValEl.textContent = "COPIED!";
          btnCopyPlayerId.classList.add("copied");
          setTimeout(() => {
            if (idValEl) idValEl.textContent = origText;
            btnCopyPlayerId.classList.remove("copied");
          }, 1200);
        } catch (e) {}
      });
    }

    const btnTabHonors = document.getElementById("btnTabHonors");
    const btnTabRecent = document.getElementById("btnTabRecent");
    const btnTabDuels = document.getElementById("btnTabDuels");
    const honorsTable = document.getElementById("honorsTable");
    const recentTable = document.getElementById("recentTable");
    const duelsTable = document.getElementById("duelsTable");

    if (btnTabHonors && btnTabRecent && honorsTable && recentTable) {
      btnTabHonors.addEventListener("click", () => {
        btnTabHonors.classList.add("active");
        btnTabRecent.classList.remove("active");
        if (btnTabDuels) btnTabDuels.classList.remove("active");
        honorsTable.classList.remove("hidden");
        recentTable.classList.add("hidden");
        if (duelsTable) duelsTable.classList.add("hidden");
      });
      btnTabRecent.addEventListener("click", () => {
        btnTabRecent.classList.add("active");
        btnTabHonors.classList.remove("active");
        if (btnTabDuels) btnTabDuels.classList.remove("active");
        recentTable.classList.remove("hidden");
        honorsTable.classList.add("hidden");
        if (duelsTable) duelsTable.classList.add("hidden");
      });
      if (btnTabDuels && duelsTable) {
        btnTabDuels.addEventListener("click", () => {
          btnTabDuels.classList.add("active");
          btnTabHonors.classList.remove("active");
          btnTabRecent.classList.remove("active");
          duelsTable.classList.remove("hidden");
          honorsTable.classList.add("hidden");
          recentTable.classList.add("hidden");
          try {
            const rawDuels = localStorage.getItem("mathinik_pvp_ledger");
            if (rawDuels) {
              const duelRuns = JSON.parse(rawDuels) || [];
              const tbody = duelsTable.querySelector("tbody");
              if (tbody && duelRuns.length > 0) {
                tbody.innerHTML = duelRuns.map((d) => {
                  const outcome = String(d.outcome || "DEFEAT").toUpperCase();
                  const badgeCls = outcome === "VICTORY" ? "badge-emerald" : "badge-rose";
                  const chamber = String(d.roomId || "LAN").toUpperCase();
                  const major = String(d.major || "CRAM").toUpperCase();
                  const peak = Number(d.peakStreak || 0);
                  const solves = Number(d.solves || 0);
                  const damage = Number(d.damageDealt || 0);
                  const dtStr = d.date
                    ? new Date(d.date).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                      })
                    : "RECENT";
                  return `
                    <tr class="guest-hydrated-row">
                      <td class="col-realm"><span class="badge badge-realm" style="font-size: 10px; padding: 2px 8px">${chamber}</span></td>
                      <td class="col-round" style="font-weight: 700; color: var(--accent-cyan)">${major}</td>
                      <td class="col-outcome"><span class="badge ${badgeCls}" style="font-size: 10px; padding: 2px 8px">${outcome}</span></td>
                      <td class="col-combo" style="color: var(--accent-gold); font-weight: 600">x${peak}</td>
                      <td class="col-fast" style="color: var(--accent-emerald)">${solves}</td>
                      <td class="col-total" style="color: var(--text-main)">${damage}</td>
                      <td class="col-date" style="color: var(--text-muted); font-size: 11px">${dtStr}</td>
                    </tr>
                  `;
                }).join("");
              }
            }
          } catch (e) {}
        });
      }
    }

    const presenceBadge = document.getElementById("presenceBadge");
    const presencePulseDot = document.getElementById("presencePulseDot");
    const presenceBadgeLabel = document.getElementById("presenceBadgeLabel");
    const presenceModal = document.getElementById("presenceModal");
    const btnPresenceModalClose = document.getElementById(
      "btnPresenceModalClose",
    );
    const btnCancelPresence = document.getElementById("btnCancelPresence");
    const btnSavePresence = document.getElementById("btnSavePresence");
    const presencePrefDefault = document.getElementById("presencePrefDefault");
    const presencePrefInvisible = document.getElementById(
      "presencePrefInvisible",
    );

    let lastCandidateActivity = Date.now();

    function recordCandidateActivity() {
      lastCandidateActivity = Date.now();
      evaluateCandidatePresence();
    }

    function evaluateCandidatePresence() {
      const pref = localStorage.getItem("mathinik_presence_pref") || "DEFAULT";
      let status = "ONLINE";
      let color = "#10b981";
      let pulse = true;
      let badgeBorder = "rgba(16, 185, 129, 0.4)";
      let badgeBg = "rgba(16, 185, 129, 0.15)";
      let badgeColor = "#34d399";

      if (pref === "INVISIBLE") {
        status = "OFFLINE";
        color = "#64748b";
        pulse = false;
        badgeBorder = "rgba(100, 116, 139, 0.4)";
        badgeBg = "rgba(100, 116, 139, 0.15)";
        badgeColor = "#94a3b8";
      } else {
        const isOffline =
          typeof navigator !== "undefined" && navigator.onLine === false;
        if (isOffline) {
          status = "OFFLINE";
          color = "#64748b";
          pulse = false;
          badgeBorder = "rgba(100, 116, 139, 0.4)";
          badgeBg = "rgba(100, 116, 139, 0.15)";
          badgeColor = "#94a3b8";
        } else {
          let hasBattleSession = false;
          try {
            const rawSession = localStorage.getItem("mathinik_battle_session");
            if (rawSession) {
              const parsed = JSON.parse(rawSession);
              if (parsed && typeof parsed === "object") {
                hasBattleSession = true;
              }
            }
          } catch (e) {}

          const onBattlePath =
            typeof window !== "undefined" &&
            window.location.pathname.startsWith("/battle");
          if (hasBattleSession || onBattlePath) {
            status = "IN EXAM";
            color = "#f59e0b";
            pulse = true;
            badgeBorder = "rgba(245, 158, 11, 0.4)";
            badgeBg = "rgba(245, 158, 11, 0.15)";
            badgeColor = "#fbbf24";
          } else if (Date.now() - lastCandidateActivity > 300000) {
            status = "IDLE";
            color = "#94a3b8";
            pulse = false;
            badgeBorder = "rgba(148, 163, 184, 0.4)";
            badgeBg = "rgba(148, 163, 184, 0.15)";
            badgeColor = "#94a3b8";
          } else {
            status = "ONLINE";
            color = "#10b981";
            pulse = true;
            badgeBorder = "rgba(16, 185, 129, 0.4)";
            badgeBg = "rgba(16, 185, 129, 0.15)";
            badgeColor = "#34d399";
          }
        }
      }

      if (presenceBadgeLabel) {
        presenceBadgeLabel.textContent = status;
      }
      if (presencePulseDot) {
        presencePulseDot.style.color = color;
        if (pulse) {
          presencePulseDot.classList.add("pulse");
        } else {
          presencePulseDot.classList.remove("pulse");
        }
      }
      if (presenceBadge) {
        presenceBadge.style.borderColor = badgeBorder;
        presenceBadge.style.background = badgeBg;
        presenceBadge.style.color = badgeColor;
      }
    }

    function closePresenceModal() {
      if (presenceModal) {
        presenceModal.classList.add("hidden");
      }
    }

    if (presenceBadge) {
      presenceBadge.addEventListener("click", () => {
        if (presenceModal) {
          const currentPref =
            localStorage.getItem("mathinik_presence_pref") || "DEFAULT";
          if (currentPref === "INVISIBLE" && presencePrefInvisible) {
            presencePrefInvisible.checked = true;
          } else if (presencePrefDefault) {
            presencePrefDefault.checked = true;
          }
          presenceModal.classList.remove("hidden");
        }
      });
    }

    if (btnPresenceModalClose) {
      btnPresenceModalClose.addEventListener("click", closePresenceModal);
    }
    if (btnCancelPresence) {
      btnCancelPresence.addEventListener("click", closePresenceModal);
    }

    if (btnSavePresence) {
      btnSavePresence.addEventListener("click", () => {
        const selected = document.querySelector(
          'input[name="presencePrefRadio"]:checked',
        );
        const val = selected ? selected.value : "DEFAULT";
        localStorage.setItem("mathinik_presence_pref", val);
        closePresenceModal();
        evaluateCandidatePresence();
      });
    }

    ["mousemove", "keydown", "touchstart", "scroll"].forEach((evt) => {
      window.addEventListener(evt, recordCandidateActivity, { passive: true });
    });
    window.addEventListener("online", evaluateCandidatePresence);
    window.addEventListener("offline", evaluateCandidatePresence);
    window.addEventListener("focus", evaluateCandidatePresence);
    window.addEventListener("blur", evaluateCandidatePresence);
    window.addEventListener("storage", evaluateCandidatePresence);
    const btnReconPrev = document.getElementById("btnReconPrev");
    const btnReconNext = document.getElementById("btnReconNext");
    if (btnReconPrev && typeof window.cycleReconBoss === "function") {
      btnReconPrev.addEventListener("click", () => window.cycleReconBoss(-1));
    }
    if (btnReconNext && typeof window.cycleReconBoss === "function") {
      btnReconNext.addEventListener("click", () => window.cycleReconBoss(1));
    }

    setInterval(evaluateCandidatePresence, 5000);
    evaluateCandidatePresence();
  });
}

if (typeof window !== "undefined") {
  window.getDamageBadgeClass = function (damageTypes) {
    const dTypes = Array.isArray(damageTypes) ? damageTypes : ["PHYSICAL"];
    if (dTypes.includes("TRUE")) return "badge-dmg-true";
    if (dTypes.includes("MAGIC")) return "badge-dmg-magic";
    return "badge-dmg-physical";
  };
  window.getDamageBadgeLabel = function (damageTypes) {
    const dTypes = Array.isArray(damageTypes) ? damageTypes : ["PHYSICAL"];
    if (dTypes.includes("TRUE")) {
      if (dTypes.includes("PHYSICAL")) return "[PHYSICAL / TRUE]";
      if (dTypes.includes("MAGIC")) return "[MAGIC / TRUE]";
      return "[TRUE]";
    }
    if (dTypes.includes("MAGIC")) return "[MAGIC]";
    return "[PHYSICAL]";
  };
}

if (typeof window !== "undefined") {
  window.curtainPendingToken = "curtainPending";
  window.curtainTransitionToken = "mathinik_curtain_transition";
  window.curtainEarlyStyleToken = "curtainEarlyStyle";
  window.curtainRevealingToken = "curtain-revealing";
  window.cursorPressRingToken = "cursor-press-ring";
  window.cursorTrailMoteToken = "cursor-trail-mote";
}
