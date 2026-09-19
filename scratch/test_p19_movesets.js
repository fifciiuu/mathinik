const assert = require("assert");
const fs = require("fs");
const path = require("path");

const CombatEngine = require("../static/js/combat_engine.js");
const {
  PERKS_CATALOG,
  PERK_SETS,
  PerkDraftingManager,
} = require("../static/js/data/perks_catalog.js");
global.PERKS_CATALOG = PERKS_CATALOG;
global.PERK_SETS = PERK_SETS;
global.PerkDraftingManager = PerkDraftingManager;

const GeometryFactory = require("../static/js/render/geometry_factory.js");
global.GeometryFactory = GeometryFactory;

const all27Majors = [
  "CRAMMER",
  "CS",
  "ENG",
  "ACCT",
  "PHYS",
  "MED",
  "ARCH",
  "PHIL",
  "CHEM",
  "CIVIL",
  "CRIM",
  "KINES",
  "CHEF",
  "ARCHAE",
  "FINE_ARTS",
  "DENT",
  "AGRI",
  "GEO",
  "BIOCHEM",
  "DATA_SCI",
  "ROBOTICS",
  "ASTRO",
  "NEURO",
  "MATERIALS",
  "CYBER",
  "FORENSICS",
  "QUANT",
];

function makeEngine(major) {
  const eng = new CombatEngine({
    major: major || "CS",
    playerName: "P19Tester",
    isSync: true,
    mathEngine: {
      generateProblem: () => ({ prompt: "2+2", correctAnswer: 4 }),
    },
  });
  eng.startBattle("slacker_jock");
  if (eng.enemy) {
    eng.enemy.hp = 99999;
    eng.enemy.currentHp = 99999;
    eng.enemy.maxHp = 99999;
  }
  return eng;
}

console.log(
  "=== Test Suite P19: 27 Movesets, Visual Signatures & Audio Synthesis ===",
);

console.log(
  "\n[Test 1] Verifying all 27 majors in CombatEngine initialization & stats...",
);
all27Majors.forEach((m) => {
  const eng = makeEngine(m);
  assert.strictEqual(
    eng.player.major,
    m,
    `Engine player major must match ${m}`,
  );
  assert.ok(eng.player.maxHp > 0, `Major ${m} must have valid maxHp`);
  assert.ok(eng.player.atk > 0, `Major ${m} must have valid atk`);
  assert.ok(eng.player.spd > 0, `Major ${m} must have valid spd`);
});
console.log("All 27 majors initialize successfully with positive stats.");

console.log(
  "\n[Test 2] Verifying EffectRegistry hooks & context mutation propagation (Guard #2)...",
);
const csEng = makeEngine("CS");
let capturedAttackData = null;
csEng.onPlayerAttackCast = (data) => {
  capturedAttackData = data;
};
csEng.handleCorrectAnswer({
  isFastSolve: true,
  answerTime: 1.2,
});
assert.ok(
  capturedAttackData !== null,
  "Attack cast callback must trigger on solve",
);
assert.ok(capturedAttackData.damage > 0, "Damage must be positive");

const astroEng = makeEngine("ASTRO");
let astroAttack = null;
astroEng.onPlayerAttackCast = (data) => {
  astroAttack = data;
};
astroEng.handleCorrectAnswer({
  isFastSolve: true,
  answerTime: 1.0,
});
assert.ok(astroAttack !== null, "Astro attack cast triggered");
assert.ok(astroAttack.damage > 0, "Astro dealt critical solve damage");

const cyberEng = makeEngine("CYBER");
let cyberAttack = null;
cyberEng.onPlayerAttackCast = (data) => {
  cyberAttack = data;
};
cyberEng.handleCorrectAnswer({
  isFastSolve: true,
  answerTime: 1.0,
});
assert.strictEqual(
  cyberAttack.damageType,
  "TRUE",
  "Cyber fast solve must convert damageType to TRUE",
);

