class CharacterCompositor {
  static FALLBACK_MAJOR_GENDER = {
    cram: "MALE",
    crammer: "MALE",
    cs: "MALE",
    eng: "MALE",
    acct: "MALE",
    phys: "MALE",
    med: "FEMALE",
    civil: "MALE",
    arch: "MALE",
    phil: "MALE",
    crim: "MALE",
    kines: "MALE",
    chef: "MALE",
    archae: "MALE",
    finearts: "MALE",
    dent: "FEMALE",
    agri: "MALE",
    geo: "MALE",
    chem: "FEMALE",
    pharm: "FEMALE",
    astro: "FEMALE",
    neuro: "FEMALE",
    datasci: "MALE",
    materials: "MALE",
    biochem: "FEMALE",
    robotics: "SYNTHETIC",
    forensics: "FEMALE",
    genetics: "FEMALE",
    quant: "MALE",
    law: "FEMALE",
    cyber: "SYNTHETIC",
  };

  static FALLBACK_ENEMY_GENDER = {
    slacker_freshman: "MALE",
    phone_addict: "FEMALE",
    procrastinator: "MALE",
    pop_quiz: "SYNTHETIC",
    all_nighter: "MALE",
    late_submission: "SYNTHETIC",
    cram_session: "MALE",
    energy_drink: "SYNTHETIC",
    burnt_coffee: "SYNTHETIC",
    printer_jam: "SYNTHETIC",
    syllabi_overload: "SYNTHETIC",
    quiz_blitz: "SYNTHETIC",
    lab_spill: "SYNTHETIC",
    slacker_jock: "MALE",
    burnout_senior: "FEMALE",
    grade_deflator: "MALE",
    group_ghost: "MALE",
    pop_exam: "SYNTHETIC",
    unannounced_quiz: "SYNTHETIC",
    citation_flag: "SYNTHETIC",
    midterm_barrier: "SYNTHETIC",
    blue_book_panic: "SYNTHETIC",
    formula_fog: "SYNTHETIC",
    grading_curve: "SYNTHETIC",
    deans_list_enforcer: "SYNTHETIC",
    faculty_auditor: "MALE",
    curriculum_censor: "MALE",
    tenured_tyrant: "MALE",
    curve_breaker: "SYNTHETIC",
    plagiarism_warden: "SYNTHETIC",
    exam_lockdown: "SYNTHETIC",
    finals_tribunal: "SYNTHETIC",
    degree_gatekeeper: "SYNTHETIC",
    academic_provost: "MALE",
    accreditation_overseer: "SYNTHETIC",
    board_regent: "MALE",
    boss_pythagoras: "MALE",
    boss_euclid: "MALE",
    boss_archimedes: "MALE",
    boss_hypatia: "FEMALE",
    boss_newton: "MALE",
    boss_leibniz: "MALE",
    boss_euler: "MALE",
    boss_gauss: "MALE",
    boss_lovelace: "FEMALE",
    boss_babbage: "MALE",
    boss_boole: "MALE",
    boss_turing: "MALE",
    boss_noether: "FEMALE",
    boss_curie: "FEMALE",
    boss_einstein: "MALE",
    boss_feynman: "MALE",
    boss_ramanujan: "MALE",
    boss_nash: "MALE",
    boss_neumann: "MALE",
    boss_shannon: "MALE",
    boss_pascal: "MALE",
    boss_fermat: "MALE",
    boss_descartes: "MALE",
    boss_copernicus: "MALE",
    boss_galileo: "MALE",
    boss_kepler: "MALE",
    boss_tesla: "MALE",
    boss_maxwell: "MALE",
    boss_hilbert: "MALE",
    boss_hawking: "MALE",
  };

