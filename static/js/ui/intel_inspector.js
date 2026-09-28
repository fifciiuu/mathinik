class IntelInspector {
  constructor() {
    this.STAT_ROW_DEFINITIONS = [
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
            const dodgeRate = Math.min(0.55, pipDodge + perkDodge);
            return `${Math.round(dodgeRate * 100)}%`;
          }
          const blunderRate = Math.round(
            (typeof combatEngine !== "undefined" &&
            combatEngine?.calculateEnemyBlunderChance
              ? combatEngine.calculateEnemyBlunderChance()
              : entity.currentBlunderRate || 0.04) * 100,
          );
          return `${blunderRate}%`;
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
            const drain = Math.round((entity.lifesteal || 0) * 100);
            return `${drain}%`;
          }
          return entity.currentIntent
            ? entity.currentIntent.label ||
                entity.currentIntent.name ||
                "Attack"
            : "Attack";
        },
      },
    ];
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

  renderEntityStatItems(entity, isPlayer, gridEl) {
    if (!gridEl) return;
    gridEl.innerHTML = "";
    if (!entity) {
      const emptyDiv = document.createElement("div");
      emptyDiv.className = "combat-stat-item";
      emptyDiv.innerHTML =
        '<span class="combat-stat-label">Status</span><span class="combat-stat-val" style="color: var(--text-dim)">None</span>';
      gridEl.appendChild(emptyDiv);
      return;
    }

    const legitSet =
      (typeof Mathinik !== "undefined" &&
        Mathinik.UI?.StatusTrayController?.LEGIT_AFFLICTIONS) ||
      (typeof LEGIT_AFFLICTIONS !== "undefined"
        ? LEGIT_AFFLICTIONS
        : new Set([
            "BURN",
            "BLEED",
            "POISON",
            "SEPSIS",
            "DISGRACED",
            "SHIELD",
            "STUN",
            "SLEEP",
            "FORTIFY",
            "WARD",
            "HASTE",
            "WEAK",
            "SLOW",
            "ARMOR_BREAK",
            "VULNERABLE",
            "PIERCE",
          ]));

    this.STAT_ROW_DEFINITIONS.forEach((row) => {
      const itemEl = document.createElement("div");
      itemEl.className = `combat-stat-item${row.isTop ? " row-top" : ""}`;

      const label = row.label || (row.getLabel ? row.getLabel(isPlayer) : "");
      const tooltipTitle =
        row.tooltipTitle ||
        (row.getTooltipTitle ? row.getTooltipTitle(isPlayer) : label);
      const tooltipDesc =
        row.tooltipDesc ||
        (row.getTooltipDesc ? row.getTooltipDesc(isPlayer) : "");
      const valClass =
        row.valClass !== undefined
          ? row.valClass
          : row.getValClass
            ? row.getValClass(isPlayer)
            : "";

      const labelEl = document.createElement("span");
      labelEl.className = "combat-stat-label";
      labelEl.textContent = label;
      itemEl.appendChild(labelEl);

      if (row.isAffliction) {
        const statuses = (entity.statuses || []).filter((st) =>
          legitSet.has(st.type),
        );
        if (statuses.length === 0) {
          const valEl = document.createElement("span");
          valEl.className = "combat-stat-val";
          valEl.style.color = "var(--text-dim)";
          valEl.textContent = "None";
          itemEl.appendChild(valEl);
        } else {
          const listEl = document.createElement("div");
          listEl.className = "combat-afflictions-list";
          const grouped = {};
          statuses.forEach((st) => {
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
          Object.values(grouped).forEach((info) => {
            const badge = document.createElement("div");
            badge.className = `status-effect-badge st-${info.type.toLowerCase()}`;
            const iconSlot = document.createElement("span");
            iconSlot.className = "status-icon-slot";
            if (
              typeof GeometryFactory !== "undefined" &&
              GeometryFactory.renderStatusSvg
            ) {
              iconSlot.innerHTML = GeometryFactory.renderStatusSvg(
                info.type,
                14,
              );
            } else if (
              typeof VectorRegistry !== "undefined" &&
              VectorRegistry.getStatusSvg
            ) {
              iconSlot.innerHTML = VectorRegistry.getStatusSvg(info.type, 14);
            }
            badge.appendChild(iconSlot);

            const durSpan = document.createElement("span");
            durSpan.className = "status-dur";
            durSpan.textContent =
              info.count > 1 ? `x${info.count}` : `${info.duration}t`;
            badge.appendChild(durSpan);

            const sttTip = document.createElement("div");
            sttTip.className = "status-mini-tooltip";
            sttTip.style.display = "none";
            const sttTitle = document.createElement("div");
            sttTitle.className = "stt-title";
            const sttStackCount = info.count || 1;
            sttTitle.textContent = `${info.type} • ${sttStackCount} ${sttStackCount === 1 ? "Stack" : "Stacks"}`;
            sttTip.appendChild(sttTitle);
            const sttDesc = document.createElement("div");
            sttDesc.className = "stt-desc";
            sttDesc.textContent = this.getStatusDescription(info.type);
            sttTip.appendChild(sttDesc);
            badge.appendChild(sttTip);

            badge.addEventListener("mouseenter", () => {
              sttTip.style.display = "block";
            });
            badge.addEventListener("mouseleave", () => {
              sttTip.style.display = "none";
            });

            listEl.appendChild(badge);
          });
          itemEl.appendChild(listEl);
        }
      } else {
        const valEl = document.createElement("span");
        valEl.className = `combat-stat-val ${valClass}`.trim();
        valEl.textContent = row.getValue ? row.getValue(entity, isPlayer) : "";
        itemEl.appendChild(valEl);
      }

      const tooltipEl = document.createElement("div");
      tooltipEl.className = "stat-hover-tooltip";
      const ttTitle = document.createElement("div");
      ttTitle.className = "stt-title";
      ttTitle.textContent = tooltipTitle;
      tooltipEl.appendChild(ttTitle);
      const ttDesc = document.createElement("div");
      ttDesc.className = "stt-desc";
      ttDesc.textContent = tooltipDesc;
      tooltipEl.appendChild(ttDesc);
      itemEl.appendChild(tooltipEl);

      gridEl.appendChild(itemEl);
    });
  }

  renderCombatStatsOverview(player, enemy, playerGridEl, enemyGridEl) {
    if (playerGridEl) {
      this.renderEntityStatItems(player, true, playerGridEl);
    }
    if (enemyGridEl) {
      this.renderEntityStatItems(enemy, false, enemyGridEl);
    }
  }

  updatePlayerIntelTooltip(player, domRefs = null) {
    const domObj = domRefs || (typeof dom !== "undefined" ? dom : {});
    if (!domObj.playerIntelTooltip || !player) return;

    if (domObj.intelPlayerName) {
      domObj.intelPlayerName.textContent =
        (typeof window !== "undefined" &&
          window.BATTLE_CONFIG &&
          window.BATTLE_CONFIG.player_name) ||
        player.name ||
        (domObj.playerName ? domObj.playerName.textContent : "Student");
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
      traitQuick = "120 HP, 12 ATK, 95 SPD, durable frontline builder";
      critWindowPct = 30;
    }

    if (domObj.intelPlayerMajor)
      domObj.intelPlayerMajor.textContent = majorLabel;
    if (domObj.intelPlayerTrait)
      domObj.intelPlayerTrait.textContent = traitQuick;
    if (domObj.intelCritWindow)
      domObj.intelCritWindow.textContent = `${critWindowPct}%`;
  }

  renderSyllabus(containerEl, ownedPerks = []) {
    if (typeof renderSyllabusMatrix === "function") {
      return renderSyllabusMatrix(containerEl, ownedPerks);
    }
    if (
      typeof window !== "undefined" &&
      typeof window.renderSyllabusMatrix === "function"
    ) {
      return window.renderSyllabusMatrix(containerEl, ownedPerks);
    }
    if (!containerEl) return;
    containerEl.innerHTML = `<div class="syllabus-empty">Owned Perks: ${ownedPerks.length}</div>`;
  }

  initTooltipManager() {
    if (typeof document === "undefined") return;
    document.querySelectorAll(".has-tactical-tooltip").forEach((trigger) => {
      const tipId = trigger.getAttribute("data-tooltip-id");
      const tip = tipId
        ? document.getElementById(tipId)
        : trigger.querySelector(".tactical-tooltip");
      if (!tip) return;
      trigger.addEventListener("mouseenter", () => {
        tip.style.display = "block";
      });
      trigger.addEventListener("mouseleave", () => {
        tip.style.display = "none";
      });
    });
  }
}

const defaultIntelInspector = new IntelInspector();

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.UI = window.Mathinik.UI || {};
  window.Mathinik.UI.IntelInspector = defaultIntelInspector;
  window.IntelInspector = defaultIntelInspector;
  window.IntelInspectorClass = IntelInspector;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    IntelInspector,
    defaultIntelInspector,
  };
}