const quantEng = makeEngine("QUANT");
let quantAttack = null;
quantEng.onPlayerAttackCast = (data) => {
  quantAttack = data;
};
quantEng.handleCorrectAnswer({
  isFastSolve: true,
  answerTime: 1.0,
});
assert.strictEqual(
  quantAttack.damageType,
  "TRUE",
  "Quant fast solve must convert damageType to TRUE",
);
console.log("Context mutation propagation verified across test majors.");

console.log("\n[Test 3] Verifying ON_STAGGER_BREAK hook...");
const staggerEng = makeEngine("PHYS");
staggerEng.player.ownedPerks = ["thesis_singularity_bleed"];
staggerEng.enemy.statuses = [{ type: "BLEED", value: 10, duration: 2 }];
const initialEnemyHp = staggerEng.enemy.hp;
staggerEng.triggerStaggerBreak();
assert.ok(
  staggerEng.enemy.hp < initialEnemyHp,
  "Stagger break with thesis_singularity_bleed must detonate DoTs",
);
console.log("ON_STAGGER_BREAK hook verified.");

console.log(
  "\n[Test 4] Verifying GeometryFactory.getAttackImpactSvg for all 27 majors in both stances...",
);
all27Majors.forEach((m) => {
  const rangedSvg = GeometryFactory.getAttackImpactSvg(m, false, false);
  assert.ok(
    typeof rangedSvg === "string" && rangedSvg.includes("<svg"),
    `Ranged SVG must be valid for ${m}`,
  );
  assert.ok(
    rangedSvg.includes("major-impact-svg"),
    `Ranged SVG must include major-impact-svg class for ${m}`,
  );

  const meleeSvg = GeometryFactory.getAttackImpactSvg(m, false, true);
  assert.ok(
    typeof meleeSvg === "string" && meleeSvg.includes("<svg"),
    `Melee SVG must be valid for ${m}`,
  );
  assert.ok(
    meleeSvg.includes("major-impact-svg"),
    `Melee SVG must include major-impact-svg class for ${m}`,
  );

  const critSvg = GeometryFactory.getAttackImpactSvg(m, true, true);
  assert.ok(
    typeof critSvg === "string" && critSvg.includes('width="140"'),
    `Crit SVG must use enlarged bounds for ${m}`,
  );

  const particleSvg = GeometryFactory.getSignatureParticleSvg(m);
  assert.ok(
    typeof particleSvg === "string" && particleSvg.includes("<svg"),
    `Particle SVG must be valid for ${m}`,
  );
});
console.log(
  "GeometryFactory attack impact SVG verified for all 27 majors in melee, ranged, and crit modes.",
);

console.log(
  "\n[Test 5] Verifying Audio Synthesis node cleanup & family routing (Guard #1)...",
);
class MockAudioParam {
  constructor(val = 0) {
    this.value = val;
  }
  setValueAtTime() {}
  linearRampToValueAtTime() {}
  exponentialRampToValueAtTime() {}
}

class MockAudioNode {
  constructor() {
    this.connectedTo = [];
    this.disconnected = false;
  }
  connect(dest) {
    this.connectedTo.push(dest);
  }
  disconnect() {
    this.disconnected = true;
  }
}

class MockGainNode extends MockAudioNode {
  constructor() {
    super();
    this.gain = new MockAudioParam(1);
  }
}

class MockOscillatorNode extends MockAudioNode {
  constructor() {
    super();
    this.frequency = new MockAudioParam(440);
    this.type = "sine";
    this.started = false;
    this.stopped = false;
    this.onended = null;
  }
  start() {
    this.started = true;
  }
  stop() {
    this.stopped = true;
    if (this.onended) {
      setTimeout(() => this.onended(), 1);
    }
  }
}

