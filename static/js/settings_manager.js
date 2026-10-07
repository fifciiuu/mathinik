class SettingsManager {
  constructor() {
    let storedPacing = "standard";
    try {
      let raw =
        localStorage.getItem("mathinik_pacing") ||
        localStorage.getItem("mathinik_anim_pacing") ||
        "standard";
      if (raw === "off") raw = "snappy";
      else if (raw === "reduced") raw = "standard";
      else if (raw === "full" || raw === "normal") raw = "cinematic";
      storedPacing = ["snappy", "standard", "cinematic"].includes(raw)
        ? raw
        : "standard";
      localStorage.setItem("mathinik_pacing", storedPacing);
      localStorage.setItem("mathinik_anim_pacing", storedPacing);
    } catch (e) {}
    this.animPacing = storedPacing;
    this.pacingDescriptions = {
      snappy: "Hyper-fast arcade cadence with instant text reveals and zero animation delays.",
      standard: "Balanced gameplay rhythm with crisp combat flow and responsive impact staging.",
      cinematic: "Deliberate, dramatic choreography with full kinetic wind-ups and extended visual spectacle.",
    };

    let storedPreset = "medium";
    try {
      storedPreset =
        localStorage.getItem("mathinik_graphics_preset") || "medium";
    } catch (e) {}
    this.graphicsPreset = storedPreset;

    let storedFps = 60;
    try {
      const rawFps = localStorage.getItem("mathinik_target_fps");
      if (rawFps === "uncapped") {
        storedFps = "uncapped";
      } else if (rawFps) {
        const parsedFps = parseInt(rawFps, 10);
        storedFps = [30, 60, 120].includes(parsedFps) ? parsedFps : 60;
      } else if (storedPreset === "low") {
        storedFps = 30;
      } else if (storedPreset === "high") {
        storedFps = 120;
      } else {
        storedFps = 60;
      }
    } catch (e) {}
    this.targetFps = storedFps;

    let storedParticles = "on";
    try {
      storedParticles = localStorage.getItem("mathinik_particles") || "on";
    } catch (e) {}
    this.particles = storedParticles;

    let storedVfx = "full";
    try {
      storedVfx = localStorage.getItem("mathinik_vfx") || "full";
    } catch (e) {}
    this.vfxQuality = storedVfx;

    let storedVignette = "on";
    try {
      storedVignette = localStorage.getItem("mathinik_vignette") || "on";
    } catch (e) {}
    this.vignette = storedVignette;

    let storedShake = "full";
    try {
      storedShake = localStorage.getItem("mathinik_shake") || "full";
    } catch (e) {}
    this.screenShake = storedShake;

    let storedRazors = "on";
    try {
      storedRazors = localStorage.getItem("mathinik_razors_edge") || "on";
    } catch (e) {}
    this.razorsEdge = storedRazors;

    let storedCursorFx = "off";
    try {
      storedCursorFx =
        localStorage.getItem("mathinik_cursor_effects") ||
        (storedPreset === "high" ? "on" : "off");
    } catch (e) {}
    this.cursorEffects = storedCursorFx;

    try {
      sessionStorage.removeItem("mathinik_settings_tab");
      localStorage.removeItem("mathinik_settings_tab");
    } catch (e) {}
    this.activeTab = "graphics";

    this.masterMuted = false;
    try {
      this.masterMuted =
        localStorage.getItem("mathinik_master_muted") === "true";
    } catch (e) {}

    let rawMaster = "70";
    try {
      rawMaster =
        localStorage.getItem("mathinik_volume_master") ||
        localStorage.getItem("mathinik_master_volume") ||
        "70";
    } catch (e) {}
    this.masterVolume = parseInt(rawMaster, 10);

    let rawPreMaster = "70";
    try {
      rawPreMaster = localStorage.getItem("mathinik_master_premute") || "70";
    } catch (e) {}
    this.preMuteMaster = parseInt(rawPreMaster, 10);

    this.bgmMuted = false;
    try {
      this.bgmMuted = localStorage.getItem("mathinik_bgm_muted") === "true";
    } catch (e) {}

    let rawBgm = "60";
    try {
      rawBgm =
        localStorage.getItem("mathinik_volume_bgm") ||
        localStorage.getItem("mathinik_bgm_volume") ||
        "60";
    } catch (e) {}
    this.bgmVolume = parseInt(rawBgm, 10);

    let rawPreBgm = "60";
    try {
      rawPreBgm = localStorage.getItem("mathinik_bgm_premute") || "60";
    } catch (e) {}
    this.preMuteBgm = parseInt(rawPreBgm, 10);

    this.sfxMuted = false;
    try {
      this.sfxMuted = localStorage.getItem("mathinik_sfx_muted") === "true";
    } catch (e) {}

    let rawSfx = "80";
    try {
      rawSfx =
        localStorage.getItem("mathinik_volume_sfx") ||
        localStorage.getItem("mathinik_sfx_volume") ||
        "80";
    } catch (e) {}
    this.sfxVolume = parseInt(rawSfx, 10);

    let rawPreSfx = "80";
    try {
      rawPreSfx = localStorage.getItem("mathinik_sfx_premute") || "80";
    } catch (e) {}
    this.preMuteSfx = parseInt(rawPreSfx, 10);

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

    let storedDynamicScaling = false;
    try {
      storedDynamicScaling =
        localStorage.getItem("mathinik_dynamic_scaling") === "true";
    } catch (e) {}
    this.dynamicMathScaling = storedDynamicScaling;

    let storedGhostPacing = false;
    try {
      storedGhostPacing =
        localStorage.getItem("mathinik_ghost_pacing") === "true";
    } catch (e) {}
    this.ghostPacing = storedGhostPacing;

    const isTouch =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(pointer: coarse)").matches;
    this.virtualKeyboard = Boolean(isTouch);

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
    this.particleBtns = [];
    this.cursorFxBtns = [];
    this.dynamicScalingBtns = [];
    this.ghostPacingBtns = [];
    this.pacingCards = [];
    this.vfxCards = [];
    this.shakeCards = [];
    this.presetCards = [];
  }

  getSettings() {
    return {
      animPacing: this.animPacing,
      graphicsPreset: this.graphicsPreset,
      targetFps: this.targetFps,
      particles: this.particles,
      vfxQuality: this.vfxQuality,
      vignette: this.vignette,
      screenShake: this.screenShake,
      razorsEdge: this.razorsEdge,
      cursorEffects: this.cursorEffects,
      dynamicMathScaling: this.dynamicMathScaling,
      ghostPacing: this.ghostPacing,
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
    this.checkEnrollmentAlert();
  }

  applyBodyClasses() {
    document.body.classList.remove(
      "anim-reduced",
      "anim-off",
      "pacing-snappy",
      "pacing-standard",
      "pacing-cinematic",
    );
    if (this.animPacing === "snappy" || this.animPacing === "off") {
      document.body.classList.add("pacing-snappy");
    } else if (
      this.animPacing === "standard" ||
      this.animPacing === "reduced"
    ) {
      document.body.classList.add("pacing-standard");
    } else {
      document.body.classList.add("pacing-cinematic");
    }

    document.body.classList.remove("perf-low", "particles-off");
    const isParticlesOff = this.particles === "off" || this.particles === false;
    if (this.graphicsPreset === "low" || isParticlesOff) {
      document.body.classList.add("particles-off");
      if (this.graphicsPreset === "low") {
        document.body.classList.add("perf-low");
      }
    }

    document.body.classList.toggle("vfx-off", this.vfxQuality === "off");
    document.body.classList.toggle(
      "vfx-reduced",
      this.vfxQuality === "reduced",
    );
    document.body.classList.toggle(
      "vfx-full",
      this.vfxQuality === "full" ||
        (!this.vfxQuality &&
          this.vfxQuality !== "off" &&
          this.vfxQuality !== "reduced"),
    );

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

    if (this.razorsEdge === "off") {
      document.body.classList.add("razors-edge-disabled");
    } else {
      document.body.classList.remove("razors-edge-disabled");
    }

    if (this.cursorEffects === "on" || this.cursorEffects === true) {
      document.body.classList.add("cursor-fx-on");
      if (document.documentElement) document.documentElement.classList.add("cursor-fx-on");
    } else {
      document.body.classList.remove("cursor-fx-on");
      if (document.documentElement) document.documentElement.classList.remove("cursor-fx-on");
    }
  }

  evaluateGraphicsPreset() {
    const isParticlesOff = this.particles === "off" || this.particles === false;
    const isParticlesOn = this.particles === "on" || this.particles === true;
    const isCursorFxOn = this.cursorEffects === "on" || this.cursorEffects === true;

    if (
      this.screenShake === "off" &&
      this.vignette === "off" &&
      isParticlesOff &&
      this.vfxQuality === "off" &&
      (this.targetFps === 30 || !this.targetFps) &&
      !isCursorFxOn
    ) {
      this.graphicsPreset = "low";
    } else if (
      this.screenShake === "reduced" &&
      this.vignette === "off" &&
      isParticlesOn &&
      this.vfxQuality === "reduced" &&
      (this.targetFps === 60 || !this.targetFps) &&
      !isCursorFxOn
    ) {
      this.graphicsPreset = "medium";
    } else if (
      this.screenShake === "full" &&
      this.vignette === "on" &&
      isParticlesOn &&
      this.vfxQuality === "full" &&
      (this.targetFps === 120 || !this.targetFps) &&
      isCursorFxOn
    ) {
      this.graphicsPreset = "high";
    } else {
      this.graphicsPreset = "custom";
    }
    try {
      localStorage.setItem("mathinik_graphics_preset", this.graphicsPreset);
    } catch (e) {}
  }

  setGraphicsPreset(preset) {
    if (preset === "custom") return;
    this.graphicsPreset = preset;
    try {
      localStorage.setItem("mathinik_graphics_preset", preset);
    } catch (e) {}

    if (preset === "low") {
      this.screenShake = "off";
      this.vignette = "off";
      this.particles = "off";
      this.vfxQuality = "off";
      this.targetFps = 30;
      this.cursorEffects = "off";
    } else if (preset === "medium") {
      this.screenShake = "reduced";
      this.vignette = "off";
      this.particles = "on";
      this.vfxQuality = "reduced";
      this.targetFps = 60;
      this.cursorEffects = "off";
    } else if (preset === "high") {
      this.screenShake = "full";
      this.vignette = "on";
      this.particles = "on";
      this.vfxQuality = "full";
      this.targetFps = 120;
      this.cursorEffects = "on";
    }

    try {
      localStorage.setItem("mathinik_shake", this.screenShake);
      localStorage.setItem("mathinik_vignette", this.vignette);
      localStorage.setItem("mathinik_particles", this.particles);
      localStorage.setItem("mathinik_vfx", this.vfxQuality);
      localStorage.setItem("mathinik_target_fps", this.targetFps);
      localStorage.setItem("mathinik_cursor_effects", this.cursorEffects);
    } catch (e) {}

    if (
      typeof window !== "undefined" &&
      window.combatEngine &&
      typeof window.combatEngine.setTargetFps === "function"
    ) {
      window.combatEngine.setTargetFps(this.targetFps);
    }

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

  setCursorEffects(val) {
    const next = val === "on" || val === true ? "on" : "off";
    this.cursorEffects = next;
    try {
      localStorage.setItem("mathinik_cursor_effects", next);
    } catch (e) {}
    this.evaluateGraphicsPreset();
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

  setTargetFps(fps) {
    if (fps === "uncapped") {
      this.targetFps = "uncapped";
      this.graphicsPreset = "custom";
    } else {
      const parsed = parseInt(fps, 10);
      this.targetFps = [30, 60, 120].includes(parsed) ? parsed : 60;
      this.evaluateGraphicsPreset();
    }
    try {
      localStorage.setItem("mathinik_target_fps", this.targetFps);
      localStorage.setItem("mathinik_graphics_preset", this.graphicsPreset);
    } catch (e) {}
    if (
      typeof window !== "undefined" &&
      window.combatEngine &&
      typeof window.combatEngine.setTargetFps === "function"
    ) {
      window.combatEngine.setTargetFps(this.targetFps);
    }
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

  setActiveTab(tabName) {
    if (!["graphics", "audio", "gameplay", "account"].includes(tabName)) {
      tabName = "graphics";
    }
    this.activeTab = tabName;
    this.syncTabs();
    if (tabName === "account") {
      this.syncAccountTab();
      if (typeof StorageManager !== "undefined" && StorageManager.dismissEnrollmentAlert) {
        StorageManager.dismissEnrollmentAlert();
      }
      this.dismissAlertDots();
    }
  }

  syncTabs() {
    const containers = [
      document.getElementById("settingsModal"),
      document.getElementById("pauseTabSettings"),
    ].filter(Boolean);

    containers.forEach((container) => {
      const tabBtns = container.querySelectorAll(".settings-tab-btn");
      tabBtns.forEach((btn) => {
        const target = btn.getAttribute("data-tab");
        if (target === this.activeTab) {
          btn.classList.add("active");
        } else {
          btn.classList.remove("active");
        }
      });

      const panes = container.querySelectorAll(".settings-tab-pane");
      panes.forEach((pane) => {
        const paneTab = pane.getAttribute("data-tab");
        if (paneTab === this.activeTab) {
          pane.classList.add("active");
          pane.style.display = "";
        } else {
          pane.classList.remove("active");
          pane.style.display = "none";
        }
      });
    });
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

    const tabContainers = [
      document.getElementById("settingsModal"),
      document.getElementById("pauseTabSettings"),
    ].filter(Boolean);

    tabContainers.forEach((container) => {
      container.querySelectorAll(".settings-tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const tab = btn.getAttribute("data-tab");
          if (tab) {
            this.setActiveTab(tab);
            if (
              this.sfx &&
              !this.masterMuted &&
              !this.sfxMuted &&
              this.sfx.playKeyClick
            ) {
              this.sfx.playKeyClick();
            }
          }
        });
      });
    });

    this.presetCards = Array.from(
      document.querySelectorAll(
        "#presetOptions .setting-card, #pausePresetOptions .setting-card, [data-preset]",
      ),
    );
    this.presetCards.forEach((card) => {
      card.addEventListener("click", () => {
        const preset = card.getAttribute("data-preset");
        if (preset) {
          this.setGraphicsPreset(preset);
        }
      });
    });

    this.fpsCards = Array.from(
      document.querySelectorAll(
        "#fpsOptions .preset-pill-btn, #pauseFpsOptions .preset-pill-btn, [data-fps]",
      ),
    );
    this.fpsCards.forEach((card) => {
      card.addEventListener("click", () => {
        const fps = card.getAttribute("data-fps");
        if (fps) {
          this.setTargetFps(fps);
        }
      });
    });

    this.vignetteBtns = [
      document.getElementById("btnSettingsVignette"),
      document.getElementById("btnPauseVignette"),
    ].filter(Boolean);

    this.vignetteBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.setVignette(this.vignette === "on" ? "off" : "on");
      });
    });

    this.razorsEdgeBtns = [
      document.getElementById("btnSettingsRazorsEdge"),
      document.getElementById("btnPauseRazorsEdge"),
    ].filter(Boolean);

    this.razorsEdgeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.setRazorsEdge(this.razorsEdge === "on" ? "off" : "on");
      });
    });

    this.particleBtns = [
      document.getElementById("btnSettingsParticles"),
      document.getElementById("btnPauseParticles"),
    ].filter(Boolean);

    this.particleBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.setParticles(this.particles === "on" ? "off" : "on");
      });
    });

    this.cursorFxBtns = [
      document.getElementById("btnSettingsCursorFx"),
      document.getElementById("btnPauseCursorFx"),
    ].filter(Boolean);

    this.cursorFxBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.setCursorEffects(this.cursorEffects === "on" ? "off" : "on");
      });
    });

    this.dynamicScalingBtns = [
      document.getElementById("btnSettingsDynamicScaling"),
      document.getElementById("btnPauseSettingsDynamicScaling"),
    ].filter(Boolean);

    this.dynamicScalingBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.setDynamicMathScaling(!this.dynamicMathScaling);
      });
    });

    this.ghostPacingBtns = [
      document.getElementById("btnSettingsGhostPacing"),
      document.getElementById("btnPauseSettingsGhostPacing"),
    ].filter(Boolean);

    this.ghostPacingBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.setGhostPacing(!this.ghostPacing);
      });
    });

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
        try {
          localStorage.setItem("mathinik_master_volume", val.toString());
          localStorage.setItem("mathinik_volume_master", val.toString());
        } catch (err) {}

        if (val > 0) {
          this.masterMuted = false;
          this.preMuteMaster = val;
          try {
            localStorage.setItem("mathinik_master_muted", "false");
            localStorage.setItem("mathinik_master_premute", val.toString());
          } catch (err) {}
        } else {
          this.masterMuted = true;
          try {
            localStorage.setItem("mathinik_master_muted", "true");
          } catch (err) {}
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
        try {
          localStorage.setItem(
            "mathinik_master_muted",
            this.masterMuted.toString(),
          );
        } catch (err) {}

        if (this.masterMuted) {
          if (this.masterVolume > 0) {
            this.preMuteMaster = this.masterVolume;
            try {
              localStorage.setItem(
                "mathinik_master_premute",
                this.preMuteMaster.toString(),
              );
            } catch (err) {}
          }
        } else {
          this.masterVolume = this.preMuteMaster > 0 ? this.preMuteMaster : 70;
          try {
            localStorage.setItem(
              "mathinik_master_volume",
              this.masterVolume.toString(),
            );
            localStorage.setItem(
              "mathinik_volume_master",
              this.masterVolume.toString(),
            );
          } catch (err) {}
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
        try {
          localStorage.setItem("mathinik_bgm_volume", val.toString());
          localStorage.setItem("mathinik_volume_bgm", val.toString());
        } catch (err) {}

        if (val > 0) {
          this.bgmMuted = false;
          this.preMuteBgm = val;
          try {
            localStorage.setItem("mathinik_bgm_muted", "false");
            localStorage.setItem("mathinik_bgm_premute", val.toString());
          } catch (err) {}
        } else {
          this.bgmMuted = true;
          try {
            localStorage.setItem("mathinik_bgm_muted", "true");
          } catch (err) {}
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
        try {
          localStorage.setItem("mathinik_bgm_muted", this.bgmMuted.toString());
        } catch (err) {}

        if (this.bgmMuted) {
          if (this.bgmVolume > 0) {
            this.preMuteBgm = this.bgmVolume;
            try {
              localStorage.setItem(
                "mathinik_bgm_premute",
                this.preMuteBgm.toString(),
              );
            } catch (err) {}
          }
        } else {
          this.bgmVolume = this.preMuteBgm > 0 ? this.preMuteBgm : 60;
          try {
            localStorage.setItem(
              "mathinik_bgm_volume",
              this.bgmVolume.toString(),
            );
            localStorage.setItem(
              "mathinik_volume_bgm",
              this.bgmVolume.toString(),
            );
          } catch (err) {}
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
        try {
          localStorage.setItem("mathinik_sfx_volume", val.toString());
          localStorage.setItem("mathinik_volume_sfx", val.toString());
        } catch (err) {}

        if (val > 0) {
          this.sfxMuted = false;
          this.preMuteSfx = val;
          try {
            localStorage.setItem("mathinik_sfx_muted", "false");
            localStorage.setItem("mathinik_sfx_premute", val.toString());
          } catch (err) {}
        } else {
          this.sfxMuted = true;
          try {
            localStorage.setItem("mathinik_sfx_muted", "true");
          } catch (err) {}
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
        try {
          localStorage.setItem("mathinik_sfx_muted", this.sfxMuted.toString());
        } catch (err) {}

        if (this.sfxMuted) {
          if (this.sfxVolume > 0) {
            this.preMuteSfx = this.sfxVolume;
            try {
              localStorage.setItem(
                "mathinik_sfx_premute",
                this.preMuteSfx.toString(),
              );
            } catch (err) {}
          }
        } else {
          this.sfxVolume = this.preMuteSfx > 0 ? this.preMuteSfx : 80;
          try {
            localStorage.setItem(
              "mathinik_sfx_volume",
              this.sfxVolume.toString(),
            );
            localStorage.setItem(
              "mathinik_volume_sfx",
              this.sfxVolume.toString(),
            );
          } catch (err) {}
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

    this.pacingCards.forEach((card) => {
      card.addEventListener("click", () => {
        let chosen = card.getAttribute("data-value");
        if (chosen === "off") chosen = "snappy";
        if (chosen === "reduced") chosen = "standard";
        if (chosen === "full" || chosen === "normal") chosen = "cinematic";
        if (chosen) {
          this.setAnimPacing(chosen);
          if (
            this.sfx &&
            !this.masterMuted &&
            !this.sfxMuted &&
            this.sfx.playKeyClick
          ) {
            this.sfx.playKeyClick();
          }
        }
      });
    });

    this.vfxCards.forEach((card) => {
      card.addEventListener("click", () => {
        const chosen = card.getAttribute("data-value");
        if (chosen) {
          this.vfxQuality = chosen;
          try {
            localStorage.setItem("mathinik_vfx", chosen);
          } catch (err) {}
          this.evaluateGraphicsPreset();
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
          try {
            localStorage.setItem("mathinik_shake", chosen);
          } catch (err) {}
          this.evaluateGraphicsPreset();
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

    this.bindAccountDom();
  }

  syncDom() {
    this.syncTabs();
    this.syncAccountTab();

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

    const applyToggleState = (btn, isOn) => {
      if (!btn) return;
      if (isOn) {
        btn.classList.add("active");
        btn.setAttribute("data-state", "on");
        btn.setAttribute("aria-checked", "true");
      } else {
        btn.classList.remove("active");
        btn.setAttribute("data-state", "off");
        btn.setAttribute("aria-checked", "false");
      }
    };

    this.vignetteBtns.forEach((btn) => applyToggleState(btn, this.vignette === "on"));
    (this.razorsEdgeBtns || []).forEach((btn) => applyToggleState(btn, this.razorsEdge === "on"));
    this.particleBtns.forEach((btn) => applyToggleState(btn, this.particles === "on"));
    (this.cursorFxBtns || []).forEach((btn) => applyToggleState(btn, this.cursorEffects === "on"));

    const isCombatActive =
      typeof window !== "undefined" &&
      window.combatEngine &&
      window.combatEngine.state &&
      window.combatEngine.state !== "IDLE";

    this.dynamicScalingBtns.forEach((btn) => {
      applyToggleState(btn, this.dynamicMathScaling);
      if (isCombatActive) {
        btn.classList.add("locked-combat");
        btn.setAttribute("title", "Locked during active combat");
      } else {
        btn.classList.remove("locked-combat");
        btn.removeAttribute("title");
      }
    });

    this.ghostPacingBtns.forEach((btn) => applyToggleState(btn, this.ghostPacing));

    const hudPacingContainer =
      typeof document !== "undefined"
        ? document.getElementById("hudPacingContainer")
        : null;
    if (hudPacingContainer && !this.ghostPacing) {
      hudPacingContainer.classList.add("hidden");
    }

    const isTouch =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(pointer: coarse)").matches;
    this.virtualKeyboard = Boolean(isTouch);

    const virtualNumpadEl =
      typeof document !== "undefined" && document.getElementById
        ? document.getElementById("virtualNumpad")
        : null;
    const battleContainerEl =
      typeof document !== "undefined"
        ? (document.getElementById &&
            document.getElementById("battleContainer")) ||
          (typeof document.querySelector === "function"
            ? document.querySelector(".battle-container")
            : null)
        : null;
    const battleViewportEl =
      typeof document !== "undefined" &&
      typeof document.querySelector === "function"
        ? document.querySelector(".battle-viewport")
        : null;
    const answerInputEl =
      typeof document !== "undefined" && document.getElementById
        ? document.getElementById("answerInput")
        : null;

    if (virtualNumpadEl) {
      if (this.virtualKeyboard) {
        virtualNumpadEl.classList.remove("hidden");
      } else {
        virtualNumpadEl.classList.add("hidden");
      }
    }
    if (battleContainerEl) {
      battleContainerEl.classList.toggle(
        "has-virtual-keyboard",
        this.virtualKeyboard,
      );
    }
    if (battleViewportEl) {
      battleViewportEl.classList.toggle(
        "has-virtual-keyboard",
        this.virtualKeyboard,
      );
    }
    if (answerInputEl) {
      if (this.virtualKeyboard) {
        answerInputEl.setAttribute("inputmode", "none");
      } else {
        answerInputEl.removeAttribute("inputmode");
      }
    }

    this.presetCards.forEach((card) => {
      if (card.getAttribute("data-preset") === this.graphicsPreset) {
        card.classList.add("active");
      } else {
        card.classList.remove("active");
      }
    });

    if (this.fpsCards) {
      this.fpsCards.forEach((card) => {
        const fpsAttr = card.getAttribute("data-fps");
        const isActive =
          this.targetFps === "uncapped"
            ? fpsAttr === "uncapped"
            : String(this.targetFps) === fpsAttr;
        if (isActive) {
          card.classList.add("active");
        } else {
          card.classList.remove("active");
        }
      });
    }

    this.pacingCards.forEach((card) => {
      const val = card.getAttribute("data-value");
      const norm =
        val === "off"
          ? "snappy"
          : val === "reduced"
            ? "standard"
            : val === "full" || val === "normal"
              ? "cinematic"
              : val;
      if (norm === this.animPacing) {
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

  open(defaultTab = "graphics") {
    if (this.modalEl) {
      if (typeof StorageManager !== "undefined" && StorageManager.dismissEnrollmentAlert) {
        StorageManager.dismissEnrollmentAlert();
      }
      this.dismissAlertDots();
      this.setActiveTab(defaultTab);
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

  setAnimPacing(pacing) {
    let chosen = (pacing || "").toLowerCase();
    if (chosen === "off") chosen = "snappy";
    if (chosen === "reduced") chosen = "standard";
    if (chosen === "full" || chosen === "normal") chosen = "cinematic";
    if (["snappy", "standard", "cinematic"].includes(chosen)) {
      this.animPacing = chosen;
      try {
        localStorage.setItem("mathinik_pacing", chosen);
        localStorage.setItem("mathinik_anim_pacing", chosen);
      } catch (e) {}
      this.applyBodyClasses();
      this.syncDom();
      this.emitChange();
    }
  }

  setGhostPacing(enabled) {
    this.ghostPacing = Boolean(enabled);
    try {
      localStorage.setItem(
        "mathinik_ghost_pacing",
        this.ghostPacing ? "true" : "false",
      );
    } catch (e) {}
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

  setScreenShake(shake) {
    if (!["off", "reduced", "full"].includes(shake)) return;
    this.screenShake = shake;
    try {
      localStorage.setItem("mathinik_shake", shake);
    } catch (e) {}
    this.evaluateGraphicsPreset();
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

  setParticles(particles) {
    const val = particles === "on" || particles === true ? "on" : "off";
    this.particles = val;
    try {
      localStorage.setItem("mathinik_particles", val);
    } catch (e) {}
    this.evaluateGraphicsPreset();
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

  setVignette(vignette) {
    const val = vignette === "on" || vignette === true ? "on" : "off";
    this.vignette = val;
    try {
      localStorage.setItem("mathinik_vignette", val);
    } catch (e) {}
    this.evaluateGraphicsPreset();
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

  setRazorsEdge(val) {
    const next = val === "off" || val === false ? "off" : "on";
    this.razorsEdge = next;
    try {
      localStorage.setItem("mathinik_razors_edge", next);
    } catch (e) {}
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

  setDynamicMathScaling(enabled) {
    if (
      typeof window !== "undefined" &&
      window.combatEngine &&
      window.combatEngine.state &&
      window.combatEngine.state !== "IDLE"
    ) {
      return;
    }
    this.dynamicMathScaling = Boolean(enabled);
    try {
      localStorage.setItem(
        "mathinik_dynamic_scaling",
        this.dynamicMathScaling ? "true" : "false",
      );
    } catch (err) {}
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

  checkEnrollmentAlert() {
    if (typeof StorageManager === "undefined") return;
    const store = StorageManager.getStore();
    if (!store) return;
    const isEnrolled = !!(store.user && store.user.isEnrolled);
    const hasViewed = !!(store.settings && store.settings.hasViewedEnrollmentAlert);
    const isEligible = typeof StorageManager.isEnrollmentEligible === "function" ? StorageManager.isEnrollmentEligible() : false;

    if (!isEnrolled && isEligible && !hasViewed) {
      this.renderAlertDots();
    } else {
      this.dismissAlertDots();
    }
  }

  renderAlertDots() {
    const gearBtns = document.querySelectorAll(
      '#btnSettings, #btnHomeSettings, [data-action="open-settings"]'
    );
    gearBtns.forEach((btn) => {
      if (!btn.querySelector(".nav-alert-dot")) {
        const dot = document.createElement("span");
        dot.className = "nav-alert-dot";
        btn.style.position = "relative";
        btn.appendChild(dot);
      }
    });
  }

  dismissAlertDots() {
    document.querySelectorAll(".nav-alert-dot").forEach((dot) => dot.remove());
  }

  syncAccountTab() {
    const store = (typeof StorageManager !== "undefined") ? StorageManager.getStore() : null;
    const isEnrolled = !!(store && store.user && store.user.isEnrolled);
    const studentId = (store && store.user && store.user.studentId) || (store && store.user && store.user.accountNumber) || null;
    const isEligible = (typeof StorageManager !== "undefined" && StorageManager.isEnrollmentEligible) ? StorageManager.isEnrollmentEligible() : false;

    const statusBadge = document.getElementById("settingsAccountStatusBadge");
    const studentIdVal = document.getElementById("settingsStudentIdVal");
    const pinSection = document.getElementById("settingsPinSection");
    const enrollCard = document.getElementById("settingsEnrollCard");
    const milestoneHint = document.getElementById("settingsMilestoneHint");
    const btnSignOut = document.getElementById("btnSettingsSignOut");
    const btnDelete = document.getElementById("btnSettingsTriggerDelete");

    if (isEnrolled) {
      if (statusBadge) {
        statusBadge.textContent = "ENROLLED STUDENT";
        statusBadge.style.color = "var(--accent-cyan)";
        statusBadge.style.borderColor = "var(--accent-cyan)";
        statusBadge.style.background = "rgba(56, 189, 248, 0.15)";
      }
      if (studentIdVal) {
        studentIdVal.textContent = studentId || "ENROLLED";
      }
      if (pinSection) pinSection.style.display = "block";
      if (enrollCard) enrollCard.style.display = "none";
      if (milestoneHint) milestoneHint.style.display = "none";
      if (btnSignOut) btnSignOut.style.display = "block";
      if (btnDelete) btnDelete.style.display = "block";
    } else {
      if (statusBadge) {
        statusBadge.textContent = "AUDITING STUDENT";
        statusBadge.style.color = "var(--text-muted)";
        statusBadge.style.borderColor = "var(--border-subtle)";
        statusBadge.style.background = "rgba(100, 116, 139, 0.15)";
      }
      if (studentIdVal) {
        studentIdVal.textContent = "AUDITING STUDENT";
      }
      if (pinSection) pinSection.style.display = "none";
      if (isEligible) {
        if (enrollCard) enrollCard.style.display = "block";
        if (milestoneHint) milestoneHint.style.display = "none";
      } else {
        if (enrollCard) enrollCard.style.display = "none";
        if (milestoneHint) milestoneHint.style.display = "block";
      }
      if (btnSignOut) btnSignOut.style.display = "none";
      if (btnDelete) btnDelete.style.display = "none";
    }
  }

  bindAccountDom() {
    const btnCopy = document.getElementById("btnSettingsCopyStudentId");
    if (btnCopy) {
      btnCopy.addEventListener("click", () => {
        const idVal = document.getElementById("settingsStudentIdVal");
        const text = idVal ? idVal.textContent.trim() : "";
        if (text && text !== "AUDITING STUDENT") {
          navigator.clipboard.writeText(text).then(() => {
            const prev = btnCopy.textContent;
            btnCopy.textContent = "COPIED!";
            setTimeout(() => { btnCopy.textContent = prev; }, 1500);
          }).catch(() => {});
        }
      });
    }

    const pinDisplay = document.getElementById("settingsPinDisplay");
    const btnTogglePin = document.getElementById("btnSettingsTogglePin");
    if (btnTogglePin && pinDisplay) {
      let isRevealed = false;
      btnTogglePin.addEventListener("click", () => {
        isRevealed = !isRevealed;
        if (isRevealed) {
          const pin = pinDisplay.getAttribute("data-pin") || "•••••";
          pinDisplay.textContent = pin;
          btnTogglePin.textContent = "🔒";
        } else {
          pinDisplay.textContent = "•••••";
          btnTogglePin.textContent = "👁";
        }
      });
    }

    const btnEditPin = document.getElementById("btnSettingsEditPin");
    const modalChangePin = document.getElementById("modalChangePin");
    const btnCloseChangePin = document.getElementById("btnCloseChangePinModal");
    const btnCancelChangePin = document.getElementById("btnCancelChangePinModal");
    const btnSubmitChangePin = document.getElementById("btnSubmitChangePin");
    const inputChangePin = document.getElementById("inputChangePin");
    const changePinError = document.getElementById("changePinError");

    if (btnEditPin && modalChangePin) {
      btnEditPin.addEventListener("click", () => {
        modalChangePin.style.display = "flex";
        if (changePinError) changePinError.style.display = "none";
        if (inputChangePin) { inputChangePin.value = ""; inputChangePin.focus(); }
      });
      const closeChangePin = () => { modalChangePin.style.display = "none"; };
      if (btnCloseChangePin) btnCloseChangePin.addEventListener("click", closeChangePin);
      if (btnCancelChangePin) btnCancelChangePin.addEventListener("click", closeChangePin);
      if (btnSubmitChangePin) {
        btnSubmitChangePin.addEventListener("click", async () => {
          const newPin = inputChangePin ? inputChangePin.value.trim() : "";
          if (!/^\d{5}$/.test(newPin)) {
            if (changePinError) {
              changePinError.textContent = "PIN must be strictly 5 digits.";
              changePinError.style.display = "block";
            }
            return;
          }
          try {
            const res = await fetch("/api/account/set-pin", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ new_pin: newPin }),
            });
            const data = await res.json();
            if (res.ok && data.success) {
              if (pinDisplay) pinDisplay.setAttribute("data-pin", newPin);
              closeChangePin();
            } else {
              if (changePinError) {
                changePinError.textContent = data.error || "Failed to update PIN";
                changePinError.style.display = "block";
              }
            }
          } catch (e) {
            if (changePinError) {
              changePinError.textContent = "Network error";
              changePinError.style.display = "block";
            }
          }
        });
      }
    }

    const btnTriggerEnroll = document.getElementById("btnSettingsTriggerEnroll");
    const modalEnroll = document.getElementById("modalEnrollAccount");
    const btnCloseEnroll = document.getElementById("btnCloseEnrollModal");
    const btnCancelEnroll = document.getElementById("btnCancelEnrollModal");
    const btnSubmitEnroll = document.getElementById("btnSubmitEnroll");
    const inputEnrollPin = document.getElementById("inputEnrollPin");
    const enrollError = document.getElementById("enrollAccountError");

    if (btnTriggerEnroll && modalEnroll) {
      btnTriggerEnroll.addEventListener("click", () => {
        modalEnroll.style.display = "flex";
        if (enrollError) enrollError.style.display = "none";
        if (inputEnrollPin) { inputEnrollPin.value = ""; inputEnrollPin.focus(); }
      });
      const closeEnroll = () => { modalEnroll.style.display = "none"; };
      if (btnCloseEnroll) btnCloseEnroll.addEventListener("click", closeEnroll);
      if (btnCancelEnroll) btnCancelEnroll.addEventListener("click", closeEnroll);
      if (btnSubmitEnroll) {
        btnSubmitEnroll.addEventListener("click", async () => {
          const pin = inputEnrollPin ? inputEnrollPin.value.trim() : "";
          if (!/^\d{5}$/.test(pin)) {
            if (enrollError) {
              enrollError.textContent = "PIN must be strictly 5 digits.";
              enrollError.style.display = "block";
            }
            return;
          }
          const store = (typeof StorageManager !== "undefined") ? StorageManager.getStore() : {};
          const runData = store.run || {};
          try {
            const res = await fetch("/api/account/enroll", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                pin: pin,
                total_runs: runData.totalRuns || 0,
                has_victory: runData.hasVictory ? 1 : 0,
                highest_round: runData.highestRound || 1,
              }),
            });
            const data = await res.json();
            if (res.ok && data.success) {
              if (typeof StorageManager !== "undefined" && StorageManager.hydrateFromCloud) {
                StorageManager.hydrateFromCloud(data);
              }
              if (pinDisplay) pinDisplay.setAttribute("data-pin", pin);
              closeEnroll();
              this.syncAccountTab();
            } else {
              if (enrollError) {
                enrollError.textContent = data.error || "Enrollment failed";
                enrollError.style.display = "block";
              }
            }
          } catch (e) {
            if (enrollError) {
              enrollError.textContent = "Network error";
              enrollError.style.display = "block";
            }
          }
        });
      }
    }

    const btnTriggerLink = document.getElementById("btnSettingsTriggerLink");
    const modalLink = document.getElementById("modalLinkAccount");
    const btnCloseLink = document.getElementById("btnCloseLinkModal");
    const btnCancelLink = document.getElementById("btnCancelLinkModal");
    const btnSubmitLink = document.getElementById("btnSubmitLink");
    const inputLinkStudentId = document.getElementById("inputLinkStudentId");
    const inputLinkPin = document.getElementById("inputLinkPin");
    const linkError = document.getElementById("linkAccountError");

    if (btnTriggerLink && modalLink) {
      btnTriggerLink.addEventListener("click", () => {
        modalLink.style.display = "flex";
        if (linkError) linkError.style.display = "none";
        if (inputLinkStudentId) { inputLinkStudentId.value = ""; inputLinkStudentId.focus(); }
        if (inputLinkPin) inputLinkPin.value = "";
      });
      const closeLink = () => { modalLink.style.display = "none"; };
      if (btnCloseLink) btnCloseLink.addEventListener("click", closeLink);
      if (btnCancelLink) btnCancelLink.addEventListener("click", closeLink);
      if (btnSubmitLink) {
        btnSubmitLink.addEventListener("click", async () => {
          const studentId = inputLinkStudentId ? inputLinkStudentId.value.trim() : "";
          const pin = inputLinkPin ? inputLinkPin.value.trim() : "";
          if (!studentId || !pin) {
            if (linkError) {
              linkError.textContent = "Please enter Student ID and 5-digit PIN.";
              linkError.style.display = "block";
            }
            return;
          }
          if (!/^\d{5}$/.test(pin)) {
            if (linkError) {
              linkError.textContent = "PIN must be strictly 5 digits.";
              linkError.style.display = "block";
            }
            return;
          }
          try {
            const res = await fetch("/api/account/transfer", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ student_id: studentId, pin: pin }),
            });
            const data = await res.json();
            if (res.ok && data.success) {
              if (typeof StorageManager !== "undefined" && StorageManager.hydrateFromCloud) {
                StorageManager.hydrateFromCloud(data);
              }
              window.location.reload();
            } else {
              if (linkError) {
                linkError.textContent = data.error || "Linking failed";
                linkError.style.display = "block";
              }
            }
          } catch (e) {
            if (linkError) {
              linkError.textContent = "Network error";
              linkError.style.display = "block";
            }
          }
        });
      }
    }

    const btnSignOut = document.getElementById("btnSettingsSignOut");
    if (btnSignOut) {
      btnSignOut.addEventListener("click", async () => {
        try {
          await fetch("/api/account/signout", { method: "POST" });
        } catch (e) {}
        if (typeof StorageManager !== "undefined" && StorageManager.resetToDefaults) {
          StorageManager.resetToDefaults();
        }
        if (typeof sessionStorage !== "undefined") {
          try { sessionStorage.clear(); } catch (e) {}
        }
        window.location.href = "/";
      });
    }

    const btnTriggerDelete = document.getElementById("btnSettingsTriggerDelete");
    const modalDelete = document.getElementById("modalDeleteAccount");
    const btnCloseDelete = document.getElementById("btnCloseDeleteModal");
    const btnCancelDelete = document.getElementById("btnCancelDeleteModal");
    const inputDeleteConfirm = document.getElementById("inputDeleteConfirm");
    const btnConfirmDelete = document.getElementById("btnConfirmDeleteAccount");
    const deleteError = document.getElementById("deleteAccountError");

    if (btnTriggerDelete && modalDelete) {
      btnTriggerDelete.addEventListener("click", () => {
        modalDelete.style.display = "flex";
        if (deleteError) deleteError.style.display = "none";
        if (inputDeleteConfirm) {
          inputDeleteConfirm.value = "";
          inputDeleteConfirm.focus();
        }
        if (btnConfirmDelete) {
          btnConfirmDelete.disabled = true;
          btnConfirmDelete.style.opacity = "0.5";
          btnConfirmDelete.style.cursor = "not-allowed";
        }
      });

      if (inputDeleteConfirm && btnConfirmDelete) {
        inputDeleteConfirm.addEventListener("input", () => {
          const val = inputDeleteConfirm.value.trim();
          if (val === "DELETE") {
            btnConfirmDelete.disabled = false;
            btnConfirmDelete.style.opacity = "1";
            btnConfirmDelete.style.cursor = "pointer";
          } else {
            btnConfirmDelete.disabled = true;
            btnConfirmDelete.style.opacity = "0.5";
            btnConfirmDelete.style.cursor = "not-allowed";
          }
        });
      }

      const closeDelete = () => { modalDelete.style.display = "none"; };
      if (btnCloseDelete) btnCloseDelete.addEventListener("click", closeDelete);
      if (btnCancelDelete) btnCancelDelete.addEventListener("click", closeDelete);
      if (btnConfirmDelete) {
        btnConfirmDelete.addEventListener("click", async () => {
          if (inputDeleteConfirm && inputDeleteConfirm.value.trim() !== "DELETE") {
            return;
          }
          try {
            const res = await fetch("/api/account/delete", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ confirmation: "DELETE" }),
            });
            const data = await res.json();
            if (res.ok && data.success) {
              if (typeof StorageManager !== "undefined" && StorageManager.resetToDefaults) {
                StorageManager.resetToDefaults();
              }
              if (typeof sessionStorage !== "undefined") {
                try { sessionStorage.clear(); } catch (e) {}
              }
              window.location.href = "/";
            } else {
              if (deleteError) {
                deleteError.textContent = data.error || "Deletion failed";
                deleteError.style.display = "block";
              }
            }
          } catch (e) {
            if (deleteError) {
              deleteError.textContent = "Network error";
              deleteError.style.display = "block";
            }
          }
        });
      }
    }
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = SettingsManager;
} else if (typeof window !== "undefined") {
  window.SettingsManager = SettingsManager;
}
