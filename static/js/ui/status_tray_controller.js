class StatusTrayController {
  constructor() {
    this.lastKnownDurations = {
      player: {},
      enemy: {},
    };

    this.LEGIT_AFFLICTIONS = new Set([
      "CAUTERIZE",
      "VOLATILE_COMBUSTION",
      "ACIDIC_PYRE",
      "HEMOTOXIN",
      "GANGRENE",
      "CYTOTOXIC_SHOCK",
      "CATATONIA",
      "BURN",
      "BLEED",
      "POISON",
      "SEPSIS",
      "DISGRACED",
      "SLOW",
      "WEAK",
      "ARMOR_BREAK",
      "VULNERABLE",
      "SLEEP",
      "STUN",
      "GRIEVOUS_WOUNDS",
      "SHIELD",
      "HASTE",
      "EMPOWER",
      "FORTIFY",
      "WARD",
      "PIERCE",
    ]);

    this.boundHandleStatus = (payload) => {
      if (payload && payload.target && payload.statuses) {
        this.render(payload.statuses, payload.target);
      }
    };

    if (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) {
      window.Mathinik.Core.EventBus.on(
        "STATUS_APPLIED",
        this.boundHandleStatus,
      );
    }
  }

  getStatusDescription(type) {
    if (
      typeof STATUS_DESCRIPTIONS !== "undefined" &&
      STATUS_DESCRIPTIONS[type]
    ) {
      const entry = STATUS_DESCRIPTIONS[type];
      return typeof entry === "object"
        ? entry.desc || entry.description || ""
        : entry;
    }
    return "Active status effect.";
  }

  render(statuses, target = "enemy", domRefs = null) {
    const isEnemy = target === "enemy";
    const domObj = domRefs || (typeof dom !== "undefined" ? dom : {});
    const containerEl = isEnemy
      ? domObj.enemyBossStatusRow ||
        domObj.enemyStatusTray ||
        domObj.enemyStatusList ||
        (typeof document !== "undefined"
          ? document.getElementById("enemyBossStatusRow") ||
            document.getElementById("enemyStatusTray")
          : null)
      : domObj.playerStatusTray ||
        domObj.playerStatusList ||
        (typeof document !== "undefined"
          ? document.getElementById("playerStatusTray")
          : null);

    const avatarSlot = isEnemy
      ? domObj.enemyAvatarSlot ||
        (typeof document !== "undefined"
          ? document.getElementById("enemyAvatarSlot")
          : null)
      : domObj.playerAvatarSlot ||
        (typeof document !== "undefined"
          ? document.getElementById("playerAvatarSlot")
          : null);

    if (avatarSlot) {
      const hasSleep = (statuses || []).some((s) => s.type === "SLEEP");
      const hasStun = (statuses || []).some((s) => s.type === "STUN");
      avatarSlot.classList.toggle("status-sleep", hasSleep);
      avatarSlot.classList.toggle("status-stun", hasStun && !hasSleep);
    }

    if (!containerEl) return;

    const validStatuses = (statuses || []).filter((st) =>
      this.LEGIT_AFFLICTIONS.has(st.type),
    );

    if (isEnemy && domObj.enemyBossStatusRow) {
      domObj.enemyBossStatusRow.classList.toggle(
        "hidden",
        validStatuses.length === 0,
      );
    }

    if (validStatuses.length === 0) {
      containerEl.innerHTML = "";
      this.lastKnownDurations[target] = {};
      if (typeof lastKnownDurations !== "undefined" && lastKnownDurations) {
        lastKnownDurations[target] = {};
      }
      return;
    }

    const grouped = {};
    validStatuses.forEach((st) => {
      if (!grouped[st.type]) {
        grouped[st.type] = {
          type: st.type,
          duration: st.duration,
          count: 1,
          value: st.value || 0,
        };
      } else {
        grouped[st.type].count += 1;
        grouped[st.type].duration = Math.max(
          grouped[st.type].duration,
          st.duration,
        );
      }
    });

    const existingBadges = containerEl.querySelectorAll("[data-status-type]");
    existingBadges.forEach((badge) => {
      const type = badge.getAttribute("data-status-type");
      if (!grouped[type]) {
        badge.remove();
      }
    });

    const currentMap = {};
    Object.values(grouped).forEach((info) => {
      currentMap[info.type] = info.duration;
      const durationsMap =
        this.lastKnownDurations[target] ||
        (typeof lastKnownDurations !== "undefined" &&
        lastKnownDurations &&
        lastKnownDurations[target]
          ? lastKnownDurations[target]
          : {});
      const prevDur = durationsMap[info.type];
      const isTick = prevDur !== undefined && info.duration < prevDur;
      const label = info.count > 1 ? `x${info.count}` : `${info.duration}t`;
      const stackCount = info.count || 1;

      let badge = containerEl.querySelector(
        `[data-status-type="${info.type}"]`,
      );
      if (badge) {
        const durSpan = badge.querySelector(".status-dur");
        if (durSpan) durSpan.textContent = label;
        const titleDiv = badge.querySelector(".stt-title");
        if (titleDiv)
          titleDiv.textContent = `${info.type} • ${stackCount} ${stackCount === 1 ? "Stack" : "Stacks"}`;
        if (isTick) {
          badge.classList.add("status-dur-tick");
          setTimeout(() => badge.classList.remove("status-dur-tick"), 300);
        }
      } else {
        badge = document.createElement("div");
        badge.setAttribute("data-status-type", info.type);
        badge.className = `status-effect-badge st-${info.type.toLowerCase()}${isTick ? " status-dur-tick" : ""}`;
        badge.style.transform = "scale(1)";

        const iconSlot = document.createElement("span");
        iconSlot.className = "status-icon-slot";
        if (
          typeof GeometryFactory !== "undefined" &&
          GeometryFactory.renderStatusSvg
        ) {
          iconSlot.innerHTML = GeometryFactory.renderStatusSvg(info.type, 16);
        } else if (
          typeof VectorRegistry !== "undefined" &&
          VectorRegistry.getStatusSvg
        ) {
          iconSlot.innerHTML = VectorRegistry.getStatusSvg(info.type, 16);
        }
        badge.appendChild(iconSlot);

        const durSpan = document.createElement("span");
        durSpan.className = "status-dur";
        durSpan.textContent = label;
        badge.appendChild(durSpan);

        const tooltip = document.createElement("div");
        tooltip.className = "status-mini-tooltip";
        tooltip.style.display = "none";
        const titleDiv = document.createElement("div");
        titleDiv.className = "stt-title";
        titleDiv.textContent = `${info.type} • ${stackCount} ${stackCount === 1 ? "Stack" : "Stacks"}`;
        tooltip.appendChild(titleDiv);
        const descDiv = document.createElement("div");
        descDiv.className = "stt-desc";
        descDiv.textContent = this.getStatusDescription(info.type);
        tooltip.appendChild(descDiv);
        badge.appendChild(tooltip);

        badge.addEventListener("mouseenter", () => {
          tooltip.style.display = "block";
        });
        badge.addEventListener("mouseleave", () => {
          tooltip.style.display = "none";
        });

        containerEl.appendChild(badge);
      }
    });

    this.lastKnownDurations[target] = currentMap;
    if (typeof lastKnownDurations !== "undefined" && lastKnownDurations) {
      lastKnownDurations[target] = currentMap;
    }
  }

  destroy() {
    if (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) {
      window.Mathinik.Core.EventBus.off(
        "STATUS_APPLIED",
        this.boundHandleStatus,
      );
    }
  }
}

const defaultStatusTrayController = new StatusTrayController();

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.UI = window.Mathinik.UI || {};
  window.Mathinik.UI.StatusTrayController = defaultStatusTrayController;
  window.StatusTrayController = defaultStatusTrayController;
  window.StatusTrayControllerClass = StatusTrayController;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    StatusTrayController,
    defaultStatusTrayController,
  };
}
