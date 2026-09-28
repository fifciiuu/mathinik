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
