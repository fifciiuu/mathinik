class ArenaViewController {
  constructor(options = {}) {
    this.options = options;
    this.root = options.root || (typeof document !== "undefined" ? document : null);
    this.container = this.root;
    this.timeScale = 1.0;
    this.gridEnabled = false;
    this.axesEnabled = false;
    this.hitboxEnabled = false;
    this.pacingClass = "pacing-standard";
    this.telemetryCallback = null;
    this.telemetryRafId = null;
    this.lastFrameTime = performance.now();
    this.fps = 60;
    this.frameCount = 0;
    this.fpsTimer = performance.now();

    this.dom = {
      stage: null,
      camera: null,
      playerPod: null,
      enemyPod: null,
      playerAvatarSlot: null,
      enemyAvatarSlot: null,
      playerBubble: null,
      enemyBubble: null,
      critShockwaveRing: null,
      stageImpactFlash: null,
      spellLane: null,
      overlayGrid: null,
      overlayAxes: null,
      overlayHitbox: null,
    };

    if (this.root) {
      this.bindDom(this.root);
    }
  }

  bindDom(root = null) {
    const doc = root || this.root || (typeof document !== "undefined" ? document : null);
    if (!doc) return;
    const findEl = (id, selector) => {
      if (typeof doc.getElementById === "function") {
        const el = doc.getElementById(id);
        if (el) return el;
      }
      if (typeof doc.querySelector === "function") {
        return doc.querySelector(`#${id}`) || (selector ? doc.querySelector(selector) : null);
      }
      return null;
    };
    this.dom.stage = findEl("hallwayDuelStage", ".hallway-duel-stage");
    this.dom.camera = findEl("hallwayStageCamera", ".hallway-stage-camera");
    this.dom.playerPod = findEl("playerFighterPod", ".player-pod");
    this.dom.enemyPod = findEl("enemyFighterPod", ".enemy-pod");
    this.dom.playerAvatarSlot = findEl("playerAvatarSlot");
    this.dom.enemyAvatarSlot = findEl("enemyAvatarSlot");
    this.dom.playerBubble = findEl("playerBubble");
    this.dom.enemyBubble = findEl("enemyBubble");
    this.dom.critShockwaveRing = findEl("critShockwaveRing");
    this.dom.stageImpactFlash = findEl("stageImpactFlash");
    this.dom.spellLane = findEl("spellLane", ".spell-lane");

    this.ensureOverlayContainers();
  }

  ensureOverlayContainers() {
    if (!this.dom.stage) return;

    let grid = this.dom.stage.querySelector(".lab-overlay-grid");
    if (!grid) {
      grid = document.createElement("div");
      grid.className = "lab-overlay-grid hidden";
      grid.innerHTML = `
        <svg class="lab-grid-svg" width="100%" height="100%">
          <defs>
            <pattern id="labGrid10" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(56, 189, 248, 0.12)" stroke-width="0.5"/>
            </pattern>
            <pattern id="labGrid50" width="50" height="50" patternUnits="userSpaceOnUse">
              <rect width="50" height="50" fill="url(#labGrid10)"/>
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(56, 189, 248, 0.35)" stroke-width="1.2"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#labGrid50)"/>
        </svg>
      `;
      this.dom.stage.appendChild(grid);
    }
    this.dom.overlayGrid = grid;

    let axes = this.dom.stage.querySelector(".lab-overlay-axes");
    if (!axes) {
      axes = document.createElement("div");
      axes.className = "lab-overlay-axes hidden";
      axes.innerHTML = `
        <div class="lab-axis-floor-baseline"></div>
        <div class="lab-axis-player-center"></div>
        <div class="lab-axis-enemy-center"></div>
      `;
      this.dom.stage.appendChild(axes);
    }
    this.dom.overlayAxes = axes;

    let hitboxes = this.dom.stage.querySelector(".lab-overlay-hitbox");
    if (!hitboxes) {
      hitboxes = document.createElement("div");
      hitboxes.className = "lab-overlay-hitbox hidden";
      hitboxes.innerHTML = `
        <div class="lab-hitbox-marker marker-spawn" title="Projectile Spawn (68% 42%)"></div>
        <div class="lab-hitbox-marker marker-player" title="Player Target Center"></div>
        <div class="lab-hitbox-marker marker-enemy" title="Enemy Target Center"></div>
      `;
      this.dom.stage.appendChild(hitboxes);
    }
    this.dom.overlayHitbox = hitboxes;
  }

  toggleGrid(forceState = null) {
    this.gridEnabled = forceState !== null ? forceState : !this.gridEnabled;
    if (this.dom.overlayGrid) {
      this.dom.overlayGrid.classList.toggle("hidden", !this.gridEnabled);
      this.dom.overlayGrid.classList.toggle("visible", this.gridEnabled);
    }
    return this.gridEnabled;
  }

  toggleAxes(forceState = null) {
    this.axesEnabled = forceState !== null ? forceState : !this.axesEnabled;
    if (this.dom.overlayAxes) {
      this.dom.overlayAxes.classList.toggle("hidden", !this.axesEnabled);
      this.dom.overlayAxes.classList.toggle("visible", this.axesEnabled);
    }
    return this.axesEnabled;
  }

  toggleHitboxes(forceState = null) {
    this.hitboxEnabled = forceState !== null ? forceState : !this.hitboxEnabled;
    if (this.dom.overlayHitbox) {
      this.dom.overlayHitbox.classList.toggle("hidden", !this.hitboxEnabled);
      this.dom.overlayHitbox.classList.toggle("visible", this.hitboxEnabled);
    }
    return this.hitboxEnabled;
  }

  setTimeScale(scale) {
    const validScale = Math.max(0.01, Math.min(10.0, Number(scale) || 1.0));
    this.timeScale = validScale;
    const rootTarget = this.dom.stage || (typeof document !== "undefined" ? document.documentElement : null);
    if (rootTarget && rootTarget.style) {
      rootTarget.style.setProperty("--lab-anim-scale", String(validScale));
    }
    return this.timeScale;
  }

  getTimeScale() {
    return this.timeScale;
  }

  stepFrame(ms = 16) {
    const rootTarget = this.dom.stage || (typeof document !== "undefined" ? document.documentElement : null);
    if (!rootTarget) return;
    const prev = this.timeScale;
    this.setTimeScale(1.0);
    setTimeout(() => {
      this.setTimeScale(prev);
    }, ms);
  }

  setPacingClass(cls) {
    const valid = ["pacing-snappy", "pacing-standard", "pacing-cinematic"];
    if (!valid.includes(cls)) return;
    this.pacingClass = cls;
    if (typeof document !== "undefined" && document.body) {
      document.body.classList.remove("pacing-snappy", "pacing-standard", "pacing-cinematic");
      document.body.classList.add(cls);
    }
  }

  getPacingClass() {
    return this.pacingClass;
  }

  renderCandidate(majorKey = "CRAM", options = {}) {
    if (!this.dom.playerAvatarSlot) return;
    const compositor = typeof CharacterCompositor !== "undefined"
      ? CharacterCompositor
      : (typeof window !== "undefined" && window.CharacterCompositor);

    if (compositor && typeof compositor.render === "function") {
      const renderedSvg = compositor.render(majorKey, 110, "player", options);
      this.dom.playerAvatarSlot.innerHTML = renderedSvg;
    } else {
      this.dom.playerAvatarSlot.innerHTML = `<svg width="110" height="150" viewBox="0 0 96 130"><rect x="36" y="50" width="24" height="40" rx="6" fill="#38bdf8"/><circle cx="48" cy="30" r="14" fill="#fed7aa"/></svg>`;
    }
    this.dom.playerAvatarSlot.className = "fighter-avatar-wrapper";
  }

  renderOpponent(enemyKey = "slacker_jock", options = {}) {
    if (!this.dom.enemyAvatarSlot) return;
    const compositor = typeof CharacterCompositor !== "undefined"
      ? CharacterCompositor
      : (typeof window !== "undefined" && window.CharacterCompositor);

    const isBoss = compositor && typeof compositor.isBoss === "function"
      ? compositor.isBoss(enemyKey)
      : (typeof enemyKey === "string" && enemyKey.startsWith("boss_"));

    if (this.dom.enemyPod) {
      this.dom.enemyPod.classList.toggle("has-boss", isBoss);
    }
    if (typeof document !== "undefined" && document.body) {
      document.body.classList.toggle("is-boss-active", isBoss);
    }

    if (compositor && typeof compositor.render === "function") {
      const renderedSvg = compositor.render(enemyKey, 110, "enemy", options);
      this.dom.enemyAvatarSlot.innerHTML = renderedSvg;
    } else {
      this.dom.enemyAvatarSlot.innerHTML = `<svg width="110" height="150" viewBox="0 0 96 130"><rect x="36" y="50" width="24" height="40" rx="6" fill="#f43f5e"/><circle cx="48" cy="30" r="14" fill="#fed7aa"/></svg>`;
    }

    this.dom.enemyAvatarSlot.className = "fighter-avatar-wrapper" + (isBoss ? " is-boss" : "");
  }

  setStance(stance = "RANGED") {
    this.activeStance = String(stance).toUpperCase();
    return this.activeStance;
  }

  getStance() {
    return this.activeStance || "RANGED";
  }

  triggerMotion(target = "player", motionType = "idle", options = {}) {
    const slot = target === "player" ? this.dom.playerAvatarSlot : this.dom.enemyAvatarSlot;
    if (!slot) return;

    slot.classList.remove(
      "player-wand-swing",
      "enemy-wand-swing",
      "player-melee-rush",
      "enemy-melee-rush",
      "character-flinch-player",
      "character-flinch-player-light",
      "character-flinch-enemy",
      "character-flinch-enemy-light",
      "fighter-defeat-collapse",
      "fighter-dodge-evade",
      "impact-stagger-heavy",
      "player-cast-crit",
      "aura-flare-upward",
      "stat-buff-pulse",
      "player-blunder-fumble",
      "player-spike-backfire",
      "player-melee-whiff",
      "stagger-break-shatter",
      "staggered"
    );

    if (motionType === "idle") {
      return;
    }

    const norm = String(motionType).toLowerCase();
    const isBoss = slot.classList.contains("is-boss");
    const stance = this.getStance();

    if (target === "player") {
      if (norm === "solve_strike" || norm === "attack" || norm === "ranged_standard" || norm === "ranged_standard_cast" || norm === "melee_standard" || norm === "melee_standard_strike") {
        if (stance === "MELEE" || norm === "melee_standard" || norm === "melee_standard_strike") {
          slot.classList.add("player-melee-rush", "kinetic-gap-close-player", "kinetic-melee-standard");
          setTimeout(() => {
            this.triggerDirectionalSlashFX("enemy", "standard");
            this.applyRecoil("enemy", "standard");
            this.spawnFloatingCombatText("enemy", 25, "PHYSICAL", false);
            if (this.dom.enemyAvatarSlot) {
              this.dom.enemyAvatarSlot.classList.add("character-flinch-enemy");
              setTimeout(() => this.dom.enemyAvatarSlot?.classList.remove("character-flinch-enemy"), 350);
            }
          }, 250);
          setTimeout(() => slot.classList.remove("player-melee-rush", "kinetic-gap-close-player", "kinetic-melee-standard"), 650);
        } else {
          slot.classList.add("player-wand-swing", "kinetic-ranged-standard");
          this.spawnProjectileTrajectory("player", "enemy", "wand");
          setTimeout(() => {
            this.applyRecoil("enemy", "standard");
            this.spawnFloatingCombatText("enemy", 25, "MAGIC", false);
            if (this.dom.enemyAvatarSlot) {
              this.dom.enemyAvatarSlot.classList.add("character-flinch-enemy");
              setTimeout(() => this.dom.enemyAvatarSlot?.classList.remove("character-flinch-enemy"), 350);
            }
          }, 350);
          setTimeout(() => slot.classList.remove("player-wand-swing", "kinetic-ranged-standard"), 650);
        }
        return;
      }

      if (norm === "multi_hit_flurry" || norm === "ranged_flurry" || norm === "melee_flurry") {
        slot.classList.add("player-melee-rush", "kinetic-melee-flurry");
        setTimeout(() => this.spawnFloatingCombatText("enemy", 12, "PHYSICAL", false), 120);
        setTimeout(() => this.spawnFloatingCombatText("enemy", 15, "PHYSICAL", false), 260);
        setTimeout(() => {
          this.triggerDirectionalSlashFX("enemy", "crit");
          this.applyRecoil("enemy", "heavy");
          this.spawnFloatingCombatText("enemy", 35, "PHYSICAL", true);
          if (this.dom.camera) {
            this.dom.camera.classList.add("camera-quick-punch");
            setTimeout(() => this.dom.camera?.classList.remove("camera-quick-punch"), 280);
          }
          if (this.dom.stageImpactFlash) {
            this.dom.stageImpactFlash.classList.add("flash-active");
            setTimeout(() => this.dom.stageImpactFlash?.classList.remove("flash-active"), 200);
          }
        }, 440);
        setTimeout(() => slot.classList.remove("player-melee-rush", "kinetic-melee-flurry"), 750);
        return;
      }

      if (norm === "fast_solve_crit" || norm === "ranged_crit" || norm === "ranged_crit_cast" || norm === "melee_crit" || norm === "melee_crit_slash") {
        slot.classList.add("player-wand-swing", "kinetic-ranged-crit");
        this.spawnProjectileTrajectory("player", "enemy", "wand");
        setTimeout(() => {
          this.triggerCameraPunch(280);
          this.triggerShockwaveRing(450);
          this.applyHitStop(80);
          this.applyRecoil("enemy", "heavy");
          this.spawnFloatingCombatText("enemy", 48, "MAGIC", true);
        }, 320);
        setTimeout(() => slot.classList.remove("player-wand-swing", "kinetic-ranged-crit"), 650);
        return;
      }

      if (norm === "ultrafast_crit" || norm === "ranged_ultrafast" || norm === "melee_ultrafast") {
        slot.classList.add("player-cast-crit", "aura-flare-upward", "kinetic-ranged-ultrafast");
        this.spawnProjectileTrajectory("player", "enemy", "spark");
        this.triggerCameraPunch(320);
        this.triggerShockwaveRing(450);
        this.applyHitStop(80);
        this.applyRecoil("enemy", "heavy");
        this.spawnFloatingCombatText("enemy", 72, "TRUE", true);
        this.spawnFloatingCombatText("player", "+2 AGI", "TRUE", false);
        setTimeout(() => slot.classList.remove("player-cast-crit", "aura-flare-upward", "kinetic-ranged-ultrafast"), 700);
        return;
      }


      if (norm === "dud_glance") {
        slot.classList.add("player-melee-whiff");
        this.spawnFloatingCombatText("enemy", "GLANCE (0.1x)", "PHYSICAL", false);
        setTimeout(() => slot.classList.remove("player-melee-whiff"), 550);
        return;
      }

      if (norm === "backfire") {
        slot.classList.add("player-spike-backfire", "player-blunder-fumble");
        this.spawnFloatingCombatText("player", "BACKFIRE -18", "TRUE", false);
        if (this.dom.camera) {
          this.dom.camera.classList.add("camera-quick-punch");
          setTimeout(() => this.dom.camera?.classList.remove("camera-quick-punch"), 300);
        }
        setTimeout(() => slot.classList.remove("player-spike-backfire", "player-blunder-fumble"), 650);
        return;
      }

      if (norm === "fizzle") {
        slot.classList.add("player-blunder-fumble");
        this.spawnFloatingCombatText("player", "FIZZLE...", "MAGIC", false);
        setTimeout(() => slot.classList.remove("player-blunder-fumble"), 550);
        return;
      }

      if (norm === "self_buff") {
        slot.classList.add("stat-buff-pulse", "aura-flare-upward");
        this.spawnFloatingCombatText("player", "+20% ATK", "MAGIC", false);
        setTimeout(() => slot.classList.remove("stat-buff-pulse", "aura-flare-upward"), 650);
        return;
      }

      if (norm === "shield_gain") {
        slot.classList.add("stat-buff-pulse");
        this.spawnFloatingCombatText("player", "+25 SHIELD", "TRUE", false);
        setTimeout(() => slot.classList.remove("stat-buff-pulse"), 600);
        return;
      }

      if (norm === "shield_shatter") {
        this.triggerShieldShatterFX("player");
        this.applyRecoil("player", "heavy");
        this.spawnFloatingCombatText("player", "SHIELD BROKEN", "TRUE", true);
        return;
      }

      if (norm === "stagger_loop") {
        slot.classList.add("staggered");
        return;
      }

      if (norm === "flinch") {
        slot.classList.add("character-flinch-player");
        this.applyRecoil("player", "standard");
        setTimeout(() => slot.classList.remove("character-flinch-player"), 450);
        return;
      }

      if (norm === "flinch_light") {
        slot.classList.add("character-flinch-player-light");
        this.applyRecoil("player", "light");
        setTimeout(() => slot.classList.remove("character-flinch-player-light"), 320);
        return;
      }

      if (norm === "knockback_heavy" || norm === "melee_impact") {
        slot.classList.add("impact-stagger-heavy");
        this.applyRecoil("player", "heavy");
        if (this.dom.camera) {
          this.dom.camera.classList.add("camera-quick-punch");
          setTimeout(() => this.dom.camera?.classList.remove("camera-quick-punch"), 320);
        }
        if (this.dom.stageImpactFlash) {
          this.dom.stageImpactFlash.classList.add("flash-active");
          setTimeout(() => this.dom.stageImpactFlash?.classList.remove("flash-active"), 220);
        }
        if (this.dom.critShockwaveRing) {
          this.dom.critShockwaveRing.classList.add("ring-active");
          setTimeout(() => this.dom.critShockwaveRing?.classList.remove("ring-active"), 460);
        }
        setTimeout(() => slot.classList.remove("impact-stagger-heavy"), 550);
        return;
      }

      if (norm === "dodge" || norm === "ghost_dodge") {
        slot.classList.add("fighter-dodge-evade");
        this.spawnGhostDodgeSilhouettes("player", 3);
        this.spawnFloatingCombatText("player", "EVADED", "TRUE", false);
        setTimeout(() => slot.classList.remove("fighter-dodge-evade"), 550);
        return;
      }

      if (norm === "defeat") {
        this.triggerDefeatSequence("player");
        return;
      }
    }

    if (target === "enemy") {
      if (norm === "basic_strike" || norm === "attack") {
        if (stance === "MELEE") {
          slot.classList.add("enemy-melee-rush", "kinetic-gap-close-enemy", "kinetic-melee-standard");
          setTimeout(() => {
            this.triggerDirectionalSlashFX("player", "standard");
            this.applyRecoil("player", "standard");
            this.spawnFloatingCombatText("player", 18, "PHYSICAL", false);
            if (this.dom.playerAvatarSlot) {
              this.dom.playerAvatarSlot.classList.add("character-flinch-player");
              setTimeout(() => this.dom.playerAvatarSlot?.classList.remove("character-flinch-player"), 400);
            }
          }, 250);
          setTimeout(() => slot.classList.remove("enemy-melee-rush", "kinetic-gap-close-enemy", "kinetic-melee-standard"), 650);
        } else {
          slot.classList.add("enemy-wand-swing", "kinetic-ranged-standard");
          this.spawnProjectileTrajectory("enemy", "player", "spark");
          setTimeout(() => {
            this.applyRecoil("player", "standard");
            this.spawnFloatingCombatText("player", 18, "PHYSICAL", false);
            if (this.dom.playerAvatarSlot) {
              this.dom.playerAvatarSlot.classList.add("character-flinch-player");
              setTimeout(() => this.dom.playerAvatarSlot?.classList.remove("character-flinch-player"), 400);
            }
          }, 350);
          setTimeout(() => slot.classList.remove("enemy-wand-swing", "kinetic-ranged-standard"), 650);
        }
        return;
      }

      if (norm === "multi_hit_channel") {
        slot.classList.add("enemy-wand-swing");
        setTimeout(() => this.spawnFloatingCombatText("player", 8, "MAGIC", false), 120);
        setTimeout(() => this.spawnFloatingCombatText("player", 10, "MAGIC", false), 260);
        setTimeout(() => {
          this.applyRecoil("player", "heavy");
          this.spawnFloatingCombatText("player", 14, "MAGIC", true);
        }, 440);
        setTimeout(() => slot.classList.remove("enemy-wand-swing"), 700);
        return;
      }

      if (norm === "heavy_strike") {
        slot.classList.add("impact-stagger-heavy");
        this.applyRecoil("player", "heavy");
        if (this.dom.camera) {
          this.dom.camera.classList.add("camera-quick-punch");
          setTimeout(() => this.dom.camera?.classList.remove("camera-quick-punch"), 320);
        }
        if (this.dom.stageImpactFlash) {
          this.dom.stageImpactFlash.classList.add("flash-active");
          setTimeout(() => this.dom.stageImpactFlash?.classList.remove("flash-active"), 220);
        }
        this.spawnFloatingCombatText("player", 45, "PHYSICAL", true);
        setTimeout(() => slot.classList.remove("impact-stagger-heavy"), 600);
        return;
      }

      if (norm === "self_shield_buff") {
        slot.classList.add("stat-buff-pulse");
        this.spawnFloatingCombatText("enemy", "+30 SHIELD", "TRUE", false);
        setTimeout(() => slot.classList.remove("stat-buff-pulse"), 600);
        return;
      }

      if (norm === "shield_shatter") {
        this.triggerShieldShatterFX("enemy");
        this.applyRecoil("enemy", "heavy");
        this.spawnFloatingCombatText("enemy", "SHIELD BROKEN", "TRUE", true);
        return;
      }

      if (norm === "stagger_break") {
        slot.classList.add("impact-stagger-heavy", "staggered");
        this.applyRecoil("enemy", "heavy");
        if (this.dom.critShockwaveRing) {
          this.dom.critShockwaveRing.classList.add("ring-active");
          setTimeout(() => this.dom.critShockwaveRing?.classList.remove("ring-active"), 450);
        }
        this.spawnFloatingCombatText("enemy", "STAGGER BREAK (+50 AV)", "TRUE", true);
        setTimeout(() => slot.classList.remove("impact-stagger-heavy"), 800);
        return;
      }

      if (norm === "stagger_loop") {
        slot.classList.add("staggered");
        return;
      }

      if (norm === "flinch") {
        slot.classList.add("character-flinch-enemy");
        this.applyRecoil("enemy", "standard");
        setTimeout(() => slot.classList.remove("character-flinch-enemy"), isBoss ? 350 : 450);
        return;
      }

      if (norm === "flinch_light") {
        slot.classList.add("character-flinch-enemy-light");
        this.applyRecoil("enemy", "light");
        setTimeout(() => slot.classList.remove("character-flinch-enemy-light"), isBoss ? 260 : 350);
        return;
      }

      if (norm === "dodge" || norm === "ghost_dodge") {
        slot.classList.add("fighter-dodge-evade");
        this.spawnGhostDodgeSilhouettes("enemy", 3);
        this.spawnFloatingCombatText("enemy", "EVADED", "TRUE", false);
        setTimeout(() => slot.classList.remove("fighter-dodge-evade"), 550);
        return;
      }

      if (norm === "defeat") {
        this.triggerDefeatSequence("enemy");
        return;
      }
    }
  }


  applyRecoil(target = "enemy", profile = "standard") {
    const slot = target === "player" ? this.dom.playerAvatarSlot : this.dom.enemyAvatarSlot;
    if (!slot) return;
    const cls = profile === "heavy"
      ? "recoil-heavy"
      : profile === "light"
        ? "recoil-light"
        : "recoil-standard";
    const duration = profile === "heavy" ? 420 : profile === "light" ? 180 : 280;
    slot.classList.remove("recoil-light", "recoil-standard", "recoil-heavy");
    void slot.offsetWidth;
    slot.classList.add(cls);
    setTimeout(() => {
      slot.classList.remove(cls);
    }, duration);
  }

  spawnGhostDodgeSilhouettes(target = "player", count = 3) {
    const pod = target === "player" ? this.dom.playerPod : this.dom.enemyPod;
    const slot = target === "player" ? this.dom.playerAvatarSlot : this.dom.enemyAvatarSlot;
    if (!pod || !slot) return;
    const opacities = [0.6, 0.35, 0.15];
    for (let i = 0; i < Math.min(count, 3); i++) {
      setTimeout(() => {
        const sil = document.createElement("div");
        sil.className = "ghost-dodge-silhouette";
        sil.style.opacity = String(opacities[i] || 0.3);
        sil.style.transform = `translateX(${(i + 1) * (target === "player" ? -14 : 14)}px)`;
        sil.innerHTML = slot.innerHTML;
        pod.appendChild(sil);
        setTimeout(() => {
          if (sil.parentNode) sil.parentNode.removeChild(sil);
        }, 450);
      }, i * 60);
    }
  }

  triggerDirectionalSlashFX(target = "enemy", type = "standard") {
    const pod = target === "player" ? this.dom.playerPod : this.dom.enemyPod;
    if (!pod) return;
    const spark = document.createElement("div");
    spark.className = "directional-slash-spark";
    const line = document.createElement("div");
    line.className = "planar-impact-line";
    const dust = document.createElement("div");
    dust.className = "floor-dust-puff";
    pod.appendChild(spark);
    pod.appendChild(line);
    pod.appendChild(dust);
    setTimeout(() => {
      if (spark.parentNode) spark.parentNode.removeChild(spark);
      if (line.parentNode) line.parentNode.removeChild(line);
      if (dust.parentNode) dust.parentNode.removeChild(dust);
    }, 350);
  }

  triggerShieldShatterFX(target = "player") {
    const pod = target === "player" ? this.dom.playerPod : this.dom.enemyPod;
    if (!pod) return;
    const burst = document.createElement("div");
    burst.className = "shield-shatter-burst";
    pod.appendChild(burst);
    if (this.dom.stageImpactFlash) {
      this.dom.stageImpactFlash.classList.add("flash-active");
      setTimeout(() => this.dom.stageImpactFlash?.classList.remove("flash-active"), 220);
    }
    this.triggerCameraPunch(200);
    setTimeout(() => {
      if (burst.parentNode) burst.parentNode.removeChild(burst);
    }, 450);
  }

  triggerDefeatSequence(target = "enemy") {
    const slot = target === "player" ? this.dom.playerAvatarSlot : this.dom.enemyAvatarSlot;
    const pod = target === "player" ? this.dom.playerPod : this.dom.enemyPod;
    if (!slot) return;
    this.applyHitStop(80);
    slot.classList.add("fighter-defeat-collapse");
    if (pod) {
      for (let i = 0; i < 6; i++) {
        const ember = document.createElement("div");
        ember.className = "defeat-ember-dissolution";
        ember.style.left = `${30 + Math.random() * 40}%`;
        ember.style.top = `${40 + Math.random() * 40}%`;
        pod.appendChild(ember);
        setTimeout(() => {
          if (ember.parentNode) ember.parentNode.removeChild(ember);
        }, 220);
      }
    }
  }

  triggerCameraPunch(durationMs = 280) {
    if (!this.dom.camera) return;
    this.dom.camera.classList.remove("camera-quick-punch");
    void this.dom.camera.offsetWidth;
    this.dom.camera.classList.add("camera-quick-punch");
    setTimeout(() => {
      if (this.dom.camera) {
        this.dom.camera.classList.remove("camera-quick-punch");
      }
    }, durationMs);
  }

  triggerShockwaveRing(durationMs = 450) {
    if (!this.dom.critShockwaveRing) return;
    this.dom.critShockwaveRing.classList.remove("ring-active");
    void this.dom.critShockwaveRing.offsetWidth;
    this.dom.critShockwaveRing.classList.add("ring-active");
    setTimeout(() => {
      if (this.dom.critShockwaveRing) {
        this.dom.critShockwaveRing.classList.remove("ring-active");
      }
    }, durationMs);
  }

  applyHitStop(durationMs = 80) {
    if (this.hitStopActive) return;
    this.hitStopActive = true;
    const prevScale = this.timeScale;
    this.setTimeScale(0.01);
    setTimeout(() => {
      this.setTimeScale(prevScale);
      this.hitStopActive = false;
    }, durationMs);
  }

  spawnFloatingCombatText(target = "enemy", amount = 10, type = "PHYSICAL", isCrit = false) {
    if (!this.dom.stage) return;
    const pod = target === "player" ? this.dom.playerPod : this.dom.enemyPod;
    const badge = document.createElement("div");
    badge.className = "lab-floating-dmg";

    const typeClass = type === "TRUE"
      ? "dmg-true"
      : type === "MAGIC" || type === "ARCANE"
        ? "dmg-magic"
        : "dmg-phys";
    badge.classList.add(typeClass);
    if (isCrit) badge.classList.add("dmg-crit");

    const safeAmount = amount !== undefined && amount !== null ? amount : 0;
    badge.textContent = (isCrit ? "CRIT " : "") + String(safeAmount);

    if (pod) {
      pod.appendChild(badge);
    } else {
      this.dom.stage.appendChild(badge);
    }

    setTimeout(() => {
      if (badge.parentNode) badge.parentNode.removeChild(badge);
    }, 900);
  }

  spawnProjectileTrajectory(fromTarget = "player", toTarget = "enemy", spellType = "wand") {
    if (!this.dom.spellLane) return;
    const projectile = document.createElement("div");
    projectile.className = `lab-lane-projectile projectile-${spellType} dir-${fromTarget}-to-${toTarget}`;
    this.dom.spellLane.appendChild(projectile);

    setTimeout(() => {
      if (projectile.parentNode) projectile.parentNode.removeChild(projectile);
    }, 600);
  }

  shoutBubble(target = "enemy", text = "Ready!", durationMs = 800, extraClass = "") {
    const bubble = target === "player" ? this.dom.playerBubble : this.dom.enemyBubble;
    if (!bubble) return;

    if (
      this.pacingClass === "pacing-snappy" ||
      (typeof document !== "undefined" && document.body && document.body.classList.contains("anim-off"))
    ) {
      return;
    }

    let effectiveDuration = durationMs;
    if (this.pacingClass === "pacing-standard") {
      effectiveDuration = Math.min(800, durationMs);
    }

    bubble.className = `speech-bubble bubble-${target} visible` + (extraClass ? " " + extraClass : "");
    bubble.textContent = text;

    if (effectiveDuration > 0) {
      setTimeout(() => {
        this.clearBubble(target);
      }, effectiveDuration);
    }
  }

  clearBubble(target = "enemy") {
    const bubble = target === "player" ? this.dom.playerBubble : this.dom.enemyBubble;
    if (!bubble) return;
    bubble.className = `speech-bubble bubble-${target} hidden`;
    bubble.textContent = "";
  }

  getTelemetry() {
    let transformMatrix = "matrix(1, 0, 0, 1, 0, 0)";
    let panX = "var(--cam-pan-x, -3%)";
    let panY = "var(--cam-pan-y, -1%)";

    if (this.dom.camera && typeof window !== "undefined") {
      const cs = window.getComputedStyle(this.dom.camera);
      transformMatrix = cs.transform || transformMatrix;
      panX = cs.getPropertyValue("--cam-pan-x") || panX;
      panY = cs.getPropertyValue("--cam-pan-y") || panY;
    }

    return {
      transformMatrix,
      panX,
      panY,
      pacingClass: this.pacingClass,
      fps: this.fps,
      timeScale: this.timeScale,
      gridEnabled: this.gridEnabled,
      axesEnabled: this.axesEnabled,
      hitboxEnabled: this.hitboxEnabled,
    };
  }

  startTelemetry(callback = null) {
    this.telemetryCallback = callback;
    const tick = (now) => {
      const targetFps =
        (typeof settingsManager !== "undefined" && settingsManager ? settingsManager.targetFps : null) ||
        (this.combatEngine && this.combatEngine.targetFps ? this.combatEngine.targetFps : null) ||
        60;
      if (targetFps && targetFps !== "uncapped") {
        const delta = now - this.lastFrameTime;
        if (delta < (1000 / Number(targetFps)) - 0.5) {
          this.telemetryRafId = requestAnimationFrame(tick);
          return;
        }
      }
      this.frameCount++;
      if (now - this.fpsTimer >= 500) {
        this.fps = Math.round((this.frameCount * 1000) / (now - this.fpsTimer));
        this.frameCount = 0;
        this.fpsTimer = now;
      }
      this.lastFrameTime = now;

      if (typeof this.telemetryCallback === "function") {
        this.telemetryCallback(this.getTelemetry());
      }
      this.telemetryRafId = requestAnimationFrame(tick);
    };
    this.telemetryRafId = requestAnimationFrame(tick);
  }

  stopTelemetry() {
    if (this.telemetryRafId) {
      cancelAnimationFrame(this.telemetryRafId);
      this.telemetryRafId = null;
    }
  }
}

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.Controllers = window.Mathinik.Controllers || {};
  window.Mathinik.Controllers.ArenaViewController = ArenaViewController;
  window.ArenaViewController = ArenaViewController;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = ArenaViewController;
}
