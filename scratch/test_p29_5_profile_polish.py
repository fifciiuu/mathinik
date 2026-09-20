import re
import sys

profile_html = open("templates/profile.html", encoding="utf-8").read()
codex_html = open("templates/codex.html", encoding="utf-8").read()
leaderboard_html = open("templates/leaderboard.html", encoding="utf-8").read()
global_css = open("static/css/global.css", encoding="utf-8").read()
global_js = open("static/js/global.js", encoding="utf-8").read()

assert "<span>SETTINGS</span>" not in profile_html, "profile.html still has <span>SETTINGS</span>"
assert "<span>SETTINGS</span>" not in codex_html, "codex.html still has <span>SETTINGS</span>"
assert "<span>SETTINGS</span>" not in leaderboard_html, "leaderboard.html still has <span>SETTINGS</span>"

assert 'id="btnProfileSettings"' in profile_html, "btnProfileSettings missing from profile.html"
assert 'id="btnCodexSettings"' in codex_html, "btnCodexSettings missing from codex.html"
assert 'id="btnLeaderboardSettings"' in leaderboard_html, "btnLeaderboardSettings missing from leaderboard.html"

assert 'nav-settings-btn' in profile_html, "nav-settings-btn class missing from profile.html"
assert 'nav-settings-btn' in codex_html, "nav-settings-btn class missing from codex.html"
assert 'nav-settings-btn' in leaderboard_html, "nav-settings-btn class missing from leaderboard.html"

assert "Career Exam Analytics" not in profile_html, "Career Exam Analytics still in profile.html"
assert "Cumulative Academic Records" not in profile_html, "Cumulative Academic Records still in profile.html"
assert "Top Honors (Personal Bests)" not in profile_html, "Personal Bests still in profile.html"
assert "Withdrawals (Forfeits)" not in profile_html, "Withdrawals (Forfeits) still in profile.html"

assert "CAREER TELEMETRY" in profile_html, "CAREER TELEMETRY missing from profile.html"
assert ">Withdrawals<" in profile_html, "Withdrawals card label missing from profile.html"

assert 'id="btnTabHonors"' in profile_html, "btnTabHonors missing"
assert 'id="btnTabRecent"' in profile_html, "btnTabRecent missing"
assert 'id="honorsTable"' in profile_html, "honorsTable missing"
assert 'id="recentTable"' in profile_html, "recentTable missing"
assert 'class="history-table hidden"' in profile_html or 'class="history-table  hidden"' in profile_html, "recentTable hidden class missing"

assert "max-width: 1060px" in profile_html, "profile-container 1060px max-width missing"

assert ".nav-settings-btn" in global_css, ".nav-settings-btn missing from global.css"
assert "display: none !important" in global_css, ".hidden display: none !important missing from global.css"
assert ".history-tab-group" in global_css, ".history-tab-group missing from global.css"
assert ".history-tables-wrap" in global_css, ".history-tables-wrap missing from global.css"
assert ".history-table" in global_css, ".history-table missing from global.css"

assert "btnTabHonors.addEventListener" in global_js, "btnTabHonors listener missing from global.js"
assert "btnTabRecent.addEventListener" in global_js, "btnTabRecent listener missing from global.js"
assert "honorsTable.classList.remove(\"hidden\")" in global_js or "honorsTable.classList.remove('hidden')" in global_js, "honorsTable class toggle missing"

assert "• {{ vic_pct }}%" in profile_html or "• {{ vic_pct" in profile_html, "Bullet notation missing from victory outcome legend"
assert "({{ vic_pct" not in profile_html, "Parenthetical vic_pct still present"

print("ALL P29.5 PROFILE POLISH CHECKS PASSED!")
