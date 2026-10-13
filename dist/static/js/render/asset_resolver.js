class AssetResolver {
  constructor(manifest) {
    this.manifest =
      manifest || (typeof ASSET_MANIFEST !== "undefined" ? ASSET_MANIFEST : {});
  }

  resolve(category, key) {
    if (!this.manifest[category] || !this.manifest[category][key]) {
      return {
        mode: "geometric",
        shape: "circle",
        palette: {
          primary: "#64748b",
          secondary: "#334155",
          accent: "#ffffff",
          glow: "rgba(100, 116, 139, 0.3)",
        },
        emblem: "DEFAULT",
        name: key,
        src: null,
      };
    }
    return this.manifest[category][key];
  }

  render(category, key, size = 100, customClass = "", role = null) {
    const descriptor = this.resolve(category, key);

    if (descriptor.src && descriptor.src.trim() !== "") {
      return `<img src="${descriptor.src}" alt="${descriptor.name || key}" class="game-asset-img ${customClass}" style="width: ${size}px; height: ${size}px; object-fit: contain;" />`;
    }

    if (typeof GeometryFactory !== "undefined") {
      if (category === "hero") {
        return `<div class="game-asset-svg humanoid-wrapper ${customClass}" style="width: ${size}px; height: ${Math.round(size * 1.36)}px; display: inline-flex; align-items: center; justify-content: center;">
          ${GeometryFactory.renderHumanoidCharacter(key, size, role || "player")}
        </div>`;
      }
      if (category === "enemies") {
        return `<div class="game-asset-svg humanoid-wrapper ${customClass}" style="width: ${size}px; height: ${Math.round(size * 1.36)}px; display: inline-flex; align-items: center; justify-content: center;">
          ${GeometryFactory.renderHumanoidCharacter(key, size, role || "enemy")}
        </div>`;
      }
      return `<div class="game-asset-svg ${customClass}" style="width: ${size}px; height: ${size}px; display: inline-flex; align-items: center; justify-content: center;">
        ${GeometryFactory.renderGeometricAvatar(descriptor, size)}
      </div>`;
    }

    return `<div class="game-asset-fallback ${customClass}" style="width: ${size}px; height: ${size}px; background: ${descriptor.palette.primary}; border-radius: 8px;"></div>`;
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = AssetResolver;
} else if (typeof window !== "undefined") {
  window.AssetResolver = AssetResolver;
}
