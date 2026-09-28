class SvgEngine {
  constructor(capacity = 256) {
    this.capacity = capacity;
    this.stringCache = new Map();
    this.templateCache = new Map();
  }

  compile(cacheKey, generatorFn) {
    if (this.stringCache.has(cacheKey)) {
      const val = this.stringCache.get(cacheKey);
      this.stringCache.delete(cacheKey);
      this.stringCache.set(cacheKey, val);
      return val;
    }

    const compiled = generatorFn();
    this.stringCache.set(cacheKey, compiled);

    if (this.stringCache.size > this.capacity) {
      const oldestKey = this.stringCache.keys().next().value;
      this.stringCache.delete(oldestKey);
      this.templateCache.delete(oldestKey);
    }

    return compiled;
  }

  cloneTemplate(cacheKey, generatorFn) {
    if (typeof document === "undefined") {
      return this.compile(cacheKey, generatorFn);
    }

    if (!this.templateCache.has(cacheKey)) {
      const markup = this.compile(cacheKey, generatorFn);
      const tmpl = document.createElement("template");
      tmpl.innerHTML = markup.trim();
      this.templateCache.set(cacheKey, tmpl);
    }

    const cachedTmpl = this.templateCache.get(cacheKey);
    return cachedTmpl.content.cloneNode(true);
  }

  applyCssVariables(svgString, varMap = {}) {
    if (!svgString || typeof svgString !== "string") return "";
    let result = svgString;
    for (const [key, val] of Object.entries(varMap)) {
      result = result.replaceAll(`var(--${key})`, val);
    }
    return result;
  }

  clearCache() {
    this.stringCache.clear();
    this.templateCache.clear();
  }
}

const defaultSvgEngine = new SvgEngine(256);

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.Render = window.Mathinik.Render || {};
  window.Mathinik.Render.SvgEngine = defaultSvgEngine;
  window.SvgEngine = defaultSvgEngine;
  window.SvgEngineClass = SvgEngine;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    SvgEngine,
    defaultSvgEngine,
  };
}
