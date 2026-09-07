class SfxSynth {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.bgmGain = null;
    this.isMuted = false;
    this.volume = 0.5;
    this.isBgmPlaying = false;
    this.bgmTimer = null;
    this.bgmStep = 0;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      return;
    }
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      return;
    }
    this.ctx = new AudioContextClass();
    this.masterGain = this.ctx.createGain();
    const targetGain = this.isMuted ? 0 : this.volume * 0.4;
    this.masterGain.gain.setValueAtTime(targetGain, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);

    this.bgmGain = this.ctx.createGain();
    this.bgmGain.gain.setValueAtTime(0.22, this.ctx.currentTime);
    this.bgmGain.connect(this.masterGain);
  }

  ensureReady() {
    if (!this.ctx) {
      this.init();
    } else if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
    if (this.masterGain && this.ctx) {
      const targetGain = this.isMuted ? 0 : this.volume * 0.4;
      this.masterGain.gain.setValueAtTime(targetGain, this.ctx.currentTime);
    }
  }

  setMuted(muted) {
    this.isMuted = !!muted;
    if (this.masterGain && this.ctx) {
      const targetGain = this.isMuted ? 0 : (this.volume || 0.5) * 0.4;
      this.masterGain.gain.setValueAtTime(targetGain, this.ctx.currentTime);
    }
  }

  playKeyClick() {
    if (this.isMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const t = this.ctx.currentTime;

    osc.type = "triangle";
    osc.frequency.setValueAtTime(800, t);
    osc.frequency.exponentialRampToValueAtTime(300, t + 0.03);

    gain.gain.setValueAtTime(0.12, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.03);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.03);
  }

  playCorrect(combo = 1) {
    if (this.isMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const baseFreq = 440;
    const semitones = Math.min(24, Math.max(0, combo - 1));
    const targetFreq = baseFreq * Math.pow(2, semitones / 12);

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(targetFreq, t);
    osc.frequency.exponentialRampToValueAtTime(targetFreq * 1.5, t + 0.12);

    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.16);
  }

  playFastSolve() {
    if (this.isMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const freqs = [523.25, 659.25, 783.99, 1046.5];

    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const noteTime = t + idx * 0.045;

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, noteTime);

      gain.gain.setValueAtTime(0.18, noteTime);
      gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.28);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(noteTime);
      osc.stop(noteTime + 0.28);
    });
  }

  playWrong() {
    if (this.isMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.exponentialRampToValueAtTime(80, t + 0.22);

    gain.gain.setValueAtTime(0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.25);
  }

  playBlunder() {
    if (this.isMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(320, t);
    osc.frequency.exponentialRampToValueAtTime(70, t + 0.35);

    gain.gain.setValueAtTime(0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.38);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.38);

    const popOsc = this.ctx.createOscillator();
    const popGain = this.ctx.createGain();
    popOsc.type = "square";
    popOsc.frequency.setValueAtTime(120, t + 0.15);
    popOsc.frequency.exponentialRampToValueAtTime(40, t + 0.28);
    popGain.gain.setValueAtTime(0.2, t + 0.15);
    popGain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
    popOsc.connect(popGain);
    popGain.connect(this.masterGain);
    popOsc.start(t + 0.15);
    popOsc.stop(t + 0.3);
  }

  playSpikeWarning() {
    if (this.isMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(65, t);
    osc.frequency.linearRampToValueAtTime(95, t + 0.2);
    osc.frequency.linearRampToValueAtTime(55, t + 0.45);

    gain.gain.setValueAtTime(0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.5);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.5);
  }

  playEnemyAttack() {
    if (this.isMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "square";
    osc.frequency.setValueAtTime(180, t);
    osc.frequency.exponentialRampToValueAtTime(40, t + 0.18);

    gain.gain.setValueAtTime(0.3, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.2);
  }

  playPlayerHurt() {
    if (this.isMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(220, t);
    osc.frequency.exponentialRampToValueAtTime(70, t + 0.25);

    gain.gain.setValueAtTime(0.28, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.25);
  }

  playDodge() {
    if (this.isMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(300, t);
    osc.frequency.exponentialRampToValueAtTime(1200, t + 0.15);

    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.18);
  }

  playVictory() {
    if (this.isMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const notes = [
      { f: 523.25, d: 0.12 },
      { f: 659.25, d: 0.12 },
      { f: 783.99, d: 0.12 },
      { f: 1046.5, d: 0.35 },
    ];

    let cursor = 0;
    notes.forEach((note) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const st = t + cursor;

      osc.type = "triangle";
      osc.frequency.setValueAtTime(note.f, st);

      gain.gain.setValueAtTime(0.22, st);
      gain.gain.exponentialRampToValueAtTime(0.001, st + note.d);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(st);
      osc.stop(st + note.d);

      cursor += note.d * 0.85;
    });
  }

  playDefeat() {
    if (this.isMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const notes = [
      { f: 440, d: 0.2 },
      { f: 415.3, d: 0.2 },
      { f: 392, d: 0.25 },
      { f: 349.23, d: 0.45 },
    ];

    let cursor = 0;
    notes.forEach((note) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const st = t + cursor;

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(note.f, st);

      gain.gain.setValueAtTime(0.2, st);
      gain.gain.exponentialRampToValueAtTime(0.001, st + note.d);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(st);
      osc.stop(st + note.d);

      cursor += note.d * 0.9;
    });
  }

  playDraftSelect() {
    if (this.isMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(587.33, t);
    osc.frequency.exponentialRampToValueAtTime(880, t + 0.15);

    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.18);
  }

  playTypewriterTick() {
    if (this.isMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(1200, t);
    osc.frequency.exponentialRampToValueAtTime(400, t + 0.015);

    gain.gain.setValueAtTime(0.04, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.015);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.015);
  }

  playSpellCast(major = "CRAMMER", isCrit = false) {
    if (this.isMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    if (major === "CS") {
      osc.type = "square";
      osc.frequency.setValueAtTime(440, t);
      osc.frequency.exponentialRampToValueAtTime(1760, t + 0.14);
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.16);
    } else if (major === "ENG") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(180, t);
      osc.frequency.exponentialRampToValueAtTime(55, t + 0.22);
      gain.gain.setValueAtTime(0.3, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.24);
    } else if (major === "ACCT") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(659.25, t);
      osc.frequency.setValueAtTime(987.77, t + 0.06);
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.2);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(330, t);
      osc.frequency.exponentialRampToValueAtTime(880, t + 0.18);
      gain.gain.setValueAtTime(0.2, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.2);
    }

    if (isCrit) {
      const critOsc = this.ctx.createOscillator();
      const critGain = this.ctx.createGain();
      critOsc.type = "triangle";
      critOsc.frequency.setValueAtTime(1318.51, t + 0.04);
      critOsc.frequency.exponentialRampToValueAtTime(2093, t + 0.25);
      critGain.gain.setValueAtTime(0.15, t + 0.04);
      critGain.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      critOsc.connect(critGain);
      critGain.connect(this.masterGain);
      critOsc.start(t + 0.04);
      critOsc.stop(t + 0.26);
    }
  }

  playBackfire() {
    if (this.isMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(280, t);
    osc.frequency.exponentialRampToValueAtTime(40, t + 0.35);

    gain.gain.setValueAtTime(0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.38);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.38);

    const subOsc = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    subOsc.type = "square";
    subOsc.frequency.setValueAtTime(85, t);
    subOsc.frequency.exponentialRampToValueAtTime(30, t + 0.25);
    subGain.gain.setValueAtTime(0.3, t);
    subGain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    subOsc.connect(subGain);
    subGain.connect(this.masterGain);
    subOsc.start(t);
    subOsc.stop(t + 0.28);
  }

  playFizzle() {
    if (this.isMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(280, t);
    osc.frequency.exponentialRampToValueAtTime(90, t + 0.22);

    gain.gain.setValueAtTime(0.15, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.24);
  }

  playShieldGain() {
    if (this.isMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99];

    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const noteTime = t + idx * 0.05;

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, noteTime);

      gain.gain.setValueAtTime(0.16, noteTime);
      gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.2);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(noteTime);
      osc.stop(noteTime + 0.2);
    });
  }

  playButtonHover() {
    if (this.isMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(1400, t);

    gain.gain.setValueAtTime(0.025, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.012);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.012);
  }

  startBgm() {
    if (this.isBgmPlaying) return;
    this.ensureReady();
    if (!this.ctx || !this.bgmGain) return;

    this.isBgmPlaying = true;
    this.bgmStep = 0;

    const bassNotes = [
      110, 110, 130.81, 146.83,
      110, 110, 164.81, 146.83,
      130.81, 130.81, 146.83, 164.81,
      98, 98, 123.47, 130.81,
    ];

    const leadNotes = [
      440, 0, 523.25, 659.25,
      587.33, 0, 523.25, 440,
      523.25, 659.25, 783.99, 659.25,
      587.33, 523.25, 493.88, 440,
    ];

    const stepDuration = 0.135;

    const scheduleStep = () => {
      if (!this.isBgmPlaying || !this.ctx || !this.bgmGain) return;
      const t = this.ctx.currentTime;
      const idx = this.bgmStep % 16;

      const bassFreq = bassNotes[idx];
      if (bassFreq > 0) {
        const oscB = this.ctx.createOscillator();
        const gainB = this.ctx.createGain();
        oscB.type = "triangle";
        oscB.frequency.setValueAtTime(bassFreq, t);
        gainB.gain.setValueAtTime(0.22, t);
        gainB.gain.exponentialRampToValueAtTime(0.001, t + stepDuration * 0.95);
        oscB.connect(gainB);
        gainB.connect(this.bgmGain);
        oscB.start(t);
        oscB.stop(t + stepDuration * 0.95);
      }

      const leadFreq = leadNotes[idx];
      if (leadFreq > 0) {
        const oscL = this.ctx.createOscillator();
        const gainL = this.ctx.createGain();
        oscL.type = "square";
        oscL.frequency.setValueAtTime(leadFreq, t);
        gainL.gain.setValueAtTime(0.06, t);
        gainL.gain.exponentialRampToValueAtTime(0.001, t + stepDuration * 0.85);
        oscL.connect(gainL);
        gainL.connect(this.bgmGain);
        oscL.start(t);
        oscL.stop(t + stepDuration * 0.85);
      }

      if (idx % 4 === 0 || idx % 4 === 2) {
        const oscP = this.ctx.createOscillator();
        const gainP = this.ctx.createGain();
        oscP.type = "triangle";
        oscP.frequency.setValueAtTime(idx % 4 === 0 ? 120 : 70, t);
        oscP.frequency.exponentialRampToValueAtTime(20, t + 0.04);
        gainP.gain.setValueAtTime(0.18, t);
        gainP.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
        oscP.connect(gainP);
        gainP.connect(this.bgmGain);
        oscP.start(t);
        oscP.stop(t + 0.045);
      }

      this.bgmStep++;
      this.bgmTimer = setTimeout(scheduleStep, stepDuration * 1000);
    };

    scheduleStep();
  }

  stopBgm() {
    this.isBgmPlaying = false;
    if (this.bgmTimer) {
      clearTimeout(this.bgmTimer);
      this.bgmTimer = null;
    }
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = SfxSynth;
} else if (typeof window !== "undefined") {
  window.SfxSynth = SfxSynth;
}
