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
        EASY: 25,
        MEDIUM: 32,
        HARD: 40,
        NIGHTMARE: 50,
      },
      NETHERCORE: {
        EASY: 35,
        MEDIUM: 50,
        HARD: 65,
        NIGHTMARE: 80,
      },
    };
  }

  randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  pickRandom(array) {
    return array[Math.floor(Math.random() * array.length)];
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
    const roll = Math.random();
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

  generateOverworld(tier, isSuperSpike) {
    const availableTopics = [];
    if (tier === this.TIERS.EASY) {
      availableTopics.push("ADD", "SUB", "MUL", "DIV");
    } else if (tier === this.TIERS.MEDIUM) {
      availableTopics.push("ADD", "SUB", "MUL", "DIV", "CHAIN");
    } else if (tier === this.TIERS.HARD) {
      availableTopics.push("ADD", "SUB", "MUL", "DIV", "CHAIN", "LINEAR");
    } else {
      availableTopics.push("MUL", "DIV", "CHAIN", "LINEAR");
      if (isSuperSpike) {
        availableTopics.push("SUPER_CHAIN");
      }
    }

    let attempts = 0;
    while (attempts < 15) {
      attempts += 1;
      const topic = this.pickRandom(availableTopics);
      const problem = this.buildOverworldProblem(tier, topic, isSuperSpike);
      if (!this.isRecent(problem.signature)) {
        this.pushHistory(problem.signature);
        return problem;
      }
    }

    const fallbackTopic = this.pickRandom(availableTopics);
    const fallbackProblem = this.buildOverworldProblem(
      tier,
      fallbackTopic,
      isSuperSpike,
    );
    this.pushHistory(fallbackProblem.signature);
    return fallbackProblem;
  }

  buildOverworldProblem(tier, topic, isSuperSpike) {
    if (topic === "ADD") {
      let a = 0;
      let b = 0;
      if (tier === this.TIERS.EASY) {
        a = this.randomInt(1, 20);
        b = this.randomInt(1, 20);
      } else if (tier === this.TIERS.MEDIUM) {
        a = this.randomInt(10, 45);
        b = this.randomInt(5, 35);
      } else {
        a = this.randomInt(50, 350);
        b = this.randomInt(50, 350);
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
        b = this.randomInt(1, 20);
        a = b + this.randomInt(1, 20);
      } else if (tier === this.TIERS.MEDIUM) {
        b = this.randomInt(5, 35);
        a = b + this.randomInt(5, 25);
      } else {
        b = this.randomInt(50, 300);
        a = b + this.randomInt(10, 250);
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
        a = this.randomInt(2, 9);
        b = this.randomInt(2, 9);
      } else if (tier === this.TIERS.MEDIUM) {
        if (Math.random() < 0.65) {
          a = this.randomInt(2, 10);
          b = this.randomInt(2, 9);
        } else {
          a = this.randomInt(11, 12);
          b = this.randomInt(2, 5);
        }
      } else if (tier === this.TIERS.HARD) {
        a = this.randomInt(12, 25);
        b = this.randomInt(4, 9);
      } else {
        a = this.randomInt(14, 35);
        b = this.randomInt(6, 15);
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
        divisor = this.randomInt(2, 8);
        quotient = this.randomInt(2, 8);
      } else if (tier === this.TIERS.MEDIUM) {
        divisor = this.randomInt(2, 9);
        quotient = this.randomInt(2, 9);
      } else if (tier === this.TIERS.HARD) {
        divisor = this.randomInt(4, 15);
        quotient = this.randomInt(6, 20);
      } else {
        divisor = this.randomInt(6, 24);
        quotient = this.randomInt(8, 25);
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

    if (topic === "CHAIN") {
      const a = this.randomInt(3, 9);
      const b = this.randomInt(2, 8);
      const c = this.randomInt(2, 10);
      const op = Math.random() > 0.5 ? "+" : "-";
      let ans = 0;
      let prompt = "";
      let displayHtml = "";
      if (op === "+") {
        ans = a * b + c;
        prompt = `${a} × ${b} + ${c}`;
        displayHtml = `<span class="math-term">${a}</span> <span class="math-op">×</span> <span class="math-term">${b}</span> <span class="math-op">+</span> <span class="math-term">${c}</span>`;
      } else {
        const prod = a * b;
        const safeC = Math.min(c, prod - 1);
        ans = prod - safeC;
        prompt = `${a} × ${b} - ${safeC}`;
        displayHtml = `<span class="math-term">${a}</span> <span class="math-op">×</span> <span class="math-term">${b}</span> <span class="math-op">-</span> <span class="math-term">${safeC}</span>`;
      }
      return {
        topic: "CHAIN",
        signature: `OVER:CHAIN:${prompt}`,
        prompt: prompt,
        displayHtml: displayHtml,
        correctAnswer: ans,
        acceptedAnswers: [String(ans)],
        inputType: "number",
        hint: "Multiplication before addition/subtraction",
      };
    }

    if (topic === "LINEAR") {
      const x = this.randomInt(2, 10);
      const a = this.randomInt(2, 8);
      const b = this.randomInt(1, 20);
      const c = a * x + b;
      return {
        topic: "LINEAR",
        signature: `OVER:LIN:${a}x+${b}=${c}`,
        prompt: `Solve for x: ${a}x + ${b} = ${c}`,
        displayHtml: `<span class="math-label">Solve for x:</span> <span class="math-term">${a}x</span> <span class="math-op">+</span> <span class="math-term">${b}</span> <span class="math-op">=</span> <span class="math-term">${c}</span>`,
        correctAnswer: x,
        acceptedAnswers: [String(x)],
        inputType: "number",
        hint: `Subtract ${b}, then divide by ${a}`,
      };
    }

    const a1 = this.randomInt(4, 10);
    const a2 = this.randomInt(3, 8);
    const a3 = this.randomInt(2, 6);
    const a4 = this.randomInt(1, 15);
    const ans = a1 * a2 + a3 * a4;
    const prompt = `(${a1} × ${a2}) + (${a3} × ${a4})`;
    return {
      topic: "SUPER_CHAIN",
      signature: `OVER:SUP:${prompt}`,
      prompt: prompt,
      displayHtml: `<span class="math-group">(</span><span class="math-term">${a1}</span> <span class="math-op">×</span> <span class="math-term">${a2}</span><span class="math-group">)</span> <span class="math-op">+</span> <span class="math-group">(</span><span class="math-term">${a3}</span> <span class="math-op">×</span> <span class="math-term">${a4}</span><span class="math-group">)</span>`,
      correctAnswer: ans,
      acceptedAnswers: [String(ans)],
      inputType: "number",
      hint: "Compute each parenthesized product first",
    };
  }

  generateNethercore(tier, isSuperSpike) {
    const availableTopics = [];
    if (tier === this.TIERS.EASY) {
      availableTopics.push("BIN2DEC_4", "DEC2BIN_4");
    } else if (tier === this.TIERS.MEDIUM) {
      availableTopics.push("BIN2DEC_5", "HEX2DEC_1", "BIT_AND_4", "BIT_OR_4");
    } else if (tier === this.TIERS.HARD) {
      availableTopics.push(
        "BIN2DEC_8",
        "DEC2BIN_8",
        "HEX2DEC_2",
        "BIT_XOR_4",
        "BIT_SHIFT",
      );
    } else {
      availableTopics.push(
        "BIT_XOR_8",
        "BIT_SHIFT",
        "HEX2DEC_2",
        "TWOS_COMP",
        "COMPOUND_LOGIC",
      );
      if (isSuperSpike) {
        availableTopics.push("SUPER_LOGIC");
      }
    }

    let attempts = 0;
    while (attempts < 15) {
      attempts += 1;
      const topic = this.pickRandom(availableTopics);
      const problem = this.buildNethercoreProblem(tier, topic, isSuperSpike);
      if (!this.isRecent(problem.signature)) {
        this.pushHistory(problem.signature);
        return problem;
      }
    }

    const fallbackTopic = this.pickRandom(availableTopics);
    const fallbackProblem = this.buildNethercoreProblem(
      tier,
      fallbackTopic,
      isSuperSpike,
    );
    this.pushHistory(fallbackProblem.signature);
    return fallbackProblem;
  }

  buildNethercoreProblem(tier, topic, isSuperSpike) {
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

    if (topic === "BIN2DEC_6") {
      const val = this.randomInt(16, 63);
      const binStr = this.padBinary(val, 6);
      const formatted = this.formatBinaryDisplay(binStr);
      return {
        topic: "BIN2DEC",
        signature: `NETH:B2D6:${binStr}`,
        prompt: `Convert BIN ${formatted} to DEC`,
        displayHtml: `<span class="code-label">BIN</span> <span class="code-term">${formatted}</span> <span class="code-op">→</span> <span class="code-label">DEC</span>`,
        correctAnswer: val,
        acceptedAnswers: [String(val)],
        inputType: "number",
        scratchpadHelper: {
          type: "NIBBLE_RULER",
          weights: [32, 16, 8, 4, 2, 1],
        },
        hint: "Weights: 32 16 8 4 2 1",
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
      const dir = Math.random() > 0.5 ? "<<" : ">>";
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
      problemData = this.generateNethercore(effectiveTier, isSuperSpike);
    } else {
      problemData = this.generateOverworld(effectiveTier, isSuperSpike);
    }

    const baseTimer = this.TIMERS[realm][effectiveTier] || 30;
    const timeLimit = Math.max(10, baseTimer + (options.timerOffset || 0));

    const damageMultiplier = isSuperSpike ? 2.0 : isSpike ? 1.5 : 1.0;
    const goldMultiplier = isSuperSpike ? 2.0 : isSpike ? 1.5 : 1.0;

    const problemId = `prob_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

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
    const isAccepted = problem.acceptedAnswers.some((ans) => {
      const cleanTarget = String(ans).trim().replace(/\s+/g, "");
      if (problem.inputType === "hex") {
        return cleanInput.toUpperCase() === cleanTarget.toUpperCase();
      }
      return cleanInput.toLowerCase() === cleanTarget.toLowerCase();
    });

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
    const baseFastThreshold = 0.81;
    const effectiveFastThreshold = Math.max(
      0.5,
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
        Math.min(1.0, (remainingRatio - 0.41) / 0.39),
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
