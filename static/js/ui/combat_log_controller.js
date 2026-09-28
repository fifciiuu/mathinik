class CombatLogController {
  constructor(container = null) {
    this.container = container;
    this.maxEntries = 40;
    this.boundHandleLog = (payload) => {
      const msg =
        typeof payload === "string"
          ? payload
          : payload && payload.message
            ? payload.message
            : "";
      if (msg) this.addEntry(msg);
    };

    if (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) {
      window.Mathinik.Core.EventBus.on("COMBAT_LOG", this.boundHandleLog);
    }
  }

  setContainer(container) {
    this.container = container;
  }

  escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  addEntry(msg, targetContainer = null) {
    const container =
      targetContainer ||
      this.container ||
      (typeof dom !== "undefined" &&
        dom &&
        (dom.combatLogContainer || dom.combatFeed)) ||
      (typeof document !== "undefined" &&
        (document.getElementById("combatLogContainer") ||
          document.getElementById("combatFeed")));

    if (!container) return null;

    const entry = document.createElement("div");
    entry.className = "log-entry combat-log-entry";

    let pillClass = "pill-system";
    let pillText = "INFO";

    if (
      msg.includes("[SET]") ||
      msg.includes("SET ACTIVATED") ||
      msg.includes("SET NOT ACTIVATED")
    ) {
      pillClass = "pill-set";
      pillText = "SET";
      entry.classList.add("log-entry-set");
    } else if (msg.includes("Fast Solve") || msg.includes("Critical")) {
      pillClass = "pill-crit";
      pillText = "CRIT";
      entry.classList.add("log-entry-crit");
    } else if (
      msg.includes("fumbled") ||
      msg.includes("Mistake") ||
      msg.includes("Time expired") ||
      msg.includes("MISS") ||
      msg.includes("TIMEOUT")
    ) {
      pillClass = "pill-blunder";
      pillText = "BLUNDER";
      entry.classList.add("log-entry-blunder");
    } else if (
      msg.includes("Shield") ||
      msg.includes("gained") ||
      msg.includes("Ward")
    ) {
      pillClass = "pill-shield";
      pillText = "DEFENSE";
      entry.classList.add("log-entry-shield");
    } else if (
      msg.includes("defeated") ||
      msg.includes("VICTORY") ||
      msg.includes("cleared")
    ) {
      pillClass = "pill-victory";
      pillText = "VICTORY";
      entry.classList.add("log-entry-victory");
    } else if (
      msg.includes("deals") ||
      msg.includes("Normal Hit") ||
      msg.includes("Solve:") ||
      msg.includes("Cheat Sheet")
    ) {
      pillClass = "pill-player";
      pillText = "PLAYER";
      entry.classList.add("log-entry-player");
    } else if (msg.includes("cast") || msg.includes("used")) {
      pillClass = "pill-enemy";
      pillText = "ENEMY";
      entry.classList.add("log-entry-enemy");
    }

    const now = new Date();
    const timeStr = `${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;

    entry.innerHTML = `
      <span class="log-time">${timeStr}</span>
      <span class="log-pill ${pillClass}">${pillText}</span>
      <span class="log-text">${this.escapeHtml(msg)}</span>
    `;

    container.appendChild(entry);
    if (container.children && container.children.length > this.maxEntries) {
      container.firstElementChild.remove();
    }
    container.scrollTop = container.scrollHeight;
    return entry;
  }

  clear() {
    if (this.container) {
      this.container.innerHTML = "";
    }
  }

  destroy() {
    if (typeof window !== "undefined" && window.Mathinik?.Core?.EventBus) {
      window.Mathinik.Core.EventBus.off("COMBAT_LOG", this.boundHandleLog);
    }
  }
}

const defaultCombatLogController = new CombatLogController();

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.UI = window.Mathinik.UI || {};
  window.Mathinik.UI.CombatLogController = defaultCombatLogController;
  window.CombatLogController = defaultCombatLogController;
  window.CombatLogControllerClass = CombatLogController;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    CombatLogController,
    defaultCombatLogController,
  };
}
