const fs = require('fs');

const loreData = {
  slacker_jock: [
    "Lurks near the campus gymnasium stubbornly refusing to review basic arithmetic equations.",
    "Relies entirely on raw kinetic momentum to bowl over students hurrying to their morning examinations.",
    "Hurls heavy unread textbooks and crumpled homework sheets across the hallway as improvised blunt projectiles.",
    "His physical lunges carry deceptive kinetic force that easily overwhelms candidates lacking defensive posture.",
    "Defeating him requires calm numerical precision to puncture his aggressive athletic confidence before timer exhaustion."
  ].join(" "),

  stressed_crammer: [
    "Fueled entirely by lukewarm convenience store energy drinks and severe accumulated sleep deprivation.",
    "Trembling ink-stained hands fire erratic arithmetic bolts that shower the corridor in unstable electrical sparks.",
    "Suffers sudden spikes of exam panic whenever the combat turn countdown approaches zero.",
    "Frequently casts rapid caffeine surges to seize consecutive attacks against hesitating opponents.",
    "Maintaining defensive shields allows calculated counter-strikes while their unstable concentration rapidly deteriorates."
  ].join(" "),

  procrastinating_freshman: [
    "Firmly convinced that every major term assignment can be completed in the final fifteen minutes.",
    "Stalls the tactical timeline with endless creative excuses and fabricated technical delays.",
    "Diverts incoming mathematical damage by throwing stacks of unformatted draft papers into the lane.",
    "Panicked last-second rushes unleash surprisingly sharp arithmetic bursts when backed into a corner.",
    "Puncturing their evasive maneuvers early permanently disrupts their procrastination cycle."
  ].join(" "),

  textbook_scalper: [
    "Monopolizes mandatory course syllabi and single-use digital access codes across university bookstores.",
    "Artificially inflates academic difficulty by hiding vital reference material behind exorbitant prices.",
    "Absorbs heavy equation strikes behind reinforced hardcover textbooks bound in thick leather.",
    "Deals retaliatory financial friction damage whenever student problem solutions fall behind schedule.",
    "Breaking their hardcover barrier exposes their fragile balance sheet to unmitigated damage."
  ].join(" "),

  honor_gatekeeper: [
    "A dogmatic enforcer patrolling academic corridors to uphold strict integrity standards.",
    "Scrutinizes every arithmetic derivation step for unauthorized shortcuts or uncredited lemmas.",
    "Deploys radiant disciplinary wards that nullify unverified fast-solve damage bonuses.",
    "Penalizes computational errors with heavy citation strikes that delay opponent turn tempo.",
    "Demonstrating clean axiomatic proofs shatters their bureaucratic barrier without resistance."
  ].join(" "),

  robot_ta: [
    "An automated teaching assistant assembled from surplus lab circuitry and obsolete grading processors.",
    "Processes problem submissions with unfeeling silicon efficiency devoid of human compassion.",
    "Fires precise laser telemetry beams calibrated to highlight minor syntax discrepancies.",
    "Maintains constant algorithmic speed on the action value track regardless of ambient battlefield chaos.",
    "Overloading its arithmetic registers with rapid consecutive solutions causes catastrophic internal core reboot."
  ].join(" "),

  boss_pythagoras: [
    [
      "The legendary ancient geometer who proclaimed that integer ratios govern the foundational fabric of the cosmos.",
      "Rules the fifth examination threshold with an unyielding devotion to harmonic numerical perfection.",
      "His right-triangle prism weapons project searing laser hypotenuse beams that slice across the battlefield.",
      "Views irrational numbers as intolerable mathematical heresies that must be expunged from the curriculum.",
      "Surrounding geometric wards shield him from conventional physical assaults until their harmonic resonance is disrupted."
    ].join(" "),
    [
      "When pressed into desperation, his tactical stance shifts dynamically between martial lunges and harmonic chants.",
      "Summons tripartite geometric shields derived from three-four-five integer triplets to deflect incoming spells.",
      "His triangular resonance waves test whether opposing students truly comprehend fundamental geometric derivations.",
      "Mastering right-angle theorem equations rapidly depletes his majestic multi-layer composure track.",
      "Shattering his harmonic posture proves that academic mastery transcends rigid dogmatic numerical mysticism."
    ].join(" ")
  ].join("\n\n"),

  pop_quiz_terror: [
    [
      "An unexpected departmental ambusher that materializes unannounced in the middle of standard study sessions.",
      "Strikes fear into the hearts of students through sudden unannounced test distribution.",
      "Launches high-frequency surprise equation volleys that compress reaction windows to fractions of a second.",
      "Inflicts confusion debuffs that scramble input syntax and invert algebraic operation symbols.",
      "Candidates who maintain composure under surprise testing can easily predict its straightforward attack telegraphs."
    ].join(" "),
    [
      "During threat turns, it summons flurry sheets that demand immediate rapid-solve responses.",
      "Accelerates down the action timeline with erratic bursts of adrenaline-fueled testing fury.",
      "Its defensive barrier gains temporary strength with every unforced mistake made on the console.",
      "Precision accuracy under time pressure breaks its psychological stranglehold on the arena.",
      "Overcoming this terror permanently steels the candidate against unexpected curricular evaluations."
    ].join(" ")
  ].join("\n\n"),

  red_pen_perfectionist: [
    "An obsessive editorial proctor armed with industrial crimson marking cartridges.",
    "Docks marks mercilessly for inconsistent margin alignments and omitted metric units.",
    "Inflicts severe psychological bleed damage that chips away at student vitality over subsequent turns.",
    "Her crimson ink strikes leave lingering marks that amplify incoming physical damage.",
    "Submitting pristine mathematical solutions causes her grading rubrics to spontaneously disintegrate."
  ].join(" "),

  bell_curve_saboteur: [
    "A malicious peer who deliberately distorts grade distributions to engineer widespread academic failures.",
    "Manipulates median distribution thresholds so that only the top single percentile passes the evaluation.",
    "Deploys statistical anomalies that siphon health and offensive power from unsuspecting classmates.",
    "Calculates probability dampening fields that reduce player critical strike chances across the lane.",
    "Consistent correct answers normalize the distribution curve and neutralize their manipulative advantages."
  ].join(" "),

  lab_report_grader: [
    "A cold instructional evaluator who measures student worth exclusively through rigid percentage rubrics.",
    "Immediately rejects lab submissions that omit standard error bars or calibration curves.",
    "Constructs impenetrable barrier walls out of rejected preliminary drafts and peer reviews.",
    "Fires calibrated metric darts that penalize dimensional analysis blunders with heavy delay.",
    "Rigorous adherence to empirical facts dissolves their bureaucratic shielding into harmless paper scraps."
  ].join(" "),

  department_chair: [
    [
      "The authoritative overseer of the faculty curriculum who wields immense institutional influence.",
      "Commands respect throughout the lecture halls through decades of peer-reviewed academic dominance.",
      "Issues sweeping administrative decrees that immediately alter combat rules and status parameters.",
      "His heavy mahogany podium functions as a fortified redoubt deflecting standard projectile attacks.",
      "Challenges students to prove their comprehensive mastery across interdisciplinary mathematical boundaries."
    ].join(" "),
    [
      "Shifts fluidly between administrative policy buffs and crushing physical gavel strikes.",
      "Summons tenure committee endorsements that grant temporary damage mitigation against student spells.",
      "His authoritative presence delays player turn actions whenever administrative audits are initiated.",
      "Solving high-complexity equations directly undermines his institutional authority on the battlefield.",
      "Toppling the department chair marks a student's ascent toward independent scholastic distinction."
    ].join(" ")
  ].join("\n\n"),

  thesis_panelist: [
    "A seasoned academic interrogator whose skeptical gaze uncovers the slightest flaw in candidate reasoning.",
    "Interrupts student presentation turns with aggressive cross-examination queries and counter-examples.",
    "Fortifies defensive positions behind stacks of peer-reviewed journals and unyielding academic standards.",
    "Inflicts mental fatigue on candidates who struggle to justify intermediate derivation assumptions.",
    "Unflinching logical rigor dismantles their skepticism and earns their grudging scholarly endorsement."
  ].join(" "),

  boss_newton: [
    [
      "The supreme architect of classical mechanics and differential calculus who unlocked celestial planetary motion.",
      "Presides over the tenth examination chamber surrounded by an intimidating gravitational resonance aura.",
      "His Principia Mathematica manuscripts hover in orbital equilibrium around his imposing silhouette.",
      "Commands classical gravitation to dramatically decelerate student action value along the combat timeline.",
      "Direct strikes against his physical person are absorbed by massive gravitational potential wells."
    ].join(" "),
    [
      "Unleashes devastating fluxion derivatives that calculate instantaneous rates of change to maximize impact damage.",
      "His kinetic lunges hit with the unyielding momentum of falling planetary bodies crashing to earth.",
      "When desperation sets in, his composure core pulses with intense crimson gravitational waves.",
      "Forces students to solve advanced calculus problems while enduring relentless physical compression.",
      "Shattering his multi-layered composure meter requires total numerical command under severe acceleration."
    ].join(" "),
    [
      "Observing his mechanical principles reveals that every offensive force generates an equal opposing reaction.",
      "Students who exploit his gravitational pauses can redirect fluxion energy back into his defensive matrices.",
      "His defeat marks the definitive transition from rudimentary arithmetic to advanced higher mathematics.",
      "Leaves behind the Gravitational Core relic, forever altering the scholar's timeline acceleration dynamics.",
      "Sir Isaac Newton stands as the eternal monumental gatekeeper of the classical scientific pantheon."
    ].join(" ")
  ].join("\n\n"),

  tenured_lecturer: [
    "Completely impervious to student petitions and protected by unshakeable departmental employment contracts.",
    "Reads uninterrupted from thirty-year-old faded transparency slides at an agonizingly sluggish cadence.",
    "Drains candidate action value through sheer weaponized monotony and dense non-interactive lectures.",
    "Generates thick apathy barriers that absorb offensive spells without displaying the slightest reaction.",
    "Electrifying the lecture hall with rapid-fire critical solves breaks their decades-long instructional trance."
  ].join(" "),

  euclidean_purist: [
    "A dogmatic disciple of classical planar geometry who rejects modern coordinate shortcuts.",
    "Constructs flawless geometric constructions using only an idealized unmarked straightedge and compass.",
    "Projects impenetrable five-postulate energy shields that deflect non-planar attack vectors.",
    "Delivers sharp parallel-line thrusts that punish candidates attempting unconventional algebraic solutions.",
    "Proving non-Euclidean curvature concepts shatters their planar worldview and collapses their defenses."
  ].join(" "),

  probability_manipulator: [
    "A cunning statistician who actively bends random number generation in their personal favor.",
    "Calculates coin-toss outcomes to guarantee defensive dodges against incoming student attacks.",
    "Inflicts variance hexes that maximize student blunder damage during tense calculation rounds.",
    "Siphons favorable probability distributions away from the player to fortify their own shielding.",
    "Consistent numerical accuracy removes all variance from the arena, eliminating their statistical edge."
  ].join(" "),

  deans_list_enforcer: [
    "A hyper-competitive elite candidate obsessed with maintaining an unblemished four-point grade average.",
    "Treats every classmate as an existential academic rival who must be systematically eliminated.",
    "Attacks with blinding speed using precision calculation techniques honed through sleepless nights.",
    "Channels competitive spite into sharp offensive thrusts that bypass standard student shields.",
    "Out-calculating their rapid pace shatters their fragile superiority complex and halts their advance."
  ].join(" "),

  boss_gauss: [
    [
      "The revered Prince of Mathematicians whose profound insights reshaped algebra and magnetic flux.",
      "Commands the fifteenth round threshold with serene intellectual elegance and unmatched calculation speed.",
      "Mentally sums complex arithmetic series in fractions of a second before students can draft scratchwork.",
      "His ethereal aura radiates shimmering normal distribution waves that envelop the entire arena.",
      "Manipulates electromagnetic fields to deflect incoming projectiles away from his focal coordinates."
    ].join(" "),
    [
      "In battle, he unleashes bell-curve shockwaves that test candidate endurance across symmetrical axes.",
      "His dual-layer stances alternate seamlessly between magnetic beam barrages and modular arithmetic wards.",
      "Under high pressure, his mathematical focus tightens, accelerating his turn tempo exponentially.",
      "Solving high-order sequence equations directly fractures his probability-dampening force fields.",
      "Defeating Gauss proves that mathematical intuition and systematic rigor can conquer any obstacle."
    ].join(" ")
  ].join("\n\n"),

  axiomatic_inquisitor: [
    "A stern guardian of mathematical logic who tolerates zero ungrounded assumptions in proofs.",
    "Scans candidate derivations for hidden logical fallacies and circular reasoning traps.",
    "Converts unproven conjectures into heavy concussive blasts that stagger careless students.",
    "Fortifies their defenses with self-evident truths that resist standard elemental damage types.",
    "Rigorous step-by-step deductive derivations dissolve their inquisitorial barriers without failure."
  ].join(" "),

  topology_knot_weaver: [
    "Manipulates flexible rubber-sheet geometries to twist the spatial dimensions of the arena.",
    "Bends linear Euclidean trajectories into tangled manifolds that cause spells to loop harmlessly.",
    "Entangles student limbs in recursive topological loops that inflict severe action value delay.",
    "Treats coffee mugs and glazed donuts as identical mathematical surfaces during tactical maneuvers.",
    "Applying continuous algebraic deformation techniques unravels their complex topological knots."
  ].join(" "),

  prime_archon: [
    "The mystic custodian of fundamental arithmetic whose power derives from indivisible prime numbers.",
    "Constructs radiant crystal barriers that can only be decomposed by prime factor solutions.",
    "Reflects composite spell projectiles back across the lane with amplified kinetic force.",
    "Unleashes searing prime-indexed pulses that disrupt candidate concentration during calculation.",
    "Systematic prime factorization pierces their crystalline defenses and shatters their core."
  ].join(" "),

  grand_provost_emeritus: [
    "The venerable elder scholar who formulated the foundational policies of the Academy.",
    "Commands deep institutional wisdom accompanied by the weight of centuries of academic tradition.",
    "Summons formal curricular decrees that impose strict constraints on active student perks.",
    "Deploys sweeping administrative authority to shield allied constructs from incoming damage.",
    "Demonstrating innovative scholastic brilliance earns their deepest respect and clears the pathway."
  ].join(" "),

  boss_einstein: [
    [
      "The supreme master of spacetime curvature and relativistic physics who redefined our cosmos.",
      "Reigns over the twentieth Overworld threshold surrounded by a majestic relativistic distortion halo.",
      "Warps gravitational metrics across the battlefield, dilating turn timers and bending trajectories.",
      "His relativistic mass increases dynamically as he accelerates along the action value track.",
      "Direct assaults are curved around his event horizon, making him exceptionally difficult to damage."
    ].join(" "),
    [
      "Channels mass-energy equivalence to hurl devastating tensor energy beams that incinerate defenses.",
      "When entering desperation, he engages ten dense composure layers that pulsate in brilliant gold.",
      "Forces students to perform calculations while experiencing severe gravitational time dilation.",
      "His relativistic shockwaves bypass superficial shielding, impacting student vitality directly.",
      "Shattering his ten-tier composure meter demands absolute mathematical perfection under duress."
    ].join(" "),
    [
      "Mastering his tensor equations reveals that gravity is not a force, but the curvature of spacetime.",
      "Students who navigate his warped timeline achieve the highest summit of theoretical mastery.",
      "His defeat unlocks the Spacetime Tensor relic, granting unprecedented timeline manipulation abilities.",
      "Stands as the pinnacle titan of the Overworld, inspiring scholars across all academic disciplines.",
      "Albert Einstein honors triumphant students as true peers in the eternal pursuit of physical truth."
    ].join(" ")
  ].join("\n\n"),

  silicon_freshman: [
    "A fledgling cybernetic automaton programmed with rudimentary boolean logic and elementary gates.",
    "Marches into combat with strict mechanical cadence across the subterranean Nethercore corridors.",
    "Fires binary code packets that inflict predictable physical damage along the central spell lane.",
    "Prone to unexpected logic overflow errors when challenged with complex multi-step equations.",
    "Fast arithmetic solutions easily outpace their rudimentary machine processing cycles."
  ].join(" "),

  overclocked_ta: [
    "A cybernetic teaching assistant wired directly into liquid nitrogen cooling reservoirs.",
    "Pumps overclocked processor clock cycles to extreme frequencies to execute lightning-fast grading.",
    "Sprays boiling coolant fluid into the arena, creating hazardous steam clouds that obscure vision.",
    "Fires high-voltage bus pulses that shock student reflexes and deplete active defensive shields.",
    "Sustained calculation pressure causes their cooling lines to rupture, triggering thermal throttling."
  ].join(" "),

  stack_overflow_lurker: [
    "A subterranean digital scavenger surviving on deprecated code snippets and outdated forum threads.",
    "Hides behind sprawling documentation shields constructed from copy-pasted recursive functions.",
    "Inflicts segmentation fault debuffs that corrupt active student buffs and lower base defense.",
    "Lurks in dark server racks waiting to ambush students who neglect proper memory management.",
    "Clean and modern algorithmic derivations burn through their archaic spaghetti-code shielding."
  ].join(" "),

  memory_leak_spectre: [
    "An incorporeal digital phantom born from unallocated pointers and orphaned buffer allocations.",
    "Slowly consumes available arena bandwidth, progressively sapping student speed over extended turns.",
    "Phases through conventional physical barriers to strike directly at player stamina reserves.",
    "Grows larger and more dangerous with every unblocked action permitted on the timeline.",
    "Immediate garbage collection via rapid correct solves banishes the spectre into oblivion."
  ].join(" "),

  boss_babbage: [
    [
      "The illustrious father of mechanical computation who envisioned programmable calculating engines.",
      "Guards the fifth Nethercore threshold within a magnificent chamber of spinning brass cogwheels.",
      "His Difference Engine clatters rhythmically, calculating finite polynomial differences with precision.",
      "Projects dense mechanical barriers woven from interlocking bronze gear teeth and escapements.",
      "Launches high-torque piston strikes that crush unarmored scholars with immense mechanical force."
    ].join(" "),
    [
      "When pushed into desperation, he accelerates his analytical machinery to deafening steam pressures.",
      "Deploys punch-card subroutines that automatically anticipate student answer submissions.",
      "His clockwork composure layers snap with resonant metallic chimes when correctly dismantled.",
      "Mastering mechanical sequence equations jams his gear trains and halts his piston advance.",
      "Defeating Charles Babbage unlocks the foundational secrets of automated algorithmic hardware."
    ].join(" ")
  ].join("\n\n"),

  bitwise_zealot: [
    "A fanatical cybernetic acolyte who worships the sacred binary state of ones and zeros.",
    "Manipulates bitwise masks to invert player status effects and strip away defensive barriers.",
    "Delivers rapid logical conjunction thrusts that pierce through non-binary shielding arrays.",
    "Chants machine hex codes that disorient students and disrupt algebraic concentration.",
    "Demonstrating clean arithmetic logic exposes the fundamental emptiness of their binary dogma."
  ].join(" "),

  algorithmic_arbitrator: [
    "An unyielding autonomous judge executing sorting algorithms to partition candidate viability.",
    "Classifies students into discrete performance brackets using rigorous logarithmic metrics.",
    "Deploys divide-and-conquer strategy sweeps that strike multiple times in rapid succession.",
    "Reinforces its chassis with balanced binary tree arrays that absorb heavy blunt trauma.",
    "Out-optimizing its sorting routines causes its algorithmic decision matrix to lock up."
  ].join(" "),

  cybernetic_proctor: [
    "A merciless automated surveillance sentinel equipped with biometric facial tracking sensors.",
    "Monitors candidate ocular movement to detect the slightest hesitation or cognitive irregularity.",
    "Fires high-intensity punitive laser bursts at students suspected of academic infractions.",
    "Emits high-frequency electromagnetic static that destabilizes active magical perk synergies.",
    "Decisive and unwavering calculation submissions completely blind its optical detection sensors."
  ].join(" "),

  recursive_daemon: [
    "A malevolent software entity trapped in an infinitely cascading functional self-reference loop.",
    "Spawns ephemeral clone instances on the timeline that mirror its offensive intent actions.",
    "Threatens to overwhelm the arena through exponential process proliferation if left unchecked.",
    "Inflicts stack overflow concussions that knock students backward along the action track.",
    "Supplying the proper mathematical base case immediately collapses their recursive loop forever."
  ].join(" "),

  boss_tesla: [
    [
      "The visionary pioneer of polyphase alternating current and high-voltage resonant transformers.",
      "Electrifies the tenth Nethercore round threshold beneath massive singing Tesla coil arrays.",
      "His cobalt resonance aura crackles with continuous megavolt electrical arcs that light up the dark.",
      "Commands lightning bolts that arc across the lane to delay student turn preparations.",
      "Surrounds his physical form with rotating magnetic induction shields that vaporize projectiles."
    ].join(" "),
    [
      "Unleashes devastating alternating current lances that test candidate composure under intense voltage.",
      "His resonant frequencies synchronize with the arena floor, creating shocking electrified hazards.",
      "Entering desperation triggers blinding arc flashes that pulse with deep violet electromagnetic energy.",
      "Calculated frequency adjustments allow students to ground his lethal electrical surges harmlessly.",
      "Shattering his seven-stack composure meter disperses his magnificent electromagnetic storm."
    ].join(" "),
    [
      "His visionary scientific spirit sought to transmit wireless power to illuminate the entire world.",
      "Students who conquer his electrical trials master the dynamics of harmonic resonance.",
      "Bestows the Resonant Coil relic, permanently amplifying the scholar's fast-solve critical bursts.",
      "Nikola Tesla salutes victorious candidates with crackling electrical salutes across the high coils.",
      "His legacy stands as an immortal monument to imaginative engineering and electrical genius."
    ].join(" ")
  ].join("\n\n"),

  quantum_logic_warden: [
    "A sentient quantum computing custodian existing in simultaneous coherent superposition states.",
    "Occupies offensive and defensive stances simultaneously until collapsed by a student solve.",
    "Fires probabilistic qubit beams that fluctuate between physical and magical damage types.",
    "Bypasses conventional armor by tunneling through classical defensive barrier coordinates.",
    "Forcing continuous wave-function collapse through rapid problem solving renders it vulnerable."
  ].join(" "),

  heuristic_inquisitor: [
    "An advanced AI interrogator utilizing optimal graph pathfinding to hunt student vulnerabilities.",
    "Evaluates the candidate's active discipline build to formulate customized tactical counters.",
    "Deploys adaptive neural shielding that increases in resistance against repeated attack styles.",
    "Strikes with mathematical precision at the exact moment student defensive shields expire.",
    "Versatile problem solving breaks its predictive model and catches its heuristics off guard."
  ].join(" "),

  cipherkeeper: [
    "A shadowy cryptographer guarding subterranean data vaults behind RSA public-key encryption.",
    "Scrambles problem prompts with complex polyalphabetic ciphers that demand rapid decoding.",
    "Surrounds itself with prime-modulus cryptographic shields that deflect raw brute force attacks.",
    "Inflicts cryptographic confusion that obscures the countdown timer and problem answer values.",
    "Factoring its large modular integers dismantles its cryptographic shielding completely."
  ].join(" "),

  neural_net_overseer: [
    "A massive deep-learning neural lattice suspended from the ceiling of the core server vault.",
    "Iteratively backpropagates student solve patterns to reduce incoming damage over consecutive turns.",
    "Fires multi-layer perceptron volleys that adapt their trajectory to circumvent player shields.",
    "Inflicts cognitive gradient descent that drains student stamina and lowers offensive output.",
    "Introducing non-linear mathematical solutions overfits its neural weights and causes systemic crash."
  ].join(" "),

  boss_lovelace: [
    [
      "The brilliant enchantress of numbers who authored the world's very first computer algorithm.",
      "Rules the fifteenth Nethercore threshold amidst the rhythmic clatter of analytical looms.",
      "Weaves Bernoulli polynomial sequences into delicate yet impenetrable silk-like defensive webs.",
      "Her clockwork armaments move with breathtaking poetic elegance and unmatched tactical timing.",
      "Envisions computing as a creative art capable of composing complex science and sublime music."
    ].join(" "),
    [
      "In combat, she executes nested loop subroutines that accelerate her turn actions dramatically.",
      "Deploys analytical barrier threads that unravel incoming hostile spells into harmless threads.",
      "Under pressure, her composure track glows with a soft golden luminance as gears align perfectly.",
      "Solving algorithmic progression equations disrupts her intricate computational patterns.",
      "Defeating Ada Lovelace proves that true computing is an art of boundless human imagination."
    ].join(" ")
  ].join("\n\n"),

  asymptotic_executioner: [
    "A terrifying runtime executioner tasked with eliminating algorithms exceeding polynomial bounds.",
    "Wields a colossal Big-O scythe that executes non-terminating processes with single strokes.",
    "Inflicts factorial complexity debuffs that exponentially increase student turn action delay.",
    "Shrugs off weak attacks with asymptotic upper-bound shields that ignore minor damage values.",
    "Optimizing problem solutions to constant time complexity neutralizes its deadly executioner blade."
  ].join(" "),

  infinite_loop_harbinger: [
    "A catastrophic non-terminating while-true thread that has consumed entire server sectors.",
    "Traps the local battle timeline in an endless looping freeze that prevents student turn advance.",
    "Radiates severe CPU saturation heat that inflicts persistent core burn damage across the arena.",
    "Spawns unresponsive system threads that clog the combat lane and intercept player projectiles.",
    "Delivering a definitive break statement through correct arithmetic terminates the rogue process."
  ].join(" "),

  entropy_devourer: [
    "A ravenous cosmic entity spawned from thermodynamic noise, bit rot, and memory degradation.",
    "Feeds hungrily on student Action Value, converting clean calculations into radioactive waste.",
    "Inflicts deep bit-rot decay that permanently corrodes equipment durability throughout the run.",
    "Surrounds its shifting mass with chaotic entropy clouds that disperse incoming projectile beams.",
    "Pristine mathematical order starves the entity of entropic nourishment, forcing its retreat."
  ].join(" "),

  grand_compiler_archon: [
    "The colossal administrative monolith overseeing binary linking and machine code compilation.",
    "Optimizes out candidate tactical advantages through aggressive dead-code elimination strikes.",
    "Inflicts catastrophic link-error concussions whenever students commit syntax blunders.",
    "Fortifies its monumental bulk with impenetrable static library shields that deflect projectiles.",
    "Flawless calculation syntax compiles cleanly through its defenses, shattering the archon."
  ].join(" "),

  boss_turing: [
    [
      "The supreme founding father of modern computer science and theoretician of the Halting Problem.",
      "Commands the twentieth Nethercore threshold wielding the infinite tape of the Universal Machine.",
      "His digital glitch aura ripples with green matrix code streams and binary deciphering pulses.",
      "Reads and writes deterministic states across the combat timeline, anticipating player choices.",
      "His theoretical barrier can only be pierced by solutions that satisfy absolute undecidability."
    ].join(" "),
    [
      "Unleashes devastating Enigma matrix streams that test candidate endurance against raw computation.",
      "Summons Halting Oracle states that threaten to terminate student progress in a single calculation turn.",
      "When reaching desperation, his eight-layer composure meter pulses with emerald neon glitch waves.",
      "Forces scholars to resolve complex computability paradoxes while enduring relentless matrix fire.",
      "Shattering his universal tape composure demands the highest echelon of mathematical clarity."
    ].join(" "),
    [
      "His profound theoretical legacy broke wartime ciphers and laid the foundation for the digital era.",
      "Students who conquer his computational labyrinth earn the title of Grand Master of Theory.",
      "Leaves behind the Turing Enigma Core relic, granting mastery over timeline state permutations.",
      "Alan Turing bows with solemn scholastic dignity, welcoming the scholar into the pantheon of titans.",
      "His monumental genius remains an eternal inspiration for the limitless potential of human reason."
    ].join(" ")
  ].join("\n\n"),
};

// Validate sentence counts
let allValid = true;
for (const [id, lore] of Object.entries(loreData)) {
  const paras = lore.split("\n\n");
  const isMini = ["boss_pythagoras", "pop_quiz_terror", "department_chair", "boss_gauss", "boss_babbage", "boss_lovelace"].includes(id);
  const isBoss = ["boss_newton", "boss_tesla", "boss_turing", "boss_einstein"].includes(id);
  const expectedParas = isBoss ? 3 : isMini ? 2 : 1;
  
  if (paras.length !== expectedParas) {
    console.error(`FAIL: ${id} has ${paras.length} paragraphs, expected ${expectedParas}`);
    allValid = false;
  }
  
  paras.forEach((p, idx) => {
    // Count sentences by splitting on . followed by space or end
    const sentences = p.split(/\.\s+/).filter(s => s.trim().length > 0);
    if (sentences.length !== 5) {
      console.error(`FAIL: ${id} para ${idx + 1} has ${sentences.length} sentences, expected 5! Content: ${p}`);
      allValid = false;
    }
  });
}

if (allValid) {
  console.log("SUCCESS: All 44 lore entries strictly adhere to 5-sentences per paragraph!");
} else {
  process.exit(1);
}
