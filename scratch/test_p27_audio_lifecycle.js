const assert = require("assert");
const fs = require("fs");
const path = require("path");

const sfxSynthPath = path.join(__dirname, "../static/js/audio/sfx_synth.js");
const combatEnginePath = path.join(__dirname, "../static/js/combat_engine.js");
const globalJsPath = path.join(__dirname, "../static/js/global.js");

const sfxContent = fs.readFileSync(sfxSynthPath, "utf8");
const combatContent = fs.readFileSync(combatEnginePath, "utf8");
const globalContent = fs.readFileSync(globalJsPath, "utf8");

assert(
  sfxContent.includes("this.baseStepDuration = 0.125;"),
  "sfx_synth must initialize baseStepDuration = 0.125",
);
assert(
  sfxContent.includes("this.acceleratedStepDuration = 0.10417;"),
  "sfx_synth must initialize acceleratedStepDuration = 0.10417",
);
assert(
  sfxContent.includes("setAcceleratedBgmTempo()"),
  "sfx_synth must expose setAcceleratedBgmTempo()",
);
assert(
  sfxContent.includes("resetBgmTempo()"),
  "sfx_synth must expose resetBgmTempo()",
);
assert(
  sfxContent.includes("teardownAudioContext()"),
  "sfx_synth must expose teardownAudioContext()",
);
assert(
  sfxContent.includes("this.bgmStep % 16 === 0"),
  "sfx_synth must quantize step duration transitions to 16-step bar boundaries",
);

assert(
  combatContent.includes("checkAdaptiveBgmTempo()"),
  "combat_engine must implement checkAdaptiveBgmTempo()",
);
assert(
  combatContent.includes("this.onBgmTempoAccelerate"),
  "combat_engine must register onBgmTempoAccelerate option",
);
assert(
  combatContent.includes("this.onBgmTempoReset"),
  "combat_engine must register onBgmTempoReset option",
);
assert(
  combatContent.includes("this.isBgmAccelerated"),
  "combat_engine must track isBgmAccelerated flag",
);

assert(
  globalContent.includes("sfx.setAcceleratedBgmTempo()"),
  "global.js must wire onBgmTempoAccelerate to sfx.setAcceleratedBgmTempo()",
);
assert(
  globalContent.includes("sfx.resetBgmTempo()"),
  "global.js must wire onBgmTempoReset to sfx.resetBgmTempo()",
);
assert(
  globalContent.includes("sfx.teardownAudioContext()"),
  "global.js must invoke sfx.teardownAudioContext()",
);
assert(
  globalContent.includes("beforeunload"),
  "global.js must listen for beforeunload to tear down audio",
);
assert(
  globalContent.includes("pagehide"),
  "global.js must listen for pagehide to tear down audio",
);

class MockGainNode {
  constructor() {
    this.gain = {
      value: 1,
      setValueAtTime: () => {},
      linearRampToValueAtTime: () => {},
      exponentialRampToValueAtTime: () => {},
      cancelScheduledValues: () => {},
    };
    this.isDisconnected = false;
  }
  connect() {}
  disconnect() {
    this.isDisconnected = true;
  }
}

class MockBiquadFilterNode {
  constructor() {
    this.frequency = {
      value: 20000,
      setValueAtTime: () => {},
      linearRampToValueAtTime: () => {},
      exponentialRampToValueAtTime: () => {},
      cancelScheduledValues: () => {},
    };
    this.isDisconnected = false;
  }
  connect() {}
  disconnect() {
    this.isDisconnected = true;
  }
}

class MockAudioContext {
  constructor() {
    this.currentTime = 0;
    this.destination = {};
    this.state = "running";
    this.isClosed = false;
  }
  createGain() {
    return new MockGainNode();
  }
  createBiquadFilter() {
    return new MockBiquadFilterNode();
  }
  resume() {
    this.state = "running";
    return Promise.resolve();
  }
  close() {
    this.isClosed = true;
    this.state = "closed";
    return Promise.resolve();
  }
}

global.AudioContext = MockAudioContext;
global.window = { AudioContext: MockAudioContext };

const SfxSynth = require("../static/js/audio/sfx_synth.js");
const MathEngine = require("../static/js/math_engine.js");
const { CombatEngine } = require("../static/js/combat_engine.js");

