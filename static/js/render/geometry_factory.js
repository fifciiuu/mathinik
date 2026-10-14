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
      case "HELIX":
        return `<path d="M ${s * 0.3} ${s * 0.2} Q ${hs} ${hs} ${s * 0.7} ${s * 0.2} M ${s * 0.3} ${s * 0.8} Q ${hs} ${hs} ${s * 0.7} ${s * 0.8} M ${s * 0.35} ${s * 0.35} L ${s * 0.65} ${s * 0.35} M ${s * 0.35} ${s * 0.65} L ${s * 0.65} ${s * 0.65}" stroke="${fill}" stroke-width="${s * 0.08}" stroke-linecap="round" fill="none" />`;
      case "PILL":
        return `<rect x="${s * 0.25}" y="${s * 0.35}" width="${s * 0.5}" height="${s * 0.3}" rx="${s * 0.15}" stroke="${fill}" stroke-width="${s * 0.07}" fill="none" transform="rotate(-30 ${hs} ${hs})" /><line x1="${hs}" y1="${s * 0.35}" x2="${hs}" y2="${s * 0.65}" stroke="${fill}" stroke-width="${s * 0.07}" transform="rotate(-30 ${hs} ${hs})" />`;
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
    options = {},
  ) {
    if (characterKey && typeof characterKey === "object") {
      options = Object.assign({}, characterKey, options);
      characterKey = characterKey.key || characterKey.id || characterKey.major || "student_crammer";
    }
    const cacheKey = `char_${characterKey}_${size}_${role}_${JSON.stringify(options)}`;
    const engine =
      typeof window !== "undefined" && window.SvgEngine
        ? window.SvgEngine
        : null;
    if (engine && engine.compile) {
      return engine.compile(cacheKey, () =>
        GeometryFactory._renderHumanoidCharacterDirect(
          characterKey,
          size,
          role,
          options,
        ),
      );
    }
    return GeometryFactory._renderHumanoidCharacterDirect(
      characterKey,
      size,
      role,
      options,
    );
  }

  static _renderHumanoidCharacterDirect(
    characterKey = "student_crammer",
    size = 110,
    role = "player",
    options = {},
  ) {
    if (characterKey && typeof characterKey === "object") {
      options = Object.assign({}, characterKey, options);
    }
    const isPlayer = role === "player" || role === "student" || role === "inspect";
    const width = size;
    const height = Math.round(size * 1.36);
    const gradId = `char_grad_${Math.random().toString(36).substring(2, 8)}`;
    const bodyGradId = `body_grad_${Math.random().toString(36).substring(2, 8)}`;
    const skinGradId = `skin_grad_${Math.random().toString(36).substring(2, 8)}`;
    const hairGradId = `hair_grad_${Math.random().toString(36).substring(2, 8)}`;
    const trimGradId = `trim_grad_${Math.random().toString(36).substring(2, 8)}`;
    const armGradId = `arm_grad_${Math.random().toString(36).substring(2, 8)}`;
    const shoeGradId = `shoe_grad_${Math.random().toString(36).substring(2, 8)}`;
    const wandGlowId = `wand_glow_${Math.random().toString(36).substring(2, 8)}`;

    const cleanKey = String((typeof characterKey === "object" ? characterKey.key || characterKey.id : characterKey) || "student_crammer").toLowerCase().trim();
    const upperKey = cleanKey.toUpperCase();
    const strippedKey = cleanKey.replace(/^student_/, "");

    const vr =
      typeof VectorRegistry !== "undefined"
        ? VectorRegistry
        : typeof require !== "undefined"
          ? require("./vector_registry.js")
          : null;
    if (vr && typeof vr.isBoss === "function" && vr.isBoss(cleanKey)) {
      return vr.renderBossSvg(cleanKey, size, role, options);
    }
    if (vr && typeof vr.isMajor === "function" && vr.isMajor(cleanKey)) {
      return vr.renderMajorSvg(cleanKey, size, role, options);
    }

    let resolvedGender = options.gender || null;
    let resolvedCombatClass = options.combatClass || null;

    if (!resolvedGender) {
      if (role === "student" || role === "player") {
        if (typeof MAJORS_CATALOG !== "undefined") {
          const matchedMajor =
            MAJORS_CATALOG[upperKey] ||
            MAJORS_CATALOG[strippedKey.toUpperCase()] ||
            Object.values(MAJORS_CATALOG).find(
              (m) =>
                m.heroKey === cleanKey ||
                m.id?.toLowerCase() === strippedKey ||
                cleanKey === `student_${m.id?.toLowerCase()}`,
            );
          if (matchedMajor) {
            resolvedGender = matchedMajor.gender;
            if (!resolvedCombatClass) {
              resolvedCombatClass = matchedMajor.combatType;
            }
          }
        }
        if (!resolvedGender && GeometryFactory.FALLBACK_MAJOR_GENDER) {
          resolvedGender = GeometryFactory.FALLBACK_MAJOR_GENDER[strippedKey];
        }
      } else {
        if (typeof ENEMIES_CATALOG !== "undefined") {
          const matchedEnemy =
            ENEMIES_CATALOG[cleanKey] ||
            ENEMIES_CATALOG[`boss_${cleanKey}`] ||
            Object.values(ENEMIES_CATALOG).find(
              (e) =>
                e.id === cleanKey ||
                e.assetKey === cleanKey ||
                cleanKey.includes(e.id),
            );
          if (matchedEnemy) {
            resolvedGender = matchedEnemy.gender;
            if (!resolvedCombatClass) {
              resolvedCombatClass = matchedEnemy.combatClass;
            }
          }
        }
        if (!resolvedGender && GeometryFactory.FALLBACK_ENEMY_GENDER) {
          resolvedGender =
            GeometryFactory.FALLBACK_ENEMY_GENDER[cleanKey] ||
            GeometryFactory.FALLBACK_ENEMY_GENDER[`boss_${cleanKey}`];
        }
        if (
          !resolvedCombatClass &&
          GeometryFactory.FALLBACK_ENEMY_COMBAT_CLASS
        ) {
          resolvedCombatClass =
            GeometryFactory.FALLBACK_ENEMY_COMBAT_CLASS[cleanKey] ||
            GeometryFactory.FALLBACK_ENEMY_COMBAT_CLASS[`boss_${cleanKey}`];
        }
      }
    }
    if (!resolvedGender) resolvedGender = "MALE";
    if (!resolvedCombatClass) resolvedCombatClass = "MELEE";

    let skinTone = resolvedGender === "SYNTHETIC" ? "#94a3b8" : "#fed7aa";
    let hairColor = "#334155";
    let outfitColor = "#1e293b";
    let outfitAccent = "#38bdf8";
    let wandTipColor = "#38bdf8";
    let wandShaftColor = "#92400e";
    let headAccessory = "";
    let faceDetails = ``;
    const eyeColor = "#0f172a";

    if (characterKey === "student_crammer" || characterKey === "student_cram") {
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
    } else if (characterKey === "student_law") {
      hairColor = "#1e293b";
      outfitColor = "#172554";
      outfitAccent = "#f59e0b";
      wandTipColor = "#fbbf24";
      wandShaftColor = "#78350f";
      headAccessory = `<path d="M 36 26 L 60 26 M 48 22 L 48 26" stroke="#f59e0b" stroke-width="1.2" fill="none" />`;
    } else if (characterKey === "student_pharm") {
      hairColor = "#064e3b";
      outfitColor = "#042f2e";
      outfitAccent = "#10b981";
      wandTipColor = "#34d399";
      wandShaftColor = "#059669";
      headAccessory = `<rect x="42" y="27" width="12" height="5" rx="1.5" fill="#10b981" opacity="0.85" />`;
    } else if (characterKey === "student_genetics") {
      hairColor = "#0e7490";
      outfitColor = "#083344";
      outfitAccent = "#06b6d4";
      wandTipColor = "#22d3ee";
      wandShaftColor = "#1e293b";
      headAccessory = `<path d="M 38 24 Q 48 18 58 24" stroke="#06b6d4" stroke-width="1.5" fill="none" />`;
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
      headAccessory = `<g class="unmirrored-prop"><rect x="52" y="26" width="10" height="15" rx="1.5" fill="#38bdf8" opacity="0.85" /></g>`;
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
    } else if (characterKey.includes("pythagoras")) {
      hairColor = "#f8fafc";
      outfitColor = "#1e293b";
      outfitAccent = "#f59e0b";
      wandTipColor = "#facc15";
      wandShaftColor = "#b45309";
      headAccessory = `<polygon points="40,20 48,10 56,20" stroke="#f59e0b" stroke-width="1.5" fill="none" /><circle cx="48" cy="17" r="1.5" fill="#facc15" />`;
      faceDetails += `<path d="M 42 33 Q 48 37 54 33" stroke="#f8fafc" stroke-width="2" fill="none" />`;
    } else if (characterKey.includes("newton")) {
      hairColor = "#e2e8f0";
      outfitColor = "#311042";
      outfitAccent = "#a855f7";
      wandTipColor = "#c084fc";
      wandShaftColor = "#475569";
      headAccessory = `<path d="M 30 22 C 26 30 28 42 32 46 M 66 22 C 70 30 68 42 64 46" stroke="#cbd5e1" stroke-width="3" fill="none" stroke-linecap="round" /><circle cx="48" cy="16" r="3" fill="#ef4444" />`;
      faceDetails += `<line x1="42" y1="31" x2="54" y2="31" stroke="#a855f7" stroke-width="1" />`;
    } else if (characterKey.includes("euler")) {
      hairColor = "#94a3b8";
      outfitColor = "#14213d";
      outfitAccent = "#06b6d4";
      wandTipColor = "#38bdf8";
      wandShaftColor = "#0f172a";
      headAccessory = `<rect x="36" y="16" width="24" height="6" rx="2" fill="#0f172a" /><circle cx="53" cy="30" r="3.5" stroke="#38bdf8" stroke-width="1.2" fill="none" />`;
      faceDetails += `<line x1="42" y1="31" x2="54" y2="31" stroke="#38bdf8" stroke-width="1" />`;
    } else if (characterKey.includes("descartes")) {
      hairColor = "#1c1917";
      outfitColor = "#1c1917";
      outfitAccent = "#dc2626";
      wandTipColor = "#ef4444";
      wandShaftColor = "#78350f";
      headAccessory = `<path d="M 34 22 Q 48 16 62 22 L 58 18 Q 48 12 38 18 Z" fill="#292524" />`;
      faceDetails += `<path d="M 46 34 L 50 34 L 48 37 Z" fill="#1c1917" />`;
    } else if (characterKey.includes("neumann")) {
      hairColor = "#334155";
      outfitColor = "#0f172a";
      outfitAccent = "#10b981";
      wandTipColor = "#34d399";
      wandShaftColor = "#334155";
      headAccessory = `<rect x="42" y="18" width="12" height="3" rx="1" fill="#10b981" />`;
      faceDetails += `<line x1="41" y1="30" x2="55" y2="30" stroke="#64748b" stroke-width="1" />`;
    } else if (characterKey.includes("shannon")) {
      hairColor = "#475569";
      outfitColor = "#0c4a6e";
      outfitAccent = "#38bdf8";
      wandTipColor = "#06b6d4";
      wandShaftColor = "#0369a1";
      headAccessory = `<path d="M 36 18 Q 42 12 48 18 T 60 18" stroke="#38bdf8" stroke-width="1.5" fill="none" />`;
      faceDetails += `<circle cx="43" cy="30" r="1.5" fill="#38bdf8" /><circle cx="53" cy="30" r="1.5" fill="#38bdf8" />`;
    } else if (characterKey.includes("slacker_jock")) {
      hairColor = "#78350f";
      outfitColor = "#1e3a8a";
      outfitAccent = "#ef4444";
      wandTipColor = "#ef4444";
      wandShaftColor = "#dc2626";
      headAccessory = `<path d="M 33 22 Q 48 15 63 22 L 67 24 L 29 24 Z" fill="#dc2626" /><rect x="40" y="24" width="16" height="3" fill="#1e3a8a" />`;
    } else if (characterKey.includes("stressed_crammer")) {
      hairColor = "#78350f";
      outfitColor = "#1e3a8a";
      outfitAccent = "#ef4444";
      wandTipColor = "#a855f7";
      faceDetails += `<path d="M 46 36 Q 48 38 50 36" stroke="#0f172a" stroke-width="1.2" fill="none" />`;
    } else if (characterKey.includes("freshman")) {
      hairColor = "#b45309";
      outfitColor = "#0f172a";
      outfitAccent = "#38bdf8";
      headAccessory = `<circle cx="43" cy="30" r="3.5" stroke="#38bdf8" stroke-width="1" fill="none" /><circle cx="53" cy="30" r="3.5" stroke="#38bdf8" stroke-width="1" fill="none" />`;
    } else if (characterKey.includes("scalper")) {
      hairColor = "#451a03";
      outfitColor = "#78350f";
      outfitAccent = "#f59e0b";
      wandTipColor = "#f59e0b";
    } else if (characterKey.includes("red_pen")) {
      hairColor = "#991b1b";
      outfitColor = "#7f1d1d";
      outfitAccent = "#ef4444";
      headAccessory = `<line x1="56" y1="14" x2="64" y2="6" stroke="#ef4444" stroke-width="2" />`;
    } else if (characterKey.includes("bell_curve")) {
      hairColor = "#334155";
      outfitColor = "#1e293b";
      outfitAccent = "#f59e0b";
      headAccessory = `<path d="M 36 20 Q 48 12 60 20" stroke="#f59e0b" stroke-width="1.5" fill="none" />`;
    } else if (characterKey.includes("grader")) {
      hairColor = "#475569";
      outfitColor = "#334155";
      outfitAccent = "#dc2626";
      headAccessory = `<circle cx="43" cy="30" r="3.5" stroke="#94a3b8" stroke-width="1" fill="none" /><circle cx="53" cy="30" r="3.5" stroke="#94a3b8" stroke-width="1" fill="none" />`;
    } else if (characterKey.includes("lecturer")) {
      hairColor = "#94a3b8";
      outfitColor = "#451a03";
      outfitAccent = "#facc15";
      headAccessory = `<rect x="34" y="18" width="28" height="4" fill="#0f172a" /><polygon points="48,12 66,16 48,20 30,16" fill="#0f172a" />`;
    } else if (characterKey.includes("euclidean")) {
      hairColor = "#e2e8f0";
      outfitColor = "#1e293b";
      outfitAccent = "#ca8a04";
      headAccessory = `<polygon points="42,20 48,12 54,20" stroke="#ca8a04" stroke-width="1.5" fill="none" />`;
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
      combatClass: resolvedCombatClass,
      gender: resolvedGender,
    });

    let legsSvg = "";
    let torsoSvg = "";
    let hairSvg = "";

    if (resolvedGender === "FEMALE") {
      legsSvg = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="40" y="85" width="7" height="38" rx="2" fill="url(#${bodyGradId})" />
          <rect x="38" y="120" width="11" height="7" rx="2" fill="#0b101d" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="7" height="38" rx="2" fill="url(#${bodyGradId})" />
          <rect x="47" y="120" width="11" height="7" rx="2" fill="#0b101d" />
        </g>
      `;
      torsoSvg = `
        <g class="char-limb char-torso">
          <path d="M 34 48 L 62 48 L 57 66 L 63 86 L 33 86 L 39 66 Z" fill="url(#${bodyGradId})" />
          <path d="M 46 48 L 50 48 L 49 66 L 47 66 Z" fill="url(#${trimGradId})" />
        </g>
      `;
      hairSvg = `
        <path d="M 32 26 Q 48 13 64 26 C 61 17 55 15 48 15 C 41 15 35 17 32 26 Z" fill="url(#${hairGradId})" />
        <path d="M 32 26 Q 28 38 31 48 Q 34 50 35 46 Q 34 36 36 28 Z" fill="url(#${hairGradId})" />
        <path d="M 64 26 Q 68 38 65 48 Q 62 50 61 46 Q 62 36 60 28 Z" fill="url(#${hairGradId})" />
      `;
    } else if (resolvedGender === "SYNTHETIC") {
      legsSvg = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="38" rx="1" fill="#334155" stroke="#1e293b" stroke-width="1" />
          <circle cx="43" cy="103" r="2.5" fill="${outfitAccent}" />
          <rect x="36" y="120" width="13" height="7" rx="1" fill="#0b101d" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="38" rx="1" fill="#334155" stroke="#1e293b" stroke-width="1" />
          <circle cx="53" cy="103" r="2.5" fill="${outfitAccent}" />
          <rect x="47" y="120" width="13" height="7" rx="1" fill="#0b101d" />
        </g>
      `;
      torsoSvg = `
        <g class="char-limb char-torso">
          <path d="M 34 48 L 62 48 L 58 84 L 38 84 Z" fill="url(#${bodyGradId})" />
          <rect x="43" y="54" width="10" height="18" rx="2" fill="#0f172a" stroke="${outfitAccent}" stroke-width="1.2" />
          <line x1="48" y1="56" x2="48" y2="70" stroke="${outfitAccent}" stroke-width="1.5" stroke-dasharray="2 1" />
          <circle cx="48" cy="63" r="2" fill="#ffffff" />
        </g>
      `;
      hairSvg = `
        <path d="M 34 26 L 38 16 L 58 16 L 62 26 Z" fill="#334155" stroke="${outfitAccent}" stroke-width="1" />
        <line x1="48" y1="16" x2="48" y2="8" stroke="${outfitAccent}" stroke-width="2" />
        <circle cx="48" cy="7" r="2.5" fill="#38bdf8" />
      `;
      if (!faceDetails) {
        faceDetails = `<rect x="38" y="27" width="20" height="6" rx="2" fill="#0284c7" stroke="${outfitAccent}" stroke-width="1" /><line x1="41" y1="30" x2="55" y2="30" stroke="#38bdf8" stroke-width="1.5" />`;
      }
    } else {
      legsSvg = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="38" rx="3" fill="url(#${bodyGradId})" />
          <rect x="36" y="120" width="13" height="7" rx="3" fill="url(#${shoeGradId})" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="38" rx="3" fill="url(#${bodyGradId})" />
          <rect x="47" y="120" width="13" height="7" rx="3" fill="url(#${shoeGradId})" />
        </g>
      `;
      torsoSvg = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${bodyGradId})" />
          <path d="M 45 48 L 51 48 L 49 68 L 47 68 Z" fill="url(#${trimGradId})" />
        </g>
      `;
      hairSvg = `
        <path d="M 33 26 Q 48 14 63 26 C 60 18 55 16 48 16 C 41 16 36 18 33 26 Z" fill="url(#${hairGradId})" />
      `;
    }

    const flipGroup = isPlayer
      ? ""
      : `<g transform="translate(96, 0) scale(-1, 1)">`;
    const flipClose = isPlayer ? "" : `</g>`;

    return `
      <svg width="${width}" height="${height}" viewBox="0 0 96 130" style="overflow: visible;" class="humanoid-fighter-svg">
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
          <linearGradient id="${armGradId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${outfitColor}" stop-opacity="1" />
            <stop offset="100%" stop-color="#050914" stop-opacity="0.9" />
          </linearGradient>
          <linearGradient id="${shoeGradId}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#334155" />
            <stop offset="100%" stop-color="#0b101d" />
          </linearGradient>
        </defs>
        ${flipGroup}
          <g class="char-limb char-shadow">
            <ellipse cx="48" cy="130" rx="24" ry="4" fill="rgba(0,0,0,0.3)" />
          </g>

          <g class="char-torso-root">
            ${legsSvg}
            ${torsoSvg}

            <g class="char-limb char-left-arm">
              <path d="M 34 52 Q 26 64 29 74" stroke="url(#${armGradId})" stroke-width="7" stroke-linecap="round" fill="none" />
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
              ${hairSvg}
              ${headAccessory}
            </g>

            <g class="char-limb char-right-arm character-right-arm">
              <path d="M 60 52 Q 72 58 78 64" stroke="url(#${armGradId})" stroke-width="7" stroke-linecap="round" fill="none" />
              <circle cx="79" cy="65" r="4" fill="url(#${skinGradId})" />
              <g class="weapon-container char-weapon-visual" style="transform-box: fill-box; transform-origin: center;">
                ${weaponSvg}
              </g>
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

    const cleanWKey = weaponKey.toLowerCase().trim();

    let combatClass = options.combatClass || null;
    if (!combatClass && typeof ENEMIES_CATALOG !== "undefined") {
      const match =
        ENEMIES_CATALOG[cleanWKey] ||
        ENEMIES_CATALOG[`boss_${cleanWKey}`] ||
        Object.values(ENEMIES_CATALOG).find(
          (e) =>
            e.id === cleanWKey ||
            e.assetKey === cleanWKey ||
            cleanWKey.includes(e.id),
        );
      if (match) combatClass = match.combatClass;
    }
    if (!combatClass && GeometryFactory.FALLBACK_ENEMY_COMBAT_CLASS) {
      combatClass =
        GeometryFactory.FALLBACK_ENEMY_COMBAT_CLASS[cleanWKey] ||
        GeometryFactory.FALLBACK_ENEMY_COMBAT_CLASS[`boss_${cleanWKey}`];
    }
    if (!combatClass) {
      combatClass = "MELEE";
    }

    if (cleanWKey.includes("pythagoras")) {
      return `
        <line x1="72" y1="74" x2="88" y2="48" stroke="#d97706" stroke-width="3.5" stroke-linecap="round" />
        <polygon points="86,46 104,46 86,64" fill="rgba(245, 158, 11, 0.3)" stroke="#f59e0b" stroke-width="2" />
        <line x1="86" y1="52" x2="92" y2="52" stroke="#facc15" stroke-width="1.2" />
        <line x1="92" y1="52" x2="92" y2="46" stroke="#facc15" stroke-width="1.2" />
        <circle cx="86" cy="46" r="2.5" fill="#ffffff" />
      `;
    }
    if (cleanWKey.includes("newton")) {
      return `
        <line x1="70" y1="75" x2="94" y2="46" stroke="#475569" stroke-width="3.5" stroke-linecap="round" />
        <polygon points="90,44 102,38 98,54" fill="rgba(168, 85, 247, 0.35)" stroke="#a855f7" stroke-width="1.5" />
        <line x1="94" y1="46" x2="104" y2="60" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round" />
        <circle cx="104" cy="60" r="3.5" fill="#ef4444" stroke="#b91c1c" stroke-width="1" />
      `;
    }
    if (cleanWKey.includes("lovelace")) {
      return `
        <line x1="72" y1="74" x2="96" y2="48" stroke="#701a75" stroke-width="3" stroke-linecap="round" />
        <g class="unmirrored-prop">
          <rect x="86" y="40" width="16" height="22" rx="2" fill="#3b0764" stroke="#c084fc" stroke-width="1.5" transform="rotate(-15 94 51)" />
          <circle cx="90" cy="46" r="1.2" fill="#34d399" />
          <circle cx="96" cy="46" r="1.2" fill="#34d399" />
          <circle cx="93" cy="52" r="1.2" fill="#34d399" />
          <circle cx="98" cy="55" r="1.2" fill="#34d399" />
          <line x1="94" y1="42" x2="104" y2="34" stroke="#34d399" stroke-width="2" stroke-linecap="round" />
        </g>
      `;
    }
    if (cleanWKey.includes("tesla")) {
      return `
        <line x1="72" y1="74" x2="92" y2="50" stroke="#1e293b" stroke-width="4" stroke-linecap="round" />
        <ellipse cx="94" cy="48" rx="8" ry="4" fill="#38bdf8" stroke="#0284c7" stroke-width="1.2" transform="rotate(-20 94 48)" />
        <path d="M 94 44 L 98 40 L 96 46 L 102 42 L 97 50" stroke="#67e8f9" stroke-width="2" fill="none" stroke-linecap="round" />
        <circle cx="94" cy="48" r="2.5" fill="#ffffff" />
      `;
    }
    if (cleanWKey.includes("babbage")) {
      return `
        <line x1="70" y1="75" x2="92" y2="48" stroke="#78350f" stroke-width="4.5" stroke-linecap="round" />
        <circle cx="94" cy="46" r="8" fill="rgba(245, 158, 11, 0.25)" stroke="#f59e0b" stroke-width="2" />
        <circle cx="94" cy="46" r="4" fill="#d97706" />
        <line x1="94" y1="36" x2="94" y2="56" stroke="#f59e0b" stroke-width="2" />
        <line x1="84" y1="46" x2="104" y2="46" stroke="#f59e0b" stroke-width="2" />
        <line x1="87" y1="39" x2="101" y2="53" stroke="#f59e0b" stroke-width="1.5" />
        <line x1="87" y1="53" x2="101" y2="39" stroke="#f59e0b" stroke-width="1.5" />
      `;
    }
    if (cleanWKey.includes("euler")) {
      return `
        <line x1="72" y1="74" x2="92" y2="50" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
        <circle cx="95" cy="46" r="8" fill="none" stroke="#38bdf8" stroke-width="1.5" />
        <polygon points="95,38 102,46 95,54 88,46" fill="rgba(56, 189, 248, 0.25)" stroke="#06b6d4" stroke-width="1.2" />
        <circle cx="95" cy="46" r="2" fill="#ffffff" />
        <line x1="88" y1="46" x2="102" y2="46" stroke="#38bdf8" stroke-width="1" />
      `;
    }
    if (cleanWKey.includes("descartes")) {
      return `
        <line x1="70" y1="75" x2="80" y2="65" stroke="#78350f" stroke-width="4.5" stroke-linecap="round" />
        <ellipse cx="80" cy="65" rx="5" ry="3" fill="#ca8a04" stroke="#facc15" stroke-width="1" transform="rotate(-40 80 65)" />
        <line x1="80" y1="65" x2="104" y2="41" stroke="#e2e8f0" stroke-width="2.5" stroke-linecap="round" />
        <line x1="84" y1="61" x2="86" y2="59" stroke="#dc2626" stroke-width="1.8" />
        <line x1="90" y1="55" x2="92" y2="53" stroke="#dc2626" stroke-width="1.8" />
        <line x1="96" y1="49" x2="98" y2="47" stroke="#dc2626" stroke-width="1.8" />
      `;
    }
    if (cleanWKey.includes("gauss")) {
      return `
        <line x1="72" y1="74" x2="92" y2="52" stroke="#4338ca" stroke-width="3" stroke-linecap="round" />
        <path d="M 84 56 C 88 56 90 42 94 42 C 98 42 100 56 104 56" stroke="#facc15" stroke-width="2" fill="none" stroke-linecap="round" />
        <circle cx="94" cy="42" r="3" fill="#818cf8" stroke="#facc15" stroke-width="1" />
      `;
    }
    if (cleanWKey.includes("neumann")) {
      return `
        <line x1="72" y1="74" x2="88" y2="56" stroke="#334155" stroke-width="3.5" stroke-linecap="round" />
        <rect x="85" y="42" width="16" height="16" rx="2" fill="#0f172a" stroke="#10b981" stroke-width="1.5" transform="rotate(12 93 50)" />
        <circle cx="89" cy="46" r="1.5" fill="#34d399" />
        <circle cx="97" cy="46" r="1.5" fill="#34d399" />
        <circle cx="93" cy="50" r="1.5" fill="#34d399" />
        <circle cx="89" cy="54" r="1.5" fill="#34d399" />
        <circle cx="97" cy="54" r="1.5" fill="#34d399" />
      `;
    }
    if (cleanWKey.includes("shannon")) {
      return `
        <line x1="72" y1="74" x2="94" y2="48" stroke="#0369a1" stroke-width="3" stroke-linecap="round" />
        <circle cx="94" cy="48" r="3" fill="#38bdf8" />
        <path d="M 94 48 Q 98 42 104 46" stroke="#38bdf8" stroke-width="1.5" fill="none" stroke-linecap="round" />
        <path d="M 94 48 Q 98 54 104 50" stroke="#38bdf8" stroke-width="1.5" fill="none" stroke-linecap="round" />
        <line x1="88" y1="40" x2="102" y2="40" stroke="#67e8f9" stroke-width="1" stroke-dasharray="2 1" />
      `;
    }
    if (cleanWKey.includes("slacker_jock")) {
      return `
        <line x1="70" y1="75" x2="80" y2="65" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round" />
        <line x1="80" y1="65" x2="102" y2="42" stroke="#cbd5e1" stroke-width="6.5" stroke-linecap="round" />
        <line x1="80" y1="65" x2="86" y2="59" stroke="#94a3b8" stroke-width="5" stroke-linecap="round" />
        <circle cx="102" cy="42" r="3.5" fill="#94a3b8" />
      `;
    }
    if (cleanWKey.includes("stressed_crammer")) {
      return `
        <line x1="72" y1="74" x2="82" y2="64" stroke="#78350f" stroke-width="4" stroke-linecap="round" />
        <rect x="80" y="48" width="14" height="18" rx="2" fill="#b91c1c" stroke="#dc2626" stroke-width="1.5" transform="rotate(-15 87 57)" />
        <path d="M 94 52 Q 100 57 94 62" stroke="#dc2626" stroke-width="2" fill="none" stroke-linecap="round" />
        <line x1="84" y1="44" x2="84" y2="40" stroke="#cbd5e1" stroke-width="1.2" stroke-linecap="round" />
        <line x1="88" y1="43" x2="88" y2="39" stroke="#cbd5e1" stroke-width="1.2" stroke-linecap="round" />
      `;
    }
    if (cleanWKey.includes("freshman")) {
      return `
        <rect x="74" y="48" width="13" height="22" rx="2.5" fill="#0f172a" stroke="#334155" stroke-width="1.2" transform="rotate(12 80 59)" />
        <rect x="76" y="50" width="9" height="16" rx="1" fill="#38bdf8" opacity="0.85" transform="rotate(12 80 59)" />
        <circle cx="80" cy="67" r="1" fill="#94a3b8" transform="rotate(12 80 59)" />
      `;
    }
    if (cleanWKey.includes("scalper")) {
      return `
        <rect x="80" y="58" width="22" height="7" rx="1.5" fill="#b45309" stroke="#78350f" stroke-width="1" />
        <rect x="78" y="51" width="22" height="7" rx="1.5" fill="#1e3a8a" stroke="#172554" stroke-width="1" />
        <rect x="82" y="44" width="20" height="7" rx="1.5" fill="#065f46" stroke="#022c22" stroke-width="1" />
        <line x1="77" y1="43" x2="103" y2="66" stroke="#facc15" stroke-width="1.2" stroke-dasharray="2 1" />
      `;
    }
    if (cleanWKey.includes("gatekeeper")) {
      return `
        <line x1="70" y1="75" x2="96" y2="45" stroke="#ca8a04" stroke-width="4.5" stroke-linecap="round" />
        <circle cx="96" cy="45" r="5" fill="#facc15" stroke="#a16207" stroke-width="1.2" />
        <path d="M 94 47 Q 88 56 82 66" stroke="#991b1b" stroke-width="3" fill="none" stroke-linecap="round" />
      `;
    }
    if (cleanWKey.includes("red_pen")) {
      return `
        <line x1="70" y1="75" x2="94" y2="48" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round" />
        <polygon points="94,48 104,38 98,54" fill="#ef4444" stroke="#b91c1c" stroke-width="1" />
        <line x1="72" y1="73" x2="76" y2="69" stroke="#facc15" stroke-width="4" />
        <circle cx="104" cy="38" r="1.5" fill="#ffffff" />
      `;
    }
    if (cleanWKey.includes("bell_curve")) {
      return `
        <line x1="70" y1="75" x2="92" y2="50" stroke="#475569" stroke-width="4.5" stroke-linecap="round" />
        <path d="M 90 52 L 102 38 M 94 48 L 104 46" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round" />
        <circle cx="91" cy="51" r="3" fill="#f59e0b" stroke="#b45309" stroke-width="1" />
      `;
    }
    if (cleanWKey.includes("grader")) {
      return `
        <rect x="72" y="44" width="18" height="25" rx="2" fill="#78350f" stroke="#451a03" stroke-width="1.2" transform="rotate(10 81 56)" />
        <rect x="74" y="47" width="14" height="20" rx="1" fill="#fef3c7" transform="rotate(10 81 56)" />
        <line x1="77" y1="53" x2="85" y2="53" stroke="#dc2626" stroke-width="1.2" transform="rotate(10 81 56)" />
        <line x1="77" y1="57" x2="83" y2="57" stroke="#dc2626" stroke-width="1.2" transform="rotate(10 81 56)" />
        <rect x="78" y="43" width="6" height="3" fill="#cbd5e1" transform="rotate(10 81 56)" />
      `;
    }
    if (cleanWKey.includes("lecturer")) {
      return `
        <line x1="70" y1="75" x2="95" y2="46" stroke="#451a03" stroke-width="4.5" stroke-linecap="round" />
        <circle cx="95" cy="46" r="6.5" fill="#ca8a04" stroke="#facc15" stroke-width="1.5" />
        <circle cx="95" cy="46" r="3" fill="#78350f" />
        <line x1="74" y1="71" x2="78" y2="67" stroke="#facc15" stroke-width="5" />
      `;
    }
    if (cleanWKey.includes("euclidean")) {
      return `
        <line x1="72" y1="74" x2="90" y2="44" stroke="#b45309" stroke-width="3" stroke-linecap="round" />
        <line x1="90" y1="44" x2="102" y2="60" stroke="#b45309" stroke-width="3" stroke-linecap="round" />
        <circle cx="90" cy="44" r="3.5" fill="#facc15" stroke="#78350f" stroke-width="1.2" />
        <path d="M 82 52 A 12 12 0 0 1 96 58" stroke="#ca8a04" stroke-width="1.5" fill="none" />
      `;
    }

    if (
      weaponKey === "biochem_titration_wand" ||
      weaponKey === "student_biochem"
    ) {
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
    if (
      weaponKey === "datasci_terminal_deck" ||
      weaponKey === "student_datasci"
    ) {
      return `
        <rect x="76" y="42" width="24" height="18" rx="2.5" fill="#0b1329" stroke="#00e5ff" stroke-width="1.5" transform="rotate(-8 88 51)" />
        <rect x="78" y="44" width="20" height="12" rx="1.5" fill="#020617" stroke="rgba(0, 229, 255, 0.4)" stroke-width="0.8" transform="rotate(-8 88 51)" />
        <line x1="80" y1="47" x2="92" y2="47" stroke="#22d3ee" stroke-width="1" stroke-dasharray="2 1" transform="rotate(-8 88 51)" />
        <line x1="80" y1="50" x2="95" y2="50" stroke="#67e8f9" stroke-width="1" stroke-dasharray="1.5 1.5" transform="rotate(-8 88 51)" />
        <line x1="80" y1="53" x2="88" y2="53" stroke="#38bdf8" stroke-width="1" transform="rotate(-8 88 51)" />
        <circle cx="95" cy="57" r="1.5" fill="#a5f3fc" transform="rotate(-8 88 51)" />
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
    if (
      weaponKey === "robotics_emp_projector" ||
      weaponKey === "student_robotics"
    ) {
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
    if (
      weaponKey === "astro_interferometer_lens" ||
      weaponKey === "student_astro"
    ) {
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
    if (
      weaponKey === "neuro_eeg_transmitter" ||
      weaponKey === "student_neuro"
    ) {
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
    if (
      weaponKey === "materials_ballistic_accelerator" ||
      weaponKey === "student_materials"
    ) {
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
    if (
      weaponKey === "cyber_payload_injector" ||
      weaponKey === "student_cyber"
    ) {
      return `
        <line x1="74" y1="72" x2="86" y2="56" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round" />
        <rect x="84" y="40" width="14" height="24" rx="2.5" fill="#090d16" stroke="#38bdf8" stroke-width="1.2" transform="rotate(-8 91 52)" />
        <rect x="85.5" y="42" width="11" height="19" rx="1" fill="#0369a1" stroke="#22d3ee" stroke-width="0.6" transform="rotate(-8 91 52)" />
        <circle cx="91" cy="41" r="0.6" fill="#67e8f9" transform="rotate(-8 91 52)" />
        <circle cx="91" cy="62.5" r="1" fill="#38bdf8" transform="rotate(-8 91 52)" />
        <line x1="91" y1="40" x2="91" y2="34" stroke="#00e5ff" stroke-width="1.5" stroke-linecap="round" />
        <circle cx="91" cy="33" r="1.5" fill="#a5f3fc" />
      `;
    }
    if (weaponKey === "cyber_zero_day_shank") {
      return `
        <line x1="72" y1="74" x2="88" y2="58" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
        <polygon points="88,58 104,42 98,62" fill="#10b981" stroke="#34d399" stroke-width="1" />
        <line x1="92" y1="56" x2="100" y2="48" stroke="#a7f3d0" stroke-width="1.2" />
      `;
    }
    if (
      weaponKey === "forensics_spectroscopy_lamp" ||
      weaponKey === "student_forensics"
    ) {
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
    if (
      weaponKey === "quant_algorithmic_ticker" ||
      weaponKey === "student_quant"
    ) {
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
    if (weaponKey === "law_gavel_maul" || weaponKey === "student_law") {
      return `
        <line x1="70" y1="75" x2="96" y2="48" stroke="#78350f" stroke-width="4" stroke-linecap="round" />
        <rect x="88" y="38" width="16" height="12" rx="2" fill="#451a03" stroke="#b45309" stroke-width="1.5" transform="rotate(-30 96 44)" />
        <line x1="91" y1="42" x2="101" y2="46" stroke="#f59e0b" stroke-width="1.2" />
      `;
    }
    if (
      weaponKey === "pharm_titration_pipette" ||
      weaponKey === "student_pharm"
    ) {
      return `
        <line x1="72" y1="74" x2="94" y2="48" stroke="#047857" stroke-width="3" stroke-linecap="round" />
        <path d="M 90 52 L 96 40 L 102 44 L 94 56 Z" fill="rgba(16, 185, 129, 0.45)" stroke="#10b981" stroke-width="1.2" />
        <circle cx="98" cy="40" r="2.5" fill="#34d399" />
        <circle cx="103" cy="35" r="1.5" fill="#a7f3d0" />
      `;
    }
    if (
      weaponKey === "genetics_crispr_emitter" ||
      weaponKey === "student_genetics"
    ) {
      return `
        <line x1="72" y1="74" x2="92" y2="52" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round" />
        <circle cx="96" cy="46" r="8" fill="rgba(6, 182, 212, 0.2)" stroke="#06b6d4" stroke-width="1.5" />
        <path d="M 91 46 Q 96 40 101 46 Q 96 52 91 46" stroke="#22d3ee" stroke-width="1.5" fill="none" />
        <circle cx="96" cy="46" r="2" fill="#ffffff" />
      `;
    }
    if (weaponKey === "genetics_helix_blade") {
      return `
        <line x1="70" y1="75" x2="88" y2="57" stroke="#334155" stroke-width="4" stroke-linecap="round" />
        <path d="M 88 57 Q 96 45 104 43 Q 98 55 92 61 Z" fill="#0284c7" stroke="#38bdf8" stroke-width="1.2" />
        <circle cx="92" cy="55" r="2" fill="#a5f3fc" />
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
        <rect x="72" y="44" width="18" height="24" rx="3" fill="#0f172a" stroke="#06b6d4" stroke-width="1.4" transform="rotate(10 81 56)" />
        <rect x="74" y="46" width="14" height="18" rx="1.5" fill="rgba(6, 182, 212, 0.22)" stroke="#22d3ee" stroke-width="0.8" transform="rotate(10 81 56)" />
        <line x1="76" y1="50" x2="85" y2="50" stroke="#67e8f9" stroke-width="1" stroke-linecap="round" transform="rotate(10 81 56)" />
        <line x1="76" y1="54" x2="83" y2="54" stroke="#38bdf8" stroke-width="1" stroke-linecap="round" transform="rotate(10 81 56)" />
        <line x1="76" y1="58" x2="82" y2="58" stroke="#a5f3fc" stroke-width="1" stroke-linecap="round" transform="rotate(10 81 56)" />
        <circle cx="81" cy="65" r="1.5" fill="#22d3ee" transform="rotate(10 81 56)" />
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
        <line x1="72" y1="72" x2="84" y2="58" stroke="#78350f" stroke-width="2.5" stroke-linecap="round" />
        <rect x="82" y="38" width="18" height="24" rx="2" fill="#0f172a" stroke="#eab308" stroke-width="1.5" transform="rotate(-10 91 50)" />
        <rect x="84" y="40" width="14" height="20" rx="1" fill="#1e293b" transform="rotate(-10 91 50)" />
        <line x1="88" y1="36" x2="94" y2="36" stroke="#ca8a04" stroke-width="2.5" stroke-linecap="round" transform="rotate(-10 91 50)" />
        <line x1="86" y1="44" x2="96" y2="44" stroke="#94a3b8" stroke-width="0.8" transform="rotate(-10 91 50)" />
        <line x1="86" y1="48" x2="96" y2="48" stroke="#94a3b8" stroke-width="0.8" transform="rotate(-10 91 50)" />
        <line x1="86" y1="52" x2="96" y2="52" stroke="#94a3b8" stroke-width="0.8" transform="rotate(-10 91 50)" />
        <line x1="91" y1="41" x2="91" y2="58" stroke="#ef4444" stroke-width="0.8" transform="rotate(-10 91 50)" />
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
        <line x1="74" y1="70" x2="86" y2="56" stroke="#92400e" stroke-width="2" stroke-linecap="round" />
        <rect x="83" y="38" width="18" height="25" rx="2" fill="#78350f" stroke="#b45309" stroke-width="1.2" transform="rotate(-8 92 50)" />
        <rect x="85" y="41" width="14" height="20" rx="1" fill="#fef3c7" transform="rotate(-8 92 50)" />
        <rect x="88" y="37" width="8" height="4" rx="1" fill="#94a3b8" stroke="#475569" stroke-width="0.8" transform="rotate(-8 92 50)" />
        <line x1="87" y1="45" x2="97" y2="45" stroke="#78350f" stroke-width="0.8" transform="rotate(-8 92 50)" />
        <line x1="87" y1="49" x2="97" y2="49" stroke="#78350f" stroke-width="0.8" transform="rotate(-8 92 50)" />
        <line x1="87" y1="53" x2="95" y2="53" stroke="#78350f" stroke-width="0.8" transform="rotate(-8 92 50)" />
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

    if (combatClass === "RANGED") {
      return `
        <line x1="72" y1="74" x2="94" y2="50" stroke="#334155" stroke-width="4" stroke-linecap="round" />
        <rect x="88" y="44" width="8" height="12" rx="1.5" fill="#0f172a" stroke="#06b6d4" stroke-width="1.2" transform="rotate(-30 92 50)" />
        <circle cx="96" cy="48" r="2.5" fill="#ef4444" />
        <line x1="96" y1="48" x2="105" y2="40" stroke="#ef4444" stroke-width="1.5" stroke-linecap="round" />
      `;
    }

    if (combatClass === "HYBRID") {
      return `
        <line x1="72" y1="74" x2="96" y2="48" stroke="#475569" stroke-width="3.5" stroke-linecap="round" />
        <circle cx="96" cy="48" r="4.5" fill="#a855f7" stroke="#c084fc" stroke-width="1.2" />
        <circle cx="96" cy="48" r="1.5" fill="#ffffff" />
      `;
    }

    return `
      <line x1="70" y1="75" x2="96" y2="48" stroke="#475569" stroke-width="4.5" stroke-linecap="round" />
      <rect x="88" y="38" width="14" height="12" rx="2" fill="#64748b" stroke="#334155" stroke-width="1.2" transform="rotate(-30 95 44)" />
      <line x1="90" y1="42" x2="100" y2="46" stroke="#94a3b8" stroke-width="1.5" />
    `;
  }

  static updateCharacterWeapon(containerEl, weaponKey, options = {}) {
    if (!containerEl) return;
    const weaponGroup = containerEl.querySelector(".char-weapon-visual");
    if (!weaponGroup) return;
    const svg = GeometryFactory.getWeaponSvg(weaponKey, options);
    weaponGroup.innerHTML = svg;
  }

  static STATUS_SVGS = {
    CAUTERIZE: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M 19 4 L 8 15 M 15 3 L 21 9 M 7 16 L 3 20 L 4 21 L 8 17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /><path d="M 12 14 L 14 18 L 10 19 L 12 22" stroke="#991b1b" stroke-width="1.5" stroke-linecap="round" /><circle cx="16" cy="8" r="1.5" fill="#f97316" /></svg>`,
    VOLATILE_COMBUSTION: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M 12 2 L 14 8 L 20 6 L 16 11 L 22 14 L 15 16 L 17 22 L 12 18 L 7 22 L 9 16 L 2 14 L 8 11 L 4 6 L 10 8 Z" fill="currentColor" opacity="0.85" /><circle cx="12" cy="12" r="3.5" fill="#f59e0b" /></svg>`,
    ACIDIC_PYRE: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M 6 19 C 6 21 8 22 12 22 C 16 22 18 21 18 19 L 19 14 L 5 14 Z" fill="currentColor" opacity="0.8" /><path d="M 12 3 C 13.5 6 10 8 12 12 C 14 8 10.5 6 12 3 Z" fill="#eab308" /><path d="M 8 14 C 8 10 10 9 10 7 C 7 10 7 13 8 14 Z" fill="#10b981" /><path d="M 16 14 C 16 10 14 9 14 7 C 17 10 17 13 16 14 Z" fill="#10b981" /></svg>`,
    HEMOTOXIN: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M 12 4 C 12 4 6 12 6 16 A 6 6 0 0 0 18 16 C 18 12 12 4 12 4 Z" fill="none" stroke="currentColor" stroke-width="1.5" /><line x1="8" y1="2" x2="11" y2="10" stroke="#dc2626" stroke-width="1.6" stroke-linecap="round" /><line x1="16" y1="2" x2="13" y2="10" stroke="#dc2626" stroke-width="1.6" stroke-linecap="round" /><circle cx="12" cy="15" r="2.5" fill="#7e22ce" /></svg>`,
    GANGRENE: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><polygon points="12,3 17,6 17,12 12,15 7,12 7,6" fill="none" stroke="currentColor" stroke-width="1.4" /><polygon points="17,12 22,15 22,21 17,24 12,21 12,15" fill="rgba(8, 145, 178, 0.3)" stroke="#0891b2" stroke-width="1.2" /><polygon points="7,12 12,15 12,21 7,24 2,21 2,15" fill="rgba(77, 124, 15, 0.3)" stroke="#4d7c0f" stroke-width="1.2" /><circle cx="12" cy="9" r="1.5" fill="#4d7c0f" /></svg>`,
    CYTOTOXIC_SHOCK: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 2" /><path d="M 12 6 L 13.5 10.5 L 18 12 L 13.5 13.5 L 12 18 L 10.5 13.5 L 6 12 L 10.5 10.5 Z" fill="#d946ef" /><circle cx="12" cy="12" r="2" fill="#14b8a6" /></svg>`,
    CATATONIA: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="1.8" /><path d="M 3 12 L 7 12 L 9 8 L 11 16 L 13 9 L 15 14 L 17 12 L 21 12" fill="none" stroke="#facc15" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /><circle cx="12" cy="12" r="2.2" fill="#c084fc" /></svg>`,
    BURN: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M 12 2 C 14 7 10 10 10 13 C 10 17 12 21 12 21 C 12 21 14 17 14 13 C 14 10 10 7 12 2 Z" fill="currentColor" opacity="0.9" /><path d="M 12 7 C 13.5 10 11.5 12 11.5 14 C 11.5 16.5 12 18.5 12 18.5 C 12 18.5 12.5 16.5 12.5 14 C 12.5 12 10.5 10 12 7 Z" fill="#fbbf24" /></svg>`,
    BLEED: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M 6 8 L 15 3 L 16 5 L 8 14 Z" fill="currentColor" opacity="0.85" /><path d="M 12 14 C 12 14 14 17 14 18.5 A 2 2 0 0 1 10 18.5 C 10 17 12 14 12 14 Z" fill="#f87171" /></svg>`,
    POISON: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M 10 10 L 10 6 L 14 6 L 14 10 L 18 16 C 18 20 15 22 12 22 C 9 22 6 20 6 16 Z" fill="rgba(16, 185, 129, 0.25)" stroke="currentColor" stroke-width="1.4" /><rect x="9" y="4" width="6" height="3" rx="1" fill="currentColor" /><circle cx="11" cy="15" r="1.5" fill="#22c55e" /><circle cx="14" cy="17" r="1" fill="#22c55e" /></svg>`,
    SEPSIS: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M 8 10 L 8 4 L 16 4 L 16 10 L 20 18 C 20 22 12 22 12 22 C 12 22 4 22 4 18 Z" fill="rgba(101, 163, 13, 0.3)" stroke="currentColor" stroke-width="1.3" /><line x1="7" y1="4" x2="17" y2="4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /><circle cx="10" cy="16" r="2" fill="#4c1d95" opacity="0.8" /><circle cx="14" cy="14" r="1.5" fill="#65a30d" /></svg>`,
    DISGRACED: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M 12 2 L 19 6 L 19 13 C 19 18 12 22 12 22 C 12 22 5 18 5 13 L 5 6 Z" fill="rgba(217, 119, 6, 0.18)" stroke="currentColor" stroke-width="1.4" /><path d="M 12 4 L 14 9 L 10 13 L 14 17 L 12 21" stroke="#475569" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" /><line x1="8" y1="9" x2="16" y2="15" stroke="#475569" stroke-width="1.5" stroke-linecap="round" /></svg>`,
    SLOW: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="1.5" /><line x1="12" y1="12" x2="12" y2="6" stroke="#bae6fd" stroke-width="1.5" stroke-linecap="round" /><line x1="12" y1="12" x2="16" y2="12" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" /><circle cx="12" cy="12" r="1.5" fill="#bae6fd" /></svg>`,
    WEAK: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M 11 22 L 11 12 L 7 12 L 7 10 L 13 10 L 13 12" fill="currentColor" /><path d="M 13 10 L 13 4 L 8 2 L 11 4 L 11 10" fill="currentColor" /><line x1="13" y1="8" x2="18" y2="5" stroke="#64748b" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2 1.5" /><line x1="11.5" y1="7" x2="14.5" y2="10" stroke="#64748b" stroke-width="1.2" stroke-linecap="round" /></svg>`,
    ARMOR_BREAK: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M 12 2 L 20 6 L 20 13 C 20 18 12 22 12 22 C 12 22 4 18 4 13 L 4 6 Z" fill="rgba(234, 88, 12, 0.2)" stroke="currentColor" stroke-width="1.4" /><path d="M 12 4 L 14 9 L 10 13 L 14 17 L 12 20" stroke="#94a3b8" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" /><line x1="7" y1="10" x2="11" y2="12" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round" /><line x1="17" y1="11" x2="13" y2="14" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round" /></svg>`,
    VULNERABLE: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 2" /><circle cx="12" cy="12" r="5" fill="none" stroke="#581c87" stroke-width="1.2" /><circle cx="12" cy="12" r="1.5" fill="currentColor" /><line x1="12" y1="2" x2="12" y2="6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" /><line x1="12" y1="18" x2="12" y2="22" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" /><line x1="2" y1="12" x2="6" y2="12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" /><line x1="18" y1="12" x2="22" y2="12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" /></svg>`,
    SLEEP: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M 4 18 C 2 12 6 7 6 7 C 3 10 4 18 4 18 Z" fill="currentColor" opacity="0.8" /><path d="M 3 16 C 1 10 6 5 6 5 A 8 8 0 0 0 3 16 Z" fill="currentColor" /><circle cx="5" cy="12" r="0.8" fill="#c4b5fd" /><text x="14" y="9" font-size="7" fill="#c4b5fd" font-weight="bold" font-family="sans-serif">Z</text><text x="17" y="13" font-size="5.5" fill="currentColor" font-family="sans-serif">z</text></svg>`,
    STUN: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="0.8" stroke-dasharray="2 3" opacity="0.4" /><polygon points="12,4 13,6.5 11,6.5" fill="currentColor" /><polygon points="20,12 17.5,13 17.5,11" fill="currentColor" /><polygon points="4,12 6.5,11 6.5,13" fill="currentColor" /><path d="M 13 8 L 10 13 L 13 13 L 11 18" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none" /></svg>`,
    GRIEVOUS_WOUNDS: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" /><line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" /><circle cx="12" cy="12" r="4.5" fill="none" stroke="#7f1d1d" stroke-width="1.4" stroke-dasharray="2 2" /></svg>`,
    SHIELD: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M 12 2 L 20 6 L 20 13 C 20 18 12 22 12 22 C 12 22 4 18 4 13 L 4 6 Z" fill="rgba(2, 132, 199, 0.25)" stroke="currentColor" stroke-width="1.6" /><path d="M 12 5 L 17 8 L 17 13 C 17 16.5 12 19 12 19 C 12 19 7 16.5 7 13 L 7 8 Z" fill="none" stroke="#38bdf8" stroke-width="1" opacity="0.7" /></svg>`,
    HASTE: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M 4 15 C 8 15 14 12 18 6 C 14 10 9 11 4 11 Z" fill="currentColor" /><path d="M 6 18 C 10 18 16 15 20 9 C 16 13 11 14 6 14 Z" fill="#2dd4bf" opacity="0.8" /><path d="M 8 21 C 12 21 17 19 21 13 C 18 16 13 17 8 17 Z" fill="#2dd4bf" opacity="0.6" /></svg>`,
    EMPOWER: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M 12 2 L 15 8 L 12 6.5 L 9 8 Z" fill="currentColor" /><line x1="12" y1="6.5" x2="12" y2="18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" /><line x1="8" y1="18" x2="16" y2="18" stroke="#fda4af" stroke-width="2" stroke-linecap="round" /><circle cx="12" cy="7" r="4.5" fill="none" stroke="#fda4af" stroke-width="1" opacity="0.6" /></svg>`,
    FORTIFY: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M 12 2 L 20 5 L 20 12 C 20 17 12 21 12 21 C 12 21 4 17 4 12 L 4 5 Z" fill="rgba(37, 99, 235, 0.25)" stroke="currentColor" stroke-width="1.5" /><path d="M 8 10 L 16 10 M 12 6 L 12 16" stroke="#93c5fd" stroke-width="1.6" stroke-linecap="round" /></svg>`,
    WARD: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="rgba(147, 51, 234, 0.25)" stroke="currentColor" stroke-width="1.5" /><circle cx="12" cy="12" r="4" fill="none" stroke="#c084fc" stroke-width="1.2" stroke-dasharray="2 2" /><path d="M 12 8 L 12 16 M 8 12 L 16 12" stroke="#c084fc" stroke-width="1.2" stroke-linecap="round" /></svg>`,
    PIERCE: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M 19 5 L 5 19" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" /><polygon points="19,5 13,6 18,11" fill="currentColor" /><line x1="15" y1="9" x2="21" y2="3" stroke="#fef08a" stroke-width="1.5" stroke-linecap="round" /></svg>`,
  };

  static getStatusSvg(type, size = 24) {
    const normKey = (type || "").toUpperCase().replace(/\s+/g, "_");
    const rawSvg =
      GeometryFactory.STATUS_SVGS[normKey] ||
      GeometryFactory.STATUS_SVGS.DISGRACED ||
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" fill="#64748b" /></svg>`;
    return rawSvg
      .replace(/width="24"/g, `width="${size}"`)
      .replace(/height="24"/g, `height="${size}"`);
  }

  static renderStatusSvg(type, size = 24) {
    return GeometryFactory.getStatusSvg(type, size);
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
            <animate attributeName="opacity" dur="0.5s" values="0.5;0" fill="freeze" />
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
      SEPSIS: `<svg width="${s}" height="${s}" viewBox="0 0 120 120" class="dot-burst-svg dot-burst-sepsis">
        <g opacity="0.85">
          <circle cx="60" cy="60" r="5" fill="rgba(16, 185, 129, 0.6)">
            <animate attributeName="r" dur="0.5s" values="5;35" fill="freeze" />
            <animate attributeName="opacity" dur="0.7s" values="0.7;0" fill="freeze" />
          </circle>
          <circle cx="45" cy="45" r="3.5" fill="#34d399" opacity="0">
            <animate attributeName="cy" dur="0.5s" values="55;28" fill="freeze" />
            <animate attributeName="opacity" dur="0.5s" values="0.8;0" fill="freeze" />
          </circle>
          <circle cx="75" cy="50" r="3" fill="#10b981" opacity="0">
            <animate attributeName="cy" dur="0.55s" values="58;32" fill="freeze" />
            <animate attributeName="opacity" dur="0.7s" values="0.7;0" fill="freeze" />
          </circle>
          <circle cx="55" cy="40" r="2.5" fill="#6ee7b7" opacity="0">
            <animate attributeName="cy" dur="0.45s" values="50;22" fill="freeze" />
            <animate attributeName="opacity" dur="0.45s" values="0.6;0" fill="freeze" />
          </circle>
        </g>
      </svg>`,
    };
    return dotBursts[type] || "";
  }

  static getAttackImpactSvg(
    major = "CRAMMER",
    isCrit = false,
    isMelee = false,
    options = {},
  ) {
    const s = options.size || (isCrit ? 140 : 100);
    const m = String(major || "CRAMMER").toUpperCase();
    const strokeWidth = isCrit ? 4 : 2.5;

    let innerContent = "";
    if (m === "CS") {
      innerContent = `<rect x="25" y="25" width="50" height="50" rx="4" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="${strokeWidth}" />
        <line x1="35" y1="40" x2="65" y2="40" stroke="#38bdf8" stroke-width="2" />
        <line x1="35" y1="50" x2="55" y2="50" stroke="#818cf8" stroke-width="2" />
        <line x1="35" y1="60" x2="65" y2="60" stroke="#38bdf8" stroke-width="2" />
        <circle cx="65" cy="50" r="3" fill="#38bdf8" />`;
    } else if (m === "ENG") {
      innerContent = `<circle cx="50" cy="50" r="34" fill="none" stroke="#f97316" stroke-width="${strokeWidth}" stroke-dasharray="12 6" />
        <circle cx="50" cy="50" r="20" fill="rgba(249,115,22,0.25)" stroke="#ea580c" stroke-width="2" />
        <circle cx="50" cy="50" r="8" fill="#facc15" />`;
    } else if (m === "ACCT") {
      innerContent = `<rect x="26" y="20" width="48" height="60" rx="3" fill="rgba(52,211,153,0.18)" stroke="#34d399" stroke-width="${strokeWidth}" />
        <line x1="26" y1="36" x2="74" y2="36" stroke="#34d399" stroke-width="2" />
        <line x1="50" y1="36" x2="50" y2="80" stroke="#34d399" stroke-width="1.5" stroke-dasharray="3 3" />
        <circle cx="38" cy="48" r="4" fill="#fbbf24" />
        <circle cx="62" cy="62" r="4" fill="#34d399" />`;
    } else if (m === "PHYS") {
      innerContent = `<ellipse cx="50" cy="50" rx="42" ry="16" fill="none" stroke="#c084fc" stroke-width="${strokeWidth}" transform="rotate(-30 50 50)" />
        <ellipse cx="50" cy="50" rx="42" ry="16" fill="none" stroke="#7c3aed" stroke-width="${strokeWidth}" transform="rotate(30 50 50)" />
        <circle cx="50" cy="50" r="9" fill="#c084fc" />
        <circle cx="50" cy="50" r="4" fill="#ffffff" />`;
    } else if (m === "MED") {
      innerContent = `<circle cx="40" cy="50" r="22" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="${strokeWidth}" />
        <circle cx="60" cy="50" r="22" fill="rgba(244,63,94,0.2)" stroke="#f43f5e" stroke-width="${strokeWidth}" />
        <line x1="50" y1="35" x2="50" y2="65" stroke="#ffffff" stroke-width="3" stroke-linecap="round" />
        <line x1="35" y1="50" x2="65" y2="50" stroke="#ffffff" stroke-width="3" stroke-linecap="round" />`;
    } else if (m === "ARCH") {
      innerContent = `<polygon points="50,18 82,36 82,72 50,90 18,72 18,36" fill="rgba(34,211,238,0.18)" stroke="#22d3ee" stroke-width="${strokeWidth}" />
        <line x1="50" y1="18" x2="50" y2="90" stroke="#0891b2" stroke-width="1.5" />
        <line x1="18" y1="36" x2="82" y2="72" stroke="#0891b2" stroke-width="1.5" />
        <line x1="18" y1="72" x2="82" y2="36" stroke="#0891b2" stroke-width="1.5" />`;
    } else if (m === "PHIL") {
      innerContent = `<circle cx="50" cy="50" r="34" fill="rgba(254,240,138,0.15)" stroke="#ca8a04" stroke-width="${strokeWidth}" stroke-dasharray="6 4" />
        <path d="M50 26 C62 26 70 34 66 44 C62 52 50 56 50 66" fill="none" stroke="#facc15" stroke-width="${strokeWidth + 1}" stroke-linecap="round" />
        <circle cx="50" cy="76" r="3.5" fill="#facc15" />`;
    } else if (m === "CHEM") {
      innerContent = `<polygon points="50,18 78,34 78,66 50,82 22,66 22,34" fill="rgba(74,222,128,0.2)" stroke="#4ade80" stroke-width="${strokeWidth}" />
        <circle cx="50" cy="50" r="16" fill="none" stroke="#15803d" stroke-width="2" />
        <circle cx="44" cy="46" r="3" fill="#86efac" />
        <circle cx="56" cy="54" r="4" fill="#4ade80" />`;
    } else if (m === "CIVIL") {
      innerContent = `<rect x="18" y="44" width="64" height="12" rx="2" fill="#f97316" stroke="#ea580c" stroke-width="1.5" />
        <rect x="44" y="18" width="12" height="64" rx="2" fill="#f97316" stroke="#ea580c" stroke-width="1.5" />
        <circle cx="50" cy="50" r="28" fill="none" stroke="#facc15" stroke-width="${strokeWidth}" stroke-dasharray="8 6" />`;
    } else if (m === "CRIM") {
      innerContent = `<path d="M18 72 A40 40 0 0 1 82 28" fill="none" stroke="#3b82f6" stroke-width="${strokeWidth + 3}" stroke-linecap="round" />
        <circle cx="34" cy="46" r="12" fill="none" stroke="#93c5fd" stroke-width="3" />
        <circle cx="66" cy="54" r="12" fill="none" stroke="#93c5fd" stroke-width="3" />
        <line x1="46" y1="48" x2="54" y2="52" stroke="#ffffff" stroke-width="3" />`;
    } else if (m === "KINES") {
      innerContent = `<circle cx="50" cy="50" r="36" fill="none" stroke="#ef4444" stroke-width="${strokeWidth}" />
        <circle cx="50" cy="50" r="22" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="8 5" />
        <path d="M30 45 L50 25 L70 45 M30 65 L50 45 L70 65" fill="none" stroke="#f87171" stroke-width="3" stroke-linecap="round" />`;
    } else if (m === "CHEF") {
      innerContent = `<ellipse cx="48" cy="52" rx="30" ry="24" fill="rgba(234,88,12,0.25)" stroke="#ea580c" stroke-width="${strokeWidth}" />
        <line x1="72" y1="62" x2="88" y2="76" stroke="#ea580c" stroke-width="6" stroke-linecap="round" />
        <path d="M42 42 Q48 30 54 42 Q60 30 66 42" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" />`;
    } else if (m === "ARCHAE") {
      innerContent = `<path d="M22 78 L46 54 L54 62 L78 28" fill="none" stroke="#d97706" stroke-width="${strokeWidth + 2}" stroke-linecap="round" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="4 6" />
        <path d="M38 52 A12 12 0 1 1 50 64 A6 6 0 1 1 48 58" fill="none" stroke="#f59e0b" stroke-width="2.5" />`;
    } else if (m === "FINE_ARTS") {
      innerContent = `<polygon points="50,16 78,36 68,78 32,78 22,36" fill="rgba(217,70,239,0.2)" stroke="#d946ef" stroke-width="${strokeWidth}" />
        <line x1="50" y1="16" x2="50" y2="78" stroke="#f0abfc" stroke-width="1.5" />
        <line x1="22" y1="36" x2="78" y2="36" stroke="#f0abfc" stroke-width="1.5" />
        <polygon points="50,28 64,52 36,52" fill="rgba(192,38,211,0.35)" />`;
    } else if (m === "DENT") {
      innerContent = `<circle cx="50" cy="50" r="28" fill="none" stroke="#06b6d4" stroke-width="${strokeWidth}" stroke-dasharray="6 4" />
        <circle cx="50" cy="50" r="14" fill="rgba(6,182,212,0.25)" stroke="#14b8a6" stroke-width="2" />
        <line x1="26" y1="50" x2="74" y2="50" stroke="#2dd4bf" stroke-width="2.5" />
        <line x1="50" y1="26" x2="50" y2="74" stroke="#2dd4bf" stroke-width="2.5" />`;
    } else if (m === "AGRI") {
      innerContent = `<path d="M26 26 Q64 22 74 54 Q48 64 26 26 Z" fill="rgba(34,197,94,0.25)" stroke="#22c55e" stroke-width="${strokeWidth}" />
        <circle cx="50" cy="50" r="32" fill="none" stroke="#16a34a" stroke-width="2" stroke-dasharray="10 5" />
        <path d="M44 68 C52 56 60 52 70 48" fill="none" stroke="#86efac" stroke-width="3" stroke-linecap="round" />`;
    } else if (m === "GEO") {
      innerContent = `<polygon points="32,82 40,42 50,30 60,42 68,82" fill="rgba(217,119,6,0.3)" stroke="#d97706" stroke-width="${strokeWidth}" />
        <polygon points="20,82 28,52 36,44 42,54 44,82" fill="rgba(120,53,15,0.4)" stroke="#b45309" stroke-width="2" />
        <line x1="16" y1="82" x2="84" y2="82" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" />`;
    } else if (m === "BIOCHEM") {
      if (isMelee) {
        innerContent = `<path d="M24 76 C46 64 62 44 76 24 L80 28 C64 48 48 68 28 80 Z" fill="#10b981" stroke="#059669" stroke-width="1.5" />
          <circle cx="68" cy="32" r="5" fill="#f43f5e" />`;
      } else {
        innerContent = `<circle cx="50" cy="50" r="30" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="${strokeWidth}" stroke-dasharray="8 5" />
          <circle cx="44" cy="46" r="6" fill="#34d399" />
          <circle cx="58" cy="54" r="8" fill="#f43f5e" />`;
      }
    } else if (m === "DATA_SCI") {
      if (isMelee) {
        innerContent = `<rect x="24" y="34" width="52" height="32" rx="4" fill="rgba(2,132,199,0.3)" stroke="#0284c7" stroke-width="${strokeWidth}" />
          <line x1="36" y1="34" x2="36" y2="66" stroke="#38bdf8" stroke-width="2" />
          <line x1="50" y1="34" x2="50" y2="66" stroke="#38bdf8" stroke-width="2" />
          <line x1="64" y1="34" x2="64" y2="66" stroke="#38bdf8" stroke-width="2" />`;
      } else {
        innerContent = `<circle cx="34" cy="36" r="6" fill="#38bdf8" />
          <circle cx="34" cy="64" r="6" fill="#38bdf8" />
          <circle cx="66" cy="50" r="8" fill="#0284c7" />
          <line x1="34" y1="36" x2="66" y2="50" stroke="#818cf8" stroke-width="2" />
          <line x1="34" y1="64" x2="66" y2="50" stroke="#818cf8" stroke-width="2" />`;
      }
    } else if (m === "ROBOTICS") {
      if (isMelee) {
        innerContent = `<path d="M30 30 C45 42 45 58 30 70 M70 30 C55 42 55 58 70 70" fill="none" stroke="#2563eb" stroke-width="${strokeWidth + 2}" stroke-linecap="round" />
          <circle cx="50" cy="50" r="10" fill="#1d4ed8" />`;
      } else {
        innerContent = `<circle cx="50" cy="50" r="32" fill="none" stroke="#3b82f6" stroke-width="${strokeWidth}" stroke-dasharray="10 4" />
          <path d="M50 24 L56 42 L44 48 L54 66" fill="none" stroke="#60a5fa" stroke-width="3" stroke-linecap="round" />`;
      }
    } else if (m === "ASTRO") {
      if (isMelee) {
        innerContent = `<path d="M25 75 A45 45 0 0 1 75 25" fill="none" stroke="#6366f1" stroke-width="${strokeWidth + 2}" />
          <line x1="75" y1="25" x2="50" y2="50" stroke="#818cf8" stroke-width="2" />
          <circle cx="50" cy="50" r="4" fill="#ffffff" />`;
      } else {
        innerContent = `<polygon points="50,15 54,42 82,42 58,54 68,80 50,62 32,80 42,54 18,42 46,42" fill="rgba(99,102,241,0.25)" stroke="#6366f1" stroke-width="2" />
          <circle cx="50" cy="50" r="34" fill="none" stroke="#a5b4fc" stroke-width="1.5" stroke-dasharray="4 6" />`;
      }
    } else if (m === "NEURO") {
      if (isMelee) {
        innerContent = `<line x1="25" y1="75" x2="75" y2="25" stroke="#8b5cf6" stroke-width="${strokeWidth + 2}" stroke-linecap="round" />
          <circle cx="75" cy="25" r="7" fill="#7c3aed" />
          <circle cx="75" cy="25" r="3" fill="#ffffff" />`;
      } else {
        innerContent = `<path d="M20 50 Q35 25 50 50 T80 50" fill="none" stroke="#8b5cf6" stroke-width="${strokeWidth + 1}" stroke-linecap="round" />
          <circle cx="35" cy="38" r="4" fill="#c084fc" />
          <circle cx="65" cy="62" r="4" fill="#c084fc" />`;
      }
    } else if (m === "MATERIALS") {
      if (isMelee) {
        innerContent = `<polygon points="25,72 40,32 60,32 75,72" fill="rgba(100,116,139,0.4)" stroke="#475569" stroke-width="${strokeWidth}" />
          <line x1="20" y1="72" x2="80" y2="72" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" />
          <circle cx="50" cy="50" r="6" fill="#cbd5e1" />`;
      } else {
        innerContent = `<polygon points="50,20 62,70 50,64 38,70" fill="rgba(100,116,139,0.3)" stroke="#64748b" stroke-width="${strokeWidth}" />
          <line x1="50" y1="15" x2="50" y2="85" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4" />`;
      }
    } else if (m === "CYBER") {
      if (isMelee) {
        innerContent = `<path d="M30 75 L65 35 L75 40 L40 80 Z" fill="#22c55e" stroke="#15803d" stroke-width="2" />
          <line x1="25" y1="70" x2="70" y2="25" stroke="#4ade80" stroke-width="1.5" stroke-dasharray="4 3" />`;
      } else {
        innerContent = `<rect x="22" y="26" width="56" height="48" rx="4" fill="rgba(34,197,94,0.15)" stroke="#22c55e" stroke-width="${strokeWidth}" />
          <path d="M32 46 L40 50 L32 54" fill="none" stroke="#4ade80" stroke-width="2.5" stroke-linecap="round" />
          <line x1="46" y1="54" x2="58" y2="54" stroke="#4ade80" stroke-width="2.5" stroke-linecap="round" />`;
      }
    } else if (m === "FORENSICS") {
      if (isMelee) {
        innerContent = `<path d="M26 74 C44 60 58 44 74 26 L78 30 C62 48 48 64 30 78 Z" fill="#a855f7" stroke="#9333ea" stroke-width="1.5" />
          <circle cx="76" cy="28" r="4" fill="#e9d5ff" />`;
      } else {
        innerContent = `<ellipse cx="50" cy="50" rx="28" ry="34" fill="none" stroke="#a855f7" stroke-width="${strokeWidth}" />
          <ellipse cx="50" cy="50" rx="18" ry="24" fill="none" stroke="#c084fc" stroke-width="2" stroke-dasharray="6 4" />
          <ellipse cx="50" cy="50" rx="8" ry="12" fill="none" stroke="#e9d5ff" stroke-width="1.5" />`;
      }
    } else if (m === "QUANT") {
      if (isMelee) {
        innerContent = `<polygon points="26,65 38,38 72,38 64,65" fill="rgba(234,179,8,0.4)" stroke="#eab308" stroke-width="${strokeWidth}" />
          <polygon points="38,38 48,25 82,25 72,38" fill="rgba(250,204,21,0.5)" stroke="#ca8a04" stroke-width="1.5" />
          <polygon points="64,65 72,38 82,25 74,52" fill="rgba(202,138,4,0.4)" stroke="#ca8a04" stroke-width="1.5" />`;
      } else {
        innerContent = `<rect x="30" y="35" width="12" height="30" fill="#22c55e" />
          <line x1="36" y1="22" x2="36" y2="78" stroke="#22c55e" stroke-width="2" />
          <rect x="58" y="28" width="12" height="34" fill="#ef4444" />
          <line x1="64" y1="18" x2="64" y2="72" stroke="#ef4444" stroke-width="2" />`;
      }
    } else if (m === "LAW") {
      innerContent = `<path d="M25 45 L75 45 M35 45 L25 70 L45 70 Z M65 45 L55 70 L75 70 Z M50 25 L50 75" fill="rgba(245,158,11,0.25)" stroke="#f59e0b" stroke-width="${strokeWidth}" />
        <circle cx="50" cy="25" r="4" fill="#fbbf24" />`;
    } else if (m === "PHARM") {
      innerContent = `<circle cx="50" cy="50" r="30" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="${strokeWidth}" stroke-dasharray="6 4" />
        <ellipse cx="50" cy="50" rx="20" ry="10" fill="rgba(52,211,153,0.3)" stroke="#34d399" stroke-width="2" transform="rotate(-45 50 50)" />
        <line x1="43" y1="43" x2="57" y2="57" stroke="#ffffff" stroke-width="2" />`;
    } else if (m === "GENETICS") {
      if (isMelee) {
        innerContent = `<path d="M26 74 C44 56 56 44 74 26 L78 30 C60 48 48 60 30 78 Z" fill="#0284c7" stroke="#38bdf8" stroke-width="1.5" />
          <circle cx="76" cy="28" r="4" fill="#a5f3fc" />`;
      } else {
        innerContent = `<path d="M30 25 Q50 50 70 25 M30 50 Q50 75 70 50 M30 75 Q50 100 70 75" fill="none" stroke="#06b6d4" stroke-width="${strokeWidth}" stroke-linecap="round" />
          <line x1="38" y1="34" x2="62" y2="34" stroke="#22d3ee" stroke-width="2" />
          <line x1="38" y1="59" x2="62" y2="59" stroke="#22d3ee" stroke-width="2" />`;
      }
    } else {
      innerContent = `<polygon points="50,15 62,38 88,38 66,54 74,80 50,64 26,80 34,54 12,38 38,38" fill="none" stroke="#facc15" stroke-width="${strokeWidth}" />
        <circle cx="50" cy="50" r="12" fill="rgba(250,204,21,0.3)" stroke="#eab308" stroke-width="2" />`;
    }

    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" class="major-impact-svg major-impact-${m.toLowerCase()}">
      <g style="transform-origin: center;">
        ${innerContent}
      </g>
    </svg>`;
  }

  static getSignatureParticleSvg(major = "CRAMMER", options = {}) {
    const s = options.size || 24;
    const m = String(major || "CRAMMER").toUpperCase();
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" class="major-particle-svg particle-${m.toLowerCase()}">
      <circle cx="12" cy="12" r="8" fill="currentColor" opacity="0.85" />
    </svg>`;
  }

  static renderTensorPierceSvg(options = {}) {
    const s = options.size || 140;
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" class="boss-vfx-svg boss-vfx-tensor-pierce">
      <defs>
        <linearGradient id="tensorBeamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="1" />
          <stop offset="50%" stop-color="#818cf8" stop-opacity="0.8" />
          <stop offset="100%" stop-color="#c084fc" stop-opacity="0.2" />
        </linearGradient>
      </defs>
      <polygon points="50,5 60,40 95,50 60,60 50,95 40,60 5,50 40,40" fill="url(#tensorBeamGrad)" stroke="#38bdf8" stroke-width="1.5" />
      <polygon points="50,22 57,44 78,50 57,56 50,78 43,56 22,50 43,44" fill="rgba(255,255,255,0.7)" />
      <line x1="10" y1="10" x2="90" y2="90" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="3 3" />
      <line x1="90" y1="10" x2="10" y2="90" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="3 3" />
      <circle cx="50" cy="50" r="8" fill="#ffffff" />
    </svg>`;
  }

  static renderRelativisticDistortionSvg(options = {}) {
    const s = options.size || 160;
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" class="boss-vfx-svg boss-vfx-relativistic-distortion">
      <ellipse cx="50" cy="50" rx="44" ry="18" fill="none" stroke="#818cf8" stroke-width="1.5" stroke-dasharray="4 3" transform="rotate(-25 50 50)" />
      <ellipse cx="50" cy="50" rx="34" ry="14" fill="none" stroke="#a78bfa" stroke-width="1.5" transform="rotate(15 50 50)" />
      <ellipse cx="50" cy="50" rx="22" ry="9" fill="none" stroke="#c084fc" stroke-width="2" transform="rotate(-10 50 50)" />
      <circle cx="50" cy="50" r="12" fill="rgba(99,102,241,0.25)" stroke="#6366f1" stroke-width="2" />
      <circle cx="50" cy="50" r="4" fill="#ffffff" />
    </svg>`;
  }

  static renderBrownianShearSvg(options = {}) {
    const s = options.size || 140;
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" class="boss-vfx-svg boss-vfx-brownian-shear">
      <polyline points="15,25 38,62 55,30 82,75 92,45" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="15" cy="25" r="4" fill="#fbbf24" />
      <circle cx="38" cy="62" r="5" fill="#f59e0b" />
      <circle cx="55" cy="30" r="4" fill="#fbbf24" />
      <circle cx="82" cy="75" r="6" fill="#ef4444" />
      <circle cx="92" cy="45" r="3" fill="#fbbf24" />
      <line x1="25" y1="70" x2="75" y2="20" stroke="rgba(245,158,11,0.4)" stroke-width="1.5" stroke-dasharray="2 4" />
    </svg>`;
  }

  static renderSingularityAccretionSvg(options = {}) {
    const s = options.size || 220;
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" class="boss-vfx-svg boss-vfx-singularity-accretion">
      <defs>
        <radialGradient id="singularityGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#000000" stop-opacity="1" />
          <stop offset="40%" stop-color="#1e1b4b" stop-opacity="0.9" />
          <stop offset="70%" stop-color="#f59e0b" stop-opacity="0.7" />
          <stop offset="90%" stop-color="#ef4444" stop-opacity="0.4" />
          <stop offset="100%" stop-color="#000000" stop-opacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#singularityGlow)" />
      <ellipse cx="50" cy="50" rx="44" ry="16" fill="none" stroke="#f59e0b" stroke-width="3" transform="rotate(-15 50 50)" opacity="0.85" />
      <ellipse cx="50" cy="50" rx="38" ry="11" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="8 4" transform="rotate(-15 50 50)" />
      <circle cx="50" cy="50" r="18" fill="#030712" stroke="#fbbf24" stroke-width="2" />
      <circle cx="50" cy="50" r="14" fill="#000000" />
    </svg>`;
  }

  static renderBitwiseScanlineSvg(options = {}) {
    const s = options.size || 150;
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" class="boss-vfx-svg boss-vfx-bitwise-scanline">
      <rect x="5" y="15" width="90" height="70" rx="4" fill="rgba(15,23,42,0.7)" stroke="#22c55e" stroke-width="1.5" />
      <line x1="5" y1="35" x2="95" y2="35" stroke="rgba(34,197,94,0.4)" stroke-width="1" />
      <line x1="5" y1="55" x2="95" y2="55" stroke="rgba(34,197,94,0.4)" stroke-width="1" />
      <line x1="5" y1="75" x2="95" y2="75" stroke="rgba(34,197,94,0.4)" stroke-width="1" />
      <text x="12" y="30" fill="#22c55e" font-family="monospace" font-size="9" letter-spacing="2">01101001</text>
      <text x="12" y="50" fill="#4ade80" font-family="monospace" font-size="9" letter-spacing="2">11010010</text>
      <text x="12" y="70" fill="#86efac" font-family="monospace" font-size="9" letter-spacing="2">&gt;&gt; 0x04 SHIFT</text>
      <rect x="5" y="44" width="90" height="12" fill="rgba(34,197,94,0.2)" />
    </svg>`;
  }

  static renderRegisterOverwriteSvg(options = {}) {
    const s = options.size || 150;
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" class="boss-vfx-svg boss-vfx-register-overwrite">
      <rect x="10" y="15" width="80" height="70" rx="3" fill="rgba(15,23,42,0.85)" stroke="#ef4444" stroke-width="2" />
      <rect x="15" y="22" width="22" height="18" fill="#ef4444" opacity="0.3" stroke="#f87171" stroke-width="1" />
      <rect x="40" y="22" width="22" height="18" fill="#0f172a" stroke="#64748b" stroke-width="1" />
      <rect x="65" y="22" width="20" height="18" fill="#ef4444" opacity="0.6" stroke="#f87171" stroke-width="1" />
      <rect x="15" y="44" width="22" height="18" fill="#0f172a" stroke="#64748b" stroke-width="1" />
      <rect x="40" y="44" width="22" height="18" fill="#ef4444" opacity="0.8" stroke="#f87171" stroke-width="1" />
      <rect x="65" y="44" width="20" height="18" fill="#0f172a" stroke="#64748b" stroke-width="1" />
      <text x="18" y="34" fill="#ffffff" font-family="monospace" font-size="8">FF</text>
      <text x="44" y="34" fill="#94a3b8" font-family="monospace" font-size="8">00</text>
      <text x="68" y="34" fill="#ffffff" font-family="monospace" font-size="8">E2</text>
      <text x="44" y="56" fill="#ffffff" font-family="monospace" font-size="8">CR</text>
      <line x1="10" y1="72" x2="90" y2="72" stroke="#ef4444" stroke-width="1" />
      <text x="14" y="80" fill="#f87171" font-family="monospace" font-size="7">SEGFAULT_OVERFLOW</text>
    </svg>`;
  }

  static renderParityCheckReticleSvg(options = {}) {
    const s = options.size || 150;
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" class="boss-vfx-svg boss-vfx-parity-check">
      <circle cx="50" cy="50" r="42" fill="none" stroke="#06b6d4" stroke-width="1.5" stroke-dasharray="6 3" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="#22d3ee" stroke-width="2" />
      <line x1="50" y1="6" x2="50" y2="24" stroke="#06b6d4" stroke-width="2" />
      <line x1="50" y1="76" x2="50" y2="94" stroke="#06b6d4" stroke-width="2" />
      <line x1="6" y1="50" x2="24" y2="50" stroke="#06b6d4" stroke-width="2" />
      <line x1="76" y1="50" x2="94" y2="50" stroke="#06b6d4" stroke-width="2" />
      <circle cx="50" cy="50" r="6" fill="#0891b2" />
      <circle cx="50" cy="50" r="2" fill="#ffffff" />
      <text x="36" y="46" fill="#67e8f9" font-family="monospace" font-size="7">PARITY: OK</text>
    </svg>`;
  }

  static renderHexTilesClusterSvg(options = {}) {
    const s = options.size || 160;
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" class="boss-vfx-svg boss-vfx-hex-tiles">
      <polygon points="50,15 65,24 65,41 50,50 35,41 35,24" fill="rgba(6,182,212,0.25)" stroke="#06b6d4" stroke-width="1.5" />
      <polygon points="76,30 91,39 91,56 76,65 61,56 61,39" fill="rgba(16,185,129,0.25)" stroke="#10b981" stroke-width="1.5" />
      <polygon points="24,30 39,39 39,56 24,65 9,56 9,39" fill="rgba(59,130,246,0.25)" stroke="#3b82f6" stroke-width="1.5" />
      <polygon points="50,55 65,64 65,81 50,90 35,81 35,64" fill="rgba(168,85,247,0.25)" stroke="#a855f7" stroke-width="1.5" />
      <text x="44" y="34" fill="#ffffff" font-family="monospace" font-size="6">0x00</text>
      <text x="70" y="49" fill="#ffffff" font-family="monospace" font-size="6">0x1F</text>
      <text x="18" y="49" fill="#ffffff" font-family="monospace" font-size="6">0x8A</text>
      <text x="44" y="74" fill="#ffffff" font-family="monospace" font-size="6">0xFF</text>
    </svg>`;
  }

  static renderHexMemoryDumpSvg(options = {}) {
    const s = options.size || 180;
    return `<svg width="${s}" height="${s}" viewBox="0 0 120 120" class="boss-vfx-svg boss-vfx-hex-memory-dump">
      <rect x="5" y="5" width="110" height="110" rx="4" fill="rgba(3,7,18,0.9)" stroke="#ef4444" stroke-width="1.5" />
      <text x="10" y="20" fill="#f87171" font-family="monospace" font-size="7">0x0000: 48 65 78 44 75 6d 70 21</text>
      <text x="10" y="35" fill="#fca5a5" font-family="monospace" font-size="7">0x0008: 54 55 52 49 4e 47 5f 48</text>
      <text x="10" y="50" fill="#ef4444" font-family="monospace" font-size="7">0x0010: 41 4c 54 49 4e 47 5f 53</text>
      <text x="10" y="65" fill="#f87171" font-family="monospace" font-size="7">0x0018: 54 41 54 45 5f 43 41 53</text>
      <text x="10" y="80" fill="#fca5a5" font-family="monospace" font-size="7">0x0020: 43 41 44 45 5f 4f 56 46</text>
      <text x="10" y="95" fill="#ef4444" font-family="monospace" font-size="7">0x0028: FF FF FF FF 00 00 00 00</text>
      <rect x="8" y="102" width="104" height="10" fill="#ef4444" />
      <text x="12" y="110" fill="#000000" font-family="monospace" font-size="7" font-weight="bold">HALTING STATE CASCADE</text>
    </svg>`;
  }

  static getMajorSvg(majorId, options = {}) {
    let key = (majorId || "CRAM").toString().toUpperCase();
    if (key === "CRAMMER") key = "CRAM";
    const className =
      options.className !== undefined ? options.className : "major-icon-svg";
    const width = options.width || 24;
    const height = options.height || 24;
    const stroke = options.stroke || "currentColor";
    const strokeWidth =
      options.strokeWidth !== undefined ? options.strokeWidth : 2;
    const inner =
      (this.MAJOR_SVGS && this.MAJOR_SVGS[key]) ||
      (this.MAJOR_SVGS && this.MAJOR_SVGS["CRAM"]) ||
      "";
    return `<svg viewBox="0 0 24 24" width="${width}" height="${height}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" class="${className}">${inner}</svg>`;
  }

  static getNavSvg(navKey, options = {}) {
    const key = (navKey || "GEAR").toString().toUpperCase();
    const className =
      options.className !== undefined ? options.className : "nav-svg-icon";
    const width = options.width || 20;
    const height = options.height || 20;
    const stroke = options.stroke || "currentColor";
    const strokeWidth =
      options.strokeWidth !== undefined ? options.strokeWidth : 2;
    const inner =
      (this.NAV_SVGS && this.NAV_SVGS[key]) ||
      (this.NAV_SVGS && this.NAV_SVGS["GEAR"]) ||
      "";
    return `<svg viewBox="0 0 24 24" width="${width}" height="${height}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" class="${className}">${inner}</svg>`;
  }

  static getStatSvg(statKey, options = {}) {
    const key = (statKey || "HP").toString().toUpperCase();
    const className =
      options.className !== undefined ? options.className : "stat-rune-svg";
    const width = options.width || 20;
    const height = options.height || 20;
    const stroke = options.stroke || "currentColor";
    const strokeWidth =
      options.strokeWidth !== undefined ? options.strokeWidth : 2;
    const inner =
      (this.STAT_SVGS && this.STAT_SVGS[key]) ||
      (this.STAT_SVGS && this.STAT_SVGS["HP"]) ||
      "";
    return `<svg viewBox="0 0 24 24" width="${width}" height="${height}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" class="${className}">${inner}</svg>`;
  }

  static getIntentSvg(intentType, size = 14, options = {}) {
    const key = (intentType || "ATTACK").toString().toUpperCase();
    const width = options.width || size;
    const height = options.height || size;
    const stroke = options.stroke || "currentColor";
    const strokeWidth =
      options.strokeWidth !== undefined ? options.strokeWidth : 2;
    const className =
      options.className !== undefined ? options.className : "intent-glyph";
    const inner =
      (this.INTENT_SVGS && this.INTENT_SVGS[key]) ||
      (this.INTENT_SVGS && this.INTENT_SVGS["ATTACK"]) ||
      "";
    return `<svg viewBox="0 0 24 24" width="${width}" height="${height}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" class="${className}">${inner}</svg>`;
  }
}

GeometryFactory.MAJOR_SVGS = {
  CRAM: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path> <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" ></path>',
  CS: '<polyline points="4 17 10 11 4 5"></polyline> <line x1="12" y1="19" x2="20" y2="19"></line>',
  ENG: '<circle cx="12" cy="12" r="3"></circle> <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" ></path>',
  ACCT: '<line x1="18" y1="20" x2="18" y2="10"></line> <line x1="12" y1="20" x2="12" y2="4"></line> <line x1="6" y1="20" x2="6" y2="14"></line>',
  PHYS: '<circle cx="12" cy="12" r="2"></circle> <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" ></ellipse> <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)" ></ellipse>',
  MED: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" ></path>',
  ARCH: '<circle cx="12" cy="4" r="1.75"></circle> <path d="m5 21 6-15.5"></path> <path d="m19 21-6-15.5"></path> <line x1="7" y1="15" x2="17" y2="15"></line>',
  PHIL: '<path d="M8 2h8a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4Z" ></path> <line x1="8" y1="6" x2="16" y2="6"></line> <line x1="8" y1="10" x2="16" y2="10"></line> <line x1="8" y1="14" x2="12" y2="14"></line>',
  CHEM: '<path d="M10 2v7.31L4.15 19.3A2 2 0 0 0 5.86 22h12.28a2 2 0 0 0 1.71-2.7L14 9.31V2" ></path> <line x1="8.5" y1="2" x2="15.5" y2="2"></line> <line x1="7" y1="15" x2="17" y2="15"></line>',
  PHARM:
    '<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-45 12 12)" ></rect> <line x1="12" y1="6" x2="12" y2="18" transform="rotate(-45 12 12)" ></line>',
  CIVIL: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>',
  CRIM: '<path d="M14 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"></path> <path d="M4 10a4 4 0 0 1 8 0v2H4Z"></path> <path d="M18 14h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4"></path> <path d="M14 14a3 3 0 0 1 6 0v2h-6Z"></path>',
  KINES:
    '<path d="m6.5 6.5 11 11"></path> <path d="m21 21-1-1"></path> <path d="m3 3 1 1"></path> <path d="m18 22 4-4"></path> <path d="m2 6 4-4"></path> <path d="m3 10 7-7"></path> <path d="m14 21 7-7"></path>',
  CHEF: '<path d="M6 13.8a4.5 4.5 0 1 1 2.6-8.2 4.5 4.5 0 0 1 6.8 0 4.5 4.5 0 1 1 2.6 8.2" ></path> <path d="M6 17h12"></path> <path d="M6 21h12"></path>',
  ARCHAE:
    '<path d="m14 2 8 8-4 4-8-8Z"></path> <path d="m6 14-4 4 4 4 4-4"></path> <line x1="8.5" y1="8.5" x2="15.5" y2="15.5"></line>',
  FINE_ARTS:
    '<circle cx="13.5" cy="6.5" r=".5"></circle> <circle cx="17.5" cy="10.5" r=".5"></circle> <circle cx="8.5" cy="7.5" r=".5"></circle> <circle cx="6.5" cy="12.5" r=".5"></circle> <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.68 1.5-1.5 0-.38-.15-.74-.39-1.01-.24-.28-.38-.64-.38-1.02 0-.9.7-1.5 1.6-1.5h1.9c3.2 0 5.77-2.6 5.77-5.8 0-4.96-4.49-9.17-9.4-9.17Z" ></path>',
  DENT: '<path d="M7 3C4 3 3 6 3 9c0 4 2 8 3 12 1 0 2-3 3-5 1 2 2 5 3 5 1-4 3-8 3-12 0-3-1-6-4-6-1.5 0-2.5 1-3 2-.5-1-1.5-2-3-2Z" ></path>',
  AGRI: '<path d="M2 22 16 8"></path> <path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" ></path> <path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" ></path> <path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" ></path> <path d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z"></path>',
  GEO: '<path d="m8 3 4 8 5-5 5 15H2L8 3z"></path>',
  LAW: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path> <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path> <path d="M7 21h10"></path> <path d="M12 3v18"></path> <path d="M3 7h18"></path>',
  BIOCHEM:
    '<polygon points="12,2.5 20.5,7.4 20.5,17.2 12,22.1 3.5,17.2 3.5,7.4"></polygon> <circle cx="12" cy="12.3" r="5"></circle>',
  DATA_SCI:
    '<circle cx="18" cy="5" r="3"></circle> <circle cx="6" cy="12" r="3"></circle> <circle cx="18" cy="19" r="3"></circle> <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line> <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>',
  ROBOTICS:
    '<rect x="3" y="11" width="18" height="10" rx="2"></rect> <circle cx="12" cy="5" r="2"></circle> <path d="M12 7v4"></path> <line x1="8" y1="16" x2="8.01" y2="16"></line> <line x1="16" y1="16" x2="16.01" y2="16"></line>',
  ASTRO:
    '<path d="m10 10-6.15 6.15a2 2 0 0 0 0 2.83l1.17 1.17a2 2 0 0 0 2.83 0L14 14" ></path> <path d="m14 14 5.5-5.5"></path> <path d="m17 3 4 4-2 2-4-4Z"></path>',
  NEURO:
    '<path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.04Z" ></path> <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.04Z" ></path>',
  MATERIALS:
    '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon> <polyline points="2 17 12 22 22 17"></polyline> <polyline points="2 12 12 17 22 12"></polyline>',
  CYBER:
    '<circle cx="7.5" cy="15.5" r="5.5"></circle> <path d="m21 2-9.6 9.6"></path> <path d="m15.5 7.5 3 3L22 7l-3-3"></path>',
  FORENSICS:
    '<circle cx="11" cy="11" r="8"></circle> <line x1="21" y1="21" x2="16.65" y2="16.65"></line> <line x1="11" y1="8" x2="11" y2="14"></line> <line x1="8" y1="11" x2="14" y2="11"></line>',
  QUANT:
    '<path d="M12 12c-2-2.5-4-4-6.5-4A4.5 4.5 0 0 0 1 12.5a4.5 4.5 0 0 0 4.5 4.5c2.5 0 4.5-1.5 6.5-5 2 3.5 4 5 6.5 5a4.5 4.5 0 0 0 4.5-4.5 4.5 4.5 0 0 0-4.5-4.5c-2.5 0-4.5 1.5-6.5 4Z" ></path>',
  GENETICS:
    '<path d="M6 3c0 4.5 12 4.5 12 9s-12 4.5-12 9"></path> <path d="M18 3c0 4.5-12 4.5-12 9s12 4.5 12 9"></path> <line x1="7" y1="4" x2="17" y2="4"></line> <line x1="6.5" y1="12" x2="17.5" y2="12"></line> <line x1="7" y1="20" x2="17" y2="20"></line>',
};

GeometryFactory.NAV_SVGS = {
  GEAR: '<circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>',
  SETTINGS:
    '<circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>',
  CLOSE:
    '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>',
  CROSS:
    '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>',
  CHEVRON_LEFT: '<polyline points="15 18 9 12 15 6"></polyline>',
  LEFT: '<polyline points="15 18 9 12 15 6"></polyline>',
  CHEVRON_RIGHT: '<polyline points="9 18 15 12 9 6"></polyline>',
  RIGHT: '<polyline points="9 18 15 12 9 6"></polyline>',
};

GeometryFactory.STAT_SVGS = {
  HP: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>',
  HEALTH:
    '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>',
  ATK: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5"></path><path d="m13 19 6-6"></path><path d="m16 16 5 5"></path><path d="m19 21 2-2"></path>',
  ATTACK:
    '<path d="M14.5 17.5 3 6V3h3l11.5 11.5"></path><path d="m13 19 6-6"></path><path d="m16 16 5 5"></path><path d="m19 21 2-2"></path>',
  DEF: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>',
  DEFENSE: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>',
  RES: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>',
  RESISTANCE:
    '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>',
  PEN: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M12 2l-2 7 4 3-3 6 2 4"></path>',
  PENETRATION:
    '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M12 2l-2 7 4 3-3 6 2 4"></path>',
  SPD: '<path d="M8 17h12c1 0 2-1 1.5-2.5L18 10l-4-3H10v5l-2 5z"></path><path d="M10 12h4"></path><line x1="2" y1="10" x2="6" y2="10"></line><line x1="1" y1="14" x2="5" y2="14"></line><line x1="2" y1="17" x2="6" y2="17"></line>',
  SPEED:
    '<path d="M8 17h12c1 0 2-1 1.5-2.5L18 10l-4-3H10v5l-2 5z"></path><path d="M10 12h4"></path><line x1="2" y1="10" x2="6" y2="10"></line><line x1="1" y1="14" x2="5" y2="14"></line><line x1="2" y1="17" x2="6" y2="17"></line>',
  AGI: '<path d="M14 4l7 8-7 8"></path><path d="M8 6.5l5.5 5.5-5.5 5.5"></path><line x1="1" y1="12" x2="6" y2="12"></line><line x1="2" y1="8" x2="5" y2="8"></line><line x1="2" y1="16" x2="5" y2="16"></line>',
  AGILITY:
    '<path d="M14 4l7 8-7 8"></path><path d="M8 6.5l5.5 5.5-5.5 5.5"></path><line x1="1" y1="12" x2="6" y2="12"></line><line x1="2" y1="8" x2="5" y2="8"></line><line x1="2" y1="16" x2="5" y2="16"></line>',
};

GeometryFactory.INTENT_SVGS = {
  DEFENSE: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>',
  SHIELD: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>',
  ATTACK: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>',
  LIGHTNING:
    '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>',
  DELAY:
    '<path d="M5 22h14"></path><path d="M5 2h14"></path><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"></path><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"></path>',
  HOURGLASS:
    '<path d="M5 22h14"></path><path d="M5 2h14"></path><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"></path><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"></path>',
  HAZARD:
    '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>',
  SIREN:
    '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>',
};

GeometryFactory.FALLBACK_MAJOR_GENDER = {
  cs: "FEMALE",
  acct: "FEMALE",
  med: "FEMALE",
  arch: "FEMALE",
  chem: "FEMALE",
  crim: "FEMALE",
  chef: "FEMALE",
  archae: "FEMALE",
  dent: "FEMALE",
  law: "FEMALE",
  biochem: "FEMALE",
  robotics: "FEMALE",
  astro: "FEMALE",
  cyber: "FEMALE",
  forensics: "FEMALE",
};

GeometryFactory.FALLBACK_ENEMY_GENDER = {
  procrastinating_freshman: "FEMALE",
  honor_gatekeeper: "FEMALE",
  red_pen_perfectionist: "FEMALE",
  bell_curve_saboteur: "FEMALE",
  lab_report_grader: "FEMALE",
  probability_manipulator: "FEMALE",
  deans_list_enforcer: "SYNTHETIC",
  axiomatic_inquisitor: "SYNTHETIC",
  topology_knot_weaver: "FEMALE",
  prime_archon: "SYNTHETIC",
  boss_lovelace: "FEMALE",
  silicon_freshman: "FEMALE",
  stack_overflow_lurker: "FEMALE",
  memory_leak_spectre: "SYNTHETIC",
  cybernetic_proctor: "FEMALE",
  recursive_daemon: "SYNTHETIC",
  quantum_logic_warden: "SYNTHETIC",
  neural_net_overseer: "FEMALE",
  infinite_loop_harbinger: "FEMALE",
  entropy_devourer: "SYNTHETIC",
  grand_compiler_archon: "SYNTHETIC",
  stochastic_analyst: "FEMALE",
  differential_manifold: "SYNTHETIC",
  spectral_theorist: "SYNTHETIC",
  fourier_transformer: "SYNTHETIC",
  complex_analyst: "SYNTHETIC",
  hyperbolic_geometer: "SYNTHETIC",
  distributed_consensus_node: "SYNTHETIC",
  pipeline_hazard_spectre: "FEMALE",
  quantum_entangler: "FEMALE",
  garbage_collector_daemon: "SYNTHETIC",
  zero_day_infiltrator: "FEMALE",
  monolithic_kernel_titan: "SYNTHETIC",
};

GeometryFactory.FALLBACK_ENEMY_COMBAT_CLASS = {
  textbook_scalper: "RANGED",
  lab_report_grader: "RANGED",
  probability_manipulator: "RANGED",
  topology_knot_weaver: "RANGED",
  prime_archon: "RANGED",
  grand_provost_emeritus: "RANGED",
  stack_overflow_lurker: "RANGED",
  memory_leak_spectre: "RANGED",
  cybernetic_proctor: "RANGED",
  quantum_logic_warden: "RANGED",
  heuristic_inquisitor: "RANGED",
  neural_net_overseer: "RANGED",
  infinite_loop_harbinger: "RANGED",
  grand_compiler_archon: "RANGED",
  stochastic_analyst: "RANGED",
  abstract_algebraist: "RANGED",
  fourier_transformer: "RANGED",
  hyperbolic_geometer: "RANGED",
  crypto_hash_miner: "RANGED",
  pipeline_hazard_spectre: "RANGED",
  quantum_entangler: "RANGED",
  zero_day_infiltrator: "RANGED",
  boss_pythagoras: "HYBRID",
  boss_newton: "HYBRID",
  boss_tesla: "HYBRID",
  boss_turing: "HYBRID",
  boss_gauss: "HYBRID",
  boss_einstein: "HYBRID",
  boss_lovelace: "HYBRID",
  boss_babbage: "HYBRID",
  boss_euler: "HYBRID",
  boss_descartes: "HYBRID",
  boss_neumann: "HYBRID",
  boss_shannon: "HYBRID",
  pythagoras: "HYBRID",
  newton: "HYBRID",
  tesla: "HYBRID",
  turing: "HYBRID",
  gauss: "HYBRID",
  einstein: "HYBRID",
  lovelace: "HYBRID",
  babbage: "HYBRID",
  euler: "HYBRID",
  descartes: "HYBRID",
  neumann: "HYBRID",
  shannon: "HYBRID",
};

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.Render = window.Mathinik.Render || {};
  window.Mathinik.Render.GeometryFactory = GeometryFactory;
  window.GeometryFactory = GeometryFactory;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = GeometryFactory;
}
