class InputManager {
  constructor() {
    this.lastActionTimestamp = 0;
    this.debounceMs = 250;
    this.keyHandlers = new Map();
    this.isViewportBound = false;

    if (typeof window !== "undefined") {
      this.initVisualViewportTracker();
    }
  }

  isDebounced(now = Date.now()) {
    if (now - this.lastActionTimestamp < this.debounceMs) {
      return true;
    }
    this.lastActionTimestamp = now;
    return false;
  }

  initVisualViewportTracker() {
    if (this.isViewportBound || typeof window === "undefined") return;
    if (!window.visualViewport) return;

    const onViewportChange = () => {
      const vh = window.innerHeight;
      const vvh = window.visualViewport.height;
      const offset = Math.max(0, Math.round(vh - vvh));
      document.documentElement.style.setProperty(
        "--keyboard-offset",
        `${offset}px`,
      );
      if (offset > 120) {
        document.body.classList.add("keyboard-active");
      } else {
        document.body.classList.remove("keyboard-active");
      }
    };

    window.visualViewport.addEventListener("resize", onViewportChange);
    window.visualViewport.addEventListener("scroll", onViewportChange);
    this.isViewportBound = true;
    onViewportChange();
  }

  bindKey(key, handler, options = {}) {
    const normalized = String(key).toLowerCase();
    this.keyHandlers.set(normalized, { handler, options });
  }

  unbindKey(key) {
    const normalized = String(key).toLowerCase();
    this.keyHandlers.delete(normalized);
  }

  handleKeyEvent(event) {
    if (!event) return;
    const key = event.key.toLowerCase();
    const binding = this.keyHandlers.get(key);
    if (!binding) return;

    if (binding.options && binding.options.debounce && this.isDebounced()) {
      event.preventDefault();
      return;
    }

    binding.handler(event);
  }
}

const defaultInputManager = new InputManager();

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.Core = window.Mathinik.Core || {};
  window.Mathinik.Core.InputManager = defaultInputManager;
  window.InputManager = defaultInputManager;
  window.InputManagerClass = InputManager;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    InputManager,
    defaultInputManager,
  };
}
