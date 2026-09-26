import os
import re
import sys

def run_tests():
    h = chr(35)
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

    briefing_html_path = os.path.join(base_dir, "templates", "briefing.html")
    with open(briefing_html_path, "r", encoding="utf-8") as f:
        briefing_html = f.read()

    assert ".curriculum-boss-milestones" not in briefing_html
    assert "curriculum-boss-milestones" not in briefing_html
    assert "milestones-track-box" not in briefing_html
    assert "milestonesGrid" not in briefing_html

    assert "recon-milestone-stepper" in briefing_html
    assert 'id="reconStepCounter"' in briefing_html
    assert 'id="btnReconPrev"' in briefing_html
    assert 'id="btnReconNext"' in briefing_html
    assert 'id="reconThreatCard"' in briefing_html
    assert "recon-dossier-card" in briefing_html

    assert 'id="dockDmgBadge"' in briefing_html
    assert 'id="dockRoleBadge"' not in briefing_html

    dock_start = briefing_html.find('class="briefing-bottom-dock"')
    dock_end = briefing_html.find('</footer>', dock_start)
    dock_slice = briefing_html[dock_start:dock_end]
    assert 'id="dockDmgBadge"' in dock_slice
    assert 'id="dockRoleBadge"' not in dock_slice

    briefing_css_path = os.path.join(base_dir, "static", "css", "briefing.css")
    with open(briefing_css_path, "r", encoding="utf-8") as f:
        briefing_css = f.read()

    assert ".curriculum-boss-milestones" not in briefing_css
    assert ".milestones-track-box" not in briefing_css
    assert ".milestone-chip" not in briefing_css

    assert ".recon-milestone-stepper" in briefing_css
    assert ".recon-step-btn" in briefing_css
    assert ".badge-dmg-physical" in briefing_css
    assert ".badge-dmg-magic" in briefing_css
    assert ".badge-dmg-true" in briefing_css
    assert "height: 56px;" in briefing_css
    assert "gap: 5px;" in briefing_css

    codex_html_path = os.path.join(base_dir, "templates", "codex.html")
    with open(codex_html_path, "r", encoding="utf-8") as f:
        codex_html = f.read()

    nav_start = codex_html.find('class="codex-top-nav"')
    nav_end = codex_html.find('</div>', codex_html.find('id="btnCodexHome"', nav_start))
    nav_slice = codex_html[nav_start:nav_end + 6]

    assert 'id="btnCodexSettings"' in nav_slice
    assert 'id="btnCodexHome"' in nav_slice
    assert "ACADEMIC CODEX" in nav_slice
    assert "codex-page-hero" not in codex_html

    codex_css_path = os.path.join(base_dir, "static", "css", "codex.css")
    with open(codex_css_path, "r", encoding="utf-8") as f:
        codex_css = f.read()

    assert ".codex-top-nav" in codex_css
    assert ".codex-nav-center" in codex_css

    assert f"{h}f43f5e" in codex_css
    assert f"{h}06b6d4" in codex_css
    assert f"{h}10b981" in codex_css
    assert f"{h}f59e0b" in codex_css
    assert f"{h}3b82f6" in codex_css
    assert f"{h}c084fc" in codex_css

    assert 'data-tab="TITANS"' in codex_css
    assert 'data-tab="MAJORS"' in codex_css
    assert 'data-tab="MANUAL"' in codex_css

    assert 'data-subtab="AV"' in codex_css
    assert 'data-subtab="SOLVE"' in codex_css
    assert 'data-subtab="STATS"' in codex_css
    assert 'data-subtab="AFFLICTIONS"' in codex_css
    assert 'data-subtab="CURRICULUM"' in codex_css

    lb_html_path = os.path.join(base_dir, "templates", "leaderboard.html")
    with open(lb_html_path, "r", encoding="utf-8") as f:
        lb_html = f.read()

    lb_nav_start = lb_html.find('class="leaderboard-top-nav"')
    lb_nav_end = lb_html.find('</div>', lb_html.find('id="btnLeaderboardHome"', lb_nav_start))
    lb_nav_slice = lb_html[lb_nav_start:lb_nav_end + 6]

    assert 'id="btnLeaderboardSettings"' in lb_nav_slice
    assert 'id="btnLeaderboardHome"' in lb_nav_slice
    assert "LEADERBOARDS" in lb_nav_slice
    assert "leaderboard-header" not in lb_html

    lb_css_path = os.path.join(base_dir, "static", "css", "leaderboard.css")
    with open(lb_css_path, "r", encoding="utf-8") as f:
        lb_css = f.read()

    assert ".leaderboard-top-nav" in lb_css
    assert ".leaderboard-nav-center" in lb_css
    assert ".leaderboard-title" in lb_css

    global_js_path = os.path.join(base_dir, "static", "js", "global.js")
    with open(global_js_path, "r", encoding="utf-8") as f:
        global_js = f.read()

    assert "getDamageBadgeClass" in global_js
    assert "getDamageBadgeLabel" in global_js
    assert "btnReconPrev" in global_js
    assert "btnReconNext" in global_js

    print("ALL BATCH P36.2 UI POLISH TESTS PASSED SUCCESSFULLY!")

if __name__ == "__main__":
    run_tests()
