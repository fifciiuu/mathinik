(function () {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  class CursorFxController {
    constructor() {
      this.layer = null;
      this.lastX = 0;
      this.lastY = 0;
      this.lastTime = 0;
      this.trailCount = 0;
      this.maxTrail = 6;
      this.touchLastX = 0;
      this.touchLastY = 0;
      this.touchLastTime = 0;
      this.init();
    }

    ensureLayer() {
      if (!this.layer && document.body) {
        this.layer = document.getElementById("cursorFxLayer");
        if (!this.layer) {
          this.layer = document.createElement("div");
          this.layer.id = "cursorFxLayer";
          this.layer.className = "cursor-fx-layer";
          document.body.appendChild(this.layer);
        }
      }
      return this.layer;
    }

    isEnabled() {
      if (document.body && (document.body.classList.contains("cursor-fx-on") || document.body.classList.contains("cursor-fx-enabled"))) {
        return true;
      }
      if (document.documentElement && (document.documentElement.classList.contains("cursor-fx-on") || document.documentElement.classList.contains("cursor-fx-enabled"))) {
        return true;
      }
      if (window.settingsManager && (window.settingsManager.cursorEffects === "on" || window.settingsManager.cursorEffects === true)) {
        return true;
      }
      return false;
    }

    spawnPressRing(x, y) {
      if (!this.isEnabled()) return;
      const layer = this.ensureLayer();
      if (!layer) return;

      const ring = document.createElement("div");
      ring.className = "cursor-press-ring";
      ring.style.left = x + "px";
      ring.style.top = y + "px";
      layer.appendChild(ring);

      setTimeout(() => {
        if (ring.parentNode) ring.parentNode.removeChild(ring);
      }, 340);
    }

    spawnTrailMote(x, y) {
      if (!this.isEnabled()) return;
      if (this.trailCount >= this.maxTrail) return;
      const layer = this.ensureLayer();
      if (!layer) return;

      this.trailCount++;
      const mote = document.createElement("div");
      mote.className = "cursor-trail-mote";
      mote.style.left = x + "px";
      mote.style.top = y + "px";
      layer.appendChild(mote);

      setTimeout(() => {
        if (mote.parentNode) mote.parentNode.removeChild(mote);
        this.trailCount = Math.max(0, this.trailCount - 1);
      }, 240);
    }

    handleMouseMove(e) {
      if (!this.isEnabled()) return;
      const now = performance.now();
      if (now - this.lastTime < 32) return;

      const dx = e.clientX - this.lastX;
      const dy = e.clientY - this.lastY;
      const dist = Math.hypot(dx, dy);
      if (dist < 8) return;

      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.lastTime = now;

      this.spawnTrailMote(e.clientX, e.clientY);
    }

    handleTouchStart(e) {
      if (!this.isEnabled()) return;
      if (!e.touches || e.touches.length === 0) return;
      const t = e.touches[0];
      this.touchLastX = t.clientX;
      this.touchLastY = t.clientY;
      this.touchLastTime = performance.now();
      this.spawnPressRing(t.clientX, t.clientY);
    }

    handleTouchMove(e) {
      if (!this.isEnabled()) return;
      if (!e.touches || e.touches.length === 0) return;
      const t = e.touches[0];
      const now = performance.now();
      if (now - this.touchLastTime < 32) return;

      const dx = t.clientX - this.touchLastX;
      const dy = t.clientY - this.touchLastY;
      const dist = Math.hypot(dx, dy);
      if (dist < 8) return;

      this.touchLastX = t.clientX;
      this.touchLastY = t.clientY;
      this.touchLastTime = now;

      this.spawnTrailMote(t.clientX, t.clientY);
    }

    init() {
      window.addEventListener("mousedown", (e) => this.spawnPressRing(e.clientX, e.clientY), { passive: true });
      window.addEventListener("mousemove", (e) => this.handleMouseMove(e), { passive: true });
      window.addEventListener("touchstart", (e) => this.handleTouchStart(e), { passive: true });
      window.addEventListener("touchmove", (e) => this.handleTouchMove(e), { passive: true });
    }
  }

  window.CursorFxController = CursorFxController;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      window.cursorFxController = new CursorFxController();
    });
  } else {
    window.cursorFxController = new CursorFxController();
  }
})();

