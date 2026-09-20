import sys

with open("templates/profile.html", "r", encoding="utf-8") as f:
    profile_html = f.read()

assert 'id="transcriptCard"' in profile_html, "Missing id transcriptCard in profile.html"
assert 'id="btnToggleTranscriptView"' in profile_html, "Missing id btnToggleTranscriptView in profile.html"
assert 'id="transcriptRadarView"' in profile_html, "Missing id transcriptRadarView in profile.html"
assert 'id="transcriptDetailsView"' in profile_html, "Missing id transcriptDetailsView in profile.html"

assert "ACADEMIC CAPABILITY TRANSCRIPT" in profile_html, "Missing transcript title in profile.html"
assert "NUMERICAL DETAILS" in profile_html, "Missing initial button text in profile.html"

assert "chart.js" not in profile_html.lower(), "Chart.js must not be included"
assert "d3.js" not in profile_html.lower(), "D3.js must not be included"
assert "d3.min.js" not in profile_html.lower(), "D3.min.js must not be included"
assert "cdn.jsdelivr.net" not in profile_html.lower(), "External CDN must not be included"

assert "static/js/render/geometry_factory.js" in profile_html or "geometry_factory.js" in profile_html, "Missing geometry_factory.js include"
assert "static/js/global.js" in profile_html or "global.js" in profile_html, "Missing global.js include"

with open("static/js/global.js", "r", encoding="utf-8") as f:
    global_js = f.read()

assert "function computeRadarRadius(" in global_js, "Missing computeRadarRadius in global.js"
assert "function renderAcademicRadarSvg(" in global_js, "Missing renderAcademicRadarSvg in global.js"
assert "function renderOperationStatsGrid(" in global_js, "Missing renderOperationStatsGrid in global.js"
assert "function initProfileTranscript(" in global_js, "Missing initProfileTranscript in global.js"
assert "btnToggleTranscriptView" in global_js, "Missing toggle button wiring in global.js"
assert "mathinik_career_analytics" in global_js, "Missing career analytics reference in global.js"

with open("static/css/global.css", "r", encoding="utf-8") as f:
    global_css = f.read()

assert ".badge-honor-roll" in global_css, "Missing badge-honor-roll in global.css"
assert ".badge-remediation" in global_css, "Missing badge-remediation in global.css"

print("ALL P33 TRANSCRIPT RADAR TEMPLATE AND INTEGRATION TESTS PASSED!")
