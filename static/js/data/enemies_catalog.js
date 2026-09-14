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
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 13,
        "label": "Locker Slam",
        "desc": "Brutal physical charge driving the opponent into the lockers for 13 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 8,
        "label": "Defensive Block",
        "desc": "Gains 8 shield"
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
        "desc": "Delays player action by 16 AV"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 16,
        "label": "All-Nighter Burst",
        "desc": "Heavy burst for 16 damage",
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
        "desc": "Flashes social feed, delaying player by 14 AV"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 10,
        "label": "Extension Plea",
        "desc": "Pleads for deadline extension, gaining 10 shield"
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
        "desc": "Erects proprietary barrier, gaining 14 shield"
      },
      {
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 10,
        "debuff": "SLOW",
        "debuffVal": 10,
        "label": "Depreciation Drain",
        "desc": "Deals 10 damage and saps 10 AV",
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
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 18,
        "label": "Latin Honors Ward",
        "desc": "Grants 18 shield"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 14,
        "label": "Red Pen Slog",
        "desc": "Deals 14 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 11,
        "debuff": "SLOW",
        "debuffVal": 15,
        "label": "Strict Rubric",
        "desc": "Deals 11 damage and delays player by 15 AV",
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
        "desc": "Inflicts 8 Poison per turn for 3 turns"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 24,
        "label": "Auto-Grader Strike",
        "desc": "Deals 24 precision damage",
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
    "hp": 140,
    "atk": 16,
    "spd": 100,
    "assetKey": "boss_pythagoras",
    "intents": [
      {
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 15,
        "debuff": "SLOW",
        "debuffVal": 20,
        "label": "Tetractys Hex",
        "desc": "Invokes the sacred decade 1+2+3+4, dealing 15 damage and delaying player by 20 AV",
        "attackStyle": "RANGED"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 20,
        "label": "Hypotenuse Cleave",
        "desc": "Strikes with a rigid 90-degree right triangle derivation for 20 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 22,
        "label": "Harmonic Monochord",
        "desc": "Harmonizes musical string ratios, granting 22 shield"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 22,
        "label": "Irrational Shock",
        "desc": "Unleashes an irrational square root shockwave dealing 22 damage",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "HYBRID",
    "attackStyle": "HYBRID",
    "composureStacks": 3,
    "academicMoniker": "The Patriarch of Harmonic Ratio",
    "moniker": "The Patriarch of Harmonic Ratio"
  },
  "pop_quiz_terror": {
    "id": "boss_pythagoras",
    "name": "Pythagoras of Samos",
    "realm": "OVERWORLD",
    "tier": "MEDIUM",
    "isMiniBoss": true,
    "hp": 140,
    "atk": 16,
    "spd": 100,
    "assetKey": "boss_pythagoras",
    "intents": [
      {
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 15,
        "debuff": "SLOW",
        "debuffVal": 20,
        "label": "Tetractys Hex",
        "desc": "Invokes the sacred decade 1+2+3+4, dealing 15 damage and delaying player by 20 AV",
        "attackStyle": "RANGED"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 20,
        "label": "Hypotenuse Cleave",
        "desc": "Strikes with a rigid 90-degree right triangle derivation for 20 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 22,
        "label": "Harmonic Monochord",
        "desc": "Harmonizes musical string ratios, granting 22 shield"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 22,
        "label": "Irrational Shock",
        "desc": "Unleashes an irrational square root shockwave dealing 22 damage",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "HYBRID",
    "attackStyle": "HYBRID",
    "composureStacks": 3,
    "academicMoniker": "The Terror of Surprise Evaluations",
    "moniker": "The Terror of Surprise Evaluations"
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
        "type": "ATTACK_POISON",
        "damageType": "PHYSICAL",
        "value": 12,
        "debuffVal": 4,
        "duration": 2,
        "label": "Bleeding Red Ink",
        "desc": "Deals 12 damage and inflicts 4 Poison for 2 turns",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 22,
        "label": "Zero Tolerance Rubric",
        "desc": "Grants 22 shield"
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
        "type": "DEBUFF_WEAK",
        "damageType": "PHYSICAL",
        "value": 0.2,
        "duration": 2,
        "label": "Grade Deflation",
        "desc": "Deflates student morale, inflicting Weak (-20% damage) for 2 turns"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 24,
        "label": "Cutoff Inflation",
        "desc": "Raises exam cutoff score, gaining 24 shield"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 19,
        "label": "Sabotage Tackle",
        "desc": "Charges in a disruptive physical tackle dealing 19 damage",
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
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 15,
        "debuff": "SLOW",
        "debuffVal": 18,
        "label": "Missing Units Strike",
        "desc": "Deals 15 damage and delays player by 18 AV",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 26,
        "label": "Peer Review Fortress",
        "desc": "Grants 26 rigorous shield"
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
    "isMiniBoss": true,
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
        "desc": "Delays player by 40 AV"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 45,
        "label": "Tenure Armor",
        "desc": "Grants 45 shield"
      },
      {
        "type": "ATTACK_POISON",
        "damageType": "PHYSICAL",
        "value": 20,
        "debuffVal": 10,
        "duration": 2,
        "label": "Accreditation Audit",
        "desc": "Deals 20 damage and inflicts 10 Poison",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "HYBRID",
    "attackStyle": "HYBRID",
    "composureStacks": 3,
    "academicMoniker": "The Sovereign of Academic Tenure",
    "moniker": "The Sovereign of Academic Tenure"
  },
  "thesis_panelist": {
    "id": "thesis_panelist",
    "name": "Thesis Defense Panelist",
    "realm": "NETHERCORE",
    "tier": "HARD",
    "isMiniBoss": true,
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
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 24,
        "debuff": "SLOW",
        "debuffVal": 30,
        "label": "Scope Clarification",
        "desc": "Deals 24 damage and delays player by 30 AV",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 50,
        "label": "Statistical Defense",
        "desc": "Grants 50 shield"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 3,
    "academicMoniker": "The Inquisitor of Peer Review",
    "moniker": "The Inquisitor of Peer Review"
  },
  "boss_newton": {
    "id": "boss_newton",
    "name": "Sir Isaac Newton",
    "realm": "OVERWORLD",
    "tier": "HARD",
    "isBoss": true,
    "hp": 260,
    "atk": 24,
    "spd": 105,
    "assetKey": "boss_newton",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 26,
        "label": "Principia Impact",
        "desc": "Charges forward delivering a heavy Principia physical impact for 26 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "DEBUFF_SLOW",
        "damageType": "PHYSICAL",
        "value": 30,
        "label": "Principia Inertia",
        "desc": "Heavy gravitational drag delays player by 30 AV"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 32,
        "label": "Fluxion Derivative",
        "desc": "Massive calculus strike for 32 damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 38,
        "label": "Universal Gravitation",
        "desc": "Grants 38 shield"
      }
    ],
    "combatClass": "HYBRID",
    "attackStyle": "HYBRID",
    "composureStacks": 6,
    "academicMoniker": "The Architect of Universal Gravitation",
    "moniker": "The Architect of Universal Gravitation"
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
        "type": "BUFF_ATK",
        "damageType": "PHYSICAL",
        "value": 0.25,
        "label": "Pop Quiz Warning",
        "desc": "Prepares a devastating pop quiz, boosting next attack power by +25%"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 42,
        "label": "Tenure Immunity",
        "desc": "Grants 42 shield"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 28,
        "label": "Meterstick Strike",
        "desc": "Rushes in with an authoritative wooden meterstick strike for 28 damage",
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
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 24,
        "debuff": "SLOW",
        "debuffVal": 20,
        "label": "Congruent Reflection",
        "desc": "Deals 24 damage and delays player by 20 AV",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 45,
        "label": "Geometric Postulate",
        "desc": "Grants 45 planar shield"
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
        "desc": "Traps player in stochastic states dealing 12 Poison for 3 turns"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 48,
        "label": "Null Hypothesis",
        "desc": "Cancels player advantage, gaining 48 shield"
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
        "desc": "Institutional shock delaying player by 40 AV"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 55,
        "label": "Prestige Barrier",
        "desc": "Gilded institutional armor granting 55 shield"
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
    "hp": 275,
    "atk": 24,
    "spd": 106,
    "assetKey": "boss_tesla",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 26,
        "label": "High Voltage Discharge",
        "desc": "Deals 26 lightning damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 20,
        "debuff": "SLOW",
        "debuffVal": 22,
        "label": "AC Induction Shock",
        "desc": "Deals 20 damage and delays player by 22 AV",
        "attackStyle": "RANGED"
      },
      {
        "type": "DEBUFF_POISON",
        "damageType": "PHYSICAL",
        "value": 8,
        "duration": 3,
        "label": "Ozone Saturation",
        "desc": "Inflicts 8 Poison per turn for 3 turns"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 32,
        "label": "Wardenclyffe Surge",
        "desc": "Terminal burst for 32 damage",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 7,
    "academicMoniker": "The Master of High-Frequency Resonance",
    "moniker": "The Master of High-Frequency Resonance"
  },
  "boss_turing": {
    "id": "boss_turing",
    "name": "Alan Turing",
    "realm": "NETHERCORE",
    "tier": "NIGHTMARE",
    "isBoss": true,
    "hp": 600,
    "atk": 48,
    "spd": 132,
    "assetKey": "boss_turing",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 48,
        "label": "Enigma Code Strike",
        "desc": "Deals 48 encrypted damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 75,
        "label": "Cipher Shield",
        "desc": "Grants 75 cryptographic shield"
      },
      {
        "type": "DEBUFF_SLOW",
        "damageType": "PHYSICAL",
        "value": 45,
        "label": "Halting Problem",
        "desc": "Delays player by 45 AV"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 58,
        "label": "Universal Machine",
        "desc": "Catastrophic computation for 58 damage",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 8,
    "academicMoniker": "The Father of Theoretical Computer Science",
    "moniker": "The Father of Theoretical Computer Science"
  },
  "boss_gauss": {
    "id": "boss_gauss",
    "name": "Carl Friedrich Gauss",
    "realm": "OVERWORLD",
    "tier": "HARD",
    "isMiniBoss": true,
    "hp": 360,
    "atk": 34,
    "spd": 120,
    "assetKey": "boss_gauss",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 36,
        "label": "Modular Congruence",
        "desc": "Deals 36 cyclic mathematical damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 42,
        "debuff": "SLOW",
        "debuffVal": 25,
        "label": "Arithmetic Summation",
        "desc": "Deals 42 damage and delays player by 25 AV",
        "attackStyle": "RANGED"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 46,
        "label": "Normal Distribution",
        "desc": "Gaussian bell curve burst for 46 damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 65,
        "label": "Fundamental Theorem",
        "desc": "Grants 65 algebraic shield"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 3,
    "academicMoniker": "The Prince of Mathematical Deduction",
    "moniker": "The Prince of Mathematical Deduction"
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
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 30,
        "debuff": "SLOW",
        "debuffVal": 35,
        "label": "Logical Contradiction",
        "desc": "Deals 30 damage and delays player by 35 AV",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 58,
        "label": "Tautology Ward",
        "desc": "Circular reasoning barrier granting 58 shield"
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
        "desc": "Distorts player timeline, delaying player by 45 AV"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 65,
        "label": "Non-Orientable Shield",
        "desc": "Bends attack trajectories, granting 65 shield"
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
        "type": "ATTACK_POISON",
        "damageType": "PHYSICAL",
        "value": 28,
        "debuffVal": 14,
        "duration": 2,
        "label": "Sieve of Eratosthenes",
        "desc": "Deals 28 damage and inflicts 14 Poison for 2 turns",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 70,
        "label": "Riemann Barrier",
        "desc": "Harmonic field granting 70 shield"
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
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 34,
        "debuff": "SLOW",
        "debuffVal": 45,
        "label": "Curriculum Purge",
        "desc": "Deals 34 damage and delays player by 45 AV",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 80,
        "label": "Institutional Endowment",
        "desc": "Draws from infinite endowment for 80 shield"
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
    "tier": "NIGHTMARE",
    "isBoss": true,
    "hp": 680,
    "atk": 52,
    "spd": 142,
    "assetKey": "boss_einstein",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 58,
        "label": "Mass-Energy Annihilation",
        "desc": "Deals 58 nuclear conversion damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "DEBUFF_SLOW",
        "damageType": "PHYSICAL",
        "value": 60,
        "label": "Relativistic Dilation",
        "desc": "Warps space-time to delay player by 60 AV"
      },
      {
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 46,
        "debuff": "SLOW",
        "debuffVal": 35,
        "label": "Space-Time Curvature",
        "desc": "Deals 46 damage and delays player by 35 AV",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 95,
        "label": "Cosmological Constant",
        "desc": "Grants 95 curvature shield"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 10,
    "academicMoniker": "The Pioneer of Spacetime Curvature",
    "moniker": "The Pioneer of Spacetime Curvature"
  },
  "boss_lovelace": {
    "id": "boss_lovelace",
    "name": "Countess Ada Lovelace",
    "realm": "NETHERCORE",
    "tier": "HARD",
    "isMiniBoss": true,
    "hp": 490,
    "atk": 38,
    "spd": 125,
    "assetKey": "boss_lovelace",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 38,
        "label": "Bernoulli Sequence",
        "desc": "Deals 38 polynomial calculation damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 34,
        "debuff": "SLOW",
        "debuffVal": 30,
        "label": "Analytical Engine",
        "desc": "Deals 34 damage and delays player by 30 AV",
        "attackStyle": "RANGED"
      },
      {
        "type": "DEBUFF_POISON",
        "damageType": "PHYSICAL",
        "value": 15,
        "duration": 3,
        "label": "Recursive Loop",
        "desc": "Traps player in logic recursion dealing 15 poison for 3 turns"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 48,
        "label": "Subroutine Overwrite",
        "desc": "Executes terminal compilation for 48 damage",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 3,
    "academicMoniker": "The Prophet of Algorithmic Computation",
    "moniker": "The Prophet of Algorithmic Computation"
  },
  "boss_babbage": {
    "id": "boss_babbage",
    "name": "Charles Babbage",
    "realm": "NETHERCORE",
    "tier": "MEDIUM",
    "isMiniBoss": true,
    "hp": 150,
    "atk": 15,
    "spd": 98,
    "assetKey": "boss_babbage",
    "intents": [
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 16,
        "label": "Cogwheel Cleave",
        "desc": "Charges forward swinging heavy mechanical bronze gears for 16 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 24,
        "label": "Steam Governor",
        "desc": "Grants 24 steam pressure barrier"
      },
      {
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 13,
        "debuff": "SLOW",
        "debuffVal": 16,
        "label": "Punchcard Misread",
        "desc": "Deals 13 damage and delays player by 16 AV",
        "attackStyle": "RANGED"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 20,
        "label": "Steampunk Turbine",
        "desc": "Full gear burst for 20 damage",
        "attackStyle": "RANGED"
      }
    ],
    "combatClass": "HYBRID",
    "attackStyle": "HYBRID",
    "composureStacks": 3,
    "academicMoniker": "The Grandmaster of Mechanical Computation",
    "moniker": "The Grandmaster of Mechanical Computation"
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
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 11,
        "label": "Null Pointer Panic",
        "desc": "Deals 11 dereference damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 10,
        "label": "Stack Allocator",
        "desc": "Grants 10 memory buffer"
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
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 9,
        "debuff": "SLOW",
        "debuffVal": 12,
        "label": "Strict Rubric",
        "desc": "Deals 9 damage and delays player by 12 AV",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 14,
        "label": "Copper Heat Sink",
        "desc": "Grants 14 dissipation shield"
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
        "type": "BUFF_ATK",
        "damageType": "PHYSICAL",
        "value": 0.25,
        "label": "Thread Allocation",
        "desc": "Spools background threads, boosting next attack power by +25%"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 10,
        "label": "Downvote Barrage",
        "desc": "Deals 10 critical feedback damage",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 15,
        "label": "Accepted Answer",
        "desc": "Grants 15 green-check reputation shield"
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
        "desc": "Inflicts 6 memory drain per turn for 3 turns"
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 15,
        "label": "Out of Memory Panic",
        "desc": "Sudden memory spike for 15 damage",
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
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 13,
        "debuff": "SLOW",
        "debuffVal": 15,
        "label": "Two's Complement",
        "desc": "Deals 13 damage and delays player by 15 AV",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 20,
        "label": "Bitmask Filter",
        "desc": "Grants 20 parity shield"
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
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 15,
        "label": "Quicksort Partition",
        "desc": "Pivot strike dealing 15 damage",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 24,
        "label": "Greedy Invariant",
        "desc": "Grants 24 optimal substructure shield"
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
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 20,
        "label": "Integrity Flag",
        "desc": "Severe infraction strike for 20 damage",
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
        "desc": "Inflicts 8 stack poison for 3 turns"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 26,
        "label": "Memoization Cache",
        "desc": "Grants 26 cached result shield"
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
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 26,
        "debuff": "SLOW",
        "debuffVal": 25,
        "label": "Quantum Entanglement",
        "desc": "Deals 26 damage and delays player by 25 AV",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 46,
        "label": "Hadamard Gate",
        "desc": "Transforms basis into 46 shield"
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
        "desc": "Inflicts 14 loss function decay for 3 turns"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 50,
        "label": "Admissible Bound",
        "desc": "Grants 50 guaranteed admissible shield"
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
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 28,
        "debuff": "SLOW",
        "debuffVal": 30,
        "label": "Zero-Knowledge Trap",
        "desc": "Deals 28 damage and delays player by 30 AV",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 56,
        "label": "SHA-256 Hash Barrier",
        "desc": "Grants 56 cryptographic integrity shield"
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
        "desc": "Inflicts 15 bias-variance poison for 3 turns"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 62,
        "label": "ReLU Activation",
        "desc": "Grants 62 rectified non-linear shield"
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
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 36,
        "debuff": "SLOW",
        "debuffVal": 35,
        "label": "Factorial Complexity",
        "desc": "Deals 36 damage and delays player by 35 AV",
        "attackStyle": "MELEE"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 66,
        "label": "Tight Upper Bound",
        "desc": "Grants 66 Big-O asymptotic shield"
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
        "desc": "Inflicts 18 100% CPU lock poison for 3 turns"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 70,
        "label": "Uninterruptible Thread",
        "desc": "Grants 70 uninterruptible thread barrier"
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
      },
      {
        "type": "ATTACK",
        "damageType": "PHYSICAL",
        "value": 52,
        "label": "Information Black Hole",
        "desc": "Terminal singularity strike for 52 damage",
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
        "type": "ATTACK_DEBUFF",
        "damageType": "PHYSICAL",
        "value": 42,
        "debuff": "SLOW",
        "debuffVal": 40,
        "label": "Type Invalidation",
        "desc": "Deals 42 damage and delays player by 40 AV",
        "attackStyle": "RANGED"
      },
      {
        "type": "SHIELD",
        "damageType": "PHYSICAL",
        "value": 80,
        "label": "Linker Monolith",
        "desc": "Grants 80 monolithic binary shield"
      }
    ],
    "combatClass": "RANGED",
    "attackStyle": "RANGED",
    "composureStacks": 1,
    "academicMoniker": "",
    "moniker": ""
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { ENEMIES_CATALOG };
}