class MockAudioContext {
  constructor() {
    this.currentTime = 0;
    this.state = "running";
    this.destination = new MockAudioNode();
  }
  createGain() {
    return new MockGainNode();
  }
  createOscillator() {
    return new MockOscillatorNode();
  }
  createBuffer() {
    return {
      getChannelData: () => new Float32Array(4096),
    };
  }
  createBufferSource() {
    const src = new MockAudioNode();
    src.buffer = null;
    src.playbackRate = new MockAudioParam(1);
    src.start = () => {};
    src.stop = () => {};
    return src;
  }
  createBiquadFilter() {
    const f = new MockAudioNode();
    f.frequency = new MockAudioParam(1000);
    f.Q = new MockAudioParam(1);
    f.type = "lowpass";
    return f;
  }
  resume() {
    return Promise.resolve();
  }
}

global.window = global.window || {};
global.window.AudioContext = MockAudioContext;
global.window.webkitAudioContext = MockAudioContext;
global.AudioContext = MockAudioContext;

const sfxModule = require("../static/js/audio/sfx_synth.js");
const sfx = new sfxModule();
sfx.init();

assert.ok(sfx.ctx !== null, "AudioContext initialized");

const safeOsc = sfx.createSafeOsc("sine", 440, 0, 0.1, 0.5, sfx.masterGain);
assert.ok(safeOsc.osc.started, "Safe oscillator started");
assert.ok(safeOsc.osc.stopped, "Safe oscillator scheduled stop");
assert.ok(
  typeof safeOsc.osc.onended === "function",
  "Safe oscillator has onended cleanup handler",
);

all27Majors.forEach((m) => {
  assert.doesNotThrow(() => {
    sfx.playSpellCast(m, false, false);
    sfx.playSpellCast(m, true, true);
  }, `playSpellCast must execute without error for ${m}`);
});
console.log(
  "Audio synthesis verified across all 27 majors with onended cleanup guards.",
);

console.log("\n[Test 6] Verifying battle.css classes for all 27 majors...");
const battleCss = fs.readFileSync("static/css/battle.css", "utf8");
all27Majors.forEach((m) => {
  const low = m.toLowerCase();
  assert.ok(
    battleCss.includes(`.melee-strike-fx.strike-${low}`),
    `battle.css must define .melee-strike-fx.strike-${low}`,
  );
  assert.ok(
    battleCss.includes(`.spell-${low}`),
    `battle.css must define .spell-${low}`,
  );
  assert.ok(
    battleCss.includes(`.projectile-charge-tip.charge-${low}`),
    `battle.css must define .projectile-charge-tip.charge-${low}`,
  );
});
assert.ok(
  battleCss.includes(".major-impact-svg"),
  "battle.css must define .major-impact-svg",
);
assert.ok(
  battleCss.includes("body.anim-off .major-impact-svg"),
  "battle.css must suppress .major-impact-svg under anim-off",
);
assert.ok(
  battleCss.includes("body.vfx-off .major-impact-svg"),
  "battle.css must suppress .major-impact-svg under vfx-off",
);
console.log(
  "battle.css verified for all 27 class visual signatures and accessibility overrides.",
);

console.log(
  "\n[Test 7] Verifying codex.html metadata (signatureMove, damageProfile, tacticalTips)...",
);
const codexHtml = fs.readFileSync("templates/codex.html", "utf8");
const profMatch = codexHtml.match(
  /const majorProfiles = \{([\s\S]*?)\n\s{2}\};/,
);
assert.ok(profMatch, "codex.html must define majorProfiles object");

