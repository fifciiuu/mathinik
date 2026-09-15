const ENEMIES_CATALOG = {
  "slacker_jock": {
    "id": "slacker_jock",
    "name": "Slacker Jock",
    "realm": "OVERWORLD",
    "tier": "EASY",
    "hp": 70,
    "atk": 10,
    "spd": 75,
    "assetKey": "slacker_jock",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 10,
        "label": "Varsity Tackle",
        "desc": "Charges forward in an aggressive physical tackle for 10 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 8,
        "label": "Defensive Block",
        "desc": "Gains 8 shield",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "stressed_crammer": {
    "id": "stressed_crammer",
    "name": "Stressed Crammer",
    "realm": "OVERWORLD",
    "tier": "EASY",
    "hp": 55,
    "atk": 12,
    "spd": 110,
    "assetKey": "stressed_crammer",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 12,
        "label": "Caffeine Rush",
        "desc": "Rapid strike for 12 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "DEBUFF_SLOW",
        "damageType": "PHYSICAL",
        "value": 16,
        "label": "Panic Spread",
        "desc": "Delays player action by 16 AV",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "procrastinating_freshman": {
    "id": "procrastinating_freshman",
    "name": "Procrastinating Freshman",
    "realm": "OVERWORLD",
    "tier": "EASY",
    "hp": 72,
    "atk": 11,
    "spd": 88,
    "assetKey": "procrastinating_freshman",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 11,
        "label": "Panic Slam",
        "desc": "Rushes forward in a blind panic slam dealing 11 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "DEBUFF_SLOW",
        "damageType": "PHYSICAL",
        "value": 14,
        "label": "Doomscroll Distraction",
        "desc": "Flashes social feed, delaying player by 14 AV",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "textbook_scalper": {
    "id": "textbook_scalper",
    "name": "Textbook Scalper",
    "realm": "OVERWORLD",
    "tier": "EASY",
    "hp": 85,
    "atk": 12,
    "spd": 84,
    "assetKey": "textbook_scalper",
    "intents": [
      {
        "type": "SIPHON_HP",
        "damageType": "PHYSICAL",
        "value": 12,
        "label": "Tuition Price Gouge",
        "desc": "Siphons student savings, dealing 12 damage and recovering 6 health",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 14,
        "label": "Access Code Paywall",
        "desc": "Erects proprietary barrier, gaining 14 shield",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "honor_gatekeeper": {
    "id": "honor_gatekeeper",
    "name": "Honor Roll Gatekeeper",
    "realm": "OVERWORLD",
    "tier": "MEDIUM",
    "hp": 105,
    "atk": 13,
    "spd": 88,
    "assetKey": "honor_gatekeeper",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 14,
        "label": "Red Pen Slog",
        "desc": "Deals 14 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 18,
        "label": "Latin Honors Ward",
        "desc": "Grants 18 shield",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "robot_ta": {
    "id": "robot_ta",
    "name": "Automated TA",
    "realm": "NETHERCORE",
    "tier": "MEDIUM",
    "hp": 135,
    "atk": 20,
    "spd": 105,
    "assetKey": "robot_ta",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 20,
        "label": "Syntax Checker",
        "desc": "Deals 20 damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "DEBUFF_POISON",
        "damageType": "PHYSICAL",
        "value": 8,
        "duration": 3,
        "label": "Memory Leak",
        "desc": "Inflicts 8 Poison per turn for 3 turns",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "boss_pythagoras": {
    "id": "boss_pythagoras",
    "name": "Pythagoras of Samos",
    "realm": "OVERWORLD",
    "tier": "MEDIUM",
    "isMiniBoss": true,
    "hp": 280,
    "atk": 18,
    "spd": 110,
    "assetKey": "boss_pythagoras",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "attackStyle": "MELEE",
        "value": 18,
        "label": "Hypotenuse Strike",
        "desc": "Direct diagonal strike for 18 physical damage"
      },
      {
        "type": "ATTACK_DEBUFF",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 16,
        "debuff": "SLOW",
        "debuffVal": 20,
        "label": "Tetractys Geometric Beam",
        "desc": "Deals 16 magic damage and delays player action by 20 AV"
      },
      {
        "type": "SHIELD",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 25,
        "label": "Harmonic Monochord Barrier",
        "desc": "Generates 25 harmonic shield"
      }
    ],
    "combatClass": "HYBRID",
    "attackStyle": "HYBRID",
    "composureStacks": 3,
    "academicMoniker": "The Patriarch of Harmonic Ratio",
    "moniker": "The Patriarch of Harmonic Ratio",
    "def": 5,
    "res": 5
  },
  "pop_quiz_terror": {
    "id": "pop_quiz_terror",
    "name": "Pop-Quiz Terror",
    "realm": "OVERWORLD",
    "tier": "MEDIUM",
    "hp": 170,
    "atk": 22,
    "spd": 130,
    "assetKey": "pop_quiz_terror",
    "intents": [
      {
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 20,
        "debuff": "SLOW",
        "debuffVal": 35,
        "label": "Unannounced Exam",
        "desc": "Deals 20 damage and delays player by 35 AV",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 30,
        "label": "Time Pressure",
        "desc": "Grants 30 shield",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "red_pen_perfectionist": {
    "id": "red_pen_perfectionist",
    "name": "Red-Pen Perfectionist",
    "realm": "OVERWORLD",
    "tier": "MEDIUM",
    "hp": 120,
    "atk": 15,
    "spd": 95,
    "assetKey": "red_pen_perfectionist",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 16,
        "label": "Deduction Slash",
        "desc": "Slashes working steps dealing 16 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 22,
        "label": "Zero Tolerance Rubric",
        "desc": "Grants 22 shield",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "bell_curve_saboteur": {
    "id": "bell_curve_saboteur",
    "name": "Bell-Curve Saboteur",
    "realm": "OVERWORLD",
    "tier": "MEDIUM",
    "hp": 135,
    "atk": 16,
    "spd": 94,
    "assetKey": "bell_curve_saboteur",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 19,
        "label": "Sabotage Tackle",
        "desc": "Charges in a disruptive physical tackle dealing 19 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "DEBUFF_WEAK",
        "damageType": "PHYSICAL",
        "value": 0.2,
        "duration": 2,
        "label": "Grade Deflation",
        "desc": "Deflates student morale, inflicting Weak (-20% damage) for 2 turns",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "lab_report_grader": {
    "id": "lab_report_grader",
    "name": "Lab Report Grader",
    "realm": "OVERWORLD",
    "tier": "MEDIUM",
    "hp": 150,
    "atk": 17,
    "spd": 98,
    "assetKey": "lab_report_grader",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 19,
        "label": "Significant Figures Error",
        "desc": "Penalizes rounding precision for 19 damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 26,
        "label": "Peer Review Fortress",
        "desc": "Grants 26 rigorous shield",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "department_chair": {
    "id": "department_chair",
    "name": "Department Chair",
    "realm": "NETHERCORE",
    "tier": "HARD",
    "hp": 240,
    "atk": 26,
    "spd": 95,
    "assetKey": "department_chair",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 28,
        "label": "Curriculum Revocation",
        "desc": "Deals 28 damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "DEBUFF_SLOW",
        "damageType": "PHYSICAL",
        "value": 40,
        "label": "Bureaucratic Hold",
        "desc": "Delays player by 40 AV",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "thesis_panelist": {
    "id": "thesis_panelist",
    "name": "Thesis Defense Panelist",
    "realm": "NETHERCORE",
    "tier": "HARD",
    "hp": 280,
    "atk": 30,
    "spd": 110,
    "assetKey": "thesis_panelist",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 32,
        "label": "Rebuttal Interrogation",
        "desc": "Deals 32 heavy damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 50,
        "label": "Statistical Defense",
        "desc": "Grants 50 shield",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "boss_newton": {
    "id": "boss_newton",
    "name": "Sir Isaac Newton",
    "realm": "OVERWORLD",
    "tier": "HARD",
    "isBoss": true,
    "hp": 560,
    "atk": 32,
    "spd": 118,
    "assetKey": "boss_newton",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "attackStyle": "MELEE",
        "value": 36,
        "label": "Universal Gravitation Slam",
        "desc": "Downward gravitational slam dealing 36 physical damage"
      },
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 38,
        "label": "Principia Graviton Surge",
        "desc": "Gravitational wave surge dealing 38 magic damage"
      },
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 20,
        "shield": 60,
        "isBuff": true,
        "label": "Fluxion Equilibrium",
        "desc": "Harmonizes fluxions: deals 20 magic damage and gains 60 shield"
      },
      {
        "type": "ATTACK",
        "damageType": "TRUE",
        "attackStyle": "RANGED",
        "value": 62,
        "isUltimate": true,
        "undodgeable": true,
        "label": "Absolute Inverse Square",
        "desc": "🚨 Inescapable gravitational collapse! Dealt 62 True Damage. Undodgeable!"
      }
    ],
    "combatClass": "HYBRID",
    "attackStyle": "HYBRID",
    "composureStacks": 6,
    "academicMoniker": "The Architect of Universal Gravitation",
    "moniker": "The Architect of Universal Gravitation",
    "def": 12,
    "res": 10
  },
  "tenured_lecturer": {
    "id": "tenured_lecturer",
    "name": "Tenured Lecturer",
    "realm": "OVERWORLD",
    "tier": "HARD",
    "hp": 195,
    "atk": 25,
    "spd": 88,
    "assetKey": "tenured_lecturer",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 28,
        "label": "Meterstick Strike",
        "desc": "Rushes in with an authoritative wooden meterstick strike for 28 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "BUFF_ATK",
        "damageType": "PHYSICAL",
        "value": 0.25,
        "label": "Pop Quiz Warning",
        "desc": "Prepares a devastating pop quiz, boosting next attack power by +25%",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "euclidean_purist": {
    "id": "euclidean_purist",
    "name": "Euclidean Purist",
    "realm": "OVERWORLD",
    "tier": "HARD",
    "hp": 210,
    "atk": 27,
    "spd": 108,
    "assetKey": "euclidean_purist",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 30,
        "label": "Parallel Line Sever",
        "desc": "Planar razor beam for 30 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 45,
        "label": "Geometric Postulate",
        "desc": "Grants 45 planar shield",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "probability_manipulator": {
    "id": "probability_manipulator",
    "name": "Probability Manipulator",
    "realm": "OVERWORLD",
    "tier": "HARD",
    "hp": 225,
    "atk": 28,
    "spd": 114,
    "assetKey": "probability_manipulator",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 32,
        "label": "Gambler's Fallacy",
        "desc": "Stochastic strike dealing 32 damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "DEBUFF_POISON",
        "damageType": "PHYSICAL",
        "value": 12,
        "duration": 3,
        "label": "Markov Chain",
        "desc": "Traps player in stochastic states dealing 12 Poison for 3 turns",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "deans_list_enforcer": {
    "id": "deans_list_enforcer",
    "name": "Dean's List Enforcer",
    "realm": "OVERWORLD",
    "tier": "HARD",
    "hp": 245,
    "atk": 30,
    "spd": 110,
    "assetKey": "deans_list_enforcer",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 34,
        "label": "Probation Sanction",
        "desc": "Heavy disciplinary hammer dealing 34 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "DEBUFF_SLOW",
        "damageType": "PHYSICAL",
        "value": 40,
        "label": "GPA Disqualification",
        "desc": "Institutional shock delaying player by 40 AV",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "boss_tesla": {
    "id": "boss_tesla",
    "name": "Nikola Tesla",
    "realm": "NETHERCORE",
    "tier": "MEDIUM",
    "isBoss": true,
    "hp": 580,
    "atk": 34,
    "spd": 122,
    "assetKey": "boss_tesla",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "attackStyle": "MELEE",
        "value": 36,
        "label": "Wardenclyffe Arc Strike",
        "desc": "High-voltage electric discharge dealing 36 physical damage"
      },
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 38,
        "hits": 2,
        "damageDistribution": [
          0.5,
          0.5
        ],
        "hitIntervalMs": 120,
        "label": "High-Frequency Alternator",
        "desc": "Twin alternating electrical shocks for 38 total magic damage"
      },
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 20,
        "shield": 60,
        "isBuff": true,
        "label": "Resonant Induction Coil",
        "desc": "Energizes coil capacitors: deals 20 magic damage and gains 60 shield"
      },
      {
        "type": "ATTACK",
        "damageType": "TRUE",
        "attackStyle": "RANGED",
        "value": 64,
        "isUltimate": true,
        "undodgeable": true,
        "label": "Death Ray Discharge",
        "desc": "🚨 High-potential death ray unleashes 64 True Damage. Undodgeable!"
      }
    ],
    "combatClass": "HYBRID",
    "attackStyle": "HYBRID",
    "composureStacks": 7,
    "academicMoniker": "The Master of High-Frequency Resonance",
    "moniker": "The Master of High-Frequency Resonance",
    "def": 10,
    "res": 12
  },
  "boss_turing": {
    "id": "boss_turing",
    "name": "Alan Turing",
    "realm": "NETHERCORE",
    "tier": "PINNACLE",
    "isBoss": true,
    "hp": 2500,
    "atk": 78,
    "spd": 148,
    "assetKey": "boss_turing",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "attackStyle": "MELEE",
        "value": 72,
        "label": "Turing Machine State Cleave",
        "desc": "Mechanical tape head cleave dealing 72 physical damage"
      },
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 70,
        "hits": 3,
        "damageDistribution": [
          0.3,
          0.3,
          0.4
        ],
        "hitIntervalMs": 120,
        "finisherDelayMs": 240,
        "label": "Universal Enigma Barrage",
        "desc": "Cryptographic permutation stream dealing 70 magic damage across 3 hits"
      },
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 32,
        "shield": 130,
        "isBuff": true,
        "label": "Morphogenetic Synthesis",
        "desc": "Biological reaction-diffusion pattern: deals 32 magic damage and gains 130 shield"
      },
      {
        "type": "ATTACK",
        "damageType": "TRUE",
        "attackStyle": "RANGED",
        "value": 98,
        "isUltimate": true,
        "undodgeable": true,
        "label": "Halting Problem Non-Termination",
        "desc": "🚨 Infinite non-halting recursion! Dealt 98 True Damage. Undodgeable, must be Stagger-broken!"
      }
    ],
    "combatClass": "HYBRID",
    "attackStyle": "HYBRID",
    "composureStacks": 10,
    "academicMoniker": "The Father of Theoretical Computer Science",
    "moniker": "The Father of Theoretical Computer Science",
    "def": 26,
    "res": 26
  },
  "boss_gauss": {
    "id": "boss_gauss",
    "name": "Carl Friedrich Gauss",
    "realm": "OVERWORLD",
    "tier": "HARD",
    "isMiniBoss": true,
    "hp": 780,
    "atk": 45,
    "spd": 125,
    "assetKey": "boss_gauss",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 36,
        "label": "Normal Distribution Surge",
        "desc": "Bell curve energy wave dealing 36 magic damage"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "attackStyle": "MELEE",
        "value": 40,
        "label": "Modular Arithmetic Cleave",
        "desc": "Direct modulo impact dealing 40 physical damage"
      },
      {
        "type": "SHIELD",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 45,
        "label": "Magnetic Flux Barrier",
        "desc": "Erects 45 magnetic flux shield"
      }
    ],
    "combatClass": "HYBRID",
    "attackStyle": "HYBRID",
    "composureStacks": 3,
    "academicMoniker": "The Prince of Mathematical Deduction",
    "moniker": "The Prince of Mathematical Deduction",
    "def": 14,
    "res": 14
  },
  "axiomatic_inquisitor": {
    "id": "axiomatic_inquisitor",
    "name": "Axiomatic Inquisitor",
    "realm": "OVERWORLD",
    "tier": "NIGHTMARE",
    "hp": 270,
    "atk": 35,
    "spd": 118,
    "assetKey": "axiomatic_inquisitor",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 38,
        "label": "Incompleteness Proof",
        "desc": "Shatters logical certainty for 38 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 58,
        "label": "Tautology Ward",
        "desc": "Circular reasoning barrier granting 58 shield",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "topology_knot_weaver": {
    "id": "topology_knot_weaver",
    "name": "Topology Knot-Weaver",
    "realm": "OVERWORLD",
    "tier": "NIGHTMARE",
    "hp": 290,
    "atk": 37,
    "spd": 124,
    "assetKey": "topology_knot_weaver",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 40,
        "label": "Mobius Inversion",
        "desc": "Inverts coordinate geometry for 40 damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "DEBUFF_SLOW",
        "damageType": "PHYSICAL",
        "value": 45,
        "label": "Homeomorphic Distortion",
        "desc": "Distorts player timeline, delaying player by 45 AV",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "prime_archon": {
    "id": "prime_archon",
    "name": "Prime Number Archon",
    "realm": "OVERWORLD",
    "tier": "NIGHTMARE",
    "hp": 315,
    "atk": 39,
    "spd": 126,
    "assetKey": "prime_archon",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 44,
        "label": "Indivisible Strike",
        "desc": "Pure indivisible arithmetic beam for 44 damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 70,
        "label": "Riemann Barrier",
        "desc": "Harmonic field granting 70 shield",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "grand_provost_emeritus": {
    "id": "grand_provost_emeritus",
    "name": "Grand Provost Emeritus",
    "realm": "OVERWORLD",
    "tier": "NIGHTMARE",
    "hp": 350,
    "atk": 42,
    "spd": 120,
    "assetKey": "grand_provost_emeritus",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 48,
        "label": "Expulsion Edict",
        "desc": "Absolute authority strike for 48 damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 80,
        "label": "Institutional Endowment",
        "desc": "Draws from infinite endowment for 80 shield",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "boss_einstein": {
    "id": "boss_einstein",
    "name": "Albert Einstein",
    "realm": "OVERWORLD",
    "tier": "PINNACLE",
    "isBoss": true,
    "hp": 2400,
    "atk": 75,
    "spd": 145,
    "assetKey": "boss_einstein",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "attackStyle": "MELEE",
        "value": 70,
        "hits": 3,
        "hitPattern": "LIGHT-LIGHT-HEAVY",
        "damageDistribution": [
          0.25,
          0.25,
          0.5
        ],
        "hitIntervalMs": 120,
        "finisherDelayMs": 240,
        "label": "Relativistic Flurry",
        "desc": "High-velocity relativistic strikes chip through defenses for 70 physical damage across 3 hits"
      },
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 65,
        "label": "Geodesic Spacetime Cleave",
        "desc": "Curved spacetime geometry cleaves through defenses for 65 magic damage"
      },
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 30,
        "shield": 120,
        "isBuff": true,
        "label": "Mass-Energy Concentration",
        "desc": "E=mc² active mass conversion: deals 30 magic damage and gains 120 curvature shield"
      },
      {
        "type": "ATTACK",
        "damageType": "TRUE",
        "attackStyle": "RANGED",
        "value": 95,
        "isUltimate": true,
        "undodgeable": true,
        "label": "Singularity Collapse",
        "desc": "🚨 Spacetime collapses into an inescapable gravitational singularity! Dealt 95 True Damage. Undodgeable, must be Stagger-broken!"
      }
    ],
    "combatClass": "HYBRID",
    "attackStyle": "HYBRID",
    "composureStacks": 10,
    "academicMoniker": "The Pioneer of Spacetime Curvature",
    "moniker": "The Pioneer of Spacetime Curvature",
    "def": 25,
    "res": 25
  },
  "boss_lovelace": {
    "id": "boss_lovelace",
    "name": "Countess Ada Lovelace",
    "realm": "NETHERCORE",
    "tier": "HARD",
    "isMiniBoss": true,
    "hp": 820,
    "atk": 46,
    "spd": 124,
    "assetKey": "boss_lovelace",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 38,
        "label": "Bernoulli Sequence Weave",
        "desc": "Algorithmic thread burst dealing 38 magic damage"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "attackStyle": "MELEE",
        "value": 36,
        "label": "Jacquard Loom Strike",
        "desc": "Perforated card strike dealing 36 physical damage"
      },
      {
        "type": "SHIELD",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 45,
        "label": "Algorithmic Optimization Matrix",
        "desc": "Generates 45 defensive buffer shield"
      }
    ],
    "combatClass": "HYBRID",
    "attackStyle": "HYBRID",
    "composureStacks": 3,
    "academicMoniker": "The Prophet of Algorithmic Computation",
    "moniker": "The Prophet of Algorithmic Computation",
    "def": 16,
    "res": 15
  },
  "boss_babbage": {
    "id": "boss_babbage",
    "name": "Charles Babbage",
    "realm": "NETHERCORE",
    "tier": "MEDIUM",
    "isMiniBoss": true,
    "hp": 300,
    "atk": 19,
    "spd": 108,
    "assetKey": "boss_babbage",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "attackStyle": "MELEE",
        "value": 18,
        "label": "Difference Engine Cleave",
        "desc": "Heavy mechanical gear strike for 18 physical damage"
      },
      {
        "type": "ATTACK_DEBUFF",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 16,
        "debuff": "SLOW",
        "debuffVal": 20,
        "label": "Analytical Steam Vent",
        "desc": "Deals 16 magic damage and delays player action by 20 AV"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "attackStyle": "MELEE",
        "value": 24,
        "label": "Brass Cog Barrier",
        "desc": "Generates 24 mechanical shield"
      }
    ],
    "combatClass": "HYBRID",
    "attackStyle": "HYBRID",
    "composureStacks": 3,
    "academicMoniker": "The Grandmaster of Mechanical Computation",
    "moniker": "The Grandmaster of Mechanical Computation",
    "def": 8,
    "res": 4
  },
  "silicon_freshman": {
    "id": "silicon_freshman",
    "name": "Silicon Freshman",
    "realm": "NETHERCORE",
    "tier": "EASY",
    "hp": 68,
    "atk": 10,
    "spd": 90,
    "assetKey": "silicon_freshman",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 9,
        "label": "Silicon Bodycheck",
        "desc": "Charges with a physical silicon bodycheck for 9 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 10,
        "label": "Stack Allocator",
        "desc": "Grants 10 memory buffer",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "overclocked_ta": {
    "id": "overclocked_ta",
    "name": "Overclocked TA",
    "realm": "NETHERCORE",
    "tier": "EASY",
    "hp": 80,
    "atk": 11,
    "spd": 96,
    "assetKey": "overclocked_ta",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 11,
        "label": "Thermal Throttling",
        "desc": "Deals 11 scorching clock damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 14,
        "label": "Copper Heat Sink",
        "desc": "Grants 14 dissipation shield",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "stack_overflow_lurker": {
    "id": "stack_overflow_lurker",
    "name": "Stack Overflow Lurker",
    "realm": "NETHERCORE",
    "tier": "EASY",
    "hp": 95,
    "atk": 12,
    "spd": 92,
    "assetKey": "stack_overflow_lurker",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 10,
        "label": "Downvote Barrage",
        "desc": "Deals 10 critical feedback damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "BUFF_ATK",
        "damageType": "PHYSICAL",
        "value": 0.25,
        "label": "Thread Allocation",
        "desc": "Spools background threads, boosting next attack power by +25%",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "memory_leak_spectre": {
    "id": "memory_leak_spectre",
    "name": "Memory Leak Spectre",
    "realm": "NETHERCORE",
    "tier": "EASY",
    "hp": 105,
    "atk": 13,
    "spd": 95,
    "assetKey": "memory_leak_spectre",
    "intents": [
      {
        "type": "SIPHON_HP",
        "damageType": "PHYSICAL",
        "value": 12,
        "label": "RAM Leak Drain",
        "desc": "Consumes player memory, dealing 12 damage and recovering 6 health",
        "attackStyle": "RANGED"
      },
      {
        "type": "DEBUFF_POISON",
        "damageType": "PHYSICAL",
        "value": 6,
        "duration": 3,
        "label": "Heap Bloat",
        "desc": "Inflicts 6 memory drain per turn for 3 turns",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "bitwise_zealot": {
    "id": "bitwise_zealot",
    "name": "Bitwise Zealot",
    "realm": "NETHERCORE",
    "tier": "MEDIUM",
    "hp": 125,
    "atk": 15,
    "spd": 96,
    "assetKey": "bitwise_zealot",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 16,
        "label": "Bitwise Cleave",
        "desc": "Charges with a sharp logic blade cleave for 16 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 20,
        "label": "Bitmask Filter",
        "desc": "Grants 20 parity shield",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "algorithmic_arbitrator": {
    "id": "algorithmic_arbitrator",
    "name": "Algorithmic Arbitrator",
    "realm": "NETHERCORE",
    "tier": "MEDIUM",
    "hp": 140,
    "atk": 16,
    "spd": 100,
    "assetKey": "algorithmic_arbitrator",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 17,
        "label": "Binary Search Split",
        "desc": "Halves search interval dealing 17 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 24,
        "label": "Greedy Invariant",
        "desc": "Grants 24 optimal substructure shield",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "cybernetic_proctor": {
    "id": "cybernetic_proctor",
    "name": "Cybernetic Proctor",
    "realm": "NETHERCORE",
    "tier": "MEDIUM",
    "hp": 155,
    "atk": 17,
    "spd": 102,
    "assetKey": "cybernetic_proctor",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 19,
        "label": "Webcam Eye-Tracker",
        "desc": "Deals 19 biometric surveillance damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 15,
        "debuff": "SLOW",
        "debuffVal": 16,
        "label": "Keystroke Logger",
        "desc": "Deals 15 damage and delays player by 16 AV",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "recursive_daemon": {
    "id": "recursive_daemon",
    "name": "Recursive Daemon",
    "realm": "NETHERCORE",
    "tier": "MEDIUM",
    "hp": 170,
    "atk": 19,
    "spd": 104,
    "assetKey": "recursive_daemon",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 20,
        "label": "Base Case Omission",
        "desc": "Deals 20 infinite branch damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "DEBUFF_POISON",
        "damageType": "PHYSICAL",
        "value": 8,
        "duration": 3,
        "label": "Call Stack Overflow",
        "desc": "Inflicts 8 stack poison for 3 turns",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "quantum_logic_warden": {
    "id": "quantum_logic_warden",
    "name": "Quantum Logic Warden",
    "realm": "NETHERCORE",
    "tier": "HARD",
    "hp": 310,
    "atk": 30,
    "spd": 116,
    "assetKey": "quantum_logic_warden",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 32,
        "label": "Qubit Superposition",
        "desc": "Deals 32 probabilistic wave damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 46,
        "label": "Hadamard Gate",
        "desc": "Transforms basis into 46 shield",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "heuristic_inquisitor": {
    "id": "heuristic_inquisitor",
    "name": "Heuristic Inquisitor",
    "realm": "NETHERCORE",
    "tier": "HARD",
    "hp": 335,
    "atk": 32,
    "spd": 119,
    "assetKey": "heuristic_inquisitor",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 34,
        "label": "A* Shortest Path",
        "desc": "Direct optimal path strike for 34 damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "DEBUFF_POISON",
        "damageType": "PHYSICAL",
        "value": 14,
        "duration": 3,
        "label": "Gradient Descent",
        "desc": "Inflicts 14 loss function decay for 3 turns",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "cipherkeeper": {
    "id": "cipherkeeper",
    "name": "Cryptographic Cipherkeeper",
    "realm": "NETHERCORE",
    "tier": "HARD",
    "hp": 360,
    "atk": 34,
    "spd": 121,
    "assetKey": "cipherkeeper",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 36,
        "label": "RSA Factorization",
        "desc": "Prime factorization beam for 36 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 56,
        "label": "SHA-256 Hash Barrier",
        "desc": "Grants 56 cryptographic integrity shield",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "neural_net_overseer": {
    "id": "neural_net_overseer",
    "name": "Neural Net Overseer",
    "realm": "NETHERCORE",
    "tier": "HARD",
    "hp": 390,
    "atk": 36,
    "spd": 123,
    "assetKey": "neural_net_overseer",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 38,
        "label": "Backpropagation",
        "desc": "Calculates error gradients dealing 38 damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "DEBUFF_POISON",
        "damageType": "PHYSICAL",
        "value": 15,
        "duration": 3,
        "label": "Overfitting Decay",
        "desc": "Inflicts 15 bias-variance poison for 3 turns",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "asymptotic_executioner": {
    "id": "asymptotic_executioner",
    "name": "Asymptotic Executioner",
    "realm": "NETHERCORE",
    "tier": "NIGHTMARE",
    "hp": 430,
    "atk": 40,
    "spd": 126,
    "assetKey": "asymptotic_executioner",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 42,
        "label": "Exponential Growth",
        "desc": "Deals 42 O(2^N) exponential blast damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 66,
        "label": "Tight Upper Bound",
        "desc": "Grants 66 Big-O asymptotic shield",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "infinite_loop_harbinger": {
    "id": "infinite_loop_harbinger",
    "name": "Infinite Loop Harbinger",
    "realm": "NETHERCORE",
    "tier": "NIGHTMARE",
    "hp": 460,
    "atk": 42,
    "spd": 128,
    "assetKey": "infinite_loop_harbinger",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 44,
        "label": "While-True Paradox",
        "desc": "Deals 44 non-terminating loop damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "DEBUFF_POISON",
        "damageType": "PHYSICAL",
        "value": 18,
        "duration": 3,
        "label": "CPU Core Saturation",
        "desc": "Inflicts 18 100% CPU lock poison for 3 turns",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "entropy_devourer": {
    "id": "entropy_devourer",
    "name": "Entropy Devourer",
    "realm": "NETHERCORE",
    "tier": "NIGHTMARE",
    "hp": 380,
    "atk": 36,
    "spd": 125,
    "assetKey": "entropy_devourer",
    "intents": [
      {
        "type": "SIPHON_HP",
        "damageType": "PHYSICAL",
        "value": 28,
        "label": "Thermal Energy Siphon",
        "desc": "Absorbs ambient student energy, dealing 28 damage and recovering 14 health",
        "attackStyle": "MELEE"
      },
      {
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 38,
        "debuff": "SLOW",
        "debuffVal": 35,
        "label": "Bit Rot Decay",
        "desc": "Deals 38 damage and delays player by 35 AV",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "grand_compiler_archon": {
    "id": "grand_compiler_archon",
    "name": "Grand Compiler Archon",
    "realm": "NETHERCORE",
    "tier": "NIGHTMARE",
    "hp": 520,
    "atk": 46,
    "spd": 130,
    "assetKey": "grand_compiler_archon",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 48,
        "label": "Bytecode Optimization",
        "desc": "Deals 48 optimized machine code damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 80,
        "label": "Linker Monolith",
        "desc": "Grants 80 monolithic binary shield",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "boss_euler": {
    "id": "boss_euler",
    "name": "Leonhard Euler",
    "realm": "OVERWORLD",
    "tier": "NIGHTMARE",
    "isBoss": true,
    "hp": 1450,
    "atk": 55,
    "spd": 130,
    "def": 18,
    "res": 18,
    "assetKey": "boss_euler",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "attackStyle": "MELEE",
        "value": 48,
        "label": "Polyhedral Vertex Rupture",
        "desc": "Euler characteristic force strike dealing 48 physical damage"
      },
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 50,
        "label": "Complex Exponential Wave",
        "desc": "Sinusoidal Euler wave dealing 50 magic damage"
      },
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 25,
        "shield": 90,
        "isBuff": true,
        "label": "Totient Harmonic Matrix",
        "desc": "Eulerian path resonance: deals 25 magic damage and gains 90 shield"
      },
      {
        "type": "ATTACK",
        "damageType": "TRUE",
        "attackStyle": "RANGED",
        "value": 78,
        "isUltimate": true,
        "undodgeable": true,
        "label": "Identity Transcendence",
        "desc": "🚨 Fundamental constants converge (e^(i*pi) + 1 = 0) dealing 78 True Damage. Undodgeable!"
      }
    ],
    "combatClass": "HYBRID",
    "attackStyle": "HYBRID",
    "composureStacks": 8,
    "academicMoniker": "The Master of Mathematical Analysis",
    "moniker": "The Master of Mathematical Analysis"
  },
  "boss_descartes": {
    "id": "boss_descartes",
    "name": "René Descartes",
    "realm": "OVERWORLD",
    "tier": "HARD",
    "isMiniBoss": true,
    "hp": 1050,
    "atk": 60,
    "spd": 135,
    "def": 20,
    "res": 20,
    "assetKey": "boss_descartes",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "attackStyle": "MELEE",
        "value": 48,
        "label": "Cartesian Axis Thrust",
        "desc": "Precision coordinate lunge dealing 48 physical damage"
      },
      {
        "type": "ATTACK_DEBUFF",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 46,
        "debuff": "SLOW",
        "debuffVal": 25,
        "label": "Cogito Radical Doubt",
        "desc": "Deals 46 magic damage and delays player by 25 AV"
      },
      {
        "type": "SHIELD",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 60,
        "label": "Dualistic Mind-Body Ward",
        "desc": "Manifests 60 philosophical barrier shield"
      }
    ],
    "combatClass": "HYBRID",
    "attackStyle": "HYBRID",
    "composureStacks": 4,
    "academicMoniker": "The Architect of Analytical Geometry",
    "moniker": "The Architect of Analytical Geometry"
  },
  "boss_neumann": {
    "id": "boss_neumann",
    "name": "John von Neumann",
    "realm": "NETHERCORE",
    "tier": "NIGHTMARE",
    "isBoss": true,
    "hp": 1500,
    "atk": 58,
    "spd": 132,
    "def": 20,
    "res": 20,
    "assetKey": "boss_neumann",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "attackStyle": "MELEE",
        "value": 50,
        "label": "Minimax Matrix Stomp",
        "desc": "Game-theoretic optimal strike dealing 50 physical damage"
      },
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 52,
        "label": "Von Neumann Architecture Blast",
        "desc": "Stored-program architecture blast dealing 52 magic damage"
      },
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 25,
        "shield": 95,
        "isBuff": true,
        "label": "Self-Replicating Automaton",
        "desc": "Cellular automaton replication: deals 25 magic damage and gains 95 shield"
      },
      {
        "type": "ATTACK",
        "damageType": "TRUE",
        "attackStyle": "RANGED",
        "value": 80,
        "isUltimate": true,
        "undodgeable": true,
        "label": "Game Theory Zero-Sum",
        "desc": "🚨 Zero-sum equilibrium consumes all player resources! Dealt 80 True Damage. Undodgeable!"
      }
    ],
    "combatClass": "HYBRID",
    "attackStyle": "HYBRID",
    "composureStacks": 8,
    "academicMoniker": "The Polymath of Stored Computation",
    "moniker": "The Polymath of Stored Computation"
  },
  "boss_shannon": {
    "id": "boss_shannon",
    "name": "Claude Shannon",
    "realm": "NETHERCORE",
    "tier": "HARD",
    "isMiniBoss": true,
    "hp": 1100,
    "atk": 62,
    "spd": 136,
    "def": 22,
    "res": 22,
    "assetKey": "boss_shannon",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 50,
        "label": "Bitstream Laser Pulse",
        "desc": "High-entropy bitstream dealing 50 magic damage"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "attackStyle": "MELEE",
        "value": 52,
        "label": "Sampling Rate Cleave",
        "desc": "Nyquist frequency strike dealing 52 physical damage"
      },
      {
        "type": "SHIELD",
        "damageType": "MAGIC",
        "attackStyle": "RANGED",
        "value": 65,
        "label": "Channel Capacity Ward",
        "desc": "Buffers 65 noiseless channel shield"
      }
    ],
    "combatClass": "HYBRID",
    "attackStyle": "HYBRID",
    "composureStacks": 4,
    "academicMoniker": "The Father of Information Theory",
    "moniker": "The Father of Information Theory"
  },
  "stochastic_analyst": {
    "id": "stochastic_analyst",
    "name": "Stochastic Analyst",
    "realm": "OVERWORLD",
    "tier": "HARD",
    "hp": 380,
    "atk": 44,
    "spd": 124,
    "def": 12,
    "res": 14,
    "assetKey": "stochastic_analyst",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "value": 44,
        "label": "Monte Carlo Burst",
        "desc": "Simulates random paths dealing 44 magic damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "MAGIC",
        "value": 40,
        "label": "Variance Shield",
        "desc": "Absorbs fluctuations granting 40 shield",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "differential_manifold": {
    "id": "differential_manifold",
    "name": "Differential Manifold",
    "realm": "OVERWORLD",
    "tier": "HARD",
    "hp": 420,
    "atk": 46,
    "spd": 120,
    "def": 16,
    "res": 10,
    "assetKey": "differential_manifold",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 48,
        "label": "Tangent Space Smash",
        "desc": "Slams curvature plane for 48 physical damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 42,
        "label": "Metric Barrier",
        "desc": "Reinforces topological metric granting 42 shield",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "abstract_algebraist": {
    "id": "abstract_algebraist",
    "name": "Abstract Algebraist",
    "realm": "OVERWORLD",
    "tier": "HARD",
    "hp": 450,
    "atk": 48,
    "spd": 126,
    "def": 14,
    "res": 16,
    "assetKey": "abstract_algebraist",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "value": 50,
        "label": "Group Homomorphism",
        "desc": "Preserves algebraic operation for 50 magic damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "MAGIC",
        "value": 45,
        "label": "Ideal Envelope",
        "desc": "Constructs ring ideal granting 45 shield",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "spectral_theorist": {
    "id": "spectral_theorist",
    "name": "Spectral Theorist",
    "realm": "OVERWORLD",
    "tier": "HARD",
    "hp": 490,
    "atk": 50,
    "spd": 122,
    "def": 18,
    "res": 12,
    "assetKey": "spectral_theorist",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 52,
        "label": "Eigenvalue Strike",
        "desc": "Direct diagonal blow dealing 52 physical damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 48,
        "label": "Self-Adjoint Ward",
        "desc": "Hermitian symmetry yields 48 shield",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "fourier_transformer": {
    "id": "fourier_transformer",
    "name": "Fourier Transformer",
    "realm": "OVERWORLD",
    "tier": "NIGHTMARE",
    "hp": 540,
    "atk": 54,
    "spd": 128,
    "def": 16,
    "res": 18,
    "assetKey": "fourier_transformer",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "value": 56,
        "label": "Frequency Harmonic",
        "desc": "Projects sinusoidal harmonics for 56 magic damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "MAGIC",
        "value": 50,
        "label": "Continuous Spectrum",
        "desc": "Convolutes signal wave into 50 shield",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "complex_analyst": {
    "id": "complex_analyst",
    "name": "Complex Analyst",
    "realm": "OVERWORLD",
    "tier": "NIGHTMARE",
    "hp": 580,
    "atk": 56,
    "spd": 125,
    "def": 20,
    "res": 15,
    "assetKey": "complex_analyst",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 58,
        "label": "Cauchy-Riemann Slam",
        "desc": "Orthogonal derivative impact for 58 physical damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 55,
        "label": "Conformal Armor",
        "desc": "Preserves angles into 55 durable shield",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "hyperbolic_geometer": {
    "id": "hyperbolic_geometer",
    "name": "Hyperbolic Geometer",
    "realm": "OVERWORLD",
    "tier": "NIGHTMARE",
    "hp": 630,
    "atk": 60,
    "spd": 130,
    "def": 18,
    "res": 22,
    "assetKey": "hyperbolic_geometer",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "value": 62,
        "label": "Poincaré Disk Blast",
        "desc": "Fires expanding negative curvature wave for 62 magic damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "MAGIC",
        "value": 60,
        "label": "Pseudosphere Ward",
        "desc": "Constant negative curvature generates 60 shield",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "provost_chancellor": {
    "id": "provost_chancellor",
    "name": "Provost Chancellor",
    "realm": "OVERWORLD",
    "tier": "NIGHTMARE",
    "hp": 680,
    "atk": 64,
    "spd": 122,
    "def": 24,
    "res": 18,
    "assetKey": "provost_chancellor",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 66,
        "label": "Executive Decree",
        "desc": "Slams institutional gavel for 66 physical damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 65,
        "label": "Administrative Veto",
        "desc": "Bureaucratic veto fortifies 65 shield",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "distributed_consensus_node": {
    "id": "distributed_consensus_node",
    "name": "Distributed Consensus Node",
    "realm": "NETHERCORE",
    "tier": "HARD",
    "hp": 400,
    "atk": 44,
    "spd": 125,
    "def": 16,
    "res": 12,
    "assetKey": "distributed_consensus_node",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 46,
        "label": "Byzantine Slam",
        "desc": "Quorum agreement deals 46 physical damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 42,
        "label": "Gossip Shield",
        "desc": "Peer gossiping generates 42 shield",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "crypto_hash_miner": {
    "id": "crypto_hash_miner",
    "name": "Crypto Hash Miner",
    "realm": "NETHERCORE",
    "tier": "HARD",
    "hp": 430,
    "atk": 46,
    "spd": 122,
    "def": 14,
    "res": 16,
    "assetKey": "crypto_hash_miner",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "value": 48,
        "label": "SHA-256 Beam",
        "desc": "Discharges hash cryptographic beam for 48 magic damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "MAGIC",
        "value": 44,
        "label": "Block Header Shield",
        "desc": "Mined block header forges 44 shield",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "kernel_panic_warden": {
    "id": "kernel_panic_warden",
    "name": "Kernel Panic Warden",
    "realm": "NETHERCORE",
    "tier": "HARD",
    "hp": 470,
    "atk": 48,
    "spd": 126,
    "def": 18,
    "res": 14,
    "assetKey": "kernel_panic_warden",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 50,
        "label": "Kernel OOPS Impact",
        "desc": "Fatal driver failure strikes for 50 physical damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 46,
        "label": "Core Dump Barrier",
        "desc": "Flushes crash memory into 46 shield",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "pipeline_hazard_spectre": {
    "id": "pipeline_hazard_spectre",
    "name": "Pipeline Hazard Spectre",
    "realm": "NETHERCORE",
    "tier": "HARD",
    "hp": 510,
    "atk": 50,
    "spd": 128,
    "def": 15,
    "res": 18,
    "assetKey": "pipeline_hazard_spectre",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "value": 52,
        "label": "Branch Mispredict",
        "desc": "Flushes speculative execution dealing 52 magic damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "MAGIC",
        "value": 48,
        "label": "Instruction Flush",
        "desc": "Clears execution pipeline into 48 shield",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "quantum_entangler": {
    "id": "quantum_entangler",
    "name": "Quantum Entangler",
    "realm": "NETHERCORE",
    "tier": "NIGHTMARE",
    "hp": 560,
    "atk": 54,
    "spd": 130,
    "def": 16,
    "res": 20,
    "assetKey": "quantum_entangler",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "value": 56,
        "label": "EPR Singlet Discharge",
        "desc": "Entangled state collapses dealing 56 magic damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "MAGIC",
        "value": 52,
        "label": "Superposition Matrix",
        "desc": "Coherent qubit phase generates 52 shield",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "garbage_collector_daemon": {
    "id": "garbage_collector_daemon",
    "name": "Garbage Collector Daemon",
    "realm": "NETHERCORE",
    "tier": "NIGHTMARE",
    "hp": 600,
    "atk": 56,
    "spd": 126,
    "def": 22,
    "res": 16,
    "assetKey": "garbage_collector_daemon",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 58,
        "label": "Mark-and-Sweep Cleave",
        "desc": "Sweeps unreachable heap memory for 58 physical damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 56,
        "label": "Heap Compaction",
        "desc": "Compacts allocated pages into 56 shield",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "zero_day_infiltrator": {
    "id": "zero_day_infiltrator",
    "name": "Zero-Day Infiltrator",
    "realm": "NETHERCORE",
    "tier": "NIGHTMARE",
    "hp": 650,
    "atk": 60,
    "spd": 132,
    "def": 18,
    "res": 22,
    "assetKey": "zero_day_infiltrator",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "MAGIC",
        "value": 62,
        "label": "Buffer Overflow Payload",
        "desc": "Smothers stack frame with 62 magic payload damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "MAGIC",
        "value": 58,
        "label": "ROP Chain Barrier",
        "desc": "Chains return gadgets into 58 defensive shield",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  },
  "monolithic_kernel_titan": {
    "id": "monolithic_kernel_titan",
    "name": "Monolithic Kernel Titan",
    "realm": "NETHERCORE",
    "tier": "NIGHTMARE",
    "hp": 700,
    "atk": 64,
    "spd": 124,
    "def": 26,
    "res": 18,
    "assetKey": "monolithic_kernel_titan",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 68,
        "label": "Ring 0 Execution",
        "desc": "Kernel-level privilege crush dealing 68 physical damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 65,
        "label": "Hardware Abstraction Vault",
        "desc": "Fortifies kernel memory space into 65 shield",
        "attackStyle": "MELEE"
      }
    ],
    "combatClass": "MELEE",
    "attackStyle": "MELEE",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  }
};

if (typeof module !== "undefined") {
  module.exports = ENEMIES_CATALOG;
}
