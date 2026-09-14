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

  static renderHumanoidCharacter(
    characterKey = "student_crammer",
    size = 110,
    role = "player",
  ) {
    const isPlayer = role === "player";
    const width = size;
    const height = Math.round(size * 1.36);
    const gradId = `char_grad_${Math.random().toString(36).substring(2, 8)}`;
    const bodyGradId = `body_grad_${Math.random().toString(36).substring(2, 8)}`;
    const skinGradId = `skin_grad_${Math.random().toString(36).substring(2, 8)}`;
    const hairGradId = `hair_grad_${Math.random().toString(36).substring(2, 8)}`;
    const trimGradId = `trim_grad_${Math.random().toString(36).substring(2, 8)}`;
    const wandGlowId = `wand_glow_${Math.random().toString(36).substring(2, 8)}`;

    let skinTone = "#fed7aa";
    let hairColor = "#334155";
    let outfitColor = "#1e293b";
    let outfitAccent = "#38bdf8";
    let wandTipColor = "#38bdf8";
    let wandShaftColor = "#92400e";
    let headAccessory = "";
    let faceDetails = ``;
    const eyeColor = "#0f172a";

    if (characterKey === "student_crammer") {
      hairColor = "#78350f";
      outfitColor = "#1e3a8a";
      outfitAccent = "#ef4444";
      wandTipColor = "#a855f7";
      faceDetails += `<path d="M 46 36 Q 48 38 50 36" stroke="#0f172a" stroke-width="1.2" fill="none" />`;
    } else if (characterKey === "student_cs") {
      hairColor = "#0f172a";
      outfitColor = "#090d16";
      outfitAccent = "#06b6d4";
      wandTipColor = "#22d3ee";
      wandShaftColor = "#475569";
      headAccessory = `<rect x="36" y="27" width="24" height="6" rx="2" fill="#06b6d4" opacity="0.9" />`;
    } else if (characterKey === "student_eng") {
      hairColor = "#b45309";
      outfitColor = "#374151";
      outfitAccent = "#f59e0b";
      wandTipColor = "#f97316";
      headAccessory = `<rect x="36" y="19" width="24" height="6" rx="2" fill="#d97706" /><circle cx="41" cy="22" r="3" fill="#fef3c7" /><circle cx="55" cy="22" r="3" fill="#fef3c7" />`;
    } else if (characterKey === "student_acct") {
      hairColor = "#1e293b";
      outfitColor = "#0f172a";
      outfitAccent = "#10b981";
      wandTipColor = "#facc15";
      headAccessory = `<circle cx="43" cy="30" r="3.5" stroke="#facc15" stroke-width="1" fill="none" /><circle cx="53" cy="30" r="3.5" stroke="#facc15" stroke-width="1" fill="none" /><line x1="46.5" y1="30" x2="49.5" y2="30" stroke="#facc15" stroke-width="1" />`;
    } else if (characterKey === "student_phys") {
      hairColor = "#312e81";
      outfitColor = "#1e1b4b";
      outfitAccent = "#06b6d4";
      wandTipColor = "#a855f7";
      wandShaftColor = "#6366f1";
      headAccessory = `<circle cx="48" cy="21" r="5" stroke="#06b6d4" stroke-width="1.2" fill="none" /><circle cx="48" cy="21" r="1.5" fill="#a855f7" />`;
      faceDetails += `<path d="M 45 35 Q 48 37 51 35" stroke="#06b6d4" stroke-width="1" fill="none" />`;
    } else if (characterKey === "student_med") {
      hairColor = "#064e3b";
      outfitColor = "#0f172a";
      outfitAccent = "#10b981";
      wandTipColor = "#f43f5e";
      wandShaftColor = "#059669";
      headAccessory = `<path d="M 42 22 Q 48 27 54 22" stroke="#f43f5e" stroke-width="1.5" fill="none" /><circle cx="48" cy="26" r="2.5" fill="#10b981" />`;
      faceDetails += `<path d="M 44 32 H 52" stroke="#10b981" stroke-width="1.2" />`;
    } else if (characterKey === "student_civil") {
      hairColor = "#1e293b";
      outfitColor = "#1e293b";
      outfitAccent = "#f97316";
      wandTipColor = "#f97316";
      wandShaftColor = "#475569";
      headAccessory = `<path d="M 30 24 Q 48 10 66 24 L 69 28 L 27 28 Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.2" /><rect x="45" y="16" width="6" height="5" rx="1.5" fill="#ffffff" stroke="#94a3b8" stroke-width="0.8" /><circle cx="48" cy="18.5" r="1.5" fill="#38bdf8" />`;
      faceDetails += `<path d="M 45 35 Q 48 37 51 35" stroke="#0f172a" stroke-width="1.2" fill="none" />`;
    } else if (characterKey === "student_arch") {
      hairColor = "#475569";
      outfitColor = "#0f172a";
      outfitAccent = "#06b6d4";
      wandTipColor = "#22d3ee";
      wandShaftColor = "#d97706";
      headAccessory = `<rect x="52" y="24" width="12" height="3" rx="1" fill="#f59e0b" /><path d="M 33 22 Q 48 14 63 22" stroke="#38bdf8" stroke-width="2" fill="none" />`;
      faceDetails += `<path d="M 44 34 Q 48 36 52 34" stroke="#0f172a" stroke-width="1.2" fill="none" />`;
    } else if (characterKey === "student_phil") {
      hairColor = "#e2e8f0";
      outfitColor = "#2e1065";
      outfitAccent = "#c084fc";
      wandTipColor = "#a855f7";
      wandShaftColor = "#9333ea";
      headAccessory = `<path d="M 32 20 Q 48 12 64 20 Q 56 16 48 16 Q 40 16 32 20 Z" fill="#e2e8f0" /><circle cx="48" cy="18" r="4" stroke="#a855f7" stroke-width="1.2" fill="none" />`;
      faceDetails += `<path d="M 45 35 Q 48 37 51 35" stroke="#c084fc" stroke-width="1.2" fill="none" />`;
    } else if (characterKey === "student_crim") {
      hairColor = "#0f172a";
      outfitColor = "#1e293b";
      outfitAccent = "#2563eb";
      wandTipColor = "#3b82f6";
      wandShaftColor = "#1e293b";
      headAccessory = `<rect x="32" y="21" width="32" height="5" rx="1.5" fill="#1e293b" /><polygon points="34,22 62,22 58,16 38,16" fill="#0f172a" /><circle cx="48" cy="19" r="1.5" fill="#facc15" />`;
      faceDetails += `<path d="M 45 35 Q 48 37 51 35" stroke="#0f172a" stroke-width="1.2" fill="none" />`;
    } else if (characterKey === "student_kines") {
      hairColor = "#1e293b";
      outfitColor = "#991b1b";
      outfitAccent = "#f8fafc";
      wandTipColor = "#ef4444";
      wandShaftColor = "#94a3b8";
      headAccessory = `<rect x="34" y="22" width="28" height="4" fill="#dc2626" /><line x1="34" y1="24" x2="62" y2="24" stroke="#ffffff" stroke-width="1" />`;
      faceDetails += `<path d="M 44 34 Q 48 37 52 34" stroke="#0f172a" stroke-width="1.2" fill="none" />`;
    } else if (characterKey === "student_chef") {
      hairColor = "#334155";
      outfitColor = "#f8fafc";
      outfitAccent = "#0f172a";
      wandTipColor = "#f59e0b";
      wandShaftColor = "#1e293b";
      headAccessory = `<path d="M 36 24 C 34 12 42 10 48 10 C 54 10 62 12 60 24 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="1" /><rect x="36" y="22" width="24" height="4" fill="#e2e8f0" />`;
      faceDetails += `<path d="M 45 35 Q 48 37 51 35" stroke="#0f172a" stroke-width="1.2" fill="none" />`;
    } else if (characterKey === "student_archae") {
      hairColor = "#451a03";
      outfitColor = "#78350f";
      outfitAccent = "#d97706";
      wandTipColor = "#f59e0b";
      wandShaftColor = "#78350f";
      headAccessory = `<path d="M 28 24 Q 48 16 68 24 L 64 20 Q 48 12 32 20 Z" fill="#78350f" stroke="#451a03" stroke-width="1.2" /><rect x="36" y="16" width="24" height="6" fill="#92400e" /><line x1="36" y1="20" x2="60" y2="20" stroke="#451a03" stroke-width="1" />`;
      faceDetails += `<path d="M 44 35 Q 48 37 52 35" stroke="#451a03" stroke-width="1.2" fill="none" />`;
    } else if (characterKey === "student_finearts") {
      hairColor = "#475569";
      outfitColor = "#475569";
      outfitAccent = "#ea580c";
      wandTipColor = "#ea580c";
      wandShaftColor = "#64748b";
      headAccessory = `<path d="M 33 24 C 32 14 54 12 63 20 C 60 23 48 24 33 24 Z" fill="#b45309" stroke="#78350f" stroke-width="1" /><circle cx="48" cy="14" r="1.5" fill="#78350f" />`;
      faceDetails += `<path d="M 45 35 Q 48 37 51 35" stroke="#0f172a" stroke-width="1.2" fill="none" />`;
    } else if (characterKey === "student_dent") {
      hairColor = "#334155";
      outfitColor = "#f8fafc";
      outfitAccent = "#0d9488";
      wandTipColor = "#14b8a6";
      wandShaftColor = "#cbd5e1";
      headAccessory = `<rect x="40" y="31" width="16" height="7" rx="1.5" fill="#2dd4bf" opacity="0.9" /><line x1="40" y1="33" x2="36" y2="31" stroke="#0d9488" stroke-width="0.8" /><line x1="56" y1="33" x2="60" y2="31" stroke="#0d9488" stroke-width="0.8" />`;
      faceDetails += `<circle cx="43" cy="27" r="1.5" fill="#0f172a" /><circle cx="53" cy="27" r="1.5" fill="#0f172a" />`;
    } else if (characterKey === "student_agri") {
      hairColor = "#78350f";
      outfitColor = "#1e3a8a";
      outfitAccent = "#b91c1c";
      wandTipColor = "#16a34a";
      wandShaftColor = "#78350f";
      headAccessory = `<path d="M 26 24 Q 48 16 70 24 L 64 20 Q 48 14 32 20 Z" fill="#fde047" stroke="#ca8a04" stroke-width="1.2" /><rect x="36" y="16" width="24" height="6" fill="#facc15" />`;
      faceDetails += `<path d="M 45 35 Q 48 37 51 35" stroke="#0f172a" stroke-width="1.2" fill="none" />`;
    } else if (characterKey === "student_geo") {
      hairColor = "#78350f";
      outfitColor = "#451a03";
      outfitAccent = "#d97706";
    } else if (characterKey === "student_chem") {
      hairColor = "#065f46";
      outfitColor = "#064e3b";
      outfitAccent = "#34d399";
    } else if (characterKey === "student_biochem") {
      hairColor = "#064e3b";
      outfitColor = "#022c22";
      outfitAccent = "#10b981";
      wandTipColor = "#34d399";
      headAccessory = `<rect x="37" y="27" width="22" height="6" rx="2" fill="#047857" opacity="0.8" />`;
    } else if (characterKey === "student_datasci") {
      hairColor = "#0f172a";
      outfitColor = "#082f49";
      outfitAccent = "#06b6d4";
      wandTipColor = "#22d3ee";
      headAccessory = `<rect x="36" y="27" width="24" height="5" rx="1.5" fill="#06b6d4" opacity="0.9" />`;
    } else if (characterKey === "student_robotics") {
      hairColor = "#334155";
      outfitColor = "#1e293b";
      outfitAccent = "#f97316";
      wandTipColor = "#fb923c";
      headAccessory = `<line x1="48" y1="14" x2="48" y2="8" stroke="#f97316" stroke-width="2" /><circle cx="48" cy="7" r="2" fill="#fbbf24" />`;
    } else if (characterKey === "student_astro") {
      hairColor = "#1e1b4b";
      outfitColor = "#0f172a";
      outfitAccent = "#818cf8";
      wandTipColor = "#c084fc";
      headAccessory = `<ellipse cx="48" cy="18" rx="11" ry="3.5" fill="none" stroke="#818cf8" stroke-width="1.5" />`;
    } else if (characterKey === "student_neuro") {
      hairColor = "#3b0764";
      outfitColor = "#2e1065";
      outfitAccent = "#d946ef";
      wandTipColor = "#e879f9";
      headAccessory = `<path d="M 36 22 Q 48 14 60 22" stroke="#d946ef" stroke-width="1.8" fill="none" />`;
    } else if (characterKey === "student_materials") {
      hairColor = "#1c1917";
      outfitColor = "#292524";
      outfitAccent = "#f59e0b";
      wandTipColor = "#fbbf24";
      headAccessory = `<path d="M 30 24 Q 48 10 66 24 Z" fill="#d97706" />`;
    } else if (characterKey === "student_cyber") {
      hairColor = "#020617";
      outfitColor = "#0f172a";
      outfitAccent = "#22c55e";
      wandTipColor = "#4ade80";
      headAccessory = `<rect x="38" y="28" width="20" height="4.5" rx="1" fill="#22c55e" />`;
    } else if (characterKey === "student_forensics") {
      hairColor = "#334155";
      outfitColor = "#1e293b";
      outfitAccent = "#a855f7";
      wandTipColor = "#c084fc";
      headAccessory = `<circle cx="44" cy="30" r="4.5" fill="none" stroke="#a855f7" stroke-width="1.2" />`;
    } else if (characterKey === "student_quant") {
      hairColor = "#1e293b";
      outfitColor = "#0f172a";
      outfitAccent = "#eab308";
      wandTipColor = "#facc15";
      headAccessory = `<circle cx="43" cy="30" r="3" fill="none" stroke="#eab308" stroke-width="1" /><circle cx="53" cy="30" r="3" fill="none" stroke="#eab308" stroke-width="1" />`;
    } else if (characterKey.includes("jock") || characterKey.includes("gym")) {
      hairColor = "#1e293b";
      outfitColor = "#991b1b";
      outfitAccent = "#ffffff";
      wandTipColor = "#f43f5e";
      wandShaftColor = "#78350f";
      headAccessory = `<path d="M 33 22 Q 48 14 63 22 L 68 20 L 63 25 Z" fill="#b91c1c" /><rect x="34" y="24" width="28" height="4" fill="#ffffff" />`;
    } else if (
      characterKey.includes("freshman") ||
      characterKey.includes("procrastinating")
    ) {
      hairColor = "#78350f";
      outfitColor = "#1d4ed8";
      outfitAccent = "#38bdf8";
      wandTipColor = "#60a5fa";
      wandShaftColor = "#94a3b8";
      headAccessory = `<rect x="52" y="26" width="10" height="15" rx="1.5" fill="#38bdf8" opacity="0.85" />`;
      faceDetails += `<path d="M 45 35 Q 48 37 51 35" stroke="#0f172a" stroke-width="1.2" fill="none" />`;
    } else if (characterKey.includes("scalper")) {
      hairColor = "#09090b";
      outfitColor = "#18181b";
      outfitAccent = "#10b981";
      wandTipColor = "#facc15";
      wandShaftColor = "#27272a";
      headAccessory = `<rect x="36" y="27" width="24" height="6" rx="1.5" fill="#09090b" /><line x1="36" y1="30" x2="60" y2="30" stroke="#facc15" stroke-width="0.8" />`;
    } else if (characterKey.includes("pop_quiz")) {
      hairColor = "#1e293b";
      outfitColor = "#0f172a";
      outfitAccent = "#f43f5e";
      wandTipColor = "#fb7185";
      wandShaftColor = "#475569";
      headAccessory = `<circle cx="53" cy="29" r="4" stroke="#f43f5e" stroke-width="1.2" fill="none" /><line x1="53" y1="25" x2="53" y2="23" stroke="#f43f5e" stroke-width="1.2" />`;
    } else if (
      characterKey.includes("red_pen") ||
      characterKey.includes("perfectionist")
    ) {
      hairColor = "#450a0a";
      outfitColor = "#7f1d1d";
      outfitAccent = "#ef4444";
      wandTipColor = "#dc2626";
      wandShaftColor = "#991b1b";
      headAccessory = `<circle cx="43" cy="29" r="3" stroke="#ef4444" stroke-width="1.2" fill="none" /><circle cx="53" cy="29" r="3" stroke="#ef4444" stroke-width="1.2" fill="none" /><line x1="46" y1="29" x2="50" y2="29" stroke="#ef4444" stroke-width="1.2" />`;
    } else if (
      characterKey.includes("bell_curve") ||
      characterKey.includes("saboteur")
    ) {
      hairColor = "#312e81";
      outfitColor = "#1e1b4b";
      outfitAccent = "#c084fc";
      wandTipColor = "#a855f7";
      wandShaftColor = "#4338ca";
      headAccessory = `<path d="M 36 22 Q 48 10 60 22" stroke="#c084fc" stroke-width="1.8" fill="none" />`;
    } else if (
      characterKey.includes("lab_report") ||
      characterKey.includes("grader")
    ) {
      hairColor = "#0284c7";
      outfitColor = "#f8fafc";
      outfitAccent = "#0284c7";
      wandTipColor = "#38bdf8";
      wandShaftColor = "#0369a1";
      headAccessory = `<rect x="38" y="26" width="20" height="6" rx="2" fill="#0284c7" opacity="0.8" /><line x1="40" y1="29" x2="56" y2="29" stroke="#ffffff" stroke-width="1.2" />`;
    } else if (characterKey.includes("newton")) {
      hairColor = "#f1f5f9";
      outfitColor = "#1e3a8a";
      outfitAccent = "#facc15";
      wandTipColor = "#ef4444";
      wandShaftColor = "#b45309";
      headAccessory = `<path d="M 32 24 C 32 12 64 12 64 24 C 68 28 66 38 62 42 M 32 24 C 28 28 30 38 34 42" stroke="#f1f5f9" stroke-width="3" fill="none" /><circle cx="48" cy="14" r="3" fill="#ef4444" />`;
    } else if (
      characterKey.includes("tenured") ||
      characterKey.includes("lecturer")
    ) {
      hairColor = "#64748b";
      outfitColor = "#3f2c1d";
      outfitAccent = "#d97706";
      wandTipColor = "#f59e0b";
      wandShaftColor = "#78350f";
      headAccessory = `<circle cx="43" cy="29" r="3" stroke="#d97706" stroke-width="1" fill="none" /><circle cx="53" cy="29" r="3" stroke="#d97706" stroke-width="1" fill="none" /><rect x="36" y="58" width="8" height="6" rx="1" fill="#78350f" />`;
    } else if (
      characterKey.includes("euclidean") ||
      characterKey.includes("purist")
    ) {
      hairColor = "#d97706";
      outfitColor = "#f8fafc";
      outfitAccent = "#f59e0b";
      wandTipColor = "#f59e0b";
      wandShaftColor = "#b45309";
      headAccessory = `<polygon points="48,14 42,22 54,22" stroke="#f59e0b" stroke-width="1.5" fill="none" />`;
    } else if (
      characterKey.includes("probability") ||
      characterKey.includes("manipulator")
    ) {
      hairColor = "#047857";
      outfitColor = "#064e3b";
      outfitAccent = "#10b981";
      wandTipColor = "#34d399";
      wandShaftColor = "#065f46";
      headAccessory = `<rect x="43" y="14" width="10" height="10" rx="1.5" stroke="#34d399" stroke-width="1.2" fill="none" transform="rotate(45 48 19)" />`;
    } else if (
      characterKey.includes("deans_list") ||
      characterKey.includes("enforcer")
    ) {
      hairColor = "#1e293b";
      outfitColor = "#09090b";
      outfitAccent = "#fbbf24";
      wandTipColor = "#fbbf24";
      wandShaftColor = "#b45309";
      headAccessory = `<circle cx="48" cy="18" r="6" stroke="#fbbf24" stroke-width="1.5" fill="none" /><polygon points="48,15 50,19 46,19" fill="#fbbf24" />`;
    } else if (
      characterKey.includes("axiomatic") ||
      characterKey.includes("inquisitor")
    ) {
      hairColor = "#030712";
      outfitColor = "#0f172a";
      outfitAccent = "#6366f1";
      wandTipColor = "#818cf8";
      wandShaftColor = "#312e81";
      headAccessory = `<path d="M 34 22 L 48 10 L 62 22 Z" fill="#0f172a" /><circle cx="53" cy="29" r="3.5" stroke="#818cf8" stroke-width="1.2" fill="none" />`;
    } else if (
      characterKey.includes("topology") ||
      characterKey.includes("knot")
    ) {
      hairColor = "#581c87";
      outfitColor = "#3b0764";
      outfitAccent = "#c084fc";
      wandTipColor = "#e879f9";
      wandShaftColor = "#701a75";
      headAccessory = `<ellipse cx="48" cy="18" rx="12" ry="4" stroke="#c084fc" stroke-width="1.5" fill="none" transform="rotate(-15 48 18)" />`;
    } else if (
      characterKey.includes("prime") ||
      characterKey.includes("archon")
    ) {
      hairColor = "#713f12";
      outfitColor = "#0c0a09";
      outfitAccent = "#eab308";
      wandTipColor = "#facc15";
      wandShaftColor = "#854d0e";
      headAccessory = `<polygon points="38,20 43,14 48,19 53,14 58,20" stroke="#facc15" stroke-width="1.5" fill="#ca8a04" />`;
    } else if (
      characterKey.includes("provost") ||
      characterKey.includes("emeritus")
    ) {
      hairColor = "#e2e8f0";
      outfitColor = "#1e293b";
      outfitAccent = "#e2e8f0";
      wandTipColor = "#38bdf8";
      wandShaftColor = "#475569";
      headAccessory = `<path d="M 36 20 Q 48 14 60 20" stroke="#f8fafc" stroke-width="2" fill="none" /><circle cx="48" cy="14" r="3" fill="#38bdf8" />`;
    } else if (characterKey.includes("einstein")) {
      hairColor = "#f8fafc";
      outfitColor = "#451a03";
      outfitAccent = "#06b6d4";
      wandTipColor = "#22d3ee";
      wandShaftColor = "#78350f";
      headAccessory = `<path d="M 30 22 C 26 12 36 10 38 16 C 42 8 54 8 58 16 C 60 10 70 12 66 22" stroke="#f8fafc" stroke-width="2.5" fill="none" />`;
      faceDetails += `<path d="M 42 34 Q 48 37 54 34" stroke="#f8fafc" stroke-width="1.8" fill="none" />`;
    } else if (
      characterKey.includes("prof") ||
      characterKey.includes("chair") ||
      characterKey.includes("gatekeeper")
    ) {
      hairColor = "#94a3b8";
      outfitColor = "#450a0a";
      outfitAccent = "#fbbf24";
      wandTipColor = "#dc2626";
      headAccessory = `<rect x="34" y="18" width="28" height="4" fill="#0f172a" /><polygon points="48,12 66,16 48,20 30,16" fill="#0f172a" />`;
      faceDetails += `<line x1="39" y1="29" x2="57" y2="29" stroke="#94a3b8" stroke-width="1" />`;
    } else if (characterKey.includes("robot") || characterKey.includes("ta")) {
      skinTone = "#94a3b8";
      hairColor = "#475569";
      outfitColor = "#1e293b";
      outfitAccent = "#38bdf8";
      wandTipColor = "#38bdf8";
      wandShaftColor = "#64748b";
      headAccessory = `<line x1="48" y1="12" x2="48" y2="6" stroke="#38bdf8" stroke-width="2" /><circle cx="48" cy="5" r="2.5" fill="#38bdf8" />`;
      faceDetails = `<rect x="38" y="27" width="20" height="6" rx="2" fill="#0284c7" /><line x1="41" y1="30" x2="55" y2="30" stroke="#38bdf8" stroke-width="2" />`;
    } else if (characterKey.includes("gauss")) {
      hairColor = "#e2e8f0";
      outfitColor = "#1e1b4b";
      outfitAccent = "#facc15";
      wandTipColor = "#818cf8";
      wandShaftColor = "#4338ca";
      headAccessory = `<circle cx="48" cy="18" r="10" stroke="#facc15" stroke-width="1.5" fill="none" opacity="0.8" />`;
      faceDetails += `<line x1="41" y1="31" x2="55" y2="31" stroke="#312e81" stroke-width="1" />`;
    } else if (characterKey.includes("lovelace")) {
      skinTone = "#fce7f3";
      hairColor = "#581c87";
      outfitColor = "#3b0764";
      outfitAccent = "#34d399";
      wandTipColor = "#a855f7";
      wandShaftColor = "#701a75";
      headAccessory = `<path d="M 38 18 Q 48 10 58 18 Q 48 14 38 18 Z" fill="#c084fc" /><circle cx="48" cy="13" r="2.5" fill="#34d399" />`;
      faceDetails += `<circle cx="43" cy="30" r="2" stroke="#34d399" stroke-width="0.8" fill="none" /><circle cx="53" cy="30" r="2" stroke="#34d399" stroke-width="0.8" fill="none" />`;
    } else if (characterKey.includes("babbage")) {
      hairColor = "#cbd5e1";
      outfitColor = "#451a03";
      outfitAccent = "#f59e0b";
      wandTipColor = "#fbbf24";
      wandShaftColor = "#78350f";
      headAccessory = `<circle cx="48" cy="18" r="8" stroke="#f59e0b" stroke-width="2" fill="none" /><line x1="48" y1="10" x2="48" y2="26" stroke="#f59e0b" stroke-width="1.5" /><line x1="40" y1="18" x2="56" y2="18" stroke="#f59e0b" stroke-width="1.5" />`;
      faceDetails += `<line x1="42" y1="31" x2="54" y2="31" stroke="#78350f" stroke-width="1.2" />`;
    } else if (characterKey.includes("tesla")) {
      hairColor = "#0f172a";
      outfitColor = "#0f172a";
      outfitAccent = "#38bdf8";
      wandTipColor = "#a855f7";
      wandShaftColor = "#38bdf8";
      headAccessory = `<path d="M 42 16 L 46 22 L 44 24 L 50 18 L 47 24 L 54 18" stroke="#38bdf8" stroke-width="1.5" fill="none" />`;
      faceDetails += `<circle cx="43" cy="30" r="1.5" fill="#38bdf8" /><circle cx="53" cy="30" r="1.5" fill="#38bdf8" />`;
    } else if (characterKey.includes("turing")) {
      hairColor = "#1e293b";
      outfitColor = "#022c22";
      outfitAccent = "#34d399";
      wandTipColor = "#10b981";
      wandShaftColor = "#064e3b";
      headAccessory = `<rect x="36" y="16" width="24" height="6" rx="2" stroke="#34d399" stroke-width="1" fill="#064e3b" /><circle cx="42" cy="19" r="1.5" fill="#34d399" /><circle cx="48" cy="19" r="1.5" fill="#34d399" /><circle cx="54" cy="19" r="1.5" fill="#34d399" />`;
      faceDetails += `<line x1="42" y1="31" x2="54" y2="31" stroke="#34d399" stroke-width="1" />`;
    } else if (characterKey.includes("silicon")) {
      hairColor = "#0f172a";
      outfitColor = "#0369a1";
      outfitAccent = "#38bdf8";
      wandTipColor = "#38bdf8";
      headAccessory = `<rect x="37" y="27" width="22" height="5" rx="2" fill="#38bdf8" opacity="0.9" />`;
    } else if (characterKey.includes("overclocked")) {
      hairColor = "#b91c1c";
      outfitColor = "#7f1d1d";
      outfitAccent = "#f97316";
      wandTipColor = "#ef4444";
      headAccessory = `<path d="M 40 18 L 44 12 L 48 16 L 52 10 L 56 18 Z" fill="#f97316" />`;
    } else if (characterKey.includes("stack_overflow")) {
      hairColor = "#c2410c";
      outfitColor = "#431407";
      outfitAccent = "#fb923c";
      wandTipColor = "#f97316";
      headAccessory = `<rect x="39" y="18" width="18" height="3" rx="1" fill="#f97316" /><rect x="41" y="14" width="14" height="3" rx="1" fill="#fb923c" transform="rotate(-8 48 15)" />`;
    } else if (characterKey.includes("memory_leak")) {
      skinTone = "#e0e7ff";
      hairColor = "#4338ca";
      outfitColor = "#312e81";
      outfitAccent = "#c084fc";
      wandTipColor = "#a855f7";
      headAccessory = `<circle cx="48" cy="16" r="6" fill="#c084fc" opacity="0.6" /><circle cx="48" cy="24" r="2" fill="#a855f7" />`;
    } else if (characterKey.includes("bitwise")) {
      hairColor = "#047857";
      outfitColor = "#064e3b";
      outfitAccent = "#34d399";
      wandTipColor = "#10b981";
      headAccessory = `<text x="38" y="18" font-size="7" fill="#34d399" font-family="monospace">0101</text>`;
    } else if (characterKey.includes("algorithmic")) {
      hairColor = "#1d4ed8";
      outfitColor = "#1e3a8a";
      outfitAccent = "#60a5fa";
      wandTipColor = "#3b82f6";
      headAccessory = `<polygon points="48,13 54,18 48,23 42,18" stroke="#60a5fa" stroke-width="1.2" fill="none" />`;
    } else if (characterKey.includes("cybernetic")) {
      skinTone = "#94a3b8";
      hairColor = "#334155";
      outfitColor = "#1e293b";
      outfitAccent = "#ef4444";
      wandTipColor = "#dc2626";
      headAccessory = `<circle cx="48" cy="28" r="3" fill="#ef4444" /><line x1="38" y1="28" x2="58" y2="28" stroke="#ef4444" stroke-width="1" />`;
    } else if (characterKey.includes("recursive")) {
      hairColor = "#6d28d9";
      outfitColor = "#4c1d95";
      outfitAccent = "#a78bfa";
      wandTipColor = "#8b5cf6";
      headAccessory = `<circle cx="48" cy="18" r="7" stroke="#a78bfa" stroke-width="1" fill="none" /><circle cx="48" cy="18" r="4" stroke="#c4b5fd" stroke-width="0.8" fill="none" />`;
    } else if (characterKey.includes("quantum")) {
      hairColor = "#0284c7";
      outfitColor = "#0c4a6e";
      outfitAccent = "#38bdf8";
      wandTipColor = "#06b6d4";
      headAccessory = `<ellipse cx="48" cy="18" rx="9" ry="3" stroke="#38bdf8" stroke-width="1" fill="none" transform="rotate(30 48 18)" /><ellipse cx="48" cy="18" rx="9" ry="3" stroke="#38bdf8" stroke-width="1" fill="none" transform="rotate(-30 48 18)" />`;
    } else if (characterKey.includes("heuristic")) {
      hairColor = "#d97706";
      outfitColor = "#78350f";
      outfitAccent = "#fbbf24";
      wandTipColor = "#f59e0b";
      headAccessory = `<circle cx="48" cy="18" r="6" stroke="#fbbf24" stroke-width="1.2" fill="none" /><line x1="48" y1="10" x2="48" y2="26" stroke="#fbbf24" stroke-width="1" /><line x1="40" y1="18" x2="56" y2="18" stroke="#fbbf24" stroke-width="1" />`;
    } else if (characterKey.includes("cipherkeeper")) {
      hairColor = "#374151";
      outfitColor = "#111827";
      outfitAccent = "#10b981";
      wandTipColor = "#059669";
      headAccessory = `<rect x="43" y="16" width="10" height="8" rx="1.5" stroke="#10b981" stroke-width="1.2" fill="#064e3b" /><path d="M 45 16 V 13 A 3 3 0 0 1 51 13 V 16" stroke="#10b981" stroke-width="1.2" fill="none" />`;
    } else if (characterKey.includes("neural")) {
      hairColor = "#831843";
      outfitColor = "#500724";
      outfitAccent = "#f472b6";
      wandTipColor = "#ec4899";
      headAccessory = `<circle cx="44" cy="16" r="2" fill="#f472b6" /><circle cx="52" cy="16" r="2" fill="#f472b6" /><circle cx="48" cy="22" r="2" fill="#f472b6" /><line x1="44" y1="16" x2="52" y2="16" stroke="#f472b6" stroke-width="0.8" /><line x1="44" y1="16" x2="48" y2="22" stroke="#f472b6" stroke-width="0.8" /><line x1="52" y1="16" x2="48" y2="22" stroke="#f472b6" stroke-width="0.8" />`;
    } else if (characterKey.includes("asymptotic")) {
      hairColor = "#4b5563";
      outfitColor = "#1f2937";
      outfitAccent = "#e11d48";
      wandTipColor = "#f43f5e";
      headAccessory = `<path d="M 40 24 Q 46 20 48 14 Q 50 18 56 12" stroke="#f43f5e" stroke-width="1.5" fill="none" />`;
    } else if (characterKey.includes("infinite_loop")) {
      hairColor = "#0e7490";
      outfitColor = "#155e75";
      outfitAccent = "#22d3ee";
      wandTipColor = "#06b6d4";
      headAccessory = `<path d="M 43 18 C 40 14 38 22 43 22 C 48 22 48 14 53 14 C 58 14 56 22 53 22 Z" stroke="#22d3ee" stroke-width="1.5" fill="none" />`;
    } else if (characterKey.includes("entropy")) {
      skinTone = "#334155";
      hairColor = "#020617";
      outfitColor = "#0f172a";
      outfitAccent = "#9333ea";
      wandTipColor = "#a855f7";
      headAccessory = `<circle cx="48" cy="18" r="8" stroke="#9333ea" stroke-width="1.5" stroke-dasharray="3 2" fill="none" />`;
    } else if (characterKey.includes("compiler")) {
      hairColor = "#d97706";
      outfitColor = "#451a03";
      outfitAccent = "#fbbf24";
      wandTipColor = "#f59e0b";
      headAccessory = `<polygon points="48,11 56,15 56,23 48,27 40,23 40,15" stroke="#fbbf24" stroke-width="1.2" fill="rgba(251, 191, 36, 0.2)" />`;
    } else {
      hairColor = "#334155";
      outfitColor = "#1e1b4b";
      outfitAccent = "#a855f7";
      wandTipColor = "#c084fc";
    }

    const weaponSvg = GeometryFactory.getWeaponSvg(characterKey, {
      wandShaftColor,
      wandGlowId,
      wandTipColor,
    });

    const flipGroup = isPlayer
      ? ""
      : `<g transform="translate(100, 0) scale(-1, 1)">`;
    const flipClose = isPlayer ? "" : `</g>`;

    return `
      <svg width="${width}" height="${height}" viewBox="-16 0 132 142" style="overflow: visible;" class="humanoid-fighter-svg">
        <defs>
          <radialGradient id="${wandGlowId}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${wandTipColor}" stop-opacity="1" />
            <stop offset="50%" stop-color="${wandTipColor}" stop-opacity="0.5" />
            <stop offset="100%" stop-color="${wandTipColor}" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="${bodyGradId}" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stop-color="${outfitColor}" stop-opacity="1" />
            <stop offset="55%" stop-color="${outfitColor}" stop-opacity="0.95" />
            <stop offset="100%" stop-color="#050914" stop-opacity="1" />
          </linearGradient>
          <radialGradient id="${skinGradId}" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.32" />
            <stop offset="45%" stop-color="${skinTone}" stop-opacity="1" />
            <stop offset="100%" stop-color="${skinTone}" stop-opacity="0.78" />
          </radialGradient>
          <linearGradient id="${hairGradId}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${hairColor}" />
            <stop offset="100%" stop-color="#060913" />
          </linearGradient>
          <linearGradient id="${trimGradId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.8" />
            <stop offset="28%" stop-color="${outfitAccent}" />
            <stop offset="100%" stop-color="${outfitAccent}" stop-opacity="0.85" />
          </linearGradient>
        </defs>
        ${flipGroup}
          <g class="char-limb char-shadow">
            <ellipse cx="48" cy="130" rx="24" ry="4" fill="rgba(0,0,0,0.3)" />
          </g>

          <g class="char-limb char-leg char-leg-left">
            <rect x="39" y="85" width="8" height="38" rx="3" fill="url(#${bodyGradId})" />
            <rect x="36" y="120" width="13" height="7" rx="3" fill="#0b101d" />
          </g>
          <g class="char-limb char-leg char-leg-right">
            <rect x="49" y="85" width="8" height="38" rx="3" fill="url(#${bodyGradId})" />
            <rect x="47" y="120" width="13" height="7" rx="3" fill="#0b101d" />
          </g>

          <g class="char-limb char-torso">
            <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${bodyGradId})" />
            <path d="M 45 48 L 51 48 L 49 68 L 47 68 Z" fill="url(#${trimGradId})" />
          </g>

          <g class="char-limb char-left-arm">
            <path d="M 34 52 Q 26 64 29 74" stroke="${outfitColor}" stroke-width="7" stroke-linecap="round" fill="none" />
            <circle cx="29" cy="75" r="3.5" fill="url(#${skinGradId})" />
          </g>

          <g class="char-limb char-head">
            <circle cx="48" cy="30" r="14" fill="url(#${skinGradId})" />
            <g class="char-eyes">
              <g class="char-eyes-normal">
                <circle cx="43" cy="30" r="1.5" fill="${eyeColor}" />
                <circle cx="53" cy="30" r="1.5" fill="${eyeColor}" />
              </g>
              <g class="char-eyes-sleep" style="display:none">
                <path d="M 41 30 Q 43 32.5 45 30" stroke="${eyeColor}" stroke-width="1.6" fill="none" stroke-linecap="round" />
                <path d="M 51 30 Q 53 32.5 55 30" stroke="${eyeColor}" stroke-width="1.6" fill="none" stroke-linecap="round" />
              </g>
              <g class="char-eyes-stun" style="display:none">
                <line x1="41.5" y1="28.5" x2="44.5" y2="31.5" stroke="${eyeColor}" stroke-width="1.5" stroke-linecap="round" />
                <line x1="44.5" y1="28.5" x2="41.5" y2="31.5" stroke="${eyeColor}" stroke-width="1.5" stroke-linecap="round" />
                <line x1="51.5" y1="28.5" x2="54.5" y2="31.5" stroke="${eyeColor}" stroke-width="1.5" stroke-linecap="round" />
                <line x1="54.5" y1="28.5" x2="51.5" y2="31.5" stroke="${eyeColor}" stroke-width="1.5" stroke-linecap="round" />
              </g>
            </g>
            ${faceDetails}
            <path d="M 33 26 Q 48 14 63 26 C 60 18 55 16 48 16 C 41 16 36 18 33 26 Z" fill="url(#${hairGradId})" />
            ${headAccessory}
          </g>

          <g class="char-limb char-right-arm character-right-arm">
            <path d="M 60 52 Q 72 58 78 64" stroke="${outfitColor}" stroke-width="7" stroke-linecap="round" fill="none" />
            <circle cx="79" cy="65" r="4" fill="url(#${skinGradId})" />
            <g class="weapon-container char-weapon-visual" style="transform-box: fill-box; transform-origin: center;">
              ${weaponSvg}
            </g>
          </g>
        ${flipClose}
      </svg>
    `.trim();
  }

  static getWeaponSvg(weaponKey = "default", options = {}) {
    const wandShaftColor = options.wandShaftColor || "#92400e";
    const wandGlowId = options.wandGlowId || "wand_glow_default";
    const wandTipColor = options.wandTipColor || "#38bdf8";

    if (!weaponKey) {
      weaponKey = "default";
    }

    if (weaponKey === "biochem_titration_wand" || weaponKey === "student_biochem") {
      return `
        <line x1="72" y1="74" x2="94" y2="48" stroke="#047857" stroke-width="3" stroke-linecap="round" />
        <rect x="88" y="40" width="8" height="18" rx="2" fill="rgba(16, 185, 129, 0.4)" stroke="#10b981" stroke-width="1.2" transform="rotate(-30 92 49)" />
        <circle cx="98" cy="42" r="3" fill="#34d399" />
        <circle cx="102" cy="38" r="1.5" fill="#a7f3d0" />
      `;
    }
    if (weaponKey === "biochem_scalpel") {
      return `
        <line x1="70" y1="75" x2="88" y2="56" stroke="#475569" stroke-width="3.5" stroke-linecap="round" />
        <path d="M 88 56 L 102 42 Q 106 46 98 58 Z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.2" />
        <line x1="90" y1="54" x2="96" y2="48" stroke="#10b981" stroke-width="1.5" />
      `;
    }
    if (weaponKey === "datasci_terminal_deck" || weaponKey === "student_datasci") {
      return `
        <rect x="76" y="44" width="22" height="16" rx="2" fill="#0f172a" stroke="#06b6d4" stroke-width="1.5" transform="rotate(-15 87 52)" />
        <line x1="80" y1="49" x2="94" y2="49" stroke="#22d3ee" stroke-width="1" stroke-dasharray="2 1" transform="rotate(-15 87 52)" />
        <line x1="80" y1="53" x2="92" y2="53" stroke="#67e8f9" stroke-width="1" stroke-dasharray="1.5 1.5" transform="rotate(-15 87 52)" />
        <circle cx="94" cy="56" r="1.5" fill="#a5f3fc" transform="rotate(-15 87 52)" />
      `;
    }
    if (weaponKey === "datasci_tensor_fist") {
      return `
        <circle cx="86" cy="60" r="7" fill="#0e7490" stroke="#06b6d4" stroke-width="1.5" />
        <line x1="80" y1="60" x2="92" y2="60" stroke="#a5f3fc" stroke-width="1.5" />
        <line x1="86" y1="54" x2="86" y2="66" stroke="#a5f3fc" stroke-width="1.5" />
        <circle cx="86" cy="60" r="3" fill="#ffffff" />
      `;
    }
    if (weaponKey === "robotics_emp_projector" || weaponKey === "student_robotics") {
      return `
        <line x1="72" y1="74" x2="94" y2="50" stroke="#334155" stroke-width="4.5" stroke-linecap="round" />
        <circle cx="96" cy="46" r="6" fill="none" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3 2" />
        <circle cx="96" cy="46" r="3" fill="#fbbf24" />
        <line x1="91" y1="41" x2="101" y2="51" stroke="#f59e0b" stroke-width="1.2" />
      `;
    }
    if (weaponKey === "robotics_hydraulic_claw") {
      return `
        <line x1="72" y1="74" x2="88" y2="58" stroke="#475569" stroke-width="5" stroke-linecap="round" />
        <path d="M 88 58 Q 96 46 102 46" stroke="#94a3b8" stroke-width="3" fill="none" stroke-linecap="round" />
        <path d="M 88 58 Q 96 66 104 60" stroke="#94a3b8" stroke-width="3" fill="none" stroke-linecap="round" />
        <circle cx="88" cy="58" r="3.5" fill="#f97316" />
      `;
    }
    if (weaponKey === "astro_interferometer_lens" || weaponKey === "student_astro") {
      return `
        <line x1="72" y1="74" x2="90" y2="52" stroke="#4338ca" stroke-width="3" stroke-linecap="round" />
        <circle cx="96" cy="46" r="9" fill="rgba(129, 140, 248, 0.2)" stroke="#818cf8" stroke-width="1.8" />
        <circle cx="96" cy="46" r="5" fill="none" stroke="#c084fc" stroke-width="1.2" stroke-dasharray="2 1" />
        <circle cx="96" cy="46" r="2" fill="#ffffff" />
      `;
    }
    if (weaponKey === "astro_cosmic_sextant") {
      return `
        <line x1="70" y1="75" x2="88" y2="55" stroke="#b45309" stroke-width="3" stroke-linecap="round" />
        <path d="M 88 55 L 102 42 A 16 16 0 0 1 106 60 Z" fill="rgba(245, 158, 11, 0.25)" stroke="#f59e0b" stroke-width="1.5" />
        <circle cx="88" cy="55" r="2.5" fill="#facc15" />
      `;
    }
    if (weaponKey === "neuro_eeg_transmitter" || weaponKey === "student_neuro") {
      return `
        <line x1="72" y1="74" x2="90" y2="52" stroke="#581c87" stroke-width="3" stroke-linecap="round" />
        <path d="M 88 48 Q 94 40 100 48 T 108 44" stroke="#c084fc" stroke-width="2" fill="none" stroke-linecap="round" />
        <circle cx="90" cy="52" r="3" fill="#a855f7" />
        <circle cx="108" cy="44" r="2" fill="#e879f9" />
      `;
    }
    if (weaponKey === "neuro_synapse_probe") {
      return `
        <line x1="72" y1="74" x2="96" y2="48" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" />
        <line x1="96" y1="48" x2="104" y2="40" stroke="#e879f9" stroke-width="1.8" stroke-linecap="round" />
        <circle cx="96" cy="48" r="2" fill="#c084fc" />
        <circle cx="104" cy="40" r="1.5" fill="#ffffff" />
      `;
    }
    if (weaponKey === "materials_ballistic_accelerator" || weaponKey === "student_materials") {
      return `
        <line x1="70" y1="75" x2="100" y2="45" stroke="#334155" stroke-width="5" stroke-linecap="round" />
        <line x1="78" y1="67" x2="94" y2="51" stroke="#f97316" stroke-width="6" stroke-linecap="round" />
        <circle cx="100" cy="45" r="2.5" fill="#fb923c" />
      `;
    }
    if (weaponKey === "materials_forge_maul") {
      return `
        <line x1="68" y1="76" x2="94" y2="48" stroke="#78350f" stroke-width="4.5" stroke-linecap="round" />
        <rect x="88" y="38" width="16" height="14" rx="2" fill="#475569" stroke="#94a3b8" stroke-width="1.5" transform="rotate(-30 96 45)" />
        <line x1="91" y1="42" x2="101" y2="48" stroke="#f97316" stroke-width="1.5" />
      `;
    }
    if (weaponKey === "cyber_payload_injector" || weaponKey === "student_cyber") {
      return `
        <line x1="72" y1="74" x2="92" y2="52" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round" />
        <rect x="88" y="44" width="10" height="14" rx="1.5" fill="#0284c7" stroke="#38bdf8" stroke-width="1" transform="rotate(-25 93 51)" />
        <line x1="94" y1="46" x2="104" y2="36" stroke="#22d3ee" stroke-width="2" stroke-linecap="round" />
        <circle cx="104" cy="36" r="1.8" fill="#a5f3fc" />
      `;
    }
    if (weaponKey === "cyber_zero_day_shank") {
      return `
        <line x1="72" y1="74" x2="88" y2="58" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
        <polygon points="88,58 104,42 98,62" fill="#10b981" stroke="#34d399" stroke-width="1" />
        <line x1="92" y1="56" x2="100" y2="48" stroke="#a7f3d0" stroke-width="1.2" />
      `;
    }
    if (weaponKey === "forensics_spectroscopy_lamp" || weaponKey === "student_forensics") {
      return `
        <line x1="72" y1="74" x2="90" y2="54" stroke="#334155" stroke-width="3.5" stroke-linecap="round" />
        <polygon points="90,54 104,44 104,64" fill="rgba(168, 85, 247, 0.3)" stroke="#a855f7" stroke-width="1.2" />
        <circle cx="90" cy="54" r="3" fill="#c084fc" />
      `;
    }
    if (weaponKey === "forensics_autopsy_blade") {
      return `
        <line x1="70" y1="75" x2="86" y2="57" stroke="#1e293b" stroke-width="4" stroke-linecap="round" />
        <path d="M 86 57 L 102 45 Q 98 56 90 61 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1" />
        <line x1="90" y1="55" x2="96" y2="50" stroke="#64748b" stroke-width="1" stroke-dasharray="1 1" />
      `;
    }
    if (weaponKey === "quant_algorithmic_ticker" || weaponKey === "student_quant") {
      return `
        <line x1="72" y1="74" x2="94" y2="50" stroke="#854d0e" stroke-width="3" stroke-linecap="round" />
        <circle cx="94" cy="50" r="6" fill="#fef08a" stroke="#eab308" stroke-width="1.5" />
        <text x="91" y="53" font-size="7" font-weight="900" fill="#a16207" font-family="monospace">$</text>
      `;
    }
    if (weaponKey === "quant_bullion_cestus") {
      return `
        <circle cx="86" cy="60" r="7.5" fill="#ca8a04" stroke="#facc15" stroke-width="2" />
        <rect x="80" y="56" width="12" height="7" rx="1.5" fill="#eab308" stroke="#a16207" stroke-width="0.8" />
      `;
    }

    if (
      weaponKey === "student_cs" ||
      weaponKey.includes("silicon") ||
      weaponKey.includes("overclocked") ||
      weaponKey.includes("stack_overflow") ||
      weaponKey.includes("bitwise")
    ) {
      return `
        <line x1="72" y1="73" x2="86" y2="58" stroke="#06b6d4" stroke-width="2.5" stroke-linecap="round" />
        <rect x="82" y="38" width="18" height="24" rx="2" fill="rgba(6, 182, 212, 0.22)" stroke="#22d3ee" stroke-width="1.2" transform="rotate(-15 91 50)" />
        <line x1="86" y1="44" x2="96" y2="44" stroke="#67e8f9" stroke-width="1" stroke-linecap="round" transform="rotate(-15 91 50)" />
        <line x1="86" y1="48" x2="94" y2="48" stroke="#38bdf8" stroke-width="1" stroke-linecap="round" transform="rotate(-15 91 50)" />
        <line x1="86" y1="52" x2="98" y2="52" stroke="#a5f3fc" stroke-width="1" stroke-linecap="round" transform="rotate(-15 91 50)" />
        <circle cx="86" cy="58" r="2" fill="#22d3ee" />
      `;
    }
    if (weaponKey === "student_eng") {
      return `
        <line x1="72" y1="74" x2="90" y2="44" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" />
        <line x1="90" y1="44" x2="102" y2="58" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" />
        <circle cx="90" cy="44" r="3.5" fill="#facc15" stroke="#78350f" stroke-width="1" />
        <path d="M 82 52 A 12 12 0 0 1 96 58" stroke="#d97706" stroke-width="1.2" fill="none" />
        <circle cx="102" cy="58" r="1.5" fill="#ffffff" />
      `;
    }
    if (weaponKey === "student_acct") {
      return `
        <line x1="72" y1="74" x2="88" y2="54" stroke="#78350f" stroke-width="3.5" stroke-linecap="round" />
        <rect x="85" y="38" width="16" height="20" rx="2" fill="#1e293b" stroke="#facc15" stroke-width="1.5" />
        <circle cx="93" cy="48" r="4.5" fill="#eab308" stroke="#ca8a04" stroke-width="1" />
        <line x1="93" y1="38" x2="93" y2="58" stroke="#dc2626" stroke-width="1" />
      `;
    }
    if (weaponKey === "student_med") {
      return `
        <line x1="72" y1="74" x2="86" y2="56" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round" />
        <rect x="82" y="44" width="16" height="8" rx="2" fill="rgba(244, 63, 94, 0.35)" stroke="#f43f5e" stroke-width="1.2" transform="rotate(-40 90 48)" />
        <line x1="88" y1="42" x2="102" y2="30" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" />
        <circle cx="102" cy="30" r="2" fill="#fb7185" />
      `;
    }
    if (weaponKey === "student_phys") {
      return `
        <line x1="72" y1="74" x2="92" y2="50" stroke="#6366f1" stroke-width="2.5" stroke-linecap="round" />
        <ellipse cx="96" cy="46" rx="9" ry="4.5" fill="none" stroke="#818cf8" stroke-width="1.2" transform="rotate(-25 96 46)" />
        <ellipse cx="96" cy="46" rx="4.5" ry="9" fill="none" stroke="#c084fc" stroke-width="1.2" transform="rotate(-25 96 46)" />
        <circle cx="96" cy="46" r="3.5" fill="#ffffff" stroke="#a855f7" stroke-width="1" />
      `;
    }
    if (weaponKey.includes("einstein")) {
      return `
        <line x1="70" y1="75" x2="92" y2="48" stroke="#ca8a04" stroke-width="3" stroke-linecap="round" />
        <circle cx="96" cy="44" r="9" fill="none" stroke="#facc15" stroke-width="1.8" stroke-dasharray="3 1" />
        <circle cx="96" cy="44" r="5" fill="#ffffff" stroke="#eab308" stroke-width="1.5" />
        <line x1="84" y1="44" x2="108" y2="44" stroke="#fef08a" stroke-width="1" />
      `;
    }
    if (weaponKey.includes("turing")) {
      return `
        <rect x="74" y="60" width="22" height="14" rx="2" fill="#0f172a" stroke="#10b981" stroke-width="1.5" />
        <line x1="76" y1="67" x2="94" y2="67" stroke="#34d399" stroke-width="1.5" stroke-dasharray="2 2" />
        <path d="M 88 60 Q 98 48 104 38" stroke="#059669" stroke-width="2" fill="none" stroke-linecap="round" />
        <circle cx="104" cy="38" r="2.5" fill="#6ee7b7" />
      `;
    }
    if (weaponKey === "student_civil") {
      return `
        <line x1="70" y1="75" x2="98" y2="48" stroke="#475569" stroke-width="4.5" stroke-linecap="round" />
        <rect x="91" y="38" width="16" height="14" rx="2" fill="#64748b" stroke="#334155" stroke-width="1.2" />
        <rect x="96" y="38" width="6" height="14" fill="#f97316" />
      `;
    }
    if (weaponKey === "student_arch") {
      return `
        <line x1="70" y1="74" x2="98" y2="48" stroke="#d97706" stroke-width="3" stroke-linecap="round" />
        <line x1="91" y1="40" x2="105" y2="56" stroke="#f59e0b" stroke-width="4" stroke-linecap="round" />
        <circle cx="98" cy="48" r="2.5" fill="#ffffff" />
      `;
    }
    if (weaponKey === "student_phil") {
      return `
        <rect x="88" y="44" width="16" height="20" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.2" />
        <line x1="91" y1="50" x2="101" y2="50" stroke="#b45309" stroke-width="1" />
        <line x1="91" y1="55" x2="101" y2="55" stroke="#b45309" stroke-width="1" />
        <line x1="74" y1="70" x2="88" y2="48" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
      `;
    }
    if (weaponKey === "student_crim") {
      return `
        <line x1="70" y1="74" x2="98" y2="46" stroke="#0f172a" stroke-width="5" stroke-linecap="round" />
        <line x1="72" y1="72" x2="78" y2="66" stroke="#334155" stroke-width="6" stroke-linecap="round" />
        <circle cx="88" cy="62" r="3.5" stroke="#cbd5e1" stroke-width="1.5" fill="none" />
        <circle cx="94" cy="66" r="3.5" stroke="#cbd5e1" stroke-width="1.5" fill="none" />
      `;
    }
    if (weaponKey === "student_kines") {
      return `
        <line x1="70" y1="75" x2="102" y2="43" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round" />
        <line x1="70" y1="75" x2="78" y2="67" stroke="#dc2626" stroke-width="5.5" stroke-linecap="round" />
        <circle cx="102" cy="43" r="3" fill="#94a3b8" />
      `;
    }
    if (weaponKey === "student_chef") {
      return `
        <line x1="70" y1="74" x2="88" y2="56" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round" />
        <ellipse cx="96" cy="48" rx="10" ry="10" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
        <rect x="74" y="60" width="10" height="7" rx="1" fill="#cbd5e1" stroke="#475569" stroke-width="0.8" />
      `;
    }
    if (weaponKey === "student_archae") {
      return `
        <line x1="70" y1="75" x2="96" y2="49" stroke="#78350f" stroke-width="4" stroke-linecap="round" />
        <path d="M 88 41 Q 96 49 104 57" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round" fill="none" />
        <path d="M 96 49 L 98 47" stroke="#94a3b8" stroke-width="4" />
      `;
    }
    if (weaponKey === "student_finearts") {
      return `
        <line x1="70" y1="74" x2="98" y2="46" stroke="#64748b" stroke-width="3.5" stroke-linecap="round" />
        <rect x="94" y="39" width="12" height="9" rx="1.5" fill="#334155" stroke="#0f172a" stroke-width="1.2" />
        <line x1="74" y1="68" x2="84" y2="58" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" />
      `;
    }
    if (weaponKey === "student_dent") {
      return `
        <line x1="70" y1="74" x2="94" y2="50" stroke="#cbd5e1" stroke-width="3.5" stroke-linecap="round" />
        <path d="M 93 48 Q 97 42 101 46 M 93 52 Q 97 58 101 54" stroke="#e2e8f0" stroke-width="2" fill="none" stroke-linecap="round" />
        <circle cx="94" cy="50" r="1.5" fill="#0d9488" />
      `;
    }
    if (weaponKey === "student_agri") {
      return `
        <line x1="68" y1="76" x2="98" y2="46" stroke="#78350f" stroke-width="4.5" stroke-linecap="round" />
        <path d="M 94 38 Q 106 46 94 54 L 98 46 Z" fill="#94a3b8" stroke="#475569" stroke-width="1.2" />
      `;
    }
    if (weaponKey === "student_geo") {
      return `<line x1="80" y1="62" x2="96" y2="40" stroke="#78350f" stroke-width="3" stroke-linecap="round" /><rect x="90" y="34" width="12" height="8" rx="2" fill="#9ca3af" transform="rotate(-35 96 38)" />`;
    }
    if (weaponKey === "student_chem") {
      return `
        <line x1="74" y1="72" x2="88" y2="54" stroke="#475569" stroke-width="3" stroke-linecap="round" />
        <path d="M 86 52 L 94 40 L 98 40 L 98 46 L 104 54 A 7 7 0 1 1 86 52 Z" fill="rgba(16, 185, 129, 0.3)" stroke="#10b981" stroke-width="1.2" />
        <circle cx="94" cy="52" r="3.5" fill="#34d399" opacity="0.8" />
        <circle cx="96" cy="48" r="1.5" fill="#a7f3d0" />
      `;
    }

    return `
      <line x1="72" y1="73" x2="96" y2="54" stroke="${wandShaftColor}" stroke-width="3" stroke-linecap="round" />
      <line x1="74" y1="71" x2="77" y2="69" stroke="#facc15" stroke-width="3.5" />
      <circle class="char-wand-crystal" cx="96" cy="54" r="8" fill="url(#${wandGlowId})" opacity="0.8" />
      <polygon points="96,48 100,54 96,60 92,54" fill="${wandTipColor}" />
      <circle cx="96" cy="54" r="2.5" fill="#ffffff" />
    `;
  }

  static updateCharacterWeapon(containerEl, weaponKey, options = {}) {
    if (!containerEl) return;
    const weaponGroup = containerEl.querySelector(".char-weapon-visual");
    if (!weaponGroup) return;
    const svg = GeometryFactory.getWeaponSvg(weaponKey, options);
    weaponGroup.innerHTML = svg;
  }

  static renderStatusSvg(type, size = 24) {
    const s = size;
    const h = s / 2;
    const statusSvgs = {
      BURN: `<svg width="${s}" height="${s}" viewBox="0 0 24 24">
        <g>
          <path d="M 12 2 Q 14 7 10 10 Q 8 12 10 15 Q 11 18 12 20 Q 13 18 14 15 Q 16 12 14 10 Q 10 7 12 2 Z" fill="#fb923c" opacity="0.9" />
          <path d="M 12 6 Q 13.5 9 11.5 11 Q 10.5 12.5 11.5 14 Q 12 16 12 17 Q 12.5 15 13 14 Q 14 12.5 13 11 Q 11 9 12 6 Z" fill="#fde68a" opacity="0.85" />
          <circle cx="9" cy="6" r="1" fill="#fb923c" opacity="0.7" />
          <circle cx="15" cy="5" r="0.8" fill="#fbbf24" opacity="0.6" />
        </g>
      </svg>`,
      BLEED: `<svg width="${s}" height="${s}" viewBox="0 0 24 24">
        <g>
          <path d="M 5 8 L 14 3 L 15 5 L 7 14 Z" fill="#94a3b8" />
          <path d="M 14 3 L 19 5 L 15 5 Z" fill="#cbd5e1" />
          <path d="M 7 14 L 9 16 L 5 20 L 3 18 Z" fill="#78350f" />
          <path d="M 12 14 Q 12.5 17 12 20" stroke="#f43f5e" stroke-width="1.5" fill="none" stroke-linecap="round" />
          <circle cx="12" cy="21" r="1.2" fill="#f43f5e" opacity="0.8" />
          <circle cx="15" cy="10" r="1" fill="#ef4444" opacity="0.6" />
        </g>
      </svg>`,
      POISON: `<svg width="${s}" height="${s}" viewBox="0 0 24 24">
        <g>
          <path d="M 10 10 L 10 6 L 14 6 L 14 10 L 17 16 Q 17 21 12 21 Q 7 21 7 16 Z" fill="rgba(74, 222, 128, 0.35)" stroke="#4ade80" stroke-width="1" />
          <rect x="9" y="4" width="6" height="3" rx="1" fill="#6b7280" />
          <ellipse cx="12" cy="16" rx="4" ry="3" fill="rgba(163, 230, 53, 0.4)" />
          <circle cx="10" cy="14" r="1" fill="#a3e635" opacity="0.7" />
          <circle cx="14" cy="13" r="0.8" fill="#86efac" opacity="0.6" />
        </g>
      </svg>`,
      SLOW: `<svg width="${s}" height="${s}" viewBox="0 0 24 24">
        <g>
          <circle cx="12" cy="12" r="9.5" fill="none" stroke="#93c5fd" stroke-width="1.5" />
          <circle cx="12" cy="12" r="7.5" fill="rgba(147, 197, 253, 0.15)" stroke="#bfdbfe" stroke-width="0.5" />
          <line x1="12" y1="12" x2="12" y2="6" stroke="#60a5fa" stroke-width="1.5" stroke-linecap="round" />
          <line x1="12" y1="12" x2="16" y2="12" stroke="#93c5fd" stroke-width="1.2" stroke-linecap="round" />
          <circle cx="12" cy="12" r="1.5" fill="#bfdbfe" />
          <circle cx="12" cy="3" r="1" fill="#dbeafe" opacity="0.5" />
          <circle cx="12" cy="21" r="1" fill="#dbeafe" opacity="0.5" />
          <circle cx="3" cy="12" r="1" fill="#dbeafe" opacity="0.5" />
          <circle cx="21" cy="12" r="1" fill="#dbeafe" opacity="0.5" />
        </g>
      </svg>`,
      WEAK: `<svg width="${s}" height="${s}" viewBox="0 0 24 24">
        <g>
          <path d="M 11 22 L 11 12 L 7 12 L 7 10 L 13 10 L 13 12" fill="#94a3b8" />
          <path d="M 13 10 L 13 4 L 8 2 L 11 4 L 11 10" fill="#94a3b8" />
          <path d="M 13 4 L 18 2 L 15 4 L 15 8" fill="#cbd5e1" />
          <line x1="13" y1="8" x2="18" y2="5" stroke="#ef4444" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2 1.5" />
          <line x1="11.5" y1="7" x2="14.5" y2="10" stroke="#ef4444" stroke-width="1.2" stroke-linecap="round" />
        </g>
      </svg>`,
      VULNERABLE: `<svg width="${s}" height="${s}" viewBox="0 0 24 24">
        <g>
          <circle cx="12" cy="12" r="9" fill="none" stroke="#f43f5e" stroke-width="1.5" stroke-dasharray="4 2" />
          <circle cx="12" cy="12" r="5" fill="none" stroke="#fb7185" stroke-width="1" />
          <circle cx="12" cy="12" r="1.5" fill="#f43f5e" />
          <line x1="12" y1="2" x2="12" y2="7" stroke="#f43f5e" stroke-width="1" stroke-linecap="round" />
          <line x1="12" y1="17" x2="12" y2="22" stroke="#f43f5e" stroke-width="1" stroke-linecap="round" />
          <line x1="2" y1="12" x2="7" y2="12" stroke="#f43f5e" stroke-width="1" stroke-linecap="round" />
          <line x1="17" y1="12" x2="22" y2="12" stroke="#f43f5e" stroke-width="1" stroke-linecap="round" />
          <line x1="6" y1="6" x2="18" y2="18" stroke="#fda4af" stroke-width="0.8" opacity="0.5" />
        </g>
      </svg>`,
      SLEEP: `<svg width="${s}" height="${s}" viewBox="0 0 24 24">
        <g>
          <path d="M 4 18 Q 2 12 6 7 Q 3 10 4 18 Z" fill="#6366f1" opacity="0.7" />
          <path d="M 3 16 Q 1 10 6 5 A 8 8 0 0 0 3 16 Z" fill="#818cf8" />
          <circle cx="5" cy="12" r="0.8" fill="#c7d2fe" />
          <text x="14" y="9" font-size="7" fill="#c7d2fe" font-weight="bold" font-family="sans-serif">Z</text>
          <text x="17" y="13" font-size="5.5" fill="#a5b4fc" font-family="sans-serif">z</text>
          <text x="20" y="16" font-size="4" fill="#818cf8" font-family="sans-serif">z</text>
        </g>
      </svg>`,
      STUN: `<svg width="${s}" height="${s}" viewBox="0 0 24 24">
        <g>
          <circle cx="12" cy="12" r="8" fill="none" stroke="#fbbf24" stroke-width="0.8" stroke-dasharray="2 3" opacity="0.4" />
          <g>
            <polygon points="12,4 13,6.5 11,6.5" fill="#facc15" />
            <polygon points="20,12 17.5,13 17.5,11" fill="#fbbf24" />
            <polygon points="4,12 6.5,11 6.5,13" fill="#fde68a" />
          </g>
          <path d="M 12 9 Q 14 10 13 12 Q 12 14 10 13 Q 8 12 9 10 Q 10 8 12 9 Z" fill="none" stroke="#fbbf24" stroke-width="1" opacity="0.5" />
        </g>
      </svg>`,
      SHIELD: `<svg width="${s}" height="${s}" viewBox="0 0 24 24">
        <g>
          <path d="M 12 2 L 20 6 L 20 13 Q 20 19 12 22 Q 4 19 4 13 L 4 6 Z" fill="rgba(34, 211, 238, 0.2)" stroke="#22d3ee" stroke-width="1.5" />
          <path d="M 12 5 L 17 8 L 17 13 Q 17 17 12 19 Q 7 17 7 13 L 7 8 Z" fill="none" stroke="#67e8f9" stroke-width="0.8" opacity="0.6" />
          <path d="M 12 8 L 15 10 L 15 13 Q 15 15.5 12 17 Q 9 15.5 9 13 L 9 10 Z" fill="none" stroke="#a5f3fc" stroke-width="0.5" opacity="0.4" />
        </g>
      </svg>`,
      HASTE: `<svg width="${s}" height="${s}" viewBox="0 0 24 24">
        <g>
          <path d="M 12 4 L 14 10 L 12 9 L 14 16" stroke="#facc15" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M 9 4 L 11 10 L 9 9 L 11 16" stroke="#fde68a" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.7" />
          <line x1="3" y1="8" x2="7" y2="8" stroke="#34d399" stroke-width="1.5" stroke-linecap="round" opacity="0.6" />
          <line x1="2" y1="12" x2="6" y2="12" stroke="#4ade80" stroke-width="1.2" stroke-linecap="round" opacity="0.5" />
          <line x1="4" y1="16" x2="7" y2="16" stroke="#6ee7b7" stroke-width="1" stroke-linecap="round" opacity="0.4" />
          <path d="M 16 18 Q 20 16 22 12 Q 20 14 18 14 Q 20 10 18 8" stroke="#34d399" stroke-width="1" fill="none" opacity="0.4" stroke-linecap="round" />
        </g>
      </svg>`,
      EMPOWER: `<svg width="${s}" height="${s}" viewBox="0 0 24 24">
        <g>
          <path d="M 12 2 L 15 9 L 12 7 L 9 9 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="1" />
          <path d="M 12 7 L 12 18" stroke="#facc15" stroke-width="2.5" stroke-linecap="round" />
          <path d="M 8 18 L 16 18" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" />
          <path d="M 12 18 L 12 22" stroke="#d97706" stroke-width="2" stroke-linecap="round" />
          <circle cx="12" cy="7" r="5" fill="none" stroke="rgba(251, 191, 36, 0.4)" stroke-width="1.2" />
        </g>
      </svg>`,
      FORTIFY: `<svg width="${s}" height="${s}" viewBox="0 0 24 24">
        <g>
          <path d="M 12 2 L 20 5 L 20 12 C 20 17 12 21 12 21 C 12 21 4 17 4 12 L 4 5 Z" fill="rgba(234, 179, 8, 0.2)" stroke="#eab308" stroke-width="1.5" />
          <path d="M 8 10 L 16 10 M 12 6 L 12 16" stroke="#fef08a" stroke-width="1.5" stroke-linecap="round" />
        </g>
      </svg>`,
      WARD: `<svg width="${s}" height="${s}" viewBox="0 0 24 24">
        <g>
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="rgba(168, 85, 247, 0.2)" stroke="#a855f7" stroke-width="1.5" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="#d8b4fe" stroke-width="1.2" stroke-dasharray="2 2" />
          <path d="M 12 8 L 12 16 M 8 12 L 16 12" stroke="#c084fc" stroke-width="1" stroke-linecap="round" />
        </g>
      </svg>`,
      PIERCE: `<svg width="${s}" height="${s}" viewBox="0 0 24 24">
        <g>
          <path d="M 19 5 L 5 19" stroke="#f43f5e" stroke-width="2" stroke-linecap="round" />
          <polygon points="19,5 13,6 18,11" fill="#f43f5e" stroke="#fb7185" stroke-width="0.8" />
          <path d="M 15 9 L 21 3" stroke="#fda4af" stroke-width="1.5" stroke-linecap="round" opacity="0.8" />
          <line x1="7" y1="17" x2="4" y2="20" stroke="#e11d48" stroke-width="2" stroke-linecap="round" />
        </g>
      </svg>`,
      ARMOR_BREAK: `<svg width="${s}" height="${s}" viewBox="0 0 24 24">
        <g>
          <path d="M 12 2 L 20 6 L 20 13 Q 20 19 12 22 Q 4 19 4 13 L 4 6 Z" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" stroke-width="1.5" />
          <path d="M 12 4 L 14 9 L 10 13 L 14 17 L 12 20" stroke="#fca5a5" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" />
          <line x1="7" y1="10" x2="11" y2="12" stroke="#ef4444" stroke-width="1.2" stroke-linecap="round" />
          <line x1="17" y1="11" x2="13" y2="14" stroke="#ef4444" stroke-width="1.2" stroke-linecap="round" />
        </g>
      </svg>`,
    };
    return (
      statusSvgs[type] ||
      `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="#64748b" /></svg>`
    );
  }

  static renderDotBurstSvg(type, size = 120) {
    const s = size;
    const dotBursts = {
      BURN: `<svg width="${s}" height="${s}" viewBox="0 0 120 120" class="dot-burst-svg dot-burst-burn">
        <g opacity="0.85">
          <path d="M 60 20 Q 70 40 55 55 Q 45 65 55 80 Q 58 90 60 100 Q 62 90 65 80 Q 75 65 65 55 Q 50 40 60 20 Z" fill="#fb923c" opacity="0.8">
            <animate attributeName="opacity" dur="0.6s" values="0;0.8;0" fill="freeze" />
          </path>
          <path d="M 60 35 Q 67 48 58 58 Q 52 65 58 75 Q 60 82 60 88 Q 62 80 64 75 Q 70 65 64 58 Q 55 48 60 35 Z" fill="#fde68a" opacity="0.7">
            <animate attributeName="opacity" dur="0.6s" values="0;0.7;0" fill="freeze" />
          </path>
          <circle cx="45" cy="30" r="3" fill="#fb923c">
            <animate attributeName="cy" dur="0.5s" values="50;20" fill="freeze" />
            <animate attributeName="opacity" dur="0.5s" values="0.9;0" fill="freeze" />
          </circle>
          <circle cx="75" cy="35" r="2.5" fill="#fbbf24">
            <animate attributeName="cy" dur="0.55s" values="50;25" fill="freeze" />
            <animate attributeName="opacity" dur="0.55s" values="0.8;0" fill="freeze" />
          </circle>
          <circle cx="50" cy="25" r="2" fill="#fde68a">
            <animate attributeName="cy" dur="0.45s" values="45;15" fill="freeze" />
            <animate attributeName="opacity" dur="0.45s" values="0.7;0" fill="freeze" />
          </circle>
        </g>
      </svg>`,
      BLEED: `<svg width="${s}" height="${s}" viewBox="0 0 120 120" class="dot-burst-svg dot-burst-bleed">
        <g opacity="0.85">
          <line x1="30" y1="30" x2="90" y2="90" stroke="#f43f5e" stroke-width="4" stroke-linecap="round" opacity="0">
            <animate attributeName="opacity" dur="0.3s" values="0;0.9;0.5" fill="freeze" />
          </line>
          <line x1="90" y1="30" x2="30" y2="90" stroke="#fb7185" stroke-width="3" stroke-linecap="round" opacity="0">
            <animate attributeName="opacity" dur="0.35s" values="0;0.8;0.4" fill="freeze" />
          </line>
          <circle cx="40" cy="80" r="3" fill="#f43f5e">
            <animate attributeName="cy" dur="0.5s" values="70;95" fill="freeze" />
            <animate attributeName="opacity" dur="0.5s" values="0.8;0" fill="freeze" />
          </circle>
          <circle cx="70" cy="85" r="2.5" fill="#fb7185">
            <animate attributeName="cy" dur="0.55s" values="65;100" fill="freeze" />
            <animate attributeName="opacity" dur="0.55s" values="0.7;0" fill="freeze" />
          </circle>
          <circle cx="55" cy="75" r="2" fill="#fda4af">
            <animate attributeName="cy" dur="0.6s" values="60;90" fill="freeze" />
            <animate attributeName="opacity" dur="0.6s" values="0.6;0" fill="freeze" />
          </circle>
        </g>
      </svg>`,
      POISON: `<svg width="${s}" height="${s}" viewBox="0 0 120 120" class="dot-burst-svg dot-burst-poison">
        <g opacity="0.8">
          <circle cx="60" cy="60" r="5" fill="rgba(163, 230, 53, 0.6)">
            <animate attributeName="r" dur="0.5s" values="5;35" fill="freeze" />
            <animate attributeName="opacity" dur="0.5s" values="0.6;0" fill="freeze" />
          </circle>
          <circle cx="60" cy="60" r="3" fill="rgba(74, 222, 128, 0.5)">
            <animate attributeName="r" dur="0.4s" values="3;25" fill="freeze" />
            <animate attributeName="opacity" dur="0.4s" values="0.5;0" fill="freeze" />
          </circle>
          <circle cx="45" cy="45" r="3.5" fill="#86efac" opacity="0">
            <animate attributeName="cy" dur="0.5s" values="55;30" fill="freeze" />
            <animate attributeName="opacity" dur="0.5s" values="0.7;0" fill="freeze" />
          </circle>
          <circle cx="75" cy="50" r="3" fill="#a3e635" opacity="0">
            <animate attributeName="cy" dur="0.55s" values="58;35" fill="freeze" />
            <animate attributeName="opacity" dur="0.55s" values="0.6;0" fill="freeze" />
          </circle>
          <circle cx="55" cy="40" r="2.5" fill="#4ade80" opacity="0">
            <animate attributeName="cy" dur="0.45s" values="50;25" fill="freeze" />
            <animate attributeName="opacity" dur="0.45s" values="0.5;0" fill="freeze" />
          </circle>
        </g>
      </svg>`,
    };
    return dotBursts[type] || "";
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = GeometryFactory;
} else if (typeof window !== "undefined") {
  window.GeometryFactory = GeometryFactory;
}