all27Majors.forEach((m) => {
  const blockRegex = new RegExp(`${m}:\\s*\\{([\\s\\S]*?)\\},`);
  const mBlock = codexHtml.match(blockRegex);
  assert.ok(mBlock, `codex.html majorProfiles must contain ${m}`);
  const blockText = mBlock[1];
  assert.ok(
    blockText.includes("signatureMove:"),
    `${m} must specify signatureMove`,
  );
  assert.ok(
    blockText.includes("damageProfile:"),
    `${m} must specify damageProfile`,
  );
  assert.ok(
    blockText.includes("tacticalTips:"),
    `${m} must specify tacticalTips`,
  );
});
assert.ok(
  codexHtml.includes("SIGNATURE MOVE"),
  "codex.html must display SIGNATURE MOVE",
);
assert.ok(
  codexHtml.includes("DAMAGE PROFILE"),
  "codex.html must display DAMAGE PROFILE",
);
assert.ok(
  codexHtml.includes("TACTICAL TIPS"),
  "codex.html must display TACTICAL TIPS",
);
console.log("Codex metadata verified for all 27 academic disciplines.");

console.log(
  "\n[Test 8] Verifying global.js pause modal and particle suppression...",
);
const globalJs = fs.readFileSync("static/js/global.js", "utf8");
const hybridList = [
  "BIOCHEM",
  "DATA_SCI",
  "ROBOTICS",
  "ASTRO",
  "NEURO",
  "MATERIALS",
  "CYBER",
  "FORENSICS",
  "QUANT",
];
hybridList.forEach((hm) => {
  assert.ok(
    globalJs.includes(`major === "${hm}"`),
    `global.js renderPauseModal must handle ${hm}`,
  );
});
assert.ok(
  globalJs.includes('document.body.classList.contains("vfx-off")'),
  "global.js must contain vfx-off check",
);
assert.ok(
  globalJs.includes('document.body.classList.contains("anim-off")'),
  "global.js must contain anim-off check",
);
console.log("global.js pause modal and particle suppression verified.");

console.log(
  "\n[Test 9] Verifying procedural hybrid cadence anti-stutter state machine...",
);
const hybridClasses = [
  "BIOCHEM",
  "DATA_SCI",
  "ROBOTICS",
  "ASTRO",
  "NEURO",
  "MATERIALS",
  "CYBER",
  "FORENSICS",
  "QUANT",
];

hybridClasses.forEach((hm) => {
  const rawEng = new CombatEngine({ major: hm });
  assert.ok(
    Array.isArray(rawEng.player.stanceHistory),
    `Player stanceHistory must be array for ${hm}`,
  );
  assert.strictEqual(
    rawEng.player.stanceHistory.length,
    1,
    `Player stanceHistory must be seeded with 1 initial stance on init for ${hm}`,
  );
  assert.strictEqual(
    rawEng.player.stanceHistory[0],
    rawEng.player.activeAttackStyle,
    `Seeded stance must match activeAttackStyle for ${hm}`,
  );

  const eng = makeEngine(hm);
  assert.strictEqual(
    eng.player.stanceHistory.length,
    2,
    `After startBattle, stanceHistory must have 2 entries for ${hm}`,
  );

  let singleRepeatsFound = 0;
  for (let i = 0; i < 100; i++) {
    const rolled = eng.rollProceduralStance();
    assert.ok(
      rolled === "MELEE" || rolled === "RANGED",
      `Rolled stance must be MELEE or RANGED`,
    );
    const hist = eng.player.stanceHistory;
    const len = hist.length;
    if (len >= 3) {
      const last3 = [hist[len - 3], hist[len - 2], hist[len - 1]];
      assert.ok(
        !(
          last3[0] === "RANGED" &&
          last3[1] === "RANGED" &&
          last3[2] === "RANGED"
        ),
        `Forbidden triple R-R-R detected in ${hm}`,
      );
      assert.ok(
        !(last3[0] === "MELEE" && last3[1] === "MELEE" && last3[2] === "MELEE"),
        `Forbidden triple M-M-M detected in ${hm}`,
      );
    }
    if (len >= 4) {
      const last4 = [
        hist[len - 4],
        hist[len - 3],
        hist[len - 2],
        hist[len - 1],
      ];
      assert.ok(
        !(
          last4[0] === "RANGED" &&
          last4[1] === "RANGED" &&
          last4[2] === "MELEE" &&
          last4[3] === "MELEE"
        ),
        `Forbidden consecutive double R-R-M-M detected in ${hm}`,
      );
      assert.ok(
        !(
          last4[0] === "MELEE" &&
          last4[1] === "MELEE" &&
          last4[2] === "RANGED" &&
          last4[3] === "RANGED"
        ),
        `Forbidden consecutive double M-M-R-R detected in ${hm}`,
      );
    }
    if (len >= 2 && hist[len - 1] === hist[len - 2]) {
      singleRepeatsFound++;
    }
  }
  assert.ok(
    singleRepeatsFound > 0,
    `Single repeats must be allowed and observed over 100 rolls for ${hm}`,
  );
});
console.log("Anti-stutter state machine verified across all 9 hybrid majors.");

