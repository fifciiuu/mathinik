const PERKS_CATALOG = {
  scholar_quill: {
    id: "scholar_quill",
    name: "Scholar Quill",
    tier: "COMMON",
    set: "SCHOLAR",
    assetKey: "common_atk",
    type: "FLAT_STAT",
    stat: "atk",
    value: 6,
    desc: "+6 Base Attack Damage",
  },
  scholar_textbook: {
    id: "scholar_textbook",
    name: "Standard Textbook",
    tier: "COMMON",
    set: "SCHOLAR",
    assetKey: "common_hp",
    type: "FLAT_STAT",
    stat: "maxHp",
    value: 25,
    desc: "+25 Maximum Health",
  },
  scholar_spectacles: {
    id: "scholar_spectacles",
    name: "Prism Spectacles",
    tier: "RARE",
    set: "SCHOLAR",
    assetKey: "rare_crit_boost",
    type: "CONDITIONAL",
    trigger: "ON_FAST_SOLVE",
    effect: "SHIELD_ON_CRIT",
    value: 12,
    desc: "Fast Solves grant 12 temporary Shield",
  },
  scholar_thesis: {
    id: "scholar_thesis",
    name: "Magnum Opus Thesis",
    tier: "EPIC",
    set: "SCHOLAR",
    assetKey: "epic_reroll",
    type: "NEW_VERB",
    verb: "REROLL",
    charges: 1,
    desc: "Grants Reroll: Replace current math problem once per battle",
  },

  overclock_resistor: {
    id: "overclock_resistor",
    name: "Precision Resistor",
    tier: "COMMON",
    set: "OVERCLOCKER",
    assetKey: "common_spd",
    type: "FLAT_STAT",
    stat: "spd",
    value: 12,
    desc: "+12 Action Speed (Reduces AV interval)",
  },
  overclock_oscillator: {
    id: "overclock_oscillator",
    name: "Crystal Oscillator",
    tier: "RARE",
    set: "OVERCLOCKER",
    assetKey: "rare_crit_boost",
    type: "CONDITIONAL",
    trigger: "ON_COMBO_5",
    effect: "ATK_SPEED_BURST",
    value: 15,
    desc: "At 5+ Combo Streak, gain +15 SPD",
  },
  overclock_bypass: {
    id: "overclock_bypass",
    name: "Buffer Bypass",
    tier: "EPIC",
    set: "OVERCLOCKER",
    assetKey: "epic_lifesteal",
    type: "NEW_VERB",
    verb: "LIFESTEAL",
    value: 0.15,
    desc: "Grants Lifesteal: Heal for 15% of damage dealt on Fast Solves",
  },
  overclock_core: {
    id: "overclock_core",
    name: "Superconductor Core",
    tier: "LEGENDARY",
    set: "OVERCLOCKER",
    assetKey: "legendary_overclock",
    type: "BUILD_DEFINING",
    effect: "DOUBLE_ACTION_ADVANCE",
    desc: "Doubles player Action Advance on Fast Solves from 20% to 40%",
  },

  crammer_instant_coffee: {
    id: "crammer_instant_coffee",
    name: "3-in-1 Instant Coffee",
    tier: "COMMON",
    set: "CRAMMER",
    assetKey: "common_spd",
    type: "FLAT_STAT",
    stat: "spd",
    value: 8,
    desc: "+8 Action Speed",
  },
  crammer_eraser: {
    id: "crammer_eraser",
    name: "Correction Tape",
    tier: "RARE",
    set: "CRAMMER",
    assetKey: "rare_dodge_heal",
    type: "CONDITIONAL",
    trigger: "ON_DODGE",
    effect: "HEAL_ON_DODGE",
    value: 10,
    desc: "Dodging an enemy attack restores 10 HP",
  },
  crammer_panic_button: {
    id: "crammer_panic_button",
    name: "Emergency Cheat Sheet",
    tier: "EPIC",
    set: "CRAMMER",
    assetKey: "epic_reroll",
    type: "NEW_VERB",
    verb: "AUTO_SOLVE",
    charges: 1,
    desc: "Grants Skip: Instantly solves current problem once per round",
  },
  legendary_euler: {
    id: "legendary_euler",
    name: "Euler's Identity Shield",
    tier: "LEGENDARY",
    set: null,
    assetKey: "legendary_euler",
    type: "BUILD_DEFINING",
    effect: "MISTAKE_ABSORB",
    desc: "First wrong answer or timeout per battle absorbs 50% damage as Shield",
  },
  legendary_all_nighter: {
    id: "legendary_all_nighter",
    name: "All-Nighter Thesis Marathon",
    tier: "LEGENDARY",
    set: null,
    assetKey: "legendary_overclock",
    type: "BUILD_DEFINING",
    effect: "PERSISTENT_HP_DAMAGE_BUFF",
    atkBonusPercent: 0.5,
    spdBonus: 25,
    desc: "Health no longer resets between rounds, but you deal +50% bonus damage and gain +25 SPD",
  },
  intimidation_stare: {
    id: "intimidation_stare",
    name: "Intimidation: Cold Glare",
    tier: "RARE",
    set: null,
    assetKey: "rare_crit_boost",
    type: "CONDITIONAL",
    effect: "INTIMIDATION_NORMAL",
    value: 0.1,
    desc: "+10% Blunder Chance for standard enemies",
  },
  intimidation_presence: {
    id: "intimidation_presence",
    name: "Intimidation: Dean's Aura",
    tier: "EPIC",
    set: null,
    assetKey: "epic_lifesteal",
    type: "CONDITIONAL",
    effect: "INTIMIDATION_MINIBOSS",
    value: 0.1,
    desc: "+10% Blunder Chance for Mini-Bosses",
  },
  intimidation_prestige: {
    id: "intimidation_prestige",
    name: "Intimidation: Apex Prestige",
    tier: "LEGENDARY",
    set: null,
    assetKey: "legendary_overclock",
    type: "BUILD_DEFINING",
    effect: "INTIMIDATION_BOSS",
    value: 0.08,
    desc: "+8% Blunder Chance for Bosses",
  },
};

