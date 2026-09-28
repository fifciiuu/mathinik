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

    let defs = "";
    let aura = "";
    let mantle = "";
    let body = "";
    let head = "";
    let gear = "";

  if (k === 'pythagoras') {
    defs = `
      <linearGradient id="${p}_chiton" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fffbeb" />
        <stop offset="100%" stop-color="#fef3c7" />
      </linearGradient>
      <linearGradient id="${p}_gold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fde047" />
        <stop offset="100%" stop-color="#d97706" />
      </linearGradient>
    `;
    aura = `
      <polygon points="48,10 20,56 76,56" stroke="#f59e0b" stroke-width="1.8" fill="none" class="halo-pulse-harmonic" />
      <circle cx="48" cy="34" r="32" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3 3" fill="none" opacity="0.65" class="halo-spin-cw" />
      <circle cx="48" cy="14" r="3" fill="#facc15" stroke="#f59e0b" stroke-width="1" />
      <circle cx="41" cy="26" r="3" fill="#facc15" stroke="#f59e0b" stroke-width="1" />
      <circle cx="55" cy="26" r="3" fill="#facc15" stroke="#f59e0b" stroke-width="1" />
      <circle cx="34" cy="38" r="3" fill="#facc15" stroke="#f59e0b" stroke-width="1" />
      <circle cx="48" cy="38" r="3" fill="#facc15" stroke="#f59e0b" stroke-width="1" />
      <circle cx="62" cy="38" r="3" fill="#facc15" stroke="#f59e0b" stroke-width="1" />
      <circle cx="27" cy="50" r="3" fill="#facc15" stroke="#f59e0b" stroke-width="1" />
      <circle cx="41" cy="50" r="3" fill="#facc15" stroke="#f59e0b" stroke-width="1" />
      <circle cx="55" cy="50" r="3" fill="#facc15" stroke="#f59e0b" stroke-width="1" />
      <circle cx="69" cy="50" r="3" fill="#facc15" stroke="#f59e0b" stroke-width="1" />
    `;
    mantle = `
      <path d="M 30 50 C 22 66 22 96 26 118 C 34 120 44 118 48 95 C 45 70 38 52 30 50 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1" />
    `;
    body = `
      <g class="char-limb char-shadow">
        <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
      </g>
      <g class="char-limb char-leg char-leg-left">
        <rect x="39" y="85" width="8" height="38" rx="2" fill="#fed7aa" />
        <path d="M 39 96 L 47 104 M 47 96 L 39 104 M 39 108 L 47 116 M 47 108 L 39 116" stroke="#92400e" stroke-width="1.2" />
        <rect x="36" y="120" width="13" height="7" rx="2" fill="#78350f" />
      </g>
      <g class="char-limb char-leg char-leg-right">
        <rect x="49" y="85" width="8" height="38" rx="2" fill="#fed7aa" />
        <path d="M 49 96 L 57 104 M 57 96 L 49 104 M 49 108 L 57 116 M 57 108 L 49 116" stroke="#92400e" stroke-width="1.2" />
        <rect x="47" y="120" width="13" height="7" rx="2" fill="#78350f" />
      </g>
      <g class="char-limb char-torso">
        <path d="M 33 48 L 63 48 L 59 88 L 37 88 Z" fill="url(#${p}_chiton)" stroke="#d97706" stroke-width="1" />
        <path d="M 36 68 L 60 68 L 58 74 L 38 74 Z" fill="#b91c1c" />
        <path d="M 45 48 L 51 48 L 49 68 L 47 68 Z" fill="url(#${p}_gold)" />
      </g>
      <g class="char-limb char-left-arm">
        <path d="M 34 52 Q 25 64 28 74" stroke="#fffbeb" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="28" cy="75" r="3.5" fill="#fed7aa" />
        <rect x="20" y="68" width="12" height="16" rx="1.5" fill="#fef3c7" stroke="#b45309" stroke-width="1" />
        <polygon points="23,80 29,80 23,73" fill="none" stroke="#b91c1c" stroke-width="1" />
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
      <path d="M 40 33 C 40 48 48 53 48 53 C 48 53 56 48 56 33 Z" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.8" />
      <path d="M 33 26 Q 48 13 63 26 C 60 16 54 14 48 14 C 42 14 36 16 33 26 Z" fill="#e2e8f0" />
      <path d="M 34 22 Q 48 16 62 22" stroke="#f59e0b" stroke-width="2" fill="none" />
      <circle cx="40" cy="19" r="2" fill="#facc15" />
      <circle cx="48" cy="17" r="2.2" fill="#38bdf8" />
      <circle cx="56" cy="19" r="2" fill="#facc15" />
    `;
    gear = `
      <path d="M 60 52 Q 72 58 78 64" stroke="#fffbeb" stroke-width="7" stroke-linecap="round" fill="none" />
      <circle cx="79" cy="65" r="4" fill="#fed7aa" />
      <g class="weapon-container char-weapon-visual relic-float-subtle">
        <rect x="78" y="22" width="4" height="62" rx="1.5" fill="#78350f" stroke="#b45309" stroke-width="1" />
        <line x1="80" y1="26" x2="80" y2="80" stroke="#38bdf8" stroke-width="1.2" />
        <path d="M 76 36 Q 80 42 84 36 M 76 50 Q 80 56 84 50 M 76 64 Q 80 70 84 64" stroke="#38bdf8" stroke-width="1.2" fill="none" />
        <circle cx="80" cy="22" r="4" fill="#facc15" stroke="#f59e0b" stroke-width="1" />
      </g>
    `;
  } else if (k === 'newton') {
    defs = `
      <linearGradient id="${p}_coat" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#1e1b4b" />
        <stop offset="100%" stop-color="#0f172a" />
      </linearGradient>
    `;
    aura = `
      <ellipse cx="48" cy="40" rx="34" ry="14" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4 3" class="halo-spin-cw" />
      <ellipse cx="48" cy="40" rx="14" ry="34" fill="none" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="4 3" class="halo-spin-ccw" />
      <polygon points="48,16 41,28 55,28" fill="rgba(255,255,255,0.3)" stroke="#e0f2fe" stroke-width="1" />
      <line x1="53" y1="23" x2="68" y2="15" stroke="#ef4444" stroke-width="1.2" />
      <line x1="53" y1="24" x2="70" y2="19" stroke="#f59e0b" stroke-width="1.2" />
      <line x1="53" y1="25" x2="71" y2="23" stroke="#10b981" stroke-width="1.2" />
      <line x1="53" y1="26" x2="70" y2="27" stroke="#38bdf8" stroke-width="1.2" />
      <line x1="53" y1="27" x2="68" y2="31" stroke="#8b5cf6" stroke-width="1.2" />
    `;
    mantle = `
      <path d="M 28 50 C 20 70 20 105 24 122 C 34 125 62 125 72 122 C 76 105 76 70 68 50 Z" fill="#0f172a" stroke="#1e293b" stroke-width="1" />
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
        <path d="M 44 48 L 52 48 L 50 62 L 46 62 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.8" />
        <circle cx="49" cy="54" r="1.5" fill="#facc15" />
        <circle cx="49" cy="62" r="1.5" fill="#facc15" />
        <circle cx="49" cy="70" r="1.5" fill="#facc15" />
      </g>
      <g class="char-limb char-left-arm">
        <path d="M 34 52 Q 24 62 26 74" stroke="#1e1b4b" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        <rect x="18" y="70" width="12" height="15" rx="1.5" fill="#7f1d1d" stroke="#facc15" stroke-width="1" />
        <line x1="20" y1="74" x2="28" y2="74" stroke="#facc15" stroke-width="0.8" />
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
      <path d="M 31 26 Q 48 10 65 26 C 63 15 56 12 48 12 C 40 12 33 15 31 26 Z" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1" />
      <path d="M 30 26 C 26 38 27 54 31 66 C 34 68 36 62 35 50 C 34 38 34 30 30 26 Z" fill="#cbd5e1" />
      <path d="M 66 26 C 70 38 69 54 65 66 C 62 68 60 62 61 50 C 62 38 62 30 66 26 Z" fill="#cbd5e1" />
    `;
    gear = `
      <path d="M 60 52 Q 72 58 78 64" stroke="#1e1b4b" stroke-width="7" stroke-linecap="round" fill="none" />
      <circle cx="79" cy="65" r="4" fill="#fed7aa" />
      <g class="weapon-container char-weapon-visual relic-float-subtle">
        <circle cx="82" cy="50" r="8" fill="#facc15" stroke="#f59e0b" stroke-width="1.2" />
        <path d="M 82 42 Q 84 37 87 38" stroke="#15803d" stroke-width="1.5" fill="none" />
        <ellipse cx="82" cy="50" rx="14" ry="4" stroke="#38bdf8" stroke-width="1.2" fill="none" class="halo-spin-cw" />
        <ellipse cx="82" cy="50" rx="4" ry="14" stroke="#38bdf8" stroke-width="1.2" fill="none" class="halo-spin-ccw" />
      </g>
    `;
  } else if (k === 'gauss') {
    defs = `
      <linearGradient id="${p}_prussian" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#312e81" />
        <stop offset="100%" stop-color="#1e1b4b" />
      </linearGradient>
    `;
    aura = `
      <path d="M 16 52 C 32 52 38 48 42 32 C 45 20 48 16 48 16 C 48 16 51 20 54 32 C 58 48 64 52 80 52" stroke="#4f46e5" stroke-width="2.5" fill="none" class="halo-pulse-harmonic" />
      <path d="M 16 52 C 32 52 38 48 42 32 C 45 20 48 16 48 16 C 48 16 51 20 54 32 C 58 48 64 52 80 52 Z" fill="rgba(79, 70, 229, 0.15)" />
      <text x="48" y="12" text-anchor="middle" font-size="7" fill="#facc15" font-family="JetBrains Mono, monospace">Σ i = 5050</text>
    `;
    mantle = `
      <path d="M 28 52 C 22 70 22 105 26 120 C 35 122 61 122 70 120 C 74 105 74 70 68 52 Z" fill="url(#${p}_prussian)" stroke="#1e1b4b" stroke-width="1" />
      <path d="M 34 50 Q 48 58 62 50 Q 48 54 34 50 Z" fill="#d97706" />
    `;
    body = `
      <g class="char-limb char-shadow">
        <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
      </g>
      <g class="char-limb char-leg char-leg-left">
        <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e1b4b" />
        <rect x="36" y="118" width="13" height="8" rx="2" fill="#0f172a" />
      </g>
      <g class="char-limb char-leg char-leg-right">
        <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e1b4b" />
        <rect x="47" y="118" width="13" height="8" rx="2" fill="#0f172a" />
      </g>
      <g class="char-limb char-torso">
        <path d="M 34 48 L 62 48 L 58 86 L 38 86 Z" fill="#1e1b4b" />
        <line x1="43" y1="52" x2="43" y2="78" stroke="#facc15" stroke-width="1" stroke-dasharray="2 3" />
        <line x1="53" y1="52" x2="53" y2="78" stroke="#facc15" stroke-width="1" stroke-dasharray="2 3" />
      </g>
      <g class="char-limb char-left-arm">
        <path d="M 34 52 Q 24 64 26 74" stroke="#312e81" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        <rect x="18" y="68" width="14" height="18" rx="1.5" fill="#0f172a" stroke="#cbd5e1" stroke-width="1" />
        <text x="25" y="80" text-anchor="middle" font-size="5" fill="#facc15">≡ mod m</text>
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
      <ellipse cx="48" cy="18" rx="15" ry="6" fill="#1e1b4b" stroke="#facc15" stroke-width="1" />
      <circle cx="48" cy="14" r="2" fill="#facc15" />
      <circle cx="44" cy="30" r="3.2" stroke="#facc15" stroke-width="1" fill="none" />
      <circle cx="52" cy="30" r="3.2" stroke="#facc15" stroke-width="1" fill="none" />
      <line x1="47.2" y1="30" x2="48.8" y2="30" stroke="#facc15" stroke-width="1" />
    `;
    gear = `
      <path d="M 60 52 Q 72 58 78 64" stroke="#312e81" stroke-width="7" stroke-linecap="round" fill="none" />
      <circle cx="79" cy="65" r="4" fill="#fed7aa" />
      <g class="weapon-container char-weapon-visual relic-float-subtle">
        <path d="M 80 32 L 74 68 M 80 32 L 86 68 M 76 52 L 84 52" stroke="#facc15" stroke-width="2" stroke-linecap="round" fill="none" />
        <circle cx="80" cy="32" r="3.5" fill="#d97706" stroke="#facc15" stroke-width="1" />
        <circle cx="80" cy="50" r="16" stroke="#4f46e5" stroke-width="1" stroke-dasharray="2 2" fill="none" class="halo-spin-cw" />
      </g>
    `;
  } else if (k === 'euler') {
    defs = `
      <linearGradient id="${p}_silk" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0ea5e9" />
        <stop offset="100%" stop-color="#0369a1" />
      </linearGradient>
    `;
    aura = `
      <circle cx="48" cy="38" r="30" stroke="#0ea5e9" stroke-width="1.8" stroke-dasharray="6 3" fill="none" class="halo-spin-cw" />
      <text x="48" y="10" text-anchor="middle" font-size="7" fill="#38bdf8" font-family="JetBrains Mono, monospace">e^(iπ)+1=0</text>
      <polygon points="48,18 64,34 58,56 38,56 32,34" stroke="#38bdf8" stroke-width="1.2" fill="none" opacity="0.6" class="halo-spin-ccw" />
    `;
    mantle = `
      <path d="M 28 50 C 18 70 18 105 22 122 C 34 125 62 125 74 122 C 78 105 78 70 68 50 Z" fill="#0369a1" stroke="#0284c7" stroke-width="1" />
    `;
    body = `
      <g class="char-limb char-shadow">
        <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
      </g>
      <g class="char-limb char-leg char-leg-left">
        <rect x="39" y="85" width="8" height="36" rx="2" fill="#0c4a6e" />
        <rect x="36" y="118" width="13" height="8" rx="2" fill="#0f172a" />
      </g>
      <g class="char-limb char-leg char-leg-right">
        <rect x="49" y="85" width="8" height="36" rx="2" fill="#0c4a6e" />
        <rect x="47" y="118" width="13" height="8" rx="2" fill="#0f172a" />
      </g>
      <g class="char-limb char-torso">
        <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_silk)" stroke="#38bdf8" stroke-width="1" />
        <path d="M 45 48 L 51 48 L 49 68 L 47 68 Z" fill="#fbbf24" />
      </g>
      <g class="char-limb char-left-arm">
        <path d="M 34 52 Q 24 64 26 74" stroke="#0369a1" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        <rect x="18" y="68" width="12" height="16" rx="1.5" fill="#f8fafc" stroke="#0284c7" stroke-width="0.8" />
        <text x="24" y="78" text-anchor="middle" font-size="5" fill="#0284c7">π²/6</text>
      </g>
    `;
    head = `
      <circle cx="48" cy="30" r="14" fill="#fed7aa" />
      <g class="char-eyes">
        <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
        <circle cx="53" cy="30" r="2.5" fill="#0ea5e9" stroke="#38bdf8" stroke-width="1" />
        <circle cx="53" cy="30" r="1" fill="#ffffff" />
      </g>
      <path d="M 34 22 C 34 12 44 8 48 8 C 52 8 62 12 62 22 C 60 26 36 26 34 22 Z" fill="#fef3c7" stroke="#fbbf24" stroke-width="1.2" />
    `;
    gear = `
      <path d="M 60 52 Q 72 58 78 64" stroke="#0369a1" stroke-width="7" stroke-linecap="round" fill="none" />
      <circle cx="79" cy="65" r="4" fill="#fed7aa" />
      <g class="weapon-container char-weapon-visual relic-float-subtle">
        <rect x="78" y="26" width="3" height="58" rx="1.5" fill="#fbbf24" stroke="#d97706" stroke-width="0.8" />
        <polygon points="79.5,18 85,26 79.5,34 74,26" fill="#38bdf8" stroke="#0284c7" stroke-width="1.2" />
        <circle cx="79.5" cy="26" r="1.5" fill="#ffffff" />
        <circle cx="79.5" cy="26" r="12" stroke="#38bdf8" stroke-width="1" stroke-dasharray="2 2" fill="none" class="halo-spin-cw" />
      </g>
    `;
  } else if (k === 'descartes') {
    defs = `
      <linearGradient id="${p}_violet" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#6366f1" />
        <stop offset="100%" stop-color="#4338ca" />
      </linearGradient>
    `;
    aura = `
      <line x1="14" y1="40" x2="82" y2="40" stroke="#6366f1" stroke-width="1.8" stroke-linecap="round" />
      <line x1="48" y1="6" x2="48" y2="74" stroke="#6366f1" stroke-width="1.8" stroke-linecap="round" />
      <line x1="26" y1="62" x2="70" y2="18" stroke="#a5b4fc" stroke-width="1.5" stroke-linecap="round" />
      <text x="80" y="37" font-size="7" fill="#a5b4fc" font-family="JetBrains Mono, monospace">X</text>
      <text x="51" y="10" font-size="7" fill="#a5b4fc" font-family="JetBrains Mono, monospace">Y</text>
      <text x="70" y="16" font-size="7" fill="#a5b4fc" font-family="JetBrains Mono, monospace">Z</text>
      <circle cx="48" cy="40" r="28" stroke="#6366f1" stroke-width="1" stroke-dasharray="3 3" fill="none" class="halo-spin-ccw" />
    `;
    mantle = `
      <path d="M 28 50 C 20 68 20 100 24 116 C 34 118 48 116 52 95 C 48 70 40 52 28 50 Z" fill="#4338ca" stroke="#312e81" stroke-width="1" />
    `;
    body = `
      <g class="char-limb char-shadow">
        <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
      </g>
      <g class="char-limb char-leg char-leg-left">
        <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e1b4b" />
        <rect x="36" y="118" width="13" height="8" rx="2" fill="#0f172a" />
      </g>
      <g class="char-limb char-leg char-leg-right">
        <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e1b4b" />
        <rect x="47" y="118" width="13" height="8" rx="2" fill="#0f172a" />
      </g>
      <g class="char-limb char-torso">
        <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_violet)" />
        <path d="M 38 48 L 58 48 L 56 55 L 40 55 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8" />
        <line x1="36" y1="52" x2="60" y2="78" stroke="#92400e" stroke-width="2" />
      </g>
      <g class="char-limb char-left-arm">
        <path d="M 34 52 Q 24 64 26 74" stroke="#4338ca" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        <rect x="18" y="70" width="12" height="16" rx="1.5" fill="#451a03" stroke="#f59e0b" stroke-width="0.8" />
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
      <path d="M 32 26 Q 48 13 64 26 C 61 17 55 15 48 15 C 41 15 35 17 32 26 Z" fill="#1e1b4b" />
      <path d="M 31 26 C 27 38 28 50 32 58 C 35 59 36 54 35 44 Z" fill="#1e1b4b" />
      <path d="M 65 26 C 69 38 68 50 64 58 C 61 59 60 54 61 44 Z" fill="#1e1b4b" />
      <path d="M 43 35 Q 48 37 53 35 Q 48 38 43 35 Z" fill="#0f172a" />
      <polygon points="48,39 46,44 50,44" fill="#0f172a" />
    `;
    gear = `
      <path d="M 60 52 Q 72 58 78 64" stroke="#4338ca" stroke-width="7" stroke-linecap="round" fill="none" />
      <circle cx="79" cy="65" r="4" fill="#fed7aa" />
      <g class="weapon-container char-weapon-visual relic-float-subtle">
        <line x1="80" y1="20" x2="80" y2="78" stroke="#e2e8f0" stroke-width="1.8" stroke-linecap="round" />
        <ellipse cx="80" cy="65" rx="6" ry="3" fill="#cbd5e1" stroke="#64748b" stroke-width="0.8" />
        <circle cx="80" cy="74" r="2" fill="#cbd5e1" />
        <path d="M 76 28 Q 80 18 84 28" stroke="#a5b4fc" stroke-width="1" fill="none" />
      </g>
    `;
  } else if (k === 'einstein') {
    defs = `
      <linearGradient id="${p}_cosmic" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#a855f7" />
        <stop offset="100%" stop-color="#6b21a8" />
      </linearGradient>
    `;
    aura = `
      <ellipse cx="48" cy="40" rx="36" ry="16" stroke="#a855f7" stroke-width="1.8" stroke-dasharray="4 2" fill="none" class="halo-spin-cw" />
      <ellipse cx="48" cy="40" rx="26" ry="10" stroke="#c084fc" stroke-width="1.4" fill="none" class="halo-spin-ccw" />
      <circle cx="48" cy="40" r="7" fill="#090d16" stroke="#a855f7" stroke-width="2" class="halo-pulse-harmonic" />
      <text x="48" y="10" text-anchor="middle" font-size="7" fill="#fbbf24" font-family="JetBrains Mono, monospace">E = mc²</text>
    `;
    mantle = `
      <path d="M 28 50 C 22 68 22 100 26 118 C 36 120 60 120 70 118 C 74 100 74 68 68 50 Z" fill="#374151" stroke="#1f2937" stroke-width="1" />
    `;
    body = `
      <g class="char-limb char-shadow">
        <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
      </g>
      <g class="char-limb char-leg char-leg-left">
        <rect x="39" y="85" width="8" height="36" rx="2" fill="#4b5563" />
        <rect x="36" y="118" width="13" height="8" rx="2" fill="#1f2937" />
      </g>
      <g class="char-limb char-leg char-leg-right">
        <rect x="49" y="85" width="8" height="36" rx="2" fill="#4b5563" />
        <rect x="47" y="118" width="13" height="8" rx="2" fill="#1f2937" />
      </g>
      <g class="char-limb char-torso">
        <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="#4b5563" />
        <path d="M 44 48 L 52 48 L 48 54 Z" fill="#f8fafc" />
      </g>
      <g class="char-limb char-left-arm">
        <path d="M 34 52 Q 24 64 26 74" stroke="#4b5563" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        <rect x="18" y="68" width="14" height="18" rx="1.5" fill="#064e3b" stroke="#92400e" stroke-width="1" />
        <text x="25" y="78" text-anchor="middle" font-size="5" fill="#ffffff">R_μν</text>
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
      <path d="M 30 26 C 22 14 36 6 48 6 C 60 6 74 14 66 26 C 72 34 70 46 64 50 C 60 42 62 32 60 26 C 54 20 42 20 36 26 C 34 32 36 42 32 50 C 26 46 24 34 30 26 Z" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.2" class="halo-pulse-harmonic" />
      <path d="M 41 35 Q 48 39 55 35 Q 48 42 41 35 Z" fill="#e2e8f0" />
    `;
    gear = `
      <path d="M 60 52 Q 72 58 78 64" stroke="#4b5563" stroke-width="7" stroke-linecap="round" fill="none" />
      <circle cx="79" cy="65" r="4" fill="#fed7aa" />
      <g class="weapon-container char-weapon-visual relic-float-subtle">
        <circle cx="82" cy="48" r="9" fill="#090d16" stroke="#fbbf24" stroke-width="2" />
        <circle cx="82" cy="48" r="4" fill="#a855f7" class="halo-pulse-harmonic" />
        <ellipse cx="82" cy="48" rx="15" ry="5" stroke="#facc15" stroke-width="1.2" fill="none" class="halo-spin-cw" />
      </g>
    `;
  } else if (k === 'babbage') {
    defs = `
      <linearGradient id="${p}_brass" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f59e0b" />
        <stop offset="100%" stop-color="#b45309" />
      </linearGradient>
    `;
    aura = `
      <g class="halo-spin-cw">
        <circle cx="36" cy="36" r="18" stroke="#d97706" stroke-width="3" stroke-dasharray="4 2" fill="none" />
        <circle cx="36" cy="36" r="6" fill="#78350f" />
      </g>
      <g class="halo-spin-ccw">
        <circle cx="60" cy="36" r="14" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="3 2" fill="none" />
        <circle cx="60" cy="36" r="4" fill="#78350f" />
      </g>
    `;
    mantle = `
      <path d="M 28 50 C 20 70 20 105 24 122 C 34 125 62 125 72 122 C 76 105 76 70 68 50 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1" />
    `;
    body = `
      <g class="char-limb char-shadow">
        <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
      </g>
      <g class="char-limb char-leg char-leg-left">
        <rect x="39" y="85" width="8" height="36" rx="2" fill="#334155" />
        <rect x="36" y="118" width="13" height="8" rx="2" fill="#0f172a" />
      </g>
      <g class="char-limb char-leg char-leg-right">
        <rect x="49" y="85" width="8" height="36" rx="2" fill="#334155" />
        <rect x="47" y="118" width="13" height="8" rx="2" fill="#0f172a" />
      </g>
      <g class="char-limb char-torso">
        <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="#78350f" />
        <path d="M 44 64 Q 50 68 54 62" stroke="#facc15" stroke-width="1.2" fill="none" />
      </g>
      <g class="char-limb char-left-arm">
        <path d="M 34 52 Q 24 64 26 74" stroke="#1e293b" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        <path d="M 22 68 L 26 84 M 24 74 L 28 74" stroke="#d97706" stroke-width="1.2" stroke-linecap="round" />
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
      <path d="M 31 30 C 31 42 35 46 37 46" stroke="#94a3b8" stroke-width="3" fill="none" />
      <path d="M 65 30 C 65 42 61 46 59 46" stroke="#94a3b8" stroke-width="3" fill="none" />
      <path d="M 32 26 Q 48 14 64 26 C 61 17 55 15 48 15 C 41 15 35 17 32 26 Z" fill="#64748b" />
    `;
    gear = `
      <path d="M 60 52 Q 72 58 78 64" stroke="#1e293b" stroke-width="7" stroke-linecap="round" fill="none" />
      <circle cx="79" cy="65" r="4" fill="#fed7aa" />
      <g class="weapon-container char-weapon-visual relic-float-subtle">
        <rect x="76" y="24" width="10" height="54" rx="2" fill="#78350f" stroke="#d97706" stroke-width="1.5" />
        <line x1="76" y1="34" x2="86" y2="34" stroke="#fde68a" stroke-width="1.2" />
        <line x1="76" y1="44" x2="86" y2="44" stroke="#fde68a" stroke-width="1.2" />
        <line x1="76" y1="54" x2="86" y2="54" stroke="#fde68a" stroke-width="1.2" />
        <line x1="76" y1="64" x2="86" y2="64" stroke="#fde68a" stroke-width="1.2" />
        <circle cx="81" cy="20" r="3" fill="#f59e0b" />
      </g>
    `;
  } else if (k === 'tesla') {
    defs = `
      <linearGradient id="${p}_tux" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0f172a" />
        <stop offset="100%" stop-color="#020617" />
      </linearGradient>
    `;
    aura = `
      <circle cx="48" cy="38" r="28" stroke="#eab308" stroke-width="1.8" stroke-dasharray="5 3" fill="none" class="halo-spin-cw" />
      <path d="M 30 22 L 36 28 L 32 34 L 40 38" stroke="#c084fc" stroke-width="1.5" fill="none" class="halo-pulse-harmonic" />
      <path d="M 66 22 L 60 28 L 64 34 L 56 38" stroke="#c084fc" stroke-width="1.5" fill="none" class="halo-pulse-harmonic" />
    `;
    mantle = `
      <path d="M 28 50 C 20 68 20 105 24 122 C 34 125 62 125 72 122 C 76 105 76 68 68 50 Z" fill="#090d16" stroke="#1e293b" stroke-width="1" />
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
        <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_tux)" />
        <path d="M 44 48 L 52 48 L 48 64 Z" fill="#ffffff" />
        <polygon points="46,50 50,50 48,53" fill="#000000" />
      </g>
      <g class="char-limb char-left-arm">
        <path d="M 34 52 Q 24 64 26 74" stroke="#0f172a" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        <circle cx="24" cy="74" r="5" fill="#fef9c3" stroke="#eab308" stroke-width="1" class="halo-pulse-harmonic" />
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
      <path d="M 33 26 C 36 16 46 14 48 14 C 50 14 60 16 63 26 C 56 20 50 20 48 24 C 46 20 40 20 33 26 Z" fill="#090d16" />
      <line x1="43" y1="35" x2="53" y2="35" stroke="#090d16" stroke-width="1.5" stroke-linecap="round" />
    `;
    gear = `
      <path d="M 60 52 Q 72 58 78 64" stroke="#0f172a" stroke-width="7" stroke-linecap="round" fill="none" />
      <circle cx="79" cy="65" r="4" fill="#fed7aa" />
      <g class="weapon-container char-weapon-visual relic-float-subtle">
        <rect x="79" y="28" width="3" height="54" rx="1.5" fill="#a16207" stroke="#eab308" stroke-width="1" />
        <circle cx="80.5" cy="24" r="6" fill="#fef9c3" stroke="#eab308" stroke-width="1.5" />
        <path d="M 76 18 L 80.5 12 L 85 18" stroke="#c084fc" stroke-width="1.5" fill="none" class="halo-pulse-harmonic" />
      </g>
    `;
  } else if (k === 'lovelace') {
    defs = `
      <linearGradient id="${p}_violet" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#7c3aed" />
        <stop offset="100%" stop-color="#4c1d95" />
      </linearGradient>
    `;
    aura = `
      <path d="M 22 28 C 30 12 66 12 74 28 C 82 44 48 60 48 68 C 48 76 68 84 76 96" stroke="#34d399" stroke-width="2" stroke-dasharray="3 3" fill="none" class="halo-spin-cw" />
      <text x="48" y="10" text-anchor="middle" font-size="7" fill="#34d399" font-family="JetBrains Mono, monospace">B_n = Bernoulli</text>
    `;
    mantle = `
      <path d="M 30 64 C 20 80 18 108 22 122 C 34 125 62 125 74 122 C 78 108 76 80 66 64 Z" fill="#4c1d95" stroke="#7c3aed" stroke-width="1" />
    `;
    body = `
      <g class="char-limb char-shadow">
        <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
      </g>
      <g class="char-limb char-leg char-leg-left">
        <rect x="40" y="85" width="7" height="38" rx="2" fill="#4c1d95" />
        <rect x="38" y="120" width="11" height="7" rx="2" fill="#0b101d" />
      </g>
      <g class="char-limb char-leg char-leg-right">
        <rect x="49" y="85" width="7" height="38" rx="2" fill="#4c1d95" />
        <rect x="47" y="120" width="11" height="7" rx="2" fill="#0b101d" />
      </g>
      <g class="char-limb char-torso">
        <path d="M 34 48 L 62 48 L 57 66 L 65 92 L 31 92 L 39 66 Z" fill="url(#${p}_violet)" />
        <path d="M 43 54 L 53 54 L 51 68 L 45 68 Z" fill="#34d399" />
      </g>
      <g class="char-limb char-left-arm">
        <path d="M 34 52 Q 24 64 26 74" stroke="#7c3aed" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        <rect x="18" y="70" width="12" height="16" rx="1" fill="#fef3c7" stroke="#78350f" stroke-width="0.8" />
        <circle cx="22" cy="74" r="0.8" fill="#000" />
        <circle cx="26" cy="78" r="0.8" fill="#000" />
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
      <circle cx="33" cy="28" r="5" fill="#451a03" />
      <circle cx="63" cy="28" r="5" fill="#451a03" />
      <path d="M 33 26 Q 48 13 63 26 C 60 17 54 15 48 15 C 42 15 36 17 33 26 Z" fill="#451a03" />
      <circle cx="34" cy="24" r="1.5" fill="#ffffff" />
      <circle cx="62" cy="24" r="1.5" fill="#ffffff" />
    `;
    gear = `
      <path d="M 60 52 Q 72 58 78 64" stroke="#7c3aed" stroke-width="7" stroke-linecap="round" fill="none" />
      <circle cx="79" cy="65" r="4" fill="#fed7aa" />
      <g class="weapon-container char-weapon-visual relic-float-subtle">
        <polygon points="80,20 84,48 80,76 76,48" fill="#facc15" stroke="#d97706" stroke-width="1" />
        <circle cx="80" cy="48" r="3" fill="#34d399" />
        <line x1="80" y1="20" x2="80" y2="12" stroke="#34d399" stroke-width="1.5" class="halo-pulse-harmonic" />
      </g>
    `;
  } else if (k === 'neumann') {
    defs = `
      <linearGradient id="${p}_charcoal" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#334155" />
        <stop offset="100%" stop-color="#1e293b" />
      </linearGradient>
    `;
    aura = `
      <g class="halo-spin-ccw">
        <rect x="24" y="16" width="48" height="48" rx="3" stroke="#f43f5e" stroke-width="1.5" fill="none" opacity="0.6" />
        <rect x="30" y="22" width="8" height="8" fill="#fda4af" />
        <rect x="42" y="34" width="8" height="8" fill="#fda4af" />
        <rect x="54" y="22" width="8" height="8" fill="#fda4af" />
        <rect x="30" y="46" width="8" height="8" fill="#fda4af" />
        <rect x="54" y="46" width="8" height="8" fill="#fda4af" />
      </g>
      <text x="48" y="10" text-anchor="middle" font-size="7" fill="#fda4af" font-family="JetBrains Mono, monospace">max min = min max</text>
    `;
    mantle = `
      <path d="M 28 50 C 20 68 20 100 24 118 C 34 120 48 118 52 95 C 48 70 40 52 28 50 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1" />
    `;
    body = `
      <g class="char-limb char-shadow">
        <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
      </g>
      <g class="char-limb char-leg char-leg-left">
        <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e293b" />
        <rect x="36" y="118" width="13" height="8" rx="2" fill="#0f172a" />
      </g>
      <g class="char-limb char-leg char-leg-right">
        <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e293b" />
        <rect x="47" y="118" width="13" height="8" rx="2" fill="#0f172a" />
      </g>
      <g class="char-limb char-torso">
        <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_charcoal)" />
        <path d="M 44 48 L 52 48 L 48 64 Z" fill="#ffffff" />
        <line x1="48" y1="52" x2="48" y2="70" stroke="#be123c" stroke-width="2" />
      </g>
      <g class="char-limb char-left-arm">
        <path d="M 34 52 Q 24 64 26 74" stroke="#334155" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        <rect x="18" y="70" width="14" height="16" rx="1" fill="#0284c7" stroke="#38bdf8" stroke-width="0.8" />
        <text x="25" y="80" text-anchor="middle" font-size="4" fill="#ffffff">EDVAC</text>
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
      <path d="M 33 24 C 36 16 46 14 48 14 C 50 14 60 16 63 24 C 60 21 54 20 48 20 C 42 20 36 21 33 24 Z" fill="#1e293b" />
      <path d="M 44 36 Q 48 39 52 36" stroke="#0f172a" stroke-width="1.2" fill="none" />
    `;
    gear = `
      <path d="M 60 52 Q 72 58 78 64" stroke="#334155" stroke-width="7" stroke-linecap="round" fill="none" />
      <circle cx="79" cy="65" r="4" fill="#fed7aa" />
      <g class="weapon-container char-weapon-visual relic-float-subtle">
        <rect x="74" y="32" width="16" height="32" rx="2" fill="#0f172a" stroke="#f43f5e" stroke-width="1.5" />
        <circle cx="82" cy="48" r="4" fill="#fda4af" class="halo-pulse-harmonic" />
        <line x1="70" y1="40" x2="74" y2="40" stroke="#f43f5e" stroke-width="1.2" />
        <line x1="70" y1="48" x2="74" y2="48" stroke="#f43f5e" stroke-width="1.2" />
        <line x1="70" y1="56" x2="74" y2="56" stroke="#f43f5e" stroke-width="1.2" />
        <line x1="90" y1="40" x2="94" y2="40" stroke="#f43f5e" stroke-width="1.2" />
        <line x1="90" y1="48" x2="94" y2="48" stroke="#f43f5e" stroke-width="1.2" />
        <line x1="90" y1="56" x2="94" y2="56" stroke="#f43f5e" stroke-width="1.2" />
      </g>
    `;
  } else if (k === 'shannon') {
    defs = `
      <linearGradient id="${p}_teal" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#14b8a6" />
        <stop offset="100%" stop-color="#0f766e" />
      </linearGradient>
    `;
    aura = `
      <path d="M 18 42 C 30 20 42 20 48 38 C 54 56 66 56 78 34" stroke="#14b8a6" stroke-width="2" fill="none" class="halo-spin-cw" />
      <circle cx="28" cy="28" r="3" fill="#5eead4" />
      <circle cx="68" cy="48" r="3" fill="#5eead4" />
      <line x1="28" y1="28" x2="48" y2="38" stroke="#5eead4" stroke-width="1" stroke-dasharray="2 2" />
      <line x1="48" y1="38" x2="68" y2="48" stroke="#5eead4" stroke-width="1" stroke-dasharray="2 2" />
      <text x="48" y="10" text-anchor="middle" font-size="7" fill="#5eead4" font-family="JetBrains Mono, monospace">H(X)=-Σ P log P</text>
    `;
    mantle = `
      <path d="M 28 50 C 22 68 22 100 26 118 C 36 120 60 120 70 118 C 74 100 74 68 68 50 Z" fill="#0f766e" stroke="#042f2e" stroke-width="1" />
    `;
    body = `
      <g class="char-limb char-shadow">
        <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
      </g>
      <g class="char-limb char-leg char-leg-left">
        <rect x="39" y="85" width="8" height="36" rx="2" fill="#78350f" />
        <rect x="36" y="118" width="13" height="8" rx="2" fill="#451a03" />
      </g>
      <g class="char-limb char-leg char-leg-right">
        <rect x="49" y="85" width="8" height="36" rx="2" fill="#78350f" />
        <rect x="47" y="118" width="13" height="8" rx="2" fill="#451a03" />
      </g>
      <g class="char-limb char-torso">
        <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" />
        <line x1="48" y1="52" x2="48" y2="68" stroke="#0f766e" stroke-width="2" />
      </g>
      <g class="char-limb char-left-arm">
        <path d="M 34 52 Q 24 64 26 74" stroke="#f8fafc" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        <circle cx="24" cy="74" r="5" fill="#f59e0b" stroke="#78350f" stroke-width="1" />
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
      <path d="M 33 26 C 36 16 44 14 48 14 C 52 14 60 16 63 26 Z" fill="#475569" />
      <circle cx="44" cy="30" r="3" stroke="#14b8a6" stroke-width="1" fill="none" />
      <circle cx="52" cy="30" r="3" stroke="#14b8a6" stroke-width="1" fill="none" />
    `;
    gear = `
      <path d="M 60 52 Q 72 58 78 64" stroke="#f8fafc" stroke-width="7" stroke-linecap="round" fill="none" />
      <circle cx="79" cy="65" r="4" fill="#fed7aa" />
      <g class="weapon-container char-weapon-visual relic-float-subtle">
        <rect x="76" y="36" width="12" height="34" rx="2" fill="#0f766e" stroke="#5eead4" stroke-width="1.5" />
        <line x1="82" y1="22" x2="82" y2="36" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" />
        <circle cx="82" cy="20" r="3" fill="#5eead4" class="halo-pulse-harmonic" />
      </g>
    `;
  } else if (k === 'turing') {
    defs = `
      <linearGradient id="${p}_tweed" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#78350f" />
        <stop offset="100%" stop-color="#451a03" />
      </linearGradient>
    `;
    aura = `
      <path d="M 16 38 C 16 18 36 12 48 12 C 60 12 80 18 80 38 C 80 58 60 64 48 64 C 36 64 16 58 16 38 Z" stroke="#10b981" stroke-width="3" stroke-dasharray="8 4" fill="none" class="halo-spin-cw" />
      <circle cx="48" cy="38" r="22" stroke="#065f46" stroke-width="1.5" fill="none" class="halo-spin-ccw" />
      <text x="48" y="42" text-anchor="middle" font-size="7" fill="#d1fae5" font-family="JetBrains Mono, monospace">δ(q,w)⊢q_acc</text>
      <text x="24" y="24" font-size="6" fill="#10b981">0</text>
      <text x="72" y="24" font-size="6" fill="#10b981">1</text>
      <text x="24" y="56" font-size="6" fill="#10b981">1</text>
      <text x="72" y="56" font-size="6" fill="#10b981">0</text>
    `;
    mantle = `
      <path d="M 28 50 C 20 70 20 105 24 122 C 34 125 62 125 72 122 C 76 105 76 70 68 50 Z" fill="#064e3b" stroke="#065f46" stroke-width="1" />
    `;
    body = `
      <g class="char-limb char-shadow">
        <ellipse cx="48" cy="130" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
      </g>
      <g class="char-limb char-leg char-leg-left">
        <rect x="39" y="85" width="8" height="36" rx="2" fill="#4b5563" />
        <rect x="36" y="118" width="13" height="8" rx="2" fill="#0f172a" />
      </g>
      <g class="char-limb char-leg char-leg-right">
        <rect x="49" y="85" width="8" height="36" rx="2" fill="#4b5563" />
        <rect x="47" y="118" width="13" height="8" rx="2" fill="#0f172a" />
      </g>
      <g class="char-limb char-torso">
        <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_tweed)" />
        <path d="M 43 54 L 53 54 L 51 80 L 45 80 Z" fill="#065f46" />
      </g>
      <g class="char-limb char-left-arm">
        <path d="M 34 52 Q 24 64 26 74" stroke="#78350f" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        <rect x="18" y="68" width="13" height="17" rx="1" fill="#fef3c7" stroke="#78350f" stroke-width="0.8" />
        <line x1="20" y1="72" x2="28" y2="72" stroke="#065f46" stroke-width="0.8" stroke-dasharray="1 1" />
        <line x1="20" y1="76" x2="28" y2="76" stroke="#065f46" stroke-width="0.8" stroke-dasharray="1 1" />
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
      <path d="M 33 26 C 35 15 45 13 48 13 C 53 13 61 15 63 26 C 58 20 52 20 48 24 C 44 19 38 20 33 26 Z" fill="#1e293b" />
      <path d="M 44 26 C 44 21 47 18 49 18" stroke="#1e293b" stroke-width="1.5" stroke-linecap="round" fill="none" />
    `;
    gear = `
      <path d="M 60 52 Q 72 58 78 64" stroke="#78350f" stroke-width="7" stroke-linecap="round" fill="none" />
      <circle cx="79" cy="65" r="4" fill="#fed7aa" />
      <g class="weapon-container char-weapon-visual relic-float-subtle">
        <circle cx="82" cy="46" r="11" fill="#065f46" stroke="#10b981" stroke-width="2" />
        <circle cx="82" cy="46" r="5" fill="#d1fae5" class="halo-pulse-harmonic" />
        <rect x="80" y="57" width="4" height="24" rx="1.5" fill="#f59e0b" stroke="#78350f" stroke-width="1" />
        <line x1="82" y1="68" x2="86" y2="68" stroke="#78350f" stroke-width="1.5" />
        <line x1="82" y1="74" x2="87" y2="74" stroke="#78350f" stroke-width="1.5" />
        <circle cx="82" cy="46" r="16" stroke="#10b981" stroke-width="1" stroke-dasharray="3 2" fill="none" class="halo-spin-cw" />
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

    return `<svg width="${width}" height="${height}" viewBox="0 0 96 130" style="overflow: visible !important;" class="character-humanoid-svg ${roleClass} major-avatar major-${cleanKey}"><defs>${layers.defs}</defs><g class="char-limb char-shadow">${layers.shadow}</g><g class="avatar-rig-inner" ${flipTransform}><g class="char-limb char-legs">${layers.legs}</g><g class="char-layer char-attire-layer">${layers.attire}</g><g class="char-layer char-head-layer">${layers.head}</g><g class="char-layer char-instrument-layer">${layers.instrument}</g></g></svg>`.trim();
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
        <linearGradient id="${p}_blazer" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1e3a8a" />
          <stop offset="100%" stop-color="#172554" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#334155" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#f8fafc" stroke="#dc2626" stroke-width="0.8" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#334155" />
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
          <rect x="18" y="70" width="11" height="13" rx="1" fill="#fef3c7" stroke="#94a3b8" stroke-width="0.8" transform="rotate(8 23 76)" />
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
        <path d="M 32 26 C 28 16 38 12 42 16 C 46 10 58 10 60 16 C 66 14 68 24 64 28 C 60 18 54 18 48 18 C 42 18 36 20 32 26 Z" fill="#78350f" />
        <line x1="56" y1="20" x2="62" y2="12" stroke="#facc15" stroke-width="2" stroke-linecap="round" />
        <path d="M 45 36 Q 48 39 51 36" stroke="#0f172a" stroke-width="1.2" fill="none" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="74" y="38" width="14" height="22" rx="2" fill="#b91c1c" stroke="#7f1d1d" stroke-width="1" />
          <rect x="76" y="40" width="10" height="18" fill="#ffffff" />
          <line x1="77" y1="44" x2="84" y2="44" stroke="#eab308" stroke-width="1.5" />
          <line x1="77" y1="48" x2="83" y2="48" stroke="#0284c7" stroke-width="1" />
          <line x1="77" y1="52" x2="85" y2="52" stroke="#eab308" stroke-width="1.5" />
          <rect x="85" y="34" width="4" height="12" rx="1" fill="#facc15" stroke="#ca8a04" stroke-width="0.8" transform="rotate(-20 87 40)" />
        </g>
      `;
    } else if (k === "cs") {
      defs = `
        <linearGradient id="${p}_hoodie" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#090d16" />
          <stop offset="100%" stop-color="#1e293b" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="20" fill="#090d16" />
          <rect x="40" y="105" width="6" height="14" fill="#020617" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#06b6d4" stroke="#22d3ee" stroke-width="1" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="20" fill="#090d16" />
          <rect x="50" y="105" width="6" height="14" fill="#020617" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#06b6d4" stroke="#22d3ee" stroke-width="1" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 32 46 L 64 46 L 60 86 L 36 86 Z" fill="url(#${p}_hoodie)" stroke="#06b6d4" stroke-width="0.8" />
          <path d="M 38 46 L 44 64 L 52 64 L 58 46 Z" fill="#020617" />
          <path d="M 40 50 L 40 76 M 56 50 L 56 76" stroke="#00e5ff" stroke-width="1" stroke-dasharray="3 2" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 50 Q 24 62 26 72" stroke="#090d16" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="73" r="3.5" fill="#fed7aa" />
          <line x1="26" y1="74" x2="24" y2="82" stroke="#00e5ff" stroke-width="1.2" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 32 26 C 30 14 42 12 48 12 C 54 12 66 14 64 26 C 68 34 66 44 63 48 C 60 42 62 30 58 24 C 52 20 44 20 38 24 C 34 30 35 40 31 32 Z" fill="#1e1b4b" />
        <rect x="36" y="27" width="13" height="6" rx="1.5" fill="#00e5ff" opacity="0.85" />
        <line x1="38" y1="30" x2="47" y2="30" stroke="#0f172a" stroke-width="1" />
        <path d="M 28 44 Q 48 36 68 44" stroke="#090d16" stroke-width="5" fill="none" stroke-linecap="round" />
      `;
      instrument = `
        <path d="M 60 50 Q 72 56 78 62" stroke="#090d16" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="63" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="74" y="44" width="16" height="20" rx="2" fill="#0f172a" stroke="#00e5ff" stroke-width="1.2" />
          <rect x="76" y="46" width="12" height="9" fill="#020617" />
          <rect x="77" y="48" width="3" height="1.5" fill="#22d3ee" />
          <rect x="81" y="48" width="3" height="1.5" fill="#22d3ee" />
          <rect x="77" y="51" width="5" height="1.5" fill="#22d3ee" />
          <circle cx="78" cy="59" r="1" fill="#00e5ff" />
          <circle cx="82" cy="59" r="1" fill="#00e5ff" />
          <circle cx="86" cy="59" r="1" fill="#00e5ff" />
          <circle cx="82" cy="40" r="6" stroke="#00e5ff" stroke-width="0.8" stroke-dasharray="2 1" fill="none" class="halo-spin-cw" />
        </g>
      `;
    } else if (k === "datasci") {
      defs = `
        <linearGradient id="${p}_vest" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1e293b" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#334155" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#090d16" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#334155" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#090d16" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="#93c5fd" />
          <path d="M 35 48 L 61 48 L 58 86 L 38 86 Z" fill="url(#${p}_vest)" />
          <line x1="48" y1="48" x2="48" y2="86" stroke="#06b6d4" stroke-width="1.2" />
          <rect x="40" y="56" width="5" height="8" rx="1" fill="#334155" />
          <rect x="51" y="56" width="5" height="8" rx="1" fill="#334155" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#93c5fd" stroke-width="6" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 35 15 44 14 48 14 C 52 14 62 16 63 26 Z" fill="#1e293b" />
        <line x1="38" y1="28" x2="46" y2="28" stroke="#cbd5e1" stroke-width="1" />
        <circle cx="53" cy="30" r="3.5" stroke="#06b6d4" stroke-width="1.2" fill="none" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#93c5fd" stroke-width="6" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="74" y="36" width="16" height="24" rx="2" fill="rgba(6,182,212,0.25)" stroke="#06b6d4" stroke-width="1.2" />
          <rect x="76" y="50" width="2.5" height="7" fill="#0284c7" />
          <rect x="80" y="46" width="2.5" height="11" fill="#06b6d4" />
          <rect x="84" y="42" width="2.5" height="15" fill="#38bdf8" />
          <path d="M 76 45 Q 82 42 86 38" stroke="#facc15" stroke-width="1" fill="none" />
        </g>
      `;
    } else if (k === "cyber") {
      defs = `
        <linearGradient id="${p}_trench" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1e1b4b" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="1.5" fill="#1e293b" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#090d16" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="1.5" fill="#1e293b" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#090d16" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 30 48 L 66 48 L 60 90 L 36 90 Z" fill="url(#${p}_trench)" stroke="#4338ca" stroke-width="1" />
          <path d="M 44 48 L 52 48 L 50 74 L 46 74 Z" fill="#020617" />
          <line x1="36" y1="58" x2="33" y2="76" stroke="#818cf8" stroke-width="1" />
          <line x1="60" y1="58" x2="63" y2="76" stroke="#00e5ff" stroke-width="1" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 33 52 Q 23 64 25 74" stroke="#1e1b4b" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="25" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 32 26 C 34 16 46 14 48 14 C 54 14 64 18 64 24 C 64 28 58 32 54 32 C 48 32 44 26 36 28 Z" fill="#090d16" />
        <line x1="34" y1="30" x2="34" y2="40" stroke="#818cf8" stroke-width="1.5" />
        <circle cx="34" cy="40" r="1.5" fill="#00e5ff" />
      `;
      instrument = `
        <path d="M 61 52 Q 73 58 79 64" stroke="#1e1b4b" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="80" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="78" y="32" width="6" height="34" rx="2" fill="#020617" stroke="#6366f1" stroke-width="1" />
          <line x1="81" y1="32" x2="81" y2="24" stroke="#e0e7ff" stroke-width="1.8" stroke-linecap="round" />
          <circle cx="81" cy="23" r="2.5" fill="#818cf8" class="halo-pulse-harmonic" />
          <circle cx="81" cy="42" r="1.2" fill="#10b981" />
          <circle cx="81" cy="48" r="1.2" fill="#ef4444" />
          <circle cx="81" cy="54" r="1.2" fill="#facc15" />
        </g>
      `;
    } else if (k === "quant") {
      defs = `
        <linearGradient id="${p}_waistcoat" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#18181b" />
          <stop offset="100%" stop-color="#09090b" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="1.5" fill="#27272a" />
          <line x1="43" y1="85" x2="43" y2="118" stroke="#3f3f46" stroke-width="0.8" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#09090b" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="1.5" fill="#27272a" />
          <line x1="53" y1="85" x2="53" y2="118" stroke="#3f3f46" stroke-width="0.8" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#09090b" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_waistcoat)" stroke="#3f3f46" stroke-width="0.8" />
          <path d="M 44 48 L 52 48 L 48 64 Z" fill="#ffffff" />
          <line x1="48" y1="52" x2="48" y2="70" stroke="#ca8a04" stroke-width="1.5" />
          <path d="M 44 68 Q 50 72 54 66" stroke="#facc15" stroke-width="1.2" fill="none" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#ffffff" stroke-width="6" stroke-linecap="round" fill="none" />
          <rect x="23" y="60" width="8" height="3" rx="1" fill="#09090b" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 34 26 C 36 15 48 13 52 14 C 58 15 63 18 63 26 C 58 22 52 22 48 24 C 44 22 38 22 34 26 Z" fill="#1c1917" />
        <circle cx="48" cy="37" r="1" fill="#0f172a" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#ffffff" stroke-width="6" stroke-linecap="round" fill="none" />
        <rect x="71" y="60" width="8" height="3" rx="1" fill="#09090b" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="76" y="38" width="14" height="20" rx="2" fill="#27272a" stroke="#ca8a04" stroke-width="1.2" />
          <circle cx="83" cy="44" r="3" fill="#09090b" stroke="#facc15" stroke-width="1" />
          <path d="M 83 48 C 85 54 80 58 84 64" stroke="#fef08a" stroke-width="3" fill="none" stroke-linecap="round" />
          <line x1="82" y1="52" x2="86" y2="52" stroke="#09090b" stroke-width="0.8" />
          <line x1="81" y1="58" x2="85" y2="58" stroke="#09090b" stroke-width="0.8" />
        </g>
      `;
    } else if (k === "phil") {
      defs = `
        <linearGradient id="${p}_robe" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#4a044e" />
          <stop offset="100%" stop-color="#2e1065" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" fill="#fed7aa" />
          <path d="M 39 98 L 47 106 M 47 98 L 39 106" stroke="#92400e" stroke-width="1.2" />
          <rect x="36" y="120" width="13" height="7" rx="2" fill="#78350f" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" fill="#fed7aa" />
          <path d="M 49 98 L 57 106 M 57 98 L 49 106" stroke="#92400e" stroke-width="1.2" />
          <rect x="47" y="120" width="13" height="7" rx="2" fill="#78350f" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 30 48 C 24 66 22 96 26 116 C 36 118 60 118 70 116 C 74 96 72 66 66 48 Z" fill="url(#${p}_robe)" stroke="#c084fc" stroke-width="0.8" />
          <path d="M 36 50 Q 48 64 60 50 L 56 80 L 40 80 Z" fill="#facc15" opacity="0.85" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 32 52 Q 22 64 24 74" stroke="#4a044e" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="24" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 32 26 C 30 14 42 12 48 12 C 54 12 66 14 64 26 C 62 18 56 16 48 16 C 40 16 34 18 32 26 Z" fill="#e2e8f0" />
        <circle cx="48" cy="22" r="14" stroke="#c084fc" stroke-width="1.2" stroke-dasharray="3 2" fill="none" />
        <path d="M 42 34 Q 48 38 54 34" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      `;
      instrument = `
        <path d="M 62 52 Q 74 58 80 64" stroke="#4a044e" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="81" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="76" y="26" width="6" height="42" rx="2" fill="#fef3c7" stroke="#b45309" stroke-width="1" />
          <circle cx="79" cy="26" r="3" fill="#d97706" />
          <circle cx="79" cy="68" r="3" fill="#d97706" />
          <line x1="77" y1="36" x2="81" y2="36" stroke="#92400e" stroke-width="1" />
          <line x1="77" y1="44" x2="81" y2="44" stroke="#92400e" stroke-width="1" />
          <line x1="77" y1="52" x2="81" y2="52" stroke="#92400e" stroke-width="1" />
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
        <linearGradient id="${p}_sweater" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#334155" />
          <stop offset="100%" stop-color="#1e293b" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#451a03" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#451a03" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 32 48 L 64 48 L 60 86 L 36 86 Z" fill="url(#${p}_sweater)" stroke="#0f172a" stroke-width="1" />
          <path d="M 44 48 L 52 48 L 48 54 Z" fill="#f8fafc" />
          <line x1="36" y1="62" x2="36" y2="76" stroke="#475569" stroke-width="1.2" stroke-dasharray="2 1" />
          <line x1="60" y1="62" x2="60" y2="76" stroke="#475569" stroke-width="1.2" stroke-dasharray="2 1" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#334155" stroke-width="7" stroke-linecap="round" fill="none" />
          <ellipse cx="23" cy="62" rx="3" ry="5" fill="#78350f" transform="rotate(-15 23 62)" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 30 26 C 26 14 38 8 48 8 C 58 8 70 14 66 26 C 70 32 68 40 64 44 C 60 38 62 28 58 24 C 52 20 44 20 38 24 C 34 28 36 38 32 44 Z" fill="#94a3b8" />
        <circle cx="43" cy="30" r="3" stroke="#cbd5e1" stroke-width="1" fill="none" />
        <circle cx="53" cy="30" r="3" stroke="#cbd5e1" stroke-width="1" fill="none" />
        <line x1="46" y1="30" x2="50" y2="30" stroke="#cbd5e1" stroke-width="1" />
        <path d="M 42 37 Q 48 40 54 37" stroke="#64748b" stroke-width="1.5" fill="none" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#334155" stroke-width="7" stroke-linecap="round" fill="none" />
        <ellipse cx="73" cy="60" rx="3" ry="5" fill="#78350f" transform="rotate(15 73 60)" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="74" y="36" width="16" height="22" rx="1.5" fill="#0f172a" stroke="#92400e" stroke-width="1.2" />
          <rect x="76" y="38" width="12" height="18" fill="#1e293b" />
          <text x="82" y="46" font-size="4" fill="#f8fafc" text-anchor="middle" font-family="monospace">∂_μ F</text>
          <text x="82" y="52" font-size="4" fill="#facc15" text-anchor="middle" font-family="monospace">= J^ν</text>
        </g>
      `;
    } else if (k === "astro") {
      defs = `
        <linearGradient id="${p}_coat" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#020617" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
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
          <path d="M 32 48 L 64 48 L 60 88 L 36 88 Z" fill="url(#${p}_coat)" stroke="#1e293b" stroke-width="1" />
          <path d="M 44 48 L 52 48 L 50 68 L 46 68 Z" fill="#fbbf24" opacity="0.8" />
          <circle cx="48" cy="54" r="1.2" fill="#facc15" />
          <circle cx="48" cy="62" r="1.2" fill="#facc15" />
          <circle cx="48" cy="70" r="1.2" fill="#facc15" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#020617" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <circle cx="48" cy="14" r="6" fill="#1e1b4b" />
        <line x1="42" y1="12" x2="54" y2="16" stroke="#facc15" stroke-width="1.5" stroke-linecap="round" />
        <path d="M 33 26 C 36 18 44 16 48 16 C 52 16 60 18 63 26 Z" fill="#1e1b4b" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#020617" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <path d="M 76 38 A 12 12 0 0 1 88 50 L 76 50 Z" fill="rgba(250,204,21,0.2)" stroke="#facc15" stroke-width="1.2" />
          <line x1="76" y1="50" x2="85" y2="41" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round" />
          <circle cx="76" cy="50" r="2" fill="#d97706" />
          <circle cx="82" cy="44" r="7" stroke="#38bdf8" stroke-width="0.8" stroke-dasharray="2 1" fill="none" class="halo-spin-cw" />
        </g>
      `;
    } else if (k === "chem") {
      defs = `
        <linearGradient id="${p}_flask" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f97316" />
          <stop offset="100%" stop-color="#ea580c" />
        </linearGradient>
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
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="#f8fafc" />
          <path d="M 37 54 L 59 54 L 56 86 L 40 86 Z" fill="#374151" stroke="#1f2937" stroke-width="1" />
          <line x1="39" y1="50" x2="39" y2="54" stroke="#1f2937" stroke-width="1.5" />
          <line x1="57" y1="50" x2="57" y2="54" stroke="#1f2937" stroke-width="1.5" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#f8fafc" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#facc15" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 16 46 14 48 14 C 52 14 60 16 63 26 Z" fill="#78350f" />
        <circle cx="60" cy="22" r="5" fill="#78350f" />
        <rect x="37" y="27" width="22" height="6" rx="2" fill="rgba(56,189,248,0.3)" stroke="#38bdf8" stroke-width="1.2" />
        <line x1="35" y1="30" x2="37" y2="30" stroke="#0f172a" stroke-width="1" />
        <line x1="59" y1="30" x2="61" y2="30" stroke="#0f172a" stroke-width="1" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#f8fafc" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#facc15" />
        <g class="academic-instrument relic-float-subtle">
          <polygon points="80,44 84,44 87,58 77,58" fill="url(#${p}_flask)" stroke="#f8fafc" stroke-width="1" />
          <rect x="80" y="38" width="4" height="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.8" />
          <circle cx="82" cy="48" r="1" fill="#ffffff" opacity="0.8" />
          <circle cx="80" cy="52" r="1.2" fill="#ffffff" opacity="0.8" />
          <circle cx="84" cy="54" r="1" fill="#ffffff" opacity="0.8" />
          <circle cx="82" cy="34" r="2" fill="none" stroke="#f97316" stroke-width="0.8" opacity="0.6" class="halo-pulse-harmonic" />
        </g>
      `;
    } else if (k === "materials") {
      defs = `
        <linearGradient id="${p}_apron" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#78350f" />
          <stop offset="100%" stop-color="#451a03" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#334155" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#1e293b" stroke="#64748b" stroke-width="1" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#334155" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#1e293b" stroke="#64748b" stroke-width="1" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="#3b82f6" />
          <path d="M 36 50 L 60 50 L 58 88 L 38 88 Z" fill="url(#${p}_apron)" stroke="#292524" stroke-width="1" />
          <rect x="43" y="54" width="10" height="12" rx="1.5" fill="#cbd5e1" stroke="#94a3b8" stroke-width="0.8" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#3b82f6" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="4" fill="#94a3b8" stroke="#475569" stroke-width="1" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 15 46 14 48 14 C 52 14 62 16 63 26 Z" fill="#1e293b" />
        <rect x="36" y="24" width="24" height="10" rx="1.5" fill="#064e3b" stroke="#022c22" stroke-width="1.2" opacity="0.9" />
        <line x1="36" y1="24" x2="60" y2="24" stroke="#10b981" stroke-width="1" />
      </g>
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#3b82f6" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#94a3b8" stroke="#475569" stroke-width="1" />
        <g class="academic-instrument relic-float-subtle">
          <line x1="77" y1="62" x2="81" y2="34" stroke="#64748b" stroke-width="2" stroke-linecap="round" />
          <line x1="83" y1="62" x2="85" y2="34" stroke="#64748b" stroke-width="2" stroke-linecap="round" />
          <polygon points="83,28 89,34 83,40 77,34" fill="#3b82f6" stroke="#60a5fa" stroke-width="1.2" class="halo-pulse-harmonic" />
          <circle cx="83" cy="34" r="2" fill="#ffffff" />
        </g>
      `;
    } else if (k === "geo") {
      defs = `
        <linearGradient id="${p}_vest" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#44403c" />
          <stop offset="100%" stop-color="#292524" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#78716c" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#451a03" stroke="#292524" stroke-width="1" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#78716c" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#451a03" stroke="#292524" stroke-width="1" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="#b91c1c" />
          <path d="M 35 48 L 61 48 L 58 86 L 38 86 Z" fill="url(#${p}_vest)" />
          <rect x="39" y="56" width="6" height="8" rx="1" fill="#57534e" />
          <rect x="51" y="56" width="6" height="8" rx="1" fill="#57534e" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#b91c1c" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 15 46 14 48 14 C 52 14 62 16 63 26 Z" fill="#292524" />
        <rect x="36" y="20" width="24" height="5" rx="1" fill="#b45309" />
        <circle cx="48" cy="18" r="3" fill="#facc15" stroke="#78350f" stroke-width="0.8" />
        <circle cx="48" cy="18" r="1.5" fill="#ffffff" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#b91c1c" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <line x1="79" y1="72" x2="81" y2="34" stroke="#0284c7" stroke-width="3" stroke-linecap="round" />
          <polygon points="73,34 89,34 87,40 75,40" fill="#94a3b8" stroke="#475569" stroke-width="1" />
          <polygon points="73,34 76,34 75,40" fill="#cbd5e1" />
        </g>
      `;
    } else if (k === "archae") {
      defs = `
        <linearGradient id="${p}_safari" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#92400e" />
          <stop offset="100%" stop-color="#78350f" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#d97706" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#78350f" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#d97706" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#78350f" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_safari)" stroke="#451a03" stroke-width="1" />
          <line x1="36" y1="52" x2="60" y2="78" stroke="#451a03" stroke-width="2" />
          <rect x="42" y="58" width="5" height="7" rx="1" fill="#78350f" />
          <rect x="49" y="58" width="5" height="7" rx="1" fill="#78350f" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#92400e" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
          <rect x="18" y="70" width="10" height="4" rx="1" fill="#d97706" stroke="#451a03" stroke-width="0.8" />
          <line x1="18" y1="74" x2="28" y2="82" stroke="#fef3c7" stroke-width="1.2" stroke-linecap="round" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <ellipse cx="48" cy="20" rx="17" ry="5" fill="#78350f" stroke="#451a03" stroke-width="1" />
        <path d="M 36 20 C 38 12 58 12 60 20 Z" fill="#78350f" />
        <rect x="42" y="17" width="12" height="3" fill="#090d16" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#92400e" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <line x1="79" y1="62" x2="81" y2="44" stroke="#78350f" stroke-width="2.5" stroke-linecap="round" />
          <polygon points="81,32 87,44 75,44" fill="#cbd5e1" stroke="#64748b" stroke-width="1" />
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
        <linearGradient id="${p}_overalls" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#374151" />
          <stop offset="100%" stop-color="#1f2937" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#374151" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#1e293b" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#374151" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#1e293b" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="#d97706" />
          <path d="M 36 52 L 60 52 L 58 86 L 38 86 Z" fill="url(#${p}_overalls)" />
          <rect x="42" y="56" width="12" height="10" rx="1.5" fill="#1f2937" stroke="#4b5563" stroke-width="0.8" />
          <line x1="45" y1="53" x2="45" y2="57" stroke="#facc15" stroke-width="1.5" />
          <line x1="51" y1="53" x2="51" y2="57" stroke="#facc15" stroke-width="1.5" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#d97706" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="4" fill="#78350f" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 15 46 14 48 14 C 52 14 62 16 63 26 Z" fill="#b45309" />
        <rect x="36" y="16" width="24" height="10" rx="2" fill="#374151" stroke="#f59e0b" stroke-width="1" />
        <rect x="40" y="19" width="16" height="4" rx="1" fill="#090d16" />
        <circle cx="37" cy="21" r="1.5" fill="#facc15" />
        <circle cx="59" cy="21" r="1.5" fill="#facc15" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#d97706" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#78350f" />
        <g class="academic-instrument relic-float-subtle">
          <line x1="78" y1="68" x2="82" y2="30" stroke="#94a3b8" stroke-width="3" stroke-linecap="round" />
          <rect x="76" y="26" width="12" height="6" rx="1.5" fill="#64748b" stroke="#334155" stroke-width="1" />
          <circle cx="82" cy="29" r="2" fill="#facc15" />
        </g>
      `;
    } else if (k === "civil") {
      defs = `
        <linearGradient id="${p}_hivis" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f59e0b" />
          <stop offset="100%" stop-color="#d97706" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#78350f" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#78350f" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_hivis)" />
          <path d="M 36 50 L 60 76 M 60 50 L 36 76" stroke="#f8fafc" stroke-width="2.5" />
          <line x1="34" y1="68" x2="62" y2="68" stroke="#f8fafc" stroke-width="2" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#d97706" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 32 24 C 34 12 62 12 64 24 Z" fill="#eab308" stroke="#ca8a04" stroke-width="1.2" />
        <rect x="30" y="23" width="36" height="3" rx="1.5" fill="#eab308" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#d97706" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="79" y="24" width="4" height="52" fill="#f8fafc" stroke="#dc2626" stroke-width="1" />
          <line x1="79" y1="34" x2="83" y2="34" stroke="#000" stroke-width="1.5" />
          <line x1="79" y1="44" x2="83" y2="44" stroke="#000" stroke-width="1.5" />
          <line x1="79" y1="54" x2="83" y2="54" stroke="#000" stroke-width="1.5" />
          <line x1="79" y1="64" x2="83" y2="64" stroke="#000" stroke-width="1.5" />
          <circle cx="81" cy="22" r="3" fill="#f59e0b" />
        </g>
      `;
    } else if (k === "arch") {
      defs = `
        <linearGradient id="${p}_turtleneck" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#18181b" />
          <stop offset="100%" stop-color="#09090b" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#27272a" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#09090b" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#27272a" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#09090b" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 46 L 63 46 L 59 86 L 37 86 Z" fill="url(#${p}_turtleneck)" stroke="#27272a" stroke-width="0.8" />
          <rect x="42" y="44" width="12" height="6" rx="2" fill="#18181b" />
          <line x1="36" y1="50" x2="60" y2="76" stroke="#451a03" stroke-width="2" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 50 Q 24 64 26 74" stroke="#18181b" stroke-width="6" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 32 26 C 30 16 42 14 48 14 C 54 14 66 16 64 26 L 64 36 L 60 36 L 60 26 C 56 22 40 22 36 26 L 36 36 L 32 36 Z" fill="#09090b" />
        <circle cx="43" cy="30" r="3.5" stroke="#09090b" stroke-width="1.2" fill="none" />
        <circle cx="53" cy="30" r="3.5" stroke="#09090b" stroke-width="1.2" fill="none" />
        <line x1="46.5" y1="30" x2="49.5" y2="30" stroke="#09090b" stroke-width="1.2" />
      `;
      instrument = `
        <path d="M 60 50 Q 72 58 78 64" stroke="#18181b" stroke-width="6" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="79" y="24" width="4" height="48" rx="1" fill="#fde68a" stroke="#d97706" stroke-width="1" />
          <rect x="71" y="24" width="20" height="4" rx="1" fill="#fde68a" stroke="#d97706" stroke-width="1" />
          <polygon points="76,46 80,36 84,46" fill="none" stroke="#d97706" stroke-width="1.2" />
        </g>
      `;
    } else if (k === "robotics") {
      defs = `
        <linearGradient id="${p}_mech" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0f172a" />
          <stop offset="100%" stop-color="#020617" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="1.5" fill="#1e293b" />
          <circle cx="43" cy="103" r="2" fill="#06b6d4" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#090d16" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="1.5" fill="#1e293b" />
          <circle cx="53" cy="103" r="2" fill="#06b6d4" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#090d16" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_mech)" stroke="#06b6d4" stroke-width="1" />
          <line x1="48" y1="48" x2="48" y2="86" stroke="#facc15" stroke-width="1.2" />
          <rect x="40" y="56" width="6" height="8" rx="1" fill="#334155" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#0f172a" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 15 46 14 48 14 C 52 14 62 16 63 26 Z" fill="#334155" />
        <rect x="36" y="27" width="13" height="6" rx="2" fill="#06b6d4" opacity="0.9" />
        <line x1="36" y1="30" x2="33" y2="30" stroke="#06b6d4" stroke-width="1.5" />
        <circle cx="32" cy="30" r="1.5" fill="#00e5ff" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#0f172a" stroke-width="7" stroke-linecap="round" fill="none" />
        <rect x="71" y="55" width="8" height="10" rx="1.5" fill="#64748b" stroke="#06b6d4" stroke-width="1" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <line x1="79" y1="62" x2="83" y2="32" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
          <line x1="83" y1="32" x2="84" y2="24" stroke="#e0e7ff" stroke-width="1.5" stroke-linecap="round" />
          <circle cx="84" cy="23" r="2.5" fill="#f97316" class="halo-pulse-harmonic" />
        </g>
      `;
    } else if (k === "finearts") {
      defs = `
        <linearGradient id="${p}_smock" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f8fafc" />
          <stop offset="100%" stop-color="#e2e8f0" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e3a8a" />
          <circle cx="43" cy="98" r="1.2" fill="#ec4899" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#3b0764" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e3a8a" />
          <circle cx="53" cy="106" r="1.2" fill="#06b6d4" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#3b0764" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 32 48 L 64 48 L 60 88 L 36 88 Z" fill="url(#${p}_smock)" stroke="#cbd5e1" stroke-width="1" />
          <circle cx="42" cy="60" r="2" fill="#ec4899" />
          <circle cx="52" cy="68" r="2.5" fill="#06b6d4" />
          <circle cx="46" cy="76" r="1.8" fill="#facc15" />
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
        <path d="M 33 26 C 36 15 46 14 48 14 C 52 14 62 16 63 26 Z" fill="#451a03" />
        <ellipse cx="46" cy="18" rx="14" ry="6" fill="#3b0764" transform="rotate(-12 46 18)" />
        <circle cx="46" cy="12" r="1.5" fill="#3b0764" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#f8fafc" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <ellipse cx="82" cy="50" rx="9" ry="14" fill="#d97706" stroke="#92400e" stroke-width="1" />
          <circle cx="82" cy="42" r="1.5" fill="#ec4899" />
          <circle cx="85" cy="48" r="1.5" fill="#06b6d4" />
          <circle cx="83" cy="54" r="1.5" fill="#facc15" />
          <circle cx="78" cy="50" r="1.5" fill="#10b981" />
          <line x1="74" y1="62" x2="84" y2="34" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" />
          <polygon points="84,34 86,30 83,31" fill="#cbd5e1" />
        </g>
      `;
    } else if (k === "chef") {
      defs = `
        <linearGradient id="${p}_chefcoat" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="100%" stop-color="#f1f5f9" />
        </linearGradient>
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
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_chefcoat)" stroke="#cbd5e1" stroke-width="1" />
          <circle cx="44" cy="54" r="1.2" fill="#0f172a" />
          <circle cx="52" cy="54" r="1.2" fill="#0f172a" />
          <circle cx="44" cy="62" r="1.2" fill="#0f172a" />
          <circle cx="52" cy="62" r="1.2" fill="#0f172a" />
          <circle cx="44" cy="70" r="1.2" fill="#0f172a" />
          <circle cx="52" cy="70" r="1.2" fill="#0f172a" />
          <path d="M 37 76 L 59 76 L 58 86 L 38 86 Z" fill="#ea580c" />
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
        <path d="M 34 26 C 36 18 60 18 62 26 Z" fill="#451a03" />
        <path d="M 38 22 C 34 10 40 4 48 4 C 56 4 62 10 58 22 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
        <rect x="37" y="21" width="22" height="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#ffffff" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="78" y="56" width="4" height="18" rx="1.5" fill="#78350f" stroke="#451a03" stroke-width="0.8" />
          <path d="M 76 34 L 88 34 L 88 56 L 76 56 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="1" />
          <path d="M 76 34 L 88 34" stroke="#f8fafc" stroke-width="1.5" />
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
        <linearGradient id="${p}_medcoat" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="100%" stop-color="#f8fafc" />
        </linearGradient>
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
          <line x1="20" y1="76" x2="26" y2="76" stroke="#64748b" stroke-width="0.8" />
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
          <line x1="78" y1="64" x2="82" y2="40" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round" />
          <polygon points="82,40 85,32 82,34 79,32" fill="#e2e8f0" stroke="#64748b" stroke-width="0.8" />
          <circle cx="82" cy="34" r="1.5" fill="#ffffff" />
        </g>
      `;
    } else if (k === "pharm") {
      defs = `
        <linearGradient id="${p}_apoth" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#14532d" />
          <stop offset="100%" stop-color="#052e16" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#78350f" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#78350f" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_apoth)" stroke="#166534" stroke-width="1" />
          <line x1="36" y1="52" x2="60" y2="78" stroke="#78350f" stroke-width="2.5" />
          <circle cx="42" cy="58" r="1.8" fill="#84cc16" stroke="#365314" stroke-width="0.8" />
          <circle cx="48" cy="65" r="1.8" fill="#f97316" stroke="#7c2d12" stroke-width="0.8" />
          <circle cx="54" cy="72" r="1.8" fill="#38bdf8" stroke="#0369a1" stroke-width="0.8" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#14532d" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 15 46 14 48 14 C 52 14 62 16 63 26 Z" fill="#292524" />
        <rect x="36" y="24" width="24" height="4" fill="#78350f" />
        <circle cx="44" cy="24" r="3" stroke="#facc15" stroke-width="1.2" fill="none" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#14532d" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <ellipse cx="80" cy="54" rx="8" ry="6" fill="#57534e" stroke="#292524" stroke-width="1" />
          <line x1="80" y1="52" x2="84" y2="40" stroke="#78350f" stroke-width="2.5" stroke-linecap="round" />
          <circle cx="80" cy="52" r="4" fill="#65a30d" />
        </g>
      `;
    } else if (k === "biochem") {
      defs = `
        <linearGradient id="${p}_hazmat" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#312e81" />
          <stop offset="100%" stop-color="#1e1b4b" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#312e81" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#0f172a" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#312e81" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#0f172a" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_hazmat)" stroke="#4338ca" stroke-width="1" />
          <circle cx="48" cy="64" r="5" fill="#f97316" stroke="#c2410c" stroke-width="0.8" />
          <circle cx="48" cy="64" r="2" fill="#0f172a" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#312e81" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="4" fill="#f97316" stroke="#c2410c" stroke-width="1" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 15 46 14 48 14 C 52 14 62 16 63 26 Z" fill="#312e81" />
        <rect x="36" y="24" width="24" height="12" rx="3" fill="rgba(249,115,22,0.3)" stroke="#f97316" stroke-width="1.2" />
        <circle cx="48" cy="36" r="2.5" fill="#475569" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#312e81" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#f97316" stroke="#c2410c" stroke-width="1" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="79" y="34" width="4" height="26" rx="1.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1" />
          <rect x="76" y="52" width="10" height="4" rx="1" fill="#4f46e5" />
          <line x1="77" y1="56" x2="77" y2="62" stroke="#f97316" stroke-width="1" />
          <line x1="81" y1="56" x2="81" y2="62" stroke="#f97316" stroke-width="1" />
          <line x1="85" y1="56" x2="85" y2="62" stroke="#f97316" stroke-width="1" />
        </g>
      `;
    } else if (k === "neuro") {
      defs = `
        <linearGradient id="${p}_neuro" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#2e1065" />
          <stop offset="100%" stop-color="#1e1b4b" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e1b4b" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#090d16" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e1b4b" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#090d16" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 46 L 63 46 L 59 86 L 37 86 Z" fill="url(#${p}_neuro)" stroke="#6d28d9" stroke-width="1" />
          <path d="M 40 48 L 40 76 M 56 48 L 56 76" stroke="#c084fc" stroke-width="1" />
          <path d="M 44 64 Q 48 58 52 64" stroke="#c084fc" stroke-width="1.2" fill="none" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 50 Q 24 64 26 74" stroke="#2e1065" stroke-width="7" stroke-linecap="round" fill="none" />
          <rect x="23" y="66" width="6" height="6" rx="1" fill="#0f172a" stroke="#8b5cf6" stroke-width="0.8" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 15 46 14 48 14 C 52 14 62 16 63 26 Z" fill="#090d16" />
        <rect x="36" y="24" width="24" height="3" fill="#8b5cf6" />
        <circle cx="40" cy="25" r="1.5" fill="#c084fc" />
        <circle cx="48" cy="25" r="1.5" fill="#c084fc" />
        <circle cx="56" cy="25" r="1.5" fill="#c084fc" />
      `;
      instrument = `
        <path d="M 60 50 Q 72 58 78 64" stroke="#2e1065" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <line x1="79" y1="62" x2="83" y2="34" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" />
          <circle cx="83" cy="34" r="3" fill="#c084fc" class="halo-pulse-harmonic" />
          <path d="M 80 28 L 83 20 L 86 28" stroke="#8b5cf6" stroke-width="1.2" fill="none" />
        </g>
      `;
    } else if (k === "genetics") {
      defs = `
        <linearGradient id="${p}_cleanroom" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f0fdfa" />
          <stop offset="100%" stop-color="#ccfbf1" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="url(#${p}_cleanroom)" stroke="#0d9488" stroke-width="0.8" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#0f766e" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="url(#${p}_cleanroom)" stroke="#0d9488" stroke-width="0.8" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#0f766e" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 32 46 L 64 46 L 60 88 L 36 88 Z" fill="url(#${p}_cleanroom)" stroke="#0d9488" stroke-width="1" />
          <line x1="48" y1="46" x2="48" y2="88" stroke="#0f766e" stroke-width="1.5" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 50 Q 24 64 26 74" stroke="#f0fdfa" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#00e5ff" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="15" fill="#ccfbf1" stroke="#0d9488" stroke-width="1" />
        <rect x="38" y="26" width="20" height="7" rx="3" fill="#0f766e" />
        <line x1="40" y1="29.5" x2="56" y2="29.5" stroke="#00e5ff" stroke-width="1.5" />
      `;
      instrument = `
        <path d="M 60 50 Q 72 58 78 64" stroke="#f0fdfa" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#00e5ff" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="74" y="38" width="16" height="22" rx="2" fill="#0f172a" stroke="#00e5ff" stroke-width="1" />
          <rect x="76" y="40" width="12" height="18" fill="#042f2e" />
          <line x1="78" y1="44" x2="86" y2="44" stroke="#00e5ff" stroke-width="1.5" />
          <line x1="78" y1="48" x2="83" y2="48" stroke="#00e5ff" stroke-width="1.5" />
          <line x1="80" y1="52" x2="86" y2="52" stroke="#00e5ff" stroke-width="1.5" />
        </g>
      `;
    } else if (k === "dent") {
      defs = `
        <linearGradient id="${p}_dent" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0891b2" />
          <stop offset="100%" stop-color="#0e7490" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#155e75" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#f8fafc" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#155e75" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#f8fafc" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_dent)" stroke="#164e63" stroke-width="1" />
          <circle cx="56" cy="54" r="1.5" fill="#f8fafc" />
          <circle cx="56" cy="62" r="1.5" fill="#f8fafc" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#0891b2" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#06b6d4" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 15 46 14 48 14 C 52 14 62 16 63 26 Z" fill="#155e75" />
        <rect x="36" y="24" width="24" height="4" fill="#1e293b" />
        <circle cx="48" cy="23" r="2.5" fill="#f8fafc" stroke="#38bdf8" stroke-width="0.8" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#0891b2" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#06b6d4" />
        <g class="academic-instrument relic-float-subtle">
          <line x1="78" y1="64" x2="82" y2="38" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" />
          <circle cx="84" cy="34" r="4" stroke="#94a3b8" stroke-width="1.2" fill="none" />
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
        <linearGradient id="${p}_vest" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0f172a" />
          <stop offset="100%" stop-color="#020617" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#090d16" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#1e293b" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#090d16" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_vest)" stroke="#334155" stroke-width="0.8" />
          <path d="M 44 48 L 52 48 L 48 64 Z" fill="#ffffff" />
          <circle cx="48" cy="68" r="1.2" fill="#facc15" />
          <circle cx="48" cy="74" r="1.2" fill="#facc15" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#ffffff" stroke-width="6" stroke-linecap="round" fill="none" />
          <rect x="23" y="62" width="7" height="3" rx="1" fill="#090d16" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 33 26 C 36 15 46 14 48 14 C 52 14 62 16 63 26 Z" fill="#1e293b" />
        <circle cx="48" cy="14" r="5" fill="#1e293b" />
        <path d="M 40 33 Q 44 37 46 33 M 50 33 Q 52 37 56 33" stroke="#f59e0b" stroke-width="1" fill="none" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#ffffff" stroke-width="6" stroke-linecap="round" fill="none" />
        <rect x="71" y="62" width="7" height="3" rx="1" fill="#090d16" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="76" y="38" width="14" height="20" rx="1.5" fill="#78350f" stroke="#451a03" stroke-width="1" />
          <line x1="79" y1="41" x2="79" y2="55" stroke="#facc15" stroke-width="0.8" />
          <line x1="83" y1="41" x2="83" y2="55" stroke="#facc15" stroke-width="0.8" />
          <line x1="87" y1="41" x2="87" y2="55" stroke="#facc15" stroke-width="0.8" />
          <circle cx="79" cy="44" r="1.2" fill="#facc15" />
          <circle cx="83" cy="48" r="1.2" fill="#facc15" />
          <circle cx="87" cy="46" r="1.2" fill="#facc15" />
        </g>
      `;
    } else if (k === "crim") {
      defs = `
        <linearGradient id="${p}_detective" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#18181b" />
          <stop offset="100%" stop-color="#09090b" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#18181b" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#000000" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#18181b" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#000000" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 30 48 L 66 48 L 60 90 L 36 90 Z" fill="url(#${p}_detective)" stroke="#27272a" stroke-width="1" />
          <polygon points="34,48 40,62 30,56" fill="#27272a" />
          <polygon points="62,48 56,62 66,56" fill="#27272a" />
          <line x1="36" y1="68" x2="60" y2="68" stroke="#3f3f46" stroke-width="2.5" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 33 52 Q 23 64 25 74" stroke="#18181b" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="25" cy="75" r="4" fill="#09090b" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <ellipse cx="48" cy="22" rx="17" ry="5" fill="#18181b" stroke="#09090b" stroke-width="1" transform="rotate(-5 48 22)" />
        <path d="M 36 22 C 38 12 58 12 60 22 Z" fill="#18181b" />
        <rect x="40" y="20" width="16" height="2" fill="#fbbf24" />
      `;
      instrument = `
        <path d="M 61 52 Q 73 58 79 64" stroke="#18181b" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="80" cy="65" r="4" fill="#09090b" />
        <g class="academic-instrument relic-float-subtle">
          <circle cx="82" cy="40" r="8" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="1.8" />
          <line x1="77" y1="46" x2="73" y2="58" stroke="#78350f" stroke-width="3" stroke-linecap="round" />
          <circle cx="82" cy="40" r="3" fill="#ffffff" opacity="0.6" />
        </g>
      `;
    } else if (k === "law") {
      defs = `
        <linearGradient id="${p}_lawgown" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#09090b" />
          <stop offset="100%" stop-color="#18181b" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="#09090b" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#000000" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="#09090b" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#000000" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 31 48 C 24 68 24 100 28 118 C 38 120 58 120 68 118 C 72 100 72 68 65 48 Z" fill="url(#${p}_lawgown)" stroke="#27272a" stroke-width="1" />
          <rect x="44" y="48" width="3.5" height="14" fill="#ffffff" />
          <rect x="48.5" y="48" width="3.5" height="14" fill="#ffffff" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 33 52 Q 22 64 24 74" stroke="#09090b" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="24" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <path d="M 32 24 C 32 14 42 12 48 12 C 54 12 64 14 64 24 C 64 36 68 44 64 52 C 60 48 60 36 60 26 C 54 20 42 20 36 26 C 36 36 36 48 32 52 C 28 44 32 36 32 24 Z" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.8" />
      `;
      instrument = `
        <path d="M 63 52 Q 74 58 80 64" stroke="#09090b" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="81" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <line x1="80" y1="62" x2="82" y2="34" stroke="#78350f" stroke-width="2.5" stroke-linecap="round" />
          <rect x="74" y="32" width="16" height="8" rx="2" fill="#b45309" stroke="#78350f" stroke-width="1" />
          <circle cx="74" cy="36" r="2" fill="#facc15" />
          <circle cx="90" cy="36" r="2" fill="#facc15" />
        </g>
      `;
    } else if (k === "forensics") {
      defs = `
        <linearGradient id="${p}_tyvek" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#e0f2fe" />
          <stop offset="100%" stop-color="#bae6fd" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="url(#${p}_tyvek)" stroke="#0284c7" stroke-width="0.8" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#0284c7" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="url(#${p}_tyvek)" stroke="#0284c7" stroke-width="0.8" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#0284c7" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 32 46 L 64 46 L 60 88 L 36 88 Z" fill="url(#${p}_tyvek)" stroke="#0284c7" stroke-width="1" />
          <line x1="48" y1="46" x2="48" y2="88" stroke="#0369a1" stroke-width="1.5" />
          <rect x="38" y="54" width="6" height="6" fill="#0284c7" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 50 Q 24 64 26 74" stroke="#e0f2fe" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#a855f7" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="15" fill="#bae6fd" stroke="#0284c7" stroke-width="1" />
        <circle cx="48" cy="30" r="12" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <rect x="38" y="27" width="20" height="6" rx="2" fill="#a855f7" opacity="0.85" />
      `;
      instrument = `
        <path d="M 60 50 Q 72 58 78 64" stroke="#e0f2fe" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#a855f7" />
        <g class="academic-instrument relic-float-subtle">
          <rect x="76" y="38" width="10" height="22" rx="2" fill="#0f172a" stroke="#a855f7" stroke-width="1.2" />
          <circle cx="81" cy="36" r="3" fill="#c084fc" class="halo-pulse-harmonic" />
          <polygon points="81,36 96,24 96,48" fill="rgba(192,132,252,0.3)" />
        </g>
      `;
    } else if (k === "agri") {
      defs = `
        <linearGradient id="${p}_denim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1e3a8a" />
          <stop offset="100%" stop-color="#1e293b" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="36" rx="2" fill="url(#${p}_denim)" />
          <rect x="36" y="118" width="13" height="8" rx="2" fill="#78350f" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="36" rx="2" fill="url(#${p}_denim)" />
          <rect x="47" y="118" width="13" height="8" rx="2" fill="#78350f" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="#b91c1c" />
          <path d="M 37 54 L 59 54 L 58 86 L 38 86 Z" fill="url(#${p}_denim)" />
          <line x1="40" y1="48" x2="40" y2="54" stroke="#ca8a04" stroke-width="2" />
          <line x1="56" y1="48" x2="56" y2="54" stroke="#ca8a04" stroke-width="2" />
        </g>
        <g class="char-limb char-left-arm">
          <path d="M 34 52 Q 24 64 26 74" stroke="#b91c1c" stroke-width="7" stroke-linecap="round" fill="none" />
          <circle cx="26" cy="75" r="3.5" fill="#fed7aa" />
        </g>
      `;
      head = `
        <circle cx="48" cy="30" r="14" fill="#fed7aa" />
        <g class="char-eyes char-eyes-normal">
          <circle cx="43" cy="30" r="1.5" fill="#0f172a" />
          <circle cx="53" cy="30" r="1.5" fill="#0f172a" />
        </g>
        <ellipse cx="48" cy="22" rx="18" ry="6" fill="#fef08a" stroke="#ca8a04" stroke-width="1.2" />
        <path d="M 38 22 C 40 12 56 12 58 22 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="1.2" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#b91c1c" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <line x1="78" y1="64" x2="82" y2="44" stroke="#78350f" stroke-width="2.5" stroke-linecap="round" />
          <path d="M 82 44 C 84 32 74 30 72 32 C 70 34 80 38 82 44" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1" />
        </g>
      `;
    } else if (k === "kines") {
      defs = `
        <linearGradient id="${p}_track" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0284c7" />
          <stop offset="100%" stop-color="#0369a1" />
        </linearGradient>
      `;
      legs = `
        <g class="char-limb char-leg char-leg-left">
          <rect x="39" y="85" width="8" height="20" fill="#0f172a" />
          <rect x="40" y="105" width="6" height="14" fill="#0284c7" />
          <rect x="36" y="119" width="13" height="7" rx="2" fill="#38bdf8" />
        </g>
        <g class="char-limb char-leg char-leg-right">
          <rect x="49" y="85" width="8" height="20" fill="#0f172a" />
          <rect x="50" y="105" width="6" height="14" fill="#0284c7" />
          <rect x="47" y="119" width="13" height="7" rx="2" fill="#38bdf8" />
        </g>
      `;
      attire = `
        <g class="char-limb char-torso">
          <path d="M 33 48 L 63 48 L 59 86 L 37 86 Z" fill="url(#${p}_track)" stroke="#0369a1" stroke-width="1" />
          <polygon points="48,48 54,64 48,68 42,64" fill="#38bdf8" />
          <line x1="48" y1="48" x2="48" y2="86" stroke="#ffffff" stroke-width="1" />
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
        <path d="M 34 26 C 36 16 60 16 62 26 Z" fill="#1e293b" />
        <rect x="34" y="24" width="28" height="4" rx="1.5" fill="#38bdf8" />
      `;
      instrument = `
        <path d="M 60 52 Q 72 58 78 64" stroke="#0284c7" stroke-width="7" stroke-linecap="round" fill="none" />
        <circle cx="79" cy="65" r="4" fill="#fed7aa" />
        <g class="academic-instrument relic-float-subtle">
          <circle cx="82" cy="46" r="7" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5" />
          <rect x="80.5" y="37" width="3" height="3" fill="#cbd5e1" />
          <circle cx="82" cy="46" r="4.5" fill="#f8fafc" />
          <line x1="82" y1="46" x2="82" y2="43" stroke="#dc2626" stroke-width="1" />
          <line x1="82" y1="46" x2="85" y2="46" stroke="#0f172a" stroke-width="1" />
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
    return `<svg width="${width}" height="${height}" viewBox="0 0 96 130" style="overflow: visible !important;" class="character-humanoid-svg ${roleClass} boss-avatar boss-${cleanKey}"><defs>${layers.defs}</defs><g class="char-layer char-aura-layer">${layers.aura}</g><g class="char-layer char-mantle-layer">${layers.mantle}</g><g class="char-layer char-body-layer">${layers.body}</g><g class="char-layer char-head-layer">${layers.head}</g><g class="char-layer char-weapon-gear">${layers.gear}</g></svg>`.trim();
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
