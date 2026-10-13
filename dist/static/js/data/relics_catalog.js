const RELICS_CATALOG = {
  relic_pythagoras_tetractys: {
    id: "relic_pythagoras_tetractys",
    bossId: "boss_pythagoras",
    name: "Pythagoras's Sacred Tetractys",
    round: 5,
    realm: "OVERWORLD",
    icon: "TRIANGLE",
    tier: "BOSS_RELIC",
    desc: "Harmonic Geometry: Attacks landing on Fast Solve deal +35% Critical Damage.",
    lore: "An esoteric triangular arrangement of ten points representing the cosmos and numerical harmony.",
    effect: {
      type: "FAST_SOLVE_CRIT_MULT",
      value: 0.35,
    },
  },
  relic_babbage_difference_engine: {
    id: "relic_babbage_difference_engine",
    bossId: "boss_babbage",
    name: "Babbage's Difference Engine",
    round: 5,
    realm: "NETHERCORE",
    icon: "GEAR",
    tier: "BOSS_RELIC",
    desc: "Mechanical Precision: Shield generation increased by +50%; each correct solve grants +3 Shield.",
    lore: "Interlocking brass gears designed to tabulate polynomial equations with unflinching clockwork rigor.",
    effect: {
      type: "SHIELD_SYNTHESIS",
      shieldBonusPct: 0.5,
      shieldPerSolve: 3,
    },
  },
  relic_newton_gravitational_core: {
    id: "relic_newton_gravitational_core",
    bossId: "boss_newton",
    name: "Newton's Gravitational Core",
    round: 10,
    realm: "OVERWORLD",
    icon: "APPLE",
    tier: "BOSS_RELIC",
    desc: "Universal Attraction: Correct solves exert gravitational drag, delaying enemy Action Value by +12 AV.",
    lore: "A dense orbital mass reflecting the inverse-square law governing celestial mechanics.",
    effect: {
      type: "ENEMY_AV_DELAY_ON_SOLVE",
      delayAv: 12,
    },
  },
  relic_tesla_resonant_coil: {
    id: "relic_tesla_resonant_coil",
    bossId: "boss_tesla",
    name: "Tesla's Resonant Coil",
    round: 10,
    realm: "NETHERCORE",
    icon: "LIGHTNING",
    tier: "BOSS_RELIC",
    desc: "High-Frequency Induction: Every 2nd correct solve discharges an electric arc for 16 bonus true damage.",
    lore: "An ungrounded resonant transformer radiating resonant electromagnetic potential.",
    effect: {
      type: "PERIODIC_TRUE_DAMAGE",
      interval: 2,
      damage: 16,
    },
  },
  relic_gauss_bell_compass: {
    id: "relic_gauss_bell_compass",
    bossId: "boss_gauss",
    name: "Gauss's Bell Compass",
    round: 15,
    realm: "OVERWORLD",
    icon: "COMPASS",
    tier: "BOSS_RELIC",
    desc: "Gaussian Elimination: Player damage output is flatly increased by +25%, and blunder recoil damage is reduced by 50%.",
    lore: "The drafting tool of the Prince of Mathematicians, centering probability around absolute excellence.",
    effect: {
      type: "DAMAGE_FLOOR_AND_BLUNDER_RESIST",
      damageBoostPct: 0.25,
      blunderDmgCutPct: 0.5,
    },
  },
  relic_lovelace_analytical_loom: {
    id: "relic_lovelace_analytical_loom",
    bossId: "boss_lovelace",
    name: "Lovelace's Analytical Loom",
    round: 15,
    realm: "NETHERCORE",
    icon: "KEY",
    tier: "BOSS_RELIC",
    desc: "Algorithmic Synthesis: Generating Shield recovers 3 HP; taking damage automatically constructs 4 Shield.",
    lore: "The analytical engine weaves algebraical patterns just as the Jacquard loom weaves flowers and leaves.",
    effect: {
      type: "SHIELD_HEALTH_WEAVE",
      healOnShield: 3,
      shieldOnDamaged: 4,
    },
  },
  relic_kinetic_overdrive: {
    id: "relic_kinetic_overdrive",
    bossId: "boss_euler",
    name: "Euler's Kinetic Overdrive",
    round: 20,
    realm: "OVERWORLD",
    icon: "BOLT",
    tier: "BOSS_RELIC",
    desc: "Kinetic Accelerator: Expands Agility cap to 10 (scaling dodge to 30%). Fast Solves deal +15% passive AoE composure damage to crack Stagger bars.",
    lore: "A polyhedral kinetic resonator that channels mathematical momentum into blistering agility and shockwaves.",
    effect: {
      type: "KINETIC_OVERDRIVE",
      agiCap: 10,
      maxDodge: 0.3,
      passiveComposurePct: 0.15,
    },
  },
  relic_neumann_quantum_core: {
    id: "relic_neumann_quantum_core",
    bossId: "boss_neumann",
    name: "Von Neumann's Replicating Core",
    round: 20,
    realm: "NETHERCORE",
    icon: "CHIP",
    tier: "BOSS_RELIC",
    desc: "Stored Architecture: Each turn, storing unspent Action Value synthesizes +10 Shield, and fast solves replicate +20% bonus true damage.",
    lore: "A self-replicating universal automaton matrix unifying stored memory and computational throughput.",
    effect: {
      type: "STORED_ARCHITECTURE",
      shieldOnStoredAv: 10,
      fastSolveTrueBonusPct: 0.2,
    },
  },
  relic_einstein_spacetime_warp: {
    id: "relic_einstein_spacetime_warp",
    bossId: "boss_einstein",
    name: "Einstein's Spacetime Warp",
    round: 30,
    realm: "OVERWORLD",
    icon: "ATOM",
    tier: "BOSS_RELIC",
    desc: "Relativistic Dilation: Turn timer duration is extended by +25%, and player base Speed is increased by +15.",
    lore: "The cosmic fabric bends in the presence of mass and extreme cognitive momentum.",
    effect: {
      type: "SPACETIME_SPEED_TIMER",
      timerExtendPct: 0.25,
      speedBonus: 15,
    },
  },
  relic_turing_halting_oracle: {
    id: "relic_turing_halting_oracle",
    bossId: "boss_turing",
    name: "Turing's Halting Oracle",
    round: 30,
    realm: "NETHERCORE",
    icon: "TERMINAL",
    tier: "BOSS_RELIC",
    desc: "Decidability Safeguard: The first blunder or turn timeout in every round is completely negated.",
    lore: "An idealized theoretical machine capable of resolving undecidable state transitions.",
    effect: {
      type: "FIRST_BLUNDER_NEGATED",
    },
  },
};

