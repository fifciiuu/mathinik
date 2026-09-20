import re
import sys
import subprocess

with open("templates/home.html", "r", encoding="utf-8") as f:
    home_html = f.read()

assert 'id="majorGrid"' not in home_html, "Found id majorGrid in home.html"
assert 'class="major-card"' not in home_html, "Found .major-card in home.html"
assert 'id="cardLastRunDebrief"' in home_html, "Missing id cardLastRunDebrief in home.html"
assert 'id="cardModeSelection"' in home_html, "Missing id cardModeSelection in home.html"
assert 'REPORT FOR BRIEFING' in home_html, "Missing REPORT FOR BRIEFING CTA in home.html"
assert 'mathinik_last_run' in home_html, "Missing mathinik_last_run handling in home.html"
assert 'GeometryFactory.getMajorSvg' in home_html, "Missing GeometryFactory.getMajorSvg call in home.html"

with open("templates/briefing.html", "r", encoding="utf-8") as f:
    briefing_html = f.read()

assert 'data-round="1"' in briefing_html, "Missing R01 in briefing.html"
assert 'R01 STARTER' in briefing_html, "Missing R01 STARTER chip in briefing.html"
assert 'R05 MINIBOSS' in briefing_html, "Missing R05 MINIBOSS chip in briefing.html"
assert 'R10 BOSS' in briefing_html, "Missing R10 BOSS chip in briefing.html"
assert 'R15 MINIBOSS' in briefing_html, "Missing R15 MINIBOSS chip in briefing.html"
assert 'R20 BOSS' in briefing_html, "Missing R20 BOSS chip in briefing.html"
assert 'R25 MINIBOSS' in briefing_html, "Missing R25 MINIBOSS chip in briefing.html"
assert 'R30 TITAN' in briefing_html, "Missing R30 TITAN chip in briefing.html"
assert 'GeometryFactory.getMajorSvg' in briefing_html, "Missing GeometryFactory.getMajorSvg in briefing.html"

with open("templates/codex.html", "r", encoding="utf-8") as f:
    codex_html = f.read()

assert 'id="tabCodexManual"' in codex_html, "Missing id tabCodexManual in codex.html"
assert 'id="codexManualViewport"' in codex_html, "Missing id codexManualViewport in codex.html"
assert 'data-subtab="AV"' in codex_html, "Missing timeline subtab in codex.html"
assert 'data-subtab="SOLVE"' in codex_html, "Missing solve subtab in codex.html"
assert 'data-subtab="STATS"' in codex_html, "Missing mitigation subtab in codex.html"
assert 'data-subtab="AFFLICTIONS"' in codex_html, "Missing afflictions subtab in codex.html"
assert 'data-subtab="CURRICULUM"' in codex_html, "Missing curriculum subtab in codex.html"
assert '\U0001F512' not in codex_html, "Lock emoji found in codex.html"

with open("static/css/global.css", "r", encoding="utf-8") as f:
    global_css = f.read()

assert '--shell-max-width: 1060px' in global_css, "Missing --shell-max-width: 1060px in global.css"
assert '.nav-settings-btn' in global_css, "Missing .nav-settings-btn in global.css"
assert '.nav-close-btn' in global_css, "Missing .nav-close-btn in global.css"

with open("static/js/global.js", "r", encoding="utf-8") as f:
    global_js = f.read()

assert '"DISGRACED"' in global_js, "Missing DISGRACED in global.js"
assert '"SEPSIS"' in global_js, "Missing SEPSIS in global.js"
assert 'function getStatusDescription(' in global_js, "Missing getStatusDescription in global.js"
assert 'mathinik_last_run' in global_js, "Missing mathinik_last_run in global.js"

with open("static/js/combat_engine.js", "r", encoding="utf-8") as f:
    combat_js = f.read()

assert 'target.statuses.find((s) => s.type === "DISGRACED")' in combat_js or 'target.statuses.find(function' in combat_js or '"DISGRACED"' in combat_js, "Missing DISGRACED check in combat_engine.js"
assert 'st.type === "DISGRACED"' in combat_js, "Missing DISGRACED turn decrement in combat_engine.js"

node_test = """
const GeometryFactory = require('./static/js/render/geometry_factory.js');
if (typeof GeometryFactory === 'undefined') process.exit(1);
const mathSvg = GeometryFactory.getMajorSvg('pure_mathematics');
if (!mathSvg || !mathSvg.includes('<svg') || !mathSvg.includes('viewBox')) process.exit(2);
const crammerSvg = GeometryFactory.getMajorSvg('CRAMMER');
if (!crammerSvg || !crammerSvg.includes('<svg')) process.exit(3);
const gearSvg = GeometryFactory.getNavSvg('GEAR');
if (!gearSvg || !gearSvg.includes('<svg')) process.exit(4);
const closeSvg = GeometryFactory.getNavSvg('CLOSE');
if (!closeSvg || !closeSvg.includes('<svg')) process.exit(5);
console.log('GeometryFactory tests passed');
"""
res = subprocess.run(["node", "-e", node_test], capture_output=True, text=True)
if res.returncode != 0:
    print("Node GeometryFactory test failed:", res.stderr)
    sys.exit(res.returncode)

node_global_test = """
const fs = require('fs');
const content = fs.readFileSync('static/js/global.js', 'utf8');
const match = content.match(/const STATUS_DESCRIPTIONS = ({[\\s\\S]*?^    \\};)/m);
const funcMatch = content.match(/function getStatusDescription\\(type\\) {[\\s\\S]*?^    \\}/m);
if (!match || !funcMatch) process.exit(1);
eval(match[0].replace('const STATUS_DESCRIPTIONS', 'global.STATUS_DESCRIPTIONS'));
eval(funcMatch[0]);
const sepsisDesc = getStatusDescription('SEPSIS');
if (typeof sepsisDesc !== 'string' || sepsisDesc.includes('[object Object]') || !sepsisDesc.includes('toxic damage')) process.exit(2);
const disgracedDesc = getStatusDescription('DISGRACED');
if (typeof disgracedDesc !== 'string' || disgracedDesc.includes('[object Object]') || !disgracedDesc.includes('defense and resistance shredded')) process.exit(3);
console.log('Status description tests passed');
"""
res_global = subprocess.run(["node", "-e", node_global_test], capture_output=True, text=True)
if res_global.returncode != 0:
    print("Node global.js test failed:", res_global.stderr)
    sys.exit(res_global.returncode)

print("P32.5 Cohesion Test: ALL ASSERTIONS PASSED")