console.log(
  "\n[Test 10] Verifying 64-Enemy intent catalog rotation validation...",
);
const enemiesModule = require("../static/js/data/enemies_catalog.js");
const catalog = enemiesModule.ENEMIES_CATALOG || enemiesModule;
assert.ok(catalog && typeof catalog === "object", "ENEMIES_CATALOG must exist");

const minibossKeys = [
  "boss_pythagoras",
  "boss_babbage",
  "boss_gauss",
  "boss_lovelace",
  "boss_descartes",
  "boss_shannon",
];
const majorBossKeys = [
  "boss_newton",
  "boss_tesla",
  "boss_euler",
  "boss_neumann",
  "boss_einstein",
  "boss_turing",
];

let commonCount = 0;
for (const [key, enemy] of Object.entries(catalog)) {
  assert.ok(
    Array.isArray(enemy.intents),
    `Enemy ${key} must have intents array`,
  );
  if (minibossKeys.includes(key)) {
    assert.strictEqual(
      enemy.intents.length,
      3,
      `Miniboss ${key} must have exactly 3 intents`,
    );
    const dmgTypes = new Set();
    enemy.intents.forEach((it) => {
      if (it.damageType) dmgTypes.add(it.damageType);
      assert.notStrictEqual(
        it.damageType,
        "TRUE",
        `Miniboss ${key} must not have TRUE damage`,
      );
    });
    assert.ok(
      dmgTypes.size <= 2,
      `Miniboss ${key} must have at most 2 damage types, found ${dmgTypes.size}`,
    );
  } else if (majorBossKeys.includes(key)) {
    assert.ok(
      enemy.intents.length >= 3 && enemy.intents.length <= 4,
      `Major boss ${key} must have 3-4 intents, found ${enemy.intents.length}`,
    );
    const hasUlt = enemy.intents.some(
      (it) => it.isUltimate === true && it.undodgeable === true,
    );
    assert.ok(
      hasUlt,
      `Major boss ${key} must have telegraphed undodgeable ultimate`,
    );
    const dmgTypes = new Set();
    enemy.intents.forEach((it) => {
      if (it.damageType) dmgTypes.add(it.damageType);
    });
    assert.ok(
      dmgTypes.size <= 3,
      `Major boss ${key} must have at most 3 damage types, found ${dmgTypes.size}`,
    );
  } else {
    commonCount++;
    assert.strictEqual(
      enemy.intents.length,
      2,
      `Common enemy ${key} must have exactly 2 intents`,
    );
    enemy.intents.forEach((it) => {
      assert.ok(
        it.attackStyle === "MELEE" || it.attackStyle === "RANGED",
        `Common enemy ${key} intent must specify attackStyle`,
      );
      assert.ok(
        it.damageType,
        `Common enemy ${key} intent must specify damageType`,
      );
    });
  }
}
assert.strictEqual(commonCount, 52, `Must validate exactly 52 common enemies`);

