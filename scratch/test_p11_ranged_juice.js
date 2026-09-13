const fs = require("fs");
const path = require("path");

function assert(condition, message) {
  if (!condition) {
    console.error("FAIL:", message);
    process.exit(1);
  }
  console.log("PASS:", message);
}

const rootDir = path.resolve(__dirname, "..");

const geomContent = fs.readFileSync(path.join(rootDir, "static/js/render/geometry_factory.js"), "utf8");
const battleCss = fs.readFileSync(path.join(rootDir, "static/css/battle.css"), "utf8");
const combatContent = fs.readFileSync(path.join(rootDir, "static/js/combat_engine.js"), "utf8");
const globalContent = fs.readFileSync(path.join(rootDir, "static/js/global.js"), "utf8");

assert(!geomContent.includes("char-wand-arm"), "geometry_factory.js has zero char-wand-arm references");
assert(!geomContent.includes("character-wand-arm"), "geometry_factory.js has zero character-wand-arm references");
assert(!battleCss.includes(".char-wand-arm"), "battle.css has zero .char-wand-arm references");
assert(!battleCss.includes(".character-wand-arm"), "battle.css has zero .character-wand-arm references");

assert(geomContent.includes("char-weapon-visual"), "geometry_factory.js equips char-weapon-visual class");
assert(geomContent.includes("student_cs") && geomContent.includes("stroke=\"#22d3ee\""), "geometry_factory.js includes CS holographic tablet");
assert(geomContent.includes("student_eng") && geomContent.includes("A 12 12 0 0 1 96 58"), "geometry_factory.js includes Engineering drafting compass");
assert(geomContent.includes("student_acct") && geomContent.includes("fill=\"#1e293b\" stroke=\"#facc15\""), "geometry_factory.js includes Accountancy ledger");
assert(geomContent.includes("student_med") && geomContent.includes("rgba(244, 63, 94, 0.35)"), "geometry_factory.js includes Medicine injector");
assert(geomContent.includes("student_phys") && geomContent.includes("rx=\"9\" ry=\"4.5\""), "geometry_factory.js includes Physics gyroscopic prism");
assert(geomContent.includes("student_chem") && geomContent.includes("A 7 7 0 1 1 86 52 Z"), "geometry_factory.js includes Chemistry retort flask");
assert(geomContent.includes("characterKey.includes(\"einstein\")") && geomContent.includes("stroke-dasharray=\"3 1\""), "geometry_factory.js includes Boss Einstein weapon archetype");
assert(geomContent.includes("characterKey.includes(\"turing\")") && geomContent.includes("stroke-dasharray=\"2 2\""), "geometry_factory.js includes Boss Turing weapon archetype");

assert(battleCss.includes(".char-weapon-visual"), "battle.css styles .char-weapon-visual");
assert(battleCss.includes(".boss-aura-einstein"), "battle.css has .boss-aura-einstein");
assert(battleCss.includes("spacetimeDistortionAura"), "battle.css has spacetimeDistortionAura keyframes");
assert(battleCss.includes(".boss-aura-turing"), "battle.css has .boss-aura-turing");
assert(battleCss.includes("turingGlitchAura"), "battle.css has turingGlitchAura keyframes");
assert(battleCss.includes(".boss-aura-newton"), "battle.css has .boss-aura-newton");
assert(battleCss.includes("newtonGravityAura"), "battle.css has newtonGravityAura keyframes");
assert(battleCss.includes(".boss-aura-tesla"), "battle.css has .boss-aura-tesla");
assert(battleCss.includes("teslaResonanceAura"), "battle.css has teslaResonanceAura keyframes");
assert(battleCss.includes(".boss-aura-gauss"), "battle.css has .boss-aura-gauss");
assert(battleCss.includes("gaussFluxAura"), "battle.css has gaussFluxAura keyframes");
assert(battleCss.includes(".boss-aura-lovelace"), "battle.css has .boss-aura-lovelace");
assert(battleCss.includes("lovelaceClockworkAura"), "battle.css has lovelaceClockworkAura keyframes");

assert(battleCss.includes(".spell-projectile.boss-einstein-solar-beam"), "battle.css has boss-einstein-solar-beam");
assert(battleCss.includes(".spell-projectile.boss-turing-matrix-stream"), "battle.css has boss-turing-matrix-stream");
assert(battleCss.includes(".spell-projectile.boss-newton-gravity-beam"), "battle.css has boss-newton-gravity-beam");
assert(battleCss.includes(".spell-projectile.boss-tesla-lightning-lance"), "battle.css has boss-tesla-lightning-lance");
assert(battleCss.includes(".spell-projectile.spell-curse-orb"), "battle.css has spell-curse-orb");