  static FALLBACK_ENEMY_COMBAT_CLASS = {
    slacker_freshman: "MELEE",
    phone_addict: "RANGED",
    procrastinator: "TANK",
    pop_quiz: "SPELLCASTER",
    all_nighter: "BERSERKER",
    late_submission: "DISRUPTOR",
    cram_session: "BERSERKER",
    energy_drink: "DISRUPTOR",
    burnt_coffee: "MELEE",
    printer_jam: "TANK",
    syllabi_overload: "SPELLCASTER",
    quiz_blitz: "SPELLCASTER",
    lab_spill: "DISRUPTOR",
    slacker_jock: "BERSERKER",
    burnout_senior: "TANK",
    grade_deflator: "SPELLCASTER",
    group_ghost: "DISRUPTOR",
    pop_exam: "RANGED",
    unannounced_quiz: "RANGED",
    citation_flag: "DISRUPTOR",
    midterm_barrier: "TANK",
    blue_book_panic: "DISRUPTOR",
    formula_fog: "SPELLCASTER",
    grading_curve: "DISRUPTOR",
    deans_list_enforcer: "TANK",
    faculty_auditor: "SPELLCASTER",
    curriculum_censor: "TANK",
    tenured_tyrant: "BERSERKER",
    curve_breaker: "DISRUPTOR",
    plagiarism_warden: "DISRUPTOR",
    exam_lockdown: "TANK",
    finals_tribunal: "SPELLCASTER",
    degree_gatekeeper: "TANK",
    academic_provost: "SPELLCASTER",
    accreditation_overseer: "TANK",
    board_regent: "DISRUPTOR",
    boss_pythagoras: "MELEE",
    boss_euclid: "TANK",
    boss_archimedes: "SPELLCASTER",
    boss_hypatia: "SPELLCASTER",
    boss_newton: "BERSERKER",
    boss_leibniz: "SPELLCASTER",
    boss_euler: "RANGED",
    boss_gauss: "SPELLCASTER",
    boss_lovelace: "RANGED",
    boss_babbage: "TANK",
    boss_boole: "SPELLCASTER",
    boss_turing: "DISRUPTOR",
    boss_noether: "SPELLCASTER",
    boss_curie: "DISRUPTOR",
    boss_einstein: "SPELLCASTER",
    boss_feynman: "BERSERKER",
    boss_ramanujan: "SPELLCASTER",
    boss_nash: "DISRUPTOR",
    boss_neumann: "TANK",
    boss_shannon: "RANGED",
    boss_pascal: "SPELLCASTER",
    boss_fermat: "DISRUPTOR",
    boss_descartes: "MELEE",
    boss_copernicus: "SPELLCASTER",
    boss_galileo: "RANGED",
    boss_kepler: "RANGED",
    boss_tesla: "DISRUPTOR",
    boss_maxwell: "SPELLCASTER",
    boss_hilbert: "TANK",
    boss_hawking: "SPELLCASTER",
  };

  static resolveGender(characterKey, role = "player", options = {}) {
    if (options.gender) return options.gender;
    const cleanKey = (characterKey || "").toLowerCase().trim();
    const upperKey = cleanKey.toUpperCase();
    const strippedKey = cleanKey.replace(/^student_/, "");

    if (role === "student" || role === "player") {
      if (typeof MAJORS_CATALOG !== "undefined") {
        const matched =
          MAJORS_CATALOG[upperKey] ||
          MAJORS_CATALOG[strippedKey.toUpperCase()] ||
          Object.values(MAJORS_CATALOG).find(
            (m) =>
              m.heroKey === cleanKey ||
              m.id?.toLowerCase() === strippedKey ||
              cleanKey === `student_${m.id?.toLowerCase()}`,
          );
        if (matched?.gender) return matched.gender;
      }
      return CharacterCompositor.FALLBACK_MAJOR_GENDER[strippedKey] || "MALE";
    }

    if (typeof ENEMIES_CATALOG !== "undefined") {
      const matched =
        ENEMIES_CATALOG[cleanKey] ||
        ENEMIES_CATALOG[`boss_${cleanKey}`] ||
        Object.values(ENEMIES_CATALOG).find(
          (e) =>
            e.id === cleanKey ||
            e.assetKey === cleanKey ||
            cleanKey.includes(e.id),
        );
      if (matched?.gender) return matched.gender;
    }
    return (
      CharacterCompositor.FALLBACK_ENEMY_GENDER[cleanKey] ||
      CharacterCompositor.FALLBACK_ENEMY_GENDER[`boss_${cleanKey}`] ||
      "MALE"
    );
  }