const einstein = catalog.boss_einstein;
assert.strictEqual(einstein.intents.length, 4, "Einstein must have 4 intents");
assert.strictEqual(
  einstein.intents[0].hits,
  3,
  "Einstein turn 1 must have 3 hits",
);
assert.deepStrictEqual(
  einstein.intents[0].damageDistribution,
  [0.25, 0.25, 0.5],
  "Einstein turn 1 must distribute 25/25/50%",
);
assert.strictEqual(
  einstein.intents[0].damageType,
  "PHYSICAL",
  "Einstein turn 1 must be PHYSICAL",
);
assert.strictEqual(
  einstein.intents[1].damageType,
  "MAGIC",
  "Einstein turn 2 must be MAGIC",
);
assert.ok(
  (einstein.intents[2].shield > 0 || einstein.intents[2].shieldGain > 0) &&
    einstein.intents[2].value > 0,
  "Einstein turn 3 must deal damage and gain shield",
);
assert.strictEqual(
  einstein.intents[3].damageType,
  "TRUE",
  "Einstein turn 4 must be TRUE damage",
);
assert.strictEqual(
  einstein.intents[3].isUltimate,
  true,
  "Einstein turn 4 must be ultimate",
);
assert.strictEqual(
  einstein.intents[3].undodgeable,
  true,
  "Einstein turn 4 must be undodgeable",
);
console.log("64-Enemy intent catalog rotation validated successfully.");

console.log(
  "\n[Test 11] Verifying undodgeable boss ultimates and evasion bypass...",
);
const ultEng = makeEngine("CS");
ultEng.player.agi = 99999;
ultEng.enemy = {
  name: "Titan",
  hp: 500,
  maxHp: 500,
  currentHp: 500,
  shield: 0,
  statuses: [],
  currentIntent: {
    label: "Singularity",
    type: "ATTACK",
    value: 50,
    damageType: "TRUE",
    isUltimate: true,
    undodgeable: true,
  },
};
const prevPlayerHp = ultEng.player.hp;
ultEng.resolveEnemyIntent(ultEng.enemy.currentIntent);
assert.strictEqual(
  ultEng.player.hp,
  prevPlayerHp - 50,
  "Undodgeable ultimate must bypass high AGI evasion and deal exact damage",
);
console.log("Undodgeable ultimate evasion bypass verified.");

console.log("\n[Test 12] Verifying multi-hit pipeline and overkill clamp...");
const crammerEng = makeEngine("CRAMMER");
let multiHitCast = null;
crammerEng.onPlayerAttackCast = (data) => {
  multiHitCast = data;
};
crammerEng.handleCorrectAnswer({ isFastSolve: true, answerTime: 1.0 });
assert.ok(multiHitCast !== null, "Crammer multi-hit cast triggered");
assert.strictEqual(multiHitCast.hits, 3, "Crammer must have 3 hits");
assert.deepStrictEqual(
  multiHitCast.damageDistribution,
  [0.3, 0.3, 0.4],
  "Crammer must distribute 30/30/40%",
);

const artEng = makeEngine("FINE_ARTS");
let artCast = null;
artEng.onPlayerAttackCast = (data) => {
  artCast = data;
};
artEng.handleCorrectAnswer({ isFastSolve: true, answerTime: 1.0 });
assert.strictEqual(artCast.hits, 4, "Fine Arts must have 4 hits");

const cyberEngMelee = makeEngine("CYBER");
cyberEngMelee.player.currentWeapon = "cyber_zero_day_shank";
cyberEngMelee.player.activeAttackStyle = "MELEE";
let cyberMeleeCast = null;
cyberEngMelee.onPlayerAttackCast = (data) => {
  cyberMeleeCast = data;
};
cyberEngMelee.handleCorrectAnswer({ isFastSolve: true, answerTime: 1.0 });
assert.strictEqual(cyberMeleeCast.hits, 3, "Cyber melee must have 3 hits");

