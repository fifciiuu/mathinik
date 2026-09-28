class CurriculumEngine {
  constructor(mathEngine = null) {
    if (mathEngine) {
      this.mathEngine = mathEngine;
    } else if (typeof MathEngine !== "undefined") {
      this.mathEngine = new MathEngine();
    } else if (typeof require !== "undefined") {
      try {
        const ME = require("../math_engine.js");
        this.mathEngine = new ME();
      } catch (e) {
        this.mathEngine = null;
      }
    } else {
      this.mathEngine = null;
    }
  }

  generateProblemDTO(tier = "EASY", realm = "OVERWORLD", options = {}) {
    let p = null;
    if (this.mathEngine) {
      p = this.mathEngine.generateProblem(tier, realm, options);
    } else {
      const a = Math.floor(Math.random() * 12) + 1;
      const b = Math.floor(Math.random() * 12) + 1;
      p = {
        id: `prob_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        realm: realm,
        tier: tier,
        effectiveTier: tier,
        isSpike: false,
        isSuperSpike: false,
        timeLimit: 15,
        prompt: `${a} + ${b}`,
        displayHtml: `<span class="equation">${a} + ${b}</span>`,
        correctAnswer: (a + b).toString(),
        acceptedAnswers: [(a + b).toString()],
        inputType: "NUMERIC",
        signature: `add_${a}_${b}`,
      };
    }

    return Object.freeze({
      id: p.id,
      realm: p.realm,
      tier: p.tier,
      prompt: p.prompt,
      displayHtml: p.displayHtml,
      expectedAnswer: p.correctAnswer,
      timeLimitSec: p.timeLimit,
      isSpike: Boolean(p.isSpike),
      signature: p.signature,
      isSuperSpike: Boolean(p.isSuperSpike),
      inputType: p.inputType || "NUMERIC",
      rawProblem: p,
    });
  }

  evaluate(problem, userAnswer, elapsedMs = 0) {
    const elapsedSec = elapsedMs / 1000;
    const timeLimit = problem.timeLimitSec || problem.timeLimit || 15;
    const isTimeout = elapsedSec > timeLimit;
    const cleanUser =
      userAnswer !== null && userAnswer !== undefined
        ? String(userAnswer).trim().toLowerCase()
        : "";
    const cleanExpected =
      problem.expectedAnswer !== null && problem.expectedAnswer !== undefined
        ? String(problem.expectedAnswer).trim().toLowerCase()
        : "";

    let isAccepted = false;
    if (!isTimeout) {
      if (problem.rawProblem && this.mathEngine) {
        const sub = this.mathEngine.evaluateSubmission({
          problem: problem.rawProblem,
          rawInput: userAnswer,
          elapsedSeconds: elapsedSec,
        });
        isAccepted = sub.isCorrect;
      } else {
        isAccepted = cleanUser === cleanExpected;
      }
    }

    const isFastSolve = isAccepted && elapsedSec <= timeLimit * 0.4;
    const score = isAccepted ? (isFastSolve ? 150 : 100) : 0;

    return {
      isAccepted,
      isTimeout,
      isFastSolve,
      score,
      elapsedMs,
      expectedAnswer: cleanExpected,
    };
  }
}

const defaultCurriculumEngine = new CurriculumEngine();

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.Engine = window.Mathinik.Engine || {};
  window.Mathinik.Engine.CurriculumEngine = defaultCurriculumEngine;
  window.CurriculumEngine = defaultCurriculumEngine;
  window.CurriculumEngineClass = CurriculumEngine;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    CurriculumEngine,
    defaultCurriculumEngine,
  };
}
