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

console.log("=== Test Suite P19: 27 Movesets, Visual Signatures & Audio Synthesis ===");

console.log("\n[Test 1] Verifying all 27 majors in CombatEngine initialization & stats...");
all27Majors.forEach((m) => {
  const eng = makeEngine(m);
  assert.strictEqual(eng.player.major, m, `Engine player major must match ${m}`);
  assert.ok(eng.player.maxHp > 0, `Major ${m} must have valid maxHp`);
  assert.ok(eng.player.atk > 0, `Major ${m} must have valid atk`);
  assert.ok(eng.player.spd > 0, `Major ${m} must have valid spd`);
});
console.log("All 27 majors initialize successfully with positive stats.");

console.log("\n[Test 2] Verifying EffectRegistry hooks & context mutation propagation (Guard #2)...");
const csEng = makeEngine("CS");
let capturedAttackData = null;
csEng.onPlayerAttackCast = (data) => {
  capturedAttackData = data;
};
csEng.handleCorrectAnswer({
  isFastSolve: true,
  answerTime: 1.2,
});
assert.ok(capturedAttackData !== null, "Attack cast callback must trigger on solve");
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
assert.strictEqual(cyberAttack.damageType, "TRUE", "Cyber fast solve must convert damageType to TRUE");

const quantEng = makeEngine("QUANT");
let quantAttack = null;
quantEng.onPlayerAttackCast = (data) => {
  quantAttack = data;
};
quantEng.handleCorrectAnswer({
  isFastSolve: true,
  answerTime: 1.0,
});
assert.strictEqual(quantAttack.damageType, "TRUE", "Quant fast solve must convert damageType to TRUE");
console.log("Context mutation propagation verified across test majors.");

console.log("\n[Test 3] Verifying ON_STAGGER_BREAK hook...");
const staggerEng = makeEngine("PHYS");
staggerEng.player.ownedPerks = ["thesis_singularity_bleed"];
staggerEng.enemy.statuses = [{ type: "BLEED", value: 10, duration: 2 }];
const initialEnemyHp = staggerEng.enemy.hp;
staggerEng.triggerStaggerBreak();
assert.ok(staggerEng.enemy.hp < initialEnemyHp, "Stagger break with thesis_singularity_bleed must detonate DoTs");
console.log("ON_STAGGER_BREAK hook verified.");

console.log("\n[Test 4] Verifying GeometryFactory.getAttackImpactSvg for all 27 majors in both stances...");
all27Majors.forEach((m) => {
  const rangedSvg = GeometryFactory.getAttackImpactSvg(m, false, false);
  assert.ok(typeof rangedSvg === "string" && rangedSvg.includes("<svg"), `Ranged SVG must be valid for ${m}`);
  assert.ok(rangedSvg.includes("major-impact-svg"), `Ranged SVG must include major-impact-svg class for ${m}`);

  const meleeSvg = GeometryFactory.getAttackImpactSvg(m, false, true);
  assert.ok(typeof meleeSvg === "string" && meleeSvg.includes("<svg"), `Melee SVG must be valid for ${m}`);
  assert.ok(meleeSvg.includes("major-impact-svg"), `Melee SVG must include major-impact-svg class for ${m}`);

  const critSvg = GeometryFactory.getAttackImpactSvg(m, true, true);
  assert.ok(typeof critSvg === "string" && critSvg.includes('width="140"'), `Crit SVG must use enlarged bounds for ${m}`);

  const particleSvg = GeometryFactory.getSignatureParticleSvg(m);
  assert.ok(typeof particleSvg === "string" && particleSvg.includes("<svg"), `Particle SVG must be valid for ${m}`);
});
console.log("GeometryFactory attack impact SVG verified for all 27 majors in melee, ranged, and crit modes.");

console.log("\n[Test 5] Verifying Audio Synthesis node cleanup & family routing (Guard #1)...");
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
assert.ok(typeof safeOsc.osc.onended === "function", "Safe oscillator has onended cleanup handler");

all27Majors.forEach((m) => {
  assert.doesNotThrow(() => {
    sfx.playSpellCast(m, false, false);
    sfx.playSpellCast(m, true, true);
  }, `playSpellCast must execute without error for ${m}`);
});
console.log("Audio synthesis verified across all 27 majors with onended cleanup guards.");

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
assert.ok(battleCss.includes(".major-impact-svg"), "battle.css must define .major-impact-svg");
assert.ok(battleCss.includes("body.anim-off .major-impact-svg"), "battle.css must suppress .major-impact-svg under anim-off");
assert.ok(battleCss.includes("body.vfx-off .major-impact-svg"), "battle.css must suppress .major-impact-svg under vfx-off");
console.log("battle.css verified for all 27 class visual signatures and accessibility overrides.");

console.log("\n[Test 7] Verifying codex.html metadata (signatureMove, damageProfile, tacticalTips)...");
const codexHtml = fs.readFileSync("templates/codex.html", "utf8");
const profMatch = codexHtml.match(/const majorProfiles = \{([\s\S]*?)\n\s{2}\};/);
assert.ok(profMatch, "codex.html must define majorProfiles object");

all27Majors.forEach((m) => {
  const blockRegex = new RegExp(`${m}:\\s*\\{([\\s\\S]*?)\\},`);
  const mBlock = codexHtml.match(blockRegex);
  assert.ok(mBlock, `codex.html majorProfiles must contain ${m}`);
  const blockText = mBlock[1];
  assert.ok(blockText.includes("signatureMove:"), `${m} must specify signatureMove`);
  assert.ok(blockText.includes("damageProfile:"), `${m} must specify damageProfile`);
  assert.ok(blockText.includes("tacticalTips:"), `${m} must specify tacticalTips`);
});
assert.ok(codexHtml.includes("SIGNATURE MOVE"), "codex.html must display SIGNATURE MOVE");
assert.ok(codexHtml.includes("DAMAGE PROFILE"), "codex.html must display DAMAGE PROFILE");
assert.ok(codexHtml.includes("TACTICAL TIPS"), "codex.html must display TACTICAL TIPS");
console.log("Codex metadata verified for all 27 academic disciplines.");

console.log("\n[Test 8] Verifying global.js pause modal and particle suppression...");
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

console.log("\nALL P19 MOVESET, VISUAL, AND AUDIO TESTS PASSED PERFECTLY!");