const overkillEng = makeEngine("CRAMMER");
overkillEng.enemy.hp = 2;
overkillEng.enemy.currentHp = 2;
overkillEng.enemy.agi = 99999;
overkillEng.handleCorrectAnswer({ isFastSolve: true, answerTime: 1.0 });
assert.strictEqual(
  overkillEng.enemy.hp,
  0,
  "Overkill damage must clamp HP strictly at 0 without negative overflow",
);
console.log("Multi-hit pipeline and overkill clamp verified.");

console.log(
  "\n[Test 13] Verifying player defensive mitigation cap (Guard against immunity)...",
);
const defEng = makeEngine("ENG");
defEng.player.def = 999999;
defEng.player.res = 999999;
defEng.player.hp = 100;
defEng.player.shield = 0;
defEng.applyDamageTo(defEng.player, 100, "PHYSICAL", { pen: 0 });
assert.strictEqual(
  defEng.player.hp,
  75,
  "Max mitigation is 75%, player must take at least 25% damage (25 dmg)",
);
console.log(
  "Player defensive mitigation cap verified (25% floor / 75% max reduction).",
);

console.log(
  "\n[Test 14] Verifying Guard #1 — Input Lockout & Turn Resolving...",
);
const lockoutEng = makeEngine("CS");
assert.strictEqual(
  lockoutEng.isTurnResolving,
  false,
  "Initial isTurnResolving must be false",
);
lockoutEng.handleCorrectAnswer({ isFastSolve: true, answerTime: 1.0 });
assert.strictEqual(
  lockoutEng.isTurnResolving,
  false,
  "In sync mode, finishPlayerTurn resets isTurnResolving to false",
);
lockoutEng.executeEnemyTurn();
assert.strictEqual(
  lockoutEng.isTurnResolving,
  false,
  "In sync mode, finishEnemyTurn resets isTurnResolving to false",
);
console.log("Input lockout & turn resolving flag verified.");

console.log(
  "\n[Test 15] Verifying Guard #2 — Stagger break disrupts boss ultimate...",
);
const breakEng = makeEngine("CS");
breakEng.enemy = {
  name: "Einstein",
  hp: 200,
  maxHp: 200,
  currentHp: 200,
  composure: 1,
  maxComposure: 1,
  shield: 0,
  intentIndex: 3,
  currentIntent: {
    label: "Singularity Collapse",
    isUltimate: true,
    undodgeable: true,
  },
  statuses: [],
};
breakEng.triggerStaggerBreak();
assert.strictEqual(
  breakEng.enemy.currentIntent,
  null,
  "Stagger break must clear pending ultimate intent",
);
assert.strictEqual(
  breakEng.enemy.intentIndex,
  0,
  "Stagger break must reset intentIndex to 0",
);
assert.strictEqual(
  breakEng.enemy.resetIntentLoopOnRecovery,
  true,
  "Stagger break must set resetIntentLoopOnRecovery flag",
);
console.log("Boss ultimate Stagger disruption verified.");

console.log(
  "\n[Test 16] Verifying Guard #4 — Pointer Events Guard on Impact Flash...",
);
const cssContent = fs.readFileSync("static/css/battle.css", "utf8");
assert.ok(
  cssContent.includes(".stage-impact-flash.ultimate-impact-frame"),
  "battle.css must define .stage-impact-flash.ultimate-impact-frame",
);
const ultFrameMatch = cssContent.match(
  /\.stage-impact-flash\.ultimate-impact-frame\s*\{([\s\S]*?)\}/,
);
assert.ok(
  ultFrameMatch,
  "Must find .stage-impact-flash.ultimate-impact-frame rule block",
);
assert.ok(
  ultFrameMatch[1].includes("pointer-events: none !important"),
  "Ultimate impact frame must enforce pointer-events: none !important",
);
console.log("Pointer events guard on ultimate impact flash verified.");

console.log(
  "\nALL P19 MOVESET, VISUAL, AUDIO, AND MECHANICAL CORE TESTS PASSED PERFECTLY!",
);
process.exit(0);

