(function () {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  class CursorFxController {
    constructor() {
      this.layer = null;
      this.lastX = 0;
      this.lastY = 0;
      this.lastTime = 0;

      this.maxTouchPoints = 5;
      this.activePointers = new Map();

      this.poolSize = 60;
      this.poolIndex = 0;
      this.motePool = [];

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
        if (this.motePool.length === 0) {
          for (let i = 0; i < this.poolSize; i++) {
            const mote = document.createElement("div");
            mote.className = "cursor-trail-mote";
            mote.style.display = "none";
            mote.style.pointerEvents = "none";
            mote.style.position = "fixed";
            this.layer.appendChild(mote);
            this.motePool.push(mote);
          }
        }
      }
      return this.layer;
    }

    isEnabled() {
      if (
        document.body &&
        (document.body.classList.contains("cursor-fx-on") ||
          document.body.classList.contains("cursor-fx-enabled"))
      ) {
        return true;
      }
      if (
        document.documentElement &&
        (document.documentElement.classList.contains("cursor-fx-on") ||
          document.documentElement.classList.contains("cursor-fx-enabled"))
      ) {
        return true;
      }
      if (
        window.settingsManager &&
        (window.settingsManager.cursorEffects === "on" ||
          window.settingsManager.cursorEffects === true)
      ) {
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
      const layer = this.ensureLayer();
      if (!layer) return;

      if (this.motePool.length === 0) return;
      const mote = this.motePool[this.poolIndex];
      this.poolIndex = (this.poolIndex + 1) % this.poolSize;

      mote.style.display = "block";
      mote.style.left = x + "px";
      mote.style.top = y + "px";
      mote.classList.remove("active");
      void mote.offsetWidth;
      mote.classList.add("active");

      setTimeout(() => {
        mote.style.display = "none";
        mote.classList.remove("active");
      }, 240);
    }

    interpolateLine(x0, y0, x1, y1) {
      const dist = Math.hypot(x1 - x0, y1 - y0);
      if (dist < 6) {
        this.spawnTrailMote(x1, y1);
        return;
      }
      const step = 10;
      const numSteps = Math.max(1, Math.floor(dist / step));
      for (let i = 1; i <= numSteps; i++) {
        const factor = i / numSteps;
        const curX = x0 + (x1 - x0) * factor;
        const curY = y0 + (y1 - y0) * factor;
        this.spawnTrailMote(curX, curY);
      }
    }

    handleMouseMove(e) {
      if (!this.isEnabled()) return;
      const now = performance.now();
      if (now - this.lastTime < 24) return;

      const dist = Math.hypot(e.clientX - this.lastX, e.clientY - this.lastY);
      if (dist < 6) return;

      if (this.lastX && this.lastY && dist >= 6) {
        this.interpolateLine(this.lastX, this.lastY, e.clientX, e.clientY);
      } else {
        this.spawnTrailMote(e.clientX, e.clientY);
      }

      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.lastTime = now;
    }

    handleTouchStart(e) {
      if (!this.isEnabled() || !e.touches) return;
      for (let i = 0; i < e.touches.length; i++) {
        const t = e.touches[i];
        if (this.activePointers.size >= this.maxTouchPoints) break;
        this.activePointers.set(t.identifier, {
          x: t.clientX,
          y: t.clientY,
          time: performance.now(),
        });
        this.spawnPressRing(t.clientX, t.clientY);
        this.spawnTrailMote(t.clientX, t.clientY);
      }
    }

    handleTouchMove(e) {
      if (!this.isEnabled() || !e.touches) return;
      const now = performance.now();
      for (let i = 0; i < e.touches.length; i++) {
        const t = e.touches[i];
        const ptr = this.activePointers.get(t.identifier);
        if (!ptr) {
          if (this.activePointers.size < this.maxTouchPoints) {
            this.activePointers.set(t.identifier, {
              x: t.clientX,
              y: t.clientY,
              time: now,
            });
          }
          continue;
        }

        const dist = Math.hypot(t.clientX - ptr.x, t.clientY - ptr.y);
        if (dist >= 6) {
          this.interpolateLine(ptr.x, ptr.y, t.clientX, t.clientY);
          ptr.x = t.clientX;
          ptr.y = t.clientY;
          ptr.time = now;
        }
      }
    }

    handleTouchEnd(e) {
      if (!e.touches) {
        this.activePointers.clear();
        return;
      }
      const activeIds = new Set();
      for (let i = 0; i < e.touches.length; i++) {
        activeIds.add(e.touches[i].identifier);
      }
      for (const id of this.activePointers.keys()) {
        if (!activeIds.has(id)) {
          this.activePointers.delete(id);
        }
      }
    }

    init() {
      window.addEventListener(
        "mousedown",
        (e) => this.spawnPressRing(e.clientX, e.clientY),
        { passive: true },
      );
      window.addEventListener("mousemove", (e) => this.handleMouseMove(e), {
        passive: true,
      });
      window.addEventListener(
        "touchstart",
        (e) => this.handleTouchStart(e),
        { passive: true },
      );
      window.addEventListener(
        "touchmove",
        (e) => this.handleTouchMove(e),
        { passive: true },
      );
      window.addEventListener(
        "touchend",
        (e) => this.handleTouchEnd(e),
        { passive: true },
      );
      window.addEventListener(
        "touchcancel",
        (e) => this.handleTouchEnd(e),
        { passive: true },
      );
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
