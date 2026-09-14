const ENEMIES_CATALOG = {
  slacker_jock: {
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
  stressed_crammer: {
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
  procrastinating_freshman: {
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
  textbook_scalper: {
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
  honor_gatekeeper: {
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
  robot_ta: {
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
  boss_pythagoras: {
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
              "type": "ATTACK_DEBUFF",
              "damageType": "MAGIC",
              "value": 18,
              "debuff": "SLOW",
              "debuffVal": 20,
              "label": "Tetractys Hex",
              "desc": "Invokes the sacred decade 1+2+3+4 dealing 18 magic damage and delaying player by 20 AV",
              "attackStyle": "RANGED"
          },
          {
              "type": "ATTACK",
              "damageType": "PHYSICAL",
              "value": 24,
              "label": "Hypotenuse Cleave",
              "desc": "Strikes with a rigid 90-degree right triangle derivation for 24 damage",
              "attackStyle": "MELEE"
          },
          {
              "type": "SHIELD",
              "damageType": "PHYSICAL",
              "value": 26,
              "label": "Harmonic Monochord",
              "desc": "Harmonizes musical string ratios, granting 26 shield"
          },
          {
              "type": "ATTACK",
              "damageType": "MAGIC",
              "value": 26,
              "label": "Irrational Shock",
              "desc": "Unleashes an irrational square root shockwave dealing 26 magic damage",
              "attackStyle": "RANGED"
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
  pop_quiz_terror: {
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
              "type": "ATTACK",
              "damageType": "PHYSICAL",
              "value": 28,
              "label": "Pass-or-Fail",
              "desc": "Deals 28 lethal damage",
              "attackStyle": "RANGED"
          },
          {
              "type": "SHIELD",
              "damageType": "PHYSICAL",
              "value": 30,
              "label": "Time Pressure",
              "desc": "Grants 30 shield"
          }
      ],
      "combatClass": "RANGED",
      "attackStyle": "RANGED",
      "composureStacks": 1,
      "academicMoniker": "",
      "moniker": ""
  },
  red_pen_perfectionist: {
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
  bell_curve_saboteur: {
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
  lab_report_grader: {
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
  department_chair: {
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
      "combatClass": "RANGED",
      "attackStyle": "RANGED",
      "composureStacks": 1,
      "academicMoniker": "",
      "moniker": ""
  },
  thesis_panelist: {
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
      "composureStacks": 1,
      "academicMoniker": "",
      "moniker": ""
  },
  boss_newton: {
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
              "value": 34,
              "label": "Principia Impact",
              "desc": "Charges forward delivering a heavy Principia physical impact for 34 damage",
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
              "damageType": "MAGIC",
              "value": 40,
              "label": "Fluxion Derivative",
              "desc": "Massive calculus strike for 40 magic damage",
              "attackStyle": "RANGED"
          },
          {
              "type": "ATTACK",
              "damageType": "TRUE",
              "value": 28,
              "label": "Inverse-Square Singularity",
              "desc": "Gravitational singularity collapses spacetime for 28 true damage",
              "attackStyle": "RANGED"
          },
          {
              "type": "SHIELD",
              "damageType": "PHYSICAL",
              "value": 46,
              "label": "Universal Gravitation",
              "desc": "Grants 46 gravitational shield"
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
  tenured_lecturer: {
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
  euclidean_purist: {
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
  probability_manipulator: {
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
  deans_list_enforcer: {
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
  boss_tesla: {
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
              "damageType": "MAGIC",
              "value": 38,
              "label": "High Voltage Discharge",
              "desc": "Deals 38 lightning magic damage",
              "attackStyle": "RANGED"
          },
          {
              "type": "ATTACK_DEBUFF",
              "damageType": "PHYSICAL",
              "value": 30,
              "debuff": "SLOW",
              "debuffVal": 22,
              "label": "AC Induction Shock",
              "desc": "Deals 30 damage and delays player by 22 AV",
              "attackStyle": "MELEE"
          },
          {
              "type": "DEBUFF_POISON",
              "damageType": "MAGIC",
              "value": 12,
              "duration": 3,
              "label": "Ozone Saturation",
              "desc": "Inflicts 12 Poison per turn for 3 turns"
          },
          {
              "type": "ATTACK",
              "damageType": "TRUE",
              "value": 30,
              "label": "Wardenclyffe Surge",
              "desc": "Terminal resonant dielectric surge dealing 30 true damage",
              "attackStyle": "RANGED"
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
  boss_turing: {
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
              "damageType": "MAGIC",
              "value": 82,
              "label": "Enigma Code Strike",
              "desc": "Deals 82 encrypted magic damage",
              "attackStyle": "RANGED"
          },
          {
              "type": "ATTACK",
              "damageType": "PHYSICAL",
              "value": 76,
              "label": "Bombe Rotor Strike",
              "desc": "Electromechanical rotor arms slam for 76 physical damage",
              "attackStyle": "MELEE"
          },
          {
              "type": "SHIELD",
              "damageType": "PHYSICAL",
              "value": 160,
              "label": "Cipher Shield",
              "desc": "Grants 160 cryptographic shield"
          },
          {
              "type": "DEBUFF_SLOW",
              "damageType": "PHYSICAL",
              "value": 50,
              "label": "Halting Problem",
              "desc": "Delays player by 50 AV"
          },
          {
              "type": "ATTACK",
              "damageType": "TRUE",
              "value": 65,
              "label": "Universal Machine",
              "desc": "Catastrophic computation for 65 true damage",
              "attackStyle": "RANGED"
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
  boss_gauss: {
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
              "value": 48,
              "label": "Modular Congruence",
              "desc": "Deals 48 cyclic mathematical magic damage",
              "attackStyle": "RANGED"
          },
          {
              "type": "ATTACK",
              "damageType": "PHYSICAL",
              "value": 50,
              "label": "Compass Heptadecagon",
              "desc": "Constructs a 17-gon geometry strike for 50 physical damage",
              "attackStyle": "MELEE"
          },
          {
              "type": "ATTACK_DEBUFF",
              "damageType": "MAGIC",
              "value": 52,
              "debuff": "SLOW",
              "debuffVal": 25,
              "label": "Arithmetic Summation",
              "desc": "Deals 52 damage and delays player by 25 AV",
              "attackStyle": "RANGED"
          },
          {
              "type": "ATTACK",
              "damageType": "MAGIC",
              "value": 56,
              "label": "Normal Distribution",
              "desc": "Gaussian bell curve burst for 56 magic damage",
              "attackStyle": "RANGED"
          },
          {
              "type": "SHIELD",
              "damageType": "PHYSICAL",
              "value": 75,
              "label": "Fundamental Theorem",
              "desc": "Grants 75 algebraic shield"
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
  axiomatic_inquisitor: {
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
  topology_knot_weaver: {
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
  prime_archon: {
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
  grand_provost_emeritus: {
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
  boss_einstein: {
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
              "damageType": "TRUE",
              "value": 62,
              "label": "Mass-Energy Annihilation",
              "desc": "Deals 62 nuclear conversion true damage",
              "attackStyle": "RANGED"
          },
          {
              "type": "ATTACK",
              "damageType": "PHYSICAL",
              "value": 74,
              "label": "Geodesic Impact",
              "desc": "Curved spacetime geometry slams for 74 physical damage",
              "attackStyle": "MELEE"
          },
          {
              "type": "DEBUFF_SLOW",
              "damageType": "PHYSICAL",
              "value": 60,
              "label": "Relativistic Dilation",
              "desc": "Warps spacetime to delay player by 60 AV"
          },
          {
              "type": "ATTACK_DEBUFF",
              "damageType": "MAGIC",
              "value": 58,
              "debuff": "SLOW",
              "debuffVal": 35,
              "label": "Space-Time Curvature",
              "desc": "Deals 58 magic damage and delays player by 35 AV",
              "attackStyle": "RANGED"
          },
          {
              "type": "SHIELD",
              "damageType": "PHYSICAL",
              "value": 155,
              "label": "Cosmological Constant",
              "desc": "Grants 155 curvature shield"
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
  boss_lovelace: {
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
              "value": 48,
              "label": "Bernoulli Sequence",
              "desc": "Deals 48 polynomial calculation magic damage",
              "attackStyle": "RANGED"
          },
          {
              "type": "ATTACK",
              "damageType": "PHYSICAL",
              "value": 50,
              "label": "Jacquard Loom Strike",
              "desc": "Woven punched-card mechanism strikes for 50 physical damage",
              "attackStyle": "MELEE"
          },
          {
              "type": "ATTACK_DEBUFF",
              "damageType": "MAGIC",
              "value": 44,
              "debuff": "SLOW",
              "debuffVal": 30,
              "label": "Analytical Engine",
              "desc": "Deals 44 damage and delays player by 30 AV",
              "attackStyle": "RANGED"
          },
          {
              "type": "DEBUFF_POISON",
              "damageType": "MAGIC",
              "value": 16,
              "duration": 3,
              "label": "Recursive Loop",
              "desc": "Traps player in logic recursion dealing 16 poison for 3 turns"
          },
          {
              "type": "ATTACK",
              "damageType": "MAGIC",
              "value": 54,
              "label": "Subroutine Overwrite",
              "desc": "Executes terminal compilation for 54 magic damage",
              "attackStyle": "RANGED"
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
  boss_babbage: {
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
              "value": 24,
              "label": "Cogwheel Cleave",
              "desc": "Charges forward swinging heavy bronze gears for 24 physical damage",
              "attackStyle": "MELEE"
          },
          {
              "type": "SHIELD",
              "damageType": "PHYSICAL",
              "value": 28,
              "label": "Steam Governor",
              "desc": "Grants 28 steam pressure barrier"
          },
          {
              "type": "ATTACK_DEBUFF",
              "damageType": "MAGIC",
              "value": 18,
              "debuff": "SLOW",
              "debuffVal": 16,
              "label": "Punchcard Misread",
              "desc": "Deals 18 damage and delays player by 16 AV",
              "attackStyle": "RANGED"
          },
          {
              "type": "ATTACK",
              "damageType": "MAGIC",
              "value": 26,
              "label": "Difference Tabulation",
              "desc": "Clockwork calculation burst for 26 magic damage",
              "attackStyle": "RANGED"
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
  silicon_freshman: {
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
  overclocked_ta: {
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
  stack_overflow_lurker: {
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
  memory_leak_spectre: {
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
  bitwise_zealot: {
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
  algorithmic_arbitrator: {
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
  cybernetic_proctor: {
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
  recursive_daemon: {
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
  quantum_logic_warden: {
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
  heuristic_inquisitor: {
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
  cipherkeeper: {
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
  neural_net_overseer: {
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
  asymptotic_executioner: {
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
  infinite_loop_harbinger: {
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
  entropy_devourer: {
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
  grand_compiler_archon: {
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
  },
  boss_euler: {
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
              "value": 56,
              "label": "Polyhedral Strike",
              "desc": "Strikes with the planar geometry of V - E + F = 2 for 56 damage",
              "attackStyle": "MELEE"
          },
          {
              "type": "ATTACK",
              "damageType": "MAGIC",
              "value": 60,
              "label": "Euler Identity Burst",
              "desc": "Invokes e^(iπ) + 1 = 0 dealing 60 transcendent magic damage",
              "attackStyle": "RANGED"
          },
          {
              "type": "ATTACK",
              "damageType": "TRUE",
              "value": 45,
              "label": "Basel Singularity",
              "desc": "Collapses infinite series sum 1/n^2 = π^2/6 for 45 true damage",
              "attackStyle": "RANGED"
          },
          {
              "type": "SHIELD",
              "damageType": "PHYSICAL",
              "value": 85,
              "label": "Totient Ward",
              "desc": "Harmonizes coprime integers, generating 85 shield"
          }
      ],
      "combatClass": "HYBRID",
      "attackStyle": "HYBRID",
      "composureStacks": 8,
      "academicMoniker": "The Master of Mathematical Analysis",
      "moniker": "The Master of Mathematical Analysis"
  },
  boss_descartes: {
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
              "value": 62,
              "label": "Cartesian Slash",
              "desc": "Slices along orthogonal axes for 62 physical damage",
              "attackStyle": "MELEE"
          },
          {
              "type": "ATTACK",
              "damageType": "MAGIC",
              "value": 65,
              "label": "Cogito Projection",
              "desc": "Projects foundational certainty for 65 magic damage",
              "attackStyle": "RANGED"
          },
          {
              "type": "ATTACK_DEBUFF",
              "damageType": "MAGIC",
              "value": 52,
              "debuff": "SLOW",
              "debuffVal": 28,
              "label": "Methodical Doubt",
              "desc": "Sows philosophical doubt dealing 52 damage and delaying player 28 AV",
              "attackStyle": "RANGED"
          },
          {
              "type": "SHIELD",
              "damageType": "PHYSICAL",
              "value": 75,
              "label": "Coordinate Barrier",
              "desc": "Erects an orthogonal coordinate grid granting 75 shield"
          }
      ],
      "combatClass": "HYBRID",
      "attackStyle": "HYBRID",
      "composureStacks": 4,
      "academicMoniker": "The Architect of Analytical Geometry",
      "moniker": "The Architect of Analytical Geometry"
  },
  boss_neumann: {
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
              "damageType": "MAGIC",
              "value": 62,
              "label": "Stored Architecture",
              "desc": "Executes instructions directly from stored memory for 62 magic damage",
              "attackStyle": "RANGED"
          },
          {
              "type": "ATTACK",
              "damageType": "PHYSICAL",
              "value": 58,
              "label": "Minimax Equilibrium",
              "desc": "Calculates zero-sum game victory for 58 physical damage",
              "attackStyle": "MELEE"
          },
          {
              "type": "ATTACK",
              "damageType": "TRUE",
              "value": 48,
              "label": "Cellular Automaton Blast",
              "desc": "Self-replicating grid detonates dealing 48 true damage",
              "attackStyle": "RANGED"
          },
          {
              "type": "SHIELD",
              "damageType": "PHYSICAL",
              "value": 90,
              "label": "Quantum Logic Shield",
              "desc": "Synthesizes mathematical operator lattice granting 90 shield"
          }
      ],
      "combatClass": "HYBRID",
      "attackStyle": "HYBRID",
      "composureStacks": 8,
      "academicMoniker": "The Polymath of Stored Computation",
      "moniker": "The Polymath of Stored Computation"
  },
  boss_shannon: {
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
              "damageType": "PHYSICAL",
              "value": 64,
              "label": "Relay Circuit Impact",
              "desc": "Slams electromechanical relay switches for 64 physical damage",
              "attackStyle": "MELEE"
          },
          {
              "type": "ATTACK",
              "damageType": "MAGIC",
              "value": 66,
              "label": "Entropy Dissipation",
              "desc": "Disperses high-entropy noise bursts for 66 magic damage",
              "attackStyle": "RANGED"
          },
          {
              "type": "ATTACK_DEBUFF",
              "damageType": "MAGIC",
              "value": 54,
              "debuff": "SLOW",
              "debuffVal": 30,
              "label": "Channel Capacity Choke",
              "desc": "Limits bandwidth dealing 54 damage and delaying player 30 AV",
              "attackStyle": "RANGED"
          },
          {
              "type": "SHIELD",
              "damageType": "PHYSICAL",
              "value": 80,
              "label": "Noiseless Coding Barrier",
              "desc": "Encodes optimal compression barrier granting 80 shield"
          }
      ],
      "combatClass": "HYBRID",
      "attackStyle": "HYBRID",
      "composureStacks": 4,
      "academicMoniker": "The Father of Information Theory",
      "moniker": "The Father of Information Theory"
  },
  stochastic_analyst: {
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
              "type": "ATTACK_DEBUFF",
              "damageType": "MAGIC",
              "value": 36,
              "debuff": "SLOW",
              "debuffVal": 18,
              "label": "Markov Drift",
              "desc": "Transitions state dealing 36 damage and delaying player 18 AV",
              "attackStyle": "RANGED"
          },
          {
              "type": "SHIELD",
              "damageType": "MAGIC",
              "value": 40,
              "label": "Variance Shield",
              "desc": "Absorbs fluctuations granting 40 shield"
          }
      ],
      "combatClass": "RANGED",
      "attackStyle": "RANGED",
      "composureStacks": 1,
      "academicMoniker": "",
      "moniker": ""
  },
  differential_manifold: {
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
              "type": "ATTACK",
              "damageType": "PHYSICAL",
              "value": 44,
              "label": "Curvature Crush",
              "desc": "Compresses Riemannian tensor for 44 physical damage",
              "attackStyle": "MELEE"
          },
          {
              "type": "SHIELD",
              "damageType": "PHYSICAL",
              "value": 42,
              "label": "Metric Barrier",
              "desc": "Reinforces topological metric granting 42 shield"
          }
      ],
      "combatClass": "MELEE",
      "attackStyle": "MELEE",
      "composureStacks": 1,
      "academicMoniker": "",
      "moniker": ""
  },
  abstract_algebraist: {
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
              "type": "ATTACK_DEBUFF",
              "damageType": "MAGIC",
              "value": 40,
              "debuff": "SLOW",
              "debuffVal": 20,
              "label": "Kernel Nullifier",
              "desc": "Maps elements to identity, dealing 40 damage and delaying 20 AV",
              "attackStyle": "RANGED"
          },
          {
              "type": "SHIELD",
              "damageType": "MAGIC",
              "value": 45,
              "label": "Ideal Envelope",
              "desc": "Constructs ring ideal granting 45 shield"
          }
      ],
      "combatClass": "RANGED",
      "attackStyle": "RANGED",
      "composureStacks": 1,
      "academicMoniker": "",
      "moniker": ""
  },
  spectral_theorist: {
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
              "type": "ATTACK",
              "damageType": "PHYSICAL",
              "value": 48,
              "label": "Spectral Cleave",
              "desc": "Decomposes operator matrix for 48 physical damage",
              "attackStyle": "MELEE"
          },
          {
              "type": "SHIELD",
              "damageType": "PHYSICAL",
              "value": 48,
              "label": "Self-Adjoint Ward",
              "desc": "Hermitian symmetry yields 48 shield"
          }
      ],
      "combatClass": "MELEE",
      "attackStyle": "MELEE",
      "composureStacks": 1,
      "academicMoniker": "",
      "moniker": ""
  },
  fourier_transformer: {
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
              "type": "ATTACK_DEBUFF",
              "damageType": "MAGIC",
              "value": 44,
              "debuff": "SLOW",
              "debuffVal": 22,
              "label": "Phase Shift",
              "desc": "Rotates complex spectrum dealing 44 damage and delaying 22 AV",
              "attackStyle": "RANGED"
          },
          {
              "type": "SHIELD",
              "damageType": "MAGIC",
              "value": 50,
              "label": "Continuous Spectrum",
              "desc": "Convolutes signal wave into 50 shield"
          }
      ],
      "combatClass": "RANGED",
      "attackStyle": "RANGED",
      "composureStacks": 1,
      "academicMoniker": "",
      "moniker": ""
  },
  complex_analyst: {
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
              "type": "ATTACK",
              "damageType": "PHYSICAL",
              "value": 54,
              "label": "Residue Puncture",
              "desc": "Integrates closed contour singularity for 54 physical damage",
              "attackStyle": "MELEE"
          },
          {
              "type": "SHIELD",
              "damageType": "PHYSICAL",
              "value": 55,
              "label": "Conformal Armor",
              "desc": "Preserves angles into 55 durable shield"
          }
      ],
      "combatClass": "MELEE",
      "attackStyle": "MELEE",
      "composureStacks": 1,
      "academicMoniker": "",
      "moniker": ""
  },
  hyperbolic_geometer: {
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
              "type": "ATTACK_DEBUFF",
              "damageType": "MAGIC",
              "value": 48,
              "debuff": "SLOW",
              "debuffVal": 25,
              "label": "Asymptotic Arc",
              "desc": "Parallel lines diverge dealing 48 damage and delaying 25 AV",
              "attackStyle": "RANGED"
          },
          {
              "type": "SHIELD",
              "damageType": "MAGIC",
              "value": 60,
              "label": "Pseudosphere Ward",
              "desc": "Constant negative curvature generates 60 shield"
          }
      ],
      "combatClass": "RANGED",
      "attackStyle": "RANGED",
      "composureStacks": 1,
      "academicMoniker": "",
      "moniker": ""
  },
  provost_chancellor: {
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
              "type": "ATTACK",
              "damageType": "PHYSICAL",
              "value": 62,
              "label": "Tenure Revocation",
              "desc": "Strikes with harsh administrative sanction for 62 physical damage",
              "attackStyle": "MELEE"
          },
          {
              "type": "SHIELD",
              "damageType": "PHYSICAL",
              "value": 65,
              "label": "Administrative Veto",
              "desc": "Bureaucratic veto fortifies 65 shield"
          }
      ],
      "combatClass": "MELEE",
      "attackStyle": "MELEE",
      "composureStacks": 1,
      "academicMoniker": "",
      "moniker": ""
  },
  distributed_consensus_node: {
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
              "type": "ATTACK",
              "damageType": "PHYSICAL",
              "value": 42,
              "label": "Raft Replicate",
              "desc": "Replicates log entry for 42 physical damage",
              "attackStyle": "MELEE"
          },
          {
              "type": "SHIELD",
              "damageType": "PHYSICAL",
              "value": 42,
              "label": "Gossip Shield",
              "desc": "Peer gossiping generates 42 shield"
          }
      ],
      "combatClass": "MELEE",
      "attackStyle": "MELEE",
      "composureStacks": 1,
      "academicMoniker": "",
      "moniker": ""
  },
  crypto_hash_miner: {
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
              "type": "ATTACK_DEBUFF",
              "damageType": "MAGIC",
              "value": 38,
              "debuff": "SLOW",
              "debuffVal": 18,
              "label": "Proof-of-Work Stall",
              "desc": "Exerts mining difficulty dealing 38 damage and delaying 18 AV",
              "attackStyle": "RANGED"
          },
          {
              "type": "SHIELD",
              "damageType": "MAGIC",
              "value": 44,
              "label": "Block Header Shield",
              "desc": "Mined block header forges 44 shield"
          }
      ],
      "combatClass": "RANGED",
      "attackStyle": "RANGED",
      "composureStacks": 1,
      "academicMoniker": "",
      "moniker": ""
  },
  kernel_panic_warden: {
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
              "type": "ATTACK",
              "damageType": "PHYSICAL",
              "value": 46,
              "label": "Null Pointer Fault",
              "desc": "Dereferences invalid memory for 46 physical damage",
              "attackStyle": "MELEE"
          },
          {
              "type": "SHIELD",
              "damageType": "PHYSICAL",
              "value": 46,
              "label": "Core Dump Barrier",
              "desc": "Flushes crash memory into 46 shield"
          }
      ],
      "combatClass": "MELEE",
      "attackStyle": "MELEE",
      "composureStacks": 1,
      "academicMoniker": "",
      "moniker": ""
  },
  pipeline_hazard_spectre: {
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
              "type": "ATTACK_DEBUFF",
              "damageType": "MAGIC",
              "value": 42,
              "debuff": "SLOW",
              "debuffVal": 20,
              "label": "Pipeline Stall",
              "desc": "Data hazard bubble deals 42 damage and delays 20 AV",
              "attackStyle": "RANGED"
          },
          {
              "type": "SHIELD",
              "damageType": "MAGIC",
              "value": 48,
              "label": "Instruction Flush",
              "desc": "Clears execution pipeline into 48 shield"
          }
      ],
      "combatClass": "RANGED",
      "attackStyle": "RANGED",
      "composureStacks": 1,
      "academicMoniker": "",
      "moniker": ""
  },
  quantum_entangler: {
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
              "type": "ATTACK_DEBUFF",
              "damageType": "MAGIC",
              "value": 44,
              "debuff": "SLOW",
              "debuffVal": 22,
              "label": "Bell State Decoherence",
              "desc": "Spooky action at a distance deals 44 damage and delays 22 AV",
              "attackStyle": "RANGED"
          },
          {
              "type": "SHIELD",
              "damageType": "MAGIC",
              "value": 52,
              "label": "Superposition Matrix",
              "desc": "Coherent qubit phase generates 52 shield"
          }
      ],
      "combatClass": "RANGED",
      "attackStyle": "RANGED",
      "composureStacks": 1,
      "academicMoniker": "",
      "moniker": ""
  },
  garbage_collector_daemon: {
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
              "type": "ATTACK",
              "damageType": "PHYSICAL",
              "value": 54,
              "label": "Stop-the-World Hammer",
              "desc": "Freezes runtime threads striking for 54 physical damage",
              "attackStyle": "MELEE"
          },
          {
              "type": "SHIELD",
              "damageType": "PHYSICAL",
              "value": 56,
              "label": "Heap Compaction",
              "desc": "Compacts allocated pages into 56 shield"
          }
      ],
      "combatClass": "MELEE",
      "attackStyle": "MELEE",
      "composureStacks": 1,
      "academicMoniker": "",
      "moniker": ""
  },
  zero_day_infiltrator: {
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
              "type": "ATTACK_DEBUFF",
              "damageType": "MAGIC",
              "value": 50,
              "debuff": "SLOW",
              "debuffVal": 25,
              "label": "Shellcode Injection",
              "desc": "Executes shellcode dealing 50 damage and delaying 25 AV",
              "attackStyle": "RANGED"
          },
          {
              "type": "SHIELD",
              "damageType": "MAGIC",
              "value": 58,
              "label": "ROP Chain Barrier",
              "desc": "Chains return gadgets into 58 defensive shield"
          }
      ],
      "combatClass": "RANGED",
      "attackStyle": "RANGED",
      "composureStacks": 1,
      "academicMoniker": "",
      "moniker": ""
  },
  monolithic_kernel_titan: {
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
              "type": "ATTACK",
              "damageType": "PHYSICAL",
              "value": 62,
              "label": "Syscall Trampoline",
              "desc": "High-overhead context switch delivers 62 physical damage",
              "attackStyle": "MELEE"
          },
          {
              "type": "SHIELD",
              "damageType": "PHYSICAL",
              "value": 65,
              "label": "Hardware Abstraction Vault",
              "desc": "Fortifies kernel memory space into 65 shield"
          }
      ],
      "combatClass": "MELEE",
      "attackStyle": "MELEE",
      "composureStacks": 1,
      "academicMoniker": "",
      "moniker": ""
  },
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = ENEMIES_CATALOG;
  Object.defineProperty(module.exports, "ENEMIES_CATALOG", {
    value: ENEMIES_CATALOG,
    enumerable: false,
    configurable: true,
  });
} else if (typeof window !== "undefined") {
  window.ENEMIES_CATALOG = ENEMIES_CATALOG;
}
