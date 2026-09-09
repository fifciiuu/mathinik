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
    player_hit: [
      "Oof! That derivation stung!",
      "Hey, watch the ink! That hurt!",
      "My defense formula cracked under that hit!",
      "Ow! A clean strike from the textbook!",
      "Gah! You actually factored that correctly?!",
      "Ouch! My grade point average just dropped!",
      "Tch, decent hit... but I'm still standing!",
      "Direct hit! My scratchpad took the brunt of it!",
      "Ugh! You're hitting harder than midterm week!",
      "A solid formula... but let's see you do it again!",
    ],
    player_crit: [
      "GAHHH! MAXIMUM SCORE OVERKILL?!",
      "CRITICAL THEOREM SMASH?! My shields are obliterated!",
      "HOLY PEMDAS! That hit shattered my entire proof!",
      "BRUTAL DERIVATION! I felt that in my soul!",
      "STATISTICAL ANOMALY! That hit broke all known standard deviations!",
      "WHAT A CRIT! Did you just weaponize pure calculus?!",
      "OUCH! A perfect score right between the eyes!",
      "MY DEFENSES WERE TOTALLY ANNULLED!",
      "SUMMA CUM LAUDE CRUSH?! That's unfair!",
      "A devastating strike! I need an academic leave of absence!",
    ],
    player_red_solve: [
      "Wait... HOW THE HELL did you solve that red problem?!",
      "No way! That was graduate-level calculus! HOW?!",
      "Did you just solve an unsolved theorem in three seconds?!",
      "WHAT?! That red equation was supposed to be impossible!",
      "Are you cheating?! Nobody solves a question that brutal on the fly!",
      "Hold on... that took my professor three weeks to prove! HOW?!",
      "A RED QUESTION?! Solved instantly?! What kind of monster are you?!",
      "I couldn't even parse the notation and you already boxed the answer?!",
      "Impossible! The syllabus said that question was purely theoretical!",
      "You solved THAT?! My confidence is completely shattered!",
    ],
    defeat: [
      "My calculation... was flawed... *collapses*",
      "Academic dismissal... accepted...",
      "My wand... ran out of ink...",
      "Divided by zero... fading into the margin...",
      "The syllabus... did not prepare me for this...",
      "Failing grade... confirmed... *thud*",
      "My proof... has fallen apart...",
      "Overwhelmed by your derivations... good game...",
      "I forfeit the semester... tell my advisor I tried...",
      "Null set... empty memory... shutting down...",
    ],
    victory: [
      "Class dismissed! Better luck next semester!",
      "Academic probation enforced! Study harder!",
      "Your thesis was thoroughly dismantled!",
      "You failed the prerequisite for this battle!",
      "The curve does not forgive mistakes!",
      "Check the syllabus! You didn't meet the passing mark!",
      "Back to office hours for remedial instruction!",
      "Your derivations fell short of the threshold!",
      "Pop quiz completed! Your final score: zero!",
      "Insufficient working shown! Full points deducted!",
    ],
  },
  player: {
    defeat: [
      "Failing grade on my permanent transcript... I can't keep going... *slumps*",
      "Disqualified by the registrar... back to remedial studies...",
      "My thesis defense crumbled under pressure... *drops wand*",
      "Academic probation enforced... my enrollment is canceled... *fades*",
    ],
  },
  bosses: {
    slacker_jock: {
      solve: [
        "Varsity tackle coming through!",
        "Hit the playbook, nerd!",
        "Raw athletic calculation!",
      ],
      crit: [
        "TOUCHDOWN CRITICAL SMASH!",
        "FULL COURT DERIVATION OVERKILL!",
        "HEAVY IMPACT VARSITY SLAM!",
      ],
      dud: [
        "Fumbled the snap... *cough*",
        "Tripped on the turf... math is hard...",
        "Wait, what page was the homework on?!",
      ],
      self_damage: [
        "Sprained my throwing arm! *ouch*",
        "Tackled the goalpost by accident! *clang*",
        "Chalk dust in my eyes! Time out!",
      ],
      player_hit: [
        "Decent hit... won't stop a varsity athlete!",
        "My pads absorbed most of that algebra!",
        "You actually landed a solid formula!",
      ],
      player_crit: [
        "KNOCKED OFF MY CLEATS! A devastating blow!",
        "CRACKED MY HELMET! That derivation was brutal!",
        "BENCH ME, COACH! That hit was collegiate level!",
      ],
      defeat: [
        "Bench me, coach... I'm out of stamina... *drops ball*",
        "I didn't even study chapter one... *falls*",
        "Game over... see you in summer school...",
      ],
      victory: [
        "Hit the showers, nerd! Varsity always wins!",
        "That's how we handle midterms on the field!",
        "Calculated a home run right through your defenses!",
      ],
    },
    stressed_crammer: {
      solve: [
        "Three cans of energy drink in my veins!",
        "No sleep for ninety hours! Solve it all!",
        "Panic pacing speedrun!",
      ],
      crit: [
        "TACHYCARDIA CRITICAL SURGE!",
        "ADRENALINE OVERDRIVE DERIVATION!",
        "ALL-NIGHTER HYPER-FOCUS EXPLOSION!",
      ],
      dud: [
        "My eyelid is twitching... I can't read the screen...",
        "Is that a hallucination or an integral sign?!",
        "Heart palpitations... need a water break...",
      ],
      self_damage: [
        "Spilled scorching coffee on my lap! *screams*",
        "Crushed my own glasses in a panic! *crunch*",
        "Caffeine tremor caused my wand to misfire!",
      ],
      player_hit: [
        "Oof! Don't ruin my notes, they took 12 hours!",
        "My flashcard shield took the hit!",
        "I don't have the bandwidth for this damage!",
      ],
      player_crit: [
        "MY ENTIRE NOTION DATABASE DELETED! A catastrophic crit!",
        "MIND BLANK! The test anxiety is real!",
        "I'M SPIRALING! That hit triggered full exam panic!",
      ],
      defeat: [
        "The caffeine... wore off... four days no sleep... *passes out*",
        "My panic flashcards... scattered everywhere...",
        "Heart rate dropping... need another energy drink...",
      ],
      victory: [
        "Caffeine overdose triumphs! I don't even need sleep!",
        "Panic study session paid off! A on the exam!",
        "Adrenaline beats preparation every single time!",
      ],
    },
    textbook_scalper: {
      solve: [
        "Special Edition with non-refundable access code!",
        "Market pricing applied directly to your stamina!",
        "Exclusive bookstore markup delivered!",
      ],
      crit: [
        "500% RESELLER MARKUP CRITICAL OBLITERATION!",
        "MANDATORY BUNDLE PRICE CRUSH!",
        "ACCESS CODE EXPIRED! MAXIMUM PENALTY!",
      ],
      dud: [
        "Someone pirated my PDF online... revenue dropped...",
        "The professor switched to an open-source syllabus...",
        "Counterfeit binding... my margin slipped.",
      ],
      self_damage: [
        "Dropped a crate of hardcover calculus books on my foot! *thud*",
        "Got caught in the student union! Fined by security!",
        "Paper cut from a thousand-page physics volume! *ow*",
      ],
      player_hit: [
        "Hey! Damaging merchandise reduces resale value!",
        "My shrinkwrap barrier absorbed your hit!",
        "You can't afford to hit that hard, student!",
      ],
      player_crit: [
        "MY INVENTORY IS DESTROYED! That hit voided the warranty!",
        "MARKET COLLAPSE! A devastating economic strike!",
        "BANKRUPTCY IMMINENT! My monopoly is shattered!",
      ],
      defeat: [
        "My profit margins... decimated... *drops edition 14*",
        "No refunds... store credit only... *cough*",
        "My monopoly on required reading... collapsed...",
      ],
      victory: [
        "That'll be four hundred dollars for the access code!",
        "Supply and demand, student! Market forces crush you!",
        "Edition 15 is required for next semester! Pay up!",
      ],
    },
    silicon_freshman: {
      solve: [
        "Git commit -m 'strike delivered' --force!",
        "Instruction pipeline executed with zero cache misses!",
        "Binary logic pulse dispatched across the bus!",
      ],
      crit: [
        "OVERCLOCK CRITICAL PULSE! ZERO WAIT STATES!",
        "KERNEL PANIC OBLITERATION! MAXIMUM THROUGHPUT!",
        "ROOT ACCESS OVERRIDE STRIKE!",
      ],
      dud: [
        "Syntax error: unexpected token on line 42...",
        "Indentation error... Python betrayed me...",
        "Forgot a semicolon... compilation aborted.",
      ],
      self_damage: [
        "Recursive function with no base case! Stack overflow! *bang*",
        "Dangling pointer dereferenced! Core dumped onto myself!",
        "Heatsink detached! Thermal throttling initiated! *smoke*",
      ],
      player_hit: [
        "Buffer overflow absorbed by defensive array!",
        "Input parsed: non-fatal hit registered.",
        "Clock cycle delayed by your derivation.",
      ],
      player_crit: [
        "BLUE SCREEN OF DEATH! Catastrophic logic failure!",
        "UNHANDLED SYSTEM EXCEPTION! Motherboard cracked!",
        "HARD DRIVE CORRUPTION! A critical hit of pure binary fury!",
      ],
      defeat: [
        "Segmentation fault... core dumped... *fizzles*",
        "Stack overflow in main()... shutting down...",
        "Null pointer exception... fatal error... *powers off*",
      ],
      victory: [
        "Compiled with zero warnings! Output: flawless victory!",
        "Your logic was an unhandled exception!",
        "Code review failed: student rejected at merge!",
      ],
    },
    memory_leak_spectre: {
      solve: [
        "Allocating heap memory without freeing it!",
        "RAM consumed! System sluggishness intensifies!",
        "Pointer drift draining your vital resources!",
      ],
      crit: [
        "OUT OF MEMORY KILLER CRITICAL SPIKE!",
        "VIRTUAL SWAP EXHAUSTION! TOTAL SYSTEM FREEZE!",
        "CASCADING LEAK OVERFLOW!",
      ],
      dud: [
        "Garbage collector ran unexpectedly... leak neutralized...",
        "Free() was called prematurely... dangling pointer...",
        "Process page evicted to swap... delay incurred.",
      ],
      self_damage: [
        "Exceeded system limits! Kernel sent SIGKILL! *zap*",
        "Thrashing swap space until CPU melted! *steam*",
        "Corrupted own page table! Memory fragmentation explosion!",
      ],
      player_hit: [
        "You struck my ephemeral address space!",
        "Virtual memory buffer absorbed the calculation.",
        "A sharp deallocation request... but I persist!",
      ],
      player_crit: [
        "FORCED DEALLOCATION! My entire heap space vanished!",
        "MEMORY PURGED! A critical hit through my virtual memory!",
        "PAGE FAULT COLLAPSE! My shadowy pointers dissolved!",
      ],
      defeat: [
        "Garbage collection initiated... memory freed...",
        "Out of heap space... deallocating... *dissipates*",
        "Process killed by OS... signal 9 SIGKILL...",
      ],
      victory: [
        "All your available RAM belongs to me now!",
        "Memory consumption: 100%! System freeze!",
        "Unreleased memory pointers consumed your stamina!",
      ],
    },
    boss_pythagoras: {
      solve: [
        "By the sacred Tetractys! The theorem stands inviolate!",
        "3² + 4² = 5²! Perfect triangular harmony!",
        "All is Number! Your geometry is incomplete!",
      ],
      crit: [
        "GOLDEN RATIO CRUSH! The universe vibrates with pure resonance!",
        "HYPOTENUSE SMASH! An unyielding 90-degree catastrophic blow!",
        "THE HARMONY OF THE SPHERES DESTROYS YOU!",
      ],
      dud: [
        "Wait... is that an irrational square root?! My triangle warped!",
        "The monochord string snapped! The ratio was false!",
        "A bean slipped into my diet... my concentration wavered!",
      ],
      self_damage: [
        "IRRATIONAL NUMBER DETECTED! DROWN HIPPASUS! *explosion*",
        "A non-Euclidean aberration! My sacred geometry backfired!",
        "The square on the hypotenuse cracked and collapsed inward!",
      ],
      player_hit: [
        "A sharp diagonal strike! Your geometry is surprisingly sound!",
        "Oof! You struck along the hypotenuse with great force!",
        "My monochord rattled, student! A well-aimed angle!",
      ],
      player_crit: [
        "BY THE SACRED DECADE! That critical hit fractured my golden ratio!",
        "INCONCEIVABLE! A perpendicular strike of devastating magnitude!",
        "THE TETRACTYS TREMBLES! What overwhelming mathematical power!",
      ],
      player_red_solve: [
        "WHAT?! You resolved that irrational red anomaly without going mad?!",
        "How did you calculate that non-constructible red polygon so effortlessly?!",
        "BLASPHEMY AND GENIUS! Not even the Samos brotherhood could solve that red proof!",
      ],
      defeat: [
        "The sacred Tetractys dissolves... my triangles crumble into dust...",
        "You have surpassed the brotherhood of Samos... take my theorem...",
        "Irrationality triumphs... my golden ratio is broken... *collapses*",
      ],
      victory: [
        "The sacred Tetractys stands undefeated! Number reigns supreme!",
        "Your logic was as flawed as an unmeasured hypotenuse!",
        "A student cannot breach the sacred order of Samos!",
      ],
    },
    boss_newton: {
      solve: [
        "To every action there is equal and opposite reaction! Gravity rules!",
        "Fluxions resolved! The derivative cannot be escaped!",
        "Universal gravitation strikes! Mass times acceleration delivered!",
      ],
      crit: [
        "PRINCIPIA MATHEMATICA CRITICAL SMASH! TITANIC FORCE!",
        "LIGHT THROUGH THE PRISM! SPECTRUM OF DESTRUCTION!",
        "INVERSE SQUARE LAW MAXIMA! UNCHARTED MASS CRUSH!",
      ],
      dud: [
        "Gravity reversed?! The apple floated back into the tree...",
        "A speck of dust skewed my optical lens... *cough*",
        "My calculus fluxion diverged at t=0... embarrassing!",
      ],
      self_damage: [
        "The apple fell with terminal velocity right onto my crown! *crack*",
        "Alchemical retort exploded! Mercury fumes everywhere!",
        "A catastrophic sign error in the celestial orbits! *boom*",
      ],
      player_hit: [
        "Equal and opposite reaction... yet I feel the force!",
        "A sharp fluxion! Your mechanics are sound, student!",
        "An apple bruised! You understand momentum well!",
      ],
      player_crit: [
        "BY THE PRINCIPIA! An astronomical impact!",
        "Gravitational collapse! That blow shook the heavens!",
        "A third-order fluxion of devastating magnitude!",
      ],
      player_red_solve: [
        "Preposterous! It took me decades in Woolsthorpe to solve such fluxions!",
        "You solved that red anomaly?! Did you invent your own calculus?!",
        "Astounding! Even Leibniz could not have derived that so swiftly!",
      ],
      defeat: [
        "Gravity pulls me down at last... 9.81 meters per second squared... *falls*",
        "If I have seen further... it was to foresee my own defeat by your hand...",
        "The fluxions cease... the prism goes dark... well derived, scholar...",
      ],
      victory: [
        "Action and reaction! You were crushed by gravitational inevitability!",
        "The laws of motion cannot be rewritten by novice calculations!",
        "My Principia remains the ultimate authority of the cosmos!",
      ],
    },
    boss_gauss: {
      solve: [
        "Few, but ripe! The prince of mathematics never miscalculates!",
        "The sum from 1 to 100 resolved in a single heartbeat!",
        "Modular congruence verified! The integers bow before me!",
      ],
      crit: [
        "GAUSSIAN NORMAL SURGE! OFF THREE STANDARD DEVIATIONS!",
        "THE FUNDAMENTAL THEOREM OF ALGEBRA DELIVERED WITH FORCE!",
        "DISQUISITIONES ARITHMETICAE DECIMATION!",
      ],
      dud: [
        "A prime factorization anomaly... that number wasn't coprime!",
        "A compass slip on my heptadecagon construction... *sigh*",
        "The magnetic declination was off by half a degree...",
      ],
      self_damage: [
        "The normal curve collapsed into a localized black hole! *flash*",
        "Non-Euclidean geometry folded back and pinched my temporal lobe!",
        "Modular arithmetic wrapped around and hit me from behind! *thud*",
      ],
      player_hit: [
        "A minor deviation from the median. Cleanly executed.",
        "You integrated my defenses swiftly, young scholar.",
        "A symmetrical blow. The mathematics hold.",
      ],
      player_crit: [
        "SIX STANDARD DEVIATIONS! A statistical catastrophe!",
        "Singular impact! You shattered my normal distribution!",
        "A prime strike! Truly Princeps Mathematicorum quality!",
      ],
      player_red_solve: [
        "Incredible! I discovered that heptadecagon construction at nineteen, and you solve it now?!",
        "A red congruence solved in a flash?! You rival my childhood arithmetic!",
        "Magnificent! Few minds could navigate that modular labyrinth!",
      ],
      defeat: [
        "The bell curve flattens to zero... my modular arithmetic is finished...",
        "Few, but ripe... your mathematical triumph is absolute...",
        "A proof complete beyond question... I yield the field to you, Princeps...",
      ],
      victory: [
        "Few, but ripe! You could not withstand the Prince of Mathematics!",
        "Your chances were on the tail end of my normal distribution: zero!",
        "The fundamental theorem of algebra remains unassailable!",
      ],
    },
    boss_einstein: {
      solve: [
        "Mass-energy equivalence holds! E equals mc squared!",
        "Time is merely a persistent illusion... your defeat is certain!",
        "Spacetime curves under the density of my equations!",
      ],
      crit: [
        "GENERAL RELATIVISTIC TIME DILATION CRUSH! EVENT HORIZON OVERKILL!",
        "PHOTOELECTRIC DISRUPTION! MAXIMUM QUANTUM INTENSITY!",
        "COSMOLOGICAL SINGULARITY COLLAPSE!",
      ],
      dud: [
        "Gott würfelt nicht... but I seemed to have rolled snake eyes...",
        "My cosmological constant was an unnecessary blunder...",
        "Tachyonic interference... the clock ran backwards for a second!",
      ],
      self_damage: [
        "Spacetime ruptured along the geodesic! Gravitational feedback! *boom*",
        "Wormhole collapsed in my laboratory! *woosh*",
        "The tensor contracted into a localized singularity! Ouch!",
      ],
      player_hit: [
        "Relatively speaking, that was quite a forceful tensor!",
        "Spacetime curved sharply under your derivation!",
        "A smart deduction! The momentum is undeniable!",
      ],
      player_crit: [
        "E = MC SQUARED! An atomic explosion of damage!",
        "Spacetime singularity! The metric tensor broke completely!",
        "Cosmological constant shattered! An irresistible critical hit!",
      ],
      player_red_solve: [
        "Gott würfelt nicht... but you just bent the universe to your will!",
        "You solved that red field equation without an approximation?!",
        "Incredible! That took ten years of general relativity to formulate!",
      ],
      defeat: [
        "Spacetime collapses into a black hole... time itself stops for me...",
        "Imagination was your greatest weapon... you have truly mastered the cosmos...",
        "The final equation resolves to unity... farewell, brilliant mind... *fades*",
      ],
      victory: [
        "Relatively speaking, your time in this arena has reached its limit!",
        "The speed of light cannot be exceeded, nor can my spacetime curvature!",
        "A valiant attempt, but the cosmos obeys my field equations!",
      ],
    },
    boss_babbage: {
      solve: [
        "The gears turn! Mechanical computation executed flawlessly!",
        "Punched card stream processed! Output verified on the printing cylinder!",
        "Analytical wheels locked and engaged! Full mechanical precision!",
      ],
      crit: [
        "DIFFERENCE ENGINE OVERDRIVE! 8192 REVOLUTIONS PER MINUTE!",
        "CARRIAGE LEVER SMASH! STEAM PRESSURE AT MAXIMUM!",
        "MECHANICAL COMPILATION CRIT! GEAR RATIO OF DOOM!",
      ],
      dud: [
        "A gear tooth slipped in column four... *rattle clank*",
        "Punchcard jam! The hopper rejected the second card!",
        "Crank arm stalled... mechanical friction was underestimated.",
      ],
      self_damage: [
        "Steam valve blew! Hot vapor scalded my brass frame! *pssshh*",
        "Carriage spring sheared and whipped back violently! *snap*",
        "The carry mechanism jammed and detonated gear train seven! *boom*",
      ],
      player_hit: [
        "Crank arm jolted! A precise tooth engaged!",
        "Oof! My difference gears felt that mechanical vibration!",
        "A clean calculation punched through my copper plate!",
      ],
      player_crit: [
        "STEAM BLOWN! The entire Difference Engine just redlined!",
        "Carriage gears stripped! A monumental critical strike!",
        "4096 brass teeth rattling! Catastrophic mechanical shock!",
      ],
      player_red_solve: [
        "Impossible! That red sequence would take my engine ten hours to compute!",
        "A manual solution to the 7th difference series?! Are you a human computer?!",
        "Great Scott! My punchcards couldn't even store that proof!",
      ],
      defeat: [
        "The escapement jams... the brass gears grind to a halt... *clank*",
        "Difference Engine halted... carriage spring snapped... impressive calculation...",
        "My punchcards scatter to the floor... the gears fall silent...",
      ],
      victory: [
        "Difference Engine computation complete! Result: absolute victory!",
        "The brass gears never falter! Your calculations jammed!",
        "Punched card sequence verified: student expelled from the registry!",
      ],
    },
    boss_tesla: {
      solve: [
        "The radiant energy pulses! 300,000 Hertz of harmonic power!",
        "Alternating current courses through the air! Direct induction!",
        "Magnetic flux density verified! The ether responds to my will!",
      ],
      crit: [
        "TESLA COIL LIGHTNING STORM! MEGAVOLT ARC OF VENGEANCE!",
        "POLYPHASE ROTATING FIELD DISCHARGE! UNMITIGATED VOLTAGE!",
        "WARDENCLYFFE WIRELESS RESONANCE OVERKILL!",
      ],
      dud: [
        "Grounding rod disconnected... the sparks grounded into dirt...",
        "Impedance mismatch... the resonance wave dissipated prematurely.",
        "A blown capacitor jar... only a weak filament glowed.",
      ],
      self_damage: [
        "High-frequency back-emf arc struck my own conductor! *ZAP*",
        "The resonant transformer caught fire! Ozone and smoke! *cough*",
        "Short-circuit across the spark gap! My hands are singed!",
      ],
      player_hit: [
        "Zzzt! A sharp counter-current through my coils!",
        "Impedance breached! An elegant mathematical frequency!",
        "My magnetic flux absorbs your impact... barely!",
      ],
      player_crit: [
        "MEGAWATT SURGE! The resonant transformer overloaded!",
        "Lightning strike! An ungrounded high-voltage critical blow!",
        "Arc discharge rupture! My polyphase shields are vaporized!",
      ],
      player_red_solve: [
        "Astonishing! The resonance frequency of that red problem was 300 gigahertz!",
        "How did you harmonize that non-linear radiant equation?!",
        "Even Wardenclyffe couldn't transmit a solution so breathtakingly pure!",
      ],
      defeat: [
        "Power grid depleted... the electric arcs ground into darkness... *fizzles*",
        "My radiant energy dissipates... you possess the spark of true invention...",
        "The alternating current ceases... my coils grow cold... brilliant duel...",
      ],
      victory: [
        "High-voltage surge complete! You could not ground my alternating current!",
        "The frequency of your mind was not tuned to the secrets of the universe!",
        "Resonant frequency achieved! Wardenclyffe power reigns supreme!",
      ],
    },
    boss_lovelace: {
      solve: [
        "The Analytical Engine weaves algebraic patterns like Jacquard looms!",
        "Bernoulli sequence iteration complete! The subroutine never fails!",
        "Poetical science verified! Mathematical truth woven into code!",
      ],
      crit: [
        "ALGORITHMIC RECURSION SURGE! TRANSCENDENT PROOF!",
        "ANALYTICAL SYNTHESIS MAXIMA! ELEGANT EXECUTION OVERKILL!",
        "BERNOULLI THEOREM DESTABILIZATION!",
      ],
      dud: [
        "An off-by-one error in my punchcard sequence... *frown*",
        "The loop counter terminated one iteration too early...",
        "A minor ink blot on my operation card... the calculation fizzled.",
      ],
      self_damage: [
        "Infinite recursive descent! The punchcard stack collapsed! *crash*",
        "Memory store overflow! Punched paper burst into flames! *fire*",
        "The control barrel spun backward and bruised my fingers! *ow*",
      ],
      player_hit: [
        "A poetic computation. It touches the fabric of the algorithm.",
        "Loop variable decremented. A disciplined approach, student.",
        "My analytical matrices bend to your calculation.",
      ],
      player_crit: [
        "ALGORITHM RUNAWAY! A sublime, overwhelming critical derivation!",
        "The Analytical Engine weaves an algebraic tapestry of agony!",
        "A transcendent strike! Mathematical poetry delivered with force!",
      ],
      player_red_solve: [
        "Extraordinary! That red Bernoulli recurrence has baffled every machine!",
        "You saw the hidden rhythm of the numbers! How magnificent!",
        "A red theorem solved in a single cycle?! You embody pure computational genius!",
      ],
      defeat: [
        "The algorithm reaches its return statement... end of subroutine... *slumps*",
        "The engine weaves algebraic patterns no more... you are the master programmer...",
        "Poetical science fulfilled... my punchcard sequence concludes gracefully...",
      ],
      victory: [
        "The algorithm executed to its intended termination! Subroutine victory!",
        "Poetical science triumph! You were out-computed by the Analytical Engine!",
        "Your variables could not sustain the recursive complexity of my design!",
      ],
    },
    boss_turing: {
      solve: [
        "Machine state confirmed: q_halt reached with optimal tape output!",
        "Enigma broken! The substitution matrix yields to my deduction!",
        "Kolmogorov complexity minimized! A solution of absolute elegance!",
      ],
      crit: [
        "UNIVERSAL TURING MACHINE OVERCLOCK! COMPUTABILITY EXCEEDED!",
        "DECISION PROBLEM RESOLUTION: MAXIMUM IMPACT COLLAPSE!",
        "BOMBE DECRYPTION ROTOR SMASH!",
      ],
      dud: [
        "A parity check failed on tape cell forty-two... *bzzzt*",
        "The read/write head slipped between tracks... *click*",
        "A non-deterministic branch failed to find a valid accepting path.",
      ],
      self_damage: [
        "Halting paradox triggered! Infinite memory allocation error! *boom*",
        "The Bombe drum short-circuited and sprayed brass shavings! *cough*",
        "Logic gate latch caught in a feedback loop! Kernel panic!",
      ],
      player_hit: [
        "State transition registered: q_defend transitions to q_damaged.",
        "Tape read: 1. You executed a valid operational step.",
        "An efficient algorithm. My logic registers acknowledge the hit.",
      ],
      player_crit: [
        "FATAL EXCEPTION! Kernel panic across all tape cells!",
        "Enigma decrypted! A non-deterministic polynomial obliteration!",
        "HALTING CONVICTION! A maximal critical derivation!",
      ],
      player_red_solve: [
        "Impossible! That equation rivaled the cryptographic complexity of the Enigma machine!",
        "ILLOGICAL! The Halting Problem dictates that red function is undecidable!",
        "Are you a Hypercomputer?! That red state machine had no known bound!",
      ],
      defeat: [
        "Machine state: HALT. Transition function exhausted... *powers down*",
        "The universal machine has found its termination proof... farewell, architect...",
        "Tape head reached end-of-file... you have computed the uncomputable...",
      ],
      victory: [
        "Halting problem solved: your process has terminated permanently!",
        "Enigma decrypted, machine state halted: outcome accept, player reject!",
        "A Universal Turing Machine cannot be outcomputed by mortal reasoning!",
      ],
    },
  },
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = ENEMY_DIALOGUE_CATALOG;
} else if (typeof window !== "undefined") {
  window.ENEMY_DIALOGUE_CATALOG = ENEMY_DIALOGUE_CATALOG;
}
