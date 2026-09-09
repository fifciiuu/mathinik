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
  relic_einstein_spacetime_warp: {
    id: "relic_einstein_spacetime_warp",
    bossId: "boss_einstein",
    name: "Einstein's Spacetime Warp",
    round: 20,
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
    round: 20,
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
  boss_einstein: "relic_einstein_spacetime_warp",
  boss_turing: "relic_turing_halting_oracle",
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { RELICS_CATALOG, BOSS_TO_RELIC_MAP };
} else if (typeof window !== "undefined") {
  window.RELICS_CATALOG = RELICS_CATALOG;
  window.BOSS_TO_RELIC_MAP = BOSS_TO_RELIC_MAP;
}
