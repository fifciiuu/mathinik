class MathEngine {
  constructor(options = {}) {
    this.historyLimit = options.historyLimit || 40;
    this.historyBuffer = [];
    this.consecutiveSpikes = 0;
    this.spikeChance = 0.12;

    this.TIERS = {
      EASY: "EASY",
      MEDIUM: "MEDIUM",
      HARD: "HARD",
      NIGHTMARE: "NIGHTMARE",
    };

    this.REALMS = {
      OVERWORLD: "OVERWORLD",
      NETHERCORE: "NETHERCORE",
    };

    this.TIMERS = {
      OVERWORLD: {
        STANDARD: 15,
        SPIKE: 20,
      },
      NETHERCORE: {
        STANDARD: 25,
        SPIKE: 30,
      },
    };

    if (options.seed !== undefined && options.seed !== null) {
      this.setSeed(options.seed);
    } else {
      this.prng = null;
    }
  }

  setSeed(seed) {
    let s = 0;
    if (typeof seed === "number") {
      s = seed;
    } else if (typeof seed === "string") {
      for (let i = 0; i < seed.length; i++) {
        s = (Math.imul(31, s) + seed.charCodeAt(i)) | 0;
      }
    }
    this.seed = s;
    this.prng = function () {
      let t = (s += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  random() {
    return this.prng ? this.prng() : Math.random();
  }

  randomInt(min, max) {
    return Math.floor(this.random() * (max - min + 1)) + min;
  }

  pickRandom(array) {
    return array[Math.floor(this.random() * array.length)];
  }

  padBinary(value, length) {
    const raw = (value >>> 0).toString(2);
    if (raw.length >= length) {
      return raw.slice(-length);
    }
    return "0".repeat(length - raw.length) + raw;
  }

  formatBinaryDisplay(binStr) {
    const cleaned = binStr.replace(/\s+/g, "");
    if (cleaned.length <= 4) {
      return cleaned;
    }
    const chunks = [];
    for (let i = cleaned.length; i > 0; i -= 4) {
      const start = Math.max(0, i - 4);
      chunks.unshift(cleaned.substring(start, i));
    }
    return chunks.join(" ");
  }

  formatHexDisplay(value, length = 2) {
    const raw = (value >>> 0).toString(16).toUpperCase();
    if (raw.length >= length) {
      return raw;
    }
    return "0".repeat(length - raw.length) + raw;
  }

  resetHistory() {
    this.historyBuffer = [];
    this.consecutiveSpikes = 0;
  }

  pushHistory(signature) {
    if (!signature) {
      return;
    }
    this.historyBuffer.push(signature);
    if (this.historyBuffer.length > this.historyLimit) {
      this.historyBuffer.shift();
    }
  }

  isRecent(signature) {
    return this.historyBuffer.includes(signature);
  }

  rollSpike(requestedTier) {
    if (this.consecutiveSpikes > 0) {
      this.consecutiveSpikes = 0;
      return {
        isSpike: false,
        effectiveTier: requestedTier,
        isSuperSpike: false,
      };
    }

    const effectiveSpikeChance =
      requestedTier === this.TIERS.EASY ? 0.08 : this.spikeChance;
    const roll = this.random();
    if (roll > effectiveSpikeChance) {
      return {
        isSpike: false,
        effectiveTier: requestedTier,
        isSuperSpike: false,
      };
    }

    this.consecutiveSpikes = 1;
    if (requestedTier === this.TIERS.EASY) {
      return {
        isSpike: true,
        effectiveTier: this.TIERS.MEDIUM,
        isSuperSpike: false,
      };
    }
    if (requestedTier === this.TIERS.MEDIUM) {
      return {
        isSpike: true,
        effectiveTier: this.TIERS.HARD,
        isSuperSpike: false,
      };
    }
    if (requestedTier === this.TIERS.HARD) {
      return {
        isSpike: true,
        effectiveTier: this.TIERS.NIGHTMARE,
        isSuperSpike: false,
      };
    }
    return {
      isSpike: true,
      effectiveTier: this.TIERS.NIGHTMARE,
      isSuperSpike: true,
    };
  }

  isTrivialSpikeProblem(problem) {
    if (!problem || !problem.prompt) return false;
    const prompt = String(problem.prompt);
    if (/\b(\d)\1+\s*[÷/]\s*\1\b/.test(prompt)) {
      return true;
    }
    const isBinaryOrLogic =
      problem.inputType === "binary" ||
      (problem.topic &&
        [
          "BIN2DEC",
          "DEC2BIN",
          "HEX2DEC",
          "BIT_AND",
          "BIT_OR",
          "BIT_XOR",
          "BIT_SHIFT",
          "TWOS_COMP",
          "COMPOUND_LOGIC",
          "SUPER_LOGIC",
        ].includes(problem.topic)) ||
      /\b(BIN|HEX|0x|AND|OR|XOR|Two's)\b/i.test(prompt);

    if (isBinaryOrLogic) {
      if (
        problem.correctAnswer === 0 ||
        problem.correctAnswer === 1 ||
        problem.correctAnswer === "0" ||
        problem.correctAnswer === "1"
      ) {
        return true;
      }
      if (
        typeof problem.correctAnswer === "string" &&
        /^0+$/.test(problem.correctAnswer.replace(/\s+/g, ""))
      ) {
        return true;
      }
      return false;
    }

    const tokens = prompt.match(/\b\d+\b/g) || [];
    for (let i = 0; i < tokens.length; i++) {
      const num = parseInt(tokens[i], 10);
      if (num >= 10 && num % 10 === 0) {
        return true;
      }
      if (num === 0 || num === 1) {
        return true;
      }
      if (num >= 11 && /^(\d)\1+$/.test(tokens[i])) {
        return true;
      }
    }
    return false;
  }

  generateOverworld(tier, isSuperSpike, isSpike = false, options = {}) {
    const availableTopics = [];
    if (tier === this.TIERS.EASY) {
      availableTopics.push("ADD", "SUB", "MUL", "DIV");
    } else if (tier === this.TIERS.MEDIUM) {
      availableTopics.push("ADD", "SUB", "MUL", "DIV", "MOD", "FRAC");
    } else if (tier === this.TIERS.HARD) {
      availableTopics.push("HARD_CHAIN_MUL", "HARD_CHAIN_DIV", "HARD_CHAIN_ADD", "HARD_CHAIN_SUB");
    } else {
      if (isSuperSpike) {
        availableTopics.push("SUPER_CHAIN_5");
      } else {
        availableTopics.push("NIGHTMARE_CHAIN_4");
      }
    }

    let attempts = 0;
    while (attempts < 15) {
      attempts += 1;
      const topic = this.pickRandom(availableTopics);
      const problem = this.buildOverworldProblem(tier, topic, isSuperSpike, options);
      if (isSpike || isSuperSpike) {
        if (this.isTrivialSpikeProblem(problem)) {
          continue;
        }
      }
      if (!this.isRecent(problem.signature)) {
        this.pushHistory(problem.signature);
        return problem;
      }
    }

    if (isSpike || isSuperSpike) {
      const fallbackSpike = {
        topic: "MUL",
        signature: `OVER:SPIKE:17*4`,
        prompt: `17 × 4`,
        displayHtml: `<span class="math-term">17</span> <span class="math-op">×</span> <span class="math-term">4</span>`,
        correctAnswer: 68,
        acceptedAnswers: ["68"],
        inputType: "number",
        hint: "Multi-step integer multiplication",
      };
      this.pushHistory(fallbackSpike.signature);
      return fallbackSpike;
    }

    const fallbackTopic = this.pickRandom(availableTopics);
    const fallbackProblem = this.buildOverworldProblem(
      tier,
      fallbackTopic,
      isSuperSpike,
      options,
    );
    this.pushHistory(fallbackProblem.signature);
    return fallbackProblem;
  }

  buildOverworldProblem(tier, topic, isSuperSpike, options = {}) {
    const hasFloatingPoint = Boolean(
      options.hasFloatingPoint ||
      (options.mutators && options.mutators.includes("floating_point"))
    );

    if (hasFloatingPoint && this.random() < 0.6) {
      const fpMode = this.random() < 0.5 ? "DIV" : "ADD";
      if (fpMode === "DIV") {
        const den = this.pickRandom([2, 4, 5, 8]);
        const num = this.randomInt(3, 25);
        const ans = Number((num / den).toFixed(1));
        return {
          topic: "DIV",
          signature: `OVER:FP:DIV:${num}/${den}`,
          prompt: `${num} ÷ ${den}`,
          displayHtml: `<span class="math-term">${num}</span> <span class="math-op">÷</span> <span class="math-term">${den}</span>`,
          correctAnswer: ans,
          acceptedAnswers: [String(ans), ans.toFixed(1)],
          inputType: "decimal",
          hint: "Decimal answer rounded to tenths",
        };
      } else {
        const aInt = this.randomInt(1, 15);
        const aTenth = this.randomInt(1, 9);
        const bInt = this.randomInt(1, 15);
        const bTenth = this.randomInt(1, 9);
        const a = Number(`${aInt}.${aTenth}`);
        const b = Number(`${bInt}.${bTenth}`);
        const ans = Number((a + b).toFixed(1));
        return {
          topic: "ADD",
          signature: `OVER:FP:ADD:${a}+${b}`,
          prompt: `${a} + ${b}`,
          displayHtml: `<span class="math-term">${a}</span> <span class="math-op">+</span> <span class="math-term">${b}</span>`,
          correctAnswer: ans,
          acceptedAnswers: [String(ans), ans.toFixed(1)],
          inputType: "decimal",
          hint: "Decimal addition to tenths",
        };
      }
    }

    if (topic === "ADD") {
      let a = 0;
      let b = 0;
      if (tier === this.TIERS.EASY) {
        a = this.randomInt(1, 9);
        b = this.randomInt(1, 9);
      } else {
        a = this.randomInt(10, 49);
        b = this.randomInt(10, 49);
      }
      const sorted = [a, b].sort((x, y) => x - y);
      const ans = a + b;
      return {
        topic: "ADD",
        signature: `OVER:ADD:${sorted[0]}+${sorted[1]}`,
        prompt: `${a} + ${b}`,
        displayHtml: `<span class="math-term">${a}</span> <span class="math-op">+</span> <span class="math-term">${b}</span>`,
        correctAnswer: ans,
        acceptedAnswers: [String(ans)],
        inputType: "number",
        hint: "Standard addition",
      };
    }

    if (topic === "SUB") {
      let a = 0;
      let b = 0;
      if (tier === this.TIERS.EASY) {
        b = this.randomInt(1, 9);
        const diff = this.randomInt(0, 9);
        a = b + diff;
        if (a > 9) a = 9;
      } else {
        b = this.randomInt(10, 45);
        a = b + this.randomInt(5, 45);
      }
      const ans = a - b;
      return {
        topic: "SUB",
        signature: `OVER:SUB:${a}-${b}`,
        prompt: `${a} - ${b}`,
        displayHtml: `<span class="math-term">${a}</span> <span class="math-op">-</span> <span class="math-term">${b}</span>`,
        correctAnswer: ans,
        acceptedAnswers: [String(ans)],
        inputType: "number",
        hint: "Result is positive",
      };
    }

    if (topic === "MUL") {
      let a = 0;
      let b = 0;
      if (tier === this.TIERS.EASY) {
        a = this.randomInt(1, 9);
        b = this.randomInt(1, 9);
      } else {
        a = this.randomInt(3, 14);
        b = this.randomInt(3, 12);
      }
      const sorted = [a, b].sort((x, y) => x - y);
      const ans = a * b;
      return {
        topic: "MUL",
        signature: `OVER:MUL:${sorted[0]}*${sorted[1]}`,
        prompt: `${a} × ${b}`,
        displayHtml: `<span class="math-term">${a}</span> <span class="math-op">×</span> <span class="math-term">${b}</span>`,
        correctAnswer: ans,
        acceptedAnswers: [String(ans)],
        inputType: "number",
        hint: "Integer product",
      };
    }

    if (topic === "DIV") {
      let divisor = 0;
      let quotient = 0;
      if (tier === this.TIERS.EASY) {
        divisor = this.randomInt(1, 9);
        quotient = this.randomInt(1, 9);
      } else {
        divisor = this.randomInt(2, 12);
        quotient = this.randomInt(2, 14);
      }
      const dividend = divisor * quotient;
      return {
        topic: "DIV",
        signature: `OVER:DIV:${dividend}/${divisor}`,
        prompt: `${dividend} ÷ ${divisor}`,
        displayHtml: `<span class="math-term">${dividend}</span> <span class="math-op">÷</span> <span class="math-term">${divisor}</span>`,
        correctAnswer: quotient,
        acceptedAnswers: [String(quotient)],
        inputType: "number",
        hint: "Whole integer quotient",
      };
    }

    if (topic === "MOD") {
      const isComposite = Boolean(
        options &&
          (options.compositeModuli ||
            (options.mutators && options.mutators.includes("recursion_depth"))),
      );
      const b = isComposite
        ? this.pickRandom([12, 14, 15, 16, 18, 20])
        : this.randomInt(3, 9);
      const q = this.randomInt(2, 11);
      const r = this.randomInt(1, b - 1);
      const a = b * q + r;
      return {
        topic: "MOD",
        signature: `OVER:MOD:${a}%${b}`,
        prompt: `${a} % ${b}`,
        displayHtml: `<span class="math-term">${a}</span> <span class="math-op">%</span> <span class="math-term">${b}</span>`,
        correctAnswer: r,
        acceptedAnswers: [String(r)],
        inputType: "number",
        hint: "Remainder after integer division",
      };
    }

    if (topic === "FRAC") {
      const den = this.pickRandom([2, 3, 4, 5, 8]);
      const num = this.randomInt(1, den - 1);
      const q = this.randomInt(2, 10);
      const val = den * q;
      const ans = num * q;
      return {
        topic: "FRAC",
        signature: `OVER:FRAC:${num}/${den}*${val}`,
        prompt: `${num}/${den} × ${val}`,
        displayHtml: `<span class="math-term">${num}/${den}</span> <span class="math-op">×</span> <span class="math-term">${val}</span>`,
        correctAnswer: ans,
        acceptedAnswers: [String(ans)],
        inputType: "number",
        hint: "Clean integer fraction product",
      };
    }

    if (topic === "HARD_CHAIN_MUL") {
      const a = this.randomInt(4, 25);
      const b = this.randomInt(2, 8);
      const c = this.randomInt(2, 8);
      const isSub = this.random() < 0.5;
      const prod = b * c;
      let ans = 0;
      let prompt = "";
      let displayHtml = "";
      if (isSub) {
        const biggerA = Math.max(a, prod + this.randomInt(2, 10));
        ans = biggerA - prod;
        prompt = `${biggerA} - ${b} × ${c}`;
        displayHtml = `<span class="math-term">${biggerA}</span> <span class="math-op">-</span> <span class="math-term">${b}</span> <span class="math-op">×</span> <span class="math-term">${c}</span>`;
      } else {
        ans = a + prod;
        prompt = `${a} + ${b} × ${c}`;
        displayHtml = `<span class="math-term">${a}</span> <span class="math-op">+</span> <span class="math-term">${b}</span> <span class="math-op">×</span> <span class="math-term">${c}</span>`;
      }
      return {
        topic: "MUL",
        signature: `OVER:CHAIN3:${prompt}`,
        prompt: prompt,
        displayHtml: displayHtml,
        correctAnswer: ans,
        acceptedAnswers: [String(ans)],
        inputType: "number",
        hint: "Evaluate multiplication before addition or subtraction",
      };
    }

    if (topic === "HARD_CHAIN_DIV") {
      const c = this.randomInt(2, 7);
      const q = this.randomInt(2, 8);
      const b = c * q;
      const a = this.randomInt(3, 25);
      const isSub = this.random() < 0.5;
      let ans = 0;
      let prompt = "";
      let displayHtml = "";
      if (isSub) {
        const biggerA = a + q + 2;
        ans = biggerA - q;
        prompt = `${biggerA} - ${b} ÷ ${c}`;
        displayHtml = `<span class="math-term">${biggerA}</span> <span class="math-op">-</span> <span class="math-term">${b}</span> <span class="math-op">÷</span> <span class="math-term">${c}</span>`;
      } else {
        ans = a + q;
        prompt = `${a} + ${b} ÷ ${c}`;
        displayHtml = `<span class="math-term">${a}</span> <span class="math-op">+</span> <span class="math-term">${b}</span> <span class="math-op">÷</span> <span class="math-term">${c}</span>`;
      }
      return {
        topic: "DIV",
        signature: `OVER:CHAIN3:${prompt}`,
        prompt: prompt,
        displayHtml: displayHtml,
        correctAnswer: ans,
        acceptedAnswers: [String(ans)],
        inputType: "number",
        hint: "Evaluate division before addition or subtraction",
      };
    }

    if (topic === "HARD_CHAIN_ADD" || topic === "HARD_CHAIN_SUB") {
      const a = this.randomInt(10, 45);
      const b = this.randomInt(5, 30);
      const c = this.randomInt(3, 20);
      const ans = a + b - c;
      const prompt = `${a} + ${b} - ${c}`;
      return {
        topic: "ADD",
        signature: `OVER:CHAIN3:${prompt}`,
        prompt: prompt,
        displayHtml: `<span class="math-term">${a}</span> <span class="math-op">+</span> <span class="math-term">${b}</span> <span class="math-op">-</span> <span class="math-term">${c}</span>`,
        correctAnswer: ans,
        acceptedAnswers: [String(ans)],
        inputType: "number",
        hint: "Three-term linear chained arithmetic",
      };
    }

    if (topic === "SUPER_CHAIN_5") {
      const a = this.randomInt(2, 8);
      const b = this.randomInt(2, 7);
      const prod = a * b;
      const e = this.randomInt(2, 6);
      const q = this.randomInt(2, 7);
      const d = e * q;
      const c = this.randomInt(2, Math.min(15, prod));
      const f = this.randomInt(2, 15);
      const ans = prod - c + q + f;
      const prompt = `${a} × ${b} - ${c} + ${d} ÷ ${e} + ${f}`;
      return {
        topic: "MUL",
        signature: `OVER:CHAIN5:${prompt}`,
        prompt: prompt,
        displayHtml: `<span class="math-term">${a}</span> <span class="math-op">×</span> <span class="math-term">${b}</span> <span class="math-op">-</span> <span class="math-term">${c}</span> <span class="math-op">+</span> <span class="math-term">${d}</span> <span class="math-op">÷</span> <span class="math-term">${e}</span> <span class="math-op">+</span> <span class="math-term">${f}</span>`,
        correctAnswer: ans,
        acceptedAnswers: [String(ans)],
        inputType: "number",
        hint: "Five-term super spike with operator precedence",
      };
    }

    const a = this.randomInt(3, 8);
    const b = this.randomInt(2, 6);
    const prod = a * b;
    const e = this.randomInt(2, 6);
    const q = this.randomInt(2, 6);
    const d = e * q;
    const c = this.randomInt(2, Math.min(18, prod));
    const ans = prod - c + q;
    const prompt = `${a} × ${b} - ${c} + ${d} ÷ ${e}`;
    return {
      topic: "MUL",
      signature: `OVER:CHAIN4:${prompt}`,
      prompt: prompt,
      displayHtml: `<span class="math-term">${a}</span> <span class="math-op">×</span> <span class="math-term">${b}</span> <span class="math-op">-</span> <span class="math-term">${c}</span> <span class="math-op">+</span> <span class="math-term">${d}</span> <span class="math-op">÷</span> <span class="math-term">${e}</span>`,
      correctAnswer: ans,
      acceptedAnswers: [String(ans)],
      inputType: "number",
      hint: "Four-term chained arithmetic with clean precedence",
    };
  }

  generateNethercore(tier, isSuperSpike, isSpike = false, options = {}) {
    const availableTopics = [];
    if (tier === this.TIERS.EASY) {
      availableTopics.push("BIN2DEC_4", "DEC2BIN_4");
    } else if (tier === this.TIERS.MEDIUM) {
      availableTopics.push("BIN2DEC_5", "HEX2DEC_1", "BIT_AND_4", "BIT_OR_4", "MOD", "FRAC");
    } else if (tier === this.TIERS.HARD) {
      availableTopics.push(
        "BIN2DEC_8",
        "DEC2BIN_8",
        "HEX2DEC_2",
        "BIT_XOR_4",
        "BIT_SHIFT",
        "MOD",
        "FRAC"
      );
    } else {
      availableTopics.push(
        "BIT_XOR_8",
        "BIT_SHIFT",
        "HEX2DEC_2",
        "TWOS_COMP",
        "COMPOUND_LOGIC",
        "MOD",
        "FRAC"
      );
      if (isSuperSpike) {
        availableTopics.push("SUPER_LOGIC", "SUPER_CHAIN_5");
      }
    }

    let attempts = 0;
    while (attempts < 15) {
      attempts += 1;
      const topic = this.pickRandom(availableTopics);
      const problem = this.buildNethercoreProblem(tier, topic, isSuperSpike, options);
      if (isSpike || isSuperSpike) {
        if (this.isTrivialSpikeProblem(problem)) {
          continue;
        }
      }
      if (!this.isRecent(problem.signature)) {
        this.pushHistory(problem.signature);
        return problem;
      }
    }

    if (isSpike || isSuperSpike) {
      const fallbackSpike = {
        topic: "MOD",
        signature: `NETH:SPIKE:37%7`,
        prompt: `37 % 7`,
        displayHtml: `<span class="code-term">37</span> <span class="code-op">%</span> <span class="code-term">7</span>`,
        correctAnswer: 2,
        acceptedAnswers: ["2"],
        inputType: "number",
        hint: "Remainder after integer division",
      };
      this.pushHistory(fallbackSpike.signature);
      return fallbackSpike;
    }

    const fallbackTopic = this.pickRandom(availableTopics);
    const fallbackProblem = this.buildNethercoreProblem(
      tier,
      fallbackTopic,
      isSuperSpike,
      options,
    );
    this.pushHistory(fallbackProblem.signature);
    return fallbackProblem;
  }

  buildNethercoreProblem(tier, topic, isSuperSpike, options = {}) {
    if (topic === "MOD") {
      const isComposite = Boolean(
        options &&
          (options.compositeModuli ||
            (options.mutators && options.mutators.includes("recursion_depth"))),
      );
      const b = isComposite
        ? this.pickRandom([12, 14, 15, 16, 18, 20])
        : this.randomInt(3, 9);
      const q = this.randomInt(2, 11);
      const r = this.randomInt(1, b - 1);
      const a = b * q + r;
      return {
        topic: "MOD",
        signature: `NETH:MOD:${a}%${b}`,
        prompt: `${a} % ${b}`,
        displayHtml: `<span class="code-term">${a}</span> <span class="code-op">%</span> <span class="code-term">${b}</span>`,
        correctAnswer: r,
        acceptedAnswers: [String(r)],
        inputType: "number",
        hint: "Remainder after integer division",
      };
    }

    if (topic === "FRAC") {
      const den = this.pickRandom([2, 4, 8, 16]);
      const num = this.randomInt(1, den - 1);
      const q = this.randomInt(2, 8);
      const val = den * q;
      const ans = num * q;
      return {
        topic: "FRAC",
        signature: `NETH:FRAC:${num}/${den}*${val}`,
        prompt: `${num}/${den} × ${val}`,
        displayHtml: `<span class="code-term">${num}/${den}</span> <span class="code-op">×</span> <span class="code-term">${val}</span>`,
        correctAnswer: ans,
        acceptedAnswers: [String(ans)],
        inputType: "number",
        hint: "Fixed-point scale fraction",
      };
    }

    if (topic === "SUPER_CHAIN_5") {
      const a = this.randomInt(2, 8);
      const b = this.randomInt(2, 7);
      const prod = a * b;
      const e = this.randomInt(2, 6);
      const q = this.randomInt(2, 7);
      const d = e * q;
      const c = this.randomInt(2, Math.min(15, prod));
      const f = this.randomInt(2, 15);
      const ans = prod - c + q + f;
      const prompt = `${a} × ${b} - ${c} + ${d} ÷ ${e} + ${f}`;
      return {
        topic: "MUL",
        signature: `NETH:CHAIN5:${prompt}`,
        prompt: prompt,
        displayHtml: `<span class="code-term">${a}</span> <span class="code-op">×</span> <span class="code-term">${b}</span> <span class="code-op">-</span> <span class="code-term">${c}</span> <span class="code-op">+</span> <span class="code-term">${d}</span> <span class="code-op">÷</span> <span class="code-term">${e}</span> <span class="code-op">+</span> <span class="code-term">${f}</span>`,
        correctAnswer: ans,
        acceptedAnswers: [String(ans)],
        inputType: "number",
        hint: "Five-term super spike with operator precedence",
      };
    }

    if (topic === "BIN2DEC_4") {
      const val = this.randomInt(1, 15);
      const binStr = this.padBinary(val, 4);
      return {
        topic: "BIN2DEC",
        signature: `NETH:B2D:${binStr}`,
        prompt: `Convert BIN ${binStr} to DEC`,
        displayHtml: `<span class="code-label">BIN</span> <span class="code-term">${binStr}</span> <span class="code-op">→</span> <span class="code-label">DEC</span>`,
        correctAnswer: val,
        acceptedAnswers: [String(val)],
        inputType: "number",
        scratchpadHelper: { type: "NIBBLE_RULER", weights: [8, 4, 2, 1] },
        hint: "Use 8 4 2 1 weights",
      };
    }

    if (topic === "DEC2BIN_4") {
      const val = this.randomInt(1, 15);
      const binStr = this.padBinary(val, 4);
      return {
        topic: "DEC2BIN",
        signature: `NETH:D2B:${val}`,
        prompt: `Convert DEC ${val} to 4-bit BIN`,
        displayHtml: `<span class="code-label">DEC</span> <span class="code-term">${val}</span> <span class="code-op">→</span> <span class="code-label">4-bit BIN</span>`,
        correctAnswer: binStr,
        acceptedAnswers: [binStr, String(parseInt(binStr, 2).toString(2))],
        inputType: "binary",
        scratchpadHelper: { type: "NIBBLE_RULER", weights: [8, 4, 2, 1] },
        hint: "4-bit output (e.g. 1010)",
      };
    }

    if (topic === "BIN2DEC_5") {
      const val = this.randomInt(1, 31);
      const binStr = this.padBinary(val, 5);
      const formatted = this.formatBinaryDisplay(binStr);
      return {
        topic: "BIN2DEC",
        signature: `NETH:B2D5:${binStr}`,
        prompt: `Convert BIN ${formatted} to DEC`,
        displayHtml: `<span class="code-label">BIN</span> <span class="code-term">${formatted}</span> <span class="code-op">→</span> <span class="code-label">DEC</span>`,
        correctAnswer: val,
        acceptedAnswers: [String(val)],
        inputType: "number",
        scratchpadHelper: {
          type: "NIBBLE_RULER",
          weights: [16, 8, 4, 2, 1],
        },
        hint: "Weights: 16 8 4 2 1",
      };
    }

    if (topic === "HEX2DEC_1") {
      const val = this.randomInt(10, 15);
      const hexStr = this.formatHexDisplay(val, 1);
      return {
        topic: "HEX2DEC",
        signature: `NETH:H2D:${hexStr}`,
        prompt: `Convert 0x${hexStr} to DEC`,
        displayHtml: `<span class="code-label">0x</span><span class="code-term">${hexStr}</span> <span class="code-op">→</span> <span class="code-label">DEC</span>`,
        correctAnswer: val,
        acceptedAnswers: [String(val)],
        inputType: "number",
        hint: "A=10, B=11, C=12, D=13, E=14, F=15",
      };
    }

    if (topic === "HEX2DEC_2") {
      const highNibble = this.randomInt(1, 10);
      const lowNibble = this.randomInt(0, 15);
      const val = highNibble * 16 + lowNibble;
      const hexStr = this.formatHexDisplay(val, 2);
      return {
        topic: "HEX2DEC",
        signature: `NETH:H2D2:${hexStr}`,
        prompt: `Convert 0x${hexStr} to DEC`,
        displayHtml: `<span class="code-label">0x</span><span class="code-term">${hexStr}</span> <span class="code-op">→</span> <span class="code-label">DEC</span>`,
        correctAnswer: val,
        acceptedAnswers: [String(val)],
        inputType: "number",
        hint: "(High Digit × 16) + Low Digit",
      };
    }

    if (topic === "BIT_AND_4") {
      const a = this.randomInt(1, 15);
      const b = this.randomInt(1, 15);
      const ans = a & b;
      const aBin = this.padBinary(a, 4);
      const bBin = this.padBinary(b, 4);
      const ansBin = this.padBinary(ans, 4);
      return {
        topic: "BIT_AND",
        signature: `NETH:AND:${aBin}&${bBin}`,
        prompt: `${aBin} AND ${bBin}`,
        displayHtml: `<span class="code-term">${aBin}</span> <span class="code-op">AND</span> <span class="code-term">${bBin}</span>`,
        correctAnswer: ansBin,
        acceptedAnswers: [ansBin, String(ans)],
        inputType: "binary",
        hint: "Output 1 only where both bits are 1",
      };
    }

    if (topic === "BIT_OR_4") {
      const a = this.randomInt(1, 15);
      const b = this.randomInt(1, 15);
      const ans = a | b;
      const aBin = this.padBinary(a, 4);
      const bBin = this.padBinary(b, 4);
      const ansBin = this.padBinary(ans, 4);
      return {
        topic: "BIT_OR",
        signature: `NETH:OR:${aBin}|${bBin}`,
        prompt: `${aBin} OR ${bBin}`,
        displayHtml: `<span class="code-term">${aBin}</span> <span class="code-op">OR</span> <span class="code-term">${bBin}</span>`,
        correctAnswer: ansBin,
        acceptedAnswers: [ansBin, String(ans)],
        inputType: "binary",
        hint: "Output 1 if either bit is 1",
      };
    }

    if (topic === "BIT_XOR_4") {
      const a = this.randomInt(1, 15);
      const b = this.randomInt(1, 15);
      const ans = a ^ b;
      const aBin = this.padBinary(a, 4);
      const bBin = this.padBinary(b, 4);
      const ansBin = this.padBinary(ans, 4);
      return {
        topic: "BIT_XOR",
        signature: `NETH:XOR:${aBin}^${bBin}`,
        prompt: `${aBin} XOR ${bBin}`,
        displayHtml: `<span class="code-term">${aBin}</span> <span class="code-op">XOR</span> <span class="code-term">${bBin}</span>`,
        correctAnswer: ansBin,
        acceptedAnswers: [ansBin, String(ans)],
        inputType: "binary",
        hint: "Output 1 only where bits differ",
      };
    }

    if (topic === "BIT_SHIFT") {
      const val = this.randomInt(1, 7);
      const dir = this.random() > 0.5 ? "<<" : ">>";
      const shift = 1;
      let ans = 0;
      let inBin = "";
      let outBin = "";
      if (dir === "<<") {
        ans = (val << shift) & 15;
        inBin = this.padBinary(val, 4);
        outBin = this.padBinary(ans, 4);
      } else {
        const evenVal = val * 2;
        ans = evenVal >> shift;
        inBin = this.padBinary(evenVal, 4);
        outBin = this.padBinary(ans, 4);
      }
      return {
        topic: "BIT_SHIFT",
        signature: `NETH:SHIFT:${inBin}${dir}1`,
        prompt: `${inBin} ${dir} 1`,
        displayHtml: `<span class="code-term">${inBin}</span> <span class="code-op">${dir}</span> <span class="code-term">1</span>`,
        correctAnswer: outBin,
        acceptedAnswers: [outBin, String(ans)],
        inputType: "binary",
        hint: dir === "<<" ? "Shift bits left by 1" : "Shift bits right by 1",
      };
    }

    if (topic === "BIN2DEC_8") {
      const val = this.randomInt(64, 255);
      const binStr = this.padBinary(val, 8);
      const formatted = this.formatBinaryDisplay(binStr);
      return {
        topic: "BIN2DEC",
        signature: `NETH:B2D8:${binStr}`,
        prompt: `Convert BIN ${formatted} to DEC`,
        displayHtml: `<span class="code-label">BIN</span> <span class="code-term">${formatted}</span> <span class="code-op">→</span> <span class="code-label">DEC</span>`,
        correctAnswer: val,
        acceptedAnswers: [String(val)],
        inputType: "number",
        hint: "High nibble + Low nibble",
      };
    }

    if (topic === "DEC2BIN_8") {
      const val = this.randomInt(64, 255);
      const binStr = this.padBinary(val, 8);
      const formatted = this.formatBinaryDisplay(binStr);
      return {
        topic: "DEC2BIN",
        signature: `NETH:D2B8:${val}`,
        prompt: `Convert DEC ${val} to 8-bit BIN`,
        displayHtml: `<span class="code-label">DEC</span> <span class="code-term">${val}</span> <span class="code-op">→</span> <span class="code-label">8-bit BIN</span>`,
        correctAnswer: binStr,
        acceptedAnswers: [binStr, binStr.replace(/\s+/g, "")],
        inputType: "binary",
        hint: "8 bits (e.g. 10100101)",
      };
    }

    if (topic === "BIT_XOR_8") {
      const a = this.randomInt(16, 255);
      const b = this.randomInt(16, 255);
      const ans = a ^ b;
      const aBin = this.padBinary(a, 8);
      const bBin = this.padBinary(b, 8);
      const ansBin = this.padBinary(ans, 8);
      const aFmt = this.formatBinaryDisplay(aBin);
      const bFmt = this.formatBinaryDisplay(bBin);
      return {
        topic: "BIT_XOR",
        signature: `NETH:XOR8:${aBin}^${bBin}`,
        prompt: `${aFmt} XOR ${bFmt}`,
        displayHtml: `<span class="code-term">${aFmt}</span> <span class="code-op">XOR</span> <span class="code-term">${bFmt}</span>`,
        correctAnswer: ansBin,
        acceptedAnswers: [ansBin, ansBin.replace(/\s+/g, "")],
        inputType: "binary",
        hint: "Compare each bit position",
      };
    }

    if (topic === "TWOS_COMP") {
      const mag = this.randomInt(1, 127);
      const negativeVal = -mag;
      const byteVal = (256 - mag) & 255;
      const binStr = this.padBinary(byteVal, 8);
      const formatted = this.formatBinaryDisplay(binStr);
      return {
        topic: "TWOS_COMP",
        signature: `NETH:2COMP:${negativeVal}`,
        prompt: `8-bit Two's Complement for ${negativeVal}`,
        displayHtml: `<span class="code-label">Signed 8-bit for</span> <span class="code-term">${negativeVal}</span>`,
        correctAnswer: binStr,
        acceptedAnswers: [binStr, binStr.replace(/\s+/g, "")],
        inputType: "binary",
        hint: "Invert bits of positive value and add 1",
      };
    }

    if (topic === "COMPOUND_LOGIC") {
      const a = this.randomInt(1, 15);
      const b = this.randomInt(1, 15);
      const c = this.randomInt(1, 15);
      const inner = a | b;
      const ans = inner ^ c;
      const aBin = this.padBinary(a, 4);
      const bBin = this.padBinary(b, 4);
      const cBin = this.padBinary(c, 4);
      const ansBin = this.padBinary(ans, 4);
      return {
        topic: "COMPOUND_LOGIC",
        signature: `NETH:COMP:(${aBin}|${bBin})^${cBin}`,
        prompt: `(${aBin} OR ${bBin}) XOR ${cBin}`,
        displayHtml: `<span class="code-group">(</span><span class="code-term">${aBin}</span> <span class="code-op">OR</span> <span class="code-term">${bBin}</span><span class="code-group">)</span> <span class="code-op">XOR</span> <span class="code-term">${cBin}</span>`,
        correctAnswer: ansBin,
        acceptedAnswers: [ansBin, String(ans)],
        inputType: "binary",
        hint: "Evaluate parentheses first",
      };
    }

    const a = this.randomInt(1, 15);
    const b = this.randomInt(1, 15);
    const ans = ((a & b) << 1) & 15;
    const aBin = this.padBinary(a, 4);
    const bBin = this.padBinary(b, 4);
    const ansBin = this.padBinary(ans, 4);
    return {
      topic: "SUPER_LOGIC",
      signature: `NETH:SLOGIC:(${aBin}&${bBin})<<1`,
      prompt: `(${aBin} AND ${bBin}) << 1`,
      displayHtml: `<span class="code-group">(</span><span class="code-term">${aBin}</span> <span class="code-op">AND</span> <span class="code-term">${bBin}</span><span class="code-group">)</span> <span class="code-op">&lt;&lt;</span> <span class="code-term">1</span>`,
      correctAnswer: ansBin,
      acceptedAnswers: [ansBin, String(ans)],
      inputType: "binary",
      hint: "AND the nibbles, then shift left by 1",
    };
  }

  generateProblem(
    requestedTier = "EASY",
    requestedRealm = "OVERWORLD",
    options = {},
  ) {
    const tier = (requestedTier || this.TIERS.EASY).toUpperCase();
    const realm = (requestedRealm || this.REALMS.OVERWORLD).toUpperCase();

    const spikeRoll = this.rollSpike(tier);
    const effectiveTier = spikeRoll.effectiveTier;
    const isSpike = spikeRoll.isSpike;
    const isSuperSpike = spikeRoll.isSuperSpike;

    let problemData = null;
    if (realm === this.REALMS.NETHERCORE) {
      problemData = this.generateNethercore(effectiveTier, isSuperSpike, isSpike, options);
    } else {
      problemData = this.generateOverworld(effectiveTier, isSuperSpike, isSpike, options);
    }

    const isBufferTime = isSpike || isSuperSpike;
    let baseTimer = 15;
    if (realm === this.REALMS.NETHERCORE) {
      baseTimer = isBufferTime ? 30 : 25;
    } else {
      baseTimer = isBufferTime ? 20 : 15;
    }

    const hasFloatingPoint = Boolean(
      options.hasFloatingPoint ||
      (options.mutators && options.mutators.includes("floating_point"))
    );
    const mutatorOffset = hasFloatingPoint ? 10 : 0;
    const totalOffset = (options.timerOffset || 0) + mutatorOffset;
    const timeLimit = Math.max(10, baseTimer + totalOffset);

    const damageMultiplier = isSuperSpike ? 2.0 : isSpike ? 1.5 : 1.0;
    const goldMultiplier = isSuperSpike ? 2.0 : isSpike ? 1.5 : 1.0;

    const problemId = `prob_${Date.now()}_${this.random().toString(36).substring(2, 7)}`;

    return {
      id: problemId,
      realm: realm,
      tier: tier,
      effectiveTier: effectiveTier,
      isSpike: isSpike,
      isSuperSpike: isSuperSpike,
      damageMultiplier: damageMultiplier,
      goldMultiplier: goldMultiplier,
      timeLimit: timeLimit,
      topic: problemData.topic,
      signature: problemData.signature,
      prompt: problemData.prompt,
      displayHtml: problemData.displayHtml,
      correctAnswer: problemData.correctAnswer,
      acceptedAnswers: problemData.acceptedAnswers,
      inputType: problemData.inputType,
      scratchpadHelper: problemData.scratchpadHelper || null,
      hint: problemData.hint || "",
    };
  }

  evaluateSubmission(submission = {}) {
    const {
      problem,
      rawInput,
      elapsedSeconds = 0,
      fastSolveWindowModifier = 0,
    } = submission;

    if (!problem) {
      return {
        correct: false,
        isFastSolve: false,
        timeRatio: 1.0,
        elapsedSeconds: elapsedSeconds,
        scoreMultiplier: 0,
        actionAdvancePercent: 0,
        reason: "NO_PROBLEM",
      };
    }

    const cleanInput = String(
      rawInput !== undefined && rawInput !== null ? rawInput : "",
    )
      .trim()
      .replace(/\s+/g, "");
    let isAccepted = problem.acceptedAnswers.some((ans) => {
      const cleanTarget = String(ans).trim().replace(/\s+/g, "");
      if (problem.inputType === "hex") {
        return cleanInput.toUpperCase() === cleanTarget.toUpperCase();
      }
      return cleanInput.toLowerCase() === cleanTarget.toLowerCase();
    });

    if (!isAccepted && (problem.inputType === "decimal" || !Number.isInteger(Number(problem.correctAnswer)))) {
      const inputNum = parseFloat(cleanInput);
      const targetNum = parseFloat(problem.correctAnswer);
      if (!isNaN(inputNum) && !isNaN(targetNum)) {
        if (Math.abs(inputNum - targetNum) < 0.05 || inputNum.toFixed(1) === targetNum.toFixed(1)) {
          isAccepted = true;
        }
      }
    }

    const timeLimit = problem.timeLimit || 30;
    const boundedElapsed = Math.max(0, elapsedSeconds);
    const timeRatio = Math.min(1.0, boundedElapsed / timeLimit);
    const isTimeout = boundedElapsed > timeLimit;

    if (!isAccepted || isTimeout) {
      return {
        correct: false,
        isFastSolve: false,
        timeRatio: timeRatio,
        elapsedSeconds: boundedElapsed,
        scoreMultiplier: 0,
        actionAdvancePercent: 0,
        reason: isTimeout ? "TIMEOUT" : "WRONG_ANSWER",
      };
    }

    const remainingRatio = Math.max(0, 1.0 - timeRatio);
    const baseFastThreshold = 0.70;
    const effectiveFastThreshold = Math.max(
      0.45,
      Math.min(0.95, baseFastThreshold - fastSolveWindowModifier),
    );
    const isFastSolve = remainingRatio >= effectiveFastThreshold;
    const isDudSolve = !isFastSolve && remainingRatio <= 0.4;

    let scoreMultiplier = 1.0;
    if (isFastSolve) {
      scoreMultiplier = 1.5;
    } else if (isDudSolve) {
      const dudProgress = Math.max(0, Math.min(1.0, remainingRatio / 0.4));
      scoreMultiplier = Number((0.1 + 0.7 * dudProgress).toFixed(3));
    } else {
      const normalProgress = Math.max(
        0,
        Math.min(1.0, (remainingRatio - 0.4) / 0.3),
      );
      scoreMultiplier = Number((1.0 + 0.25 * normalProgress).toFixed(3));
    }

    scoreMultiplier *= problem.damageMultiplier || 1.0;

    const actionAdvancePercent = isFastSolve ? 20 : 0;
    const fastSolveCutoff = timeLimit * (1.0 - effectiveFastThreshold);

    return {
      correct: true,
      isFastSolve: isFastSolve,
      isDud: isDudSolve,
      timeRatio: Number(timeRatio.toFixed(3)),
      remainingRatio: Number(remainingRatio.toFixed(3)),
      elapsedSeconds: Number(boundedElapsed.toFixed(2)),
      scoreMultiplier: Number(scoreMultiplier.toFixed(3)),
      actionAdvancePercent: actionAdvancePercent,
      fastSolveCutoff: Number(fastSolveCutoff.toFixed(2)),
      reason: "CORRECT",
    };
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = MathEngine;
} else if (typeof window !== "undefined") {
  window.MathEngine = MathEngine;
}
