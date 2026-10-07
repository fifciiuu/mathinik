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
    this.hydrateSyllabus(run);
    this.checkEnrollmentOffer(SM);
    this.bindExitActions();

    const curtain = document.getElementById("debriefCurtain");
    if (curtain) {
      setTimeout(() => {
        curtain.classList.remove("active");
      }, 50);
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

    const dateEl = document.getElementById("debriefRunDate");
    if (dateEl) {
      dateEl.textContent = new Date().toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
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

  static hydrateRadar(run) {
    const radarBox = document.getElementById("radarChartContainer");
    const stats = run.operationStats || {};
    const renderRadar =
      (typeof window !== "undefined" && window.renderAcademicRadarSvg) || null;

    if (radarBox && typeof renderRadar === "function") {
      radarBox.innerHTML = renderRadar(stats, {
        compact: false,
        radius: 95,
        cx: 220,
        cy: 150,
        viewBox: "0 0 440 300",
      });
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

  static hydrateSyllabus(run) {
    const syllabusGrid = document.getElementById("syllabusGrid");
    const countEl = document.getElementById("debriefPerksCount");
    const perks = run.ownedPerks || [];

    if (countEl) {
      countEl.textContent = `${perks.length} PERKS`;
    }

    if (syllabusGrid) {
      if (Array.isArray(perks) && perks.length > 0) {
        syllabusGrid.innerHTML = perks
          .map((p) => {
            const tier = String(p.tier || "common").toLowerCase();
            const name = p.name || p.id || "Perk";
            const desc = p.desc || p.description || "";
            return `<div class="syllabus-item-card"><span class="syllabus-item-tier tier-${tier}">${tier}</span><span class="syllabus-item-name">${name}</span><span class="syllabus-item-desc">${desc}</span></div>`;
          })
          .join("");
      } else {
        syllabusGrid.innerHTML = '<div class="syllabus-item-card"><span class="syllabus-item-desc">No perks acquired during run.</span></div>';
      }
    }
  }

  static checkEnrollmentOffer(SM) {
    if (!SM) return;
    const store = typeof SM.getStore === "function" ? SM.getStore() : null;
    if (!store) return;
    const isEnrolled = !!(store.user && store.user.isEnrolled);
    const isEligible = typeof SM.isEnrollmentEligible === "function" ? SM.isEnrollmentEligible() : false;
    const enrollCard = document.getElementById("debriefEnrollmentCard");
    const enrollBtn = document.getElementById("btnDebriefEnroll");
    if (!isEnrolled && isEligible && enrollCard) {
      enrollCard.style.display = "block";
      if (enrollBtn) {
        enrollBtn.addEventListener("click", () => {
          if (window.settingsManager) {
            window.settingsManager.open();
            window.settingsManager.setActiveTab("account");
          }
        });
      }
    }
  }

  static bindExitActions() {
    const curtain = document.getElementById("debriefCurtain");

    const btnRestart = document.getElementById("btnDebriefRestart");
    if (btnRestart) {
      btnRestart.addEventListener("click", (e) => {
        e.preventDefault();
        if (curtain) curtain.classList.add("active");
        setTimeout(() => {
          window.location.href = "/briefing";
        }, curtain ? 500 : 0);
      });
    }

    const btnHome = document.getElementById("btnDebriefHome");
    if (btnHome) {
      btnHome.addEventListener("click", (e) => {
        e.preventDefault();
        if (curtain) curtain.classList.add("active");
        setTimeout(() => {
          window.location.href = "/";
        }, curtain ? 500 : 0);
      });
    }
  }
}

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.UI = window.Mathinik.UI || {};
  window.Mathinik.UI.DebriefController = DebriefController;
  window.DebriefController = DebriefController;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = DebriefController;
}
