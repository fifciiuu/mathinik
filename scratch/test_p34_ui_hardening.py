import re
import sys
import subprocess

with open("templates/codex.html", "r", encoding="utf-8") as f:
    codex_html = f.read()

assert "const DISCIPLINES_ORDER" not in codex_html, "Found redundant const DISCIPLINES_ORDER in codex.html"

with open("static/css/global.css", "r", encoding="utf-8") as f:
    global_css = f.read()

h = chr(35)
assert f"--dmg-physical: {h}b08968" in global_css, "Missing --dmg-physical token"
assert f"--dmg-magic: {h}00e5ff" in global_css, "Missing --dmg-magic token"
assert f"--dmg-true: {h}ffffff" in global_css, "Missing --dmg-true token"
assert f"--class-melee: {h}f87171" in global_css, "Missing --class-melee token"
assert f"--class-ranged: {h}3b82f6" in global_css, "Missing --class-ranged token"
assert f"--class-hybrid: {h}a855f7" in global_css, "Missing --class-hybrid token"
assert ".badge-melee" in global_css, "Missing .badge-melee class"
assert ".badge-ranged" in global_css, "Missing .badge-ranged class"
assert ".badge-hybrid" in global_css, "Missing .badge-hybrid class"
assert ".badge-damage-physical" in global_css, "Missing .badge-damage-physical class"
assert ".badge-damage-magic" in global_css, "Missing .badge-damage-magic class"
assert ".badge-damage-true" in global_css, "Missing .badge-damage-true class"
assert "cubic-bezier(0.16, 1, 0.3, 1)" in global_css, "Missing cubic-bezier interaction token in global.css"

with open("templates/briefing.html", "r", encoding="utf-8") as f:
    briefing_html = f.read()

assert "ALL MAJORS" in briefing_html, "Missing ALL MAJORS tab in briefing.html"
assert "ALL MUTATORS" in briefing_html, "Missing ALL MUTATORS tab in briefing.html"
assert "OVERWORLD" in briefing_html, "Missing OVERWORLD tab in briefing.html"
assert "NETHERCORE" in briefing_html, "Missing NETHERCORE tab in briefing.html"
assert "ALL MAJORS (" not in briefing_html, "Found number in ALL MAJORS tab"
assert "RANGED (" not in briefing_html, "Found number in RANGED tab"
assert "MELEE (" not in briefing_html, "Found number in MELEE tab"
assert "HYBRID (" not in briefing_html, "Found number in HYBRID tab"
assert "ALL MUTATORS (" not in briefing_html, "Found number in ALL MUTATORS tab"
assert "briefing-inspect-card" in briefing_html, "Missing briefing-inspect-card class in briefing.html"
assert "diff-easy" in briefing_html, "Missing diff-easy class in briefing.html"
assert "diff-medium" in briefing_html, "Missing diff-medium class in briefing.html"
assert "diff-hard" in briefing_html, "Missing diff-hard class in briefing.html"
assert "diff-nightmare" in briefing_html, "Missing diff-nightmare class in briefing.html"
assert 'id="difficultyExpectationHud"' in briefing_html, "Missing difficultyExpectationHud in briefing.html"
assert 'tactical-recon-dossier' in briefing_html, "Missing tactical-recon-dossier in briefing.html"
assert 'id="reconCallsign"' in briefing_html, "Missing reconCallsign in briefing.html"
assert 'id="reconLoreText"' in briefing_html, "Missing reconLoreText in briefing.html"
assert 'id="reconHazardsList"' in briefing_html, "Missing reconHazardsList in briefing.html"

with open("static/css/briefing.css", "r", encoding="utf-8") as f:
    briefing_css = f.read()

assert "briefing-inspect-card" in briefing_css, "Missing briefing-inspect-card in briefing.css"
assert "nightmareSubtlePulse" in briefing_css, "Missing nightmareSubtlePulse keyframe in briefing.css"
assert "tactical-recon-dossier" in briefing_css, "Missing tactical-recon-dossier in briefing.css"

with open("templates/profile.html", "r", encoding="utf-8") as f:
    profile_html = f.read()

