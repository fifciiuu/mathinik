class Scene {
  mount(rootEl) {}
  onResize(viewport) {}
  unmount() {}
}

class SceneManager {
  constructor() {
    this.scenes = new Map();
    this.currentScene = null;
    this.currentSceneName = null;
    this.rootEl = null;
    this.activeTimers = new Set();
    this.activeIntervals = new Set();
    this.activeListeners = [];
    this.activeRafs = new Set();

    if (typeof window !== "undefined") {
      window.addEventListener("resize", () => {
        if (
          this.currentScene &&
          typeof this.currentScene.onResize === "function"
        ) {
          try {
            this.currentScene.onResize({
              width: window.innerWidth,
              height: window.innerHeight,
            });
          } catch (e) {}
        }
      });
    }
  }

  registerScene(name, scene) {
    if (!name) return this;
    this.scenes.set(name, scene);
    return this;
  }

  unregisterScene(name) {
    if (this.currentSceneName === name) {
      this.teardown();
    }
    this.scenes.delete(name);
    return this;
  }

  getScene(name) {
    return this.scenes.get(name) || null;
  }

  hasScene(name) {
    return this.scenes.has(name);
  }

  setTimeout(fn, delay = 0) {
    const id = setTimeout(() => {
      this.activeTimers.delete(id);
      fn();
    }, delay);
    this.activeTimers.add(id);
    return id;
  }

  clearTimeout(id) {
    clearTimeout(id);
    this.activeTimers.delete(id);
  }

  setInterval(fn, delay) {
    const id = setInterval(fn, delay);
    this.activeIntervals.add(id);
    return id;
  }

  clearInterval(id) {
    clearInterval(id);
    this.activeIntervals.delete(id);
  }

  requestAnimationFrame(fn) {
    const id = requestAnimationFrame((ts) => {
      this.activeRafs.delete(id);
      fn(ts);
    });
    this.activeRafs.add(id);
    return id;
  }

  cancelAnimationFrame(id) {
    cancelAnimationFrame(id);
    this.activeRafs.delete(id);
  }

  addEventListener(target, type, listener, options) {
    if (!target || typeof target.addEventListener !== "function") return;
    target.addEventListener(type, listener, options);
    this.activeListeners.push({ target, type, listener, options });
  }

  removeEventListener(target, type, listener, options) {
    if (!target || typeof target.removeEventListener !== "function") return;
    target.removeEventListener(type, listener, options);
    this.activeListeners = this.activeListeners.filter(
      (entry) =>
        !(
          entry.target === target &&
          entry.type === type &&
          entry.listener === listener
        ),
    );
  }

  transitionTo(nextScene, rootEl = null) {
    this.teardown();
    let scene = null;
    let sceneName = null;
    if (typeof nextScene === "string") {
      sceneName = nextScene;
      scene = this.scenes.get(nextScene) || null;
    } else if (nextScene && typeof nextScene === "object") {
      scene = nextScene;
      for (const [key, val] of this.scenes.entries()) {
        if (val === nextScene) {
          sceneName = key;
          break;
        }
      }
    }
    this.currentScene = scene;
    this.currentSceneName = sceneName;
    this.rootEl = rootEl || this.rootEl;
    if (this.currentScene && typeof this.currentScene.mount === "function") {
      try {
        this.currentScene.mount(this.rootEl);
      } catch (e) {}
    }
    return this.currentScene;
  }

  teardown() {
    if (this.currentScene && typeof this.currentScene.unmount === "function") {
      try {
        this.currentScene.unmount();
      } catch (e) {}
    }

    this.activeTimers.forEach((id) => clearTimeout(id));
    this.activeTimers.clear();

    this.activeIntervals.forEach((id) => clearInterval(id));
    this.activeIntervals.clear();

    this.activeRafs.forEach((id) => cancelAnimationFrame(id));
    this.activeRafs.clear();

    this.activeListeners.forEach(({ target, type, listener, options }) => {
      try {
        target.removeEventListener(type, listener, options);
      } catch (e) {}
    });
    this.activeListeners = [];

    this.currentScene = null;
    this.currentSceneName = null;
  }

  static registerScene(name, scene) {
    return defaultSceneManager.registerScene(name, scene);
  }

  static unregisterScene(name) {
    return defaultSceneManager.unregisterScene(name);
  }

  static getScene(name) {
    return defaultSceneManager.getScene(name);
  }

  static hasScene(name) {
    return defaultSceneManager.hasScene(name);
  }

  static transitionTo(nextScene, rootEl = null) {
    return defaultSceneManager.transitionTo(nextScene, rootEl);
  }

  static teardown() {
    return defaultSceneManager.teardown();
  }
}

const defaultSceneManager = new SceneManager();

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.Core = window.Mathinik.Core || {};
  window.Mathinik.Core.Scene = Scene;
  window.Mathinik.Core.SceneManager = defaultSceneManager;
  window.Scene = Scene;
  window.SceneManager = defaultSceneManager;
  window.SceneManagerClass = SceneManager;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    Scene,
    SceneManager,
    defaultSceneManager,
  };
}
