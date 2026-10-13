class EquationGenerator {
  static generateProceduralEnemyEquation(tier, isBlunder, realm) {
    let spellText = "";
    if (realm === "NETHERCORE") {
      if (tier === "NIGHTMARE") {
        const roll = Math.floor(Math.random() * 4);
        if (roll === 0) {
          const a = Math.floor(Math.random() * 128) + 16;
          const b = Math.floor(Math.random() * 15) + 1;
          const res = ((a << 2) ^ b) & 0xffff;
          const hexA = a.toString(16).toUpperCase();
          const hexB = b.toString(16).toUpperCase();
          const hexRes = res.toString(16).toUpperCase();
          if (isBlunder) {
            spellText = `MOV EAX, 0x${hexA}; SHL EAX, 2; XOR EAX, 0x${hexB} ⇒ GPF?! 0xDEADBEEF!`;
          } else {
            spellText = `MOV EAX, 0x${hexA}; SHL EAX, 2; XOR EAX, 0x${hexB} ⇒ EAX = 0x${hexRes}!`;
          }
        } else if (roll === 1) {
          const state = Math.random() < 0.5 ? "|0⟩" : "|1⟩";
          if (isBlunder) {
            spellText = `H${state} ⊗ Pauli_X ⇒ Decoherence?! State = null!`;
          } else {
            spellText = `H${state} ⊗ Pauli_X ⇒ (|01⟩ + |11⟩)/√2 (State Coherent)!`;
          }
        } else if (roll === 2) {
          const c1 = Math.floor(Math.random() * 4) + 2;
          const c2 = Math.floor(Math.random() * 4) + 2;
          const res = c1 + c2;
          if (isBlunder) {
            spellText = `(λm.λn.λf.λx.m f (n f x)) c${c1} c${c2} ⇒ Stack Overflow?!`;
          } else {
            spellText = `(λm.λn.λf.λx.m f (n f x)) c${c1} c${c2} ⇒ c${res} (Church Numerals)!`;
          }
        } else {
          const nList = [256, 512, 1024, 2048];
          const n = nList[Math.floor(Math.random() * nList.length)];
          const bits = Math.round(Math.log2(n));
          if (isBlunder) {
            spellText = `H(X) = log₂(N)[N=${n}] ⇒ Entropy < 0?! Second Law violation!`;
          } else {
            spellText = `H(X) = log₂(N)[N=${n}] = ${bits}.00 bits/symbol!`;
          }
        }
      } else if (tier === "HARD") {
        const roll = Math.floor(Math.random() * 4);
        if (roll === 0) {
          const bases = [3, 5, 7];
          const exps = [3, 4];
          const mods = [11, 13, 17, 19];
          const base = bases[Math.floor(Math.random() * bases.length)];
          const exp = exps[Math.floor(Math.random() * exps.length)];
          const mod = mods[Math.floor(Math.random() * mods.length)];
          const res = Math.pow(base, exp) % mod;
          if (isBlunder) {
            spellText = `(${base}^${exp}) mod ${mod} = 0?! Coprime factor collapse!`;
          } else {
            spellText = `(${base}^${exp}) mod ${mod} = ${res}! Key authenticated!`;
          }
        } else if (roll === 1) {
          const a = Math.floor(Math.random() * 240) + 10;
          const b = Math.floor(Math.random() * 240) + 10;
          const res = (~a | ~b) & 0xff;
          const hexA = a.toString(16).toUpperCase().padStart(2, "0");
          const hexB = b.toString(16).toUpperCase().padStart(2, "0");
          const hexRes = res.toString(16).toUpperCase().padStart(2, "0");
          if (isBlunder) {
            spellText = `¬(0x${hexA} ∧ 0x${hexB}) = 0x00?! Logic gate array fried!`;
          } else {
            spellText = `¬(0x${hexA} ∧ 0x${hexB}) ≡ 0x${hexRes} (De Morgan verified)!`;
          }
        } else if (roll === 2) {
          const d = Math.floor(Math.random() * 250) + 5;
          const crc = ((d << 8) ^ 0x1021) & 0xffff;
          const hexD = d.toString(16).toUpperCase().padStart(2, "0");
          const hexCrc = crc.toString(16).toUpperCase().padStart(4, "0");
          if (isBlunder) {
            spellText = `CRC16(0x${hexD}, 0x1021) mismatch?! Frame corrupted at 0x${hexD}!`;
          } else {
            spellText = `CRC16(0x${hexD}, 0x1021) = 0x${hexCrc} [Frame Valid]!`;
          }
        } else {
          const val = Math.floor(Math.random() * 60000) + 1000;
          const res = (val & 0x0f00) >> 8;
          const hexVal = val.toString(16).toUpperCase().padStart(4, "0");
          const hexRes = res.toString(16).toUpperCase().padStart(2, "0");
          if (isBlunder) {
            spellText = `(0x${hexVal} & 0x0F00) >> 8 = 0xFF?! Bus alignment fault!`;
          } else {
            spellText = `(0x${hexVal} & 0x0F00) >> 8 = 0x${hexRes} (${res})!`;
          }
        }
      } else if (tier === "MEDIUM") {
        const roll = Math.floor(Math.random() * 4);
        if (roll === 0) {
          const val = Math.floor(Math.random() * 240) + 10;
          const res = ~val & 0xff;
          const hexVal = val.toString(16).toUpperCase().padStart(2, "0");
          const hexRes = res.toString(16).toUpperCase().padStart(2, "0");
          if (isBlunder) {
            spellText = `~0x${hexVal} & 0xFF = -0?! Sign bit inverted!`;
          } else {
            spellText = `~0x${hexVal} & 0xFF = 0x${hexRes} (${res})!`;
          }
        } else if (roll === 1) {
          const val = Math.floor(Math.random() * 255) + 1;
          const count = val.toString(2).split("1").length - 1;
          const hexVal = val.toString(16).toUpperCase().padStart(2, "0");
          if (isBlunder) {
            spellText = `popcount(0x${hexVal}) = NaN?! Bit cascade failure!`;
          } else {
            spellText = `popcount(0x${hexVal}) = ${count} bits active!`;
          }
        } else if (roll === 2) {
          const hi = Math.floor(Math.random() * 14) + 1;
          const lo = Math.floor(Math.random() * 14) + 1;
          const packed = (hi << 4) | lo;
          const hexHi = hi.toString(16).toUpperCase();
          const hexLo = lo.toString(16).toUpperCase();
          const hexPacked = packed.toString(16).toUpperCase().padStart(2, "0");
          if (isBlunder) {
            spellText = `(0x${hexHi} << 4) | 0x${hexLo} = 0x00?! Nibble pack collision!`;
          } else {
            spellText = `(0x${hexHi} << 4) | 0x${hexLo} = 0x${hexPacked} (${packed})!`;
          }
        } else {
          const a = Math.floor(Math.random() * 14) + 1;
          const b = Math.floor(Math.random() * 14) + 1;
          const res = ~(a & b) & 0x0f;
          const binA = a.toString(2).padStart(4, "0");
          const binB = b.toString(2).padStart(4, "0");
          const binRes = res.toString(2).padStart(4, "0");
          if (isBlunder) {
            spellText = `0b${binA} NAND 0b${binB} = 0b1111?! Voltage sag!`;
          } else {
            spellText = `0b${binA} NAND 0b${binB} = 0b${binRes}!`;
          }
        }
      } else {
        const roll = Math.floor(Math.random() * 4);
        if (roll === 0) {
          const a = Math.floor(Math.random() * 12) + 4;
          const b = Math.floor(Math.random() * 12) + 4;
          const op = Math.random() < 0.5 ? "&" : "|";
          const res = op === "&" ? a & b : a | b;
          const binA = a.toString(2).padStart(4, "0");
          const binB = b.toString(2).padStart(4, "0");
          const binRes = res.toString(2).padStart(4, "0");
          if (isBlunder) {
            spellText = `0b${binA} ${op} 0b${binB} = 0b1111?! Parity bit corrupted!`;
          } else {
            spellText = `0b${binA} ${op} 0b${binB} = 0b${binRes} (${res})!`;
          }
        } else if (roll === 1) {
          const a = Math.floor(Math.random() * 180) + 20;
          const b = Math.floor(Math.random() * 80) + 10;
          const res = a + b;
          const hexA = a.toString(16).toUpperCase().padStart(2, "0");
          const hexB = b.toString(16).toUpperCase().padStart(2, "0");
          const hexRes = res.toString(16).toUpperCase();
          if (isBlunder) {
            spellText = `0x${hexA} + 0x${hexB} = 0xZZ?! Hex overflow!`;
          } else {
            spellText = `0x${hexA} + 0x${hexB} = 0x${hexRes} (${res})!`;
          }
        } else if (roll === 2) {
          const a = Math.floor(Math.random() * 7) + 1;
          const shift = Math.floor(Math.random() * 3) + 1;
          const c = Math.floor(Math.random() * 8) + 1;
          const res = (a << shift) + c;
          const binA = a.toString(2).padStart(4, "0");
          if (isBlunder) {
            spellText = `(0b${binA} << ${shift + 8}) = -1?! Register underflow!`;
          } else {
            spellText = `(0b${binA} << ${shift}) + ${c} = ${res} (0x${res.toString(16).toUpperCase()})!`;
          }
        } else {
          const a = Math.floor(Math.random() * 14) + 1;
          const b = Math.floor(Math.random() * 14) + 1;
          const res = a ^ b;
          const binA = a.toString(2).padStart(4, "0");
          const binB = b.toString(2).padStart(4, "0");
          const binRes = res.toString(2).padStart(4, "0");
          if (isBlunder) {
            spellText = `0b${binA} ^ 0b${binB} = 0b0000?! Inverter fuse blown!`;
          } else {
            spellText = `0b${binA} ^ 0b${binB} = 0b${binRes} (${res})!`;
          }
        }
      }
      return spellText;
    }

    if (tier === "NIGHTMARE") {
      const roll = Math.floor(Math.random() * 4);
      if (roll === 0) {
        const u = Math.floor(Math.random() * 3) + 2;
        const k = Math.floor(Math.random() * 3) + 1;
        const a = 2 * k;
        const b = Math.floor(Math.random() * 3) + 1;
        const correctVal = k * u * u - b * u;
        if (isBlunder) {
          spellText = `∫₀^${u} (${a}x - ${b})dx = -${Math.abs(correctVal) + 23}?! Diverges!`;
        } else {
          spellText = `∫₀^${u} (${a}x - ${b})dx = ${correctVal}!`;
        }
      } else if (roll === 1) {
        const a = Math.floor(Math.random() * 4) + 2;
        const b = Math.floor(Math.random() * 4) + 2;
        const c = Math.floor(Math.random() * 4) + 2;
        const correctVal = 2 * a + 2 * b + 2 * c;
        if (isBlunder) {
          spellText = `∇ · (${a}x²î + ${b}y²ĵ + ${c}z²k̂) = ∞?! Divergence!`;
        } else {
          spellText = `∇ · (${a}x²î + ${b}y²ĵ + ${c}z²k̂)|_{(1,1,1)} = ${correctVal}!`;
        }
      } else if (roll === 2) {
        const a = Math.floor(Math.random() * 4) + 2;
        const b = Math.floor(Math.random() * 4) + 2;
        if (isBlunder) {
          spellText = `∮_C (${a}y dx - ${b}x dy) = 0/0?! Singular vortex!`;
        } else {
          spellText = `∮_C (${a}y dx - ${b}x dy) = -${a + b}π!`;
        }
      } else {
        const a = Math.floor(Math.random() * 5) + 3;
        const b = Math.floor(Math.random() * 3) + 2;
        const val = -1 + a * a * b;
        if (isBlunder) {
          spellText = `e^{iπ} + ${a}² × ${b} = +1?! Euler sign rupture!`;
        } else {
          spellText = `e^{iπ} + ${a}² × ${b} = ${val}!`;
        }
      }
    } else if (tier === "HARD") {
      const roll = Math.floor(Math.random() * 4);
      if (roll === 0) {
        const a = Math.floor(Math.random() * 3) + 2;
        const b = Math.floor(Math.random() * 3) + 2;
        const c = Math.floor(Math.random() * 5) + 3;
        const x = 2;
        const correctVal = 3 * a * x * x - 2 * b * x + c;
        if (isBlunder) {
          spellText = `d/dx(${a}x³ - ${b}x² + ${c}x)|_{x=2} = 0?! Cuspidal!`;
        } else {
          spellText = `d/dx(${a}x³ - ${b}x² + ${c}x)|_{x=2} = ${correctVal}!`;
        }
      } else if (roll === 1) {
        const n = Math.floor(Math.random() * 2) + 3;
        const a = Math.floor(Math.random() * 3) + 1;
        const b = Math.floor(Math.random() * 3) + 1;
        const correctVal = a * ((n * (n + 1)) / 2) + b * n;
        if (isBlunder) {
          spellText = `∑_{k=1}^${n} (${a}k + ${b}) = -${correctVal + 19}?!`;
        } else {
          spellText = `∑_{k=1}^${n} (${a}k + ${b}) = ${correctVal}!`;
        }
      } else if (roll === 2) {
        const a = Math.floor(Math.random() * 4) + 2;
        const b = Math.floor(Math.random() * 3) + 1;
        const c = Math.floor(Math.random() * 3) + 1;
        const d = Math.floor(Math.random() * 4) + 2;
        const k = Math.floor(Math.random() * 3) + 2;
        const correctVal = a * d - b * c + k * k;
        if (isBlunder) {
          spellText = `det([${a} ${b}; ${c} ${d}]) + ${k}² = Singular?!`;
        } else {
          spellText = `det([${a} ${b}; ${c} ${d}]) + ${k}² = ${correctVal}!`;
        }
      } else {
        const b = Math.floor(Math.random() * 2) + 2;
        const k = Math.floor(Math.random() * 3) + 2;
        const a = b * k;
        const c = Math.floor(Math.random() * 3) + 2;
        const correctVal = k + c * c;
        if (isBlunder) {
          spellText = `lim[x→0](sin(${a}x)/${b}x) + ${c}² = undefined?!`;
        } else {
          spellText = `lim[x→0](sin(${a}x)/${b}x) + ${c}² = ${correctVal}!`;
        }
      }
    } else if (tier === "MEDIUM") {
      const roll = Math.floor(Math.random() * 4);
      if (roll === 0) {
        const roots = [16, 25, 36, 49, 64, 81, 100, 121, 144];
        const sq = roots[Math.floor(Math.random() * roots.length)];
        const root = Math.round(Math.sqrt(sq));
        const a = Math.floor(Math.random() * 3) + 2;
        const b = Math.floor(Math.random() * 3) + 1;
        const c = Math.floor(Math.random() * 6) + 2;
        const correctVal = root + a * a * b - c;
        if (isBlunder) {
          spellText = `√(-${sq}) + ${a}² × ${b} - ${c} = NaN?! Domain err!`;
        } else {
          spellText = `√(${sq}) + ${a}² × ${b} - ${c} = ${correctVal}!`;
        }
      } else if (roll === 1) {
        const pows = [8, 16, 32, 64, 128];
        const pow = pows[Math.floor(Math.random() * pows.length)];
        const logVal = Math.round(Math.log2(pow));
        const a = Math.floor(Math.random() * 4) + 2;
        const b = Math.floor(Math.random() * 4) + 2;
        const correctVal = logVal + a * b;
        if (isBlunder) {
          spellText = `log₂(-${pow}) + ${a} × ${b} = 0?! Domain err!`;
        } else {
          spellText = `log₂(${pow}) + ${a} × ${b} = ${correctVal}!`;
        }
      } else if (roll === 2) {
        const pairs = [
          [4, 2, 12],
          [5, 3, 20],
          [6, 4, 30],
          [4, 3, 4],
        ];
        const p = pairs[Math.floor(Math.random() * pairs.length)];
        const a = p[0];
        const b = p[1];
        const factRatio = p[2];
        const c = Math.floor(Math.random() * 4) + 2;
        const correctVal = factRatio + c * c;
        if (isBlunder) {
          spellText = `(${a}! ÷ ${b}!) + ${c}² = ${correctVal + 17}?!`;
        } else {
          spellText = `(${a}! ÷ ${b}!) + ${c}² = ${correctVal}!`;
        }
      } else {
        const a = Math.floor(Math.random() * 3) + 3;
        const c = 2;
        const b = a * a * a - 10 * c;
        const correctVal = 10;
        if (isBlunder) {
          spellText = `(${a}³ - ${b}) ÷ ${c} = -14?!`;
        } else {
          spellText = `(${a}³ - ${b}) ÷ ${c} = ${correctVal}!`;
        }
      }
    } else {
      const roll = Math.floor(Math.random() * 4);
      if (roll === 0) {
        const a = Math.floor(Math.random() * 12) + 3;
        const b = Math.floor(Math.random() * 6) + 2;
        const c = Math.floor(Math.random() * 15) + 3;
        const correctVal = a * b - c;
        if (isBlunder) {
          spellText = `(${a} × ${b}) - ${c} = ${correctVal + 9}?!`;
        } else {
          spellText = `(${a} × ${b}) - ${c} = ${correctVal}!`;
        }
      } else if (roll === 1) {
        const a = Math.floor(Math.random() * 8) + 2;
        const b = Math.floor(Math.random() * 8) + 2;
        const c = Math.floor(Math.random() * 4) + 2;
        const d = Math.floor(Math.random() * 10) + 2;
        const correctVal = (a + b) * c - d;
        if (isBlunder) {
          spellText = `(${a} + ${b}) × ${c} - ${d} = ${correctVal - 8}?!`;
        } else {
          spellText = `(${a} + ${b}) × ${c} - ${d} = ${correctVal}!`;
        }
      } else if (roll === 2) {
        const a = Math.floor(Math.random() * 6) + 3;
        const b = Math.floor(Math.random() * 4) + 2;
        const c = Math.floor(Math.random() * 5) + 2;
        const d = Math.floor(Math.random() * 4) + 2;
        const correctVal = a + c * d;
        if (isBlunder) {
          spellText = `(${a * b} ÷ ${b}) + ${c} × ${d} = ${correctVal + 14}?!`;
        } else {
          spellText = `(${a * b} ÷ ${b}) + ${c} × ${d} = ${correctVal}!`;
        }
      } else {
        const a = Math.floor(Math.random() * 5) + 3;
        const b = Math.floor(Math.random() * 6) + 2;
        const c = Math.floor(Math.random() * 8) + 2;
        const correctVal = a * a - b + c;
        if (isBlunder) {
          spellText = `(${a}² - ${b}) + ${c} = ${correctVal + 12}?!`;
        } else {
          spellText = `(${a}² - ${b}) + ${c} = ${correctVal}!`;
        }
      }
    }
    return spellText;
  }
}

if (typeof window !== "undefined") {
  window.EquationGenerator = EquationGenerator;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = EquationGenerator;
}