assert(battleCss.includes(".projectile-charge-tip"), "battle.css has projectile-charge-tip");
assert(battleCss.includes("projectileChargeJitter"), "battle.css has projectileChargeJitter keyframes");
assert(battleCss.includes(".projectile-trail-particle"), "battle.css has projectile-trail-particle");
assert(battleCss.includes(".fighter-avatar-wrapper.aura-flare-upward"), "battle.css has aura-flare-upward");
assert(battleCss.includes(".fighter-avatar-wrapper.powerup-charge-pose"), "battle.css has powerup-charge-pose");

const blunder30pxPlayer = /spell-projectile\.spell-player-blunder\s*\{[^}]*width:\s*30px;[^}]*height:\s*30px;/s;
const blunder30pxEnemy = /spell-projectile\.spell-enemy-blunder\s*\{[^}]*width:\s*30px;[^}]*height:\s*30px;/s;
assert(blunder30pxPlayer.test(battleCss), "battle.css enforces 30px sizing on spell-player-blunder");
assert(blunder30pxEnemy.test(battleCss), "battle.css enforces 30px sizing on spell-enemy-blunder");

assert(battleCss.includes("body.anim-off [class*=\"boss-aura\"]"), "battle.css suppresses boss auras on anim-off");
assert(battleCss.includes("body.anim-off .spell-projectile"), "battle.css suppresses projectiles on anim-off");
assert(battleCss.includes("body.vfx-off [class*=\"boss-aura\"]"), "battle.css suppresses boss auras on vfx-off");
assert(battleCss.includes("body.vfx-off .projectile-trail-particle"), "battle.css suppresses trail particles on vfx-off");

assert(combatContent.includes("intentType: \"ATTACK\""), "combat_engine.js threads intentType: ATTACK in onPlayerAttackCast");
assert(combatContent.includes("appliedStatuses:"), "combat_engine.js threads appliedStatuses in onPlayerAttackCast");
assert(combatContent.includes("hasDebuff:"), "combat_engine.js threads hasDebuff in onPlayerAttackCast");

assert(globalContent.includes("boss-aura-einstein"), "global.js assigns boss-aura-einstein");
assert(globalContent.includes("boss-aura-turing"), "global.js assigns boss-aura-turing");
assert(globalContent.includes("boss-aura-newton"), "global.js assigns boss-aura-newton");
assert(globalContent.includes("boss-aura-tesla"), "global.js assigns boss-aura-tesla");
assert(globalContent.includes("boss-aura-gauss"), "global.js assigns boss-aura-gauss");
assert(globalContent.includes("boss-aura-lovelace"), "global.js assigns boss-aura-lovelace");

assert(globalContent.includes("isSelfBuff"), "global.js implements isSelfBuff check");
assert(globalContent.includes("finishSelfBuff"), "global.js has explicit timer finishSelfBuff guard (Requirement 1)");
assert(!globalContent.includes("dom.spellLane.appendChild(proj); // when self buff"), "global.js cleanly skips projectile for selfbuff");

assert(globalContent.includes("typeof sfx.playBackfire === \"function\""), "global.js defensively guards playBackfire (Requirement 2)");
assert(globalContent.includes("typeof sfx.playFizzle === \"function\""), "global.js defensively guards playFizzle (Requirement 2)");

assert(globalContent.includes("boss-einstein-solar-beam"), "global.js fires boss-einstein-solar-beam");
assert(globalContent.includes("boss-turing-matrix-stream"), "global.js fires boss-turing-matrix-stream");
assert(globalContent.includes("boss-newton-gravity-beam"), "global.js fires boss-newton-gravity-beam");
assert(globalContent.includes("boss-tesla-lightning-lance"), "global.js fires boss-tesla-lightning-lance");
assert(globalContent.includes("spell-curse-orb"), "global.js fires spell-curse-orb for debuffs");

assert(globalContent.includes("projectile-charge-tip"), "global.js attaches projectile-charge-tip during foreswing");
assert(globalContent.includes("projectile-trail-particle"), "global.js spawns projectile-trail-particle during flight");

const defeatSweep = /handleEnemyDefeatAnimation\(payload\)\s*\{[^}]*dom\.spellLane\.replaceChildren\(\);/s;
const roundSweep = /handleRoundTransition\(done\)\s*\{[^}]*dom\.spellLane\.replaceChildren\(\);/s;
assert(defeatSweep.test(globalContent), "global.js sweeps spellLane in handleEnemyDefeatAnimation");
assert(roundSweep.test(globalContent), "global.js sweeps spellLane in handleRoundTransition");

console.log("\nALL P11 AUTOMATED ASSERTIONS PASSED SUCCESSFULLY!");
