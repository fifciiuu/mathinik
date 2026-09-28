class TimelineController {
  constructor(trackContainer = null) {
    this.trackContainer = trackContainer;
    this.boundHandleTick = (payload) => {
      if (payload && payload.timeline) {
        this.render(
          this.trackContainer,
          payload.timeline,
          payload.currentState,
        );
      }
    };

    if (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) {
      window.Mathinik.Core.EventBus.on("TIMELINE_TICK", this.boundHandleTick);
    }
  }

  setContainer(trackContainer) {
    this.trackContainer = trackContainer;
  }

  escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  updateTimelineFit(trackEl = null, combatEngine = null) {
    const track =
      trackEl ||
      this.trackContainer ||
      (typeof dom !== "undefined" && dom && dom.avTrack) ||
      (typeof document !== "undefined" && document.getElementById("avTrack"));
    if (!track) return 8;
    const h = track.clientHeight || 490;
    const count = Math.max(6, Math.floor((h - 8 + 4) / 46));
    if (combatEngine) {
      combatEngine.timelineTurnCount = count;
    }
    return count;
  }

  createTimelineUnitElement(unit, isFirst) {
    const unitEl = document.createElement("div");
    const isPlayer = unit.isPlayer;
    unitEl.className = `av-unit ${isPlayer ? "unit-player" : "unit-enemy"}`;
    unitEl.setAttribute(
      "data-uid",
      unit.uid || (isPlayer ? "player" : "enemy"),
    );

    if (isFirst) {
      unitEl.classList.add("active-turn", "active-turn-card");
    }

    const roleIcon = isPlayer ? "YOU" : "FOE";
    const nextBadgeHtml = isFirst
      ? '<span class="av-next-badge">NEXT</span>'
      : "";
    const cleanAv = Math.round(unit.av);
    unitEl.innerHTML = `
      ${nextBadgeHtml}
      <div class="av-unit-top">
        <span class="av-unit-badge">${roleIcon}</span>
        <span class="av-unit-name" title="${this.escapeHtml(unit.name)}">${this.escapeHtml(unit.name)}</span>
      </div>
      <span class="av-unit-val">${cleanAv}</span>
    `;
    return unitEl;
  }

  updateTimelineUnitElement(el, unit, isFirst) {
    el.setAttribute(
      "data-uid",
      unit.uid || (unit.isPlayer ? "player" : "enemy"),
    );
    if (isFirst) {
      el.classList.add("active-turn", "active-turn-card");
      if (!el.querySelector(".av-next-badge")) {
        const badge = document.createElement("span");
        badge.className = "av-next-badge";
        badge.textContent = "NEXT";
        el.prepend(badge);
      }
    } else {
      el.classList.remove("active-turn", "active-turn-card");
      const badge = el.querySelector(".av-next-badge");
      if (badge) {
        badge.remove();
      }
    }

    const valEl = el.querySelector(".av-unit-val");
    if (valEl) {
      const nextText = `${Math.round(unit.av)}`;
      if (valEl.textContent !== nextText) {
        valEl.textContent = nextText;
      }
    }

    const nameEl = el.querySelector(".av-unit-name");
    if (nameEl && nameEl.textContent !== unit.name) {
      nameEl.textContent = unit.name;
      nameEl.title = unit.name;
    }
  }

  spawnEmeraldParticleTrail(targetEl, trackEl) {
    if (!targetEl || !trackEl) return;
    const count = 6;
    const rect = targetEl.getBoundingClientRect();
    const trackRect = trackEl.getBoundingClientRect();
    const startX = rect.left - trackRect.left + rect.width / 2;
    const startY = rect.top - trackRect.top + rect.height / 2;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement("div");
      particle.className = "av-emerald-particle";
      const offsetX = (Math.random() - 0.5) * 24;
      const offsetY = (Math.random() - 0.5) * 16;
      particle.style.left = `${startX + offsetX}px`;
      particle.style.top = `${startY + offsetY}px`;
      trackEl.appendChild(particle);
      setTimeout(() => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      }, 250);
    }
  }

  handleActionAdvanceAnimation(trackEl, data) {
    const track =
      trackEl ||
      this.trackContainer ||
      (typeof dom !== "undefined" && dom && dom.avTrack);
    if (!track) return;
    const targetSelector =
      data && data.target === "enemy" ? ".unit-enemy" : ".unit-player";
    const targetToken = track.querySelector(targetSelector);
    if (targetToken) {
      targetToken.classList.remove("unit-action-advance");
      void targetToken.offsetWidth;
      targetToken.classList.add("unit-action-advance");
      this.spawnEmeraldParticleTrail(targetToken, track);
      setTimeout(() => {
        if (targetToken) {
          targetToken.classList.remove("unit-action-advance");
        }
      }, 350);
    }
  }

  render(trackContainer = null, timeline = [], currentState = null) {
    const track =
      trackContainer ||
      this.trackContainer ||
      (typeof dom !== "undefined" && dom && dom.avTrack) ||
      (typeof document !== "undefined" && document.getElementById("avTrack"));
    if (!track) return;

    if (!timeline || timeline.length === 0) {
      track.innerHTML = "";
      return;
    }

    const isAnimOff =
      document.body &&
      document.body.classList &&
      typeof document.body.classList.contains === "function"
        ? document.body.classList.contains("anim-off")
        : false;

    if (isAnimOff) {
      track.innerHTML = "";
      timeline.forEach((unit, idx) => {
        track.appendChild(this.createTimelineUnitElement(unit, idx === 0));
      });
      return;
    }

    const existingNodes = Array.from(
      track.querySelectorAll(".av-unit:not(.unit-pop-exit)"),
    );

    if (existingNodes.length === 0) {
      timeline.forEach((unit, idx) => {
        track.appendChild(this.createTimelineUnitElement(unit, idx === 0));
      });
      return;
    }

    const isSameSequence =
      existingNodes.length === timeline.length &&
      timeline.every(
        (unit, idx) => existingNodes[idx].getAttribute("data-uid") === unit.uid,
      );

    if (isSameSequence) {
      timeline.forEach((unit, idx) => {
        this.updateTimelineUnitElement(existingNodes[idx], unit, idx === 0);
      });
      return;
    }

    const trackRect = track.getBoundingClientRect();
    const oldCards = new Map();
    existingNodes.forEach((el, idx) => {
      const uid = el.getAttribute("data-uid");
      if (uid) {
        const rect = el.getBoundingClientRect();
        oldCards.set(uid, {
          el: el,
          slotIndex: idx,
          visualTop: rect.top - trackRect.top,
          layoutTop: el.offsetTop,
        });
      }
    });

    const newUids = new Set(timeline.map((u) => u.uid));

    oldCards.forEach((card, uid) => {
      if (!newUids.has(uid)) {
        const el = card.el;
        el.classList.remove("active-turn", "unit-overtaking", "unit-delayed");
        el.style.position = "absolute";
        el.style.top = `${card.layoutTop}px`;
        el.style.left = "3px";
        el.style.right = "3px";
        el.style.width = "calc(100% - 6px)";
        el.style.pointerEvents = "none";
        el.style.zIndex = "1";
        el.classList.add("unit-pop-exit");
        setTimeout(() => {
          if (el.parentNode === track) {
            el.remove();
          }
        }, 300);
      }
    });

    const fragment = document.createDocumentFragment();
    const activeElements = [];

    timeline.forEach((unit, idx) => {
      const existing = oldCards.get(unit.uid);
      let el;
      if (existing) {
        el = existing.el;
        this.updateTimelineUnitElement(el, unit, idx === 0);
      } else {
        el = this.createTimelineUnitElement(unit, idx === 0);
      }
      activeElements.push({ el, unit, isNew: !existing });
      fragment.appendChild(el);
    });

    track.appendChild(fragment);

    const newTrackRect = track.getBoundingClientRect();
    const animationEntries = [];

    activeElements.forEach(({ el, unit, isNew }) => {
      if (isNew) {
        el.style.transition = "none";
        el.style.opacity = "0.15";
        el.style.transform = "translateY(46px)";
        void el.offsetHeight;
        animationEntries.push({ el, type: "enter" });
      } else {
        const oldPos = oldCards.get(unit.uid);
        const newRect = el.getBoundingClientRect();
        const newVisualTop = newRect.top - newTrackRect.top;
        const deltaY = oldPos ? oldPos.visualTop - newVisualTop : 0;

        if (Math.abs(deltaY) > 1) {
          el.style.transition = "none";
          el.style.transform = `translateY(${deltaY}px)`;
          if (deltaY > 0) {
            el.style.zIndex = "12";
            el.classList.add("unit-overtaking");
            el.classList.remove("unit-delayed");
          } else {
            el.style.zIndex = "4";
            el.classList.add("unit-delayed");
            el.classList.remove("unit-overtaking");
          }
          animationEntries.push({ el, type: "move" });
        } else {
          el.style.transform = "translateY(0)";
          el.style.zIndex = "2";
          el.classList.remove("unit-overtaking", "unit-delayed");
        }
      }
    });

    void track.offsetHeight;

    requestAnimationFrame(() => {
      animationEntries.forEach(({ el, type }) => {
        if (type === "enter") {
          el.style.transition =
            "transform 0.44s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease-out";
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
        } else if (type === "move") {
          el.style.transition =
            "transform 0.4s cubic-bezier(0.2, 0.85, 0.25, 1), box-shadow 0.3s ease";
          el.style.transform = "translateY(0)";
        }
      });
    });

    setTimeout(() => {
      activeElements.forEach(({ el }) => {
        el.style.transition = "";
        el.style.transform = "";
        el.style.zIndex = "";
        el.classList.remove("unit-overtaking", "unit-delayed");
      });
    }, 460);
  }

  destroy() {
    if (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) {
      window.Mathinik.Core.EventBus.off("TIMELINE_TICK", this.boundHandleTick);
    }
  }
}

const defaultTimelineController = new TimelineController();

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.UI = window.Mathinik.UI || {};
  window.Mathinik.UI.TimelineController = defaultTimelineController;
  window.TimelineController = defaultTimelineController;
  window.TimelineControllerClass = TimelineController;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    TimelineController,
    defaultTimelineController,
  };
}
