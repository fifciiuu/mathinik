const PERKS_CATALOG = {
  scholar_quill: {
    id: "scholar_quill",
    name: "Scholar Quill",
    tier: "COMMON",
    set: "SCHOLAR",
    assetKey: "common_atk",
    type: "FLAT_STAT",
    stat: "atk",
    value: 8,
    desc: "+8 Base Attack Damage",
  },
  scholar_textbook: {
    id: "scholar_textbook",
    name: "Standard Textbook",
    tier: "COMMON",
    set: "SCHOLAR",
    assetKey: "common_hp",
    type: "FLAT_STAT",
    stat: "maxHp",
    value: 30,
    desc: "+30 Maximum Health",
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
    value: 14,
    desc: "Fast Solves grant 14 temporary Shield",
  },

  overclock_resistor: {
    id: "overclock_resistor",
    name: "Precision Resistor",
    tier: "COMMON",
    set: "OVERCLOCKER",
    assetKey: "common_spd",
    type: "FLAT_STAT",
    stat: "spd",
    value: 14,
    desc: "+14 Action Speed (Reduces AV interval)",
  },
  overclock_oscillator: {
    id: "overclock_oscillator",
    name: "Crystal Oscillator",
    tier: "RARE",
    set: "OVERCLOCKER",
    assetKey: "rare_crit_boost",
    type: "CONDITIONAL",
    trigger: "ON_COMBO_3",
    effect: "ATK_SPEED_BURST",
    value: 18,
    desc: "At 3+ Combo Streak, gain +18 SPD",
  },
  overclock_core: {
    id: "overclock_core",
    name: "Superconductor Core",
    tier: "EPIC",
    set: "OVERCLOCKER",
    assetKey: "legendary_overclock",
    type: "BUILD_DEFINING",
    effect: "EXTRA_ACTION_ADVANCE",
    value: 20,
    desc: "Fast Solves grant an additional +20% Action Advance",
  },

  crammer_instant_coffee: {
    id: "crammer_instant_coffee",
    name: "3-in-1 Instant Coffee",
    tier: "COMMON",
    set: "CRAMMER",
    assetKey: "common_spd",
    type: "FLAT_STAT_DUAL",
    stat1: "spd",
    val1: 10,
    stat2: "maxHp",
    val2: 10,
    desc: "+10 Action Speed & +10 Maximum Health",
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
    value: 14,
    desc: "Dodging an enemy attack restores 14 HP",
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
    desc: "Grants Skip: Instantly auto-solves current problem once per battle",
  },

  hematology_pipette: {
    id: "hematology_pipette",
    name: "Capillary Pipette",
    tier: "COMMON",
    set: "HEMATOLOGIST",
    assetKey: "epic_lifesteal",
    type: "LIFESTEAL",
    value: 0.15,
    desc: "+15% Lifesteal on all attacks",
  },
  hematology_centrifuge: {
    id: "hematology_centrifuge",
    name: "Cellular Centrifuge",
    tier: "RARE",
    set: "HEMATOLOGIST",
    assetKey: "epic_lifesteal",
    type: "LIFESTEAL_DUAL",
    value: 0.25,
    shieldOnCrit: 10,
    desc: "+25% Lifesteal on all attacks; Fast Solves grant 10 temporary Shield",
  },
  hematology_transfusion: {
    id: "hematology_transfusion",
    name: "IV Transfusion Bag",
    tier: "EPIC",
    set: "HEMATOLOGIST",
    assetKey: "epic_lifesteal",
    type: "LIFESTEAL",
    value: 0.35,
    desc: "+35% Lifesteal on all attacks",
  },

  logician_truth_table: {
    id: "logician_truth_table",
    name: "Truth Table",
    tier: "COMMON",
    set: "LOGICIAN",
    assetKey: "common_atk",
    type: "FLAT_STAT",
    stat: "atk",
    value: 6,
    critDmgBonus: 0.15,
    desc: "+6 Base ATK and +15% Critical Hit damage",
  },
  logician_qed: {
    id: "logician_qed",
    name: "Q.E.D. Seal",
    tier: "RARE",
    set: "LOGICIAN",
    assetKey: "rare_crit_boost",
    type: "CONDITIONAL",
    trigger: "ON_STREAK_3",
    value: 16,
    desc: "Solving 3 consecutive problems without a blunder adds +16 permanent Shield for that battle",
  },
  logician_thesis: {
    id: "logician_thesis",
    name: "Magnum Opus Thesis",
    tier: "EPIC",
    set: "LOGICIAN",
    assetKey: "epic_reroll",
    type: "NEW_VERB",
    verb: "REROLL",
    charges: 1,
    desc: "Grants Reroll: Replace current math problem once per battle",
  },

  alchemist_flask: {
    id: "alchemist_flask",
    name: "Erlenmeyer Flask",
    tier: "COMMON",
    set: "ALCHEMIST",
    assetKey: "common_atk",
    type: "STATUS_APPLY",
    status: "ACID_BURN",
    desc: "Attacks inflict Acid Burn dealing 15% of ATK at enemy turn start for 2 turns",
  },
  alchemist_centrifuge: {
    id: "alchemist_centrifuge",
    name: "Centrifuge Filter",
    tier: "RARE",
    set: "ALCHEMIST",
    assetKey: "rare_dodge_heal",
    type: "CONDITIONAL",
    trigger: "ON_FAST_SOLVE_CLEANSE",
    healVal: 12,
    desc: "Fast Solves cleanse all negative debuffs and restore 12 HP",
  },
  alchemist_catalyst: {
    id: "alchemist_catalyst",
    name: "Reaction Catalyst",
    tier: "EPIC",
    set: "ALCHEMIST",
    assetKey: "epic_lifesteal",
    type: "DAMAGE_AMP",
    targetState: "DEBUFFED",
    value: 0.3,
    desc: "Attacks against debuffed enemies deal +30% amplified damage",
  },

  stat_loaded_die: {
    id: "stat_loaded_die",
    name: "Weighted Die",
    tier: "COMMON",
    set: "STATISTICIAN",
    assetKey: "epic_reroll",
    type: "BLUNDER_BOOST",
    value: 0.1,
    desc: "+10% Enemy Blunder Chance (subject to boss caps)",
  },
  stat_bell_curve: {
    id: "stat_bell_curve",
    name: "Normal Distribution",
    tier: "RARE",
    set: "STATISTICIAN",
    assetKey: "rare_crit_boost",
    type: "CONDITIONAL",
    trigger: "ON_MID_SOLVE",
    value: 0.3,
    desc: "Attacks solved in the middle time window (40%-75% remaining) deal +30% bonus damage",
  },
  stat_monte_carlo: {
    id: "stat_monte_carlo",
    name: "Monte Carlo Engine",
    tier: "EPIC",
    set: "STATISTICIAN",
    assetKey: "epic_reroll",
    type: "LUCKY_ROLL",
    chance: 0.25,
    desc: "25% chance on each turn to trigger Lucky Roll: deals 1.5x damage and grants +30% Action Advance",
  },

  astronomer_lens: {
    id: "astronomer_lens",
    name: "Kepler's Lens",
    tier: "COMMON",
    set: "ASTRONOMER",
    assetKey: "common_spd",
    type: "FLAT_STAT_DUAL",
    stat1: "spd",
    val1: 10,
    stat2: "atk",
    val2: 6,
    desc: "+10 Action Speed & +6 Base ATK",
  },
  astronomer_slingshot: {
    id: "astronomer_slingshot",
    name: "Gravitational Slingshot",
    tier: "RARE",
    set: "ASTRONOMER",
    assetKey: "rare_crit_boost",
    type: "CONDITIONAL",
    trigger: "ON_FAST_SOLVE_AV",
    value: 25,
    desc: "Fast Solves advance your next action by 25 AV",
  },
  astronomer_event_horizon: {
    id: "astronomer_event_horizon",
    name: "Event Horizon",
    tier: "EPIC",
    set: "ASTRONOMER",
    assetKey: "legendary_euler",
    type: "CONDITIONAL",
    trigger: "ON_LOW_HP_FREEZE",
    threshold: 0.35,
    delayVal: 40,
    desc: "When falling below 35% HP, freeze enemy Action Value (+40 AV delay) once per battle",
  },

  intimidation_stare: {
    id: "intimidation_stare",
    name: "Intimidation: Cold Glare",
    tier: "RARE",
    set: "INTIMIDATION",
    assetKey: "rare_crit_boost",
    type: "CONDITIONAL",
    effect: "INTIMIDATION_NORMAL",
    value: 0.12,
    desc: "+12% Blunder Chance for standard enemies",
  },
  intimidation_presence: {
    id: "intimidation_presence",
    name: "Intimidation: Dean's Aura",
    tier: "EPIC",
    set: "INTIMIDATION",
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
    set: "INTIMIDATION",
    assetKey: "legendary_overclock",
    type: "BUILD_DEFINING",
    effect: "INTIMIDATION_BOSS",
    value: 0.08,
    desc: "+8% Blunder Chance for Bosses",
  },

  archivist_scroll: {
    id: "archivist_scroll",
    name: "Parchment Scroll",
    tier: "COMMON",
    set: "ARCHIVIST",
    assetKey: "common_hp",
    type: "FLAT_STAT_DUAL",
    stat1: "maxHp",
    val1: 10,
    stat2: "atk",
    val2: 4,
    desc: "+10 Maximum Health & +4 Base ATK",
  },
  archivist_bookmark: {
    id: "archivist_bookmark",
    name: "Gilded Bookmark",
    tier: "RARE",
    set: "ARCHIVIST",
    assetKey: "rare_crit_boost",
    type: "SET_SCALING",
    statPerSet: 4,
    desc: "Each distinct set owned at 1+ pieces grants +4 Base ATK and +4 SPD",
  },
  archivist_forbidden_tome: {
    id: "archivist_forbidden_tome",
    name: "Forbidden Archive Tome",
    tier: "EPIC",
    set: "ARCHIVIST",
    assetKey: "epic_reroll",
    type: "TIME_LIMIT_BOOST",
    value: 5,
    desc: "Increases turn time limit for all math equations by +5 seconds",
  },

  rare_blood_donor: {
    id: "rare_blood_donor",
    name: "Blood Donor's Honor",
    tier: "RARE",
    set: null,
    assetKey: "epic_lifesteal",
    type: "LIFESTEAL",
    value: 0.15,
    desc: "+15% Flat Lifesteal on all attacks",
  },
  rare_caffeine_patch: {
    id: "rare_caffeine_patch",
    name: "Transdermal Caffeine Patch",
    tier: "RARE",
    set: null,
    assetKey: "common_spd",
    type: "FLAT_STAT_DUAL",
    stat1: "spd",
    val1: 10,
    stat2: "maxHp",
    val2: 15,
    desc: "+10 Base SPD and +15 Maximum Health",
  },
  rare_graphing_calculator: {
    id: "rare_graphing_calculator",
    name: "TI-84 Graphing Matrix",
    tier: "RARE",
    set: null,
    assetKey: "common_atk",
    type: "FLAT_STAT",
    stat: "atk",
    value: 8,
    shieldOnCrit: 10,
    desc: "+8 Base ATK; Fast Solves grant 10 temporary Shield",
  },
  rare_rubber_eraser: {
    id: "rare_rubber_eraser",
    name: "Kneaded Eraser",
    tier: "RARE",
    set: null,
    assetKey: "rare_dodge_heal",
    type: "CONDITIONAL",
    trigger: "ON_DODGE",
    healVal: 12,
    avAdvance: 15,
    desc: "Dodging an attack restores 12 HP and advances next action by 15%",
  },
  rare_slip_resistant_shoes: {
    id: "rare_slip_resistant_shoes",
    name: "Lab Safety Boots",
    tier: "RARE",
    set: null,
    assetKey: "common_spd",
    type: "DEBUFF_RESIST",
    value: 0.5,
    desc: "Action Delay penalties from enemy debuffs are reduced by 50%",
  },
  rare_highlighter_trio: {
    id: "rare_highlighter_trio",
    name: "Fluorescent Highlighters",
    tier: "RARE",
    set: null,
    assetKey: "rare_crit_boost",
    type: "CRIT_MULTIPLIER_BOOST",
    value: 0.25,
    desc: "Fast Solve critical damage multiplier increased to 1.75x (+25% Crit DMG)",
  },
  rare_study_snack: {
    id: "rare_study_snack",
    name: "Electrolyte Gummy Pack",
    tier: "RARE",
    set: null,
    assetKey: "rare_dodge_heal",
    type: "BATTLE_START_HEAL",
    value: 15,
    desc: "Entering each battle restores 15 HP immediately",
  },
  rare_anti_glare_screen: {
    id: "rare_anti_glare_screen",
    name: "Blue Light Filter",
    tier: "RARE",
    set: null,
    assetKey: "common_spd",
    type: "DODGE_BOOST",
    dodgeVal: 0.08,
    spdVal: 6,
    desc: "+8% Dodge Chance and +6 Action Speed",
  },
  rare_pop_quiz_whiz: {
    id: "rare_pop_quiz_whiz",
    name: "Cram Flashcard",
    tier: "RARE",
    set: null,
    assetKey: "common_atk",
    type: "FLAT_STAT",
    stat: "atk",
    value: 6,
    desc: "+6 Base ATK and reduces Spike difficulty penalty by 20%",
  },
  rare_pep_talk: {
    id: "rare_pep_talk",
    name: "T.A. Office Hours",
    tier: "RARE",
    set: null,
    assetKey: "legendary_euler",
    type: "CONDITIONAL",
    trigger: "ON_LOW_HP_SHIELD",
    threshold: 0.35,
    shieldVal: 25,
    desc: "Falling below 35% HP instantly grants +25 temporary Shield (once per battle)",
  },
  rare_add_drop_petition: {
    id: "rare_add_drop_petition",
    name: "Add/Drop Petition",
    tier: "RARE",
    set: null,
    assetKey: "common_focus",
    type: "UTILITY",
    desc: "+1 Perk Draft Shuffle per battle (increases maximum shuffles from 2 to 3)",
  },

  epic_hypervolemia: {
    id: "epic_hypervolemia",
    name: "Hypervolemic Surge",
    tier: "EPIC",
    set: null,
    assetKey: "epic_lifesteal",
    type: "EXCESS_LIFESTEAL_CONVERSION",
    ratio: 1.0,
    desc: "Uncapped Lifesteal past 100% converts into Action Speed: +1 SPD for every 1% excess lifesteal",
  },
  epic_quantum_eraser: {
    id: "epic_quantum_eraser",
    name: "Quantum Eraser",
    tier: "EPIC",
    set: null,
    assetKey: "epic_reroll",
    type: "NEW_VERB",
    verb: "AUTO_SOLVE",
    charges: 1,
    healOnUse: 20,
    desc: "Grants Skip: Instantly solves current problem once per battle and restores 20 HP",
  },
  epic_double_major: {
    id: "epic_double_major",
    name: "Double Major Diploma",
    tier: "EPIC",
    set: null,
    assetKey: "epic_reroll",
    type: "NEW_VERB",
    verb: "REROLL",
    charges: 1,
    globalDmgBonus: 0.2,
    desc: "Grants Reroll (1 charge per battle) and increases all damage dealt by +20%",
  },
  epic_endothermic_barrier: {
    id: "epic_endothermic_barrier",
    name: "Endothermic Heat Sink",
    tier: "EPIC",
    set: null,
    assetKey: "legendary_euler",
    type: "DAMAGE_STORE",
    ratio: 0.25,
    desc: "Taking damage stores 25% of the hit; next correct answer releases stored energy as bonus damage",
  },
  epic_chronometer: {
    id: "epic_chronometer",
    name: "Relativistic Chronometer",
    tier: "EPIC",
    set: null,
    assetKey: "legendary_overclock",
    type: "CONDITIONAL",
    trigger: "ON_FAST_SOLVE_FREEZE",
    delayVal: 20,
    desc: "Fast Solves freeze enemy Action Value (+20 AV delay)",
  },
  epic_adrenaline_pen: {
    id: "epic_adrenaline_pen",
    name: "Epinephrine Auto-Injector",
    tier: "EPIC",
    set: null,
    assetKey: "rare_dodge_heal",
    type: "REVIVE_ONCE",
    shieldVal: 40,
    desc: "Prevents fatal damage once per run, surviving at 1 HP with 40 Shield and immediate turn",
  },
  epic_socratic_paradox: {
    id: "epic_socratic_paradox",
    name: "Socratic Paradox",
    tier: "EPIC",
    set: null,
    assetKey: "epic_reroll",
    type: "BLUNDER_BOOST",
    value: 0.1,
    shieldOnBlunder: 10,
    desc: "+10% Enemy Blunder Chance; whenever an enemy blunders, gain 10 temporary Shield",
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
    lifesteal: 0.2,
    desc: "Health no longer resets between rounds, +50% damage dealt, +25 SPD, and +20% Lifesteal on all attacks",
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
  legendary_turing: {
    id: "legendary_turing",
    name: "Turing's Oracle",
    tier: "LEGENDARY",
    set: null,
    assetKey: "legendary_overclock",
    type: "STACKING_STAT",
    stat: "spd",
    valPerFastSolve: 2,
    desc: "Fast Solves permanently grant +2 SPD for the rest of the entire run",
  },
  legendary_newton_apple: {
    id: "legendary_newton_apple",
    name: "Newton's Gravitational Apple",
    tier: "LEGENDARY",
    set: null,
    assetKey: "legendary_euler",
    type: "IMPACT_STUN",
    chance: 0.25,
    delayVal: 25,
    desc: "Attacks have a 25% chance to inflict Impact Stun, delaying enemy action by 25 AV",
  },
  legendary_fibonacci: {
    id: "legendary_fibonacci",
    name: "Fibonacci Spiral",
    tier: "LEGENDARY",
    set: null,
    assetKey: "legendary_euler",
    type: "FIBONACCI_SCALE",
    desc: "Consecutive solves deal escalating damage: 1st (+0%), 2nd (+10%), 3rd (+20%), 4th (+35%), 5th (+55%)",
  },
  toxicology_vial: {
    id: "toxicology_vial",
    name: "Acid Reagent Vial",
    tier: "RARE",
    set: "TOXICOLOGIST",
    assetKey: "rare_lifesteal",
    type: "FLAT_STAT",
    stat: "atk",
    value: 6,
    desc: "Infuses student attacks with toxic reagents (+6 ATK)",
  },
  toxicology_corrosive: {
    id: "toxicology_corrosive",
    name: "Corrosive Solvent",
    tier: "EPIC",
    set: "TOXICOLOGIST",
    assetKey: "rare_speed",
    type: "CONDITIONAL",
    desc: "Fast Solves guarantee Poison infliction; Poisoned enemies take 15% more damage",
  },
  toxicology_catalyst: {
    id: "toxicology_catalyst",
    name: "Lethal Neurotoxin",
    tier: "LEGENDARY",
    set: "TOXICOLOGIST",
    assetKey: "legendary_overclock",
    type: "BUILD_DEFINING",
    desc: "Poison stacks up to 5 times; all attacks inflict Poison",
  },

  phlebotomy_lancet: {
    id: "phlebotomy_lancet",
    name: "Surgical Lancet",
    tier: "RARE",
    set: "PHLEBOTOMIST",
    assetKey: "rare_crit_boost",
    type: "CONDITIONAL",
    desc: "Critical strikes inflict Bleed (10 damage per turn for 3 turns; ruptures for 8 damage when target acts)",
  },
  phlebotomy_tourniquet: {
    id: "phlebotomy_tourniquet",
    name: "Arterial Clamp",
    tier: "EPIC",
    set: "PHLEBOTOMIST",
    assetKey: "rare_shield_gen",
    type: "CONDITIONAL",
    desc: "Fast Solves have a 15% chance to inflict Bleed (max 3 stacks), refresh all active Bleed durations, and restore 8 Shield",
  },
  phlebotomy_arterial: {
    id: "phlebotomy_arterial",
    name: "Exsanguinating Strike",
    tier: "LEGENDARY",
    set: "PHLEBOTOMIST",
    assetKey: "legendary_all_nighter",
    type: "BUILD_DEFINING",
    desc: "Solves have an innate 20% chance to inflict Bleed. +40% Bleed damage dealt (capped at 35 DMG/tick); bleeding enemies suffer -15 Speed",
  },

  thermo_burner: {
    id: "thermo_burner",
    name: "Bunsen Burner",
    tier: "RARE",
    set: "THERMODYNAMICIST",
    assetKey: "rare_lifesteal",
    type: "CONDITIONAL",
    desc: "Consecutive correct solves ignite target for 12 Burn damage for 2 turns; melts 15 Shield per tick",
  },
  thermo_convection: {
    id: "thermo_convection",
    name: "Adiabatic Expansion",
    tier: "EPIC",
    set: "THERMODYNAMICIST",
    assetKey: "epic_chronometer",
    type: "CONDITIONAL",
    desc: "Fast Solves have a 15% chance to ignite Burn (max 2 stacks, capped at 30 DMG/tick); burning enemies deal 20% less damage and suffer +15 AV delay",
  },
  thermo_plasma: {
    id: "thermo_plasma",
    name: "Plasma Arc Overdrive",
    tier: "LEGENDARY",
    set: "THERMODYNAMICIST",
    assetKey: "legendary_euler",
    type: "BUILD_DEFINING",
    desc: "Solves have an innate 20% chance to ignite Burn. When Burn expires or refreshes, it detonates for 35 damage (capped at 40) and delays enemy by +20 AV",
  },

  anesthesia_halothane: {
    id: "anesthesia_halothane",
    name: "Halothane Inhaler",
    tier: "EPIC",
    set: "ANESTHESIOLOGIST",
    assetKey: "epic_chronometer",
    type: "CONDITIONAL",
    desc: "Fast Solves have a 30% chance to inflict Weak (-25% enemy DMG for 2 turns); Weak enemies have -20 Speed",
  },
  anesthesia_propofol: {
    id: "anesthesia_propofol",
    name: "Propofol Drip",
    tier: "EPIC",
    set: "ANESTHESIOLOGIST",
    assetKey: "epic_adrenaline_pen",
    type: "CONDITIONAL",
    desc: "Fast Solves have a 15% chance to inflict Weak (-25% enemy DMG for 2 turns). Attacking a Weakened enemy restores 8 HP and steals 6 Action Value",
  },
  anesthesia_general: {
    id: "anesthesia_general",
    name: "General Anesthesia Protocol",
    tier: "LEGENDARY",
    set: "ANESTHESIOLOGIST",
    assetKey: "legendary_turing",
    type: "BUILD_DEFINING",
    desc: "Fast Solves have an innate 20% chance to inflict Sleep for 1 turn. Breaking enemy shield puts them to Sleep for 2 turns (skips action). Waking hit deals guaranteed 2.0x Critical Strike",
  },

  chrono_hourglass: {
    id: "chrono_hourglass",
    name: "Entropy Hourglass",
    tier: "EPIC",
    set: "CHRONOMANCER",
    assetKey: "epic_chronometer",
    type: "CONDITIONAL",
    desc: "Critical hits inflict Slow (+25 AV delay and -20% SPD for 2 turns); Slowed enemies take +20% more damage",
  },
  chrono_pendulum: {
    id: "chrono_pendulum",
    name: "Resonant Pendulum",
    tier: "EPIC",
    set: "CHRONOMANCER",
    assetKey: "rare_speed",
    type: "CONDITIONAL",
    desc: "Consecutive solves advance player action by +8 AV per streak count (up to 32 AV)",
  },
  chrono_paradox_loop: {
    id: "chrono_paradox_loop",
    name: "Paradox Stasis Loop",
    tier: "LEGENDARY",
    set: "CHRONOMANCER",
    assetKey: "legendary_overclock",
    type: "BUILD_DEFINING",
    desc: "Every 4th correct player solve inflicts Stun for 1 turn (cancels enemy action) and purges all enemy shield",
  },
};

const PERK_SETS = {
  SCHOLAR: {
    name: "Scholar Set",
    theme: "Pure Mathematics",
    threePieceDesc:
      "Dean's Honor Roll: Start each battle with 22 Shield; every correct answer restores 5 HP",
    threePiece: { type: "SCHOLAR_SYNERGY", shield: 22, heal: 5 },
  },
  OVERCLOCKER: {
    name: "Overclocker Set",
    theme: "Computer Architecture",
    threePieceDesc:
      "Hyper-Threading: Fast Solves reduce AV by another 15%; first turn in each battle starts at 0 AV",
    threePiece: {
      type: "OVERCLOCKER_SYNERGY",
      extraAdvance: 15,
      instantFirstTurn: true,
    },
  },
  CRAMMER: {
    name: "Crammer Set",
    theme: "Midnight Study Guild",
    threePieceDesc:
      "Adrenaline Cramming: While below 50% HP, deal +45% bonus damage and gain +15% dodge",
    threePiece: { type: "CRAMMER_SYNERGY", crisisDmg: 0.45, dodgeBoost: 0.15 },
  },
  HEMATOLOGIST: {
    name: "Hematologist Set",
    theme: "Clinical Phlebotomy",
    threePieceDesc:
      "Complete Hemodialysis: +25% Lifesteal (100% total); excess lifesteal heals convert to Shield up to 30",
    threePiece: {
      type: "HEMATOLOGIST_SYNERGY",
      lifesteal: 0.25,
      overhealShield: 30,
    },
  },
  LOGICIAN: {
    name: "Logician Set",
    theme: "Formal Logic & Proofs",
    threePieceDesc:
      "Incontestable Theorem: Unbroken streaks build Axiom stacks (+8% DMG, max 5); hit consumes 1 to halve damage",
    threePiece: { type: "LOGICIAN_SYNERGY", axiomBonus: 0.08, maxAxiom: 5 },
  },
  ALCHEMIST: {
    name: "Alchemist Set",
    theme: "Biochemistry & Reaction Kinetics",
    threePieceDesc:
      "Exothermic Reaction: Fast Solves explode for 25 splash DMG; target takes +20% DMG for 2 turns",
    threePiece: {
      type: "ALCHEMIST_SYNERGY",
      splashDmg: 25,
      vulnerability: 0.2,
    },
  },
  STATISTICIAN: {
    name: "Statistician Set",
    theme: "Stochastics & Probability",
    threePieceDesc:
      "Law of Large Numbers: Enemy blunders deal 100% self-damage & grant player immediate 100% Action Advance",
    threePiece: {
      type: "STATISTICIAN_SYNERGY",
      fullBackfire: true,
      instantTurnOnBlunder: true,
    },
  },
  ASTRONOMER: {
    name: "Astronomer Set",
    theme: "Astrophysics & Relativity",
    threePieceDesc:
      "Singularity Collapse: Every 3rd solve deals 2.0x massive critical DMG and shreds 25 enemy Shield",
    threePiece: {
      type: "ASTRONOMER_SYNERGY",
      interval: 3,
      critMultiplier: 2.0,
      shieldShred: 25,
    },
  },
  DISCIPLINE: {
    name: "Dean's Discipline Set",
    theme: "Campus Hierarchy & Intimidation",
    threePieceDesc:
      "Academic Probation: Enemy blunders inflict Disgraced (+25 AV delay & -25% defense for 2 turns)",
    threePiece: { type: "DISCIPLINE_SYNERGY", delay: 25, defReduction: 0.25 },
  },
  ARCHIVIST: {
    name: "Archivist Set",
    theme: "Library Science",
    threePieceDesc:
      "Universal Index: Grants +1 additional Skip charge and +1 Reroll charge per battle",
    threePiece: { type: "ARCHIVIST_SYNERGY", skipCharges: 1, rerollCharges: 1 },
  },
  INTIMIDATION: {
    name: "Intimidation Set",
    theme: "Psychological Pressure",
    twoPieceDesc:
      "Psychological Edge: Player solves build +50% more enemy blunder pressure; expands blunder cap by +10%",
    twoPiece: { type: "INTIMIDATION_2PC", pressureMult: 1.5, capBonus: 0.1 },
    threePieceDesc:
      "Total Intimidation: Doubles (+100%) blunder pressure gained. Solving Red Questions applies instant maximum blunder pressure; expands blunder cap by +20%",
    threePiece: {
      type: "INTIMIDATION_3PC",
      pressureMult: 2.0,
      capBonus: 0.2,
      instantMaxOnRed: true,
    },
  },
  TOXICOLOGIST: {
    name: "Toxicologist Set",
    theme: "Chemical Pathology & Corrosion",
    twoPieceDesc:
      "Corrosive Residue: Fast Solves have a 30% chance to inflict Poison (8 acid DMG x 3 turns)",
    twoPiece: {
      type: "TOXICOLOGIST_2PC",
      poisonChance: 0.3,
      poisonVal: 8,
      poisonDur: 3,
    },
    threePieceDesc:
      "Lethal Toxicity: All attacks inflict Poison. Each Poison stack amplifies all direct damage taken by target by +10% (up to +50%)",
    threePiece: {
      type: "TOXICOLOGIST_3PC",
      alwaysPoison: true,
      poisonVal: 10,
      poisonDur: 3,
      ampPerStack: 0.1,
      maxAmp: 0.5,
    },
  },
  PHLEBOTOMIST: {
    name: "Phlebotomist Set",
    theme: "Arterial Hemorrhage & Lacerations",
    twoPieceDesc:
      "Arterial Puncture: Critical hits inflict Bleed (10 damage x 3 turns; plus 8 rupture damage when target acts)",
    twoPiece: {
      type: "PHLEBOTOMIST_2PC",
      bleedOnCrit: true,
      bleedVal: 10,
      bleedDur: 3,
      ruptureVal: 8,
    },
    threePieceDesc:
      "Hemorrhagic Shock: Bleed damage scales +15% per player Combo. If an enemy blunders while bleeding, they instantly suffer 30 rupture true damage",
    threePiece: {
      type: "PHLEBOTOMIST_3PC",
      comboScaling: 0.15,
      blunderRupture: 30,
    },
  },
  THERMODYNAMICIST: {
    name: "Thermodynamicist Set",
    theme: "Thermal Kinetics & Immolation",
    twoPieceDesc:
      "Thermal Convection: Consecutive solves ignite target for 12 Burn damage for 2 turns; melts 15 shield per tick",
    twoPiece: {
      type: "THERMODYNAMICIST_2PC",
      burnVal: 12,
      burnDur: 2,
      shieldMelt: 15,
    },
    threePieceDesc:
      "Thermal Runaway: When Burn expires or is refreshed on an enemy, it detonates for 35 thermal damage and delays enemy by +20 AV",
    threePiece: {
      type: "THERMODYNAMICIST_3PC",
      explosionDmg: 35,
      delayOnExplode: 20,
    },
  },
  ANESTHESIOLOGIST: {
    name: "Anesthesiologist Set",
    theme: "Clinical Sedation & Cognitive Damping",
    twoPieceDesc:
      "Cognitive Damping: Fast Solves have a 30% chance to inflict Weak (-25% enemy DMG for 2 turns); Weak enemies have -20 Speed",
    twoPiece: {
      type: "ANESTHESIOLOGIST_2PC",
      weakChance: 0.3,
      weakVal: 0.25,
      weakDur: 2,
      spdPenalty: 20,
    },
    threePieceDesc:
      "Deep REM Hypnosis: Breaking enemy shield puts them to Sleep for 2 turns. Waking hit deals guaranteed 2.0x Critical Strike",
    threePiece: {
      type: "ANESTHESIOLOGIST_3PC",
      sleepOnShieldBreak: true,
      sleepDur: 2,
      wakeCritMult: 2.0,
    },
  },
  CHRONOMANCER: {
    name: "Chronomancer Set",
    theme: "Temporal Dilation & Stasis",
    twoPieceDesc:
      "Chronostatic Drag: Critical hits inflict Slow (+25 AV delay & -20% SPD for 2 turns); Slowed enemies take +20% more damage",
    twoPiece: {
      type: "CHRONOMANCER_2PC",
      slowOnCrit: true,
      avDelay: 25,
      spdReduction: 0.2,
      slowDmgBonus: 0.2,
    },
    threePieceDesc:
      "Temporal Stasis: Every 4th correct player solve inflicts Stun for 1 turn (cancels enemy action) and purges all enemy shield",
    threePiece: {
      type: "CHRONOMANCER_3PC",
      stunEveryNSolves: 4,
      shieldPurge: true,
    },
  },
  CIVIL: {
    name: "Structural Engineer Set",
    theme: "Heavy Construction & Load-Bearing",
    threePieceDesc:
      "Reinforced Girders: Shield cap increased by +50%, and physical melee attacks break 100% of enemy shield on hit",
    threePiece: {
      type: "CIVIL_SYNERGY",
      shieldCapBoost: 0.5,
      shatterShield: true,
    },
  },
  ARCH: {
    name: "Master Architect Set",
    theme: "Geometric Drafting & Proportions",
    threePieceDesc:
      "Golden Section: Blueprint Collapse triggers an immediate secondary harmonic shockwave for 20 true damage",
    threePiece: {
      type: "ARCH_SYNERGY",
      secondaryTrueDamage: 20,
    },
  },
  PHIL: {
    name: "Dialectician Set",
    theme: "Classical Epistemology & Logic",
    threePieceDesc:
      "Aporia: Doubt delay increased to +25 AV, and enemy blunders freeze skill charge for 1 turn",
    threePiece: {
      type: "PHIL_SYNERGY",
      doubtBonusAv: 10,
      freezeSkillOnBlunder: true,
    },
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

      if (count >= 2 && setDef.twoPiece) {
        activeBonuses.push({
          setName: setDef.name,
          theme: setDef.theme,
          threshold: 2,
          desc: setDef.twoPieceDesc,
          bonus: setDef.twoPiece,
        });
      }

      if (count >= 3 && setDef.threePiece) {
        activeBonuses.push({
          setName: setDef.name,
          theme: setDef.theme,
          threshold: 3,
          desc: setDef.threePieceDesc,
          bonus: setDef.threePiece,
        });
      }
    });

    return activeBonuses;
  }

  static calculateTotalLifesteal(ownedPerkIds = []) {
    let rate = 0;
    ownedPerkIds.forEach((id) => {
      const p = PERKS_CATALOG[id];
      if (!p) return;
      if (p.lifesteal) rate += p.lifesteal;
      if (p.type === "LIFESTEAL" || p.type === "LIFESTEAL_DUAL")
        rate += p.value || 0;
    });

    const setBonuses = this.getActiveSetBonuses(ownedPerkIds);
    setBonuses.forEach((b) => {
      if (b.bonus.type === "HEMATOLOGIST_SYNERGY" && b.bonus.lifesteal) {
        rate += b.bonus.lifesteal;
      }
    });

    return rate;
  }

  static generateDraftPool(
    ownedPerkIds = [],
    floorNumber = 1,
    isBoss = false,
    isEndless = false,
  ) {
    const ownedSetCounts = this.getSetCounts(ownedPerkIds);
    let allPerks = Object.values(PERKS_CATALOG).filter(
      (p) => !ownedPerkIds.includes(p.id),
    );

    if (isEndless || floorNumber > 20) {
      allPerks = allPerks.filter((p) => {
        if (!p.set) return true;
        return (
          (ownedSetCounts[p.set] || 0) >= 1 &&
          (ownedSetCounts[p.set] || 0) < 3
        );
      });
      if (allPerks.length === 0) {
        return [];
      }
    }

    let commonWeight = 0.55;
    let rareWeight = 0.32;
    let epicWeight = 0.11;
    let legendaryWeight = 0.02;

    if (isBoss) {
      commonWeight = 0.05;
      rareWeight = 0.35;
      epicWeight = 0.4;
      legendaryWeight = 0.2;
    } else if (floorNumber % 5 === 0) {
      commonWeight = 0.25;
      rareWeight = 0.45;
      epicWeight = 0.23;
      legendaryWeight = 0.07;
    }

    function rollTier() {
      const r = Math.random();
      if (r < legendaryWeight) return "LEGENDARY";
      if (r < legendaryWeight + epicWeight) return "EPIC";
      if (r < legendaryWeight + epicWeight + rareWeight) return "RARE";
      return "COMMON";
    }

    const currentLifesteal = this.calculateTotalLifesteal(ownedPerkIds);
    const hasHypervolemia = ownedPerkIds.includes("epic_hypervolemia");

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

      const clone = Object.assign({}, selected);
      const isLifestealPerk =
        clone.type === "LIFESTEAL" ||
        clone.type === "LIFESTEAL_DUAL" ||
        Boolean(clone.lifesteal);
      const isBlunderPerk =
        clone.type === "BLUNDER_BOOST" ||
        (clone.effect && clone.effect.includes("INTIMIDATION"));

      if (isLifestealPerk) {
        if (currentLifesteal >= 1.0 && !hasHypervolemia) {
          clone.capNote = "[DRAIN CAPPED: 100%]";
        }
      }

      if (isBlunderPerk) {
        let blunderPerkCount = ownedPerkIds.filter((id) => {
          const p = PERKS_CATALOG[id];
          return (
            p &&
            (p.type === "BLUNDER_BOOST" ||
              (p.effect && p.effect.includes("INTIMIDATION")))
          );
        }).length;
        if (blunderPerkCount >= 3) {
          clone.capNote = "[BLUNDER NEAR CAP]";
        }
      }

      draft.push(clone);
    }

    return draft;
  }

  static rerollDraftPool(
    currentDraft = [],
    ownedPerkIds = [],
    seenPerkIds = [],
    isEndless = false,
  ) {
    const ownedSetCounts = this.getSetCounts(ownedPerkIds);
    const seenSet = new Set(seenPerkIds || []);
    currentDraft.forEach((p) => {
      if (p && p.id) seenSet.add(p.id);
    });

    const currentLifesteal = this.calculateTotalLifesteal(ownedPerkIds);
    const hasHypervolemia = ownedPerkIds.includes("epic_hypervolemia");

    let pool = Object.values(PERKS_CATALOG).filter(
      (p) => !ownedPerkIds.includes(p.id),
    );
    if (isEndless) {
      pool = pool.filter((p) => {
        if (!p.set) return true;
        return (
          (ownedSetCounts[p.set] || 0) >= 1 &&
          (ownedSetCounts[p.set] || 0) < 3
        );
      });
    }

    const newDraft = [];
    const chosenIds = new Set();
    const targetTiers = currentDraft.map((p) =>
      p && p.tier ? p.tier : "COMMON",
    );

    for (let i = 0; i < targetTiers.length; i++) {
      const targetTier = targetTiers[i];
      let candidates = pool.filter(
        (p) =>
          p.tier === targetTier &&
          !chosenIds.has(p.id) &&
          !seenSet.has(p.id),
      );

      if (candidates.length === 0) {
        candidates = pool.filter(
          (p) => p.tier === targetTier && !chosenIds.has(p.id),
        );
      }

      if (candidates.length === 0) {
        candidates = pool.filter(
          (p) => !chosenIds.has(p.id) && !seenSet.has(p.id),
        );
      }

      if (candidates.length === 0) {
        candidates = pool.filter((p) => !chosenIds.has(p.id));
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
        for (let w = 0; w < weight; w++) {
          weighted.push(cand);
        }
      });

      const selected = weighted[Math.floor(Math.random() * weighted.length)];
      chosenIds.add(selected.id);
      seenSet.add(selected.id);

      const clone = Object.assign({}, selected);
      const isLifestealPerk =
        clone.type === "LIFESTEAL" ||
        clone.type === "LIFESTEAL_DUAL" ||
        Boolean(clone.lifesteal);
      const isBlunderPerk =
        clone.type === "BLUNDER_BOOST" ||
        (clone.effect && clone.effect.includes("INTIMIDATION"));

      if (isLifestealPerk) {
        if (currentLifesteal >= 1.0 && !hasHypervolemia) {
          clone.capNote = "[DRAIN CAPPED: 100%]";
        }
      }

      if (isBlunderPerk) {
        let blunderPerkCount = ownedPerkIds.filter((id) => {
          const p = PERKS_CATALOG[id];
          return (
            p &&
            (p.type === "BLUNDER_BOOST" ||
              (p.effect && p.effect.includes("INTIMIDATION")))
          );
        }).length;
        if (blunderPerkCount >= 3) {
          clone.capNote = "[BLUNDER NEAR CAP]";
        }
      }

      newDraft.push(clone);
    }

    return newDraft;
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
