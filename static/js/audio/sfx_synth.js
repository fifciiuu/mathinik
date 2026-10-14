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
    this.bgmFilter = null;
    this.isMuffled = false;
    this.bgmMode = "battle";

    this.baseStepDuration = 0.125;
    this.acceleratedStepDuration = 0.10417;
    this.targetStepDuration = 0.125;
    this.activeStepDuration = 0.125;
    this.isCriticalHp = false;
    this.heartbeatInterval = null;

    if (typeof window !== "undefined") {
      window.addEventListener("blur", () => {
        if (this.ctx && this.ctx.state === "running") {
          this.ctx.suspend().catch(() => {});
        }
      });
      window.addEventListener("focus", () => {
        if (this.ctx && this.ctx.state === "suspended") {
          this.ctx.resume().catch(() => {});
        }
      });
    }
  }

  init() {
    if (typeof window !== "undefined" && window.AudioDirector) {
      window.AudioDirector.init();
      if (window.AudioDirector.ctx) {
        this.ctx = window.AudioDirector.ctx;
        this.masterGain = window.AudioDirector.masterGain;
        this.bgmGain = window.AudioDirector.bgmGain;
        this.sfxGain = window.AudioDirector.sfxGain;
        this.bgmFilter = window.AudioDirector.bgmFilter;
        return;
      }
    }
    if (this.ctx) {
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      return;
    }
    const AudioContextClass =
      typeof window !== "undefined"
        ? window.AudioContext || window.webkitAudioContext
        : typeof AudioContext !== "undefined"
          ? AudioContext
          : null;
    if (!AudioContextClass) {
      return;
    }
    this.ctx = new AudioContextClass();

    this.masterGain = this.ctx.createGain();
    this.masterGain.connect(this.ctx.destination);

    this.bgmFilter = this.ctx.createBiquadFilter();
    this.bgmFilter.type = "lowpass";
    this.bgmFilter.frequency.setValueAtTime(20000, this.ctx.currentTime);

    this.bgmGain = this.ctx.createGain();
    this.bgmGain.connect(this.bgmFilter);
    this.bgmFilter.connect(this.masterGain);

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

    const mGain = Math.min(0.501, this.masterMuted ? 0 : this.masterVolume);
    this.masterGain.gain.setValueAtTime(mGain, t);

    const muffleFactor = this.isMuffled ? 0.7079 : 1.0;
    const bGain = (this.bgmMuted ? 0 : this.bgmVolume * 0.45) * muffleFactor;
    this.bgmGain.gain.setValueAtTime(bGain, t);

    const sGain = this.sfxMuted ? 0 : this.sfxVolume * 0.65;
    this.sfxGain.gain.setValueAtTime(sGain, t);

    if (this.bgmFilter) {
      const targetFreq = this.isMuffled ? 450 : 20000;
      this.bgmFilter.frequency.setValueAtTime(targetFreq, t);
    }
  }

  setMuffled(isMuffled) {
    this.isMuffled = !!isMuffled;
    this.ensureReady();
    if (!this.ctx || !this.bgmFilter || !this.bgmGain) return;

    const t = this.ctx.currentTime;
    if (this.isMuffled) {
      this.bgmFilter.frequency.cancelScheduledValues(t);
      const curFreq = Math.max(20, this.bgmFilter.frequency.value || 20000);
      this.bgmFilter.frequency.setValueAtTime(curFreq, t);
      this.bgmFilter.frequency.exponentialRampToValueAtTime(450, t + 0.1);

      const targetGain = (this.bgmMuted ? 0 : this.bgmVolume * 0.45) * 0.7079;
      this.bgmGain.gain.cancelScheduledValues(t);
      this.bgmGain.gain.setValueAtTime(Math.max(0, this.bgmGain.gain.value), t);
      this.bgmGain.gain.linearRampToValueAtTime(targetGain, t + 0.1);
    } else {
      this.bgmFilter.frequency.cancelScheduledValues(t);
      const curFreq = Math.max(20, this.bgmFilter.frequency.value || 450);
      this.bgmFilter.frequency.setValueAtTime(curFreq, t);
      this.bgmFilter.frequency.exponentialRampToValueAtTime(20000, t + 0.15);

      const targetGain = this.bgmMuted ? 0 : this.bgmVolume * 0.45;
      this.bgmGain.gain.cancelScheduledValues(t);
      this.bgmGain.gain.setValueAtTime(Math.max(0, this.bgmGain.gain.value), t);
      this.bgmGain.gain.linearRampToValueAtTime(targetGain, t + 0.15);
    }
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
    const rawSteps = Math.max(0, combo - 1);
    const semitones = rawSteps < 24 ? rawSteps : 12 + ((rawSteps - 24) % 12);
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

    osc.onended = () => {
      gain.disconnect();
    };

    osc.start(t);
    osc.stop(t + 0.16);

    if (rawSteps >= 24) {
      const harmOsc = this.ctx.createOscillator();
      const harmGain = this.ctx.createGain();

      harmOsc.type = "triangle";
      harmOsc.frequency.setValueAtTime(targetFreq * 2, t);
      harmOsc.frequency.exponentialRampToValueAtTime(targetFreq * 3, t + 0.12);

      harmGain.gain.setValueAtTime(0.08, t);
      harmGain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);

      harmOsc.connect(harmGain);
      harmGain.connect(this.sfxGain);

      harmOsc.onended = () => {
        harmGain.disconnect();
      };

      harmOsc.start(t);
      harmOsc.stop(t + 0.16);
    }
  }

  playTick() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(650, t);
    osc.frequency.exponentialRampToValueAtTime(320, t + 0.05);

    gain.gain.setValueAtTime(0.12, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.onended = () => {
      gain.disconnect();
    };

    osc.start(t);
    osc.stop(t + 0.06);
  }

  playDeath() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;

    const sawOsc = this.ctx.createOscillator();
    const sawGain = this.ctx.createGain();
    sawOsc.type = "sawtooth";
    sawOsc.frequency.setValueAtTime(180, t);
    sawOsc.frequency.exponentialRampToValueAtTime(36, t + 0.55);

    sawGain.gain.setValueAtTime(0.24, t);
    sawGain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);

    sawOsc.connect(sawGain);
    sawGain.connect(this.sfxGain);

    sawOsc.onended = () => {
      sawGain.disconnect();
    };

    sawOsc.start(t);
    sawOsc.stop(t + 0.6);

    const subOsc = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    subOsc.type = "triangle";
    subOsc.frequency.setValueAtTime(90, t);
    subOsc.frequency.exponentialRampToValueAtTime(25, t + 0.58);

    subGain.gain.setValueAtTime(0.28, t);
    subGain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);

    subOsc.connect(subGain);
    subGain.connect(this.sfxGain);

    subOsc.onended = () => {
      subGain.disconnect();
    };

    subOsc.start(t);
    subOsc.stop(t + 0.6);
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

  createSafeOsc(type, freq, startTime, stopTime, gainVal = 0.2, dest = null) {
    if (!this.ctx) return null;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(gainVal, startTime);
      osc.connect(gain);
      gain.connect(dest || this.sfxGain);
      osc.onended = () => {
        try {
          osc.disconnect();
          gain.disconnect();
        } catch (err) {}
      };
      osc.start(startTime);
      osc.stop(stopTime);
      return { osc, gain };
    } catch (e) {
      return null;
    }
  }

  playSpellCast(major = "CRAMMER", isCrit = false, isMelee = false) {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const m = String(major || "CRAMMER").toUpperCase();

    if (m === "CS") {
      const node = this.createSafeOsc("square", 440, t, t + 0.16, 0.12);
      if (node) {
        node.osc.frequency.exponentialRampToValueAtTime(1760, t + 0.14);
        node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      }
    } else if (m === "ENG") {
      const node = this.createSafeOsc("triangle", 180, t, t + 0.24, 0.3);
      if (node) {
        node.osc.frequency.exponentialRampToValueAtTime(55, t + 0.22);
        node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      }
    } else if (m === "ACCT") {
      const n1 = this.createSafeOsc("sine", 659.25, t, t + 0.2, 0.18);
      if (n1) {
        n1.osc.frequency.setValueAtTime(987.77, t + 0.06);
        n1.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      }
    } else if (m === "PHYS") {
      const node = this.createSafeOsc("sawtooth", 220, t, t + 0.22, 0.18);
      if (node) {
        node.osc.frequency.exponentialRampToValueAtTime(1320, t + 0.2);
        node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      }
    } else if (m === "MED") {
      const node = this.createSafeOsc("sine", 520, t, t + 0.24, 0.22);
      if (node) {
        node.osc.frequency.exponentialRampToValueAtTime(780, t + 0.15);
        node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      }
    } else if (m === "ARCH") {
      const n1 = this.createSafeOsc("triangle", 880, t, t + 0.22, 0.16);
      const n2 = this.createSafeOsc("sine", 1320, t + 0.04, t + 0.22, 0.12);
      if (n1) n1.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      if (n2) n2.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    } else if (m === "PHIL") {
      const n1 = this.createSafeOsc("sine", 440, t, t + 0.22, 0.15);
      const n2 = this.createSafeOsc("sine", 446, t, t + 0.22, 0.15);
      if (n1) n1.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      if (n2) n2.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    } else if (m === "CHEM") {
      const node = this.createSafeOsc("triangle", 320, t, t + 0.2, 0.22);
      if (node) {
        node.osc.frequency.exponentialRampToValueAtTime(640, t + 0.12);
        node.osc.frequency.exponentialRampToValueAtTime(280, t + 0.19);
        node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      }
    } else if (m === "CIVIL") {
      const node = this.createSafeOsc("triangle", 110, t, t + 0.26, 0.35);
      if (node) {
        node.osc.frequency.exponentialRampToValueAtTime(45, t + 0.24);
        node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      }
    } else if (m === "CRIM") {
      const node = this.createSafeOsc("triangle", 260, t, t + 0.18, 0.28);
      if (node) {
        node.osc.frequency.exponentialRampToValueAtTime(95, t + 0.16);
        node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      }
    } else if (m === "KINES") {
      const node = this.createSafeOsc("triangle", 340, t, t + 0.2, 0.32);
      if (node) {
        node.osc.frequency.exponentialRampToValueAtTime(110, t + 0.18);
        node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      }
    } else if (m === "CHEF") {
      const node = this.createSafeOsc("sawtooth", 450, t, t + 0.2, 0.2);
      if (node) {
        node.osc.frequency.exponentialRampToValueAtTime(920, t + 0.1);
        node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      }
    } else if (m === "ARCHAE") {
      const node = this.createSafeOsc("triangle", 220, t, t + 0.24, 0.28);
      if (node) {
        node.osc.frequency.exponentialRampToValueAtTime(80, t + 0.22);
        node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      }
    } else if (m === "FINE_ARTS") {
      const node = this.createSafeOsc("sine", 1480, t, t + 0.22, 0.2);
      if (node) {
        node.osc.frequency.exponentialRampToValueAtTime(1760, t + 0.12);
        node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      }
    } else if (m === "DENT") {
      const node = this.createSafeOsc("sawtooth", 2400, t, t + 0.18, 0.12);
      if (node) {
        node.osc.frequency.exponentialRampToValueAtTime(2600, t + 0.1);
        node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      }
    } else if (m === "AGRI") {
      const node = this.createSafeOsc("triangle", 160, t, t + 0.22, 0.3);
      if (node) {
        node.osc.frequency.exponentialRampToValueAtTime(65, t + 0.2);
        node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      }
    } else if (m === "GEO") {
      const node = this.createSafeOsc("triangle", 90, t, t + 0.28, 0.35);
      if (node) {
        node.osc.frequency.exponentialRampToValueAtTime(35, t + 0.26);
        node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      }
    } else if (m === "BIOCHEM") {
      if (isMelee) {
        const node = this.createSafeOsc("sawtooth", 620, t, t + 0.16, 0.22);
        if (node) {
          node.osc.frequency.exponentialRampToValueAtTime(240, t + 0.14);
          node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
        }
      } else {
        const node = this.createSafeOsc("sine", 380, t, t + 0.2, 0.2);
        if (node) {
          node.osc.frequency.exponentialRampToValueAtTime(760, t + 0.12);
          node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
        }
      }
    } else if (m === "DATA_SCI") {
      if (isMelee) {
        const node = this.createSafeOsc("square", 120, t, t + 0.18, 0.25);
        if (node) {
          node.osc.frequency.exponentialRampToValueAtTime(45, t + 0.16);
          node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
        }
      } else {
        const node = this.createSafeOsc("square", 580, t, t + 0.16, 0.14);
        if (node) {
          node.osc.frequency.exponentialRampToValueAtTime(1480, t + 0.14);
          node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
        }
      }
    } else if (m === "ROBOTICS") {
      if (isMelee) {
        const node = this.createSafeOsc("triangle", 140, t, t + 0.2, 0.32);
        if (node) {
          node.osc.frequency.exponentialRampToValueAtTime(45, t + 0.18);
          node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
        }
      } else {
        const node = this.createSafeOsc("square", 280, t, t + 0.18, 0.18);
        if (node) {
          node.osc.frequency.exponentialRampToValueAtTime(80, t + 0.16);
          node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
        }
      }
    } else if (m === "ASTRO") {
      const n1 = this.createSafeOsc("sine", 523.25, t, t + 0.26, 0.16);
      const n2 = this.createSafeOsc("sine", 783.99, t + 0.03, t + 0.26, 0.12);
      if (n1) n1.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      if (n2) n2.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
    } else if (m === "NEURO") {
      const node = this.createSafeOsc("sawtooth", 1100, t, t + 0.16, 0.16);
      if (node) {
        node.osc.frequency.exponentialRampToValueAtTime(880, t + 0.12);
        node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      }
    } else if (m === "MATERIALS") {
      const n1 = this.createSafeOsc("triangle", 220, t, t + 0.26, 0.3);
      const n2 = this.createSafeOsc("sine", 587.33, t, t + 0.26, 0.15);
      if (n1) {
        n1.osc.frequency.exponentialRampToValueAtTime(75, t + 0.24);
        n1.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      }
      if (n2) n2.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
    } else if (m === "CYBER") {
      const node = this.createSafeOsc("sawtooth", 880, t, t + 0.16, 0.15);
      if (node) {
        node.osc.frequency.exponentialRampToValueAtTime(2200, t + 0.14);
        node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      }
    } else if (m === "FORENSICS") {
      const node = this.createSafeOsc("sine", 700, t, t + 0.2, 0.2);
      if (node) {
        node.osc.frequency.exponentialRampToValueAtTime(1050, t + 0.14);
        node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      }
    } else if (m === "QUANT") {
      const node = this.createSafeOsc("sine", 1200, t, t + 0.16, 0.18);
      if (node) {
        node.osc.frequency.setValueAtTime(1800, t + 0.05);
        node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      }
    } else {
      const node = this.createSafeOsc("sine", 330, t, t + 0.2, 0.2);
      if (node) {
        node.osc.frequency.exponentialRampToValueAtTime(880, t + 0.18);
        node.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      }
    }

    if (isMelee) {
      const punch = this.createSafeOsc("triangle", 140, t, t + 0.08, 0.25);
      if (punch) {
        punch.osc.frequency.exponentialRampToValueAtTime(45, t + 0.07);
        punch.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
      }
    }

    if (isCrit) {
      const crit = this.createSafeOsc(
        "triangle",
        1318.51,
        t + 0.04,
        t + 0.26,
        0.15,
      );
      if (crit) {
        crit.osc.frequency.exponentialRampToValueAtTime(2093, t + 0.25);
        crit.gain.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      }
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

  playShieldBreak() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const freqs = [1400, 1050, 720, 310];
    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const noteTime = t + idx * 0.025;

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, noteTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.4, noteTime + 0.15);

      gain.gain.setValueAtTime(0.18, noteTime);
      gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.15);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(noteTime);
      osc.stop(noteTime + 0.15);
    });
  }

  playStaggerBreak() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(3600, t);
    filter.frequency.exponentialRampToValueAtTime(260, t + 0.45);
    filter.Q.setValueAtTime(7, t);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.28, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);

    const carrier = this.ctx.createOscillator();
    carrier.type = "triangle";
    carrier.frequency.setValueAtTime(1950, t);
    carrier.frequency.exponentialRampToValueAtTime(480, t + 0.45);

    const mod = this.ctx.createOscillator();
    const modGain = this.ctx.createGain();
    mod.type = "sawtooth";
    mod.frequency.setValueAtTime(940, t);
    mod.frequency.linearRampToValueAtTime(210, t + 0.45);
    modGain.gain.setValueAtTime(1200, t);
    modGain.gain.exponentialRampToValueAtTime(40, t + 0.45);

    mod.connect(modGain);
    modGain.connect(carrier.frequency);

    carrier.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);

    carrier.start(t);
    mod.start(t);
    carrier.stop(t + 0.45);
    mod.stop(t + 0.45);

    const shatterShards = [1600, 2200, 2900, 3800];
    shatterShards.forEach((freq, idx) => {
      const sOsc = this.ctx.createOscillator();
      const sGain = this.ctx.createGain();
      const sTime = t + 0.02 + idx * 0.035;

      sOsc.type = "sine";
      sOsc.frequency.setValueAtTime(freq, sTime);
      sOsc.frequency.exponentialRampToValueAtTime(freq * 0.5, sTime + 0.12);

      sGain.gain.setValueAtTime(0.12, sTime);
      sGain.gain.exponentialRampToValueAtTime(0.001, sTime + 0.12);

      sOsc.connect(sGain);
      sGain.connect(this.sfxGain);

      sOsc.start(sTime);
      sOsc.stop(sTime + 0.12);
    });
  }

  playPhysicalImpact() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.exponentialRampToValueAtTime(40, t + 0.16);
    gain.gain.setValueAtTime(0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.16);

    const bufferSize = Math.floor(this.ctx.sampleRate * 0.08);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(300, t);
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.25, t);
    nGain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(this.sfxGain);
    noise.start(t);
  }

  playMagicResonance() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(440, t);
    osc.frequency.exponentialRampToValueAtTime(880, t + 0.28);
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(660, t);
    filter.Q.setValueAtTime(8, t);
    gain.gain.setValueAtTime(0.28, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.28);
  }

  playTrueDamageExecution() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    [1200, 1764].forEach((freq) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.9, t + 0.22);
      gain.gain.setValueAtTime(0.22, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.22);
    });
  }

  playFastSolveChime() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const triad = [1046.5, 1318.51, 1567.98];
    triad.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const noteTime = t + idx * 0.055;
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, noteTime);
      gain.gain.setValueAtTime(0.2, noteTime);
      gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.25);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(noteTime);
      osc.stop(noteTime + 0.25);
    });
  }

  playDudThud() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(75, t);
    osc.frequency.exponentialRampToValueAtTime(45, t + 0.2);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(200, t);
    gain.gain.setValueAtTime(0.22, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.2);
  }

  playLayerSnap() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(1150, t);
    osc.frequency.exponentialRampToValueAtTime(1450, t + 0.04);
    osc.frequency.exponentialRampToValueAtTime(950, t + 0.09);

    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.09);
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

  playEncounterStinger() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(90, t);
    osc.frequency.exponentialRampToValueAtTime(35, t + 0.8);

    gain.gain.setValueAtTime(0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.8);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.8);
  }

  playTrickClick() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(1800, t);
    osc.frequency.exponentialRampToValueAtTime(800, t + 0.035);

    gain.gain.setValueAtTime(0.12, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.035);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.035);
  }

  playSubBassDrone(duration = 1.2, freq = 55) {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(20, freq * 0.7),
      t + duration,
    );
    gain.gain.setValueAtTime(0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + duration);
  }

  playHeartbeatPulse(intensity = 1.0) {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const gainVal = Math.min(0.6, 0.35 * intensity);

    const osc1 = this.ctx.createOscillator();
    const g1 = this.ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(75, t);
    osc1.frequency.exponentialRampToValueAtTime(38, t + 0.12);
    g1.gain.setValueAtTime(gainVal, t);
    g1.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
    osc1.connect(g1);
    g1.connect(this.sfxGain);
    osc1.onended = () => g1.disconnect();
    osc1.start(t);
    osc1.stop(t + 0.14);

    const osc2 = this.ctx.createOscillator();
    const g2 = this.ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(65, t + 0.12);
    osc2.frequency.exponentialRampToValueAtTime(32, t + 0.26);
    g2.gain.setValueAtTime(gainVal * 0.85, t + 0.12);
    g2.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    osc2.connect(g2);
    g2.connect(this.sfxGain);
    osc2.onended = () => g2.disconnect();
    osc2.start(t + 0.12);
    osc2.stop(t + 0.28);
  }

  playRazorImpact(isKill = true) {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    const subOsc = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    subOsc.type = "triangle";
    subOsc.frequency.setValueAtTime(100, t);
    subOsc.frequency.exponentialRampToValueAtTime(30, t + 0.7);
    subGain.gain.setValueAtTime(isKill ? 0.55 : 0.4, t);
    subGain.gain.exponentialRampToValueAtTime(0.001, t + 0.75);
    subOsc.connect(subGain);
    subGain.connect(this.sfxGain);
    subOsc.onended = () => subGain.disconnect();
    subOsc.start(t);
    subOsc.stop(t + 0.75);

    if (isKill) {
      const snapOsc = this.ctx.createOscillator();
      const snapGain = this.ctx.createGain();
      snapOsc.type = "sawtooth";
      snapOsc.frequency.setValueAtTime(280, t);
      snapOsc.frequency.exponentialRampToValueAtTime(60, t + 0.22);
      snapGain.gain.setValueAtTime(0.3, t);
      snapGain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
      snapOsc.connect(snapGain);
      snapGain.connect(this.sfxGain);
      snapOsc.onended = () => snapGain.disconnect();
      snapOsc.start(t);
      snapOsc.stop(t + 0.25);
    }
  }

  playDigitalGlitch(duration = 0.4) {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(800, t);
    osc.frequency.setValueAtTime(2400, t + duration * 0.25);
    osc.frequency.setValueAtTime(320, t + duration * 0.5);
    osc.frequency.setValueAtTime(1800, t + duration * 0.75);
    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + duration);
  }

  playMetricImplosion(duration = 1.0) {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1200, t);
    filter.frequency.exponentialRampToValueAtTime(60, t + duration);
    filter.Q.setValueAtTime(8, t);
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(320, t);
    osc.frequency.exponentialRampToValueAtTime(38, t + duration);
    gain.gain.setValueAtTime(0.3, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + duration);
  }

  playClockTicks(count = 9, intervalMs = 120) {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    for (let i = 0; i < count; i++) {
      const tickTime = t + (i * intervalMs) / 1000;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      const freq = 1200 + i * 80;
      osc.frequency.setValueAtTime(freq, tickTime);
      osc.frequency.exponentialRampToValueAtTime(300, tickTime + 0.04);
      gain.gain.setValueAtTime(0.12, tickTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, tickTime + 0.04);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(tickTime);
      osc.stop(tickTime + 0.04);
    }
  }

  playTensorPierce() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1400, t);
    osc.frequency.exponentialRampToValueAtTime(3200, t + 0.1);
    osc.frequency.exponentialRampToValueAtTime(800, t + 0.35);
    gain.gain.setValueAtTime(0.22, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.35);
  }

  playRelativisticDistortion() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(80, t);
    osc.frequency.linearRampToValueAtTime(160, t + 0.25);
    osc.frequency.exponentialRampToValueAtTime(45, t + 0.6);
    gain.gain.setValueAtTime(0.28, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.6);
  }

  playBrownianFlurry() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const hits = [0, 0.18, 0.38];
    const freqs = [350, 480, 220];
    hits.forEach((offset, idx) => {
      const hitTime = t + offset;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freqs[idx], hitTime);
      osc.frequency.exponentialRampToValueAtTime(80, hitTime + 0.12);
      gain.gain.setValueAtTime(0.2, hitTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, hitTime + 0.12);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(hitTime);
      osc.stop(hitTime + 0.12);
    });
  }

  playSingularityPulse() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(440, t);
    osc.frequency.exponentialRampToValueAtTime(70, t + 0.15);
    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.15);
  }

  playSingularityDetonation() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.playMetricImplosion(0.8);
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(110, t + 0.1);
    osc.frequency.exponentialRampToValueAtTime(32, t + 1.2);
    gain.gain.setValueAtTime(0.4, t + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t + 0.1);
    osc.stop(t + 1.2);
  }

  playBitwiseShift() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(520, t);
    osc.frequency.setValueAtTime(1040, t + 0.05);
    osc.frequency.setValueAtTime(2080, t + 0.1);
    gain.gain.setValueAtTime(0.15, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.18);
  }

  playRegisterOverwrite() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(160, t);
    osc.frequency.setValueAtTime(480, t + 0.06);
    osc.frequency.setValueAtTime(120, t + 0.14);
    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.28);
  }

  playParityCheck() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    [880, 1320].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t + idx * 0.08);
      gain.gain.setValueAtTime(0.16, t + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + idx * 0.08 + 0.22);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t + idx * 0.08);
      osc.stop(t + idx * 0.08 + 0.22);
    });
  }

  playClockAcceleration() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const delays = [0, 0.25, 0.48, 0.68, 0.85, 0.99, 1.11, 1.21, 1.3];
    delays.forEach((delay, idx) => {
      const tickTime = t + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(600 + idx * 120, tickTime);
      gain.gain.setValueAtTime(0.12, tickTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, tickTime + 0.04);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(tickTime);
      osc.stop(tickTime + 0.04);
    });
  }

  playGlitchBurst() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(1400, t);
    osc.frequency.setValueAtTime(320, t + 0.03);
    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.08);
  }

  playKernelPanic() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;
    this.playDigitalGlitch(0.6);
    this.playSubBassDrone(1.1, 48);
  }

  scheduleCalmBgmStep(step, targetTime) {
    if (!this.ctx || !this.bgmGain) return;

    const bassNotes = [
      130.81, 130.81, 196.0, 130.81, 123.47, 123.47, 146.83, 98.0, 110.0, 110.0,
      164.81, 110.0, 87.31, 87.31, 98.0, 123.47,
    ];

    const leadNotes = [
      329.63, 392.0, 523.25, 659.25, 293.66, 392.0, 493.88, 587.33, 261.63,
      329.63, 440.0, 523.25, 440.0, 523.25, 493.88, 392.0,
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
      110, 110, 130.81, 164.81, 98, 98, 123.47, 146.83, 87.31, 87.31, 110,
      130.81, 82.41, 82.41, 103.83, 123.47,
    ];

    const leadNotes = [
      440, 523.25, 659.25, 880, 392, 493.88, 587.33, 783.99, 349.23, 440,
      523.25, 698.46, 329.63, 415.3, 493.88, 659.25,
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

  scheduleDefeatBgmStep(step, targetTime) {
    if (!this.ctx || !this.bgmGain) return;

    const bassNotes = [
      110.0, 110.0, 98.0, 98.0, 87.31, 87.31, 82.41, 73.42, 65.41, 65.41, 73.42,
      82.41, 87.31, 87.31, 98.0, 110.0,
    ];

    const leadNotes = [
      440.0, 392.0, 349.23, 329.63, 293.66, 261.63, 246.94, 220.0, 261.63,
      246.94, 220.0, 196.0, 220.0, 246.94, 261.63, 220.0,
    ];

    const idx = step % 16;
    const noteDuration = 0.2;

    const bFreq = bassNotes[idx];
    if (bFreq > 0) {
      const bOsc = this.ctx.createOscillator();
      const bGain = this.ctx.createGain();
      bOsc.type = "sine";
      bOsc.frequency.setValueAtTime(bFreq, targetTime);
      bGain.gain.setValueAtTime(0.24, targetTime);
      bGain.gain.exponentialRampToValueAtTime(0.001, targetTime + noteDuration);
      bOsc.connect(bGain);
      bGain.connect(this.bgmGain);
      bOsc.onended = () => {
        bGain.disconnect();
      };
      bOsc.start(targetTime);
      bOsc.stop(targetTime + noteDuration);
    }

    const lFreq = leadNotes[idx];
    if (lFreq > 0) {
      const lOsc = this.ctx.createOscillator();
      const lGain = this.ctx.createGain();
      lOsc.type = "triangle";
      lOsc.frequency.setValueAtTime(lFreq, targetTime);
      lGain.gain.setValueAtTime(0.12, targetTime);
      lGain.gain.exponentialRampToValueAtTime(
        0.001,
        targetTime + noteDuration * 0.9,
      );
      lOsc.connect(lGain);
      lGain.connect(this.bgmGain);
      lOsc.onended = () => {
        lGain.disconnect();
      };
      lOsc.start(targetTime);
      lOsc.stop(targetTime + noteDuration * 0.9);
    }

    if (idx % 8 === 0) {
      const dOsc = this.ctx.createOscillator();
      const dGain = this.ctx.createGain();
      dOsc.type = "triangle";
      dOsc.frequency.setValueAtTime(55, targetTime);
      dGain.gain.setValueAtTime(0.1, targetTime);
      dGain.gain.exponentialRampToValueAtTime(0.001, targetTime + 0.3);
      dOsc.connect(dGain);
      dGain.connect(this.bgmGain);
      dOsc.onended = () => {
        dGain.disconnect();
      };
      dOsc.start(targetTime);
      dOsc.stop(targetTime + 0.3);
    }
  }

  scheduleVictoryBgmStep(step, targetTime) {
    if (!this.ctx || !this.bgmGain) return;

    const bassNotes = [
      130.81, 130.81, 164.81, 196.0, 261.63, 196.0, 261.63, 329.63, 174.61,
      174.61, 220.0, 261.63, 196.0, 246.94, 293.66, 392.0,
    ];

    const leadNotes = [
      523.25, 659.25, 783.99, 1046.5, 783.99, 880.0, 987.77, 1046.5, 698.46,
      880.0, 1046.5, 1318.5, 783.99, 987.77, 1174.66, 1567.98,
    ];

    const idx = step % 16;
    const noteDuration = 0.11;

    const bFreq = bassNotes[idx];
    if (bFreq > 0) {
      const bOsc = this.ctx.createOscillator();
      const bGain = this.ctx.createGain();
      bOsc.type = "triangle";
      bOsc.frequency.setValueAtTime(bFreq, targetTime);
      bGain.gain.setValueAtTime(0.26, targetTime);
      bGain.gain.exponentialRampToValueAtTime(0.001, targetTime + noteDuration);
      bOsc.connect(bGain);
      bGain.connect(this.bgmGain);
      bOsc.onended = () => {
        bGain.disconnect();
      };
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
      lOsc.onended = () => {
        lGain.disconnect();
      };
      lOsc.start(targetTime);
      lOsc.stop(targetTime + noteDuration * 0.9);
    }

    if (idx % 4 === 0) {
      const kOsc = this.ctx.createOscillator();
      const kGain = this.ctx.createGain();
      kOsc.type = "sine";
      kOsc.frequency.setValueAtTime(150, targetTime);
      kOsc.frequency.exponentialRampToValueAtTime(40, targetTime + 0.04);
      kGain.gain.setValueAtTime(0.2, targetTime);
      kGain.gain.exponentialRampToValueAtTime(0.001, targetTime + 0.045);
      kOsc.connect(kGain);
      kGain.connect(this.bgmGain);
      kOsc.onended = () => {
        kGain.disconnect();
      };
      kOsc.start(targetTime);
      kOsc.stop(targetTime + 0.045);
    } else if (idx % 4 === 2) {
      const sOsc = this.ctx.createOscillator();
      const sGain = this.ctx.createGain();
      sOsc.type = "triangle";
      sOsc.frequency.setValueAtTime(800, targetTime);
      sOsc.frequency.exponentialRampToValueAtTime(120, targetTime + 0.03);
      sGain.gain.setValueAtTime(0.1, targetTime);
      sGain.gain.exponentialRampToValueAtTime(0.001, targetTime + 0.035);
      sOsc.connect(sGain);
      sGain.connect(this.bgmGain);
      sOsc.onended = () => {
        sGain.disconnect();
      };
      sOsc.start(targetTime);
      sOsc.stop(targetTime + 0.035);
    }
  }

  scheduleBgmStep(step, targetTime) {
    if (this.bgmMode === "calm") {
      this.scheduleCalmBgmStep(step, targetTime);
    } else if (this.bgmMode === "defeat") {
      this.scheduleDefeatBgmStep(step, targetTime);
    } else if (this.bgmMode === "victory") {
      this.scheduleVictoryBgmStep(step, targetTime);
    } else {
      this.scheduleBattleBgmStep(step, targetTime);
    }
  }

  setAcceleratedBgmTempo() {
    this.targetStepDuration = this.acceleratedStepDuration;
  }

  resetBgmTempo() {
    this.targetStepDuration = this.baseStepDuration;
    this.activeStepDuration = this.baseStepDuration;
  }

  scheduleNextNotes() {
    if (!this.isBgmPlaying || !this.ctx || !this.bgmGain) return;
    const horizon = this.ctx.currentTime + 0.15;

    while (this.nextNoteTime < horizon) {
      if (this.bgmStep % 16 === 0) {
        this.activeStepDuration = this.targetStepDuration;
      }
      let stepDuration = this.activeStepDuration;
      if (this.bgmMode === "calm") {
        stepDuration = 0.185;
      } else if (this.bgmMode === "defeat") {
        stepDuration = 0.22;
      } else if (this.bgmMode === "victory") {
        stepDuration = 0.115;
      }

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

  playStreakHarmonic(streak = 1) {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const justRatios = [1 / 1, 9 / 8, 5 / 4, 4 / 3, 3 / 2, 5 / 3, 15 / 8, 2 / 1, 9 / 4, 5 / 2];
    const baseFreq = 261.63;
    const clampedStreak = Math.min(10, Math.max(1, Math.floor(streak)));

    const ratio = justRatios[clampedStreak - 1];
    const fundamentalFreq = baseFreq * ratio;
    const octaveFreq = fundamentalFreq * 2;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(fundamentalFreq, t);

    osc2.type = "sine";
    osc2.frequency.setValueAtTime(octaveFreq, t);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.14, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.sfxGain);

    osc1.start(t);
    osc2.start(t);
    osc1.stop(t + 0.46);
    osc2.stop(t + 0.46);
  }

  setCriticalHpState(isCritical) {
    const shouldBeCritical = Boolean(isCritical);
    if (this.isCriticalHp === shouldBeCritical) return;
    this.isCriticalHp = shouldBeCritical;
    this.ensureReady();
    if (!this.ctx || !this.bgmFilter) return;

    const t = this.ctx.currentTime;
    if (shouldBeCritical) {
      this.bgmFilter.frequency.cancelScheduledValues(t);
      this.bgmFilter.frequency.setValueAtTime(this.bgmFilter.frequency.value, t);
      this.bgmFilter.frequency.exponentialRampToValueAtTime(450, t + 0.3);

      if (this.heartbeatInterval) {
        clearInterval(this.heartbeatInterval);
        this.heartbeatInterval = null;
      }

      const pulseHeartbeat = () => {
        if (!this.isCriticalHp || !this.ctx || this.masterMuted || this.sfxMuted) return;
        const now = this.ctx.currentTime;

        const osc1 = this.ctx.createOscillator();
        const gain1 = this.ctx.createGain();
        osc1.type = "sine";
        osc1.frequency.setValueAtTime(55, now);
        osc1.frequency.exponentialRampToValueAtTime(42, now + 0.12);
        gain1.gain.setValueAtTime(0.001, now);
        gain1.gain.linearRampToValueAtTime(0.24, now + 0.02);
        gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc1.connect(gain1);
        gain1.connect(this.sfxGain);
        osc1.start(now);
        osc1.stop(now + 0.15);

        const osc2 = this.ctx.createOscillator();
        const gain2 = this.ctx.createGain();
        const t2 = now + 0.14;
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(50, t2);
        osc2.frequency.exponentialRampToValueAtTime(38, t2 + 0.12);
        gain2.gain.setValueAtTime(0.001, t2);
        gain2.gain.linearRampToValueAtTime(0.18, t2 + 0.02);
        gain2.gain.exponentialRampToValueAtTime(0.001, t2 + 0.14);
        osc2.connect(gain2);
        gain2.connect(this.sfxGain);
        osc2.start(t2);
        osc2.stop(t2 + 0.15);
      };

      pulseHeartbeat();
      this.heartbeatInterval = setInterval(pulseHeartbeat, 850);
    } else {
      if (this.heartbeatInterval) {
        clearInterval(this.heartbeatInterval);
        this.heartbeatInterval = null;
      }
      this.bgmFilter.frequency.cancelScheduledValues(t);
      this.bgmFilter.frequency.setValueAtTime(this.bgmFilter.frequency.value, t);
      this.bgmFilter.frequency.exponentialRampToValueAtTime(20000, t + 0.3);
    }
  }

  playSlashMelee() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.06);
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;

    const bandpass = this.ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.setValueAtTime(1600, t);
    bandpass.Q.setValueAtTime(1.5, t);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);

    whiteNoise.connect(bandpass);
    bandpass.connect(gain);
    gain.connect(this.sfxGain);

    whiteNoise.start(t);
    whiteNoise.stop(t + 0.065);
  }

  playTrueDamageStrike() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(1760, t);
    osc.frequency.exponentialRampToValueAtTime(3520, t + 0.12);

    gain.gain.setValueAtTime(0.28, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.125);
  }

  playShieldShatter() {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const carrier = this.ctx.createOscillator();
    const modulator = this.ctx.createOscillator();
    const modGain = this.ctx.createGain();
    const carrierGain = this.ctx.createGain();

    carrier.type = "sawtooth";
    carrier.frequency.setValueAtTime(440, t);

    modulator.type = "square";
    modulator.frequency.setValueAtTime(880, t);

    const modIndex = 5;
    const modDeviation = 880 * modIndex;
    modGain.gain.setValueAtTime(modDeviation, t);
    modGain.gain.exponentialRampToValueAtTime(1, t + 0.18);

    modulator.connect(modGain);
    modGain.connect(carrier.frequency);

    carrierGain.gain.setValueAtTime(0.3, t);
    carrierGain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);

    carrier.connect(carrierGain);
    carrierGain.connect(this.sfxGain);

    carrier.start(t);
    modulator.start(t);
    carrier.stop(t + 0.23);
    modulator.stop(t + 0.23);

    const tailBufferSize = Math.floor(this.ctx.sampleRate * 0.15);
    const tailBuffer = this.ctx.createBuffer(1, tailBufferSize, this.ctx.sampleRate);
    const tailData = tailBuffer.getChannelData(0);
    for (let i = 0; i < tailBufferSize; i++) {
      tailData[i] = Math.random() * 2 - 1;
    }
    const tailSource = this.ctx.createBufferSource();
    tailSource.buffer = tailBuffer;

    const highpass = this.ctx.createBiquadFilter();
    highpass.type = "highpass";
    highpass.frequency.setValueAtTime(2500, t + 0.05);

    const tailGain = this.ctx.createGain();
    tailGain.gain.setValueAtTime(0.001, t);
    tailGain.gain.setValueAtTime(0.15, t + 0.05);
    tailGain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);

    tailSource.connect(highpass);
    highpass.connect(tailGain);
    tailGain.connect(this.sfxGain);

    tailSource.start(t + 0.05);
    tailSource.stop(t + 0.21);
  }

  playPanicHeartbeat(tempoFactor = 1.0) {
    if (this.masterMuted || this.sfxMuted) return;
    this.ensureReady();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(55, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.14);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(450, t);

    const duration = Math.max(0.12, 0.2 / Math.max(0.5, tempoFactor));
    gain.gain.setValueAtTime(0.42, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + duration + 0.01);
  }

  teardownAudioContext() {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
    this.isCriticalHp = false;
    this.stopBgm();
    this.resetBgmTempo();
    const nodes = [
      this.bgmGain,
      this.bgmFilter,
      this.sfxGain,
      this.masterGain,
      this.compressor,
    ];
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      if (node && typeof node.disconnect === "function") {
        try {
          node.disconnect();
        } catch (_) {}
      }
    }
    this.masterGain = null;
    this.bgmGain = null;
    this.sfxGain = null;
    this.bgmFilter = null;
    this.compressor = null;
    if (
      this.ctx &&
      typeof this.ctx.close === "function" &&
      this.ctx.state !== "closed"
    ) {
      try {
        const closePromise = this.ctx.close();
        if (closePromise && typeof closePromise.catch === "function") {
          closePromise.catch(() => {});
        }
      } catch (_) {}
    }
    this.ctx = null;
    this.isBgmPlaying = false;
  }
}

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.Audio = window.Mathinik.Audio || {};
  window.Mathinik.Audio.SfxSynth = SfxSynth;
  window.SfxSynth = SfxSynth;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = SfxSynth;
}
