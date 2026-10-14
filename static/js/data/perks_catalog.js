const PERKS_CATALOG = {
  scholar_quill: {
    id: "scholar_quill",
    name: "Scholar Quill",
    tier: "COMMON",
    set: "SCHOLAR",
    assetKey: "common_atk",
    type: "FLAT_STAT",
    stat: "atk",
    value: 3,
    desc: "+3 Base Attack Damage",
  },
  scholar_textbook: {
    id: "scholar_textbook",
    name: "Standard Textbook",
    tier: "COMMON",
    set: "SCHOLAR",
    assetKey: "common_hp",
    type: "FLAT_STAT",
    stat: "maxHp",
    value: 15,
    desc: "+15 Maximum Health",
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
    value: 8,
    desc: "+8 Action Speed (Reduces AV interval)",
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
    set: null,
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
    set: null,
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
    set: null,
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
    status: "POISON",
    desc: "Attacks inflict Poison dealing 15% of ATK at enemy turn start for 2 turns",
  },
  alchemist_centrifuge: {
    id: "alchemist_centrifuge",
    name: "Centrifuge Filter",
    tier: "RARE",
    set: "ALCHEMIST",
    assetKey: "rare_dodge_heal",
    type: "CONDITIONAL",
    trigger: "ON_FAST_SOLVE_CLEANSE",
    healVal: 5,
    desc: "Fast Solves cleanse 1 random negative debuff and restore 5 HP",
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
    trigger: "ON_LOW_HP_DELAY",
    threshold: 0.35,
    delayVal: 40,
    desc: "When falling below 35% HP, delay enemy Action Value (+40 AV delay) once per battle",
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
    value: 10,
    desc: "+10 Base ATK and reduces Spike difficulty penalty by 20%",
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
    desc: "Uncapped Lifesteal past 100% converts into Action Speed: +1 SPD for every 1% excess lifesteal (capped at +35 SPD)",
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
    trigger: "ON_FAST_SOLVE_DELAY",
    delayVal: 20,
    desc: "Fast Solves delay enemy Action Value (+20 AV delay)",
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
  legendary_euler: {
    id: "legendary_euler",
    name: "Euler's Identity Shield",
    tier: "EPIC",
    set: null,
    assetKey: "legendary_euler",
    type: "BUILD_DEFINING",
    effect: "MISTAKE_ABSORB",
    desc: "First wrong answer or timeout per battle absorbs 50% damage as Shield",
  },
  legendary_turing: {
    id: "legendary_turing",
    name: "Turing's Oracle",
    tier: "EPIC",
    set: null,
    assetKey: "legendary_overclock",
    type: "STACKING_STAT",
    stat: "spd",
    valPerFastSolve: 2,
    desc: "Fast Solves permanently grant +2 SPD for the run (capped at +30 SPD)",
  },
  legendary_newton_apple: {
    id: "legendary_newton_apple",
    name: "Newton's Gravitational Apple",
    tier: "EPIC",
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
    tier: "EPIC",
    set: null,
    assetKey: "legendary_euler",
    type: "FIBONACCI_SCALE",
    desc: "Consecutive solves deal escalating damage: 1st (+0%), 2nd (+10%), 3rd (+20%), 4th (+35%), 5th (+55%)",
  },
  toxicology_vial: {
    id: "toxicology_vial",
    name: "Acid Reagent Vial",
    tier: "COMMON",
    set: "TOXICOLOGIST",
    assetKey: "rare_lifesteal",
    type: "FLAT_STAT",
    stat: "atk",
    value: 6,
    desc: "Solves have a 30% chance to inflict 1 stack of Poison (toxic chemical attrition per tick)",
  },
  toxicology_corrosive: {
    id: "toxicology_corrosive",
    name: "Corrosive Solvent",
    tier: "RARE",
    set: "TOXICOLOGIST",
    assetKey: "rare_speed",
    type: "CONDITIONAL",
    desc: "Solves have a 50% chance to inflict 2 stacks of Poison",
  },
  toxicology_catalyst: {
    id: "toxicology_catalyst",
    name: "Lethal Neurotoxin",
    tier: "EPIC",
    set: "TOXICOLOGIST",
    assetKey: "legendary_overclock",
    type: "BUILD_DEFINING",
    poisonChance: 0.75,
    desc: "Solves have a 70% chance to inflict 3 stacks of Poison",
  },

  phlebotomy_lancet: {
    id: "phlebotomy_lancet",
    name: "Surgical Lancet",
    tier: "COMMON",
    set: "PHLEBOTOMIST",
    assetKey: "rare_crit_boost",
    type: "CONDITIONAL",
    desc: "Solves have a 30% chance to inflict 1 stack of Bleed (physical laceration per tick)",
  },
  phlebotomy_tourniquet: {
    id: "phlebotomy_tourniquet",
    name: "Arterial Clamp",
    tier: "RARE",
    set: "PHLEBOTOMIST",
    assetKey: "rare_shield_gen",
    type: "CONDITIONAL",
    desc: "Solves have a 50% chance to inflict 2 stacks of Bleed",
  },
  phlebotomy_arterial: {
    id: "phlebotomy_arterial",
    name: "Exsanguinating Strike",
    tier: "EPIC",
    set: "PHLEBOTOMIST",
    assetKey: "legendary_overclock",
    type: "BUILD_DEFINING",
    desc: "Solves have a 70% chance to inflict 3 stacks of Bleed",
  },

  thermo_burner: {
    id: "thermo_burner",
    name: "Bunsen Burner",
    tier: "COMMON",
    set: "THERMODYNAMICIST",
    assetKey: "rare_lifesteal",
    type: "CONDITIONAL",
    desc: "Solves have a 30% chance to inflict 1 stack of Burn (melts shield, deals periodic thermal damage)",
  },
  thermo_convection: {
    id: "thermo_convection",
    name: "Adiabatic Expansion",
    tier: "RARE",
    set: "THERMODYNAMICIST",
    assetKey: "epic_chronometer",
    type: "CONDITIONAL",
    desc: "Solves have a 50% chance to inflict 2 stacks of Burn",
  },
  thermo_plasma: {
    id: "thermo_plasma",
    name: "Plasma Arc Overdrive",
    tier: "EPIC",
    set: "THERMODYNAMICIST",
    assetKey: "legendary_euler",
    type: "BUILD_DEFINING",
    desc: "Solves have a 70% chance to inflict 3 stacks of Burn",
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
    tier: "EPIC",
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

  crammer_caffeine_surge: {
    id: "crammer_caffeine_surge",
    name: "Caffeine Surge",
    tier: "COMMON",
    set: "CRAMMER",
    assetKey: "rare_speed",
    type: "CONDITIONAL",
    desc: "While below 50% HP, gain +16 SPD and +15% dodge chance",
  },
  crammer_panic_outline: {
    id: "crammer_panic_outline",
    name: "Panic Outline",
    tier: "RARE",
    set: "CRAMMER",
    assetKey: "epic_damage",
    type: "CONDITIONAL",
    desc: "Solving questions in the danger zone (last 25% time) deals +40% bonus damage",
  },
  crammer_all_nighter_ascendance: {
    id: "crammer_all_nighter_ascendance",
    name: "All-Nighter Ascendance",
    tier: "EPIC",
    set: "CRAMMER",
    assetKey: "legendary_turing",
    type: "BUILD_DEFINING",
    desc: "Survive lethal damage once per battle with 1 HP and gain instant 100% Action Advance",
  },

  cs_cache_pipeline: {
    id: "cs_cache_pipeline",
    name: "Cache Pipeline",
    tier: "COMMON",
    set: "CS",
    assetKey: "rare_crit_boost",
    type: "CONDITIONAL",
    desc: "Fast Solves grant +12 temporary Shield",
  },
  cs_overclock_core: {
    id: "cs_overclock_core",
    name: "Instruction Overclock",
    tier: "RARE",
    set: "CS",
    assetKey: "legendary_overclock",
    type: "BUILD_DEFINING",
    desc: "Fast Solves grant an additional +25% Action Advance",
  },
  cs_zero_day_exploit: {
    id: "cs_zero_day_exploit",
    name: "Zero-Day Exploit",
    tier: "EPIC",
    set: "CS",
    assetKey: "legendary_turing",
    type: "BUILD_DEFINING",
    desc: "First solve each round converts to True Damage with 2.0x critical potency, bypassing enemy defenses",
  },

  eng_rivet_armor: {
    id: "eng_rivet_armor",
    name: "Reinforced Rivet Plate",
    tier: "COMMON",
    set: "ENG",
    assetKey: "rare_shield",
    type: "FLAT_STAT",
    desc: "Gain +15 Shield at the start of every combat encounter",
  },
  eng_piston_drive: {
    id: "eng_piston_drive",
    name: "Pneumatic Piston",
    tier: "RARE",
    set: "ENG",
    assetKey: "epic_damage",
    type: "CONDITIONAL",
    desc: "Attacks deal +30% bonus damage against targets with active Shield",
  },
  eng_titan_hydraulic: {
    id: "eng_titan_hydraulic",
    name: "Titan Hydraulic Press",
    tier: "EPIC",
    set: "ENG",
    assetKey: "legendary_overclock",
    type: "BUILD_DEFINING",
    desc: "Every 3rd solve unleashes a 30 damage shockwave directly to enemy shields",
  },

  acct_compounding_ledger: {
    id: "acct_compounding_ledger",
    name: "Compounding Ledger",
    tier: "COMMON",
    set: "ACCT",
    assetKey: "rare_crit_boost",
    type: "CONDITIONAL",
    desc: "Combo streak adds +4% compounding damage per streak level",
  },
  acct_audit_disallowance: {
    id: "acct_audit_disallowance",
    name: "Audit Disallowance",
    tier: "RARE",
    set: "ACCT",
    assetKey: "epic_chronometer",
    type: "CONDITIONAL",
    desc: "Critical hits delay enemy by +15 AV and apply +20% Vulnerability for 2 turns",
  },
  acct_forensic_ledger: {
    id: "acct_forensic_ledger",
    name: "Forensic Balance Sheet",
    tier: "EPIC",
    set: "ACCT",
    assetKey: "legendary_turing",
    type: "BUILD_DEFINING",
    desc: "Maintaining a 5x combo or higher grants +40% bonus damage",
  },

  phys_planck_resonator: {
    id: "phys_planck_resonator",
    name: "Planck Constant Resonator",
    tier: "COMMON",
    set: "PHYS",
    assetKey: "rare_crit_boost",
    type: "CONDITIONAL",
    desc: "Fast Solves deal +25% additional Critical Strike Damage",
  },
  phys_singularity_drag: {
    id: "phys_singularity_drag",
    name: "Gravitational Singularity",
    tier: "RARE",
    set: "PHYS",
    assetKey: "epic_chronometer",
    type: "CONDITIONAL",
    desc: "Critical strikes delay enemy Action Value by +20 AV",
  },
  phys_event_horizon: {
    id: "phys_event_horizon",
    name: "Event Horizon Paradox",
    tier: "EPIC",
    set: "PHYS",
    assetKey: "legendary_overclock",
    type: "BUILD_DEFINING",
    desc: "Fast Solves have a 25% chance to grant an immediate extra player turn",
  },

  med_saline_drip: {
    id: "med_saline_drip",
    name: "Saline Infusion Pack",
    tier: "COMMON",
    set: "MED",
    assetKey: "rare_shield",
    type: "CONDITIONAL",
    effect: "HEAL_AMP",
    value: 0.18,
    desc: "All player HP restoration effects are amplified by +18%",
    simpleDesc: "Amplifies all health restoration effects.",
  },
  med_defibrillator: {
    id: "med_defibrillator",
    name: "Defibrillator Shock",
    tier: "RARE",
    set: "MED",
    assetKey: "epic_damage",
    type: "CONDITIONAL",
    desc: "Fast Solves deal 20 secondary shock damage and purge 1 negative status",
  },
  med_mitotic_matrix: {
    id: "med_mitotic_matrix",
    name: "Cellular Regeneration Matrix",
    tier: "EPIC",
    set: "MED",
    assetKey: "legendary_turing",
    type: "BUILD_DEFINING",
    desc: "Regenerate 8 HP every time any combatant takes an action",
  },

  arch_drafting_compass: {
    id: "arch_drafting_compass",
    name: "Precision Drafting Compass",
    tier: "COMMON",
    set: "ARCH",
    assetKey: "rare_crit_boost",
    type: "CONDITIONAL",
    desc: "Gain +1 additional Perspective stack on every correct solve",
  },
  arch_golden_ratio: {
    id: "arch_golden_ratio",
    name: "Golden Ratio Protractor",
    tier: "RARE",
    set: "ARCH",
    assetKey: "rare_speed",
    type: "CONDITIONAL",
    desc: "Fast Solves refund 20 Action Value via harmonic symmetry",
  },
  arch_monolithic_pillar: {
    id: "arch_monolithic_pillar",
    name: "Monolithic Foundation Pillar",
    tier: "EPIC",
    set: "ARCH",
    assetKey: "legendary_overclock",
    type: "BUILD_DEFINING",
    damageType: "TRUE",
    desc: "Blueprint Collapse deals +35 True Damage and permanently shreds 10 enemy DEF and RES",
  },

  phil_socratic_scroll: {
    id: "phil_socratic_scroll",
    name: "Socratic Dialogue Scroll",
    tier: "COMMON",
    set: "PHIL",
    assetKey: "rare_crit_boost",
    type: "CONDITIONAL",
    desc: "Player solves build +15% more enemy blunder pressure",
  },
  phil_dialectic_thesis: {
    id: "phil_dialectic_thesis",
    name: "Dialectic Antinomy",
    tier: "RARE",
    set: "PHIL",
    assetKey: "epic_damage",
    type: "CONDITIONAL",
    desc: "Enemy blunders suffer 100% self-damage backfire",
  },
  phil_aporia_epiphany: {
    id: "phil_aporia_epiphany",
    name: "Aporia Epiphany",
    tier: "EPIC",
    set: "PHIL",
    assetKey: "legendary_turing",
    type: "BUILD_DEFINING",
    desc: "Fast Solves delay enemy by +25 AV and lock skill charge for 1 turn",
  },

  civil_rebar_reinforcement: {
    id: "civil_rebar_reinforcement",
    name: "High-Tensile Rebar",
    tier: "COMMON",
    set: "CIVIL",
    assetKey: "rare_shield",
    type: "CONDITIONAL",
    desc: "Structural Integrity grants +6 Shield per solve instead of +3",
  },
  civil_concrete_vibrator: {
    id: "civil_concrete_vibrator",
    name: "Heavy Concrete Vibrator",
    tier: "RARE",
    set: "CIVIL",
    assetKey: "epic_damage",
    type: "CONDITIONAL",
    desc: "Heavy hammer strikes deal +40% bonus damage against shields and grant +10 Shield",
  },
  civil_seismic_pile_driver: {
    id: "civil_seismic_pile_driver",
    name: "Seismic Pile Driver",
    tier: "EPIC",
    set: "CIVIL",
    assetKey: "legendary_overclock",
    type: "BUILD_DEFINING",
    damageType: "TRUE",
    desc: "Fast Solves trigger a seismic earthquake dealing 35 true damage",
  },

  crim_tactical_flashlight: {
    id: "crim_tactical_flashlight",
    name: "High-Lumen Tactical Light",
    tier: "COMMON",
    set: "CRIM",
    assetKey: "rare_crit_boost",
    type: "CONDITIONAL",
    desc: "Fast Solves blind target, reducing enemy attack accuracy by 25%",
  },
  crim_kevlar_patrol_vest: {
    id: "crim_kevlar_patrol_vest",
    name: "Kevlar Patrol Vest",
    tier: "RARE",
    set: "CRIM",
    assetKey: "rare_shield",
    type: "CONDITIONAL",
    desc: "Incoming damage reduced by flat 6; counters with 12 damage when hit",
  },
  crim_miranda_verdict: {
    id: "crim_miranda_verdict",
    name: "Miranda Verdict",
    tier: "EPIC",
    set: "CRIM",
    assetKey: "legendary_turing",
    type: "BUILD_DEFINING",
    desc: "Interception strikes deal 2.0x critical damage to enemies charging attacks and detain for 20 AV",
  },

  kines_grip_tape_bat: {
    id: "kines_grip_tape_bat",
    name: "Vulcanized Grip Bat",
    tier: "COMMON",
    set: "KINES",
    assetKey: "rare_crit_boost",
    type: "CONDITIONAL",
    desc: "Kinetic Momentum stacks grant +4 ATK each instead of +2",
  },
  kines_composite_slugger: {
    id: "kines_composite_slugger",
    name: "Composite Slugger Bat",
    tier: "RARE",
    set: "KINES",
    assetKey: "epic_damage",
    type: "CONDITIONAL",
    desc: "Home-run smash delays enemy Action Value by +30 AV",
  },
  kines_grand_slam_strike: {
    id: "kines_grand_slam_strike",
    name: "Grand Slam Strike",
    tier: "EPIC",
    set: "KINES",
    assetKey: "legendary_overclock",
    type: "BUILD_DEFINING",
    desc: "At 5 Momentum stacks, next attack deals 2.2x damage and inflicts 35 AV knockback",
  },

  chef_seasoned_skillet: {
    id: "chef_seasoned_skillet",
    name: "Seasoned Skillet",
    tier: "COMMON",
    set: "CHEF",
    assetKey: "rare_shield",
    type: "CONDITIONAL",
    desc: "Tenderize strips 8 enemy shield per physical strike",
  },
  chef_whetstone_cleaver: {
    id: "chef_whetstone_cleaver",
    name: "Whetstone Meat Cleaver",
    tier: "RARE",
    set: "CHEF",
    assetKey: "epic_damage",
    type: "CONDITIONAL",
    desc: "Strikes against burning targets deal +40% bonus damage",
  },
  chef_inferno_flambe: {
    id: "chef_inferno_flambe",
    name: "Inferno Flambé",
    tier: "EPIC",
    set: "CHEF",
    assetKey: "legendary_turing",
    type: "BUILD_DEFINING",
    desc: "Flambé Burn lasts 4 turns and detonates for 40 fire burst damage",
  },

  archae_expedition_fedora: {
    id: "archae_expedition_fedora",
    name: "Expedition Fedora",
    tier: "COMMON",
    set: "ARCHAE",
    assetKey: "rare_speed",
    type: "CONDITIONAL",
    desc: "Gain +20% dodge chance against elite and boss attacks",
  },
  archae_carbon_excavator: {
    id: "archae_carbon_excavator",
    name: "Carbon Excavator Pick",
    tier: "RARE",
    set: "ARCHAE",
    assetKey: "epic_damage",
    type: "CONDITIONAL",
    desc: "Strikes deal +35% damage against bosses and ignore 50% of target DEF and RES",
  },
  archae_ancient_relic_vault: {
    id: "archae_ancient_relic_vault",
    name: "Ancient Relic Vault",
    tier: "EPIC",
    set: "ARCHAE",
    assetKey: "legendary_overclock",
    type: "BUILD_DEFINING",
    desc: "Fast Solves guarantee combat relic unearth: +16 Shield and +20 AV",
  },

  finearts_diamond_chisel: {
    id: "finearts_diamond_chisel",
    name: "Diamond Tipped Chisel",
    tier: "COMMON",
    set: "FINE_ARTS",
    assetKey: "rare_crit_boost",
    type: "CONDITIONAL",
    desc: "Chisel strikes permanently reduce enemy defense by 10%",
  },
  finearts_granite_smock: {
    id: "finearts_granite_smock",
    name: "Granite Dust Smock",
    tier: "RARE",
    set: "FINE_ARTS",
    assetKey: "rare_shield",
    type: "CONDITIONAL",
    desc: "While Shield is active, reflect 30% of incoming damage back",
  },
  finearts_magnum_opus: {
    id: "finearts_magnum_opus",
    name: "Magnum Opus Statuary",
    tier: "EPIC",
    set: "FINE_ARTS",
    assetKey: "legendary_turing",
    type: "BUILD_DEFINING",
    damageType: "TRUE",
    desc: "Masterpiece fracture deals 45 true damage and grants +25 Shield",
  },

  dent_novocaine_mist: {
    id: "dent_novocaine_mist",
    name: "Aerosolized Novocaine",
    tier: "COMMON",
    set: "DENT",
    assetKey: "rare_speed",
    type: "CONDITIONAL",
    desc: "Nerve Extraction speed debuff increased to -25 SPD",
  },
  dent_pneumatic_burr: {
    id: "dent_pneumatic_burr",
    name: "High-Torque Diamond Burr",
    tier: "RARE",
    set: "DENT",
    assetKey: "epic_damage",
    type: "CONDITIONAL",
    damageType: "TRUE",
    desc: "Drill strikes deal 3 rapid multi-hits of true damage",
  },
  dent_maxillofacial_surgery: {
    id: "dent_maxillofacial_surgery",
    name: "Maxillofacial Reconstruction",
    tier: "EPIC",
    set: "DENT",
    assetKey: "legendary_overclock",
    type: "BUILD_DEFINING",
    desc: "Critical strikes convert to True Damage and heal player for 50% of damage dealt",
  },

  agri_hickory_axe: {
    id: "agri_hickory_axe",
    name: "Hickory Timber Axe",
    tier: "COMMON",
    set: "AGRI",
    assetKey: "rare_crit_boost",
    type: "CONDITIONAL",
    desc: "+15% Melee damage, and axe strikes inflict Bleed for 2 turns",
  },
  agri_compost_fertilizer: {
    id: "agri_compost_fertilizer",
    name: "Enriched Compost Fertilizer",
    tier: "RARE",
    set: "AGRI",
    assetKey: "rare_shield",
    type: "CONDITIONAL",
    desc: "Correct solves restore 8 HP and grant 6 Shield",
  },
  agri_bumper_harvest: {
    id: "agri_bumper_harvest",
    name: "Bumper Crop Scythe",
    tier: "EPIC",
    set: "AGRI",
    assetKey: "legendary_turing",
    type: "BUILD_DEFINING",
    desc: "Fast Solves cleave for 40 damage and delay enemy by 20 AV",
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
  geo_hardness_gauge: {
    id: "geo_hardness_gauge",
    name: "Hardness Scale Gauge",
    tier: "COMMON",
    set: "GEO",
    assetKey: "rare_geo_gauge",
    type: "PASSIVE",
    desc: "+15 Max HP and +4 Shield on correct solve",
  },
  geo_seismic_geode: {
    id: "geo_seismic_geode",
    name: "Seismic Geode Breaker",
    tier: "RARE",
    set: "GEO",
    assetKey: "epic_geo_geode",
    type: "PASSIVE",
    desc: "Fast solve adds +25 bonus damage and +15 AV delay",
  },
  geo_tectonic_faultline: {
    id: "geo_tectonic_faultline",
    name: "Tectonic Faultline",
    tier: "EPIC",
    set: "GEO",
    assetKey: "legendary_geo_faultline",
    type: "PASSIVE",
    damageType: "TRUE",
    desc: "Crits trigger an earthquake dealing +30 true damage and delaying all enemy actions by +20 AV",
  },
  chem_erlenmeyer_flask: {
    id: "chem_erlenmeyer_flask",
    name: "Erlenmeyer Flask",
    tier: "COMMON",
    set: "CHEM",
    assetKey: "rare_chem_flask",
    type: "PASSIVE",
    desc: "+12% score multiplier and applies Burn on correct solve",
  },
  chem_catalytic_converter: {
    id: "chem_catalytic_converter",
    name: "Catalytic Converter",
    tier: "RARE",
    set: "CHEM",
    assetKey: "epic_chem_catalyst",
    type: "PASSIVE",
    desc: "Fast solves advance player Action Value by +20%",
  },
  chem_supercritical_fluid: {
    id: "chem_supercritical_fluid",
    name: "Supercritical Fluid",
    tier: "EPIC",
    set: "CHEM",
    assetKey: "legendary_chem_fluid",
    type: "PASSIVE",
    desc: "Exothermic detonations deal 1.8x damage against burning enemies and refresh Burn duration",
  },
  biochem_enzyme_kinetics: {
    id: "biochem_enzyme_kinetics",
    name: "Michaelis-Menten Kinetics",
    tier: "COMMON",
    set: "BIOCHEM",
    assetKey: "rare_biochem_enzyme",
    type: "PASSIVE",
    desc: "Reduces stance swap friction; strikes deal +15% damage when alternating damage types",
  },
  biochem_atp_synthase: {
    id: "biochem_atp_synthase",
    name: "ATP Synthase Rotor",
    tier: "RARE",
    set: "BIOCHEM",
    assetKey: "epic_biochem_atp",
    type: "PASSIVE",
    desc: "+8 SPD and restores 6 HP whenever stance swaps from Melee to Ranged",
  },
  biochem_allosteric_activator: {
    id: "biochem_allosteric_activator",
    name: "Allosteric Modulator",
    tier: "EPIC",
    set: "BIOCHEM",
    assetKey: "legendary_biochem_modulator",
    type: "PASSIVE",
    desc: "Catalytic Overdrive shield doubled to +20 and grants +1 Agi pip on stance shift",
  },
  datasci_backprop: {
    id: "datasci_backprop",
    name: "Backpropagation Matrix",
    tier: "COMMON",
    set: "DATA_SCI",
    assetKey: "rare_datasci_matrix",
    type: "PASSIVE",
    desc: "Consecutive correct answers increase Magic and Physical PEN by +4 (stacks up to +16)",
  },
  datasci_hyperparameter: {
    id: "datasci_hyperparameter",
    name: "Hyperparameter Tuning",
    tier: "RARE",
    set: "DATA_SCI",
    assetKey: "epic_datasci_tuning",
    type: "PASSIVE",
    desc: "Fast Solves advance Action Value by +18% and grant +10% critical chance",
  },
  datasci_tensor_core: {
    id: "datasci_tensor_core",
    name: "TPU Pod Cluster",
    tier: "EPIC",
    set: "DATA_SCI",
    assetKey: "legendary_datasci_tpu",
    type: "PASSIVE",
    desc: "Global Convergence trigger frequency reduced from every 3rd solve to every 2nd solve",
  },
  robotics_pid_controller: {
    id: "robotics_pid_controller",
    name: "PID Feedback Loop",
    tier: "COMMON",
    set: "ROBOTICS",
    assetKey: "rare_robotics_pid",
    type: "PASSIVE",
    def: 6,
    desc: "+6 DEF and corrects posture, reducing all self-damage from mistakes by 20%",
    simpleDesc: "Provides bonus defense and reduces recoil self-damage from mistakes.",
  },
  robotics_hydraulic_actuator: {
    id: "robotics_hydraulic_actuator",
    name: "High-Torque Servos",
    tier: "RARE",
    set: "ROBOTICS",
    assetKey: "epic_robotics_servo",
    type: "PASSIVE",
    desc: "Melee strikes crack +1 additional composure layer on boss targets",
  },
  robotics_mechatronic_core: {
    id: "robotics_mechatronic_core",
    name: "Autonomous Core Reactor",
    tier: "EPIC",
    set: "ROBOTICS",
    assetKey: "legendary_robotics_reactor",
    type: "PASSIVE",
    desc: "Automated Assembly applies both effects on every attack regardless of active stance",
  },
  astro_gravitational_lensing: {
    id: "astro_gravitational_lensing",
    name: "Gravitational Lensing",
    tier: "COMMON",
    set: "ASTRO",
    assetKey: "rare_astro_lens",
    type: "PASSIVE",
    desc: "+10 Magic PEN and reveals hidden answer shortcuts on tough arithmetic",
  },
  astro_chandrasekhar_limit: {
    id: "astro_chandrasekhar_limit",
    name: "Chandrasekhar Threshold",
    tier: "RARE",
    set: "ASTRO",
    assetKey: "epic_astro_limit",
    type: "PASSIVE",
    desc: "When enemy composure is below 50%, student Magic attacks deal +30% bonus damage",
  },
  astro_pulsar_clock: {
    id: "astro_pulsar_clock",
    name: "Pulsar Timing Array",
    tier: "EPIC",
    set: "ASTRO",
    assetKey: "legendary_astro_pulsar",
    type: "PASSIVE",
    desc: "Supernova Collapse also inflicts Stagger for 1 turn upon exploding",
  },
  neuro_myelin_sheath: {
    id: "neuro_myelin_sheath",
    name: "Myelin Insulation",
    tier: "COMMON",
    set: "NEURO",
    assetKey: "rare_neuro_myelin",
    type: "PASSIVE",
    spd: 8,
    avDelayReduction: 0.2,
    desc: "+8 SPD and 20% AV delay reduction",
    simpleDesc: "Increases turn speed and cushions against enemy action delays.",
  },
  neuro_dopamine_reward: {
    id: "neuro_dopamine_reward",
    name: "Dopamine Reinforcement",
    tier: "RARE",
    set: "NEURO",
    assetKey: "epic_neuro_dopamine",
    type: "PASSIVE",
    desc: "Fast Solves restore 8 HP and extend active enemy debuffs by +1 turn",
  },
  neuro_synaptic_plasticity: {
    id: "neuro_synaptic_plasticity",
    name: "Long-Term Potentiation",
    tier: "EPIC",
    set: "NEURO",
    assetKey: "legendary_neuro_plasticity",
    type: "PASSIVE",
    desc: "Synaptic Overload duration increased to 2 turns and Stagger damage bonus increased to +60%",
  },
  materials_grain_boundary: {
    id: "materials_grain_boundary",
    name: "Grain Boundary Pinning",
    tier: "COMMON",
    set: "MATERIALS",
    assetKey: "rare_materials_grain",
    type: "PASSIVE",
    desc: "+12 DEF and prevents enemy attacks from scoring critical hits",
  },
  materials_shape_memory: {
    id: "materials_shape_memory",
    name: "Nitinol Shape Memory",
    tier: "RARE",
    set: "MATERIALS",
    assetKey: "epic_materials_nitinol",
    type: "PASSIVE",
    desc: "Whenever shield shatters, instantly recover 25% of broken shield after 1 turn",
  },
  materials_superalloy_lattice: {
    id: "materials_superalloy_lattice",
    name: "Monocrystalline Superalloy",
    tier: "EPIC",
    set: "MATERIALS",
    assetKey: "legendary_materials_alloy",
    type: "PASSIVE",
    desc: "+20 Max HP and Crystalline Work Hardening Fortify buff grants +40 DEF instead of +20",
  },
  cyber_packet_sniffer: {
    id: "cyber_packet_sniffer",
    name: "Promiscuous Packet Sniffer",
    tier: "COMMON",
    set: "CYBER",
    assetKey: "rare_cyber_sniffer",
    type: "PASSIVE",
    desc: "Displays enemy intent value previews and increases True Damage by +15%",
  },
  cyber_privilege_escalation: {
    id: "cyber_privilege_escalation",
    name: "Root Privilege Escalation",
    tier: "RARE",
    set: "CYBER",
    assetKey: "epic_cyber_escalation",
    type: "PASSIVE",
    desc: "Fast Solves delay enemy action by +15 AV and crack +1 composure stack",
  },
  cyber_zero_day_repository: {
    id: "cyber_zero_day_repository",
    name: "Zero-Day Exploit Vault",
    tier: "EPIC",
    set: "CYBER",
    assetKey: "legendary_cyber_vault",
    type: "PASSIVE",
    desc: "Root Access Breached damage increased to 55 True Damage and ignores all immunity",
  },
  forensics_luminol_reagent: {
    id: "forensics_luminol_reagent",
    name: "Luminol Chemiluminescence",
    tier: "COMMON",
    set: "FORENSICS",
    assetKey: "rare_forensics_luminol",
    type: "PASSIVE",
    desc: "Strikes against Bleeding or Staggered targets deal +25% bonus damage",
  },
  forensics_trajectory_reconstruction: {
    id: "forensics_trajectory_reconstruction",
    name: "Ballistic Trajectory Model",
    tier: "RARE",
    set: "FORENSICS",
    assetKey: "epic_forensics_ballistics",
    type: "PASSIVE",
    desc: "+10 Physical PEN and critical strikes always inflict Bleed for 3 turns",
  },
  forensics_chain_of_custody: {
    id: "forensics_chain_of_custody",
    name: "Sealed Chain of Custody",
    tier: "EPIC",
    set: "FORENSICS",
    assetKey: "legendary_forensics_custody",
    type: "PASSIVE",
    desc: "Incontrovertible Evidence True Damage increased to 50 and extends Vulnerable to 3 turns",
  },
  quant_order_book_depth: {
    id: "quant_order_book_depth",
    name: "Level 2 Order Book",
    tier: "COMMON",
    set: "QUANT",
    assetKey: "rare_quant_orderbook",
    type: "PASSIVE",
    desc: "Fast Solves refund 1 second of turn timer and grant +15% True Damage",
  },
  quant_stochastic_volatility: {
    id: "quant_stochastic_volatility",
    name: "Black-Scholes Volatility Surface",
    tier: "RARE",
    set: "QUANT",
    assetKey: "epic_quant_blackscholes",
    type: "PASSIVE",
    desc: "Critical strikes have a 50% chance to trigger an immediate bonus arbitrage hit for 20 True Damage",
  },
  quant_flash_liquidity: {
    id: "quant_flash_liquidity",
    name: "Colocation Dark Pool",
    tier: "EPIC",
    set: "QUANT",
    assetKey: "legendary_quant_darkpool",
    type: "PASSIVE",
    desc: "High-Frequency Arbitrage Action Value advance increased from +25 to +45 AV",
  },
  law_tort_liability: {
    id: "law_tort_liability",
    name: "Tort Liability Reflector",
    tier: "COMMON",
    set: "LAW",
    assetKey: "rare_law_tort",
    type: "PASSIVE",
    desc: "Tort Liability True Damage reflection increased to 40% and builds +4 Shield per reflected blow",
  },
  law_summary_judgment: {
    id: "law_summary_judgment",
    name: "Summary Judgment Injunction",
    tier: "RARE",
    set: "LAW",
    assetKey: "epic_law_judgment",
    type: "PASSIVE",
    desc: "Fast Solves grant +18 Shield and reduce target next damage dealt by -30%",
  },
  law_habeas_corpus: {
    id: "law_habeas_corpus",
    name: "Habeas Corpus Writ",
    tier: "EPIC",
    set: "LAW",
    assetKey: "legendary_law_habeas",
    type: "PASSIVE",
    desc: "Tort Liability reflects 50% True Damage; negates incoming fatal blow once per battle with 1 HP",
  },
  pharm_dosage_titration: {
    id: "pharm_dosage_titration",
    name: "Dosage Titration Protocol",
    tier: "COMMON",
    set: "PHARM",
    assetKey: "rare_pharm_titration",
    type: "PASSIVE",
    desc: "Each active Sepsis stack increases target damage taken by +10% from all sources",
  },
  pharm_lethal_shock: {
    id: "pharm_lethal_shock",
    name: "Lethal Toxicity Shock",
    tier: "RARE",
    set: "PHARM",
    assetKey: "epic_pharm_shock",
    type: "PASSIVE",
    desc: "Fast Solves detonate 50% of remaining Sepsis damage immediately as True Damage and refresh duration",
  },
  pharm_clinical_mastery: {
    id: "pharm_clinical_mastery",
    name: "Pharmacopeia Compounding",
    tier: "EPIC",
    set: "PHARM",
    assetKey: "legendary_pharm_mastery",
    type: "PASSIVE",
    desc: "Chemical Sepsis stack cap increased to 8 stacks and ticks heal player for 50% of damage dealt",
  },
  genetics_crispr_splice: {
    id: "genetics_crispr_splice",
    name: "CRISPR-Cas9 Gene Splicer",
    tier: "COMMON",
    set: "GENETICS",
    assetKey: "rare_genetics_crispr",
    type: "PASSIVE",
    desc: "Switching stances cleanses 1 debuff and grants +15% Action Advance",
  },
  genetics_adaptive_codon: {
    id: "genetics_adaptive_codon",
    name: "Adaptive Codon Synthesis",
    tier: "RARE",
    set: "GENETICS",
    assetKey: "epic_genetics_codon",
    type: "PASSIVE",
    desc: "Stance transitions synthesize +25 Shield and grant +6 permanent DEF for current battle",
  },
  genetics_telomere_longevity: {
    id: "genetics_telomere_longevity",
    name: "Telomerase Elongation Core",
    tier: "EPIC",
    set: "GENETICS",
    assetKey: "legendary_genetics_telomere",
    type: "PASSIVE",
    desc: "Fast Solves restore 10 HP and amplify weapon strike damage by +30%",
  },
  neutral_armor_plating: {
    id: "neutral_armor_plating",
    name: "Reinforced Plating",
    tier: "COMMON",
    assetKey: "common_armor_plating",
    type: "FLAT_STAT",
    stat: "def",
    value: 4,
    desc: "+4 Physical Defense",
  },
  neutral_warding_talisman: {
    id: "neutral_warding_talisman",
    name: "Warding Talisman",
    tier: "COMMON",
    assetKey: "common_warding_talisman",
    type: "FLAT_STAT",
    stat: "res",
    value: 4,
    desc: "+4 Magic Resistance",
  },
  neutral_sharpened_stylus: {
    id: "neutral_sharpened_stylus",
    name: "Sharpened Stylus",
    tier: "COMMON",
    assetKey: "common_sharpened_stylus",
    type: "FLAT_STAT",
    stat: "pen",
    value: 3,
    desc: "+3 Penetration",
  },
  neutral_reinforced_bulkhead: {
    id: "neutral_reinforced_bulkhead",
    name: "Reinforced Bulkhead",
    tier: "RARE",
    assetKey: "uncommon_bulkhead",
    type: "FLAT_STAT_DUAL",
    stat1: "def",
    val1: 14,
    stat2: "maxHp",
    val2: 10,
    desc: "+14 DEF and +10 Max HP",
  },
  neutral_prismatic_mantle: {
    id: "neutral_prismatic_mantle",
    name: "Prismatic Mantle",
    tier: "RARE",
    assetKey: "uncommon_prismatic_mantle",
    type: "FLAT_STAT_DUAL",
    stat1: "res",
    val1: 14,
    stat2: "maxHp",
    val2: 10,
    desc: "+14 RES and +10 Max HP",
  },
  neutral_diamond_tip_drill: {
    id: "neutral_diamond_tip_drill",
    name: "Diamond-Tipped Stylus",
    tier: "RARE",
    assetKey: "uncommon_diamond_drill",
    type: "PASSIVE",
    desc: "+10 PEN and chips +1 extra composure point on Fast Solves",
  },
  neutral_composite_exoskeleton: {
    id: "neutral_composite_exoskeleton",
    name: "Composite Exoskeleton",
    tier: "RARE",
    assetKey: "rare_composite_exoskeleton",
    type: "PASSIVE",
    desc: "+18 DEF, +18 RES, and deploy +15 Shield at the start of each battle",
  },
  neutral_stagger_catalyst: {
    id: "neutral_stagger_catalyst",
    name: "Resonance Catalyst",
    tier: "RARE",
    assetKey: "rare_stagger_catalyst",
    type: "PASSIVE",
    desc: "All critical solves crack +1 additional composure stack",
  },
  neutral_void_piercer: {
    id: "neutral_void_piercer",
    name: "Void Piercer",
    tier: "RARE",
    assetKey: "rare_void_piercer",
    type: "PASSIVE",
    desc: "+18 PEN and deal +20% bonus damage if enemy DEF or RES is 25 or higher",
  },
  legendary_epinephrine_surge: {
    id: "legendary_epinephrine_surge",
    name: "Epinephrine Surge",
    tier: "EPIC",
    prereq: "epic_adrenaline_pen",
    assetKey: "legendary_epinephrine_surge",
    type: "PASSIVE",
    desc: "Upgrades lethal-save revive threshold from 1 HP to 40% Max HP upon taking fatal damage (does not grant a second charge)",
  },
  thesis_mental_shortcut: {
    id: "thesis_mental_shortcut",
    name: "Graduate Thesis: Mental Shortcut",
    tier: "LEGENDARY",
    isThesis: true,
    assetKey: "thesis_mental_shortcut",
    type: "PASSIVE",
    desc: "Highlights highest-precedence equation operator in gold; critical solves crack +1 extra full composure stack",
  },
  thesis_singularity_bleed: {
    id: "thesis_singularity_bleed",
    name: "Graduate Thesis: Singularity Bleed",
    tier: "LEGENDARY",
    isThesis: true,
    assetKey: "thesis_singularity_bleed",
    type: "PASSIVE",
    desc: "Staggering an enemy instantly detonates all active DoT ticks (Burn, Bleed, Poison) as True Damage for full duration",
  },
  thesis_chain_reaction: {
    id: "thesis_chain_reaction",
    name: "Graduate Thesis: Chain Reaction",
    tier: "LEGENDARY",
    isThesis: true,
    assetKey: "thesis_chain_reaction",
    type: "PASSIVE",
    desc: "Cracking a composure layer refunds +3 seconds on the turn timer and awards +1 Agi pip",
  },
  thesis_quantum_supremacy: {
    id: "thesis_quantum_supremacy",
    name: "Graduate Thesis: Quantum Supremacy",
    tier: "LEGENDARY",
    isThesis: true,
    assetKey: "thesis_quantum_supremacy",
    type: "PASSIVE",
    desc: "Fast Solves grant +25% True Damage and advance Action Value by +20%",
  },
  thesis_peer_review: {
    id: "thesis_peer_review",
    name: "Graduate Thesis: Peer Review",
    tier: "LEGENDARY",
    isThesis: true,
    assetKey: "thesis_peer_review",
    type: "PASSIVE",
    desc: "Enemy attack intents reduced by 20%; correct solves cleanse 1 debuff and grant +15 Shield",
  },
  thesis_asymptotic_mastery: {
    id: "thesis_asymptotic_mastery",
    name: "Graduate Thesis: Asymptotic Mastery",
    tier: "LEGENDARY",
    isThesis: true,
    assetKey: "thesis_asymptotic_mastery",
    type: "PASSIVE",
    desc: "Combo multiplier cap increased to x15; at x10+ combo, attacks ignore 100% of enemy DEF and RES",
  },
  transcendent_clarity: {
    id: "transcendent_clarity",
    name: "Transcendent Clarity",
    tier: "LEGENDARY",
    set: null,
    assetKey: "legendary_clarity",
    type: "BUILD_DEFINING",
    effect: "CLARITY_EXPANSION",
    value: 50,
    desc: "Fast Solve window expanded by +50%. Critical solves grant 20 temporary Shield and 15 AV advance.",
  },
  omni_matrix: {
    id: "omni_matrix",
    name: "Omni-Matrix Core",
    tier: "LEGENDARY",
    set: null,
    assetKey: "legendary_omni",
    type: "BUILD_DEFINING",
    effect: "OMNI_SCALING",
    value: 15,
    desc: "+15 ATK, +15 SPD, +10 DEF, +10 RES, +10 PEN. All status effect durations extended by 1 turn.",
  },
  cataclysm_engine: {
    id: "cataclysm_engine",
    name: "Cataclysmic Resonance",
    tier: "LEGENDARY",
    set: null,
    assetKey: "legendary_cataclysm",
    type: "BUILD_DEFINING",
    effect: "CRIT_DETONATION",
    value: 75,
    desc: "At 3+ streak, critical hits detonate for +75% True damage and apply 1 stack of all known DoTs.",
  },
  bastion_aegis: {
    id: "bastion_aegis",
    name: "Bastion of Invulnerability",
    tier: "LEGENDARY",
    set: null,
    assetKey: "legendary_bastion",
    type: "BUILD_DEFINING",
    effect: "INVULNERABLE_BARRIER",
    value: 50,
    desc: "At the start of battle and every 5 turns, gain a 50 HP indestructible shield. Damage taken cannot exceed 40% max HP.",
  },
  apotheosis_surge: {
    id: "apotheosis_surge",
    name: "Apotheosis Surge",
    tier: "LEGENDARY",
    set: null,
    assetKey: "legendary_apotheosis",
    type: "BUILD_DEFINING",
    effect: "ESCALATING_POWER",
    value: 10,
    desc: "Each turn in combat increases player ATK by +10% and SPD by +5 (stacks up to 10 times).",
  },
  philosophers_stone: {
    id: "philosophers_stone",
    name: "Philosopher's Stone",
    tier: "LEGENDARY",
    set: null,
    assetKey: "legendary_philosopher",
    type: "BUILD_DEFINING",
    effect: "TRANSMUTE_MASTERY",
    value: 100,
    desc: "Cleanses all negative debuffs on combat start. Restores 10 HP per problem solved and grants +100% score bonus.",
  },
  grandmaster_cadence: {
    id: "grandmaster_cadence",
    name: "Grandmaster's Cadence",
    tier: "LEGENDARY",
    set: null,
    assetKey: "legendary_cadence",
    type: "BUILD_DEFINING",
    effect: "CADENCE_ADVANCE",
    value: 30,
    desc: "Every correct solve advances player turn by +30 AV. Blunder recovery delay is reduced to 0.",
  },

  buff_shield: {
    id: "buff_shield",
    name: "Aegis Barrier",
    tier: "EPIC",
    set: "AVATAR",
    assetKey: "epic_shield",
    type: "BUFF_POOL",
    buffType: "SHIELD",
    value: 30,
    duration: 5,
    desc: "Adds SHIELD buff to pool (absorbs 30 damage for 5 turns).",
  },
  buff_haste: {
    id: "buff_haste",
    name: "Velocity Drift",
    tier: "EPIC",
    set: "AVATAR",
    assetKey: "epic_spd",
    type: "BUFF_POOL",
    buffType: "HASTE",
    value: 25,
    duration: 5,
    desc: "Adds HASTE buff to pool (+25 SPD for 5 turns).",
  },
  buff_empower: {
    id: "buff_empower",
    name: "Arcane Surge",
    tier: "EPIC",
    set: "AVATAR",
    assetKey: "epic_atk",
    type: "BUFF_POOL",
    buffType: "EMPOWER",
    value: 0.30,
    duration: 5,
    desc: "Adds EMPOWER buff to pool (+30% DMG for 5 turns).",
  },
  buff_fortify: {
    id: "buff_fortify",
    name: "Iron Bastion",
    tier: "EPIC",
    set: "AVATAR",
    assetKey: "epic_def",
    type: "BUFF_POOL",
    buffType: "FORTIFY",
    value: 20,
    duration: 5,
    desc: "Adds FORTIFY buff to pool (+20 DEF for 5 turns).",
  },
  buff_ward: {
    id: "buff_ward",
    name: "Prismatic Ward",
    tier: "EPIC",
    set: "AVATAR",
    assetKey: "epic_res",
    type: "BUFF_POOL",
    buffType: "WARD",
    value: 20,
    duration: 5,
    desc: "Adds WARD buff to pool (+20 RES for 5 turns).",
  },
  buff_pierce: {
    id: "buff_pierce",
    name: "Needle Precision",
    tier: "EPIC",
    set: "AVATAR",
    assetKey: "epic_pen",
    type: "BUFF_POOL",
    buffType: "PIERCE",
    value: 15,
    duration: 5,
    desc: "Adds PIERCE buff to pool (+15 PEN for 5 turns).",
  },
  buff_transcendence: {
    id: "buff_transcendence",
    name: "Transcendence",
    tier: "LEGENDARY",
    set: "AVATAR",
    assetKey: "legendary_transcendence",
    type: "TRANSCENDENCE",
    value: 0.25,
    desc: "Increases all buff perk effectivity by 25%. Ultra-Fast solves activate all 6 buffs simultaneously.",
  },

  necrotic_scalpel: {
    id: "necrotic_scalpel",
    name: "Necrotic Scalpel",
    tier: "COMMON",
    set: "NECROTICIST",
    assetKey: "common_pen",
    type: "DOT_PROC",
    dotType: "SEPSIS",
    procChance: 0.30,
    stacks: 1,
    desc: "Solves have a 30% chance to inflict 1 stack of Sepsis (true unmitigated necrotic damage per tick).",
  },
  necrotic_culture: {
    id: "necrotic_culture",
    name: "Septic Culture",
    tier: "RARE",
    set: "NECROTICIST",
    assetKey: "rare_sepsis_shock",
    type: "DOT_PROC",
    dotType: "SEPSIS",
    procChance: 0.50,
    stacks: 2,
    desc: "Solves have a 50% chance to inflict 2 stacks of Sepsis.",
  },
  necrotic_sepsis_core: {
    id: "necrotic_sepsis_core",
    name: "Necrosis Reaction Core",
    tier: "EPIC",
    set: "NECROTICIST",
    assetKey: "epic_pharmacopeia",
    type: "DOT_PROC",
    dotType: "SEPSIS",
    procChance: 0.70,
    stacks: 3,
    desc: "Solves have a 70% chance to inflict 3 stacks of Sepsis.",
  },

  debuff_disgraced: {
    id: "debuff_disgraced",
    name: "Academic Probation",
    tier: "RARE",
    set: null,
    assetKey: "rare_debuff_cleanse",
    type: "DEBUFF_PROC",
    debuffType: "DISGRACED",
    procChance: 0.25,
    stacks: 1,
    desc: "Fast Solves have a 25% chance to inflict Disgraced (-15% DEF/RES, max 3 stacks).",
  },
  debuff_slow: {
    id: "debuff_slow",
    name: "Temporal Drag",
    tier: "RARE",
    set: null,
    assetKey: "rare_slow_burst",
    type: "DEBUFF_PROC",
    debuffType: "SLOW",
    procChance: 0.25,
    stacks: 1,
    desc: "Fast Solves have a 25% chance to inflict Slow (-20% SPD & +15 AV delay, max 3 stacks).",
  },
  debuff_weak: {
    id: "debuff_weak",
    name: "Enervation Rune",
    tier: "RARE",
    set: null,
    assetKey: "rare_damage_damp",
    type: "DEBUFF_PROC",
    debuffType: "WEAK",
    procChance: 0.25,
    stacks: 1,
    desc: "Fast Solves have a 25% chance to inflict Weak (-20% enemy DMG, max 3 stacks).",
  },
  debuff_armor_break: {
    id: "debuff_armor_break",
    name: "Sundered Armor",
    tier: "RARE",
    set: null,
    assetKey: "rare_armor_crush",
    type: "DEBUFF_PROC",
    debuffType: "ARMOR_BREAK",
    procChance: 0.25,
    stacks: 1,
    desc: "Fast Solves have a 25% chance to inflict Armor Break (-15 enemy DEF, max 3 stacks).",
  },
  debuff_vulnerable: {
    id: "debuff_vulnerable",
    name: "Exposed Weakpoint",
    tier: "RARE",
    set: null,
    assetKey: "rare_vulnerable_gouge",
    type: "DEBUFF_PROC",
    debuffType: "VULNERABLE",
    procChance: 0.25,
    stacks: 1,
    desc: "Fast Solves have a 25% chance to inflict Vulnerable (+20% damage taken, max 3 stacks).",
  },
  debuff_grievous_wounds: {
    id: "debuff_grievous_wounds",
    name: "Anti-Siphon Cross",
    tier: "RARE",
    set: null,
    assetKey: "rare_bleed_cleave",
    type: "DEBUFF_PROC",
    debuffType: "GRIEVOUS_WOUNDS",
    procChance: 0.25,
    stacks: 1,
    desc: "Fast Solves have a 25% chance to inflict Grievous Wounds (blocks healing and siphons, converting them to DoT stacks).",
  },
  cc_stun: {
    id: "cc_stun",
    name: "Concussive Shock",
    tier: "RARE",
    set: null,
    assetKey: "rare_kinetic_slug",
    type: "CC_PROC",
    ccType: "STUN",
    procChance: 0.15,
    stacks: 1,
    desc: "Fast Solves have a 15% chance to inflict Stun for 1 turn (3-turn cooldown).",
  },
  cc_sleep: {
    id: "cc_sleep",
    name: "Somnambulist Mist",
    tier: "RARE",
    set: null,
    assetKey: "rare_synaptic_rush",
    type: "CC_PROC",
    ccType: "SLEEP",
    procChance: 0.15,
    stacks: 1,
    desc: "Fast Solves have a 15% chance to inflict Sleep for 1 turn (3-turn cooldown).",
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
      dotMastery: "POISON",
      hpPct: 0.035,
      maxStacks: 5,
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
      dotMastery: "BLEED",
      hpPct: 0.035,
      maxStacks: 5,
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
      dotMastery: "BURN",
      hpPct: 0.035,
      maxStacks: 5,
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

  CRAM: {
    name: "Midnight Study Guild",
    major: "CRAM",
    theme: "Crisis Management & Panic Reserves",
    threePieceDesc:
      "Adrenaline Cramming: While below 50% HP, deal +45% bonus damage and gain +15% dodge chance",
    threePiece: { type: "CRAM_SYNERGY", crisisDmg: 0.45, dodgeBoost: 0.15 },
  },
  CRAMMER: {
    name: "Midnight Study Guild",
    major: "CRAMMER",
    theme: "Crisis Management & Panic Reserves",
    threePieceDesc:
      "Adrenaline Cramming: While below 50% HP, deal +45% bonus damage and gain +15% dodge chance",
    threePiece: { type: "CRAMMER_SYNERGY", crisisDmg: 0.45, dodgeBoost: 0.15 },
  },
  CS: {
    name: "Overclocker Set",
    major: "CS",
    theme: "Instruction Pipelines & Buffer Tuning",
    threePieceDesc:
      "Hyper-Threading: First turn in battle starts at 0 AV, and Fast Solves reduce AV by another 15%",
    threePiece: {
      type: "CS_SYNERGY",
      extraAdvance: 15,
      instantFirstTurn: true,
    },
  },
  ENG: {
    name: "Mechanist Set",
    major: "ENG",
    theme: "Heavy Hydraulics & Metal Fatigue",
    threePieceDesc:
      "Heavy Machinery: Shield generation increased by +50%, and all attacks ignore 50% of enemy defense",
    threePiece: {
      type: "ENG_SYNERGY",
      shieldSynthesis: 0.5,
      armorPenetration: 0.5,
    },
  },
  ACCT: {
    name: "Auditor Set",
    major: "ACCT",
    theme: "Forensic Accounting & Double-Entry Ledger",
    threePieceDesc:
      "Compounding Balance: Unbroken answer streaks multiply all final damage by 1.5x",
    threePiece: {
      type: "ACCT_SYNERGY",
      streakMultiplier: 1.5,
    },
  },
  PHYS: {
    name: "Quantum Core Set",
    major: "PHYS",
    theme: "Relativistic Spacetime & Singularities",
    threePieceDesc:
      "Relativistic Superposition: Fast Solves grant +30% Quantum burst damage and 25% Action Value warp",
    threePiece: {
      type: "PHYS_SYNERGY",
      burstDmg: 0.3,
      avWarp: 25,
    },
  },
  MED: {
    name: "Bio-Catalyst Set",
    major: "MED",
    theme: "Cellular Homeostasis & Tissue Repair",
    threePieceDesc:
      "Homeostatic Equilibrium: Overhealing converts directly into permanent Shield up to 30; status effect durations on player are halved",
    threePiece: {
      type: "MED_SYNERGY",
      overhealShield: 30,
      halveDebuffDur: true,
    },
  },
  ARCH: {
    name: "Master Architect Set",
    major: "ARCH",
    theme: "Geometric Drafting & Proportions",
    threePieceDesc:
      "Golden Section: Blueprint Collapse triggers a harmonic resonance for 20 True Damage, shredding target DEF and RES by an additional -10 for 3 turns",
    threePiece: {
      type: "ARCH_SYNERGY",
      secondaryTrueDamage: 20,
      damageType: "TRUE",
    },
  },
  PHIL: {
    name: "Dialectician Set",
    major: "PHIL",
    theme: "Classical Epistemology & Logic",
    threePieceDesc:
      "Aporia: Doubt delay increased to +25 AV, and enemy blunders lock skill charge for 1 turn",
    threePiece: {
      type: "PHIL_SYNERGY",
      doubtBonusAv: 10,
      lockSkillOnBlunder: true,
    },
  },
  CIVIL: {
    name: "Structural Engineer Set",
    major: "CIVIL",
    theme: "Heavy Construction & Load-Bearing",
    threePieceDesc:
      "Reinforced Girders: Shield cap increased by +50%, and physical melee attacks break 100% of enemy shield on hit",
    threePiece: {
      type: "CIVIL_SYNERGY",
      shieldCapBoost: 0.5,
      shatterShield: true,
    },
  },
  CRIM: {
    name: "Subjugator Set",
    major: "CRIM",
    theme: "Forensic Apprehension & Detention",
    threePieceDesc:
      "Subjugation Protocol: Target is permanently handcuffed, suffering -20 Speed and -25% attack damage",
    threePiece: {
      type: "CRIM_SYNERGY",
      enemySpdDebuff: 20,
      enemyAtkDebuff: 0.25,
    },
  },
  KINES: {
    name: "Slugger Set",
    major: "KINES",
    theme: "Kinetic Force & Athletic Conditioning",
    threePieceDesc:
      "Peak Conditioning: Blunders do not reset Kinetic Momentum stacks, and player base Speed is increased by +25",
    threePiece: {
      type: "KINES_SYNERGY",
      preserveMomentum: true,
      bonusSpd: 25,
    },
  },
  CHEF: {
    name: "Line Cook Set",
    major: "CHEF",
    theme: "Culinary Pyrotechnics & Skillet Mastery",
    threePieceDesc:
      "Master Chef Line: Every physical strike restores 6 HP to player and ignites target for 14 Burn damage",
    threePiece: {
      type: "CHEF_SYNERGY",
      healOnHit: 6,
      burnOnHit: 14,
    },
  },
  ARCHAE: {
    name: "Excavator Set",
    major: "ARCHAE",
    theme: "Paleontological Ruin Discovery",
    threePieceDesc:
      "Excavation Mastery: Deals +50% bonus damage against bosses and permanently reveals upcoming enemy intents",
    threePiece: {
      type: "ARCHAE_SYNERGY",
      bossDmgBoost: 0.5,
      revealIntents: true,
    },
  },
  FINE_ARTS: {
    name: "Sculptor Set",
    major: "FINE_ARTS",
    theme: "Aesthetic Composition & Sculpted Perfection",
    threePieceDesc:
      "Living Sculpture: Incoming damage is capped at a maximum of 20 per hit, and attacks fracture enemy armor",
    threePiece: {
      type: "FINE_ARTS_SYNERGY",
      damageCap: 20,
      shatterShield: true,
    },
  },
  DENT: {
    name: "Orthodontist Set",
    major: "DENT",
    theme: "Surgical Extraction & High-Torque Tools",
    threePieceDesc:
      "Root Canal Agony: All player strikes convert to True Damage, entirely bypassing enemy Armor (DEF) and Resistance (RES)",
    threePiece: {
      type: "DENT_SYNERGY",
      alwaysTrueDamage: true,
      damageType: "TRUE",
    },
  },
  AGRI: {
    name: "Harvester Set",
    major: "AGRI",
    theme: "Agronomy & Timber Felling",
    threePieceDesc:
      "Reap and Sow: Heavy hits or enemy defeats permanently grant the player +2 Attack and +15 Maximum HP",
    threePiece: {
      type: "AGRI_SYNERGY",
      statGrowthAtk: 2,
      statGrowthHp: 15,
    },
  },
  GEO: {
    major: "GEO",
    name: "Lapidary Miner Set",
    theme: "Mineral Hardness & Seismic Impact",
    threePieceDesc:
      "Mineral Hardness: +20 Shield and +30% melee strike damage.",
    threePiece: {
      type: "GEO_SYNERGY",
      shieldBonus: 20,
      meleeDmgBonus: 0.3,
    },
  },
  CHEM: {
    major: "CHEM",
    name: "Synthesizer Set",
    theme: "Exothermic Reactions & Catalytic Chemistry",
    threePieceDesc:
      "Exothermic Reaction: Double catalytic burst and +15% AV refund.",
    threePiece: {
      type: "CHEM_SYNERGY",
      doubleBurst: true,
      avRefund: 0.15,
    },
  },
  BIOCHEM: {
    major: "BIOCHEM",
    name: "Enzymatic Synthesizer Set",
    theme: "Catalytic Reaction Kinetics & Substrate Binding",
    threePieceDesc:
      "Catalytic Overdrive: Weapon stance swap triggers an enzymatic flash dealing 20 Magic Damage and granting +10 Shield",
    threePiece: {
      type: "BIOCHEM_SYNERGY",
      bonusDmg: 20,
      shieldGain: 10,
    },
  },
  DATA_SCI: {
    major: "DATA_SCI",
    name: "Gradient Optimizer Set",
    theme: "Stochastic Optimization & High-Dimensional Matrices",
    threePieceDesc:
      "Global Convergence: Every 3rd solve delays enemy by +30 AV and unleashes 25 bonus Magic Damage",
    threePiece: {
      type: "DATA_SCI_SYNERGY",
      delay: 30,
      bonusDmg: 25,
      interval: 3,
    },
  },
  ROBOTICS: {
    major: "ROBOTICS",
    name: "Cybernetic Mechatron Set",
    theme: "Servo Mechanics & Automated Feedback",
    threePieceDesc:
      "Automated Assembly: Melee stance grants +12 Shield; Ranged stance inflicts Weak (-20% ATK) for 2 turns",
    threePiece: {
      type: "ROBOTICS_SYNERGY",
      shieldMelee: 12,
      weakRanged: 0.2,
    },
  },
  ASTRO: {
    major: "ASTRO",
    name: "Stellar Interferometer Set",
    theme: "Interferometry & Stellar Collapse",
    threePieceDesc:
      "Supernova Collapse: Fast solves shred 15 enemy RES for 3 turns and trigger a 30 Magic Damage collapse nova",
    threePiece: {
      type: "ASTRO_SYNERGY",
      resShred: 15,
      novaDmg: 30,
    },
  },
  NEURO: {
    major: "NEURO",
    name: "Neural Action Potential Set",
    theme: "Axonal Depolarization & Neurotransmitters",
    threePieceDesc:
      "Synaptic Overload: Fast Solves inflict Stun for 1 turn; while enemy is Staggered, student deals +35% Magic Damage",
    threePiece: {
      type: "NEURO_SYNERGY",
      stunTurns: 1,
      staggerAmp: 0.35,
    },
  },
  MATERIALS: {
    major: "MATERIALS",
    name: "Titanium Lattice Set",
    theme: "Dislocation Mechanics & Work Hardening",
    threePieceDesc:
      "Crystalline Work Hardening: When player shield shatters, gain Fortify (+20 DEF) for 3 turns; all physical strikes gain +10 Shield on hit",
    threePiece: {
      type: "MATERIALS_SYNERGY",
      fortifyDef: 20,
      shieldOnHit: 10,
    },
  },
  CYBER: {
    major: "CYBER",
    name: "Zero-Day Exploit Set",
    theme: "Vulnerability Research & Payload Execution",
    threePieceDesc:
      "Root Access Breached: Fast Solves deal 35 True Damage and delay target by +20 AV",
    threePiece: {
      type: "CYBER_SYNERGY",
      trueDmg: 35,
      delay: 20,
    },
  },
  FORENSICS: {
    major: "FORENSICS",
    name: "Ballistic Pathology Set",
    theme: "Chain of Custody & Trace Evidence",
    threePieceDesc:
      "Incontrovertible Evidence: Striking debuffed or staggered foes deals 30 True Damage and applies Vulnerable (+20% damage taken) for 2 turns",
    threePiece: {
      type: "FORENSICS_SYNERGY",
      trueDmg: 30,
      vulnerableAmp: 0.2,
    },
  },
  QUANT: {
    major: "QUANT",
    name: "Arbitrage Capital Set",
    theme: "Algorithmic Market Making & Order Flow",
    threePieceDesc:
      "High-Frequency Arbitrage: Fast Solves grant +30% True Damage and +25 Action Value advance",
    threePiece: {
      type: "QUANT_SYNERGY",
      trueAmp: 0.3,
      advance: 25,
    },
  },
  LAW: {
    major: "LAW",
    name: "Constitutional Jurisprudence Set",
    theme: "Statutory Law & Injunctions",
    threePieceDesc:
      "Statutory Precedent: Tort Liability reflects 45% True Damage and successful solves grant +12 Shield",
    threePiece: {
      type: "LAW_SYNERGY",
      reflectMult: 0.45,
      shieldBonus: 12,
    },
  },
  PHARM: {
    major: "PHARM",
    name: "Pharmacokinetics Formulation Set",
    theme: "Chemical Sepsis & Titration",
    threePieceDesc:
      "Receptor Saturation: Chemical Sepsis ticks heal player for 50% of damage dealt and never decay below 1 stack",
    threePiece: {
      type: "PHARM_SYNERGY",
      sepsisHealPct: 0.5,
      minSepsisStacks: 1,
    },
  },
  GENETICS: {
    major: "GENETICS",
    name: "Adaptive Genome Synthesis Set",
    theme: "CRISPR Recombination & Telomere Dynamics",
    threePieceDesc:
      "Cellular Immortalization: Stance swaps synthesize +20 Shield; Fast Solves grant +15% true strike damage",
    threePiece: {
      type: "GENETICS_SYNERGY",
      shieldGain: 20,
      bonusDmg: 15,
    },
  },
  AVATAR: {
    name: "Avatar Set",
    theme: "Transcendental Synergy & Harmonized Buffs",
    fourPieceDesc:
      "Harmonic Resonance: Ultra-Fast solves activate 2 buffs simultaneously from your unlocked pool",
    fourPiece: {
      type: "AVATAR_4PC",
      simultaneousBuffs: 2,
    },
    sixPieceDesc:
      "Omni-Surge: Ultra-Fast solves activate 3 buffs simultaneously from your unlocked pool",
    sixPiece: {
      type: "AVATAR_6PC",
      simultaneousBuffs: 3,
    },
    sevenPieceDesc:
      "Transcendence: Ultra-Fast solves activate all 6 buffs simultaneously",
    sevenPiece: {
      type: "AVATAR_7PC",
      allBuffs: true,
    },
    pieces: [
      "buff_shield",
      "buff_haste",
      "buff_empower",
      "buff_fortify",
      "buff_ward",
      "buff_pierce",
      "buff_transcendence",
    ],
  },
  NECROTICIST: {
    name: "Necroticist Set",
    theme: "True Unmitigated Cellular Necrosis",
    twoPieceDesc:
      "Necrotic Seeding: Sepsis base tick deals True damage and increases tick damage by +20%",
    twoPiece: {
      type: "NECROTICIST_2PC",
      sepsisBonus: 0.2,
    },
    threePieceDesc:
      "Septic Cascade: Base Sepsis tick scales from 2.0% to 3.5% enemy max HP; Sepsis stack cap increases from 3 to 5",
    threePiece: {
      type: "NECROTICIST_3PC",
      dotMastery: "SEPSIS",
      hpPct: 0.035,
      maxStacks: 5,
    },
    pieces: ["necrotic_scalpel", "necrotic_culture", "necrotic_sepsis_core"],
  },

};

class PerkDraftingManager {
  static setSeed(seed) {
    let s = 0;
    if (typeof seed === "number") {
      s = seed;
    } else if (typeof seed === "string") {
      for (let i = 0; i < seed.length; i++) {
        s = (Math.imul(31, s) + seed.charCodeAt(i)) | 0;
      }
    }
    this._prng = function () {
      let t = (s += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  static random() {
    return this._prng ? this._prng() : Math.random();
  }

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

  static getActiveSetBonuses(ownedPerkIds = [], activeSetKeys = null) {
    const counts = this.getSetCounts(ownedPerkIds);
    const activeBonuses = [];

    Object.keys(counts).forEach((setName) => {
      if (Array.isArray(activeSetKeys) && !activeSetKeys.includes(setName)) {
        return;
      }
      const setDef = PERK_SETS[setName];
      const count = counts[setName];
      if (!setDef) return;

      if (count >= 2 && setDef.twoPiece) {
        activeBonuses.push({
          setKey: setName,
          setName: setDef.name,
          theme: setDef.theme,
          threshold: 2,
          desc: setDef.twoPieceDesc,
          bonus: setDef.twoPiece,
        });
      }

      if (count >= 3 && setDef.threePiece) {
        activeBonuses.push({
          setKey: setName,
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

  static calculateTotalLifesteal(ownedPerkIds = [], activeSetKeys = null) {
    let rate = 0;
    ownedPerkIds.forEach((id) => {
      const p = PERKS_CATALOG[id];
      if (!p) return;
      if (p.lifesteal) rate += p.lifesteal;
      if (p.type === "LIFESTEAL" || p.type === "LIFESTEAL_DUAL")
        rate += p.value || 0;
    });

    const setBonuses = this.getActiveSetBonuses(ownedPerkIds, activeSetKeys);
    setBonuses.forEach((b) => {
      if (b.bonus.type === "HEMATOLOGIST_SYNERGY" && b.bonus.lifesteal) {
        rate += b.bonus.lifesteal;
      }
    });

    return rate;
  }

  static isPerkEligibleForDraft(
    p,
    ownedPerkIds = [],
    roundNumber = 1,
    ownedSetCounts = {},
  ) {
    if (!p || !p.id) return false;
    if (ownedPerkIds.includes(p.id)) return false;
    if (p.minRound && roundNumber < p.minRound) return false;
    if (p.prereq && !ownedPerkIds.includes(p.prereq)) return false;

    const setPieceCap =
      (PERK_SETS[p.set] &&
        Array.isArray(PERK_SETS[p.set].pieces) &&
        PERK_SETS[p.set].pieces.length) ||
      3;
    if (p.set && (ownedSetCounts[p.set] || 0) >= setPieceCap) {
      return false;
    }

    if (p.set) {
      if (p.tier === "EPIC" && roundNumber < 10) return false;
      if (p.tier === "LEGENDARY" && roundNumber < 15) return false;

      const setPerks = Object.values(PERKS_CATALOG).filter(
        (x) => x.set === p.set,
      );
      const setHasCommon = setPerks.some((x) => x.tier === "COMMON");
      const setHasRare = setPerks.some((x) => x.tier === "RARE");

      if (p.tier === "RARE" && setHasCommon) {
        const hasCommonOwned = ownedPerkIds.some(
          (id) =>
            PERKS_CATALOG[id] &&
            PERKS_CATALOG[id].set === p.set &&
            PERKS_CATALOG[id].tier === "COMMON",
        );
        if (!hasCommonOwned) return false;
      }

      if (p.tier === "EPIC" && setHasRare) {
        const hasRareOwned = ownedPerkIds.some(
          (id) =>
            PERKS_CATALOG[id] &&
            PERKS_CATALOG[id].set === p.set &&
            PERKS_CATALOG[id].tier === "RARE",
        );
        if (!hasRareOwned) return false;
      }
    }

    return true;
  }

  static getSimpleDescription(perk) {
    if (!perk) return "";
    if (perk.simpleDesc) return perk.simpleDesc;

    const name = perk.name || "";
    const desc = perk.desc || "";
    const type = perk.type || "";
    const stat = perk.stat || "";

    if (type === "FLAT_STAT") {
      if (stat === "atk") return "Increases base attack damage.";
      if (stat === "maxHp") return "Increases maximum health pool.";
      if (stat === "spd") return "Accelerates combat action speed.";
      if (stat === "def") return "Strengthens physical damage defense.";
      if (stat === "res") return "Strengthens magical damage resistance.";
      if (stat === "pen") return "Increases defensive penetration.";
    }
    if (type === "FLAT_STAT_DUAL") {
      return "Increases multiple core combat attributes.";
    }
    if (type === "LIFESTEAL" || type === "LIFESTEAL_DUAL") {
      return "Attacks absorb enemy vitality to restore health.";
    }
    if (type === "DOT_PROC") {
      if (desc.includes("Poison"))
        return "Chance to inflict toxic poison damage over time.";
      if (desc.includes("Bleed"))
        return "Chance to inflict physical bleeding damage over time.";
      if (desc.includes("Burn"))
        return "Chance to ignite targets with shield-melting burn.";
      if (desc.includes("Sepsis"))
        return "Chance to inflict necrotic sepsis damage over time.";
    }
    if (desc.includes("Shield") || desc.includes("shield")) {
      return "Generates protective barrier against incoming damage.";
    }
    if (
      desc.includes("Fast Solve") ||
      desc.includes("Fast solve") ||
      desc.includes("Fast Solves")
    ) {
      if (desc.includes("Action") || desc.includes("advance"))
        return "Rapid solves grant instantaneous action advance.";
      if (desc.includes("Critical") || desc.includes("crit"))
        return "Rapid solves unleash amplified critical strikes.";
      return "Grants tactical enhancements upon rapid problem solves.";
    }
    if (desc.includes("dodge") || desc.includes("Dodge")) {
      return "Improves agility to evade enemy strikes.";
    }
    if (desc.includes("Blunder") || desc.includes("blunder")) {
      return "Heightens psychological pressure to induce enemy errors.";
    }
    if (desc.includes("Poison") || desc.includes("poison")) {
      return "Inflicts compounding toxic attrition on strikes.";
    }
    if (desc.includes("Bleed") || desc.includes("bleed")) {
      return "Lacerates targets to inflict ongoing physical damage.";
    }
    if (desc.includes("Burn") || desc.includes("burn")) {
      return "Engulfs enemies in shield-melting thermal fire.";
    }
    if (desc.includes("Sepsis") || desc.includes("sepsis")) {
      return "Corrupts target vitality with necrotic deterioration.";
    }
    if (
      desc.includes("lethal") ||
      desc.includes("fatal") ||
      desc.includes("fainting")
    ) {
      return "Withstands fatal blows to prevent defeat once per battle.";
    }
    if (desc.includes("True Damage") || desc.includes("true damage")) {
      return "Deals pure unmitigated damage piercing all defenses.";
    }
    if (desc.includes("Action Advance") || desc.includes("AV")) {
      return "Hastens turn pacing to seize initiative.";
    }
    if (
      desc.includes("Restore") ||
      desc.includes("restore") ||
      desc.includes("heal") ||
      desc.includes("Heal")
    ) {
      return "Replenishes vitality during combat.";
    }
    if (
      desc.includes("Defense") ||
      desc.includes("defense") ||
      desc.includes("DEF") ||
      desc.includes("RES")
    ) {
      return "Reinforces defensive resilience against enemy blows.";
    }
    if (
      desc.includes("Damage") ||
      desc.includes("damage") ||
      desc.includes("ATK") ||
      desc.includes("Strike")
    ) {
      return "Amplifies combat damage potential.";
    }
    return "Provides specialized academic combat enhancement.";
  }

  static generateDraftPool(
    ownedPerkIds = [],
    roundNumber = 1,
    isBoss = false,
    isEndless = false,
    playerMajor = null,
    draftCount = 3,
  ) {
    const ownedSetCounts = this.getSetCounts(ownedPerkIds);
    let allPerks = Object.values(PERKS_CATALOG).filter((p) =>
      this.isPerkEligibleForDraft(p, ownedPerkIds, roundNumber, ownedSetCounts),
    );

    let commonWeight = 0.55;
    let rareWeight = 0.30;
    let epicWeight = 0.12;
    let legendaryWeight = 0.03;

    if (isBoss) {
      commonWeight = 0.05;
      rareWeight = 0.35;
      epicWeight = 0.4;
      legendaryWeight = 0.2;
    } else if (roundNumber % 5 === 0) {
      commonWeight = 0.25;
      rareWeight = 0.45;
      epicWeight = 0.23;
      legendaryWeight = 0.07;
    }

    function rollTier() {
      const r = PerkDraftingManager.random();
      if (r < legendaryWeight) return "LEGENDARY";
      if (r < legendaryWeight + epicWeight) return "EPIC";
      if (r < legendaryWeight + epicWeight + rareWeight) return "RARE";
      return "COMMON";
    }

    const currentLifesteal = this.calculateTotalLifesteal(ownedPerkIds);
    const hasHypervolemia = ownedPerkIds.includes("epic_hypervolemia");

    const draft = [];
    const chosenIds = new Set();
    const targetCount = draftCount || 3;

    while (draft.length < targetCount && allPerks.length > draft.length) {
      let selected = null;
      if (draft.length === 2 && PerkDraftingManager.random() < 0.75) {
        const incompleteSets = Object.keys(ownedSetCounts).filter((setKey) => {
          const count = ownedSetCounts[setKey] || 0;
          const setDef = PERK_SETS[setKey];
          const setCap =
            (setDef && Array.isArray(setDef.pieces) && setDef.pieces.length) ||
            3;
          return count > 0 && count < setCap;
        });
        const synergyCandidates = allPerks.filter(
          (p) =>
            p.set && incompleteSets.includes(p.set) && !chosenIds.has(p.id),
        );
        if (synergyCandidates.length > 0) {
          selected =
            synergyCandidates[
              Math.floor(PerkDraftingManager.random() * synergyCandidates.length)
            ];
        }
      }

      if (!selected) {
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
        selected = candidates[Math.floor(PerkDraftingManager.random() * candidates.length)];
      }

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
    playerMajor = null,
    roundNumber = 1,
  ) {
    const ownedSetCounts = this.getSetCounts(ownedPerkIds);
    const seenSet = new Set(seenPerkIds || []);
    currentDraft.forEach((p) => {
      if (p && p.id) seenSet.add(p.id);
    });

    const currentLifesteal = this.calculateTotalLifesteal(ownedPerkIds);
    const hasHypervolemia = ownedPerkIds.includes("epic_hypervolemia");

    let pool = Object.values(PERKS_CATALOG).filter((p) =>
      this.isPerkEligibleForDraft(p, ownedPerkIds, roundNumber, ownedSetCounts),
    );

    const newDraft = [];
    const chosenIds = new Set();
    const targetTiers = currentDraft.map((p) => {
      if (!p) return "COMMON";
      if (typeof p === "string") {
        const catalogPerk = (
          typeof PERKS_CATALOG !== "undefined" ? PERKS_CATALOG : {}
        )[p];
        return catalogPerk && catalogPerk.tier ? catalogPerk.tier : "COMMON";
      }
      if (p.tier) return p.tier;
      const catalogPerk = (
        typeof PERKS_CATALOG !== "undefined" ? PERKS_CATALOG : {}
      )[p.id];
      return catalogPerk && catalogPerk.tier ? catalogPerk.tier : "COMMON";
    });

    for (let i = 0; i < targetTiers.length; i++) {
      const targetTier = targetTiers[i];
      const currentCard = currentDraft[i];
      const currentCardId =
        typeof currentCard === "string"
          ? currentCard
          : currentCard && currentCard.id
            ? currentCard.id
            : null;
      let selected = null;

      if (i === 2 && PerkDraftingManager.random() < 0.75) {
        const incompleteSets = Object.keys(ownedSetCounts).filter((setKey) => {
          const count = ownedSetCounts[setKey] || 0;
          const setDef = PERK_SETS[setKey];
          const setCap =
            (setDef && Array.isArray(setDef.pieces) && setDef.pieces.length) ||
            3;
          return count > 0 && count < setCap;
        });
        let synergyCandidates = pool.filter(
          (p) =>
            p.set &&
            incompleteSets.includes(p.set) &&
            !chosenIds.has(p.id) &&
            !seenSet.has(p.id),
        );
        if (synergyCandidates.length === 0) {
          synergyCandidates = pool.filter(
            (p) =>
              p.set && incompleteSets.includes(p.set) && !chosenIds.has(p.id),
          );
        }
        if (synergyCandidates.length > 0) {
          selected =
            synergyCandidates[
              Math.floor(PerkDraftingManager.random() * synergyCandidates.length)
            ];
        }
      }

      if (!selected) {
        let candidates = pool.filter(
          (p) =>
            p.tier === targetTier && !chosenIds.has(p.id) && !seenSet.has(p.id),
        );

        if (candidates.length === 0) {
          let sameTierAll = pool.filter(
            (p) => p.tier === targetTier && !chosenIds.has(p.id),
          );
          if (sameTierAll.length > 1 && currentCardId) {
            const notCurrent = sameTierAll.filter(
              (p) => p.id !== currentCardId,
            );
            if (notCurrent.length > 0) {
              sameTierAll = notCurrent;
            }
          }
          candidates = sameTierAll;
        }

        if (candidates.length === 0) {
          candidates = pool.filter(
            (p) => !chosenIds.has(p.id) && !seenSet.has(p.id),
          );
        }

        if (candidates.length === 0) {
          let anyTierFallback = pool.filter((p) => !chosenIds.has(p.id));
          if (anyTierFallback.length > 1 && currentCardId) {
            const notCurrent = anyTierFallback.filter(
              (p) => p.id !== currentCardId,
            );
            if (notCurrent.length > 0) {
              anyTierFallback = notCurrent;
            }
          }
          candidates = anyTierFallback;
        }

        if (candidates.length === 0) {
          break;
        }

        selected = candidates[Math.floor(PerkDraftingManager.random() * candidates.length)];
      }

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
