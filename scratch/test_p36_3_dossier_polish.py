import subprocess
import sys

def run_tests():
    global_js = open("static/js/global.js", encoding="utf-8").read()
    assert "AVERAGE THINK TIME" in global_js
    assert "GLOBAL AVG THINK-TIME" not in global_js
    assert "TOTAL SOLVES" in global_js
    assert "TOTAL SOLVES EVALUATED" not in global_js

    assert "REMEDIAL REQUIRED" in global_js
    assert "REMEDIATION REQUIRED" not in global_js

    assert "${opLabels[op] || op}" in global_js
    assert "${op} \u2022 ${opLabels[op] || op}" not in global_js

    assert 'count === 1 ? "solve" : "solves"' in global_js

    profile_html = open("templates/profile.html", encoding="utf-8").read()
    assert ".transcript-metric-item .metric-lbl" in profile_html
    assert "white-space: nowrap" in profile_html
    assert ".badge-remediation" in profile_html

    global_css = open("static/css/global.css", encoding="utf-8").read()
    assert ".badge-remediation" in global_css
    assert "white-space: nowrap" in global_css

    battle_css = open("static/css/battle.css", encoding="utf-8").read()
    assert ".badge-remediation" in battle_css

    codex_css = open("static/css/codex.css", encoding="utf-8").read()
    hash_ch = chr(35)
    assert f"{hash_ch}tabCodexTitans" in codex_css
    assert f"{hash_ch}tabCodexMajors" in codex_css
    assert f"{hash_ch}tabCodexManual" in codex_css
    assert '.manual-subtab-btn[data-subtab="AV"]' in codex_css
    assert '.manual-subtab-btn[data-subtab="SOLVE"]' in codex_css
    assert '.manual-subtab-btn[data-subtab="STATS"]' in codex_css
    assert '.manual-subtab-btn[data-subtab="AFFLICTIONS"]' in codex_css
    assert '.manual-subtab-btn[data-subtab="CURRICULUM"]' in codex_css

    assert '.codex-filter-pill[data-filter="ALL"]' in codex_css
    assert '.codex-filter-pill[data-filter="UNLOCKED"]' in codex_css
    assert '.codex-filter-pill[data-filter="LOCKED"]' in codex_css
    assert '.codex-filter-pill[data-filter="OVERWORLD"]' in codex_css
    assert '.codex-filter-pill[data-filter="NETHERCORE"]' in codex_css
    assert '.codex-filter-pill[data-filter="BOSS"]' in codex_css
    assert '.codex-filter-pill[data-filter="MELEE"]' in codex_css
    assert '.codex-filter-pill[data-filter="RANGED"]' in codex_css
    assert '.codex-filter-pill[data-filter="HYBRID"]' in codex_css

    codex_html = open("templates/codex.html", encoding="utf-8").read()
    assert 'btn.setAttribute("data-filter", f.id);' in codex_html
    assert '.codex-filter-pill[data-filter="NETHERCORE"]' in codex_html

    node_cmd = [
        "node",
        "-e",
        """
const { renderOperationStatsGrid } = require('./static/js/global.js');

const container = {};
renderOperationStatsGrid({
  operationStats: {
    ADD: { count: 1, avgMs: 1200 },
    SUB: { count: 2, avgMs: 1800 },
    MUL: { count: 5, avgMs: 900 }
  },
  totalSolves: 8,
  totalCorrect: 7
}, container, { isCareer: true });

if (!container.innerHTML.includes('AVERAGE THINK TIME')) throw new Error('Missing AVERAGE THINK TIME in runtime');
if (!container.innerHTML.includes('TOTAL SOLVES')) throw new Error('Missing TOTAL SOLVES in runtime');
if (!container.innerHTML.includes('1 solve')) throw new Error('Missing singular 1 solve in runtime');
if (!container.innerHTML.includes('2 solves')) throw new Error('Missing plural 2 solves in runtime');
if (!container.innerHTML.includes('<div class="transcript-op-title">ADDITION</div>')) throw new Error('Missing canonical title ADDITION');
if (container.innerHTML.includes('ADD • ADDITION')) throw new Error('Unwanted prefix in title');
if (!container.innerHTML.includes('REMEDIAL REQUIRED')) throw new Error('Missing REMEDIAL REQUIRED badge');

console.log('NODE RUNTIME CHECKS PASSED');
        """
    ]
    res = subprocess.run(node_cmd, capture_output=True, text=True)
    if res.returncode != 0:
        print(res.stdout)
        print(res.stderr, file=sys.stderr)
        sys.exit(res.returncode)

    print("ALL BATCH P36.3 VERIFICATION TESTS PASSED SUCCESSFULLY!")

if __name__ == "__main__":
    run_tests()
