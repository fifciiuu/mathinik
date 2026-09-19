import os
import re
import sys

def assert_true(condition, msg):
    if not condition:
        print(f"FAILED: {msg}")
        sys.exit(1)
    print(f"PASSED: {msg}")

base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
h = chr(35)

app_py = open(os.path.join(base_dir, "app.py"), encoding="utf-8").read()
assert_true("app.config['TEMPLATES_AUTO_RELOAD'] = True" in app_py, "app.py has TEMPLATES_AUTO_RELOAD config")
assert_true("app.config['SEND_FILE_MAX_AGE_DEFAULT'] = 0" in app_py, "app.py has SEND_FILE_MAX_AGE_DEFAULT config")
assert_true("debug=True, use_reloader=True" in app_py, "app.py runs with debug=True and use_reloader=True")

global_css = open(os.path.join(base_dir, "static/css/global.css"), encoding="utf-8").read()
assert_true(".nav-close-btn" in global_css, "global.css defines .nav-close-btn")
assert_true("width: 36px;" in global_css and "height: 36px;" in global_css, "global.css sizes .nav-close-btn 36x36")
assert_true(h + "f43f5e" in global_css, "global.css uses crimson color for .nav-close-btn")
assert_true("@keyframes skeletonShimmer" in global_css, "global.css defines @keyframes skeletonShimmer")
assert_true(".titan-skeleton-card" in global_css, "global.css defines .titan-skeleton-card")
assert_true(".skeleton-avatar" in global_css, "global.css defines .skeleton-avatar")
assert_true(".skeleton-line-title" in global_css, "global.css defines .skeleton-line-title")
assert_true(".skeleton-line-meta" in global_css, "global.css defines .skeleton-line-meta")

global_js = open(os.path.join(base_dir, "static/js/global.js"), encoding="utf-8").read()
assert_true('e.key === "Escape"' in global_js, "global.js handles Escape keydown")
assert_true('p === "/codex"' in global_js or 'path === "/codex"' in global_js, "global.js handles codex escape route")
assert_true('p === "/profile"' in global_js or 'path === "/profile"' in global_js, "global.js handles profile escape route")
assert_true('p === "/leaderboard"' in global_js or 'path === "/leaderboard"' in global_js, "global.js handles leaderboard escape route")

codex_html = open(os.path.join(base_dir, "templates/codex.html"), encoding="utf-8").read()
assert_true('id="btnCodexSettings"' in codex_html, "codex.html preserves btnCodexSettings ID")
assert_true('id="btnCodexHome"' in codex_html, "codex.html preserves btnCodexHome ID")
assert_true('class="nav-close-btn"' in codex_html, "codex.html uses .nav-close-btn")
assert_true("HOME ARENA" not in codex_html, "codex.html strips HOME ARENA copy")
assert_true("Official Academy Compendium" not in codex_html, "codex.html strips verbose subtitle")
assert_true(">TITANS<" in codex_html.replace(" ", "").replace("\n", ""), "codex.html debloats titans tab label")
assert_true(">DISCIPLINES<" in codex_html.replace(" ", "").replace("\n", ""), "codex.html debloats disciplines tab label")
assert_true('id="titansList"' in codex_html, "codex.html has titansList ID")
skeleton_count = len(re.findall(r'class="titan-skeleton-card"', codex_html))
assert_true(skeleton_count == 8, f"codex.html has 8 skeleton cards (found {skeleton_count})")

profile_html = open(os.path.join(base_dir, "templates/profile.html"), encoding="utf-8").read()
assert_true('id="btnProfileSettings"' in profile_html, "profile.html has btnProfileSettings ID")
assert_true('id="btnProfileHome"' in profile_html, "profile.html has btnProfileHome ID")
assert_true('class="nav-close-btn"' in profile_html, "profile.html uses .nav-close-btn")
assert_true("HOME ARENA" not in profile_html, "profile.html strips HOME ARENA copy")

lb_html = open(os.path.join(base_dir, "templates/leaderboard.html"), encoding="utf-8").read()
assert_true('id="btnLeaderboardSettings"' in lb_html, "leaderboard.html has btnLeaderboardSettings ID")
assert_true('id="btnLeaderboardHome"' in lb_html, "leaderboard.html has btnLeaderboardHome ID")
assert_true('class="nav-close-btn"' in lb_html, "leaderboard.html uses .nav-close-btn")
assert_true("HOME ARENA" not in lb_html, "leaderboard.html strips HOME ARENA copy")
assert_true("<span>LEADERBOARDS</span>" in lb_html, "leaderboard.html debloats title to LEADERBOARDS")
settings_idx = lb_html.find('id="btnLeaderboardSettings"')
home_idx = lb_html.find('id="btnLeaderboardHome"')
assert_true(settings_idx < home_idx, "leaderboard.html places Settings to the left of Home close button")
assert_true(".leaderboard-top-nav .nav-close-btn" in lb_html, "leaderboard.html isolates nav-close-btn crimson styling")

home_html = open(os.path.join(base_dir, "templates/home.html"), encoding="utf-8").read()
assert_true("ALL MAJORS (27)" not in home_html, "home.html strips ALL MAJORS parenthetical count")
assert_true("MELEE BRAWLERS (9)" not in home_html, "home.html strips MELEE BRAWLERS parenthetical count")
assert_true("RANGED CASTERS (9)" not in home_html, "home.html strips RANGED CASTERS parenthetical count")
assert_true("HYBRID LOADOUTS (9)" not in home_html, "home.html strips HYBRID LOADOUTS parenthetical count")
assert_true("Determines Base Attributes & Signature Passive Playstyle" not in home_html, "home.html strips major sub-caption")
assert_true("ALL MAJORS" in home_html, "home.html has debloated ALL MAJORS label")
assert_true("MELEE" in home_html, "home.html has debloated MELEE label")
assert_true("RANGED" in home_html, "home.html has debloated RANGED label")
assert_true("HYBRID" in home_html, "home.html has debloated HYBRID label")

print("\nALL P25.5 NAVIGATION DEBLOAT & SKELETON VERIFICATIONS PASSED!")