assert 'id="transcriptCard"' in profile_html, "Missing transcriptCard in profile.html"
assert 'id="transcriptRadarView"' in profile_html, "Missing transcriptRadarView in profile.html"
assert 'id="transcriptDetailsView"' in profile_html, "Missing transcriptDetailsView in profile.html"
assert 'id="btnRemovePfp"' in profile_html, "Missing btnRemovePfp in profile.html"
assert 'id="pfpCropModal"' in profile_html, "Missing pfpCropModal in profile.html"
assert 'id="pfpCropCanvas"' in profile_html, "Missing pfpCropCanvas in profile.html"
assert 'id="cropZoomSlider"' in profile_html, "Missing cropZoomSlider in profile.html"
assert 'id="btnApplyCrop"' in profile_html, "Missing btnApplyCrop in profile.html"
assert 'id="btnCancelCrop"' in profile_html, "Missing btnCancelCrop in profile.html"

with open("templates/home.html", "r", encoding="utf-8") as f:
    home_html = f.read()

assert "<span>RANKS</span>" not in home_html, "Found RANKS span in home.html"
assert "<span>CODEX</span>" not in home_html, "Found CODEX span in home.html"
assert "<span>PROFILE</span>" not in home_html, "Found PROFILE span in home.html"
assert "ACTIVE TERM 2026" not in home_html, "Found ACTIVE TERM 2026 in home.html"
assert f"CADET {h}" in home_html, "Missing CADET format in home.html"
assert 'id="cardModeSelection"' in home_html, "Missing cardModeSelection in home.html"
assert 'id="operationalCardHeader"' in home_html, "Missing operationalCardHeader in home.html"
assert 'id="operationalCardContent"' in home_html, "Missing operationalCardContent in home.html"
assert 'COMMENCE CURRICULUM' in home_html, "Missing COMMENCE CURRICULUM text in home.html"
assert 'REPORT FOR BRIEFING' in home_html, "Missing REPORT FOR BRIEFING title in home.html"

with open("app.py", "r", encoding="utf-8") as f:
    app_py = f.read()

assert "DELETE" in app_py, "Missing DELETE method support in app.py"

with open("static/js/global.js", "r", encoding="utf-8") as f:
    global_js = f.read()

assert "function restoreBattleSession(" in global_js, "Missing restoreBattleSession in global.js"
assert "restoreBattleSession" in global_js, "Missing restoreBattleSession export in global.js"
assert "pfpCropModal" in global_js, "Missing pfpCropModal handling in global.js"
assert "btnRemovePfp" in global_js, "Missing btnRemovePfp handling in global.js"
assert "mathinik_battle_session" in global_js, "Missing mathinik_battle_session in global.js"

node_test = """
const GeometryFactory = require('./static/js/render/geometry_factory.js');
const penSvg = GeometryFactory.getStatSvg('PEN');
if (!penSvg || !penSvg.includes('<svg') || !penSvg.includes('viewBox')) process.exit(1);
const spdSvg = GeometryFactory.getStatSvg('SPD');
if (!spdSvg || !spdSvg.includes('<svg')) process.exit(2);
const agiSvg = GeometryFactory.getStatSvg('AGI');
if (!agiSvg || !agiSvg.includes('<svg')) process.exit(3);
const hpSvg = GeometryFactory.getStatSvg('HP');
if (!hpSvg || !hpSvg.includes('<svg')) process.exit(4);

const globalJs = require('./static/js/global.js');
const { restoreBattleSession } = globalJs;
if (typeof restoreBattleSession !== 'function') process.exit(5);

const mockMathEngine = {
  generateProblem: (tier, op) => ({
    op: op,
    tier: tier,
    prompt: '7 + 3',
    correctAnswer: 10,
    timeLimit: 25,
    isSpike: false
  })
};

const interruptedSession = {
  round: 4,
  realm: 'OVERWORLD',
  currentProblem: {
    op: 'MUL',
    tier: 2,
    prompt: '6 * 7',
    correctAnswer: 42,
    isSpike: true
  }
};

const restored = restoreBattleSession(interruptedSession, { mathEngine: mockMathEngine });
if (!restored) process.exit(6);
if (restored.currentProblem.prompt === '6 * 7') process.exit(7);
if (restored.currentProblem.op !== 'MUL') process.exit(8);
if (restored.currentProblem.tier !== 2) process.exit(9);
if (!restored.currentProblem.isSpike) process.exit(10);
if (restored.remainingTurnSeconds !== 25) process.exit(11);

console.log('P34 Node verification passed');
"""

res = subprocess.run(["node", "-e", node_test], capture_output=True, text=True)
if res.returncode != 0:
    print("Node verification failed:", res.stderr)
    sys.exit(res.returncode)

print("ALL P34 UI HARDENING AND COMPLIANCE TESTS PASSED!")
