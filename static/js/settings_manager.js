class SettingsManager {
  constructor() {
    this.animPacing = localStorage.getItem("mathinik_anim_pacing") || "full";
    this.sfxMuted = localStorage.getItem("mathinik_sfx_muted") === "true";
    this.sfxVolume = parseInt(
      localStorage.getItem("mathinik_sfx_volume") || "50",
      10,
    );
    this.vignette = localStorage.getItem("mathinik_vignette") || "on";

    if (isNaN(this.sfxVolume) || this.sfxVolume < 0 || this.sfxVolume > 100) {
      this.sfxVolume = 50;
    }

    this.sfx = null;
    this.modalEl = null;
    this.volumeSlider = null;
    this.volumeLabel = null;
    this.btnMute = null;
    this.btnVignette = null;
    this.pacingCards = [];
  }

  getSettings() {
    return {
      animPacing: this.animPacing,
      sfxMuted: this.sfxMuted,
      sfxVolume: this.sfxVolume,
      vignette: this.vignette,
    };
  }

  init(sfxInstance = null) {
    if (sfxInstance) {
      this.sfx = sfxInstance;
    } else if (typeof SfxSynth !== "undefined") {
      this.sfx = new SfxSynth();
    }

    if (this.sfx) {
      this.sfx.setVolume(this.sfxVolume / 100);
      this.sfx.setMuted(this.sfxMuted);
    }

    this.applyBodyClasses();
    this.bindDom();
    this.syncDom();
  }

  applyBodyClasses() {
    document.body.classList.remove("anim-reduced", "anim-off");
    if (this.animPacing === "reduced") {
      document.body.classList.add("anim-reduced");
    } else if (this.animPacing === "off") {
      document.body.classList.add("anim-off");
    }

    if (this.vignette === "off") {
      document.body.classList.add("vignette-disabled");
    } else {
      document.body.classList.remove("vignette-disabled");
    }
  }

  bindDom() {
    this.modalEl = document.getElementById("settingsModal");
    this.volumeSliders = [
      document.getElementById("settingsVolumeSlider"),
      document.getElementById("pauseVolumeSlider"),
    ].filter(Boolean);
    this.volumeLabels = [
      document.getElementById("settingsVolumeLabel"),
      document.getElementById("pauseVolumeLabel"),
    ].filter(Boolean);
    this.muteBtns = [
      document.getElementById("btnSettingsMute"),
      document.getElementById("btnPauseMute"),
    ].filter(Boolean);
    this.vignetteBtns = [
      document.getElementById("btnSettingsVignette"),
      document.getElementById("btnPauseVignette"),
    ].filter(Boolean);
    this.pacingCards = Array.from(
      document.querySelectorAll(
        "#animPacingOptions .setting-card, #pauseAnimPacingOptions .setting-card",
      ),
    );

    document.querySelectorAll('[data-action="open-settings"]').forEach((el) => {
      el.addEventListener("click", () => this.open());
    });

    const headerSettingsBtn = document.getElementById("btnSettings");
    if (headerSettingsBtn) {
      headerSettingsBtn.addEventListener("click", () => this.open());
    }

    const homeSettingsBtn = document.getElementById("btnHomeSettings");
    if (homeSettingsBtn) {
      homeSettingsBtn.addEventListener("click", () => this.open());
    }

    const closeBtn = document.getElementById("btnCloseSettings");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => this.close());
    }

    const saveBtn = document.getElementById("btnSaveSettings");
    if (saveBtn) {
      saveBtn.addEventListener("click", () => this.close());
    }

    if (this.modalEl) {
      this.modalEl.addEventListener("click", (e) => {
        if (e.target === this.modalEl) {
          this.close();
        }
      });
    }

    window.addEventListener("keydown", (e) => {
      if (
        e.key === "Escape" &&
        this.modalEl &&
        this.modalEl.classList.contains("active")
      ) {
        this.close();
      }
    });

    let previewDebounce = null;
    this.volumeSliders.forEach((slider) => {
      slider.addEventListener("input", (e) => {
        const val = parseInt(e.target.value, 10);
        this.sfxVolume = val;
        localStorage.setItem("mathinik_sfx_volume", val.toString());

        if (this.sfxMuted && val > 0) {
          this.sfxMuted = false;
          localStorage.setItem("mathinik_sfx_muted", "false");
        }

        if (this.sfx) {
          this.sfx.setVolume(val / 100);
          this.sfx.setMuted(this.sfxMuted);
          if (previewDebounce) clearTimeout(previewDebounce);
          previewDebounce = setTimeout(() => {
            if (!this.sfxMuted) {
              this.sfx.playKeyClick();
            }
          }, 80);
        }

        this.syncDom();
        this.emitChange();
      });
    });

    this.muteBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.sfxMuted = !this.sfxMuted;
        localStorage.setItem("mathinik_sfx_muted", this.sfxMuted.toString());
        if (this.sfx) {
          this.sfx.setMuted(this.sfxMuted);
          if (!this.sfxMuted) {
            this.sfx.playKeyClick();
          }
        }
        this.syncDom();
        this.emitChange();
      });
    });

    this.vignetteBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.vignette = this.vignette === "on" ? "off" : "on";
        localStorage.setItem("mathinik_vignette", this.vignette);
        this.applyBodyClasses();
        this.syncDom();
        if (this.sfx && !this.sfxMuted) {
          this.sfx.playKeyClick();
        }
        this.emitChange();
      });
    });

    this.pacingCards.forEach((card) => {
      card.addEventListener("click", () => {
        const chosen = card.getAttribute("data-value");
        if (chosen) {
          this.animPacing = chosen;
          localStorage.setItem("mathinik_anim_pacing", chosen);
          this.applyBodyClasses();
          this.syncDom();
          if (this.sfx && !this.sfxMuted) {
            this.sfx.playKeyClick();
          }
          this.emitChange();
        }
      });
    });
  }

  syncDom() {
    this.volumeSliders.forEach((slider) => {
      slider.value = this.sfxVolume.toString();
    });
    this.volumeLabels.forEach((label) => {
      label.textContent = `${this.sfxVolume}%`;
    });
    this.muteBtns.forEach((btn) => {
      btn.textContent = this.sfxMuted ? "SFX: MUTED" : "SFX: ON";
    });
    this.vignetteBtns.forEach((btn) => {
      btn.textContent =
        this.vignette === "on" ? "VIGNETTE: ON" : "VIGNETTE: OFF";
    });
    this.pacingCards.forEach((card) => {
      if (card.getAttribute("data-value") === this.animPacing) {
        card.classList.add("active");
      } else {
        card.classList.remove("active");
      }
    });
  }

  emitChange() {
    window.dispatchEvent(
      new CustomEvent("settingsChange", { detail: this.getSettings() }),
    );
  }

  open() {
    if (this.modalEl) {
      this.syncDom();
      this.modalEl.classList.remove("closing");
      this.modalEl.classList.add("active");
      if (this.sfx && !this.sfxMuted) {
        this.sfx.playKeyClick();
      }
    }
  }

  close() {
    if (this.modalEl) {
      this.modalEl.classList.add("closing");
      setTimeout(() => {
        this.modalEl.classList.remove("active");
        this.modalEl.classList.remove("closing");
      }, 190);
      const answerInput = document.getElementById("answerInput");
      if (answerInput && !answerInput.disabled) {
        answerInput.focus();
      }
    }
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = SettingsManager;
} else if (typeof window !== "undefined") {
  window.SettingsManager = SettingsManager;
}
