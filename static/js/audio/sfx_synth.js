class SfxSynth {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.bgmGain = null;
    this.sfxGain = null;

    this.masterVolume = 0.7;
    this.masterMuted = false;
    this.preMuteMaster = 0.7;

    this.bgmVolume = 0.6;
    this.bgmMuted = false;
    this.preMuteBgm = 0.6;

    this.sfxVolume = 0.8;
    this.sfxMuted = false;
    this.preMuteSfx = 0.8;

    this.isBgmPlaying = false;
    this.bgmInterval = null;
    this.bgmStep = 0;
    this.nextNoteTime = 0;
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
    this.masterGain.connect(this.ctx.destination);

    this.bgmGain = this.ctx.createGain();
    this.bgmGain.connect(this.masterGain);

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.connect(this.masterGain);

    this.applyChannelGains();
  }

  ensureReady() {
    if (!this.ctx) {
      this.init();
    } else if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  applyChannelGains() {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    const mGain = this.masterMuted ? 0 : this.masterVolume;
    this.masterGain.gain.setValueAtTime(mGain, t);

    const bGain = this.bgmMuted ? 0 : this.bgmVolume * 0.45;
    this.bgmGain.gain.setValueAtTime(bGain, t);

    const sGain = this.sfxMuted ? 0 : this.sfxVolume * 0.65;
    this.sfxGain.gain.setValueAtTime(sGain, t);
  }

  setMasterVolume(val, updateSaved = true) {
    this.masterVolume = Math.max(0, Math.min(1, val));
    if (this.masterVolume > 0) {
      this.masterMuted = false;
      if (updateSaved) {
        this.preMuteMaster = this.masterVolume;
      }
    } else {
      this.masterMuted = true;
    }
    this.applyChannelGains();
  }

  setMasterMuted(muted) {
    this.masterMuted = !!muted;
    if (this.masterMuted) {
      if (this.masterVolume > 0) {
        this.preMuteMaster = this.masterVolume;
      }
    } else {
      this.masterVolume = this.preMuteMaster > 0 ? this.preMuteMaster : 0.7;
    }
    this.applyChannelGains();
  }

  toggleMasterMute() {
    this.setMasterMuted(!this.masterMuted);
    return this.masterMuted;
  }

  setBgmVolume(val, updateSaved = true) {
    this.bgmVolume = Math.max(0, Math.min(1, val));
    if (this.bgmVolume > 0) {
      this.bgmMuted = false;
      if (updateSaved) {
        this.preMuteBgm = this.bgmVolume;
      }
    } else {
      this.bgmMuted = true;
    }
    this.applyChannelGains();
  }

  setBgmMuted(muted) {
    this.bgmMuted = !!muted;
    if (this.bgmMuted) {
      if (this.bgmVolume > 0) {
        this.preMuteBgm = this.bgmVolume;
      }
    } else {
      this.bgmVolume = this.preMuteBgm > 0 ? this.preMuteBgm : 0.6;
    }
    this.applyChannelGains();
  }

  toggleBgmMute() {
    this.setBgmMuted(!this.bgmMuted);
    return this.bgmMuted;
  }

  setSfxVolume(val, updateSaved = true) {
    this.sfxVolume = Math.max(0, Math.min(1, val));
    if (this.sfxVolume > 0) {
      this.sfxMuted = false;
      if (updateSaved) {
        this.preMuteSfx = this.sfxVolume;
      }
    } else {
      this.sfxMuted = true;
    }
    this.applyChannelGains();
  }

  setSfxMuted(muted) {
    this.sfxMuted = !!muted;
    if (this.sfxMuted) {
      if (this.sfxVolume > 0) {
        this.preMuteSfx = this.sfxVolume;
      }
    } else {
      this.sfxVolume = this.preMuteSfx > 0 ? this.preMuteSfx : 0.8;
    }
    this.applyChannelGains();
  }

  toggleSfxMute() {
    this.setSfxMuted(!this.sfxMuted);
    return this.sfxMuted;
  }

  setVolume(volume) {
    this.setMasterVolume(volume);
  }

  setMuted(muted) {
    this.setMasterMuted(muted);
  }

  get isMuted() {
    return this.masterMuted;
  }

  get volume() {
    return this.masterVolume;
  }

  playKeyClick() {
    if (this.masterMuted || this.sfxMuted) return;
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
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.03);
  }

  playCorrect(combo = 1) {
    if (this.masterMuted || this.sfxMuted) return;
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
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.16);
  }

  playFastSolve() {
    if (this.masterMuted || this.sfxMuted) return;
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
      gain.connect(this.sfxGain);

      osc.start(noteTime);
      osc.stop(noteTime + 0.28);
    });
  }

  playWrong() {
    if (this.masterMuted || this.sfxMuted) return;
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
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.25);
  }

  playBlunder() {
    if (this.masterMuted || this.sfxMuted) return;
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
    gain.connect(this.sfxGain);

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
    popGain.connect(this.sfxGain);
    popOsc.start(t + 0.15);
    popOsc.stop(t + 0.3);
  }

  playSpikeWarning() {
    if (this.masterMuted || this.sfxMuted) return;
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
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.5);
  }

  playEnemyAttack() {
    if (this.masterMuted || this.sfxMuted) return;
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
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.2);
  }

  playPlayerHurt() {
    if (this.masterMuted || this.sfxMuted) return;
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
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.25);
  }

  playDodge() {
    if (this.masterMuted || this.sfxMuted) return;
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
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.18);
  }

  playVictory() {
    if (this.masterMuted || this.sfxMuted) return;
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
      gain.connect(this.sfxGain);

      osc.start(st);
      osc.stop(st + note.d);

      cursor += note.d * 0.85;
    });
  }

  playDefeat() {
    if (this.masterMuted || this.sfxMuted) return;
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
      gain.connect(this.sfxGain);

      osc.start(st);
      osc.stop(st + note.d);

      cursor += note.d * 0.9;
    });
  }

  playDraftSelect() {
    if (this.masterMuted || this.sfxMuted) return;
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
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.18);
  }

  playTypewriterTick() {
    if (this.masterMuted || this.sfxMuted) return;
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
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.015);
  }

  playSpellCast(major = "CRAMMER", isCrit = false) {
    if (this.masterMuted || this.sfxMuted) return;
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
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.16);
    } else if (major === "ENG") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(180, t);
      osc.frequency.exponentialRampToValueAtTime(55, t + 0.22);
      gain.gain.setValueAtTime(0.3, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.24);
    } else if (major === "ACCT") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(659.25, t);
      osc.frequency.setValueAtTime(987.77, t + 0.06);
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.2);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(330, t);
      osc.frequency.exponentialRampToValueAtTime(880, t + 0.18);
      gain.gain.setValueAtTime(0.2, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      osc.connect(gain);
      gain.connect(this.sfxGain);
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
      critGain.connect(this.sfxGain);
      critOsc.start(t + 0.04);
      critOsc.stop(t + 0.26);
    }
  }

  playBackfire() {
    if (this.masterMuted || this.sfxMuted) return;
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
    gain.connect(this.sfxGain);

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
    subGain.connect(this.sfxGain);
    subOsc.start(t);
    subOsc.stop(t + 0.28);
  }

  playFizzle() {
    if (this.masterMuted || this.sfxMuted) return;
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
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.24);
  }

  playShieldGain() {
    if (this.masterMuted || this.sfxMuted) return;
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
      gain.connect(this.sfxGain);

      osc.start(noteTime);
      osc.stop(noteTime + 0.2);
    });
  }

  playButtonHover() {
    if (this.masterMuted || this.sfxMuted) return;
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
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.012);
  }

  scheduleCalmBgmStep(step, targetTime) {
    if (!this.ctx || !this.bgmGain) return;

    const bassNotes = [
      130.81, 130.81, 196.0, 130.81,
      123.47, 123.47, 146.83, 98.0,
      110.0, 110.0, 164.81, 110.0,
      87.31, 87.31, 98.0, 123.47,
    ];

    const leadNotes = [
      329.63, 392.0, 523.25, 659.25,
      293.66, 392.0, 493.88, 587.33,
      261.63, 329.63, 440.0, 523.25,
      440.0, 523.25, 493.88, 392.0,
    ];

    const idx = step % 16;
    const noteDuration = 0.17;

    const bFreq = bassNotes[idx];
    if (bFreq > 0) {
      const bOsc = this.ctx.createOscillator();
      const bGain = this.ctx.createGain();
      bOsc.type = "sine";
      bOsc.frequency.setValueAtTime(bFreq, targetTime);
      bGain.gain.setValueAtTime(0.22, targetTime);
      bGain.gain.exponentialRampToValueAtTime(0.001, targetTime + noteDuration);
      bOsc.connect(bGain);
      bGain.connect(this.bgmGain);
      bOsc.start(targetTime);
      bOsc.stop(targetTime + noteDuration);
    }

    const lFreq = leadNotes[idx];
    if (lFreq > 0) {
      const lOsc = this.ctx.createOscillator();
      const lGain = this.ctx.createGain();
      lOsc.type = "triangle";
      lOsc.frequency.setValueAtTime(lFreq, targetTime);
      lGain.gain.setValueAtTime(0.11, targetTime);
      lGain.gain.exponentialRampToValueAtTime(
        0.001,
        targetTime + noteDuration * 0.9,
      );
      lOsc.connect(lGain);
      lGain.connect(this.bgmGain);
      lOsc.start(targetTime);
      lOsc.stop(targetTime + noteDuration * 0.9);
    }

    if (idx % 4 === 2) {
      const tOsc = this.ctx.createOscillator();
      const tGain = this.ctx.createGain();
      tOsc.type = "triangle";
      tOsc.frequency.setValueAtTime(900, targetTime);
      tOsc.frequency.exponentialRampToValueAtTime(200, targetTime + 0.025);
      tGain.gain.setValueAtTime(0.04, targetTime);
      tGain.gain.exponentialRampToValueAtTime(0.001, targetTime + 0.03);
      tOsc.connect(tGain);
      tGain.connect(this.bgmGain);
      tOsc.start(targetTime);
      tOsc.stop(targetTime + 0.03);
    }
  }

  scheduleBattleBgmStep(step, targetTime) {
    if (!this.ctx || !this.bgmGain) return;

    const bassNotes = [
      110, 110, 130.81, 164.81,
      98, 98, 123.47, 146.83,
      87.31, 87.31, 110, 130.81,
      82.41, 82.41, 103.83, 123.47,
    ];

    const leadNotes = [
      440, 523.25, 659.25, 880,
      392, 493.88, 587.33, 783.99,
      349.23, 440, 523.25, 698.46,
      329.63, 415.3, 493.88, 659.25,
    ];

    const idx = step % 16;
    const noteDuration = 0.115;

    const bFreq = bassNotes[idx];
    if (bFreq > 0) {
      const bOsc = this.ctx.createOscillator();
      const bGain = this.ctx.createGain();
      bOsc.type = "triangle";
      bOsc.frequency.setValueAtTime(bFreq, targetTime);
      bGain.gain.setValueAtTime(0.28, targetTime);
      bGain.gain.exponentialRampToValueAtTime(0.001, targetTime + noteDuration);
      bOsc.connect(bGain);
      bGain.connect(this.bgmGain);
      bOsc.start(targetTime);
      bOsc.stop(targetTime + noteDuration);
    }

    const lFreq = leadNotes[idx];
    if (lFreq > 0) {
      const lOsc = this.ctx.createOscillator();
      const lGain = this.ctx.createGain();
      lOsc.type = "square";
      lOsc.frequency.setValueAtTime(lFreq, targetTime);
      lGain.gain.setValueAtTime(0.12, targetTime);
      lGain.gain.exponentialRampToValueAtTime(
        0.001,
        targetTime + noteDuration * 0.9,
      );
      lOsc.connect(lGain);
      lGain.connect(this.bgmGain);
      lOsc.start(targetTime);
      lOsc.stop(targetTime + noteDuration * 0.9);
    }

    if (idx % 4 === 0) {
      const kOsc = this.ctx.createOscillator();
      const kGain = this.ctx.createGain();
      kOsc.type = "sine";
      kOsc.frequency.setValueAtTime(130, targetTime);
      kOsc.frequency.exponentialRampToValueAtTime(35, targetTime + 0.045);
      kGain.gain.setValueAtTime(0.22, targetTime);
      kGain.gain.exponentialRampToValueAtTime(0.001, targetTime + 0.05);
      kOsc.connect(kGain);
      kGain.connect(this.bgmGain);
      kOsc.start(targetTime);
      kOsc.stop(targetTime + 0.05);
    } else if (idx % 4 === 2) {
      const sOsc = this.ctx.createOscillator();
      const sGain = this.ctx.createGain();
      sOsc.type = "triangle";
      sOsc.frequency.setValueAtTime(750, targetTime);
      sOsc.frequency.exponentialRampToValueAtTime(90, targetTime + 0.035);
      sGain.gain.setValueAtTime(0.14, targetTime);
      sGain.gain.exponentialRampToValueAtTime(0.001, targetTime + 0.04);
      sOsc.connect(sGain);
      sGain.connect(this.bgmGain);
      sOsc.start(targetTime);
      sOsc.stop(targetTime + 0.04);
    }
  }

  scheduleBgmStep(step, targetTime) {
    if (this.bgmMode === "calm") {
      this.scheduleCalmBgmStep(step, targetTime);
    } else {
      this.scheduleBattleBgmStep(step, targetTime);
    }
  }

  scheduleNextNotes() {
    if (!this.isBgmPlaying || !this.ctx || !this.bgmGain) return;
    const horizon = this.ctx.currentTime + 0.15;
    const stepDuration = this.bgmMode === "calm" ? 0.185 : 0.125;

    while (this.nextNoteTime < horizon) {
      this.scheduleBgmStep(this.bgmStep, this.nextNoteTime);
      this.nextNoteTime += stepDuration;
      this.bgmStep++;
    }
  }

  startBgm(mode = "battle") {
    this.ensureReady();
    if (!this.ctx || !this.bgmGain) return;

    if (this.isBgmPlaying && this.bgmMode === mode) {
      return;
    }

    if (this.isBgmPlaying && this.bgmMode !== mode) {
      this.bgmMode = mode;
      this.bgmStep = 0;
      this.nextNoteTime = this.ctx.currentTime + 0.04;
      return;
    }

    this.bgmMode = mode;
    this.isBgmPlaying = true;
    this.bgmStep = 0;
    this.nextNoteTime = this.ctx.currentTime + 0.04;
    this.scheduleNextNotes();

    if (this.bgmInterval) {
      clearInterval(this.bgmInterval);
    }
    this.bgmInterval = setInterval(() => {
      this.scheduleNextNotes();
    }, 40);
  }

  stopBgm() {
    this.isBgmPlaying = false;
    if (this.bgmInterval) {
      clearInterval(this.bgmInterval);
      this.bgmInterval = null;
    }
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = SfxSynth;
} else if (typeof window !== "undefined") {
  window.SfxSynth = SfxSynth;
}
