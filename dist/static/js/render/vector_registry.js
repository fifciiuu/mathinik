class VectorRegistry {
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
      VectorRegistry.STATUS_SVGS[normKey] ||
      VectorRegistry.STATUS_SVGS.DISGRACED ||
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" fill="#64748b" /></svg>`;
    return rawSvg
      .replace(/width="24"/g, `width="${size}"`)
      .replace(/height="24"/g, `height="${size}"`);
  }

  static getEmblemPath(emblem, size = 32, fill = "currentColor") {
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
  static MATERIAL_PRESETS = {
    BRASS: [
      { offset: "0%", color: "#fef08a" },
      { offset: "35%", color: "#eab308" },
      { offset: "70%", color: "#ca8a04" },
      { offset: "100%", color: "#854d0e" },
    ],
    STEEL: [
      { offset: "0%", color: "#ffffff" },
      { offset: "35%", color: "#cbd5e1" },
      { offset: "70%", color: "#64748b" },
      { offset: "100%", color: "#334155" },
    ],
    GOLD: [
      { offset: "0%", color: "#fef9c3" },
      { offset: "30%", color: "#fde047" },
      { offset: "70%", color: "#eab308" },
      { offset: "100%", color: "#a16207" },
    ],
    COPPER: [
      { offset: "0%", color: "#fed7aa" },
      { offset: "40%", color: "#fb923c" },
      { offset: "80%", color: "#c2410c" },
      { offset: "100%", color: "#7c2d12" },
    ],
    GLASS: [
      { offset: "0%", color: "rgba(255,255,255,0.85)" },
      { offset: "30%", color: "rgba(186,230,253,0.35)" },
      { offset: "70%", color: "rgba(56,189,248,0.2)" },
      { offset: "100%", color: "rgba(14,165,233,0.6)" },
    ],
    SKIN: [
      { offset: "0%", color: "#ffffff", opacity: 0.35 },
      { offset: "40%", color: "#fed7aa" },
      { offset: "100%", color: "#fba760" },
    ],
  };

  static _buildLinearGrad(id, stops, role = "player", subtleAngle = false) {
    const x1 = subtleAngle ? (role === "enemy" ? "85%" : "15%") : "0%";
    const x2 = subtleAngle ? (role === "enemy" ? "65%" : "35%") : "0%";
    const stopsStr = stops
      .map(
        (s) =>
          `<stop offset="${s.offset}" stop-color="${s.color}"${s.opacity !== undefined ? ` stop-opacity="${s.opacity}"` : ""} />`,
      )
      .join("");
    return `<linearGradient id="${id}" x1="${x1}" y1="0%" x2="${x2}" y2="100%">${stopsStr}</linearGradient>`;
  }

  static _buildRadialGrad(id, cx, cy, r, stops) {
    const stopsStr = stops
      .map(
        (s) =>
          `<stop offset="${s.offset}" stop-color="${s.color}"${s.opacity !== undefined ? ` stop-opacity="${s.opacity}"` : ""} />`,
      )
      .join("");
    return `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stopsStr}</radialGradient>`;
  }

  static _buildPatternTile(id, type = "graph") {
    switch (type) {
      case "graph":
        return `<pattern id="${id}" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M 4 0 L 0 0 0 4" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="0.5" /></pattern>`;
      case "chalk":
        return `<pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="0.5" fill="rgba(255,255,255,0.22)" /><circle cx="4.5" cy="4.5" r="0.4" fill="rgba(255,255,255,0.18)" /></pattern>`;
      case "weave":
        return `<pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M 0 3 L 3 0 M 3 6 L 6 3 M 0 6 L 6 0" stroke="rgba(0,0,0,0.15)" stroke-width="0.6" /></pattern>`;
      case "circuit":
        return `<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M 0 4 H 8 M 4 0 V 8" stroke="rgba(34,211,238,0.25)" stroke-width="0.5" /><circle cx="4" cy="4" r="1" fill="rgba(34,211,238,0.3)" /></pattern>`;
      case "dots":
        return `<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1" fill="rgba(250,204,21,0.25)" /></pattern>`;
      default:
        return `<pattern id="${id}" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="rgba(255,255,255,0.1)" /></pattern>`;
    }
  }

  static BOSS_KEYS = [
    "boss_pythagoras",
    "boss_newton",
    "boss_gauss",
    "boss_euler",
    "boss_descartes",
    "boss_einstein",
    "boss_babbage",
    "boss_tesla",
    "boss_lovelace",
    "boss_neumann",
    "boss_shannon",
    "boss_turing",
  ];

  static isBoss(characterKey) {
    if (!characterKey) return false;
    const cleanKey = (characterKey || "").toLowerCase().trim();
    const stripped = cleanKey.replace(/^boss_/, "");
    return VectorRegistry.BOSS_KEYS.some(
      (k) => k === cleanKey || k.replace(/^boss_/, "") === stripped,
    );
  }

  static getBossLayers(characterKey, options = {}) {
    const cleanKey = (characterKey || "").toLowerCase().trim();
    const k = cleanKey.replace(/^boss_/, "");
    const idPrefix = options.idPrefix || "p45";
    const uid = options.uniqueId || Math.random().toString(36).substring(2, 7);
    const p = idPrefix + "_" + k + "_" + uid;
    const role = options.role || "enemy";

    let defs = "";
    let aura = "";
    let mantle = "";
    let body = "";
    let head = "";
    let gear = "";

    if (k === 'pythagoras') {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_chiton`, [{ offset: '0%', color: '#ffffff' }, { offset: '40%', color: '#fffdf5' }, { offset: '75%', color: '#fef3c7' }, { offset: '100%', color: '#fde68a' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_gold`, VectorRegistry.MATERIAL_PRESETS.GOLD, role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_mantle`, [{ offset: '0%', color: '#fef08a' }, { offset: '45%', color: '#f59e0b' }, { offset: '85%', color: '#b45309' }, { offset: '100%', color: '#78350f' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_skin`, VectorRegistry.MATERIAL_PRESETS.SKIN, role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_hair`, [{ offset: '0%', color: '#ffffff' }, { offset: '40%', color: '#f8fafc' }, { offset: '75%', color: '#e2e8f0' }, { offset: '100%', color: '#cbd5e1' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_beard`, [{ offset: '0%', color: '#ffffff' }, { offset: '50%', color: '#f1f5f9' }, { offset: '100%', color: '#cbd5e1' }], role, true)}
        ${VectorRegistry._buildRadialGrad(`${p}_tetra_core`, '50%', '50%', '50%', [{ offset: '0%', color: '#ffffff' }, { offset: '35%', color: '#fde047' }, { offset: '70%', color: '#f59e0b' }, { offset: '100%', color: '#78350f', opacity: 0 }])}
        ${VectorRegistry._buildPatternTile(`${p}_pat_tetractys`, 'dots')}
      `;
      aura = `
        <circle cx="48" cy="34" r="34" fill="url(#${p}_tetra_core)" opacity="0.6" />
        <polygon points="48,10 20,56 76,56" stroke="#f59e0b" stroke-width="1.8" fill="none" class="halo-pulse-harmonic" />
        <circle cx="48" cy="34" r="32" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3 3" fill="none" opacity="0.65" class="halo-spin-cw" />
        <circle cx="48" cy="14" r="3" fill="url(#${p}_gold)" stroke="#f59e0b" stroke-width="1" />
        <circle cx="41" cy="26" r="3" fill="url(#${p}_gold)" stroke="#f59e0b" stroke-width="1" />
        <circle cx="55" cy="26" r="3" fill="url(#${p}_gold)" stroke="#f59e0b" stroke-width="1" />
        <circle cx="34" cy="38" r="3" fill="url(#${p}_gold)" stroke="#f59e0b" stroke-width="1" />
        <circle cx="48" cy="38" r="3" fill="url(#${p}_gold)" stroke="#f59e0b" stroke-width="1" />
        <circle cx="62" cy="38" r="3" fill="url(#${p}_gold)" stroke="#f59e0b" stroke-width="1" />
        <circle cx="27" cy="50" r="3" fill="url(#${p}_gold)" stroke="#f59e0b" stroke-width="1" />
        <circle cx="41" cy="50" r="3" fill="url(#${p}_gold)" stroke="#f59e0b" stroke-width="1" />
        <circle cx="55" cy="50" r="3" fill="url(#${p}_gold)" stroke="#f59e0b" stroke-width="1" />
        <circle cx="69" cy="50" r="3" fill="url(#${p}_gold)" stroke="#f59e0b" stroke-width="1" />
      `;
      mantle = `
        <path d="M 30 50 C 22 66 22 96 26 118 C 34 120 44 118 48 95 C 45 70 38 52 30 50 Z" fill="url(#${p}_mantle)" stroke="#d97706" stroke-width="1" />
        <path d="M 30 50 C 22 66 22 96 26 118 C 34 120 44 118 48 95 C 45 70 38 52 30 50 Z" fill="url(#${p}_pat_tetractys)" class="char-pattern-overlay" />
      `;
      body = `
        <g class="char-limb char-shadow">
          <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
        </g>
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="38" rx="2" fill="url(#${p}_skin)" />
          <path d="M 39 96 L 47 104 M 47 96 L 39 104 M 39 108 L 47 116 M 47 108 L 39 116" stroke="#92400e" stroke-width="1.2" />
          <rect x="36" y="120" width="13" height="7" rx="2" fill="#78350f" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="38" rx="2" fill="url(#${p}_skin)" />
          <path d="M 49 96 L 57 104 M 57 96 L 49 104 M 49 108 L 57 116 M 57 108 L 49 116" stroke="#92400e" stroke-width="1.2" />
          <rect x="47" y="120" width="13" height="7" rx="2" fill="#78350f" />
        </g>
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 88 L 37 88 Z" fill="url(#${p}_chiton)" stroke="#d97706" stroke-width="1" />
          <path d="M 36 68 L 60 68 L 58 74 L 38 74 Z" fill="#b91c1c" />
          <path d="M 45 48 L 51 48 L 49 68 L 47 68 Z" fill="url(#${p}_gold)" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 25 64 28 74" stroke="url(#${p}_chiton)" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="28" cy="75" r="3.5" fill="url(#${p}_skin)" />
          <rect x="20" y="68" width="12" height="16" rx="1.5" fill="#fef3c7" stroke="#b45309" stroke-width="1" />
          <polygon points="23,80 29,80 23,73" fill="none" stroke="#b91c1c" stroke-width="1" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="url(#${p}_skin)" />
        <g class="char-eyes">
          <g class="char-eyes-normal">
            <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
            <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
          </g>
        </g>
        <path d="M 40 33 C 40 48 48 53 48 53 C 48 53 56 48 56 33 Z" fill="url(#${p}_beard)" stroke="#cbd5e1" stroke-width="0.8" />
        <path d="M 33 26 Q 48 13 63 26 C 60 16 54 14 48 14 C 42 14 36 16 33 26 Z" fill="url(#${p}_hair)" />
        <path d="M 34 22 Q 48 16 62 22" stroke="url(#${p}_gold)" stroke-width="2" fill="none" />
        <circle cx="40" cy="19" r="2" fill="url(#${p}_gold)" />
        <circle cx="48" cy="17" r="2.2" fill="#38bdf8" />
        <circle cx="56" cy="19" r="2" fill="url(#${p}_gold)" />
      `;
      gear = `
        <path d="M 60 52 Q 72 58 78 64" stroke="url(#${p}_chiton)" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="url(#${p}_skin)" />
        <g class="weapon-container char-weapon-visual relic-float-subtle">
          <rect x="78" y="22" width="4" height="62" rx="1.5" fill="url(#${p}_gold)" stroke="#b45309" stroke-width="1" />
          <line x1="80" y1="26" x2="80" y2="80" stroke="#38bdf8" stroke-width="1.2" />
          <path d="M 76 36 Q 80 42 84 36 M 76 50 Q 80 56 84 50 M 76 64 Q 80 70 84 64" stroke="#38bdf8" stroke-width="1.2" fill="none" />
          <circle cx="80" cy="22" r="4" fill="url(#${p}_gold)" stroke="#f59e0b" stroke-width="1" />
          <circle cx="80" cy="22" r="7" fill="none" stroke="#38bdf8" stroke-width="0.8" stroke-dasharray="2 2" class="halo-spin-cw" />
        </g>
      `;
    } else if (k === 'newton') {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_coat`, [{ offset: '0%', color: '#312e81' }, { offset: '45%', color: '#1e1b4b' }, { offset: '80%', color: '#0f172a' }, { offset: '100%', color: '#020617' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_velvet`, [{ offset: '0%', color: '#334155' }, { offset: '50%', color: '#1e293b' }, { offset: '85%', color: '#0f172a' }, { offset: '100%', color: '#020617' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_apple_gold`, VectorRegistry.MATERIAL_PRESETS.GOLD, role, true)}
        ${VectorRegistry._buildRadialGrad(`${p}_prism_flare`, '50%', '50%', '50%', [{ offset: '0%', color: '#ffffff' }, { offset: '40%', color: '#38bdf8' }, { offset: '75%', color: '#818cf8' }, { offset: '100%', color: '#c084fc', opacity: 0 }])}
        ${VectorRegistry._buildLinearGrad(`${p}_skin`, VectorRegistry.MATERIAL_PRESETS.SKIN, role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_hair`, [{ offset: '0%', color: '#ffffff' }, { offset: '40%', color: '#f1f5f9' }, { offset: '70%', color: '#e2e8f0' }, { offset: '100%', color: '#94a3b8' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_cravat`, [{ offset: '0%', color: '#ffffff' }, { offset: '50%', color: '#f8fafc' }, { offset: '100%', color: '#cbd5e1' }], role, true)}
        ${VectorRegistry._buildPatternTile(`${p}_pat_orbit`, 'dots')}
      `;
      aura = `
        <ellipse cx="48" cy="40" rx="34" ry="14" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4 3" class="halo-spin-cw" />
        <ellipse cx="48" cy="40" rx="14" ry="34" fill="none" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="4 3" class="halo-spin-ccw" />
        <polygon points="48,16 41,28 55,28" fill="url(#${p}_prism_flare)" stroke="#e0f2fe" stroke-width="1" />
        <line x1="53" y1="23" x2="68" y2="15" stroke="#ef4444" stroke-width="1.2" />
        <line x1="53" y1="24" x2="70" y2="19" stroke="#f59e0b" stroke-width="1.2" />
        <line x1="53" y1="25" x2="71" y2="23" stroke="#10b981" stroke-width="1.2" />
        <line x1="53" y1="26" x2="70" y2="27" stroke="#38bdf8" stroke-width="1.2" />
        <line x1="53" y1="27" x2="68" y2="31" stroke="#8b5cf6" stroke-width="1.2" />
      `;
      mantle = `
        <path d="M 28 50 C 20 70 20 105 24 122 C 34 125 62 125 72 122 C 76 105 76 70 68 50 Z" fill="url(#${p}_velvet)" stroke="#1e293b" stroke-width="1" />
        <path d="M 28 50 C 20 70 20 105 24 122 C 34 125 62 125 72 122 C 76 105 76 70 68 50 Z" fill="url(#${p}_pat_orbit)" class="char-pattern-overlay" />
      `;
      body = `
        <g class="char-limb char-shadow">
          <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
        </g>
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#090d16" />
          <rect x="38" y="119" width="5" height="4" fill="#e2e8f0" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#090d16" />
          <rect x="49" y="119" width="5" height="4" fill="#e2e8f0" />
        </g>
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 88 L 37 88 Z" fill="url(#${p}_coat)" stroke="#312e81" stroke-width="1" />
          <path d="M 44 48 L 52 48 L 50 62 L 46 62 Z" fill="url(#${p}_cravat)" stroke="#cbd5e1" stroke-width="0.8" />
          <circle cx="49" cy="54" r="1.5" fill="url(#${p}_apple_gold)" />
          <circle cx="49" cy="62" r="1.5" fill="url(#${p}_apple_gold)" />
          <circle cx="49" cy="70" r="1.5" fill="url(#${p}_apple_gold)" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 62 26 74" stroke="url(#${p}_coat)" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="url(#${p}_skin)" />
          <rect x="18" y="70" width="12" height="15" rx="1.5" fill="#7f1d1d" stroke="#facc15" stroke-width="1" />
          <line x1="20" y1="74" x2="28" y2="74" stroke="#facc15" stroke-width="0.8" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="url(#${p}_skin)" />
        <g class="char-eyes">
          <g class="char-eyes-normal">
            <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
            <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
          </g>
        </g>
        <path d="M 31 26 Q 48 10 65 26 C 63 15 56 12 48 12 C 40 12 33 15 31 26 Z" fill="url(#${p}_hair)" stroke="#cbd5e1" stroke-width="1" />
        <path d="M 30 26 C 26 38 27 54 31 66 C 34 68 36 62 35 50 C 34 38 34 30 30 26 Z" fill="url(#${p}_hair)" />
        <path d="M 66 26 C 70 38 69 54 65 66 C 62 68 60 62 61 50 C 62 38 62 30 66 26 Z" fill="url(#${p}_hair)" />
      `;
      gear = `
        <path d="M 60 52 Q 72 58 78 64" stroke="url(#${p}_coat)" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="url(#${p}_skin)" />
        <g class="weapon-container char-weapon-visual relic-float-subtle">
          <circle cx="82" cy="50" r="8" fill="url(#${p}_apple_gold)" stroke="#f59e0b" stroke-width="1.2" />
          <path d="M 82 42 Q 84 37 87 38" stroke="#15803d" stroke-width="1.5" fill="none" />
          <ellipse cx="82" cy="50" rx="14" ry="4" stroke="#38bdf8" stroke-width="1.2" fill="none" class="halo-spin-cw" />
          <ellipse cx="82" cy="50" rx="4" ry="14" stroke="#38bdf8" stroke-width="1.2" fill="none" class="halo-spin-ccw" />
        </g>
      `;
    } else if (k === 'gauss') {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_prussian`, [{ offset: '0%', color: '#2563eb' }, { offset: '35%', color: '#1e3a8a' }, { offset: '70%', color: '#172554' }, { offset: '100%', color: '#090d1a' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_filigree`, [{ offset: '0%', color: '#fef08a' }, { offset: '40%', color: '#facc15' }, { offset: '75%', color: '#ca8a04' }, { offset: '100%', color: '#854d0e' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_compass_brass`, VectorRegistry.MATERIAL_PRESETS.BRASS, role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_curve_glow`, [{ offset: '0%', color: '#6ee7b7' }, { offset: '45%', color: '#10b981' }, { offset: '100%', color: '#064e3b' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_flux_cyan`, [{ offset: '0%', color: '#7dd3fc' }, { offset: '50%', color: '#0284c7' }, { offset: '100%', color: '#082f49' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_skin`, VectorRegistry.MATERIAL_PRESETS.SKIN, role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_hair`, [{ offset: '0%', color: '#f8fafc' }, { offset: '50%', color: '#cbd5e1' }, { offset: '100%', color: '#64748b' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_cap`, [{ offset: '0%', color: '#334155' }, { offset: '50%', color: '#1e293b' }, { offset: '100%', color: '#0f172a' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_cravat`, [{ offset: '0%', color: '#ffffff' }, { offset: '60%', color: '#f1f5f9' }, { offset: '100%', color: '#cbd5e1' }], role, true)}
        ${VectorRegistry._buildPatternTile(`${p}_pat_gaussian`, 'graph')}
      `;
      aura = `
        <ellipse cx="48" cy="48" rx="34" ry="14" stroke="url(#${p}_flux_cyan)" stroke-width="1.2" stroke-dasharray="3 3" fill="none" opacity="0.65" class="halo-spin-cw" />
        <path d="M 10 48 C 26 48 36 22 42 14 C 46 8 50 8 54 14 C 60 22 70 48 86 48" stroke="url(#${p}_curve_glow)" stroke-width="2.6" fill="none" class="halo-pulse-harmonic" />
        <line x1="8" y1="48" x2="88" y2="48" stroke="#10b981" stroke-width="1.2" stroke-dasharray="2 2" opacity="0.85" />
        <text x="48" y="8" text-anchor="middle" font-size="7" fill="#34d399" font-family="JetBrains Mono, monospace" font-weight="700">5050</text>
      `;
      mantle = `
        <path d="M 26 48 C 18 68 18 104 22 122 C 32 125 64 125 74 122 C 78 104 78 68 70 48 Z" fill="url(#${p}_prussian)" stroke="#1e3a8a" stroke-width="1.2" />
        <path d="M 26 48 C 18 68 18 104 22 122 C 32 125 64 125 74 122 C 78 104 78 68 70 48 Z" fill="url(#${p}_pat_gaussian)" class="char-pattern-overlay" />
        <path d="M 27 50 C 20 68 20 102 23 120 M 69 50 C 76 68 76 102 73 120" stroke="url(#${p}_filigree)" stroke-width="1.5" stroke-dasharray="5 2" fill="none" />
      `;
      body = `
        <g class="char-limb char-shadow">
          <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
        </g>
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#090d16" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#090d16" />
        </g>
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_prussian)" stroke="#172554" stroke-width="1" />
          <path d="M 44 48 L 52 48 L 50 64 L 46 64 Z" fill="url(#${p}_cravat)" stroke="#cbd5e1" stroke-width="0.8" />
          <circle cx="48" cy="58" r="1.5" fill="url(#${p}_filigree)" />
          <rect x="43" y="62" width="10" height="2" fill="url(#${p}_filigree)" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="url(#${p}_prussian)" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="url(#${p}_skin)" />
          <rect x="18" y="70" width="12" height="15" rx="1" fill="#fef3c7" stroke="#ca8a04" stroke-width="0.8" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="url(#${p}_skin)" />
        <g class="char-eyes">
          <g class="char-eyes-normal">
            <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
            <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
          </g>
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 Z" fill="url(#${p}_cap)" />
        <path d="M 34 24 Q 48 18 62 24" stroke="url(#${p}_filigree)" stroke-width="2" fill="none" />
        <path d="M 34 26 C 32 34 32 44 36 50 C 37 42 38 34 37 26 Z" fill="url(#${p}_hair)" />
        <path d="M 62 26 C 64 34 64 44 60 50 C 59 42 58 34 59 26 Z" fill="url(#${p}_hair)" />
      `;
      gear = `
        <path d="M 60 52 Q 72 58 78 64" stroke="url(#${p}_prussian)" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="url(#${p}_skin)" />
        <g class="weapon-container char-weapon-visual relic-float-subtle">
          <path d="M 80 18 L 73 66 M 80 18 L 87 66" stroke="url(#${p}_compass_brass)" stroke-width="2.6" stroke-linecap="round" />
          <circle cx="80" cy="18" r="3.5" fill="url(#${p}_filigree)" />
          <path d="M 74 42 Q 80 47 86 42" stroke="url(#${p}_filigree)" stroke-width="1.4" fill="none" />
          <line x1="80" y1="20" x2="80" y2="44" stroke="#38bdf8" stroke-width="1" stroke-dasharray="2 1" />
        </g>
      `;
    } else if (k === 'euler') {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_indigo`, [{ offset: '0%', color: '#4338ca' }, { offset: '40%', color: '#312e81' }, { offset: '75%', color: '#1e1b4b' }, { offset: '100%', color: '#0f0d2e' }], role, true)}
        ${VectorRegistry._buildRadialGrad(`${p}_identity_core`, '50%', '50%', '50%', [{ offset: '0%', color: '#ffffff' }, { offset: '30%', color: '#fef08a' }, { offset: '65%', color: '#eab308' }, { offset: '100%', color: '#0f172a', opacity: 0 }])}
        ${VectorRegistry._buildLinearGrad(`${p}_quill_gold`, VectorRegistry.MATERIAL_PRESETS.GOLD, role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_skin`, VectorRegistry.MATERIAL_PRESETS.SKIN, role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_turban`, [{ offset: '0%', color: '#fef08a' }, { offset: '35%', color: '#f59e0b' }, { offset: '70%', color: '#d97706' }, { offset: '100%', color: '#78350f' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_vest`, [{ offset: '0%', color: '#fef08a' }, { offset: '50%', color: '#fbbf24' }, { offset: '100%', color: '#d97706' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_hair`, [{ offset: '0%', color: '#f8fafc' }, { offset: '50%', color: '#cbd5e1' }, { offset: '100%', color: '#94a3b8' }], role, true)}
        ${VectorRegistry._buildPatternTile(`${p}_pat_euler`, 'graph')}
      `;
      aura = `
        <circle cx="48" cy="36" r="32" fill="url(#${p}_identity_core)" opacity="0.65" />
        <circle cx="48" cy="36" r="30" stroke="#facc15" stroke-width="1.5" stroke-dasharray="3 3" fill="none" class="halo-spin-cw" />
        <polygon points="48,8 60,44 28,22 68,22 36,44" stroke="#fbbf24" stroke-width="1" fill="none" opacity="0.6" class="halo-spin-ccw" />
        <text x="48" y="10" text-anchor="middle" font-size="7" fill="#facc15" font-family="JetBrains Mono, monospace">e^(iπ)+1=0</text>
      `;
      mantle = `
        <path d="M 28 50 C 22 70 22 105 26 122 C 36 125 60 125 70 122 C 74 105 74 70 68 50 Z" fill="url(#${p}_indigo)" stroke="#312e81" stroke-width="1" />
        <path d="M 28 50 C 22 70 22 105 26 122 C 36 125 60 125 70 122 C 74 105 74 70 68 50 Z" fill="url(#${p}_pat_euler)" class="char-pattern-overlay" />
      `;
      body = `
        <g class="char-limb char-shadow">
          <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
        </g>
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#312e81" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#1e1b4b" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#312e81" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#1e1b4b" />
        </g>
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_indigo)" stroke="#1e1b4b" stroke-width="1" />
          <path d="M 44 48 L 52 48 L 50 66 L 46 66 Z" fill="url(#${p}_vest)" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="url(#${p}_indigo)" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="url(#${p}_skin)" />
          <rect x="18" y="68" width="12" height="15" rx="1" fill="#fef3c7" stroke="#d97706" stroke-width="0.8" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="url(#${p}_skin)" />
        <g class="char-eyes">
          <g class="char-eyes-normal">
            <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
            <line x1="51" y1="30" x2="55" y2="30" stroke="#475569" stroke-width="1.5" stroke-linecap="round" />
          </g>
        </g>
        <path d="M 32 26 C 34 14 62 14 64 26 C 60 16 54 13 48 13 C 42 13 36 16 32 26 Z" fill="url(#${p}_turban)" />
        <rect x="33" y="18" width="30" height="7" rx="3" fill="url(#${p}_turban)" stroke="#b45309" stroke-width="0.8" />
        <circle cx="48" cy="21" r="2" fill="url(#${p}_quill_gold)" />
      `;
      gear = `
        <path d="M 60 52 Q 72 58 78 64" stroke="url(#${p}_indigo)" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="url(#${p}_skin)" />
        <g class="weapon-container char-weapon-visual relic-float-subtle">
          <path d="M 88 18 C 84 28 80 48 76 68 L 78 68 C 82 50 86 32 88 18 Z" fill="url(#${p}_quill_gold)" stroke="#d97706" stroke-width="0.8" />
          <circle cx="88" cy="18" r="3" fill="#ffffff" opacity="0.8" />
        </g>
      `;
    } else if (k === 'descartes') {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_doublet`, [{ offset: '0%', color: '#312e81' }, { offset: '50%', color: '#1e1b4b' }, { offset: '100%', color: '#0f172a' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_mantle`, [{ offset: '0%', color: '#4338ca' }, { offset: '60%', color: '#312e81' }, { offset: '100%', color: '#1e1b4b' }], role, true)}
        ${VectorRegistry._buildRadialGrad(`${p}_cartesian_core`, '50%', '50%', '50%', [{ offset: '0%', color: '#ffffff' }, { offset: '30%', color: '#38bdf8' }, { offset: '65%', color: '#6366f1' }, { offset: '100%', color: '#0f172a', opacity: 0 }])}
        ${VectorRegistry._buildLinearGrad(`${p}_rapier_blade`, VectorRegistry.MATERIAL_PRESETS.STEEL, role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_rapier_gold`, VectorRegistry.MATERIAL_PRESETS.GOLD, role, true)}
        ${VectorRegistry._buildPatternTile(`${p}_pat_grid`, 'graph')}
      `;
      aura = `
        <circle cx="48" cy="36" r="32" fill="url(#${p}_cartesian_core)" opacity="0.65" />
        <ellipse cx="48" cy="36" rx="34" ry="18" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4 2" class="halo-spin-cw" />
        <ellipse cx="48" cy="36" rx="18" ry="34" fill="none" stroke="#818cf8" stroke-width="1.2" stroke-dasharray="3 3" class="halo-spin-ccw" />
        <line x1="48" y1="4" x2="48" y2="68" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="2 2" />
        <line x1="14" y1="36" x2="82" y2="36" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="2 2" />
        <line x1="24" y1="56" x2="72" y2="16" stroke="#a855f7" stroke-width="1.2" stroke-dasharray="1.5 1.5" />
        <text x="48" y="9" text-anchor="middle" font-size="6.5" fill="#38bdf8" font-family="JetBrains Mono, monospace">cogito, ergo sum</text>
        <text x="84" y="38" text-anchor="start" font-size="6" fill="#38bdf8" font-family="JetBrains Mono, monospace">+X</text>
        <text x="74" y="15" text-anchor="start" font-size="6" fill="#a855f7" font-family="JetBrains Mono, monospace">+Y</text>
        <text x="48" y="74" text-anchor="middle" font-size="6" fill="#38bdf8" font-family="JetBrains Mono, monospace">+Z</text>
      `;
      mantle = `
        <path d="M 28 50 C 22 70 22 105 26 122 C 36 125 60 125 70 122 C 74 105 74 70 68 50 Z" fill="url(#${p}_mantle)" stroke="#1e1b4b" stroke-width="1" />
        <path d="M 28 50 C 22 70 22 105 26 122 C 36 125 60 125 70 122 C 74 105 74 70 68 50 Z" fill="url(#${p}_pat_grid)" class="char-pattern-overlay" />
      `;
      body = `
        <g class="char-limb char-shadow">
          <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
        </g>
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e1b4b" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#020617" />
          <rect x="38" y="119" width="4" height="3" fill="#facc15" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e1b4b" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#020617" />
          <rect x="52" y="119" width="4" height="3" fill="#facc15" />
        </g>
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_doublet)" stroke="#111827" stroke-width="1" />
          <path d="M 40 48 L 56 48 L 53 58 L 43 58 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8" />
          <line x1="48" y1="58" x2="48" y2="82" stroke="#facc15" stroke-width="1.2" stroke-dasharray="2 3" />
          <line x1="36" y1="52" x2="60" y2="82" stroke="#b45309" stroke-width="2.5" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#312e81" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
          <path d="M 22 72 Q 26 70 30 72" stroke="#ffffff" stroke-width="1.5" fill="none" />
          <rect x="18" y="70" width="12" height="15" rx="1" fill="#0f172a" stroke="#38bdf8" stroke-width="0.8" />
          <line x1="20" y1="77" x2="28" y2="77" stroke="#38bdf8" stroke-width="0.8" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes">
          <g class="char-eyes-normal">
            <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
            <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
          </g>
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 C 66 40 64 54 60 62 C 58 52 56 42 56 32 C 50 34 46 34 40 32 C 40 42 38 52 36 62 C 32 54 30 40 33 26 Z" fill="#0f172a" />
        <path d="M 43 32 Q 48 35 53 32" stroke="#0f172a" stroke-width="1.2" fill="none" />
        <path d="M 47 35 L 49 35 L 48 38 Z" fill="#0f172a" />
      `;
      gear = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#312e81" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="weapon-container char-weapon-visual relic-float-subtle">
          <line x1="78" y1="64" x2="84" y2="14" stroke="url(#${p}_rapier_blade)" stroke-width="2.5" stroke-linecap="round" />
          <line x1="72" y1="61" x2="84" y2="63" stroke="url(#${p}_rapier_gold)" stroke-width="2" stroke-linecap="round" />
          <circle cx="78" cy="63" r="5" fill="none" stroke="url(#${p}_rapier_gold)" stroke-width="1.5" />
          <path d="M 75 66 Q 78 72 81 66" stroke="url(#${p}_rapier_gold)" stroke-width="1.5" fill="none" />
          <ellipse cx="84" cy="14" rx="4" ry="10" stroke="#38bdf8" stroke-width="0.8" fill="none" class="halo-spin-cw" />
        </g>
      `;
    } else if (k === 'einstein') {
      defs = `
        ${VectorRegistry._buildRadialGrad(`${p}_spectral_singularity`, '50%', '50%', '50%', [{ offset: '0%', color: '#ffffff' }, { offset: '20%', color: '#e0f2fe' }, { offset: '40%', color: '#38bdf8' }, { offset: '65%', color: '#818cf8' }, { offset: '85%', color: '#c084fc' }, { offset: '100%', color: '#020617', opacity: 0 }])}
        ${VectorRegistry._buildLinearGrad(`${p}_geodesic_spectral`, [{ offset: '0%', color: '#ffffff' }, { offset: '25%', color: '#38bdf8' }, { offset: '50%', color: '#818cf8' }, { offset: '75%', color: '#c084fc' }, { offset: '100%', color: '#ec4899' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_cardigan`, [{ offset: '0%', color: '#78716c' }, { offset: '30%', color: '#57534e' }, { offset: '65%', color: '#44403c' }, { offset: '100%', color: '#292524' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_cardigan_rib`, [{ offset: '0%', color: '#a8a29e' }, { offset: '50%', color: '#78716c' }, { offset: '100%', color: '#44403c' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_shirt_open`, [{ offset: '0%', color: '#ffffff' }, { offset: '50%', color: '#f5f5f4' }, { offset: '100%', color: '#e7e5e4' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_skin`, VectorRegistry.MATERIAL_PRESETS.SKIN, role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_hair`, [{ offset: '0%', color: '#ffffff' }, { offset: '35%', color: '#f8fafc' }, { offset: '70%', color: '#e2e8f0' }, { offset: '100%', color: '#cbd5e1' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_tensor_orb`, [{ offset: '0%', color: '#ffffff' }, { offset: '25%', color: '#f472b6' }, { offset: '50%', color: '#a855f7' }, { offset: '75%', color: '#38bdf8' }, { offset: '100%', color: '#1e1b4b' }], role, true)}
        ${VectorRegistry._buildPatternTile(`${p}_pat_spacetime`, 'graph')}
      `;
      aura = `
        <ellipse cx="48" cy="38" rx="40" ry="18" fill="url(#${p}_spectral_singularity)" stroke="url(#${p}_geodesic_spectral)" stroke-width="2" stroke-dasharray="6 2" class="halo-spin-cw" />
        <ellipse cx="48" cy="38" rx="18" ry="40" fill="none" stroke="#e0f2fe" stroke-width="1.2" stroke-dasharray="3 3" class="halo-spin-ccw" />
        <path d="M 8 38 Q 48 18 88 38 M 8 38 Q 48 58 88 38" stroke="url(#${p}_geodesic_spectral)" stroke-width="1.2" fill="none" class="halo-pulse-harmonic" />
        <circle cx="48" cy="38" r="7" fill="#020617" stroke="#ffffff" stroke-width="1.8" class="halo-pulse-harmonic" />
        <text x="48" y="7" text-anchor="middle" font-size="6" fill="#e0f2fe" font-family="JetBrains Mono, monospace" font-weight="bold">R_μν - ½Rg_μν = 8πG/c⁴ T_μν</text>
        <text x="48" y="72" text-anchor="middle" font-size="6.5" fill="#c084fc" font-family="JetBrains Mono, monospace">E = mc²</text>
      `;
      mantle = `
        <path d="M 28 50 C 20 70 20 105 24 122 C 34 125 62 125 72 122 C 76 105 76 70 68 50 Z" fill="url(#${p}_cardigan)" stroke="#292524" stroke-width="1" />
        <path d="M 28 50 C 20 70 20 105 24 122 C 34 125 62 125 72 122 C 76 105 76 70 68 50 Z" fill="url(#${p}_pat_spacetime)" class="char-pattern-overlay" />
      `;
      body = `
        <g class="char-limb char-shadow">
          <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
        </g>
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#44403c" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#292524" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#44403c" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#292524" />
        </g>
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_cardigan)" stroke="#292524" stroke-width="1" />
          <path d="M 43 48 L 53 48 L 49 68 L 47 68 Z" fill="url(#${p}_shirt_open)" stroke="#d6d3d1" stroke-width="0.5" />
          <path d="M 43 48 L 47 68 L 47 86 L 45 86 L 41 68 L 33 48 Z" fill="url(#${p}_cardigan_rib)" opacity="0.9" />
          <path d="M 53 48 L 49 68 L 49 86 L 51 86 L 55 68 L 63 48 Z" fill="url(#${p}_cardigan_rib)" opacity="0.9" />
          <circle cx="48" cy="71" r="1" fill="#292524" />
          <circle cx="48" cy="76" r="1" fill="#292524" />
          <circle cx="48" cy="81" r="1" fill="#292524" />
          <circle cx="38" cy="62" r="0.75" fill="#ffffff" opacity="0.8" />
          <circle cx="40" cy="72" r="0.6" fill="#ffffff" opacity="0.75" />
          <circle cx="56" cy="65" r="0.7" fill="#ffffff" opacity="0.8" />
          <circle cx="58" cy="74" r="0.6" fill="#ffffff" opacity="0.7" />
          <circle cx="36" cy="79" r="0.8" fill="#ffffff" opacity="0.7" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="url(#${p}_cardigan)" stroke-width="7" stroke-linecap="round" fill="none" />
          <rect x="23" y="72" width="6" height="3" rx="1" fill="url(#${p}_cardigan_rib)" />
          <circle cx="26" cy="77" r="3.5" fill="url(#${p}_skin)" />
          <circle cx="25" cy="66" r="0.7" fill="#ffffff" opacity="0.75" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="url(#${p}_skin)" />
        <g class="char-eyes">
          <g class="char-eyes-normal">
            <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
            <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
          </g>
        </g>
        <path d="M 43 44 L 38 48 L 45 48 Z" fill="#ffffff" stroke="#d6d3d1" stroke-width="0.5" />
        <path d="M 53 44 L 58 48 L 51 48 Z" fill="#ffffff" stroke="#d6d3d1" stroke-width="0.5" />
        <path d="M 30 26 C 24 12 36 4 48 5 C 60 4 72 12 66 26 C 75 30 73 44 65 48 C 67 39 65 30 63 26 C 58 18 38 18 33 26 C 31 30 29 39 31 48 C 23 44 21 30 30 26 Z" fill="url(#${p}_hair)" stroke="#cbd5e1" stroke-width="0.8" />
        <path d="M 26 22 Q 20 18 24 14 Q 28 17 29 20" fill="url(#${p}_hair)" />
        <path d="M 70 22 Q 76 18 72 14 Q 68 17 67 20" fill="url(#${p}_hair)" />
        <path d="M 40 8 Q 44 2 48 3 Q 48 7 45 8" fill="url(#${p}_hair)" />
        <path d="M 56 8 Q 52 2 48 3 Q 48 7 51 8" fill="url(#${p}_hair)" />
        <path d="M 42 34 Q 48 37 54 34" stroke="url(#${p}_hair)" stroke-width="2.5" stroke-linecap="round" fill="none" />
      `;
      gear = `
        <path d="M 60 52 Q 72 58 78 64" stroke="url(#${p}_cardigan)" stroke-width="7" stroke-linecap="round" fill="none" />
        <rect x="75" y="62" width="6" height="3" rx="1" fill="url(#${p}_cardigan_rib)" />
        <circle cx="79" cy="67" r="4" fill="url(#${p}_skin)" />
        <circle cx="70" cy="56" r="0.7" fill="#ffffff" opacity="0.75" />
        <g class="weapon-container char-weapon-visual relic-float-subtle">
          <circle cx="82" cy="46" r="12" fill="url(#${p}_tensor_orb)" stroke="#ffffff" stroke-width="1.8" />
          <ellipse cx="82" cy="46" rx="16" ry="6" stroke="#f472b6" stroke-width="1.2" fill="none" class="halo-spin-cw" />
          <ellipse cx="82" cy="46" rx="6" ry="16" stroke="#38bdf8" stroke-width="1.2" fill="none" class="halo-spin-ccw" />
        </g>
      `;
    } else if (k === 'babbage') {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_frock`, [{ offset: '0%', color: '#475569' }, { offset: '45%', color: '#334155' }, { offset: '80%', color: '#1e293b' }, { offset: '100%', color: '#0f172a' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_skin`, VectorRegistry.MATERIAL_PRESETS.SKIN, role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_hair`, [{ offset: '0%', color: '#f8fafc' }, { offset: '50%', color: '#cbd5e1' }, { offset: '100%', color: '#94a3b8' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_waistcoat`, [{ offset: '0%', color: '#fef3c7' }, { offset: '50%', color: '#fde68a' }, { offset: '100%', color: '#d97706' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_cog_brass`, VectorRegistry.MATERIAL_PRESETS.BRASS, role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_bronze`, VectorRegistry.MATERIAL_PRESETS.COPPER, role, true)}
        ${VectorRegistry._buildPatternTile(`${p}_pat_gear`, 'circuit')}
      `;
      aura = `
        <circle cx="48" cy="36" r="30" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 4" fill="none" class="halo-spin-cw" />
        <circle cx="48" cy="36" r="22" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 3" fill="none" class="halo-spin-ccw" />
        <circle cx="48" cy="36" r="14" stroke="#b45309" stroke-width="1.5" fill="none" />
      `;
      mantle = `
        <path d="M 28 50 C 22 70 22 105 26 122 C 36 125 60 125 70 122 C 74 105 74 70 68 50 Z" fill="url(#${p}_frock)" stroke="#0f172a" stroke-width="1" />
        <path d="M 28 50 C 22 70 22 105 26 122 C 36 125 60 125 70 122 C 74 105 74 70 68 50 Z" fill="url(#${p}_pat_gear)" class="char-pattern-overlay" />
      `;
      body = `
        <g class="char-limb char-shadow">
          <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
        </g>
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#020617" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#020617" />
        </g>
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_frock)" stroke="#0f172a" stroke-width="1" />
          <path d="M 44 48 L 52 48 L 50 64 L 46 64 Z" fill="url(#${p}_waistcoat)" />
          <line x1="42" y1="62" x2="54" y2="62" stroke="#d97706" stroke-width="1.5" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="url(#${p}_frock)" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="url(#${p}_skin)" />
          <circle cx="26" cy="74" r="3.5" fill="url(#${p}_cog_brass)" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="url(#${p}_skin)" />
        <g class="char-eyes">
          <g class="char-eyes-normal">
            <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
            <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
          </g>
        </g>
        <path d="M 33 26 C 35 15 45 13 48 13 C 53 13 61 15 63 26 C 58 20 52 20 48 24 C 44 19 38 20 33 26 Z" fill="url(#${p}_hair)" />
      `;
      gear = `
        <path d="M 60 52 Q 72 58 78 64" stroke="url(#${p}_frock)" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="url(#${p}_skin)" />
        <g class="weapon-container char-weapon-visual relic-float-subtle">
          <rect x="76" y="24" width="10" height="50" rx="2" fill="url(#${p}_bronze)" stroke="#78350f" stroke-width="1" />
          <circle cx="81" cy="32" r="4" fill="none" stroke="url(#${p}_cog_brass)" stroke-width="1.5" stroke-dasharray="2 1.5" class="halo-spin-cw" />
          <circle cx="81" cy="44" r="4" fill="none" stroke="url(#${p}_cog_brass)" stroke-width="1.5" stroke-dasharray="2 1.5" class="halo-spin-ccw" />
          <circle cx="81" cy="56" r="4" fill="none" stroke="url(#${p}_cog_brass)" stroke-width="1.5" stroke-dasharray="2 1.5" class="halo-spin-cw" />
        </g>
      `;
    } else if (k === 'tesla') {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_tuxedo`, [{ offset: '0%', color: '#1e293b' }, { offset: '40%', color: '#0f172a' }, { offset: '80%', color: '#090d16' }, { offset: '100%', color: '#020617' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_skin`, VectorRegistry.MATERIAL_PRESETS.SKIN, role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_hair`, [{ offset: '0%', color: '#334155' }, { offset: '50%', color: '#0f172a' }, { offset: '100%', color: '#020617' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_tie`, [{ offset: '0%', color: '#c084fc' }, { offset: '50%', color: '#7c3aed' }, { offset: '100%', color: '#4c1d95' }], role, true)}
        ${VectorRegistry._buildRadialGrad(`${p}_induction_core`, '50%', '50%', '50%', [{ offset: '0%', color: '#ffffff' }, { offset: '35%', color: '#c084fc' }, { offset: '70%', color: '#7c3aed' }, { offset: '100%', color: '#3b0764', opacity: 0 }])}
        ${VectorRegistry._buildLinearGrad(`${p}_copper_coil`, VectorRegistry.MATERIAL_PRESETS.COPPER, role, true)}
        ${VectorRegistry._buildPatternTile(`${p}_pat_tesla`, 'circuit')}
      `;
      aura = `
        <circle cx="48" cy="36" r="32" stroke="#a855f7" stroke-width="1.5" stroke-dasharray="4 4" fill="none" class="halo-spin-cw" />
        <circle cx="48" cy="36" r="24" stroke="#c084fc" stroke-width="1.8" stroke-dasharray="3 3" fill="none" class="halo-spin-ccw" />
        <path d="M 48 8 L 52 20 L 44 24 L 54 36 L 46 40 L 48 54" stroke="#e879f9" stroke-width="1.5" fill="none" class="halo-pulse-harmonic" />
      `;
      mantle = `
        <path d="M 28 50 C 22 70 22 105 26 122 C 36 125 60 125 70 122 C 74 105 74 70 68 50 Z" fill="url(#${p}_tuxedo)" stroke="#3b0764" stroke-width="1" />
        <path d="M 28 50 C 22 70 22 105 26 122 C 36 125 60 125 70 122 C 74 105 74 70 68 50 Z" fill="url(#${p}_pat_tesla)" class="char-pattern-overlay" />
      `;
      body = `
        <g class="char-limb char-shadow">
          <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
        </g>
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#0f172a" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#020617" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#0f172a" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#020617" />
        </g>
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_tuxedo)" stroke="#020617" stroke-width="1" />
          <path d="M 44 48 L 52 48 L 50 64 L 46 64 Z" fill="#ffffff" />
          <polygon points="48,52 45,55 48,58 51,55" fill="url(#${p}_tie)" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="url(#${p}_tuxedo)" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="url(#${p}_skin)" />
          <circle cx="26" cy="74" r="4" fill="url(#${p}_induction_core)" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="url(#${p}_skin)" />
        <g class="char-eyes">
          <g class="char-eyes-normal">
            <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
            <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
          </g>
        </g>
        <path d="M 33 26 C 35 13 45 12 48 12 C 51 12 61 13 63 26 C 58 18 52 17 48 20 C 44 17 38 18 33 26 Z" fill="url(#${p}_hair)" />
        <line x1="45" y1="34" x2="51" y2="34" stroke="url(#${p}_hair)" stroke-width="1.2" stroke-linecap="round" />
      `;
      gear = `
        <path d="M 60 52 Q 72 58 78 64" stroke="url(#${p}_tuxedo)" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="url(#${p}_skin)" />
        <g class="weapon-container char-weapon-visual relic-float-subtle">
          <rect x="79" y="32" width="6" height="44" rx="2" fill="url(#${p}_copper_coil)" stroke="#9a3412" stroke-width="1" />
          <circle cx="82" cy="26" r="9" fill="url(#${p}_induction_core)" stroke="#c084fc" stroke-width="1.5" />
          <path d="M 77 36 H 87 M 77 42 H 87 M 77 48 H 87 M 77 54 H 87 M 77 60 H 87 M 77 66 H 87" stroke="#f97316" stroke-width="1.2" />
        </g>
      `;
    } else if (k === 'lovelace') {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_violet`, [{ offset: '0%', color: '#8b5cf6' }, { offset: '35%', color: '#6b21a8' }, { offset: '75%', color: '#4c1d95' }, { offset: '100%', color: '#1e1035' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_punchcard_tape`, [{ offset: '0%', color: '#fef3c7' }, { offset: '50%', color: '#fde68a' }, { offset: '100%', color: '#d97706' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_spindle_brass`, VectorRegistry.MATERIAL_PRESETS.BRASS, role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_gold_filigree`, [{ offset: '0%', color: '#fef08a' }, { offset: '50%', color: '#facc15' }, { offset: '100%', color: '#ca8a04' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_bernoulli_cyan`, [{ offset: '0%', color: '#67e8f9' }, { offset: '50%', color: '#06b6d4' }, { offset: '100%', color: '#0e7490' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_skin`, VectorRegistry.MATERIAL_PRESETS.SKIN, role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_hair`, [{ offset: '0%', color: '#78350f' }, { offset: '45%', color: '#451a03' }, { offset: '85%', color: '#1c1917' }, { offset: '100%', color: '#0c0a09' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_silk_trim`, [{ offset: '0%', color: '#6ee7b7' }, { offset: '50%', color: '#10b981' }, { offset: '100%', color: '#047857' }], role, true)}
        ${VectorRegistry._buildPatternTile(`${p}_pat_jacquard`, 'weave')}
      `;
      aura = `
        <circle cx="48" cy="48" r="32" stroke="url(#${p}_gold_filigree)" stroke-width="1.2" stroke-dasharray="3 3" fill="none" class="halo-spin-cw" opacity="0.75" />
        <path d="M 20 28 C 30 12 66 12 76 28 C 84 44 48 60 48 68 C 48 76 68 84 76 96" stroke="url(#${p}_punchcard_tape)" stroke-width="2.6" stroke-dasharray="4 2" fill="none" class="halo-spin-cw" />
        <text x="48" y="8" text-anchor="middle" font-size="7" fill="#34d399" font-family="JetBrains Mono, monospace" font-weight="700" class="unmirrored-prop">B_n = Bernoulli</text>
      `;
      mantle = `
        <path d="M 28 62 C 16 80 14 108 18 122 C 32 126 64 126 78 122 C 82 108 80 80 68 62 Z" fill="url(#${p}_violet)" stroke="#7c3aed" stroke-width="1.2" />
        <path d="M 28 62 C 16 80 14 108 18 122 C 32 126 64 126 78 122 C 82 108 80 80 68 62 Z" fill="url(#${p}_pat_jacquard)" class="char-pattern-overlay" />
        <path d="M 24 90 C 34 94 62 94 72 90" stroke="url(#${p}_gold_filigree)" stroke-width="1.4" fill="none" stroke-dasharray="4 2" />
        <path d="M 20 110 C 34 114 62 114 76 110" stroke="url(#${p}_punchcard_tape)" stroke-width="1.4" fill="none" stroke-dasharray="3 2" />
      `;
      body = `
        <g class="char-limb char-shadow">
          <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
        </g>
        <g class="char-limb char-leg char-leg-left">
          <rect x="40" y="85" width="7" height="38" rx="2" fill="#3b0764" />
          <rect x="38" y="120" width="11" height="7" rx="2" fill="#090d16" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="7" height="38" rx="2" fill="#3b0764" />
          <rect x="47" y="120" width="11" height="7" rx="2" fill="#090d16" />
        </g>
        <g class="char-limb char-torso">
          <path d="M 34 48 L 62 48 L 57 66 L 65 92 L 31 92 L 39 66 Z" fill="url(#${p}_violet)" stroke="#581c87" stroke-width="1" />
          <path d="M 43 52 L 53 52 L 51 68 L 45 68 Z" fill="url(#${p}_silk_trim)" />
          <circle cx="48" cy="58" r="2" fill="url(#${p}_gold_filigree)" />
          <line x1="43" y1="64" x2="53" y2="64" stroke="url(#${p}_gold_filigree)" stroke-width="1" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="url(#${p}_violet)" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="url(#${p}_skin)" />
          <g class="unmirrored-prop">
            <rect x="18" y="70" width="12" height="16" rx="1" fill="url(#${p}_punchcard_tape)" stroke="#78350f" stroke-width="0.8" />
            <circle cx="22" cy="74" r="0.8" fill="#000" />
            <circle cx="26" cy="78" r="0.8" fill="#000" />
            <circle cx="22" cy="82" r="0.8" fill="#000" />
          </g>
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="url(#${p}_skin)" />
        <g class="char-eyes">
          <g class="char-eyes-normal">
            <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
            <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
          </g>
        </g>
        <circle cx="33" cy="28" r="5.5" fill="url(#${p}_hair)" />
        <circle cx="63" cy="28" r="5.5" fill="url(#${p}_hair)" />
        <path d="M 33 26 Q 48 13 63 26 C 60 17 54 15 48 15 C 42 15 36 17 33 26 Z" fill="url(#${p}_hair)" />
        <circle cx="34" cy="24" r="2" fill="#ffffff" stroke="url(#${p}_gold_filigree)" stroke-width="0.5" />
        <circle cx="62" cy="24" r="2" fill="#ffffff" stroke="url(#${p}_gold_filigree)" stroke-width="0.5" />
        <path d="M 40 18 Q 48 20 56 18" stroke="url(#${p}_gold_filigree)" stroke-width="1.2" fill="none" />
      `;
      gear = `
        <path d="M 60 52 Q 72 58 78 64" stroke="url(#${p}_violet)" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="url(#${p}_skin)" />
        <g class="weapon-container char-weapon-visual relic-float-subtle">
          <polygon points="80,18 85,48 80,78 75,48" fill="url(#${p}_spindle_brass)" stroke="#d97706" stroke-width="1.2" />
          <circle cx="80" cy="48" r="7" stroke="url(#${p}_gold_filigree)" stroke-width="1.5" stroke-dasharray="2 2" fill="none" />
          <line x1="70" y1="48" x2="90" y2="48" stroke="url(#${p}_bernoulli_cyan)" stroke-width="2.2" />
          <circle cx="80" cy="48" r="2.5" fill="url(#${p}_bernoulli_cyan)" />
        </g>
      `;
    } else if (k === 'neumann') {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_suit`, [{ offset: '0%', color: '#475569' }, { offset: '40%', color: '#334155' }, { offset: '75%', color: '#1e293b' }, { offset: '100%', color: '#0f172a' }], role, true)}
        ${VectorRegistry._buildRadialGrad(`${p}_automata_pulse`, '50%', '50%', '50%', [{ offset: '0%', color: '#ecfeff' }, { offset: '30%', color: '#22d3ee' }, { offset: '70%', color: '#0891b2' }, { offset: '100%', color: '#083344', opacity: 0 }])}
        ${VectorRegistry._buildLinearGrad(`${p}_bus_core`, [{ offset: '0%', color: '#34d399' }, { offset: '50%', color: '#10b981' }, { offset: '100%', color: '#064e3b' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_skin`, VectorRegistry.MATERIAL_PRESETS.SKIN, role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_hair`, [{ offset: '0%', color: '#94a3b8' }, { offset: '50%', color: '#475569' }, { offset: '100%', color: '#1e293b' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_tie`, [{ offset: '0%', color: '#ef4444' }, { offset: '50%', color: '#dc2626' }, { offset: '100%', color: '#7f1d1d' }], role, true)}
        ${VectorRegistry._buildPatternTile(`${p}_pat_automata`, 'circuit')}
      `;
      aura = `
        <rect x="24" y="14" width="48" height="48" rx="4" fill="url(#${p}_automata_pulse)" stroke="#06b6d4" stroke-width="1.5" stroke-dasharray="4 2" class="halo-spin-cw" />
        <rect x="32" y="22" width="32" height="32" rx="2" fill="none" stroke="#10b981" stroke-width="1.2" stroke-dasharray="3 3" class="halo-spin-ccw" />
        <text x="48" y="10" text-anchor="middle" font-size="6.5" fill="#06b6d4" font-family="JetBrains Mono, monospace">max min = min max</text>
      `;
      mantle = `
        <path d="M 28 50 C 22 70 22 105 26 122 C 36 125 60 125 70 122 C 74 105 74 70 68 50 Z" fill="url(#${p}_suit)" stroke="#0f172a" stroke-width="1" />
        <path d="M 28 50 C 22 70 22 105 26 122 C 36 125 60 125 70 122 C 74 105 74 70 68 50 Z" fill="url(#${p}_pat_automata)" class="char-pattern-overlay" />
      `;
      body = `
        <g class="char-limb char-shadow">
          <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
        </g>
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#1f2937" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#030712" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#1f2937" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#030712" />
        </g>
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_suit)" stroke="#111827" stroke-width="1" />
          <path d="M 44 48 L 52 48 L 50 64 L 46 64 Z" fill="#ffffff" />
          <polygon points="48,50 46,62 50,62" fill="url(#${p}_tie)" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="url(#${p}_suit)" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="url(#${p}_skin)" />
          <circle cx="26" cy="74" r="3" fill="url(#${p}_bus_core)" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="url(#${p}_skin)" />
        <g class="char-eyes">
          <g class="char-eyes-normal">
            <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
            <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
          </g>
        </g>
        <path d="M 34 26 C 36 15 45 13 48 13 C 53 13 60 15 62 26 Z" fill="url(#${p}_hair)" />
      `;
      gear = `
        <path d="M 60 52 Q 72 58 78 64" stroke="url(#${p}_suit)" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="url(#${p}_skin)" />
        <g class="weapon-container char-weapon-visual relic-float-subtle">
          <rect x="74" y="30" width="16" height="38" rx="3" fill="url(#${p}_bus_core)" stroke="#10b981" stroke-width="1.5" />
          <circle cx="82" cy="40" r="4" fill="#ecfeff" class="halo-pulse-harmonic" />
          <text x="82" y="60" text-anchor="middle" font-size="5" fill="#ffffff" font-family="JetBrains Mono, monospace">EDVAC</text>
        </g>
      `;
    } else if (k === 'shannon') {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_tweed`, [{ offset: '0%', color: '#64748b' }, { offset: '40%', color: '#334155' }, { offset: '75%', color: '#1e293b' }, { offset: '100%', color: '#090d16' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_mantle`, [{ offset: '0%', color: '#2dd4bf' }, { offset: '35%', color: '#14b8a6' }, { offset: '75%', color: '#0f766e' }, { offset: '100%', color: '#042f2e' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_skin`, VectorRegistry.MATERIAL_PRESETS.SKIN, role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_hair`, [{ offset: '0%', color: '#cbd5e1' }, { offset: '50%', color: '#64748b' }, { offset: '100%', color: '#334155' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_tie`, [{ offset: '0%', color: '#2dd4bf' }, { offset: '50%', color: '#0d9488' }, { offset: '100%', color: '#115e59' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_circuit_glow`, [{ offset: '0%', color: '#99f6e4' }, { offset: '40%', color: '#5eead4' }, { offset: '75%', color: '#0d9488' }, { offset: '100%', color: '#134e4a' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_sphere_glow`, [{ offset: '0%', color: '#a7f3d0' }, { offset: '45%', color: '#34d399' }, { offset: '100%', color: '#059669' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_stream_cyan`, [{ offset: '0%', color: '#a5f3fc' }, { offset: '50%', color: '#38bdf8' }, { offset: '100%', color: '#0284c7' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_modulator_brass`, VectorRegistry.MATERIAL_PRESETS.BRASS, role, true)}
        ${VectorRegistry._buildPatternTile(`${p}_pat_signal`, 'circuit')}
      `;
      aura = `
        <path d="M 16 44 C 28 20 42 20 48 36 C 54 52 68 52 80 32" stroke="url(#${p}_circuit_glow)" stroke-width="2.6" fill="none" class="halo-spin-cw" />
        <line x1="28" y1="24" x2="48" y2="18" stroke="#5eead4" stroke-width="1.2" stroke-dasharray="2 2" opacity="0.8" />
        <line x1="48" y1="18" x2="68" y2="24" stroke="#5eead4" stroke-width="1.2" stroke-dasharray="2 2" opacity="0.8" />
        <circle cx="28" cy="24" r="3.5" fill="url(#${p}_sphere_glow)" stroke="#a7f3d0" stroke-width="1" class="relic-float-subtle" />
        <circle cx="68" cy="24" r="3.5" fill="url(#${p}_sphere_glow)" stroke="#a7f3d0" stroke-width="1" class="relic-float-subtle" />
        <circle cx="48" cy="18" r="4" fill="url(#${p}_sphere_glow)" stroke="#a7f3d0" stroke-width="1" class="relic-float-subtle" />
        <text x="48" y="8" text-anchor="middle" font-size="7" fill="#5eead4" font-family="JetBrains Mono, monospace" font-weight="700">H(X)=-Σ P log P</text>
        <text x="24" y="44" font-size="5" fill="#a5f3fc" font-family="JetBrains Mono, monospace" opacity="0.85">0101</text>
        <text x="64" y="44" font-size="5" fill="#a5f3fc" font-family="JetBrains Mono, monospace" opacity="0.85">1010</text>
      `;
      mantle = `
        <path d="M 28 50 C 22 68 22 100 26 118 C 36 120 60 120 70 118 C 74 100 74 68 68 50 Z" fill="url(#${p}_mantle)" stroke="#042f2e" stroke-width="1.2" />
        <path d="M 28 50 C 22 68 22 100 26 118 C 36 120 60 120 70 118 C 74 100 74 68 68 50 Z" fill="url(#${p}_pat_signal)" class="char-pattern-overlay" />
      `;
      body = `
        <g class="char-limb char-shadow">
          <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
        </g>
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#090d16" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#090d16" />
        </g>
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_tweed)" stroke="#1e293b" stroke-width="1.2" />
          <path d="M 44 48 L 48 56 L 52 48 Z" fill="#ffffff" />
          <line x1="48" y1="52" x2="48" y2="72" stroke="url(#${p}_tie)" stroke-width="2.5" />
          <circle cx="48" cy="76" r="1.5" fill="#facc15" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 22 62 26 74" stroke="url(#${p}_tweed)" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="url(#${p}_skin)" />
          <circle cx="22" cy="72" r="3" fill="url(#${p}_sphere_glow)" stroke="#a7f3d0" stroke-width="0.8" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="url(#${p}_skin)" />
        <g class="char-eyes">
          <g class="char-eyes-normal">
            <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
            <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
          </g>
        </g>
        <path d="M 33 26 C 36 16 44 14 48 14 C 52 14 60 16 63 26 Z" fill="url(#${p}_hair)" />
        <circle cx="44" cy="30" r="3" stroke="#14b8a6" stroke-width="1" fill="none" />
        <circle cx="52" cy="30" r="3" stroke="#14b8a6" stroke-width="1" fill="none" />
        <line x1="47" y1="30" x2="49" y2="30" stroke="#14b8a6" stroke-width="1" />
      `;
      gear = `
        <path d="M 60 52 Q 74 60 76 72" stroke="url(#${p}_tweed)" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="76" cy="73" r="3.5" fill="url(#${p}_skin)" />
        <g class="weapon-container char-weapon-visual relic-float-subtle">
          <rect x="76" y="24" width="8" height="46" rx="2" fill="url(#${p}_modulator_brass)" stroke="#0f766e" stroke-width="1" />
          <circle cx="80" cy="30" r="6" fill="#14b8a6" class="halo-pulse-harmonic" />
          <line x1="80" y1="36" x2="80" y2="70" stroke="#5eead4" stroke-width="1.6" />
          <circle cx="84" cy="20" r="3" fill="url(#${p}_sphere_glow)" stroke="#a7f3d0" stroke-width="0.8" />
        </g>
      `;
    } else if (k === 'turing') {
      defs = `
        ${VectorRegistry._buildRadialGrad(`${p}_spectral_halting`, '50%', '50%', '50%', [{ offset: '0%', color: '#ffffff' }, { offset: '20%', color: '#a7f3d0' }, { offset: '40%', color: '#34d399' }, { offset: '65%', color: '#06b6d4' }, { offset: '85%', color: '#047857' }, { offset: '100%', color: '#022c22', opacity: 0 }])}
        ${VectorRegistry._buildLinearGrad(`${p}_matrix_stream`, [{ offset: '0%', color: '#ffffff' }, { offset: '30%', color: '#6ee7b7' }, { offset: '60%', color: '#06b6d4' }, { offset: '85%', color: '#10b981' }, { offset: '100%', color: '#022c22' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_knit_vest`, [{ offset: '0%', color: '#065f46' }, { offset: '35%', color: '#047857' }, { offset: '70%', color: '#064e3b' }, { offset: '100%', color: '#022c22' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_vest_rib`, [{ offset: '0%', color: '#10b981' }, { offset: '50%', color: '#047857' }, { offset: '100%', color: '#064e3b' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_shirt_white`, [{ offset: '0%', color: '#ffffff' }, { offset: '50%', color: '#f1f5f9' }, { offset: '100%', color: '#e2e8f0' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_skin`, VectorRegistry.MATERIAL_PRESETS.SKIN, role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_hair`, [{ offset: '0%', color: '#475569' }, { offset: '40%', color: '#1e293b' }, { offset: '80%', color: '#0f172a' }, { offset: '100%', color: '#020617' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_enigma_rotor`, VectorRegistry.MATERIAL_PRESETS.STEEL, role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_enigma_gold`, VectorRegistry.MATERIAL_PRESETS.GOLD, role, true)}
        ${VectorRegistry._buildPatternTile(`${p}_pat_tape`, 'graph')}
      `;
      aura = `
        <ellipse cx="48" cy="38" rx="40" ry="19" fill="url(#${p}_spectral_halting)" stroke="url(#${p}_matrix_stream)" stroke-width="2" stroke-dasharray="5 2" class="halo-spin-cw" />
        <path d="M 12 38 C 16 14 80 14 84 38 C 88 62 8 62 12 38 Z" stroke="#34d399" stroke-width="1.8" stroke-dasharray="3 2" fill="none" class="halo-spin-ccw" />
        <line x1="16" y1="38" x2="80" y2="38" stroke="#6ee7b7" stroke-width="1.2" stroke-dasharray="4 2" />
        <text x="48" y="7" text-anchor="middle" font-size="6" fill="#a7f3d0" font-family="JetBrains Mono, monospace" font-weight="bold">δ(q,σ)=(p,σ',L/R)</text>
        <text x="48" y="73" text-anchor="middle" font-size="6" fill="#34d399" font-family="JetBrains Mono, monospace">01001001 01101110 01100110</text>
        <text x="14" y="42" font-size="5" fill="#6ee7b7" font-family="JetBrains Mono, monospace">01</text>
        <text x="78" y="42" font-size="5" fill="#6ee7b7" font-family="JetBrains Mono, monospace">10</text>
      `;
      mantle = `
        <path d="M 28 50 C 22 70 22 105 26 122 C 36 125 60 125 70 122 C 74 105 74 70 68 50 Z" fill="url(#${p}_knit_vest)" stroke="#022c22" stroke-width="1" />
        <path d="M 28 50 C 22 70 22 105 26 122 C 36 125 60 125 70 122 C 74 105 74 70 68 50 Z" fill="url(#${p}_pat_tape)" class="char-pattern-overlay" />
      `;
      body = `
        <g class="char-limb char-shadow">
          <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
        </g>
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#475569" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#0f172a" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#475569" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#0f172a" />
        </g>
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_shirt_white)" stroke="#cbd5e1" stroke-width="0.8" />
          <path d="M 33 48 L 42 48 L 48 64 L 54 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_knit_vest)" stroke="#022c22" stroke-width="1" />
          <path d="M 42 48 L 48 64 L 54 48 L 51 48 L 48 59 L 45 48 Z" fill="url(#${p}_vest_rib)" />
          <rect x="37" y="82" width="22" height="4" fill="url(#${p}_vest_rib)" stroke="#022c22" stroke-width="0.5" />
          <path d="M 43 48 L 40 54 L 46 52 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.6" />
          <path d="M 53 48 L 56 54 L 50 52 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.6" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 28 58 29 64" stroke="url(#${p}_shirt_white)" stroke-width="7" stroke-linecap="round" fill="none" />
          <rect x="25" y="62" width="8" height="3" rx="1.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.6" />
          <path d="M 29 65 Q 27 70 26 75" stroke="url(#${p}_skin)" stroke-width="5" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="76" r="3.5" fill="url(#${p}_skin)" />
          <rect x="16" y="68" width="14" height="17" rx="1" fill="#fef3c7" stroke="#78350f" stroke-width="0.8" />
          <line x1="18" y1="72" x2="28" y2="72" stroke="#065f46" stroke-width="0.8" stroke-dasharray="1 2" />
          <line x1="18" y1="76" x2="28" y2="76" stroke="#065f46" stroke-width="0.8" stroke-dasharray="2 1" />
          <line x1="18" y1="80" x2="28" y2="80" stroke="#065f46" stroke-width="0.8" stroke-dasharray="1 1" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="url(#${p}_skin)" />
        <g class="char-eyes">
          <g class="char-eyes-normal">
            <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
            <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
          </g>
        </g>
        <path d="M 33 26 C 35 15 45 13 48 13 C 53 13 61 15 63 26 C 58 20 52 20 48 24 C 44 19 38 20 33 26 Z" fill="url(#${p}_hair)" />
        <path d="M 44 26 C 44 21 47 18 49 18" stroke="url(#${p}_hair)" stroke-width="1.5" stroke-linecap="round" fill="none" />
      `;
      gear = `
        <path d="M 60 52 Q 67 56 70 60" stroke="url(#${p}_shirt_white)" stroke-width="7" stroke-linecap="round" fill="none" />
        <rect x="67" y="58" width="8" height="3" rx="1.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.6" />
        <path d="M 71 61 Q 75 63 78 65" stroke="url(#${p}_skin)" stroke-width="5" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="66" r="4" fill="url(#${p}_skin)" />
        <g class="weapon-container char-weapon-visual relic-float-subtle">
          <circle cx="82" cy="46" r="12" fill="#022c22" stroke="url(#${p}_matrix_stream)" stroke-width="2" />
          <circle cx="82" cy="46" r="8" fill="url(#${p}_enigma_rotor)" stroke="url(#${p}_enigma_gold)" stroke-width="1.5" class="halo-spin-cw" />
          <circle cx="82" cy="46" r="4" fill="#6ee7b7" class="halo-pulse-harmonic" />
          <rect x="80" y="58" width="4" height="23" rx="1.5" fill="url(#${p}_enigma_gold)" stroke="#78350f" stroke-width="1" />
          <line x1="82" y1="68" x2="86" y2="68" stroke="#78350f" stroke-width="1.5" />
          <line x1="82" y1="74" x2="87" y2="74" stroke="#78350f" stroke-width="1.5" />
          <circle cx="82" cy="46" r="17" stroke="#34d399" stroke-width="1.2" stroke-dasharray="3 2" fill="none" class="halo-spin-cw" />
        </g>
      `;
    }

    return { defs, aura, mantle, body, head, gear };
  }


  static MAJOR_KEYS = [
    "student_crammer",
    "student_cs",
    "student_eng",
    "student_acct",
    "student_phys",
    "student_med",
    "student_arch",
    "student_phil",
    "student_chem",
    "student_pharm",
    "student_civil",
    "student_crim",
    "student_kines",
    "student_chef",
    "student_archae",
    "student_finearts",
    "student_dent",
    "student_agri",
    "student_geo",
    "student_law",
    "student_biochem",
    "student_datasci",
    "student_robotics",
    "student_astro",
    "student_neuro",
    "student_materials",
    "student_cyber",
    "student_forensics",
    "student_quant",
    "student_genetics",
  ];

  static normalizeMajorKey(characterKey) {
    const cleanKey = (characterKey || "").toLowerCase().trim();
    const stripped = cleanKey.replace(/^student_/, "");
    if (stripped === "cram" || stripped === "crammer") return "crammer";
    if (stripped === "data_sci" || stripped === "datasci") return "datasci";
    if (stripped === "fine_arts" || stripped === "finearts") return "finearts";
    return stripped;
  }

  static isMajor(characterKey) {
    if (!characterKey) return false;
    const cleanKey = (characterKey || "").toLowerCase().trim();
    const stripped = cleanKey.replace(/^student_/, "");
    const norm = VectorRegistry.normalizeMajorKey(characterKey);
    return VectorRegistry.MAJOR_KEYS.some((k) => {
      const kStripped = k.replace(/^student_/, "");
      return k === cleanKey || kStripped === stripped || kStripped === norm;
    });
  }

  static getMajorLayers(characterKey, options = {}) {
    const k = VectorRegistry.normalizeMajorKey(characterKey);
    const idPrefix = options.idPrefix || "p46";
    const uid = options.uniqueId || Math.random().toString(36).substring(2, 8);
    const p = `${idPrefix}_${k}_${uid}`;
    const role = options.role || "player";

    const mathComp = ["crammer", "cs", "datasci", "cyber", "quant", "phil"];
    const physAstro = ["phys", "astro", "chem", "materials", "geo", "archae"];
    const engineering = ["eng", "civil", "arch", "robotics", "finearts", "chef"];
    const lifeMedical = ["med", "pharm", "biochem", "neuro", "genetics", "dent"];
    const socialJuridical = ["acct", "crim", "law", "forensics", "agri", "kines"];

    if (mathComp.includes(k)) {
      return VectorRegistry._buildMathCompMajorLayers(k, p, role);
    }
    if (physAstro.includes(k)) {
      return VectorRegistry._buildPhysicalAstroMajorLayers(k, p, role);
    }
    if (engineering.includes(k)) {
      return VectorRegistry._buildEngineeringMajorLayers(k, p, role);
    }
    if (lifeMedical.includes(k)) {
      return VectorRegistry._buildLifeMedicalMajorLayers(k, p, role);
    }
    if (socialJuridical.includes(k)) {
      return VectorRegistry._buildSocialJuridicalMajorLayers(k, p, role);
    }

    return VectorRegistry._buildMathCompMajorLayers("crammer", p, role);
  }

  static renderMajorSvg(
    characterKey,
    size = 110,
    role = "player",
    options = {},
  ) {
    const width = size;
    const height = Math.round(size * 1.36);
    const opts = Object.assign({}, options, { role });
    const layers = VectorRegistry.getMajorLayers(characterKey, opts);
    const cleanKey = VectorRegistry.normalizeMajorKey(characterKey);
    const roleClass =
      role === "enemy" ? "character-enemy" : "character-player";
    const flipTransform =
      role === "enemy" ? 'transform="translate(96, 0) scale(-1, 1)"' : "";

    return `<svg width="${width}" height="${height}" viewBox="0 0 96 130" style="overflow: visible !important;" class="character-humanoid-svg ${roleClass} major-avatar major-${cleanKey}"><defs>${layers.defs}</defs><g class="char-limb char-shadow">${layers.shadow}</g><g class="avatar-rig-inner" ${flipTransform}><g class="char-torso-root" id="torsoRoot"><g class="char-limb char-legs char-socket-legs">${layers.legs}</g><g class="char-layer char-attire-layer char-socket-torso">${layers.attire}</g><g class="char-layer char-head-layer char-socket-head">${layers.head}</g><g class="char-layer char-instrument-layer char-socket-weapon">${layers.instrument}</g></g></g></svg>`.trim();
  }

  static _buildMathCompMajorLayers(k, p, role) {
    let defs = "";
    let shadow = `<ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />`;
    let legs = "";
    let attire = "";
    let head = "";
    let instrument = "";

    if (k === "crammer" || k === "cram") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_blazer`, [{ offset: '0%', color: '#1e3a8a' }, { offset: '60%', color: '#172554' }, { offset: '100%', color: '#0b132b' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_books`, [{ offset: '0%', color: '#f59e0b' }, { offset: '60%', color: '#b45309' }, { offset: '100%', color: '#78350f' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_pants`, [{ offset: '0%', color: '#475569' }, { offset: '100%', color: '#1e293b' }], role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="url(#${p}_pants)" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#f8fafc" stroke="#dc2626" stroke-width="0.8" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="url(#${p}_pants)" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#f8fafc" stroke="#dc2626" stroke-width="0.8" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_blazer)" stroke="#1e293b" stroke-width="1" />
          <path d="M 44 48 L 52 48 L 49 66 L 47 66 Z" fill="#ffffff" />
          <path d="M 47 52 L 50 52 L 49 68 L 47 68 Z" fill="#ef4444" />
          <rect x="36" y="60" width="7" height="6" rx="1" fill="#1e293b" />
          <line x1="39" y1="58" x2="39" y2="61" stroke="#fbbf24" stroke-width="1" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
          <rect x="18" y="70" width="11" height="13" rx="1" fill="url(#${p}_books)" stroke="#94a3b8" stroke-width="0.8" transform="rotate(8 23 76)" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
          <path d="M 41 33 Q 44 35 46 33" stroke="#94a3b8" stroke-width="0.8" fill="none" />
          <path d="M 50 33 Q 53 35 55 33" stroke="#94a3b8" stroke-width="0.8" fill="none" />
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 C 58 18 52 16 48 18 C 44 16 38 18 33 26 Z" fill="#1e293b" />
        <path d="M 36 28 Q 48 20 60 28" stroke="#dc2626" stroke-width="1.8" fill="none" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="74" y="44" width="16" height="6" rx="1" fill="#ef4444" stroke="#991b1b" stroke-width="0.8" />
          <rect x="73" y="50" width="18" height="7" rx="1" fill="url(#${p}_books)" stroke="#78350f" stroke-width="0.8" />
          <rect x="71" y="57" width="22" height="9" rx="1.5" fill="url(#${p}_blazer)" stroke="#1e293b" stroke-width="0.8" />
          <line x1="75" y1="46" x2="87" y2="46" stroke="#fef2f2" stroke-width="0.8" />
          <line x1="75" y1="53" x2="88" y2="53" stroke="#fef3c7" stroke-width="0.8" />
          <line x1="74" y1="61" x2="90" y2="61" stroke="#f8fafc" stroke-width="0.8" />
        </g>
      `;
    } else if (k === "cs") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_hoodie`, [{ offset: '0%', color: '#1e293b' }, { offset: '60%', color: '#0f172a' }, { offset: '100%', color: '#020617' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_deck`, [{ offset: '0%', color: '#06b6d4' }, { offset: '60%', color: '#0891b2' }, { offset: '100%', color: '#164e63' }], role, true)}
        ${VectorRegistry._buildPatternTile(`${p}_pat_circuit`, 'circuit')}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#0f172a" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#0284c7" stroke="#22d3ee" stroke-width="0.8" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#0f172a" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#0284c7" stroke="#22d3ee" stroke-width="0.8" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_hoodie)" stroke="#0f172a" stroke-width="1" />
          <path d="M 40 48 L 48 64 L 56 48 Z" fill="#0284c7" />
          <line x1="43" y1="52" x2="43" y2="78" stroke="#06b6d4" stroke-width="1.2" />
          <line x1="53" y1="52" x2="53" y2="78" stroke="#06b6d4" stroke-width="1.2" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#0f172a" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
          <rect x="22" y="70" width="8" height="8" rx="1" fill="url(#${p}_deck)" stroke="#22d3ee" stroke-width="0.8" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#06b6d4" />
          <circle cx="53" cy="30" r="1.5" fill="#06b6d4" />
        </g>
        <path d="M 30 24 C 32 10 64 10 66 24 C 68 40 64 48 58 50 C 54 44 54 36 54 36 C 42 36 42 44 38 50 C 32 48 28 40 30 24 Z" fill="url(#${p}_hoodie)" stroke="#0284c7" stroke-width="1" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#0f172a" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="72" y="44" width="22" height="15" rx="2" fill="url(#${p}_deck)" stroke="#22d3ee" stroke-width="1.2" />
          <rect x="72" y="44" width="22" height="15" rx="2" fill="url(#${p}_pat_circuit)" class="char-pattern-overlay" />
          <rect x="75" y="47" width="16" height="8" rx="1" fill="#020617" />
          <line x1="77" y1="51" x2="85" y2="51" stroke="#22d3ee" stroke-width="1" />
          <circle cx="88" cy="57" r="1" fill="#22c55e" />
        </g>
      `;
    } else if (k === "datasci") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_vest`, [{ offset: '0%', color: '#1e293b' }, { offset: '100%', color: '#0f172a' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_slate`, VectorRegistry.MATERIAL_PRESETS.GLASS, role, true)}
        ${VectorRegistry._buildPatternTile(`${p}_pat_grid`, 'graph')}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#334155" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#334155" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_vest)" stroke="#0f172a" stroke-width="1" />
          <path d="M 44 48 L 52 48 L 50 64 L 46 64 Z" fill="#0284c7" />
          <line x1="48" y1="50" x2="48" y2="82" stroke="#38bdf8" stroke-width="1" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#38bdf8" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 14 60 14 63 26 Z" fill="#1e293b" />
        <rect x="40" y="27" width="6" height="5" rx="1" fill="none" stroke="#0284c7" stroke-width="1" />
        <rect x="50" y="27" width="6" height="5" rx="1" fill="none" stroke="#0284c7" stroke-width="1" />
        <line x1="46" y1="29" x2="50" y2="29" stroke="#0284c7" stroke-width="1" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#38bdf8" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="74" y="38" width="18" height="26" rx="2" fill="url(#${p}_slate)" stroke="#38bdf8" stroke-width="1" />
          <rect x="74" y="38" width="18" height="26" rx="2" fill="url(#${p}_pat_grid)" class="char-pattern-overlay" />
          <path d="M 76 56 Q 82 50 85 46 Q 88 42 90 44" stroke="#0284c7" stroke-width="1.2" fill="none" />
          <circle cx="85" cy="46" r="1.5" fill="#f59e0b" />
        </g>
      `;
    } else if (k === "cyber") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_trench`, [{ offset: '0%', color: '#1e293b' }, { offset: '60%', color: '#0f172a' }, { offset: '100%', color: '#020617' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_probe`, [{ offset: '0%', color: '#22c55e' }, { offset: '50%', color: '#16a34a' }, { offset: '100%', color: '#14532d' }], role, true)}
        ${VectorRegistry._buildPatternTile(`${p}_pat_circuit`, 'circuit')}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#0f172a" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#1e293b" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#0f172a" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#1e293b" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 31 48 L 65 48 L 61 95 L 35 95 Z" fill="url(#${p}_trench)" stroke="#0f172a" stroke-width="1" />
          <path d="M 44 48 L 52 48 L 50 68 L 46 68 Z" fill="#16a34a" />
          <line x1="36" y1="62" x2="33" y2="82" stroke="#22c55e" stroke-width="1.2" />
          <line x1="60" y1="62" x2="63" y2="82" stroke="#06b6d4" stroke-width="1.2" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 32 52 Q 22 64 24 74" stroke="#1e293b" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="24" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <rect x="40" y="28" width="16" height="4" rx="1" fill="#0f172a" />
          <line x1="41" y1="30" x2="55" y2="30" stroke="#22c55e" stroke-width="1.2" />
        </g>
        <path d="M 33 26 C 36 14 60 14 63 26 Z" fill="#0f172a" />
      `;
      instrument = `
        <path d="M 62 52 Q 74 58 80 64" stroke="#1e293b" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="81" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <line x1="81" y1="64" x2="85" y2="34" stroke="url(#${p}_probe)" stroke-width="3" stroke-linecap="round" />
          <circle cx="85" cy="32" r="2.5" fill="#22c55e" />
          <path d="M 83 45 Q 88 52 83 60" stroke="#06b6d4" stroke-width="1" fill="none" />
        </g>
      `;
    } else if (k === "quant") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_waistcoat`, [{ offset: '0%', color: '#1e293b' }, { offset: '100%', color: '#0f172a' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_ticker`, VectorRegistry.MATERIAL_PRESETS.BRASS, role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_ribbon`, [{ offset: '0%', color: '#fef3c7' }, { offset: '100%', color: '#fde68a' }], role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_waistcoat)" stroke="#0f172a" stroke-width="1" />
          <path d="M 44 48 L 52 48 L 49 66 L 47 66 Z" fill="#ffffff" />
          <path d="M 47 52 L 50 52 L 49 68 L 47 68 Z" fill="#059669" />
          <circle cx="48" cy="56" r="1" fill="url(#${p}_ticker)" />
          <circle cx="48" cy="62" r="1" fill="url(#${p}_ticker)" />
          <circle cx="48" cy="68" r="1" fill="url(#${p}_ticker)" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#ffffff" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
          <rect x="23" y="60" width="6" height="3" fill="#d97706" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 Z" fill="#334155" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#ffffff" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="74" y="46" width="18" height="14" rx="2" fill="url(#${p}_ticker)" stroke="#78350f" stroke-width="1" />
          <circle cx="83" cy="53" r="3" fill="#0f172a" />
          <path d="M 83 46 Q 87 36 82 28 Q 78 20 84 14" stroke="url(#${p}_ribbon)" stroke-width="2.5" fill="none" />
        </g>
      `;
    } else if (k === "phil") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_robe`, [{ offset: '0%', color: '#f8fafc' }, { offset: '60%', color: '#e2e8f0' }, { offset: '100%', color: '#cbd5e1' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_parchment`, [{ offset: '0%', color: '#fef3c7' }, { offset: '60%', color: '#fde68a' }, { offset: '100%', color: '#d97706' }], role, true)}
        ${VectorRegistry._buildPatternTile(`${p}_pat_grain`, 'weave')}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#cbd5e1" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#78350f" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#cbd5e1" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#78350f" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 61 95 L 35 95 Z" fill="url(#${p}_robe)" stroke="#94a3b8" stroke-width="1" />
          <path d="M 38 48 L 58 48 L 52 75 L 44 75 Z" fill="#b45309" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#f8fafc" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 Z" fill="#94a3b8" />
        <path d="M 40 34 C 40 44 48 48 48 48 C 48 48 56 44 56 34 Z" fill="#cbd5e1" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#f8fafc" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle unmirrored-prop">
          <rect x="76" y="32" width="14" height="42" rx="2" fill="url(#${p}_parchment)" stroke="#b45309" stroke-width="1" />
          <line x1="79" y1="38" x2="87" y2="38" stroke="#78350f" stroke-width="0.8" />
          <line x1="79" y1="44" x2="87" y2="44" stroke="#78350f" stroke-width="0.8" />
          <line x1="79" y1="50" x2="87" y2="50" stroke="#78350f" stroke-width="0.8" />
          <line x1="79" y1="56" x2="87" y2="56" stroke="#78350f" stroke-width="0.8" />
        </g>
      `;
    }

    return { defs, shadow, legs, attire, head, instrument };
  }

  static _buildPhysicalAstroMajorLayers(k, p, role) {
    let defs = "";
    let shadow = `<ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />`;
    let legs = "";
    let attire = "";
    let head = "";
    let instrument = "";

    if (k === "phys") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_sweater`, [{ offset: '0%', color: '#78350f' }, { offset: '60%', color: '#522306' }, { offset: '100%', color: '#291102' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_caliper`, VectorRegistry.MATERIAL_PRESETS.BRASS, role, true)}
        ${VectorRegistry._buildPatternTile(`${p}_pat_tweed`, 'weave')}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#334155" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#451a03" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#334155" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#451a03" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_sweater)" stroke="#451a03" stroke-width="1" />
          <path d="M 44 48 L 52 48 L 50 64 L 46 64 Z" fill="#ffffff" />
          <path d="M 48 50 L 48 78" stroke="#b45309" stroke-width="2" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#78350f" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 Z" fill="#475569" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#78350f" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="80" y="32" width="4" height="42" rx="1" fill="url(#${p}_caliper)" stroke="#92400e" stroke-width="0.8" />
          <rect x="76" y="38" width="12" height="7" rx="1" fill="url(#${p}_caliper)" stroke="#78350f" stroke-width="0.8" />
          <line x1="77" y1="41" x2="87" y2="41" stroke="#451a03" stroke-width="0.8" />
        </g>
      `;
    } else if (k === "astro") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_coat`, [{ offset: '0%', color: '#1e1b4b' }, { offset: '60%', color: '#0f172a' }, { offset: '100%', color: '#020617' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_astrolabe`, VectorRegistry.MATERIAL_PRESETS.BRASS, role, true)}
        ${VectorRegistry._buildRadialGrad(`${p}_star_glow`, '50%', '50%', '50%', [{ offset: '0%', color: '#fef08a' }, { offset: '40%', color: '#38bdf8' }, { offset: '100%', color: '#1e1b4b', opacity: 0 }])}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e1b4b" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e1b4b" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 61 95 L 35 95 Z" fill="url(#${p}_coat)" stroke="#312e81" stroke-width="1" />
          <circle cx="42" cy="62" r="1.5" fill="#fde047" />
          <circle cx="54" cy="70" r="1.5" fill="#fde047" />
          <circle cx="46" cy="80" r="1.5" fill="#fde047" />
          <line x1="42" y1="62" x2="54" y2="70" stroke="#818cf8" stroke-width="0.8" stroke-dasharray="1 1" />
          <line x1="54" y1="70" x2="46" y2="80" stroke="#818cf8" stroke-width="0.8" stroke-dasharray="1 1" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#1e1b4b" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#38bdf8" />
          <circle cx="53" cy="30" r="1.5" fill="#38bdf8" />
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 Z" fill="#1e1b4b" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#1e1b4b" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <circle cx="82" cy="48" r="12" fill="none" stroke="url(#${p}_astrolabe)" stroke-width="2" />
          <circle cx="82" cy="48" r="6" fill="url(#${p}_star_glow)" stroke="#ca8a04" stroke-width="1" />
          <line x1="72" y1="48" x2="92" y2="48" stroke="url(#${p}_astrolabe)" stroke-width="1.2" />
          <line x1="82" y1="38" x2="82" y2="58" stroke="url(#${p}_astrolabe)" stroke-width="1.2" />
        </g>
      `;
    } else if (k === "chem") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_flask`, [{ offset: '0%', color: '#34d399' }, { offset: '60%', color: '#059669' }, { offset: '100%', color: '#064e3b' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_apron`, [{ offset: '0%', color: '#475569' }, { offset: '60%', color: '#334155' }, { offset: '100%', color: '#1e293b' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_glass`, VectorRegistry.MATERIAL_PRESETS.GLASS, role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#334155" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#334155" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 88 L 37 88 Z" fill="url(#${p}_apron)" stroke="#1e293b" stroke-width="1" />
          <rect x="42" y="60" width="12" height="12" rx="2" fill="#1e293b" />
          <line x1="44" y1="52" x2="52" y2="52" stroke="#cbd5e1" stroke-width="1.5" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#475569" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
          <rect x="22" y="70" width="8" height="8" rx="1" fill="#0f172a" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <rect x="38" y="27" width="20" height="6" rx="2" fill="url(#${p}_glass)" stroke="#0284c7" stroke-width="1" />
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 Z" fill="#475569" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#475569" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <polygon points="80,40 84,40 89,58 75,58" fill="url(#${p}_flask)" stroke="#059669" stroke-width="1" />
          <rect x="80" y="34" width="4" height="6" fill="url(#${p}_glass)" stroke="#38bdf8" stroke-width="0.8" />
          <circle cx="82" cy="50" r="1" fill="#ffffff" />
          <circle cx="85" cy="54" r="1.2" fill="#ffffff" />
        </g>
      `;
    } else if (k === "materials") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_apron`, [{ offset: '0%', color: '#78350f' }, { offset: '60%', color: '#451a03' }, { offset: '100%', color: '#1c0d02' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_tongs`, VectorRegistry.MATERIAL_PRESETS.STEEL, role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#1c0d02" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#1c0d02" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 90 L 37 90 Z" fill="url(#${p}_apron)" stroke="#451a03" stroke-width="1.2" />
          <line x1="42" y1="48" x2="42" y2="70" stroke="#b45309" stroke-width="2" />
          <line x1="54" y1="48" x2="54" y2="70" stroke="#b45309" stroke-width="2" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#78350f" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="4" fill="#451a03" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 Z" fill="#1e293b" />
        <rect x="36" y="24" width="24" height="8" rx="2" fill="#064e3b" stroke="#047857" stroke-width="1" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#78350f" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#451a03" />
        <g class="academic-instrument relic-float-subtle">
          <path d="M 76 34 L 84 62 M 86 34 L 80 62" stroke="url(#${p}_tongs)" stroke-width="2.5" stroke-linecap="round" />
          <circle cx="81" cy="46" r="3.5" fill="#f97316" stroke="#ea580c" stroke-width="1" />
        </g>
      `;
    } else if (k === "geo") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_vest`, [{ offset: '0%', color: '#a16207' }, { offset: '60%', color: '#713f12' }, { offset: '100%', color: '#451a03' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_hammer`, VectorRegistry.MATERIAL_PRESETS.STEEL, role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#713f12" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#451a03" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#713f12" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#451a03" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_vest)" stroke="#451a03" stroke-width="1" />
          <rect x="37" y="58" width="8" height="8" rx="1" fill="#854d0e" />
          <rect x="51" y="58" width="8" height="8" rx="1" fill="#854d0e" />
          <line x1="48" y1="48" x2="48" y2="86" stroke="#451a03" stroke-width="1.5" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#a16207" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <ellipse cx="48" cy="22" rx="18" ry="6" fill="#713f12" stroke="#451a03" stroke-width="1" />
        <rect x="40" y="14" width="16" height="8" rx="2" fill="#854d0e" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#a16207" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <line x1="79" y1="65" x2="83" y2="34" stroke="#78350f" stroke-width="3" stroke-linecap="round" />
          <rect x="76" y="32" width="14" height="6" rx="1.5" fill="url(#${p}_hammer)" stroke="#475569" stroke-width="1" />
          <polygon points="76,32 72,35 76,38" fill="url(#${p}_hammer)" />
        </g>
      `;
    } else if (k === "archae") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_safari`, [{ offset: '0%', color: '#b45309' }, { offset: '60%', color: '#78350f' }, { offset: '100%', color: '#451a03' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_trowel`, VectorRegistry.MATERIAL_PRESETS.BRASS, role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#78350f" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#451a03" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#78350f" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#451a03" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_safari)" stroke="#451a03" stroke-width="1" />
          <path d="M 40 48 Q 48 56 56 48 L 52 56 Q 48 58 44 56 Z" fill="#fef3c7" stroke="#d97706" stroke-width="0.8" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#b45309" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 Z" fill="#451a03" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#b45309" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <polygon points="82,34 88,48 76,48" fill="url(#${p}_trowel)" stroke="#92400e" stroke-width="1" />
          <rect x="80" y="48" width="4" height="16" rx="1" fill="#78350f" stroke="#451a03" stroke-width="0.8" />
        </g>
      `;
    }

    return { defs, shadow, legs, attire, head, instrument };
  }

  static _buildEngineeringMajorLayers(k, p, role) {
    let defs = "";
    let shadow = `<ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />`;
    let legs = "";
    let attire = "";
    let head = "";
    let instrument = "";

    if (k === "eng") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_overalls`, [{ offset: '0%', color: '#0284c7' }, { offset: '60%', color: '#0369a1' }, { offset: '100%', color: '#075985' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_sliderule`, [{ offset: '0%', color: '#fffdf5' }, { offset: '60%', color: '#fef08a' }, { offset: '100%', color: '#d97706' }], role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#0369a1" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#0369a1" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_overalls)" stroke="#075985" stroke-width="1" />
          <line x1="48" y1="48" x2="48" y2="86" stroke="#0c4a6e" stroke-width="1.5" />
          <rect x="37" y="58" width="7" height="6" rx="1" fill="#075985" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#0284c7" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 Z" fill="#0f172a" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#0284c7" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="74" y="36" width="6" height="38" rx="1" fill="url(#${p}_sliderule)" stroke="#b45309" stroke-width="0.8" />
          <rect x="73" y="48" width="8" height="10" rx="1" fill="rgba(255,255,255,0.7)" stroke="#38bdf8" stroke-width="0.8" />
          <line x1="77" y1="53" x2="77" y2="53" stroke="#dc2626" stroke-width="1.2" />
        </g>
      `;
    } else if (k === "civil") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_hivis`, [{ offset: '0%', color: '#84cc16' }, { offset: '60%', color: '#65a30d' }, { offset: '100%', color: '#4d7c0f' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_theodolite`, VectorRegistry.MATERIAL_PRESETS.BRASS, role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#334155" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#854d0e" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#334155" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#854d0e" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_hivis)" stroke="#4d7c0f" stroke-width="1" />
          <line x1="34" y1="64" x2="62" y2="64" stroke="#f8fafc" stroke-width="2.5" />
          <line x1="35" y1="74" x2="61" y2="74" stroke="#f8fafc" stroke-width="2.5" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#84cc16" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 34 26 C 36 12 60 12 62 26 Z" fill="#facc15" stroke="#eab308" stroke-width="1" />
        <rect x="30" y="24" width="36" height="4" rx="2" fill="#facc15" stroke="#eab308" stroke-width="0.8" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#84cc16" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <line x1="82" y1="46" x2="74" y2="74" stroke="#78350f" stroke-width="2" />
          <line x1="82" y1="46" x2="90" y2="74" stroke="#78350f" stroke-width="2" />
          <circle cx="82" cy="46" r="4" fill="url(#${p}_theodolite)" stroke="#ca8a04" stroke-width="1" />
          <rect x="76" y="42" width="12" height="4" rx="1" fill="#334155" />
        </g>
      `;
    } else if (k === "arch") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_turtleneck`, [{ offset: '0%', color: '#1e293b' }, { offset: '60%', color: '#0f172a' }, { offset: '100%', color: '#020617' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_scale`, VectorRegistry.MATERIAL_PRESETS.STEEL, role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#0f172a" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#020617" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#0f172a" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#020617" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_turtleneck)" stroke="#020617" stroke-width="1" />
          <rect x="42" y="46" width="12" height="8" rx="2" fill="#0f172a" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#1e293b" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
          <rect x="18" y="58" width="6" height="32" rx="3" fill="#334155" stroke="#0f172a" stroke-width="0.8" transform="rotate(-15 21 74)" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="43" cy="30" r="3" fill="none" stroke="#0f172a" stroke-width="0.8" />
          <circle cx="53" cy="30" r="3" fill="none" stroke="#0f172a" stroke-width="0.8" />
          <line x1="46" y1="30" x2="50" y2="30" stroke="#0f172a" stroke-width="0.8" />
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 Z" fill="#0f172a" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#1e293b" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <polygon points="76,34 82,34 88,72 82,72" fill="url(#${p}_scale)" stroke="#64748b" stroke-width="0.8" />
          <line x1="82" y1="38" x2="82" y2="68" stroke="#0f172a" stroke-width="0.8" />
        </g>
      `;
    } else if (k === "robotics") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_mech`, [{ offset: '0%', color: '#475569' }, { offset: '60%', color: '#334155' }, { offset: '100%', color: '#0f172a' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_welder`, [{ offset: '0%', color: '#38bdf8' }, { offset: '60%', color: '#0284c7' }, { offset: '100%', color: '#0369a1' }], role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#334155" />
          <line x1="38" y1="90" x2="38" y2="115" stroke="#94a3b8" stroke-width="2" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#334155" />
          <line x1="58" y1="90" x2="58" y2="115" stroke="#94a3b8" stroke-width="2" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_mech)" stroke="#0f172a" stroke-width="1.2" />
          <rect x="42" y="56" width="12" height="14" rx="2" fill="#1e293b" />
          <circle cx="48" cy="63" r="3" fill="#06b6d4" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#64748b" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#94a3b8" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="3.5" fill="#06b6d4" stroke="#0891b2" stroke-width="1" />
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 Z" fill="#334155" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#64748b" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#94a3b8" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="78" y="44" width="8" height="24" rx="2" fill="url(#${p}_welder)" stroke="#0284c7" stroke-width="1" />
          <line x1="82" y1="44" x2="82" y2="34" stroke="#cbd5e1" stroke-width="2" />
          <circle cx="82" cy="32" r="3" fill="#38bdf8" />
        </g>
      `;
    } else if (k === "finearts") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_smock`, [{ offset: '0%', color: '#f1f5f9' }, { offset: '60%', color: '#cbd5e1' }, { offset: '100%', color: '#94a3b8' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_palette`, [{ offset: '0%', color: '#b45309' }, { offset: '60%', color: '#78350f' }, { offset: '100%', color: '#451a03' }], role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 88 L 37 88 Z" fill="url(#${p}_smock)" stroke="#94a3b8" stroke-width="1" />
          <circle cx="42" cy="62" r="2" fill="#ef4444" />
          <circle cx="52" cy="72" r="2.5" fill="#3b82f6" />
          <circle cx="46" cy="80" r="1.8" fill="#facc15" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#f1f5f9" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
          <ellipse cx="22" cy="74" rx="8" ry="6" fill="url(#${p}_palette)" stroke="#451a03" stroke-width="0.8" />
          <circle cx="18" cy="72" r="1" fill="#ef4444" />
          <circle cx="22" cy="71" r="1" fill="#3b82f6" />
          <circle cx="25" cy="74" r="1" fill="#facc15" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <ellipse cx="46" cy="18" rx="14" ry="5" fill="#1e293b" transform="rotate(-12 46 18)" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#f1f5f9" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <line x1="79" y1="65" x2="85" y2="34" stroke="#78350f" stroke-width="2.5" stroke-linecap="round" />
          <polygon points="84,34 86,34 85,28" fill="#3b82f6" stroke="#1d4ed8" stroke-width="0.8" />
        </g>
      `;
    } else if (k === "chef") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_chefcoat`, [{ offset: '0%', color: '#ffffff' }, { offset: '60%', color: '#f1f5f9' }, { offset: '100%', color: '#cbd5e1' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_knife`, VectorRegistry.MATERIAL_PRESETS.STEEL, role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_chefcoat)" stroke="#cbd5e1" stroke-width="1" />
          <circle cx="44" cy="56" r="1.2" fill="#0f172a" />
          <circle cx="52" cy="56" r="1.2" fill="#0f172a" />
          <circle cx="44" cy="66" r="1.2" fill="#0f172a" />
          <circle cx="52" cy="66" r="1.2" fill="#0f172a" />
          <circle cx="44" cy="76" r="1.2" fill="#0f172a" />
          <circle cx="52" cy="76" r="1.2" fill="#0f172a" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#ffffff" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 36 22 L 60 22 L 64 6 L 32 6 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
        <rect x="36" y="20" width="24" height="4" fill="#e2e8f0" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#ffffff" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <path d="M 80 62 L 80 34 L 88 40 L 88 58 Z" fill="url(#${p}_knife)" stroke="#64748b" stroke-width="0.8" />
          <rect x="78" y="60" width="4" height="12" rx="1" fill="#451a03" stroke="#1c0d02" stroke-width="0.8" />
        </g>
      `;
    }

    return { defs, shadow, legs, attire, head, instrument };
  }

  static _buildLifeMedicalMajorLayers(k, p, role) {
    let defs = "";
    let shadow = `<ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />`;
    let legs = "";
    let attire = "";
    let head = "";
    let instrument = "";

    if (k === "med") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_medcoat`, [{ offset: '0%', color: '#ffffff' }, { offset: '60%', color: '#f8fafc' }, { offset: '100%', color: '#e2e8f0' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_stethoscope`, VectorRegistry.MATERIAL_PRESETS.STEEL, role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#0284c7" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#f8fafc" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#0284c7" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#f8fafc" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 88 L 37 88 Z" fill="url(#${p}_medcoat)" stroke="#cbd5e1" stroke-width="1" />
          <path d="M 44 48 L 52 48 L 50 68 L 46 68 Z" fill="#0284c7" />
          <path d="M 40 48 C 38 60 44 68 48 68 C 52 68 58 60 56 48" stroke="#334155" stroke-width="1.8" fill="none" />
          <circle cx="48" cy="70" r="2.5" fill="#94a3b8" stroke="#475569" stroke-width="0.8" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#ffffff" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
          <rect x="18" y="68" width="12" height="15" rx="1.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.8" />
          <line x1="20" y1="72" x2="28" y2="72" stroke="#dc2626" stroke-width="1" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 14 60 14 63 26 Z" fill="#0284c7" />
        <rect x="34" y="22" width="28" height="5" rx="2" fill="#0369a1" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#ffffff" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <line x1="78" y1="64" x2="82" y2="40" stroke="url(#${p}_stethoscope)" stroke-width="2.5" stroke-linecap="round" />
          <polygon points="82,40 85,32 82,34 79,32" fill="#e2e8f0" stroke="#64748b" stroke-width="0.8" />
          <circle cx="82" cy="34" r="1.5" fill="#ffffff" />
        </g>
      `;
    } else if (k === "pharm") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_apoth`, [{ offset: '0%', color: '#065f46' }, { offset: '60%', color: '#047857' }, { offset: '100%', color: '#022c22' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_vials`, [{ offset: '0%', color: '#38bdf8' }, { offset: '100%', color: '#818cf8' }], role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#064e3b" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#78350f" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#064e3b" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#78350f" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_apoth)" stroke="#022c22" stroke-width="1" />
          <line x1="36" y1="52" x2="60" y2="82" stroke="#78350f" stroke-width="3" />
          <circle cx="43" cy="62" r="2" fill="url(#${p}_vials)" />
          <circle cx="48" cy="67" r="2" fill="#a855f7" />
          <circle cx="53" cy="72" r="2" fill="#22c55e" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#065f46" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 Z" fill="#064e3b" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#065f46" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="78" y="40" width="8" height="18" rx="3" fill="url(#${p}_vials)" stroke="#0284c7" stroke-width="1" />
          <rect x="80" y="36" width="4" height="4" fill="#78350f" />
        </g>
      `;
    } else if (k === "biochem") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_hazmat`, [{ offset: '0%', color: '#f59e0b' }, { offset: '60%', color: '#d97706' }, { offset: '100%', color: '#92400e' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_canister`, VectorRegistry.MATERIAL_PRESETS.STEEL, role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#d97706" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#1e293b" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#d97706" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#1e293b" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 32 48 L 64 48 L 60 92 L 36 92 Z" fill="url(#${p}_hazmat)" stroke="#92400e" stroke-width="1.2" />
          <circle cx="48" cy="66" r="6" fill="#0f172a" />
          <circle cx="48" cy="66" r="3" fill="#facc15" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 33 52 Q 22 64 24 74" stroke="#f59e0b" stroke-width="8" stroke-linecap="round" fill="none" />
          <circle cx="24" cy="75" r="4.5" fill="#1e293b" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <circle cx="48" cy="30" r="16" fill="url(#${p}_hazmat)" stroke="#b45309" stroke-width="1.2" />
        <ellipse cx="48" cy="28" rx="10" ry="7" fill="#0284c7" stroke="#38bdf8" stroke-width="1" />
      `;
      instrument = `
        <path d="M 62 52 Q 74 58 80 64" stroke="#f59e0b" stroke-width="8" stroke-linecap="round" fill="none" />
        <circle cx="81" cy="65" r="4.5" fill="#1e293b" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="74" y="38" width="14" height="26" rx="4" fill="url(#${p}_canister)" stroke="#475569" stroke-width="1" />
          <circle cx="81" cy="51" r="2.5" fill="#e11d48" />
        </g>
      `;
    } else if (k === "neuro") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_neuro`, [{ offset: '0%', color: '#1e293b' }, { offset: '60%', color: '#0f172a' }, { offset: '100%', color: '#020617' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_wrist`, [{ offset: '0%', color: '#22d3ee' }, { offset: '100%', color: '#0891b2' }], role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#0f172a" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#334155" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#0f172a" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#334155" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_neuro)" stroke="#0f172a" stroke-width="1" />
          <line x1="38" y1="52" x2="26" y2="72" stroke="#c084fc" stroke-width="1.2" />
          <line x1="40" y1="52" x2="28" y2="72" stroke="#38bdf8" stroke-width="1.2" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#1e293b" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
          <rect x="22" y="68" width="8" height="8" rx="2" fill="url(#${p}_wrist)" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#c084fc" />
          <circle cx="53" cy="30" r="1.5" fill="#c084fc" />
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 Z" fill="#0f172a" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#1e293b" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <circle cx="82" cy="46" r="10" fill="none" stroke="#c084fc" stroke-width="1.5" />
          <path d="M 74 46 Q 78 38 82 46 Q 86 54 90 46" stroke="#38bdf8" stroke-width="1.2" fill="none" />
        </g>
      `;
    } else if (k === "genetics") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_cleanroom`, [{ offset: '0%', color: '#f8fafc' }, { offset: '60%', color: '#e0f2fe' }, { offset: '100%', color: '#bae6fd' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_pipette`, VectorRegistry.MATERIAL_PRESETS.STEEL, role, true)}
        ${VectorRegistry._buildPatternTile(`${p}_pat_clean`, 'graph')}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#bae6fd" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#0284c7" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#bae6fd" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#0284c7" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 90 L 37 90 Z" fill="url(#${p}_cleanroom)" stroke="#38bdf8" stroke-width="1" />
          <line x1="48" y1="48" x2="48" y2="90" stroke="#0284c7" stroke-width="1.2" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#e0f2fe" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#38bdf8" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="15" fill="url(#${p}_cleanroom)" stroke="#38bdf8" stroke-width="1" />
        <ellipse cx="48" cy="30" rx="9" ry="5" fill="#0284c7" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#e0f2fe" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#38bdf8" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="79" y="34" width="5" height="28" rx="1.5" fill="url(#${p}_pipette)" stroke="#0284c7" stroke-width="0.8" />
          <polygon points="81.5,62 80,72 83,72" fill="#38bdf8" />
        </g>
      `;
    } else if (k === "dent") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_dent`, [{ offset: '0%', color: '#0d9488' }, { offset: '60%', color: '#0f766e' }, { offset: '100%', color: '#115e59' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_probe`, VectorRegistry.MATERIAL_PRESETS.STEEL, role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#0f766e" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#f8fafc" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#0f766e" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#f8fafc" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_dent)" stroke="#115e59" stroke-width="1" />
          <path d="M 44 48 L 52 48 L 50 64 L 46 64 Z" fill="#ffffff" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#0d9488" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 Z" fill="#0f766e" />
        <rect x="36" y="24" width="24" height="4" fill="#334155" />
        <circle cx="48" cy="22" r="3" fill="#fef08a" stroke="#38bdf8" stroke-width="1" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#0d9488" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <line x1="79" y1="65" x2="84" y2="36" stroke="url(#${p}_probe)" stroke-width="2" stroke-linecap="round" />
          <circle cx="85" cy="34" r="3.5" fill="none" stroke="url(#${p}_probe)" stroke-width="1.2" />
        </g>
      `;
    }

    return { defs, shadow, legs, attire, head, instrument };
  }

  static _buildSocialJuridicalMajorLayers(k, p, role) {
    let defs = "";
    let shadow = `<ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />`;
    let legs = "";
    let attire = "";
    let head = "";
    let instrument = "";

    if (k === "acct") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_vest`, [{ offset: '0%', color: '#334155' }, { offset: '60%', color: '#1e293b' }, { offset: '100%', color: '#0f172a' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_machine`, VectorRegistry.MATERIAL_PRESETS.STEEL, role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#0f172a" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_vest)" stroke="#0f172a" stroke-width="1" />
          <path d="M 44 48 L 52 48 L 49 66 L 47 66 Z" fill="#ffffff" />
          <path d="M 47 52 L 50 52 L 49 68 L 47 68 Z" fill="#16a34a" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#ffffff" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
          <rect x="23" y="60" width="6" height="3" fill="#0f172a" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 Z" fill="#334155" />
        <ellipse cx="48" cy="24" rx="16" ry="5" fill="rgba(16,185,129,0.7)" stroke="#059669" stroke-width="1" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#ffffff" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="74" y="44" width="18" height="18" rx="2" fill="url(#${p}_machine)" stroke="#475569" stroke-width="1" />
          <line x1="77" y1="48" x2="89" y2="48" stroke="#0f172a" stroke-width="1" />
          <line x1="77" y1="52" x2="89" y2="52" stroke="#0f172a" stroke-width="1" />
          <path d="M 83 44 Q 87 36 84 28" stroke="#fef3c7" stroke-width="2" fill="none" />
        </g>
      `;
    } else if (k === "crim") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_detective`, [{ offset: '0%', color: '#78350f' }, { offset: '60%', color: '#451a03' }, { offset: '100%', color: '#1c0d02' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_lens`, VectorRegistry.MATERIAL_PRESETS.BRASS, role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#451a03" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#1c0d02" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#451a03" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#1c0d02" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 31 48 L 65 48 L 61 95 L 35 95 Z" fill="url(#${p}_detective)" stroke="#1c0d02" stroke-width="1" />
          <path d="M 38 48 L 48 64 L 58 48 Z" fill="#9a3412" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 32 52 Q 22 64 24 74" stroke="#78350f" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="24" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <ellipse cx="48" cy="20" rx="18" ry="5" fill="#451a03" stroke="#1c0d02" stroke-width="1" />
        <rect x="38" y="12" width="20" height="8" rx="2" fill="#78350f" />
        <rect x="38" y="18" width="20" height="2" fill="#0f172a" />
      `;
      instrument = `
        <path d="M 62 52 Q 74 58 80 64" stroke="#78350f" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="81" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <circle cx="83" cy="44" r="8" fill="rgba(255,255,255,0.4)" stroke="url(#${p}_lens)" stroke-width="2" />
          <line x1="83" y1="52" x2="80" y2="70" stroke="#451a03" stroke-width="3" stroke-linecap="round" />
        </g>
      `;
    } else if (k === "law") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_lawgown`, [{ offset: '0%', color: '#1e1b4b' }, { offset: '60%', color: '#0f172a' }, { offset: '100%', color: '#020617' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_gavel`, [{ offset: '0%', color: '#9a3412' }, { offset: '60%', color: '#7c2d12' }, { offset: '100%', color: '#431407' }], role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#0f172a" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#020617" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#0f172a" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#020617" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 31 48 L 65 48 L 61 95 L 35 95 Z" fill="url(#${p}_lawgown)" stroke="#020617" stroke-width="1" />
          <path d="M 44 48 L 52 48 L 50 64 L 46 64 Z" fill="#ffffff" />
          <polygon points="46,50 50,50 48,58" fill="#ffffff" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 32 52 Q 22 64 24 74" stroke="#1e1b4b" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="24" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 Z" fill="#0f172a" />
      `;
      instrument = `
        <path d="M 62 52 Q 74 58 80 64" stroke="#1e1b4b" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="81" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="76" y="36" width="14" height="7" rx="1.5" fill="url(#${p}_gavel)" stroke="#431407" stroke-width="1" />
          <line x1="83" y1="43" x2="83" y2="68" stroke="#7c2d12" stroke-width="2.5" stroke-linecap="round" />
        </g>
      `;
    } else if (k === "forensics") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_tyvek`, [{ offset: '0%', color: '#1e293b' }, { offset: '60%', color: '#0f172a' }, { offset: '100%', color: '#020617' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_uv`, [{ offset: '0%', color: '#c084fc' }, { offset: '100%', color: '#7c3aed' }], role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#0f172a" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#334155" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#0f172a" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#334155" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_tyvek)" stroke="#0f172a" stroke-width="1" />
          <rect x="39" y="56" width="18" height="4" fill="#facc15" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#1e293b" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#0284c7" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 Z" fill="#0f172a" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#1e293b" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#0284c7" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="78" y="44" width="8" height="22" rx="2" fill="#334155" stroke="#0f172a" stroke-width="1" />
          <circle cx="82" cy="44" r="5" fill="url(#${p}_uv)" />
        </g>
      `;
    } else if (k === "agri") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_denim`, [{ offset: '0%', color: '#1d4ed8' }, { offset: '60%', color: '#1e40af' }, { offset: '100%', color: '#1e3a8a' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_sampler`, VectorRegistry.MATERIAL_PRESETS.STEEL, role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="url(#${p}_denim)" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#78350f" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="url(#${p}_denim)" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#78350f" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_denim)" stroke="#1e3a8a" stroke-width="1" />
          <rect x="43" y="58" width="10" height="10" rx="1" fill="#1e40af" />
          <circle cx="41" cy="52" r="1.5" fill="#facc15" />
          <circle cx="55" cy="52" r="1.5" fill="#facc15" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#dc2626" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <ellipse cx="48" cy="20" rx="18" ry="6" fill="#fde047" stroke="#ca8a04" stroke-width="1" />
        <rect x="40" y="12" width="16" height="8" rx="2" fill="#facc15" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#dc2626" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="80" y="34" width="4" height="42" rx="1" fill="url(#${p}_sampler)" stroke="#475569" stroke-width="0.8" />
          <rect x="74" y="34" width="16" height="4" rx="1" fill="#334155" />
        </g>
      `;
    } else if (k === "kines") {
      defs = `
        ${VectorRegistry._buildLinearGrad(`${p}_track`, [{ offset: '0%', color: '#ef4444' }, { offset: '60%', color: '#b91c1c' }, { offset: '100%', color: '#7f1d1d' }], role, true)}
        ${VectorRegistry._buildLinearGrad(`${p}_stopwatch`, VectorRegistry.MATERIAL_PRESETS.STEEL, role, true)}
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#ef4444" stroke="#ffffff" stroke-width="0.8" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#ef4444" stroke="#ffffff" stroke-width="0.8" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_track)" stroke="#991b1b" stroke-width="1" />
          <line x1="48" y1="48" x2="48" y2="86" stroke="#ffffff" stroke-width="1.8" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#ef4444" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 12 60 12 63 26 Z" fill="#1e293b" />
        <rect x="34" y="24" width="28" height="4" rx="1" fill="#ffffff" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#ef4444" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <circle cx="82" cy="46" r="9" fill="url(#${p}_stopwatch)" stroke="#475569" stroke-width="1.2" />
          <circle cx="82" cy="46" r="6" fill="#f8fafc" />
          <line x1="82" y1="46" x2="84" y2="42" stroke="#dc2626" stroke-width="1" />
          <rect x="80" y="34" width="4" height="4" fill="#334155" />
        </g>
      `;
    }

    return { defs, shadow, legs, attire, head, instrument };
  }


  static renderBossSvg(
    characterKey,
    size = 110,
    role = "enemy",
    options = {},
  ) {
    const width = size;
    const height = Math.round(size * 1.36);
    const layers = VectorRegistry.getBossLayers(characterKey, options);
    const cleanKey = (characterKey || "").toLowerCase().trim();
    const roleClass =
      role === "player" || role === "student"
        ? "character-player"
        : "character-enemy";
    return `<svg width="${width}" height="${height}" viewBox="0 0 96 130" style="overflow: visible !important;" class="character-humanoid-svg ${roleClass} boss-avatar boss-${cleanKey}"><defs>${layers.defs}</defs><g class="char-layer char-aura-layer">${layers.aura}</g><g class="char-layer char-mantle-layer">${layers.mantle}</g><g class="char-torso-root" id="torsoRoot"><g class="char-layer char-body-layer char-socket-torso">${layers.body}</g><g class="char-layer char-head-layer char-socket-head">${layers.head}</g><g class="char-layer char-weapon-gear char-socket-weapon">${layers.gear}</g></g></svg>`.trim();
  }

}

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.Render = window.Mathinik.Render || {};
  window.Mathinik.Render.VectorRegistry = VectorRegistry;
  window.VectorRegistry = VectorRegistry;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = VectorRegistry;
}
