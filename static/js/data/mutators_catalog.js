const MUTATORS_CATALOG = {
  all_nighter: {
    id: "all_nighter",
    name: "ALL-NIGHTER",
    scope: "GENERAL",
    tag: "STAT TRADE",
    descPositive: "Gain +50% attack damage bonus and +25 Action Speed.",
    descNegative:
      "Between-round health recovery is disabled (0 HP restored after victory).",
    icon: "CLOCK",
    modifiers: {
      disableRoundHeal: true,
      dmgBonus: 0.5,
      spdBonus: 25,
    },
  },
  floating_point: {
    id: "floating_point",
    name: "FLOATING-POINT",
    scope: "GENERAL",
    tag: "RULE TWIST",
    descPositive:
      "Grants +10s solve time and Fast Solve critical hits deal +25% bonus critical damage.",
    descNegative:
      "Equation generator introduces decimal operands and fractions.",
    icon: "GRID",
    modifiers: {
      hasFloatingPoint: true,
      timerBonusSeconds: 10,
      critDmgBonus: 0.25,
    },
  },
  blind_grading: {
    id: "blind_grading",
    name: "BLIND GRADING",
    scope: "GENERAL",
    tag: "TACTICAL BLIND",
    descPositive: "Fast Solve critical timer window is widened by +25%.",
    descNegative:
      "Enemy intent magnitudes and Action Value timeline counters are hidden.",
    icon: "EYE_OFF",
    modifiers: {
      hideEnemyIntents: true,
      critWindowBonus: 0.25,
    },
  },
  pop_quiz: {
    id: "pop_quiz",
    name: "POP QUIZ",
    scope: "GENERAL",
    tag: "ARITHMETIC STRAIN",
    descPositive:
      "Correct answers grant an immediate +15% player Action Value advance.",
    descNegative:
      "Equations feature +1 additional chained arithmetic operational term.",
    icon: "LIST_PLUS",
    modifiers: {
      chainedTerms: 1,
      avAdvanceBonus: 0.15,
    },
  },
  honor_code: {
    id: "honor_code",
    name: "HONOR CODE",
    scope: "GENERAL",
    tag: "RISK / REWARD",
    descPositive: "Base player attack power is increased by +20%.",
    descNegative:
      "Blunder damage taken is increased by 50% and composure immediately breaks to 0.",
    icon: "SHIELD_ALERT",
    modifiers: {
      atkMultiplier: 1.2,
      blunderDmgMultiplier: 1.5,
      blunderInstantShatter: true,
    },
  },
  strict_proctor: {
    id: "strict_proctor",
    name: "STRICT PROCTOR",
    scope: "OVERWORLD",
    tag: "TIMING STRAIN",
    descPositive: "Critical hit strikes deal +40% bonus damage.",
    descNegative: "Fast Solve critical timer window is narrowed by 35%.",
    icon: "STOPWATCH",
    modifiers: {
      critDmgBonus: 0.4,
      critWindowReduction: 0.35,
    },
  },
  bell_curve: {
    id: "bell_curve",
    name: "BELL CURVE",
    scope: "OVERWORLD",
    tag: "ACADEMIC CURVE",
    descPositive:
      "Standard solves within median time window gain +25% curved damage bonus.",
    descNegative:
      "Fast Solve critical multipliers are normalized to 1.0x (no fast solve crit bonus).",
    icon: "TRENDING_UP",
    modifiers: {
      bellCurveStandardDmgBonus: 0.25,
      bellCurveNormalizeCrits: true,
    },
  },
  surprise_inspection: {
    id: "surprise_inspection",
    name: "SURPRISE INSPECTION",
    scope: "OVERWORLD",
    tag: "RULE TWIST",
    descPositive: "Generates +10 temporary Shield on every correct solve.",
    descNegative:
      "20% of equations feature a masked operator [ ? ] that must be deduced.",
    icon: "HELP_CIRCLE",
    modifiers: {
      shieldPerSolve: 10,
      maskedOperatorChance: 0.2,
    },
  },
  mandatory_attendance: {
    id: "mandatory_attendance",
    name: "MANDATORY ATTENDANCE",
    scope: "OVERWORLD",
    tag: "STAT DRAIN",
    descPositive:
      "Candidate starts every combat encounter with +10 Agility evasion pips.",
    descNegative: "Player healing and shield generation are reduced by 35%.",
    icon: "USER_CHECK",
    modifiers: {
      startAgility: 10,
      healingReduction: 0.35,
      shieldReduction: 0.35,
    },
  },
  tenure_review: {
    id: "tenure_review",
    name: "TENURE REVIEW",
    scope: "OVERWORLD",
    tag: "BOSS STEROID",
    descPositive:
      "Breaking boss composure deals 25% of boss max HP as immediate True Damage.",
    descNegative:
      "Minibosses and Bosses gain +25% max HP and +1 Composure bar.",
    icon: "AWARD",
    modifiers: {
      bossHpMultiplier: 1.25,
      bossExtraComposure: 1,
      shatterTrueDmgPct: 0.25,
    },
  },
  bitwise_blackout: {
    id: "bitwise_blackout",
    name: "BITWISE BLACKOUT",
    scope: "NETHERCORE",
    tag: "INTERFACE BLIND",
    descPositive: "All candidate attacks gain +12 baseline Penetration.",
    descNegative:
      "Fraction reduction hints and operand simplification previews are disabled.",
    icon: "TERMINAL_OFF",
    modifiers: {
      penBonus: 12,
      disableHints: true,
    },
  },
  entropy_leak: {
    id: "entropy_leak",
    name: "ENTROPY LEAK",
    scope: "NETHERCORE",
    tag: "ATTRITION",
    descPositive:
      "Correct answers discharge a 15 True Damage shockwave to the enemy.",
    descNegative:
      "Candidate drains 1 HP every 2 seconds while a problem is unresolved.",
    icon: "ACTIVITY",
    modifiers: {
      tickDrainHp: 1,
      tickDrainIntervalSeconds: 2,
      solveShockwaveTrueDmg: 15,
    },
  },
  recursion_depth: {
    id: "recursion_depth",
    name: "RECURSION DEPTH",
    scope: "NETHERCORE",
    tag: "ARITHMETIC STRAIN",
    descPositive:
      "Candidate Magic damage ignores 25% of enemy Magic Resistance.",
    descNegative:
      "Modular arithmetic problems use double-digit composite moduli.",
    icon: "REFRESH_CW",
    modifiers: {
      resBypassPct: 0.25,
      compositeModuli: true,
    },
  },
  buffer_overflow: {
    id: "buffer_overflow",
    name: "BUFFER OVERFLOW",
    scope: "NETHERCORE",
    tag: "INPUT DECAY",
    descPositive: "Solves completed under 3 seconds gain +25% bonus damage.",
    descNegative:
      "Input field clears automatically if idle for more than 4 seconds.",
    icon: "ALERT_OCTAGON",
    modifiers: {
      inputTimeoutSeconds: 4,
      rapidSolveThresholdSeconds: 3,
      rapidSolveDmgBonus: 0.25,
    },
  },
  null_pointer: {
    id: "null_pointer",
    name: "NULL POINTER",
    scope: "NETHERCORE",
    tag: "ENEMY CORRUPTION",
    descPositive:
      "Physical attacks gain a 25% chance to inflict Armor Break on the enemy.",
    descNegative:
      "Enemy attacks penetrate 20% of player Defense and Magic Resistance.",
    icon: "CODE_ERROR",
    modifiers: {
      enemyPenPct: 0.2,
      armorBreakChance: 0.25,
      armorBreakAmt: 15,
    },
  },
};

const MUTATORS_LIST = Object.values(MUTATORS_CATALOG);

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    MUTATORS_CATALOG,
    MUTATORS_LIST,
  };
} else if (typeof window !== "undefined") {
  window.MUTATORS_CATALOG = MUTATORS_CATALOG;
  window.MUTATORS_LIST = MUTATORS_LIST;
}