{
  const sfx = new SfxSynth();
  assert.strictEqual(sfx.baseStepDuration, 0.125);
  assert.strictEqual(sfx.acceleratedStepDuration, 0.10417);
  assert.strictEqual(sfx.targetStepDuration, 0.125);
  assert.strictEqual(sfx.activeStepDuration, 0.125);

  sfx.setAcceleratedBgmTempo();
  assert.strictEqual(sfx.targetStepDuration, 0.10417);
  assert.strictEqual(sfx.activeStepDuration, 0.125);

  sfx.init();
  sfx.isBgmPlaying = true;
  sfx.bgmStep = 5;
  sfx.nextNoteTime = sfx.ctx.currentTime;
  sfx.scheduleBgmStep = () => {};

  sfx.scheduleNextNotes();
  assert.strictEqual(sfx.activeStepDuration, 0.125);

  sfx.bgmStep = 16;
  sfx.nextNoteTime = sfx.ctx.currentTime;
  sfx.scheduleNextNotes();
  assert.strictEqual(sfx.activeStepDuration, 0.10417);

  sfx.resetBgmTempo();
  assert.strictEqual(sfx.targetStepDuration, 0.125);
  assert.strictEqual(sfx.activeStepDuration, 0.125);

  const prevCtx = sfx.ctx;
  sfx.teardownAudioContext();
  assert.strictEqual(sfx.ctx, null);
  assert.strictEqual(sfx.masterGain, null);
  assert.strictEqual(sfx.bgmGain, null);
  assert.strictEqual(sfx.sfxGain, null);
  assert.strictEqual(sfx.bgmFilter, null);
  assert.strictEqual(sfx.isBgmPlaying, false);
  assert.strictEqual(prevCtx.isClosed, true);

  sfx.ensureReady();
  assert.notStrictEqual(sfx.ctx, null);
  assert.notStrictEqual(sfx.masterGain, null);
  assert.notStrictEqual(sfx.bgmGain, null);
  sfx.teardownAudioContext();
}

{
  let accelerateCalls = 0;
  let resetCalls = 0;

  const engine = new CombatEngine({
    major: "CRAMMER",
    mathEngine: new MathEngine(),
    isSync: true,
    onRoundTransition: (cb) => {},
    onBgmTempoAccelerate: () => {
      accelerateCalls++;
    },
    onBgmTempoReset: () => {
      resetCalls++;
    },
  });

  assert.strictEqual(engine.isBgmAccelerated, false);
  assert.strictEqual(accelerateCalls, 0);
  assert.strictEqual(resetCalls, 0);

  engine.player.maxHp = 100;
  engine.player.hp = 100;
  engine.enemy = {
    isBoss: false,
    isMiniBoss: false,
    isDesperate: false,
    maxHp: 100,
    hp: 100,
  };

  engine.checkAdaptiveBgmTempo();
  assert.strictEqual(engine.isBgmAccelerated, false);
  assert.strictEqual(accelerateCalls, 0);

  engine.player.hp = 25;
  engine.checkAdaptiveBgmTempo();
  assert.strictEqual(engine.isBgmAccelerated, true);
  assert.strictEqual(accelerateCalls, 1);

  engine.player.hp = 30;
  engine.checkAdaptiveBgmTempo();
  assert.strictEqual(engine.isBgmAccelerated, true);
  assert.strictEqual(resetCalls, 0);

  engine.player.hp = 35;
  engine.checkAdaptiveBgmTempo();
  assert.strictEqual(engine.isBgmAccelerated, false);
  assert.strictEqual(resetCalls, 1);

  engine.enemy.isBoss = true;
  engine.enemy.isDesperate = true;
  engine.checkAdaptiveBgmTempo();
  assert.strictEqual(engine.isBgmAccelerated, true);
  assert.strictEqual(accelerateCalls, 2);

  engine.advanceRound();
  assert.strictEqual(engine.isBgmAccelerated, false);
  assert.strictEqual(resetCalls, 2);

  engine.isBgmAccelerated = true;
  engine.handleVictory();
  assert.strictEqual(engine.isBgmAccelerated, false);
  assert.strictEqual(resetCalls, 4);

  engine.isBgmAccelerated = true;
  engine.handleDefeat();
  assert.strictEqual(engine.isBgmAccelerated, false);
  assert.strictEqual(resetCalls, 5);
}

console.log("P27 audio lifecycle test passed cleanly.");
