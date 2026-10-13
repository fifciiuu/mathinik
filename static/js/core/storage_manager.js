class StorageManager {
  static get STORE_KEY() {
    return "mathinik_store_v1";
  }

  static get DEFAULT_SCHEMA() {
    return {
      version: 1,
      user: {
        presencePref: "DEFAULT",
        pfpData: null,
        pfpShape: "circle",
        isEnrolled: false,
        matriculated: false,
        studentId: null,
        accountNumber: null,
        id: null,
        pfpPath: null,
      },
      settings: {
        graphicsPreset: "medium",
        particles: "on",
        vfx: "full",
        vignette: "on",
        shake: "full",
        pacing: "normal",
        dynamicScaling: false,
        ghostPacing: true,
        hasViewedEnrollmentAlert: false,
      },
      audio: {
        masterVolume: 0.7,
        masterMuted: false,
        bgmVolume: 0.6,
        bgmMuted: false,
        sfxVolume: 0.8,
        sfxMuted: false,
      },
      codex: {
        beatenEnemies: [],
        usedMajors: [],
      },
      honors: [],
      run: {
        lastRun: null,
        pbSplits: {},
        totalRuns: 0,
        hasVictory: false,
        highestRound: 1,
        forfeitCount: 0,
        withdrawals: 0,
      },
    };
  }

  static getStore() {
    const defaultData = this.DEFAULT_SCHEMA;
    if (typeof localStorage === "undefined") {
      return defaultData;
    }

    try {
      const raw = localStorage.getItem(this.STORE_KEY);
      if (!raw) {
        return this.migrateFromLegacy();
      }
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") {
        return this.migrateFromLegacy();
      }
      return this.repairSchema(parsed);
    } catch (err) {
      return this.repairSchema(defaultData);
    }
  }

  static setStore(data) {
    if (typeof localStorage === "undefined") return;
    try {
      const sanitized = this.repairSchema(data);
      localStorage.setItem(this.STORE_KEY, JSON.stringify(sanitized));
    } catch (err) {}
  }

  static repairSchema(input) {
    const defaults = this.DEFAULT_SCHEMA;
    const result = Object.assign({}, defaults, input);

    result.user = Object.assign({}, defaults.user, input?.user);
    result.settings = Object.assign({}, defaults.settings, input?.settings);
    result.audio = Object.assign({}, defaults.audio, input?.audio);
    result.codex = Object.assign({}, defaults.codex, input?.codex);
    result.run = Object.assign({}, defaults.run, input?.run);

    if (!Array.isArray(result.codex.beatenEnemies)) {
      result.codex.beatenEnemies = [];
    }
    if (!Array.isArray(result.codex.usedMajors)) {
      result.codex.usedMajors = [];
    }
    if (!result.run.pbSplits || typeof result.run.pbSplits !== "object") {
      result.run.pbSplits = {};
    }

    result.user.studentId = result.user.studentId || result.user.accountNumber || null;
    result.user.accountNumber = result.user.accountNumber || result.user.studentId || null;
    result.user.isEnrolled = !!(result.user.isEnrolled || result.user.matriculated);
    result.user.matriculated = result.user.isEnrolled;
    if (result.settings.hasViewedEnrollmentAlert === undefined) {
      result.settings.hasViewedEnrollmentAlert = false;
    }

    result.version = 1;
    return result;
  }

  static migrateFromLegacy() {
    const store = this.DEFAULT_SCHEMA;
    if (typeof localStorage === "undefined") {
      return store;
    }

    try {
      const legacyPacing =
        localStorage.getItem("mathinik_pacing") ||
        localStorage.getItem("mathinik_anim_pacing");
      if (legacyPacing) store.settings.pacing = legacyPacing;

      const legacyPreset = localStorage.getItem("mathinik_graphics_preset");
      if (legacyPreset) store.settings.graphicsPreset = legacyPreset;

      const legacyParticles = localStorage.getItem("mathinik_particles");
      if (legacyParticles) store.settings.particles = legacyParticles;

      const legacyVfx = localStorage.getItem("mathinik_vfx");
      if (legacyVfx) store.settings.vfx = legacyVfx;

      const legacyVignette = localStorage.getItem("mathinik_vignette");
      if (legacyVignette) store.settings.vignette = legacyVignette;

      const legacyShake = localStorage.getItem("mathinik_shake");
      if (legacyShake) store.settings.shake = legacyShake;

      const legacyDynamic = localStorage.getItem("mathinik_dynamic_scaling");
      if (legacyDynamic)
        store.settings.dynamicScaling = legacyDynamic === "true";

      const legacyGhost = localStorage.getItem("mathinik_ghost_pacing");
      if (legacyGhost) store.settings.ghostPacing = legacyGhost === "true";

      const legacyMVol =
        localStorage.getItem("mathinik_volume_master") ||
        localStorage.getItem("mathinik_master_volume");
      if (legacyMVol) {
        const val = parseFloat(legacyMVol);
        if (!isNaN(val)) store.audio.masterVolume = val > 1 ? val / 100 : val;
      }
      if (localStorage.getItem("mathinik_master_muted") === "true") {
        store.audio.masterMuted = true;
      }

      const legacyBgmVol =
        localStorage.getItem("mathinik_volume_bgm") ||
        localStorage.getItem("mathinik_bgm_volume");
      if (legacyBgmVol) {
        const val = parseFloat(legacyBgmVol);
        if (!isNaN(val)) store.audio.bgmVolume = val > 1 ? val / 100 : val;
      }
      if (localStorage.getItem("mathinik_bgm_muted") === "true") {
        store.audio.bgmMuted = true;
      }

      const legacySfxVol =
        localStorage.getItem("mathinik_volume_sfx") ||
        localStorage.getItem("mathinik_sfx_volume");
      if (legacySfxVol) {
        const val = parseFloat(legacySfxVol);
        if (!isNaN(val)) store.audio.sfxVolume = val > 1 ? val / 100 : val;
      }
      if (localStorage.getItem("mathinik_sfx_muted") === "true") {
        store.audio.sfxMuted = true;
      }

      const legacyPresence = localStorage.getItem("mathinik_presence_pref");
      if (legacyPresence) store.user.presencePref = legacyPresence;

      const legacyLastRun = localStorage.getItem("mathinik_last_run");
      if (legacyLastRun) {
        try {
          store.run.lastRun = JSON.parse(legacyLastRun);
        } catch (e) {}
      }

      const legacyBeaten = localStorage.getItem("mathinik_beaten_enemies");
      if (legacyBeaten) {
        try {
          const parsed = JSON.parse(legacyBeaten);
          if (Array.isArray(parsed)) store.codex.beatenEnemies = parsed;
        } catch (e) {}
      }

      const legacyUsedMajors = localStorage.getItem("mathinik_used_majors");
      if (legacyUsedMajors) {
        try {
          const parsed = JSON.parse(legacyUsedMajors);
          if (Array.isArray(parsed)) store.codex.usedMajors = parsed;
        } catch (e) {}
      }

      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith("mathinik_pb_splits_")) {
          const subKey = k.replace("mathinik_pb_splits_", "");
          try {
            store.run.pbSplits[subKey] = JSON.parse(localStorage.getItem(k));
          } catch (e) {}
        }
      }

      localStorage.setItem(this.STORE_KEY, JSON.stringify(store));
    } catch (err) {}

    return store;
  }

  static getItem(key) {
    const store = this.getStore();
    switch (key) {
      case "mathinik_pacing":
      case "mathinik_anim_pacing":
        return store.settings.pacing;
      case "mathinik_graphics_preset":
        return store.settings.graphicsPreset;
      case "mathinik_particles":
        return store.settings.particles;
      case "mathinik_vfx":
        return store.settings.vfx;
      case "mathinik_vignette":
        return store.settings.vignette;
      case "mathinik_shake":
        return store.settings.shake;
      case "mathinik_dynamic_scaling":
        return String(store.settings.dynamicScaling);
      case "mathinik_ghost_pacing":
        return String(store.settings.ghostPacing);
      case "mathinik_volume_master":
      case "mathinik_master_volume":
        return String(Math.round(store.audio.masterVolume * 100));
      case "mathinik_master_muted":
        return String(store.audio.masterMuted);
      case "mathinik_volume_bgm":
      case "mathinik_bgm_volume":
        return String(Math.round(store.audio.bgmVolume * 100));
      case "mathinik_bgm_muted":
        return String(store.audio.bgmMuted);
      case "mathinik_volume_sfx":
      case "mathinik_sfx_volume":
        return String(Math.round(store.audio.sfxVolume * 100));
      case "mathinik_sfx_muted":
        return String(store.audio.sfxMuted);
      case "mathinik_presence_pref":
        return store.user.presencePref;
      case "mathinik_last_run":
        return store.run.lastRun ? JSON.stringify(store.run.lastRun) : null;
      case "mathinik_beaten_enemies":
        return JSON.stringify(store.codex.beatenEnemies);
      case "mathinik_used_majors":
        return JSON.stringify(store.codex.usedMajors);
      default:
        if (key.startsWith("mathinik_pb_splits_")) {
          const subKey = key.replace("mathinik_pb_splits_", "");
          const splits = store.run.pbSplits[subKey];
          return splits ? JSON.stringify(splits) : null;
        }
        if (typeof localStorage !== "undefined") {
          return localStorage.getItem(key);
        }
        return null;
    }
  }

  static setItem(key, value) {
    const store = this.getStore();
    switch (key) {
      case "mathinik_pacing":
      case "mathinik_anim_pacing":
        store.settings.pacing = value;
        break;
      case "mathinik_graphics_preset":
        store.settings.graphicsPreset = value;
        break;
      case "mathinik_particles":
        store.settings.particles = value;
        break;
      case "mathinik_vfx":
        store.settings.vfx = value;
        break;
      case "mathinik_vignette":
        store.settings.vignette = value;
        break;
      case "mathinik_shake":
        store.settings.shake = value;
        break;
      case "mathinik_dynamic_scaling":
        store.settings.dynamicScaling = value === "true" || value === true;
        break;
      case "mathinik_ghost_pacing":
        store.settings.ghostPacing = value === "true" || value === true;
        break;
      case "mathinik_volume_master":
      case "mathinik_master_volume":
        store.audio.masterVolume = parseFloat(value) / 100;
        break;
      case "mathinik_master_muted":
        store.audio.masterMuted = value === "true" || value === true;
        break;
      case "mathinik_volume_bgm":
      case "mathinik_bgm_volume":
        store.audio.bgmVolume = parseFloat(value) / 100;
        break;
      case "mathinik_bgm_muted":
        store.audio.bgmMuted = value === "true" || value === true;
        break;
      case "mathinik_volume_sfx":
      case "mathinik_sfx_volume":
        store.audio.sfxVolume = parseFloat(value) / 100;
        break;
      case "mathinik_sfx_muted":
        store.audio.sfxMuted = value === "true" || value === true;
        break;
      case "mathinik_presence_pref":
        store.user.presencePref = value;
        break;
      case "mathinik_last_run":
        try {
          store.run.lastRun =
            typeof value === "string" ? JSON.parse(value) : value;
        } catch (e) {}
        break;
      case "mathinik_beaten_enemies":
        try {
          store.codex.beatenEnemies =
            typeof value === "string" ? JSON.parse(value) : value;
        } catch (e) {}
        break;
      case "mathinik_used_majors":
        try {
          store.codex.usedMajors =
            typeof value === "string" ? JSON.parse(value) : value;
        } catch (e) {}
        break;
      default:
        if (key.startsWith("mathinik_pb_splits_")) {
          const subKey = key.replace("mathinik_pb_splits_", "");
          try {
            store.run.pbSplits[subKey] =
              typeof value === "string" ? JSON.parse(value) : value;
          } catch (e) {}
        }
        if (typeof localStorage !== "undefined") {
          localStorage.setItem(key, value);
        }
        break;
    }
    this.setStore(store);
  }

  static getSession(key) {
    if (typeof sessionStorage === "undefined") return null;
    try {
      return sessionStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  static setSession(key, value) {
    if (typeof sessionStorage === "undefined") return;
    try {
      sessionStorage.setItem(
        key,
        typeof value === "string" ? value : JSON.stringify(value),
      );
    } catch (e) {}
  }

  static removeSession(key) {
    if (typeof sessionStorage === "undefined") return;
    try {
      sessionStorage.removeItem(key);
    } catch (e) {}
  }

  static setCompletedRun(runSummary) {
    this.setSession("mathinik_completed_run", runSummary);
    this.setItem("mathinik_last_run", runSummary);
  }

  static getCompletedRun() {
    const raw = this.getSession("mathinik_completed_run");
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  static getLastRun() {
    const store = this.getStore();
    if (store && store.run && store.run.lastRun) {
      return store.run.lastRun;
    }
    const raw = this.getItem("mathinik_last_run");
    if (!raw) return null;
    try {
      return typeof raw === "string" ? JSON.parse(raw) : raw;
    } catch (e) {
      return null;
    }
  }

  static isMatriculationEligible() {
    const store = this.getStore();
    const runs = (store && store.run && typeof store.run.totalRuns === "number") ? store.run.totalRuns : 0;
    const victory = Boolean(store && store.run && store.run.hasVictory);
    return runs >= 3 || victory;
  }

  static recordRun(runData) {
    if (!runData) return;
    const store = this.getStore();
    store.run.lastRun = runData;
    store.run.totalRuns = (store.run.totalRuns || 0) + 1;
    if (runData.outcome === "FORFEIT") {
      store.run.forfeitCount = (store.run.forfeitCount || 0) + 1;
      store.run.withdrawals = store.run.forfeitCount;
    }
    if (runData.outcome === "VICTORY" || runData.outcome === "GRADUATE" || (runData.roundReached && runData.roundReached >= 30) || runData.pinnacleCleared) {
      store.run.hasVictory = true;
    }
    const rVal = typeof runData.roundReached === "number" ? runData.roundReached : (typeof runData.roundsCleared === "number" ? runData.roundsCleared : 1);
    store.run.highestRound = Math.max(store.run.highestRound || 1, rVal);
    if (runData.splits && typeof runData.splits === "object") {
      const realm = runData.realm || "OVERWORLD";
      const major = runData.major || "CRAM";
      const key = `${realm}_${major}`.toLowerCase();
      store.run.pbSplits[key] = runData.splits;
    }
    if (runData.major && !store.codex.usedMajors.includes(runData.major)) {
      store.codex.usedMajors.push(runData.major);
    }
    if (
      runData.beatenEnemy &&
      !store.codex.beatenEnemies.includes(runData.beatenEnemy)
    ) {
      store.codex.beatenEnemies.push(runData.beatenEnemy);
    }
    this.setStore(store);
    try {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem("mathinik_last_run", JSON.stringify(runData));
      }
    } catch (e) {}
  }

  static isEnrollmentEligible() {
    const store = this.getStore();
    return (
      (store.run.totalRuns >= 3 || store.run.hasVictory) &&
      !store.user.isEnrolled
    );
  }

  static isMatriculationEligible() {
    return this.isEnrollmentEligible();
  }

  static dismissEnrollmentAlert() {
    const store = this.getStore();
    store.settings.hasViewedEnrollmentAlert = true;
    this.setStore(store);
  }

  static resetToDefaults() {
    const defaults = this.DEFAULT_SCHEMA;
    if (typeof localStorage !== "undefined") {
      try {
        localStorage.removeItem(this.STORE_KEY);
        localStorage.setItem(this.STORE_KEY, JSON.stringify(defaults));
      } catch (e) {}
    }
    return defaults;
  }

  static hydrateFromCloud(cloudData) {
    if (!cloudData || typeof cloudData !== "object") return;
    const store = this.getStore();
    const player = cloudData.player || {};
    const stats = cloudData.stats || {};

    store.user.matriculated = true;
    store.user.isEnrolled = true;
    if (player.id) store.user.id = player.id;
    if (player.student_id) store.user.studentId = player.student_id;
    if (player.account_number) store.user.accountNumber = player.account_number;
    if (!store.user.studentId && store.user.accountNumber) store.user.studentId = store.user.accountNumber;
    if (!store.user.accountNumber && store.user.studentId) store.user.accountNumber = store.user.studentId;
    if (player.name) store.user.name = player.name;
    if (player.major && !store.codex.usedMajors.includes(player.major)) {
      store.codex.usedMajors.push(player.major);
    }
    if (player.pfp_path) store.user.pfpPath = player.pfp_path;

    if (typeof player.total_runs === "number") {
      store.run.totalRuns = Math.max(store.run.totalRuns || 0, player.total_runs);
    }
    if (player.has_victory) {
      store.run.hasVictory = true;
    }
    if (typeof player.highest_round === "number") {
      store.run.highestRound = Math.max(store.run.highestRound || 1, player.highest_round);
    }

    if (stats.recent_runs && Array.isArray(stats.recent_runs) && stats.recent_runs.length > 0) {
      const latest = stats.recent_runs[0];
      if (!store.run.lastRun) {
        store.run.lastRun = latest;
      }
    }

    this.setStore(store);
  }

  static unlockHonor(honorKey) {
    const store = this.getStore();
    if (!store.honors) store.honors = [];
    if (!store.honors.includes(honorKey)) {
      store.honors.push(honorKey);
      this.setStore(store);
      if (typeof fetch === "function") {
        fetch("/api/honors/matrix", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ honor_key: honorKey })
        }).catch(function () {});
      }
    }
  }

  static getHonors() {
    const store = this.getStore();
    return store.honors || [];
  }
}

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.Core = window.Mathinik.Core || {};
  window.Mathinik.Core.StorageManager = StorageManager;
  window.StorageManager = StorageManager;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = StorageManager;
}