const BOSS_TO_RELIC_MAP = {
  boss_pythagoras: "relic_pythagoras_tetractys",
  boss_babbage: "relic_babbage_difference_engine",
  boss_newton: "relic_newton_gravitational_core",
  boss_tesla: "relic_tesla_resonant_coil",
  boss_gauss: "relic_gauss_bell_compass",
  boss_lovelace: "relic_lovelace_analytical_loom",
  boss_euler: "relic_kinetic_overdrive",
  boss_neumann: "relic_neumann_quantum_core",
  boss_einstein: "relic_einstein_spacetime_warp",
  boss_turing: "relic_turing_halting_oracle",
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { RELICS_CATALOG, BOSS_TO_RELIC_MAP, getRelicIconSvg };
} else if (typeof window !== "undefined") {
  window.RELICS_CATALOG = RELICS_CATALOG;
  window.BOSS_TO_RELIC_MAP = BOSS_TO_RELIC_MAP;
  window.getRelicIconSvg = getRelicIconSvg;
}

function getRelicIconSvg(relicKeyOrId, size = 44, color = "#facc15") {
  const key = String(relicKeyOrId || "").toLowerCase();
  let inner = "";

  if (
    key.includes("pythagoras") ||
    key.includes("tetractys") ||
    key === "triangle"
  ) {
    inner = `
      <polygon points="22,6 38,36 6,36" stroke="${color}" stroke-width="2" fill="none" stroke-linejoin="round" />
      <line x1="22" y1="11" x2="22" y2="32" stroke="${color}" stroke-width="0.8" stroke-dasharray="1 2" opacity="0.6" />
      <circle cx="22" cy="11" r="2.2" fill="${color}" />
      <circle cx="17.5" cy="18" r="2" fill="${color}" />
      <circle cx="26.5" cy="18" r="2" fill="${color}" />
      <circle cx="13" cy="25" r="2" fill="${color}" />
      <circle cx="22" cy="25" r="2" fill="${color}" />
      <circle cx="31" cy="25" r="2" fill="${color}" />
      <circle cx="8.5" cy="32" r="2" fill="${color}" />
      <circle cx="17.5" cy="32" r="2" fill="${color}" />
      <circle cx="26.5" cy="32" r="2" fill="${color}" />
      <circle cx="35.5" cy="32" r="2" fill="${color}" />
    `;
  } else if (
    key.includes("babbage") ||
    key.includes("difference_engine") ||
    key === "gear"
  ) {
    inner = `
      <path d="M 20 5 h 4 l 1 4 a 13 13 0 0 1 3.2 1.3 l 3.2 -2.5 l 2.8 2.8 l -2.5 3.2 a 13 13 0 0 1 1.3 3.2 l 4 1 v 4 l -4 1 a 13 13 0 0 1 -1.3 3.2 l 2.5 3.2 l -2.8 2.8 l -3.2 -2.5 a 13 13 0 0 1 -3.2 1.3 l -1 4 h -4 l -1 -4 a 13 13 0 0 1 -3.2 -1.3 l -3.2 2.5 l -2.8 -2.8 l 2.5 -3.2 a 13 13 0 0 1 -1.3 -3.2 l -4 -1 v -4 l 4 -1 a 13 13 0 0 1 1.3 -3.2 l -2.5 -3.2 l 2.8 -2.8 l 3.2 2.5 a 13 13 0 0 1 3.2 -1.3 Z" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" />
      <circle cx="22" cy="22" r="6" stroke="${color}" stroke-width="1.8" fill="none" />
      <circle cx="22" cy="22" r="2.5" fill="${color}" />
      <line x1="22" y1="9" x2="22" y2="35" stroke="${color}" stroke-width="1.5" />
      <line x1="9" y1="22" x2="35" y2="22" stroke="${color}" stroke-width="1.5" />
    `;
  } else if (
    key.includes("newton") ||
    key.includes("gravitational") ||
    key === "apple"
  ) {
    inner = `
      <path d="M 22 17 C 19 13 13 13 11 18 C 8 25 12 34 22 36 C 32 34 36 25 33 18 C 31 13 25 13 22 17 Z" fill="none" stroke="${color}" stroke-width="2" />
      <path d="M 22 16 Q 24 10 27 9" stroke="${color}" stroke-width="2" stroke-linecap="round" fill="none" />
      <path d="M 23 12 Q 28 11 29 14 Q 25 15 23 12 Z" fill="${color}" />
      <ellipse cx="22" cy="24" rx="17" ry="6" transform="rotate(-25 22 24)" stroke="${color}" stroke-width="1.5" stroke-dasharray="3 2" fill="none" opacity="0.85" />
      <circle cx="34" cy="18" r="2.2" fill="${color}" />
    `;
  } else if (
    key.includes("tesla") ||
    key.includes("resonant") ||
    key === "lightning"
  ) {
    inner = `
      <rect x="15" y="32" width="14" height="4" rx="1.5" fill="none" stroke="${color}" stroke-width="1.8" />
      <line x1="17" y1="28" x2="27" y2="28" stroke="${color}" stroke-width="1.5" />
      <line x1="18" y1="24" x2="26" y2="24" stroke="${color}" stroke-width="1.5" />
      <line x1="19" y1="20" x2="25" y2="20" stroke="${color}" stroke-width="1.5" />
      <ellipse cx="22" cy="14" rx="10" ry="3.5" fill="none" stroke="${color}" stroke-width="2" />
      <path d="M 22 13 L 26 5 L 23 9 L 29 3" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      <path d="M 17 13 L 11 7 L 15 9 L 8 4" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      <circle cx="22" cy="14" r="2" fill="${color}" />
    `;
  } else if (
    key.includes("gauss") ||
    key.includes("bell_compass") ||
    key === "compass"
  ) {
    inner = `
      <path d="M 5 33 C 13 33 16 14 22 14 C 28 14 31 33 39 33" stroke="${color}" stroke-width="2" fill="none" stroke-linecap="round" />
      <circle cx="22" cy="8" r="2" fill="${color}" />
      <line x1="22" y1="9" x2="13" y2="35" stroke="${color}" stroke-width="2" stroke-linecap="round" />
      <line x1="22" y1="9" x2="31" y2="35" stroke="${color}" stroke-width="2" stroke-linecap="round" />
      <path d="M 16 26 A 12 12 0 0 1 28 26" stroke="${color}" stroke-width="1.2" stroke-dasharray="2 1.5" fill="none" />
    `;
  } else if (
    key.includes("lovelace") ||
    key.includes("loom") ||
    key === "key"
  ) {
    inner = `
      <rect x="8" y="9" width="28" height="26" rx="2.5" fill="none" stroke="${color}" stroke-width="2" />
      <circle cx="14" cy="15" r="1.5" fill="${color}" /><circle cx="20" cy="15" r="1.5" fill="${color}" /><circle cx="26" cy="15" r="1.5" fill="none" stroke="${color}" stroke-width="1" /><circle cx="30" cy="15" r="1.5" fill="${color}" />
      <circle cx="14" cy="22" r="1.5" fill="none" stroke="${color}" stroke-width="1" /><circle cx="20" cy="22" r="1.5" fill="${color}" /><circle cx="26" cy="22" r="1.5" fill="${color}" /><circle cx="30" cy="22" r="1.5" fill="none" stroke="${color}" stroke-width="1" />
      <circle cx="14" cy="29" r="1.5" fill="${color}" /><circle cx="20" cy="29" r="1.5" fill="none" stroke="${color}" stroke-width="1" /><circle cx="26" cy="29" r="1.5" fill="${color}" /><circle cx="30" cy="29" r="1.5" fill="${color}" />
      <line x1="4" y1="22" x2="40" y2="22" stroke="${color}" stroke-width="1.8" stroke-dasharray="3 2" />
      <polygon points="36,19 41,22 36,25" fill="${color}" />
    `;
  } else if (
    key.includes("einstein") ||
    key.includes("spacetime") ||
    key === "atom"
  ) {
    inner = `
      <circle cx="22" cy="22" r="3.5" fill="${color}" />
      <ellipse cx="22" cy="22" rx="16" ry="6" transform="rotate(30 22 22)" stroke="${color}" stroke-width="1.8" fill="none" />
      <ellipse cx="22" cy="22" rx="16" ry="6" transform="rotate(-30 22 22)" stroke="${color}" stroke-width="1.8" fill="none" />
      <ellipse cx="22" cy="22" rx="16" ry="6" transform="rotate(90 22 22)" stroke="${color}" stroke-width="1.8" fill="none" />
      <circle cx="33" cy="15" r="1.8" fill="${color}" />
      <circle cx="11" cy="29" r="1.8" fill="${color}" />
    `;
  } else if (
    key.includes("turing") ||
    key.includes("halting") ||
    key === "terminal"
  ) {
    inner = `
      <rect x="6" y="16" width="32" height="15" rx="2" fill="none" stroke="${color}" stroke-width="2" />
      <line x1="14" y1="16" x2="14" y2="31" stroke="${color}" stroke-width="1.5" />
      <line x1="22" y1="16" x2="22" y2="31" stroke="${color}" stroke-width="1.5" />
      <line x1="30" y1="16" x2="30" y2="31" stroke="${color}" stroke-width="1.5" />
      <text x="10" y="27" font-size="8" font-family="monospace" font-weight="bold" fill="${color}" text-anchor="middle">0</text>
      <text x="18" y="27" font-size="8" font-family="monospace" font-weight="bold" fill="${color}" text-anchor="middle">1</text>
      <text x="26" y="27" font-size="9" font-family="monospace" font-weight="900" fill="${color}" text-anchor="middle">H</text>
      <text x="34" y="27" font-size="8" font-family="monospace" font-weight="bold" fill="${color}" text-anchor="middle">1</text>
      <polygon points="26,14 23,8 29,8" fill="${color}" />
      <line x1="20" y1="7" x2="32" y2="7" stroke="${color}" stroke-width="1.8" stroke-linecap="round" />
    `;
  } else if (
    key.includes("overdrive") ||
    key.includes("euler") ||
    key === "bolt"
  ) {
    inner = `
      <polygon points="22,4 36,12 36,32 22,40 8,32 8,12" stroke="${color}" stroke-width="1.5" stroke-dasharray="2 2" fill="none" opacity="0.6" />
      <path d="M 24 7 L 13 22 L 23 22 L 18 37 L 31 20 L 21 20 Z" fill="${color}" stroke="${color}" stroke-width="1.5" stroke-linejoin="round" />
      <circle cx="22" cy="22" r="14" stroke="${color}" stroke-width="1.2" stroke-dasharray="3 2" fill="none" opacity="0.7" />
    `;
  } else if (
    key.includes("neumann") ||
    key.includes("chip") ||
    key.includes("quantum_core")
  ) {
    inner = `
      <rect x="11" y="11" width="22" height="22" rx="3" fill="none" stroke="${color}" stroke-width="2" />
      <rect x="16" y="16" width="12" height="12" rx="1.5" fill="${color}" opacity="0.3" stroke="${color}" stroke-width="1.5" />
      <circle cx="22" cy="22" r="2.5" fill="${color}" />
      <line x1="16" y1="6" x2="16" y2="11" stroke="${color}" stroke-width="1.8" stroke-linecap="round" />
      <line x1="22" y1="6" x2="22" y2="11" stroke="${color}" stroke-width="1.8" stroke-linecap="round" />
      <line x1="28" y1="6" x2="28" y2="11" stroke="${color}" stroke-width="1.8" stroke-linecap="round" />
      <line x1="16" y1="33" x2="16" y2="38" stroke="${color}" stroke-width="1.8" stroke-linecap="round" />
      <line x1="22" y1="33" x2="22" y2="38" stroke="${color}" stroke-width="1.8" stroke-linecap="round" />
      <line x1="28" y1="33" x2="28" y2="38" stroke="${color}" stroke-width="1.8" stroke-linecap="round" />
      <line x1="6" y1="16" x2="11" y2="16" stroke="${color}" stroke-width="1.8" stroke-linecap="round" />
      <line x1="6" y1="22" x2="11" y2="22" stroke="${color}" stroke-width="1.8" stroke-linecap="round" />
      <line x1="6" y1="28" x2="11" y2="28" stroke="${color}" stroke-width="1.8" stroke-linecap="round" />
      <line x1="33" y1="16" x2="38" y2="16" stroke="${color}" stroke-width="1.8" stroke-linecap="round" />
      <line x1="33" y1="22" x2="38" y2="22" stroke="${color}" stroke-width="1.8" stroke-linecap="round" />
      <line x1="33" y1="28" x2="38" y2="28" stroke="${color}" stroke-width="1.8" stroke-linecap="round" />
    `;
  } else {
    inner = `
      <polygon points="22,7 26.5,16 36.5,17.5 29,24.5 31,34.5 22,29.5 13,34.5 15,24.5 7.5,17.5 17.5,16" stroke="${color}" stroke-width="2" fill="none" stroke-linejoin="round" />
      <circle cx="22" cy="22" r="3" fill="${color}" />
    `;
  }

  return `<svg width="${size}" height="${size}" viewBox="0 0 44 44" class="relic-vector-svg" fill="none" xmlns="http://www.w3.org/2000/svg">${inner.trim()}</svg>`;
}
