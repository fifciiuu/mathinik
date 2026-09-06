class GeometryFactory {
  static getEmblemSvg(emblem, size = 32, fill = "#ffffff") {
    const s = size;
    const hs = s / 2;

    switch (emblem) {
      case "PENCIL":
        return `<path d="M ${s * 0.2} ${s * 0.8} L ${s * 0.3} ${s * 0.5} L ${s * 0.7} ${s * 0.1} L ${s * 0.9} ${s * 0.3} L ${s * 0.5} ${s * 0.7} Z M ${s * 0.15} ${s * 0.85} L ${s * 0.2} ${s * 0.8} L ${s * 0.15} ${s * 0.75} Z" fill="${fill}" />`;
      case "TERMINAL":
        return `<path d="M ${s * 0.2} ${s * 0.3} L ${s * 0.45} ${s * 0.5} L ${s * 0.2} ${s * 0.7} M ${s * 0.5} ${s * 0.7} L ${s * 0.8} ${s * 0.7}" stroke="${fill}" stroke-width="${s * 0.1}" stroke-linecap="round" stroke-linejoin="round" fill="none" />`;
      case "COMPASS":
        return `<path d="M ${hs} ${s * 0.15} L ${s * 0.25} ${s * 0.85} M ${hs} ${s * 0.15} L ${s * 0.75} ${s * 0.85} M ${s * 0.32} ${s * 0.6} L ${s * 0.68} ${s * 0.6}" stroke="${fill}" stroke-width="${s * 0.08}" stroke-linecap="round" fill="none" />`;
      case "LEDGER":
        return `<rect x="${s * 0.2}" y="${s * 0.15}" width="${s * 0.6}" height="${s * 0.7}" rx="${s * 0.06}" fill="none" stroke="${fill}" stroke-width="${s * 0.08}" /><line x1="${s * 0.35}" y1="${s * 0.35}" x2="${s * 0.65}" y2="${s * 0.35}" stroke="${fill}" stroke-width="${s * 0.06}" /><line x1="${s * 0.35}" y1="${s * 0.5}" x2="${s * 0.65}" y2="${s * 0.5}" stroke="${fill}" stroke-width="${s * 0.06}" /><line x1="${s * 0.35}" y1="${s * 0.65}" x2="${s * 0.55}" y2="${s * 0.65}" stroke="${fill}" stroke-width="${s * 0.06}" />`;
      case "DUMBBELL":
        return `<path d="M ${s * 0.2} ${s * 0.35} v ${s * 0.3} M ${s * 0.8} ${s * 0.35} v ${s * 0.3} M ${s * 0.2} ${hs} h ${s * 0.6} M ${s * 0.15} ${s * 0.4} v ${s * 0.2} M ${s * 0.85} ${s * 0.4} v ${s * 0.2}" stroke="${fill}" stroke-width="${s * 0.09}" stroke-linecap="round" fill="none" />`;
      case "COFFEE":
        return `<path d="M ${s * 0.25} ${s * 0.3} h ${s * 0.4} v ${s * 0.35} a ${s * 0.15} ${s * 0.15} 0 0 1 -${s * 0.15} ${s * 0.15} h -${s * 0.1} a ${s * 0.15} ${s * 0.15} 0 0 1 -${s * 0.15} -${s * 0.15} Z M ${s * 0.65} ${s * 0.4} h ${s * 0.1} a ${s * 0.08} ${s * 0.08} 0 0 1 ${s * 0.08} ${s * 0.08} v ${s * 0.06} a ${s * 0.08} ${s * 0.08} 0 0 1 -${s * 0.08} ${s * 0.08} h -${s * 0.1}" stroke="${fill}" stroke-width="${s * 0.07}" stroke-linecap="round" fill="none" />`;
      case "BOOK":
        return `<path d="M ${s * 0.2} ${s * 0.25} C ${s * 0.35} ${s * 0.3} ${hs} ${s * 0.2} ${hs} ${s * 0.2} C ${hs} ${s * 0.2} ${s * 0.65} ${s * 0.3} ${s * 0.8} ${s * 0.25} v ${s * 0.5} C ${s * 0.65} ${s * 0.45} ${hs} ${s * 0.55} ${hs} ${s * 0.55} C ${hs} ${s * 0.55} ${s * 0.35} ${s * 0.45} ${s * 0.2} ${s * 0.5} Z M ${hs} ${s * 0.2} v ${s * 0.55}" stroke="${fill}" stroke-width="${s * 0.07}" stroke-linecap="round" stroke-linejoin="round" fill="none" />`;
      case "ROBOT":
        return `<rect x="${s * 0.25}" y="${s * 0.3}" width="${s * 0.5}" height="${s * 0.45}" rx="${s * 0.08}" stroke="${fill}" stroke-width="${s * 0.07}" fill="none" /><line x1="${hs}" y1="${s * 0.15}" x2="${hs}" y2="${s * 0.3}" stroke="${fill}" stroke-width="${s * 0.07}" /><circle cx="${s * 0.4}" cy="${s * 0.48}" r="${s * 0.05}" fill="${fill}" /><circle cx="${s * 0.6}" cy="${s * 0.48}" r="${s * 0.05}" fill="${fill}" /><line x1="${s * 0.38}" y1="${s * 0.62}" x2="${s * 0.62}" y2="${s * 0.62}" stroke="${fill}" stroke-width="${s * 0.06}" />`;
      case "ALARM":
        return `<circle cx="${hs}" cy="${hs * 1.1}" r="${s * 0.3}" stroke="${fill}" stroke-width="${s * 0.07}" fill="none" /><line x1="${hs}" y1="${hs * 1.1}" x2="${hs}" y2="${s * 0.38}" stroke="${fill}" stroke-width="${s * 0.07}" stroke-linecap="round" /><line x1="${hs}" y1="${hs * 1.1}" x2="${s * 0.65}" y2="${hs * 1.1}" stroke="${fill}" stroke-width="${s * 0.07}" stroke-linecap="round" /><path d="M ${s * 0.22} ${s * 0.25} L ${s * 0.32} ${s * 0.15} M ${s * 0.78} ${s * 0.25} L ${s * 0.68} ${s * 0.15}" stroke="${fill}" stroke-width="${s * 0.08}" stroke-linecap="round" />`;
      case "GAVEL":
        return `<rect x="${s * 0.3}" y="${s * 0.2}" width="${s * 0.4}" height="${s * 0.2}" rx="${s * 0.05}" fill="${fill}" /><line x1="${hs}" y1="${s * 0.4}" x2="${hs}" y2="${s * 0.8}" stroke="${fill}" stroke-width="${s * 0.08}" stroke-linecap="round" />`;
      case "QUILL":
        return `<path d="M ${s * 0.8} ${s * 0.15} C ${s * 0.4} ${s * 0.25} ${s * 0.25} ${s * 0.55} ${s * 0.2} ${s * 0.85} L ${s * 0.3} ${s * 0.85} C ${s * 0.4} ${s * 0.65} ${s * 0.6} ${s * 0.45} ${s * 0.8} ${s * 0.15} Z" fill="${fill}" />`;
      case "APPLE":
        return `<circle cx="${s * 0.45}" cy="${hs * 1.1}" r="${s * 0.25}" fill="${fill}" /><circle cx="${s * 0.55}" cy="${hs * 1.1}" r="${s * 0.25}" fill="${fill}" /><path d="M ${hs} ${s * 0.35} Q ${s * 0.55} ${s * 0.15} ${s * 0.65} ${s * 0.18}" stroke="${fill}" stroke-width="${s * 0.07}" stroke-linecap="round" fill="none" />`;
      case "LIGHTNING":
      case "BOLT":
        return `<path d="M ${s * 0.55} ${s * 0.15} L ${s * 0.25} ${s * 0.5} H ${s * 0.48} L ${s * 0.4} ${s * 0.85} L ${s * 0.75} ${s * 0.45} H ${s * 0.52} Z" fill="${fill}" />`;
      case "KEY":
        return `<circle cx="${s * 0.38}" cy="${hs}" r="${s * 0.18}" stroke="${fill}" stroke-width="${s * 0.07}" fill="none" /><line x1="${s * 0.56}" y1="${hs}" x2="${s * 0.82}" y2="${hs}" stroke="${fill}" stroke-width="${s * 0.07}" stroke-linecap="round" /><line x1="${s * 0.75}" y1="${hs}" x2="${s * 0.75}" y2="${s * 0.62}" stroke="${fill}" stroke-width="${s * 0.07}" /><line x1="${s * 0.65}" y1="${hs}" x2="${s * 0.65}" y2="${s * 0.62}" stroke="${fill}" stroke-width="${s * 0.07}" />`;
      case "ATOM":
        return `<ellipse cx="${hs}" cy="${hs}" rx="${s * 0.35}" ry="${s * 0.12}" transform="rotate(30 ${hs} ${hs})" stroke="${fill}" stroke-width="${s * 0.05}" fill="none" /><ellipse cx="${hs}" cy="${hs}" rx="${s * 0.35}" ry="${s * 0.12}" transform="rotate(-30 ${hs} ${hs})" stroke="${fill}" stroke-width="${s * 0.05}" fill="none" /><circle cx="${hs}" cy="${hs}" r="${s * 0.08}" fill="${fill}" />`;
      case "SWORD":
        return `<line x1="${s * 0.2}" y1="${s * 0.8}" x2="${s * 0.7}" y2="${s * 0.3}" stroke="${fill}" stroke-width="${s * 0.08}" stroke-linecap="round" /><line x1="${s * 0.7}" y1="${s * 0.3}" x2="${s * 0.82}" y2="${s * 0.18}" stroke="${fill}" stroke-width="${s * 0.1}" stroke-linecap="round" /><line x1="${s * 0.3}" y1="${s * 0.6}" x2="${s * 0.45}" y2="${s * 0.75}" stroke="${fill}" stroke-width="${s * 0.08}" stroke-linecap="round" />`;
      case "HEART":
        return `<path d="M ${hs} ${s * 0.75} C ${s * 0.2} ${s * 0.55} ${s * 0.15} ${s * 0.3} ${s * 0.35} ${s * 0.25} C ${s * 0.48} ${s * 0.22} ${hs} ${s * 0.35} ${hs} ${s * 0.35} C ${hs} ${s * 0.35} ${s * 0.52} ${s * 0.22} ${s * 0.65} ${s * 0.25} C ${s * 0.85} ${s * 0.3} ${s * 0.8} ${s * 0.55} ${hs} ${s * 0.75} Z" fill="${fill}" />`;
      case "WING":
        return `<path d="M ${s * 0.2} ${s * 0.6} Q ${s * 0.4} ${s * 0.2} ${s * 0.8} ${s * 0.2} C ${s * 0.7} ${s * 0.4} ${s * 0.5} ${s * 0.5} ${s * 0.45} ${s * 0.7} Q ${s * 0.3} ${s * 0.7} ${s * 0.2} ${s * 0.6} Z" fill="${fill}" />`;
      case "SPARK":
        return `<path d="M ${hs} ${s * 0.15} Q ${hs} ${hs} ${s * 0.85} ${hs} Q ${hs} ${hs} ${hs} ${s * 0.85} Q ${hs} ${hs} ${s * 0.15} ${hs} Z" fill="${fill}" />`;
      case "SHIELD":
        return `<path d="M ${hs} ${s * 0.15} L ${s * 0.75} ${s * 0.25} V ${s * 0.55} C ${s * 0.75} ${s * 0.75} ${hs} ${s * 0.85} ${hs} ${s * 0.85} C ${hs} ${s * 0.85} ${s * 0.25} ${s * 0.75} ${s * 0.25} ${s * 0.55} V ${s * 0.25} Z" fill="${fill}" />`;
      case "DROP":
        return `<path d="M ${hs} ${s * 0.18} C ${hs} ${s * 0.18} ${s * 0.25} ${s * 0.5} ${s * 0.25} ${s * 0.65} A ${s * 0.25} ${s * 0.25} 0 0 0 ${s * 0.75} ${s * 0.65} C ${s * 0.75} ${s * 0.5} ${hs} ${s * 0.18} ${hs} ${s * 0.18} Z" fill="${fill}" />`;
      case "DICE":
        return `<rect x="${s * 0.2}" y="${s * 0.2}" width="${s * 0.6}" height="${s * 0.6}" rx="${s * 0.1}" stroke="${fill}" stroke-width="${s * 0.07}" fill="none" /><circle cx="${s * 0.35}" cy="${s * 0.35}" r="${s * 0.04}" fill="${fill}" /><circle cx="${hs}" cy="${hs}" r="${s * 0.04}" fill="${fill}" /><circle cx="${s * 0.65}" cy="${s * 0.65}" r="${s * 0.04}" fill="${fill}" />`;
      case "INFINITY":
        return `<path d="M ${hs} ${hs} C ${s * 0.35} ${s * 0.3} ${s * 0.2} ${s * 0.35} ${s * 0.2} ${hs} C ${s * 0.2} ${s * 0.65} ${s * 0.35} ${s * 0.7} ${hs} ${hs} C ${s * 0.65} ${s * 0.3} ${s * 0.8} ${s * 0.35} ${s * 0.8} ${hs} C ${s * 0.8} ${s * 0.65} ${s * 0.65} ${s * 0.7} ${hs} ${hs} Z" stroke="${fill}" stroke-width="${s * 0.08}" stroke-linecap="round" fill="none" />`;
      case "CLOCK_SLOW":
        return `<circle cx="${hs}" cy="${hs}" r="${s * 0.32}" stroke="${fill}" stroke-width="${s * 0.07}" fill="none" /><polyline points="${hs},${s * 0.28} ${hs},${hs} ${s * 0.35},${hs}" stroke="${fill}" stroke-width="${s * 0.07}" stroke-linecap="round" />`;
      case "CLOCK_FAST":
        return `<circle cx="${hs}" cy="${hs}" r="${s * 0.32}" stroke="${fill}" stroke-width="${s * 0.07}" fill="none" /><polyline points="${hs},${s * 0.28} ${hs},${hs} ${s * 0.65},${hs}" stroke="${fill}" stroke-width="${s * 0.07}" stroke-linecap="round" />`;
      case "SKULL":
        return `<circle cx="${hs}" cy="${hs * 0.9}" r="${s * 0.28}" fill="${fill}" /><rect x="${s * 0.35}" y="${s * 0.6}" width="${s * 0.3}" height="${s * 0.18}" rx="${s * 0.04}" fill="${fill}" /><circle cx="${s * 0.4}" cy="${hs * 0.85}" r="${s * 0.06}" fill="#0f172a" /><circle cx="${s * 0.6}" cy="${hs * 0.85}" r="${s * 0.06}" fill="#0f172a" />`;
      case "DIZZY":
        return `<path d="M ${s * 0.3} ${s * 0.3} L ${s * 0.42} ${s * 0.42} M ${s * 0.42} ${s * 0.3} L ${s * 0.3} ${s * 0.42} M ${s * 0.58} ${s * 0.3} L ${s * 0.7} ${s * 0.42} M ${s * 0.7} ${s * 0.3} L ${s * 0.58} ${s * 0.42} M ${s * 0.35} ${s * 0.65} Q ${hs} ${s * 0.55} ${s * 0.65} ${s * 0.65}" stroke="${fill}" stroke-width="${s * 0.07}" stroke-linecap="round" fill="none" />`;
      default:
        return `<circle cx="${hs}" cy="${hs}" r="${s * 0.25}" fill="${fill}" />`;
    }
  }

  static getShapePath(shape, size = 100) {
    const s = size;
    const hs = s / 2;
    const pad = s * 0.08;

    switch (shape) {
      case "circle":
        return `<circle cx="${hs}" cy="${hs}" r="${hs - pad}" />`;
      case "hexagon":
        return `<polygon points="${hs},${pad} ${s - pad},${s * 0.28} ${s - pad},${s * 0.72} ${hs},${s - pad} ${pad},${s * 0.72} ${pad},${s * 0.28}" />`;
      case "diamond":
        return `<polygon points="${hs},${pad} ${s - pad},${hs} ${hs},${s - pad} ${pad},${hs}" />`;
      case "shield":
        return `<path d="M ${hs} ${pad} L ${s - pad} ${s * 0.24} V ${s * 0.6} C ${s - pad} ${s * 0.85} ${hs} ${s - pad} ${hs} ${s - pad} C ${hs} ${s - pad} ${pad} ${s * 0.85} ${pad} ${s * 0.6} V ${s * 0.24} Z" />`;
      case "octagon":
        const o = s * 0.28;
        return `<polygon points="${o},${pad} ${s - o},${pad} ${s - pad},${o} ${s - pad},${s - o} ${s - o},${s - pad} ${o},${s - pad} ${pad},${s - o} ${pad},${o}" />`;
      case "pentagon":
        return `<polygon points="${hs},${pad} ${s - pad},${s * 0.4} ${s * 0.8},${s - pad} ${s * 0.2},${s - pad} ${pad},${s * 0.4}" />`;
      case "triangle":
        return `<polygon points="${hs},${pad} ${s - pad},${s - pad} ${pad},${s - pad}" />`;
      case "star":
        return `<polygon points="${hs},${pad} ${s * 0.62},${s * 0.35} ${s - pad},${s * 0.38} ${s * 0.72},${s * 0.62} ${s * 0.8},${s - pad} ${hs},${s * 0.75} ${s * 0.2},${s - pad} ${s * 0.28},${s * 0.62} ${pad},${s * 0.38} ${s * 0.38},${s * 0.35}" />`;
      case "gear":
        return `<circle cx="${hs}" cy="${hs}" r="${hs - pad}" stroke-dasharray="${s * 0.12} ${s * 0.06}" stroke-width="${s * 0.08}" fill="none" /><circle cx="${hs}" cy="${hs}" r="${hs - s * 0.18}" />`;
      default:
        return `<rect x="${pad}" y="${pad}" width="${s - 2 * pad}" height="${s - 2 * pad}" rx="${s * 0.12}" />`;
    }
  }

  static renderGeometricAvatar(descriptor, size = 100) {
    const { shape = "hexagon", palette = {}, emblem = "PENCIL" } = descriptor;
    const primary = palette.primary || "#38bdf8";
    const secondary = palette.secondary || "#0284c7";
    const accent = palette.accent || "#ffffff";
    const glow = palette.glow || "rgba(56, 189, 248, 0.4)";
    const gradId = `geom_grad_${Math.random().toString(36).substring(2, 8)}`;
    const filterId = `geom_glow_${Math.random().toString(36).substring(2, 8)}`;

    const shapeElement = GeometryFactory.getShapePath(shape, size);
    const emblemElement = GeometryFactory.getEmblemSvg(
      emblem,
      size * 0.55,
      accent,
    );
    const emblemOffset = size * 0.225;

    return `
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="geometric-avatar">
        <defs>
          <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${primary}" />
            <stop offset="100%" stop-color="${secondary}" />
          </linearGradient>
          <filter id="${filterId}" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="${size * 0.04}" flood-color="${glow}" />
          </filter>
        </defs>
        <g filter="url(#${filterId})" fill="url(#${gradId})" stroke="${accent}" stroke-width="${Math.max(2, size * 0.03)}">
          ${shapeElement}
        </g>
        <g transform="translate(${emblemOffset}, ${emblemOffset})">
          ${emblemElement}
        </g>
      </svg>
    `.trim();
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = GeometryFactory;
} else if (typeof window !== "undefined") {
  window.GeometryFactory = GeometryFactory;
}
