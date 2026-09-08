class SettingsManager {
  constructor() {
    this.animPacing = localStorage.getItem("mathinik_anim_pacing") || "full";
    this.vfxQuality = localStorage.getItem("mathinik_vfx") || "full";
    this.vignette = localStorage.getItem("mathinik_vignette") || "on";
    this.screenShake = localStorage.getItem("mathinik_shake") || "full";

    this.masterMuted = localStorage.getItem("mathinik_master_muted") === "true";
    this.masterVolume = parseInt(
      localStorage.getItem("mathinik_master_volume") || "70",
      10,
    );
    this.preMuteMaster = parseInt(
      localStorage.getItem("mathinik_master_premute") || "70",
      10,
    );

    this.bgmMuted = localStorage.getItem("mathinik_bgm_muted") === "true";
    this.bgmVolume = parseInt(
      localStorage.getItem("mathinik_bgm_volume") || "60",
      10,
    );
    this.preMuteBgm = parseInt(
      localStorage.getItem("mathinik_bgm_premute") || "60",
      10,
    );

    this.sfxMuted = localStorage.getItem("mathinik_sfx_muted") === "true";
    this.sfxVolume = parseInt(
      localStorage.getItem("mathinik_sfx_volume") || "80",
      10,
    );
    this.preMuteSfx = parseInt(
      localStorage.getItem("mathinik_sfx_premute") || "80",
      10,
    );

    if (
      isNaN(this.masterVolume) ||
      this.masterVolume < 0 ||
      this.masterVolume > 100
    ) {
      this.masterVolume = 70;
    }
    if (
      isNaN(this.preMuteMaster) ||
      this.preMuteMaster < 0 ||
      this.preMuteMaster > 100
    ) {
      this.preMuteMaster = 70;
    }

    if (isNaN(this.bgmVolume) || this.bgmVolume < 0 || this.bgmVolume > 100) {
      this.bgmVolume = 60;
    }
    if (
      isNaN(this.preMuteBgm) ||
      this.preMuteBgm < 0 ||
      this.preMuteBgm > 100
    ) {
      this.preMuteBgm = 60;
    }

    if (isNaN(this.sfxVolume) || this.sfxVolume < 0 || this.sfxVolume > 100) {
      this.sfxVolume = 80;
    }
    if (
      isNaN(this.preMuteSfx) ||
      this.preMuteSfx < 0 ||
      this.preMuteSfx > 100
    ) {
      this.preMuteSfx = 80;
    }

    this.sfx = null;
    this.domBound = false;
    this.modalEl = null;

    this.masterSliders = [];
    this.masterLabels = [];
    this.masterMuteBtns = [];

    this.bgmSliders = [];
    this.bgmLabels = [];
    this.bgmMuteBtns = [];

    this.sfxSliders = [];
    this.sfxLabels = [];
    this.sfxMuteBtns = [];

    this.vignetteBtns = [];
    this.pacingCards = [];
    this.vfxCards = [];
    this.shakeCards = [];
  }

  getSettings() {
    return {
      animPacing: this.animPacing,
      vfxQuality: this.vfxQuality,
      vignette: this.vignette,
      screenShake: this.screenShake,
      masterMuted: this.masterMuted,
      masterVolume: this.masterVolume,
      bgmMuted: this.bgmMuted,
      bgmVolume: this.bgmVolume,
      sfxMuted: this.sfxMuted,
      sfxVolume: this.sfxVolume,
    };
  }

  init(sfxInstance = null) {
    if (sfxInstance) {
      this.sfx = sfxInstance;
    } else if (typeof SfxSynth !== "undefined") {
      this.sfx = new SfxSynth();
    }

    if (this.sfx) {
      if (typeof this.sfx.setMasterVolume === "function") {
        this.sfx.setMasterVolume(this.masterVolume / 100, false);
        this.sfx.setMasterMuted(this.masterMuted);
        this.sfx.setBgmVolume(this.bgmVolume / 100, false);
        this.sfx.setBgmMuted(this.bgmMuted);
        this.sfx.setSfxVolume(this.sfxVolume / 100, false);
        this.sfx.setSfxMuted(this.sfxMuted);
      } else {
        this.sfx.setVolume(this.masterVolume / 100);
        this.sfx.setMuted(this.masterMuted);
      }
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

    document.body.classList.remove("vfx-full", "vfx-reduced", "vfx-off");
    if (this.vfxQuality === "reduced") {
      document.body.classList.add("vfx-reduced");
    } else if (this.vfxQuality === "off") {
      document.body.classList.add("vfx-off");
    } else {
      document.body.classList.add("vfx-full");
    }

    document.body.classList.remove("shake-full", "shake-reduced", "shake-off");
    if (this.screenShake === "reduced") {
      document.body.classList.add("shake-reduced");
    } else if (this.screenShake === "off") {
      document.body.classList.add("shake-off");
    } else {
      document.body.classList.add("shake-full");
    }

    if (this.vignette === "off") {
      document.body.classList.add("vignette-disabled");
    } else {
      document.body.classList.remove("vignette-disabled");
    }
  }

  bindDom() {
    if (this.domBound) return;
    this.domBound = true;

    this.modalEl = document.getElementById("settingsModal");

    this.masterSliders = [
      document.getElementById("settingsMasterSlider"),
      document.getElementById("pauseMasterSlider"),
      document.getElementById("settingsVolumeSlider"),
      document.getElementById("pauseVolumeSlider"),
    ].filter(Boolean);

    this.masterLabels = [
      document.getElementById("settingsMasterLabel"),
      document.getElementById("pauseMasterLabel"),
      document.getElementById("settingsVolumeLabel"),
      document.getElementById("pauseVolumeLabel"),
    ].filter(Boolean);

    this.masterMuteBtns = [
      document.getElementById("btnSettingsMasterMute"),
      document.getElementById("btnPauseMasterMute"),
    ].filter(Boolean);

    this.bgmSliders = [
      document.getElementById("settingsBgmSlider"),
      document.getElementById("pauseBgmSlider"),
    ].filter(Boolean);

    this.bgmLabels = [
      document.getElementById("settingsBgmLabel"),
      document.getElementById("pauseBgmLabel"),
    ].filter(Boolean);

    this.bgmMuteBtns = [
      document.getElementById("btnSettingsBgmMute"),
      document.getElementById("btnPauseBgmMute"),
    ].filter(Boolean);

    this.sfxSliders = [
      document.getElementById("settingsSfxSlider"),
      document.getElementById("pauseSfxSlider"),
    ].filter(Boolean);

    this.sfxLabels = [
      document.getElementById("settingsSfxLabel"),
      document.getElementById("pauseSfxLabel"),
    ].filter(Boolean);

    this.sfxMuteBtns = [
      document.getElementById("btnSettingsSfxMute"),
      document.getElementById("btnPauseSfxMute"),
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

    this.vfxCards = Array.from(
      document.querySelectorAll(
        "#vfxOptions .setting-card, #pauseVfxOptions .setting-card",
      ),
    );

    this.shakeCards = Array.from(
      document.querySelectorAll(
        "#shakeOptions .setting-card, #pauseShakeOptions .setting-card",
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

    let masterDebounce = null;
    this.masterSliders.forEach((slider) => {
      slider.addEventListener("input", (e) => {
        const val = parseInt(e.target.value, 10);
        this.masterVolume = val;
        localStorage.setItem("mathinik_master_volume", val.toString());

        if (val > 0) {
          this.masterMuted = false;
          this.preMuteMaster = val;
          localStorage.setItem("mathinik_master_muted", "false");
          localStorage.setItem("mathinik_master_premute", val.toString());
        } else {
          this.masterMuted = true;
          localStorage.setItem("mathinik_master_muted", "true");
        }

        if (this.sfx) {
          if (typeof this.sfx.setMasterVolume === "function") {
            this.sfx.setMasterVolume(val / 100);
          } else {
            this.sfx.setVolume(val / 100);
          }
          if (masterDebounce) clearTimeout(masterDebounce);
          masterDebounce = setTimeout(() => {
            if (!this.masterMuted && !this.sfxMuted && this.sfx.playKeyClick) {
              this.sfx.playKeyClick();
            }
          }, 80);
        }

        this.syncDom();
        this.emitChange();
      });
    });

    this.masterMuteBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.masterMuted = !this.masterMuted;
        localStorage.setItem(
          "mathinik_master_muted",
          this.masterMuted.toString(),
        );

        if (this.masterMuted) {
          if (this.masterVolume > 0) {
            this.preMuteMaster = this.masterVolume;
            localStorage.setItem(
              "mathinik_master_premute",
              this.preMuteMaster.toString(),
            );
          }
        } else {
          this.masterVolume = this.preMuteMaster > 0 ? this.preMuteMaster : 70;
          localStorage.setItem(
            "mathinik_master_volume",
            this.masterVolume.toString(),
          );
        }

        if (this.sfx) {
          if (typeof this.sfx.setMasterMuted === "function") {
            this.sfx.setMasterMuted(this.masterMuted);
          } else {
            this.sfx.setMuted(this.masterMuted);
          }
          if (!this.masterMuted && !this.sfxMuted && this.sfx.playKeyClick) {
            this.sfx.playKeyClick();
          }
        }

        this.syncDom();
        this.emitChange();
      });
    });

    this.bgmSliders.forEach((slider) => {
      slider.addEventListener("input", (e) => {
        const val = parseInt(e.target.value, 10);
        this.bgmVolume = val;
        localStorage.setItem("mathinik_bgm_volume", val.toString());

        if (val > 0) {
          this.bgmMuted = false;
          this.preMuteBgm = val;
          localStorage.setItem("mathinik_bgm_muted", "false");
          localStorage.setItem("mathinik_bgm_premute", val.toString());
        } else {
          this.bgmMuted = true;
          localStorage.setItem("mathinik_bgm_muted", "true");
        }

        if (this.sfx && typeof this.sfx.setBgmVolume === "function") {
          this.sfx.setBgmVolume(val / 100);
        }

        this.syncDom();
        this.emitChange();
      });
    });

    this.bgmMuteBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.bgmMuted = !this.bgmMuted;
        localStorage.setItem("mathinik_bgm_muted", this.bgmMuted.toString());

        if (this.bgmMuted) {
          if (this.bgmVolume > 0) {
            this.preMuteBgm = this.bgmVolume;
            localStorage.setItem(
              "mathinik_bgm_premute",
              this.preMuteBgm.toString(),
            );
          }
        } else {
          this.bgmVolume = this.preMuteBgm > 0 ? this.preMuteBgm : 60;
          localStorage.setItem(
            "mathinik_bgm_volume",
            this.bgmVolume.toString(),
          );
        }

        if (this.sfx && typeof this.sfx.setBgmMuted === "function") {
          this.sfx.setBgmMuted(this.bgmMuted);
        }

        this.syncDom();
        this.emitChange();
      });
    });

    let sfxDebounce = null;
    this.sfxSliders.forEach((slider) => {
      slider.addEventListener("input", (e) => {
        const val = parseInt(e.target.value, 10);
        this.sfxVolume = val;
        localStorage.setItem("mathinik_sfx_volume", val.toString());

        if (val > 0) {
          this.sfxMuted = false;
          this.preMuteSfx = val;
          localStorage.setItem("mathinik_sfx_muted", "false");
          localStorage.setItem("mathinik_sfx_premute", val.toString());
        } else {
          this.sfxMuted = true;
          localStorage.setItem("mathinik_sfx_muted", "true");
        }

        if (this.sfx && typeof this.sfx.setSfxVolume === "function") {
          this.sfx.setSfxVolume(val / 100);
          if (sfxDebounce) clearTimeout(sfxDebounce);
          sfxDebounce = setTimeout(() => {
            if (!this.masterMuted && !this.sfxMuted && this.sfx.playKeyClick) {
              this.sfx.playKeyClick();
            }
          }, 80);
        }

        this.syncDom();
        this.emitChange();
      });
    });

    this.sfxMuteBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.sfxMuted = !this.sfxMuted;
        localStorage.setItem("mathinik_sfx_muted", this.sfxMuted.toString());

        if (this.sfxMuted) {
          if (this.sfxVolume > 0) {
            this.preMuteSfx = this.sfxVolume;
            localStorage.setItem(
              "mathinik_sfx_premute",
              this.preMuteSfx.toString(),
            );
          }
        } else {
          this.sfxVolume = this.preMuteSfx > 0 ? this.preMuteSfx : 80;
          localStorage.setItem(
            "mathinik_sfx_volume",
            this.sfxVolume.toString(),
          );
        }

        if (this.sfx && typeof this.sfx.setSfxMuted === "function") {
          this.sfx.setSfxMuted(this.sfxMuted);
          if (!this.masterMuted && !this.sfxMuted && this.sfx.playKeyClick) {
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
        if (
          this.sfx &&
          !this.masterMuted &&
          !this.sfxMuted &&
          this.sfx.playKeyClick
        ) {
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
          if (
            this.sfx &&
            !this.masterMuted &&
            !this.sfxMuted &&
            this.sfx.playKeyClick
          ) {
            this.sfx.playKeyClick();
          }
          this.emitChange();
        }
      });
    });

    this.vfxCards.forEach((card) => {
      card.addEventListener("click", () => {
        const chosen = card.getAttribute("data-value");
        if (chosen) {
          this.vfxQuality = chosen;
          localStorage.setItem("mathinik_vfx", chosen);
          this.applyBodyClasses();
          this.syncDom();
          if (
            this.sfx &&
            !this.masterMuted &&
            !this.sfxMuted &&
            this.sfx.playKeyClick
          ) {
            this.sfx.playKeyClick();
          }
          this.emitChange();
        }
      });
    });

    this.shakeCards.forEach((card) => {
      card.addEventListener("click", () => {
        const chosen = card.getAttribute("data-value");
        if (chosen) {
          this.screenShake = chosen;
          localStorage.setItem("mathinik_shake", chosen);
          this.applyBodyClasses();
          this.syncDom();
          if (
            this.sfx &&
            !this.masterMuted &&
            !this.sfxMuted &&
            this.sfx.playKeyClick
          ) {
            this.sfx.playKeyClick();
          }
          this.emitChange();
        }
      });
    });
  }

  syncDom() {
    this.masterSliders.forEach((slider) => {
      slider.value = (this.masterMuted ? 0 : this.masterVolume).toString();
    });
    this.masterLabels.forEach((label) => {
      label.textContent = this.masterMuted ? "MUTED" : `${this.masterVolume}%`;
    });
    this.masterMuteBtns.forEach((btn) => {
      const isMuted = this.masterMuted || this.masterVolume === 0;
      btn.textContent = isMuted ? "🔇" : this.masterVolume > 50 ? "🔊" : "🔉";
      if (isMuted) {
        btn.classList.add("is-muted");
      } else {
        btn.classList.remove("is-muted");
      }
    });

    this.bgmSliders.forEach((slider) => {
      slider.value = (this.bgmMuted ? 0 : this.bgmVolume).toString();
    });
    this.bgmLabels.forEach((label) => {
      label.textContent = this.bgmMuted ? "MUTED" : `${this.bgmVolume}%`;
    });
    this.bgmMuteBtns.forEach((btn) => {
      const isMuted = this.bgmMuted || this.bgmVolume === 0;
      btn.textContent = isMuted ? "🔇" : this.bgmVolume > 50 ? "🔊" : "🔉";
      if (isMuted) {
        btn.classList.add("is-muted");
      } else {
        btn.classList.remove("is-muted");
      }
    });

    this.sfxSliders.forEach((slider) => {
      slider.value = (this.sfxMuted ? 0 : this.sfxVolume).toString();
    });
    this.sfxLabels.forEach((label) => {
      label.textContent = this.sfxMuted ? "MUTED" : `${this.sfxVolume}%`;
    });
    this.sfxMuteBtns.forEach((btn) => {
      const isMuted = this.sfxMuted || this.sfxVolume === 0;
      btn.textContent = isMuted ? "🔇" : this.sfxVolume > 50 ? "🔊" : "🔉";
      if (isMuted) {
        btn.classList.add("is-muted");
      } else {
        btn.classList.remove("is-muted");
      }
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

    this.vfxCards.forEach((card) => {
      if (card.getAttribute("data-value") === this.vfxQuality) {
        card.classList.add("active");
      } else {
        card.classList.remove("active");
      }
    });

    this.shakeCards.forEach((card) => {
      if (card.getAttribute("data-value") === this.screenShake) {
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
      if (
        this.sfx &&
        !this.masterMuted &&
        !this.sfxMuted &&
        this.sfx.playKeyClick
      ) {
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

  openModal() {
    this.open();
  }

  closeModal() {
    this.close();
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = SettingsManager;
} else if (typeof window !== "undefined") {
  window.SettingsManager = SettingsManager;
}
