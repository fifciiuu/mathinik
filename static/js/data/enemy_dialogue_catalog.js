const ENEMY_DIALOGUE_CATALOG = {
  generic: {
    solve: [
      "Calculated to perfection!",
      "The math checks out!",
      "Step-by-step proof complete!",
      "Q.E.D.!",
      "Your turn to struggle with the homework!",
      "According to the syllabus, you lose!",
      "Boxed final answer, full points!",
      "Easy arithmetic for an easy target!",
      "Formula derived and delivered!",
      "Solved with time to spare!",
    ],
    crit: [
      "CRITICAL CALCULATION! MAXIMUM IMPACT!",
      "EXTRA CREDIT COMBO! DEVASTATING DERIVATION!",
      "SUMMA CUM LAUDE SMASH!",
      "100% ACCURACY! FLAWLESS FORMULA!",
      "PERFECT SCORE SURGE!",
      "EXPONENTIAL SPIKE! TOTAL ANNIHILATION!",
      "UNSTOPPABLE THEOREM CRUSH!",
      "HIGH HONORS OVERKILL!",
      "THE PROCTOR HAS BLESSED THIS CRIT!",
      "MAXIMUM DAMAGE! OFF THE BELL CURVE!",
    ],
    dud: [
      "Forgot to carry the one... *cough*",
      "Arithmetic error?! My calculator betrayed me!",
      "Wait, was that a minus sign or a speck of dust?!",
      "Weak spell... divided by the wrong denominator.",
      "Oof, order of operations slipped my mind!",
      "Ugh, my brain is fried from all-nighters...",
      "Premature submission! It barely fizzled!",
      "I misread question 3... embarrassing.",
      "Dud! The answer key lied to me!",
      "That was just a scratch calculation, don't look!",
    ],
    self_damage: [
      "OUCH! Divided by zero and the universe slapped back!",
      "BOOM! The whiteboard marker exploded in my hand!",
      "Gah! Sign error blew up in my face!",
      "Ow ow ow! My wand sparked backwards!",
      "Singularity backlash! I blinded myself!",
      "Curse you, PEMDAS! It ricocheted!",
      "Chalk snap into the eye! Self-inflicted academic trauma!",
      "I plugged the negative into the wrong variable! *smoke*",
      "Critical miscalculation! The wand backfired!",
      "My scratchpad literally caught on fire!",
    ],
  },
  bosses: {
    pop_quiz_terror: {
      solve: [
        "Pencils down! Time's up!",
        "No partial credit!",
        "Did you show your work?!",
      ],
      crit: [
        "POP QUIZ SURPRISE! 100% WEIGHTED EXAM!",
        "AUTOMATIC ZERO ON YOUR REPORT CARD!",
      ],
      dud: [
        "Hmph... a clerical grading typo. Minuscule penalty applied.",
        "Curve adjusted... barely chipped you.",
      ],
      self_damage: [
        "ACK! Spilled red ink all over my answer key!",
        "Choked on chalk dust! Class dismissed!",
      ],
    },
    boss_newton: {
      solve: [
        "Hypotheses non fingo. Universal gravitation holds.",
        "Every action has an equal and opposite reaction.",
        "Fluxions never lie.",
      ],
      crit: [
        "PRINCIPIA MATHEMATICA CRUSH! THE APPLE STRIKES!",
        "GRAVITATIONAL COLLAPSE! UNSTOPPABLE INERTIA!",
      ],
      dud: [
        "Confound it... air resistance was non-negligible.",
        "A slight friction dampening. The fluxion faltered.",
      ],
      self_damage: [
        "Ouch! The apple plummeted directly onto my head!",
        "Leibniz must have sabotaged my manuscript!",
      ],
    },
    boss_gauss: {
      solve: [
        "Pauca sed matura. Few, but ripe.",
        "Calculated in my head before you even picked up a pencil.",
        "The bell curve claims its toll.",
      ],
      crit: [
        "PRINCE OF MATHEMATICS! 100 TERMS SUMMED IN 5 SECONDS!",
        "DISQUISITIONES ARITHMETICAE OVERDRIVE!",
      ],
      dud: [
        "Tch. A trivial calculation unworthy of my attention.",
        "Rounding error in the 8th decimal place. Barely grazed you.",
      ],
      self_damage: [
        "Impossible! Did I transpose a prime factor?!",
        "Modular congruence betrayed me! A curse upon non-Euclidean geometry!",
      ],
    },
    boss_einstein: {
      solve: [
        "God does not play dice with the universe.",
        "Relative to me, your score is zero.",
        "Spacetime curves around mass.",
      ],
      crit: [
        "E = mc² ANNIHILATION! RELATIVISTIC SHOCKWAVE!",
        "SPECIAL RELATIVITY APPLIED AT THE SPEED OF LIGHT!",
      ],
      dud: [
        "Hmm... quantum mechanics is spooky indeed. A mere fluctuation.",
        "The cosmological constant was my biggest blunder.",
      ],
      self_damage: [
        "Oy vey! My hair is charged and my chalkboard blew up!",
        "A wormhole opened under my shoes! Relativistic backfire!",
      ],
    },
    boss_babbage: {
      solve: [
        "Difference Engine cycle 4096 complete.",
        "Mechanical precision brooks no folly.",
        "Crank turned. Polynomial table generated.",
      ],
      crit: [
        "BRASS STEAM TURBINE MAX PRESSURE! 10,000 GEAR TICKS!",
        "ANALYTICAL DIFFERENCE OVERHEAT! SMOKE AND BRASS!",
      ],
      dud: [
        "Cough! A speck of coal dust jammed the carriage.",
        "Steam valve hissed... pressure lost in cylinder 3.",
      ],
      self_damage: [
        "BLAST IT! Gear four stripped its teeth and sheared the crank!",
        "A rogue brass spring launched into my spectacles!",
      ],
    },
    boss_tesla: {
      solve: [
        "Polyphase alternating current connects.",
        "If you only knew the magnificence of 3, 6, and 9.",
        "Harmonic resonance established.",
      ],
      crit: [
        "WARDENCLYFFE TOWER 1,000,000 VOLT LIGHTNING ARC!",
        "HIGH-FREQUENCY ELECTROMAGNETIC PULSE DISCHARGE!",
      ],
      dud: [
        "Tsk. Ground leak in the secondary coil.",
        "Atmospheric dampening reduced the dielectric field.",
      ],
      self_damage: [
        "BZZZT! Back-EMF blew through the capacitor banks!",
        "Edison's saboteurs switched the transformers! *cough*",
      ],
    },
    boss_lovelace: {
      solve: [
        "The engine weaves algebraic patterns just as the loom weaves flowers.",
        "Subroutine executed without fault.",
        "Bernoulli sequence evaluated in optimal steps.",
      ],
      crit: [
        "FIRST PROGRAMMER'S TRANSCENDENCE! LOOP CASCADE!",
        "POETICAL SCIENCE AT MAXIMUM AMPLITUDE!",
      ],
      dud: [
        "A mispunched hole on card 14. A minor syntax glitch.",
        "The card reader skipped a cycle. Weak output.",
      ],
      self_damage: [
        "Good heavens! The punchcard caught fire in the feeder!",
        "Infinite recursion without a halt condition! Stack collapse!",
      ],
    },
    boss_turing: {
      solve: [
        "Machine state transitions to accept.",
        "Enigma settings decrypted. Defeat was deterministic.",
        "Tape head advances. Calculation verified.",
      ],
      crit: [
        "UNIVERSAL TURING MACHINE TURING-COMPLETE DECIMATION!",
        "BOMBE ROTOR CONVERGENCE! 100% ENCRYPTION BREAK!",
      ],
      dud: [
        "Non-deterministic branch wandered into an infinite tape loop.",
        "Clock cycle throttled by vacuum tube heat.",
      ],
      self_damage: [
        "HALTING PARADOX! The machine attempted to compute its own output!",
        "A moth flew into the relay switches! Bug in the machine!",
      ],
    },
  },
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = ENEMY_DIALOGUE_CATALOG;
} else if (typeof window !== "undefined") {
  window.ENEMY_DIALOGUE_CATALOG = ENEMY_DIALOGUE_CATALOG;
}