const PERK_SETS = {
  SCHOLAR: {
    name: "Scholar Set",
    twoPieceDesc: "Start each battle with 18 Shield",
    threePieceDesc: "Every correct answer restores 5 HP",
    twoPiece: { type: "BATTLE_START_SHIELD", value: 18 },
    threePiece: { type: "SOLVE_HEAL", value: 5 },
  },
  OVERCLOCKER: {
    name: "Overclocker Set",
    twoPieceDesc: "+10 Base SPD",
    threePieceDesc: "Fast Solves grant +10% additional Action Advance",
    twoPiece: { type: "STAT_SPD", value: 10 },
    threePiece: { type: "EXTRA_ACTION_ADVANCE", value: 10 },
  },
  CRAMMER: {
    name: "Crammer Set",
    twoPieceDesc: "+5% Dodge chance per Agility stack",
    threePieceDesc: "While below 40% HP, all attacks deal +40% bonus damage",
    twoPiece: { type: "EXTRA_AGI_DODGE", value: 0.05 },
    threePiece: { type: "CRISIS_DAMAGE", value: 0.4 },
  },
};

class PerkDraftingManager {
  static getSetCounts(ownedPerkIds = []) {
    const counts = {};
    ownedPerkIds.forEach((id) => {
      const perk = PERKS_CATALOG[id];
      if (perk && perk.set) {
        counts[perk.set] = (counts[perk.set] || 0) + 1;
      }
    });
    return counts;
  }

  static getActiveSetBonuses(ownedPerkIds = []) {
    const counts = this.getSetCounts(ownedPerkIds);
    const activeBonuses = [];

    Object.keys(counts).forEach((setName) => {
      const setDef = PERK_SETS[setName];
      const count = counts[setName];
      if (!setDef) return;

      if (count >= 2) {
        activeBonuses.push({
          setName: setDef.name,
          tier: 2,
          desc: setDef.twoPieceDesc,
          bonus: setDef.twoPiece,
        });
      }
      if (count >= 3) {
        activeBonuses.push({
          setName: setDef.name,
          tier: 3,
          desc: setDef.threePieceDesc,
          bonus: setDef.threePiece,
        });
      }
    });

    return activeBonuses;
  }

  static generateDraftPool(ownedPerkIds = [], floorNumber = 1, isBoss = false) {
    const ownedSetCounts = this.getSetCounts(ownedPerkIds);
    const allPerks = Object.values(PERKS_CATALOG).filter(
      (p) => !ownedPerkIds.includes(p.id),
    );

    let commonWeight = 0.6;
    let rareWeight = 0.28;
    let epicWeight = 0.1;
    let legendaryWeight = 0.02;

    if (isBoss) {
      commonWeight = 0.1;
      rareWeight = 0.35;
      epicWeight = 0.35;
      legendaryWeight = 0.2;
    } else if (floorNumber % 5 === 0) {
      commonWeight = 0.3;
      rareWeight = 0.45;
      epicWeight = 0.2;
      legendaryWeight = 0.05;
    }

    function rollTier() {
      const r = Math.random();
      if (r < legendaryWeight) return "LEGENDARY";
      if (r < legendaryWeight + epicWeight) return "EPIC";
      if (r < legendaryWeight + epicWeight + rareWeight) return "RARE";
      return "COMMON";
    }

    const draft = [];
    const chosenIds = new Set();

    while (draft.length < 3 && allPerks.length > draft.length) {
      const targetTier = rollTier();
      let candidates = allPerks.filter(
        (p) => p.tier === targetTier && !chosenIds.has(p.id),
      );
      if (candidates.length === 0) {
        candidates = allPerks.filter((p) => !chosenIds.has(p.id));
      }
      if (candidates.length === 0) {
        break;
      }

      const weighted = [];
      candidates.forEach((cand) => {
        let weight = 1;
        if (
          cand.set &&
          (ownedSetCounts[cand.set] === 1 || ownedSetCounts[cand.set] === 2)
        ) {
          weight = 3;
        }
        for (let i = 0; i < weight; i++) {
          weighted.push(cand);
        }
      });

      const selected = weighted[Math.floor(Math.random() * weighted.length)];
      chosenIds.add(selected.id);
      draft.push(selected);
    }

    return draft;
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    PERKS_CATALOG,
    PERK_SETS,
    PerkDraftingManager,
  };
} else if (typeof window !== "undefined") {
  window.PERKS_CATALOG = PERKS_CATALOG;
  window.PERK_SETS = PERK_SETS;
  window.PerkDraftingManager = PerkDraftingManager;
}
