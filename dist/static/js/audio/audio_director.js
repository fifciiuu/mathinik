class AudioDirector {
  constructor(options = {}) {
    this.ctx = null;
    this.masterGain = null;
    this.bgmGain = null;
    this.sfxGain = null;
    this.uiGain = null;
    this.bgmFilter = null;

    this.masterVolume = options.masterVolume ?? 0.7;
    this.masterMuted = options.masterMuted ?? false;
    this.bgmVolume = options.bgmVolume ?? 0.6;
    this.bgmMuted = options.bgmMuted ?? false;
    this.sfxVolume = options.sfxVolume ?? 0.8;
    this.sfxMuted = options.sfxMuted ?? false;
    this.uiVolume = options.uiVolume ?? 0.8;
    this.uiMuted = options.uiMuted ?? false;

    this.maxConcurrentVoices = options.maxConcurrentVoices || 12;
    this.activeVoiceCount = 0;
    this.isUnlocked = false;

    if (typeof window !== "undefined") {
      this.attachMobileUnlock();
    }
  }

  attachMobileUnlock() {
    const unlockHandler = () => {
      this.ensureReady();
      if (this.ctx && this.ctx.state === "running") {
        this.isUnlocked = true;
        window.removeEventListener("pointerdown", unlockHandler, true);
        window.removeEventListener("touchstart", unlockHandler, true);
        window.removeEventListener("keydown", unlockHandler, true);
      }
    };

    window.addEventListener("pointerdown", unlockHandler, {
      once: true,
      capture: true,
    });
    window.addEventListener("touchstart", unlockHandler, {
      once: true,
      capture: true,
    });
    window.addEventListener("keydown", unlockHandler, {
      once: true,
      capture: true,
    });
  }

  init() {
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

    if (!AudioContextClass) return;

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

    this.uiGain = this.ctx.createGain();
    this.uiGain.connect(this.masterGain);

    this.applyGains();
  }

  ensureReady() {
    if (!this.ctx) {
      this.init();
    } else if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  applyGains() {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    const m = this.masterMuted ? 0 : this.masterVolume;
    this.masterGain.gain.setValueAtTime(m, t);

    const b = this.bgmMuted ? 0 : this.bgmVolume * 0.45;
    this.bgmGain.gain.setValueAtTime(b, t);

    const s = this.sfxMuted ? 0 : this.sfxVolume * 0.65;
    this.sfxGain.gain.setValueAtTime(s, t);

    const u = this.uiMuted ? 0 : this.uiVolume * 0.65;
    this.uiGain.gain.setValueAtTime(u, t);
  }

  requestVoiceSlot() {
    if (this.activeVoiceCount >= this.maxConcurrentVoices) {
      return false;
    }
    this.activeVoiceCount++;
    return true;
  }

  releaseVoiceSlot() {
    if (this.activeVoiceCount > 0) {
      this.activeVoiceCount--;
    }
  }

  createOscillatorVoice(bus = "sfx") {
    if (!this.requestVoiceSlot()) return null;
    this.ensureReady();
    if (!this.ctx) {
      this.releaseVoiceSlot();
      return null;
    }

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const targetBus =
      bus === "bgm" ? this.bgmGain : bus === "ui" ? this.uiGain : this.sfxGain;

    osc.connect(gain);
    gain.connect(targetBus);

    let released = false;
    const release = () => {
      if (released) return;
      released = true;
      this.releaseVoiceSlot();
      try {
        osc.disconnect();
        gain.disconnect();
      } catch (e) {}
    };

    osc.onended = release;
    return { osc, gain, release };
  }

  teardown() {
    if (this.ctx) {
      try {
        this.ctx.close();
      } catch (e) {}
      this.ctx = null;
    }
    this.activeVoiceCount = 0;
  }
}

const defaultAudioDirector = new AudioDirector();

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.Audio = window.Mathinik.Audio || {};
  window.Mathinik.Audio.AudioDirector = defaultAudioDirector;
  window.AudioDirector = defaultAudioDirector;
  window.AudioDirectorClass = AudioDirector;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    AudioDirector,
    defaultAudioDirector,
  };
}