  static resolveCombatClass(characterKey, role = "player", options = {}) {
    if (options.combatClass) return options.combatClass;
    const cleanKey = (characterKey || "").toLowerCase().trim();
    const upperKey = cleanKey.toUpperCase();
    const strippedKey = cleanKey.replace(/^student_/, "");

    if (role === "student" || role === "player") {
      if (typeof MAJORS_CATALOG !== "undefined") {
        const matched =
          MAJORS_CATALOG[upperKey] ||
          MAJORS_CATALOG[strippedKey.toUpperCase()] ||
          Object.values(MAJORS_CATALOG).find(
            (m) =>
              m.heroKey === cleanKey ||
              m.id?.toLowerCase() === strippedKey ||
              cleanKey === `student_${m.id?.toLowerCase()}`,
          );
        if (matched?.combatType) return matched.combatType;
      }
      return "MELEE";
    }

    if (typeof ENEMIES_CATALOG !== "undefined") {
      const matched =
        ENEMIES_CATALOG[cleanKey] ||
        ENEMIES_CATALOG[`boss_${cleanKey}`] ||
        Object.values(ENEMIES_CATALOG).find(
          (e) =>
            e.id === cleanKey ||
            e.assetKey === cleanKey ||
            cleanKey.includes(e.id),
        );
      if (matched?.combatClass) return matched.combatClass;
    }
    return (
      CharacterCompositor.FALLBACK_ENEMY_COMBAT_CLASS[cleanKey] ||
      CharacterCompositor.FALLBACK_ENEMY_COMBAT_CLASS[`boss_${cleanKey}`] ||
      "MELEE"
    );
  }

  static isBoss(characterKey) {
    const vr =
      typeof VectorRegistry !== "undefined"
        ? VectorRegistry
        : typeof require !== "undefined"
          ? require("./vector_registry.js")
          : null;
    return vr && typeof vr.isBoss === "function"
      ? vr.isBoss(characterKey)
      : false;
  }

  static isMajor(characterKey) {
    const vr =
      typeof VectorRegistry !== "undefined"
        ? VectorRegistry
        : typeof require !== "undefined"
          ? require("./vector_registry.js")
          : null;
    return vr && typeof vr.isMajor === "function"
      ? vr.isMajor(characterKey)
      : false;
  }

  static renderMajor(
    characterKey,
    size = 110,
    role = "player",
    options = {},
  ) {
    const vr =
      typeof VectorRegistry !== "undefined"
        ? VectorRegistry
        : typeof require !== "undefined"
          ? require("./vector_registry.js")
          : null;
    if (vr && typeof vr.renderMajorSvg === "function") {
      return vr.renderMajorSvg(characterKey, size, role, options);
    }
    return CharacterCompositor.render(characterKey, size, role, options);
  }

  static renderBoss(
    characterKey,
    size = 110,
    role = "enemy",
    options = {},
  ) {
    const vr =
      typeof VectorRegistry !== "undefined"
        ? VectorRegistry
        : typeof require !== "undefined"
          ? require("./vector_registry.js")
          : null;
    if (vr && typeof vr.renderBossSvg === "function") {
      return vr.renderBossSvg(characterKey, size, role, options);
    }
    return CharacterCompositor.render(characterKey, size, role, options);
  }

  static render(
    characterKey = "student_crammer",
    size = 110,
    role = "player",
    options = {},
  ) {
    if (CharacterCompositor.isBoss(characterKey)) {
      return CharacterCompositor.renderBoss(characterKey, size, role, options);
    }
    if (CharacterCompositor.isMajor(characterKey)) {
      return CharacterCompositor.renderMajor(characterKey, size, role, options);
    }
    if (
      typeof GeometryFactory !== "undefined" &&
      GeometryFactory.renderHumanoidCharacter
    ) {
      return GeometryFactory.renderHumanoidCharacter(
        characterKey,
        size,
        role,
        options,
      );
    }
    const width = size;
    const height = Math.round(size * 1.36);
    const cleanKey = (characterKey || "").toLowerCase().trim();
    const gradId = `char_grad_${cleanKey}_${role}`;
    return `<svg width="${width}" height="${height}" viewBox="0 0 96 130" class="character-humanoid-svg character-${role}"><defs><linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0284c7"/></linearGradient></defs><g class="char-torso-root"><rect x="36" y="50" width="24" height="40" rx="6" fill="url(#${gradId})"/><circle cx="48" cy="30" r="14" fill="#fed7aa"/></g></svg>`;
  }
}

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.Render = window.Mathinik.Render || {};
  window.Mathinik.Render.CharacterCompositor = CharacterCompositor;
  window.CharacterCompositor = CharacterCompositor;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = CharacterCompositor;
}
