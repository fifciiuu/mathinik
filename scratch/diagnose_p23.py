import os
import sys
import re

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

import app as flask_app

def diagnose():
    base_path = os.path.join(os.path.dirname(__file__), "..", "templates", "base.html")
    with open(base_path, "r", encoding="utf-8") as f:
        base_content = f.read()

    blocks_in_base = re.findall(r"{%\s*block\s+([a-zA-Z0-9_]+)\s*%}", base_content)
    print("Blocks found in base.html:", blocks_in_base)
    print("Has extra_css block:", "extra_css" in blocks_in_base)

    client = flask_app.app.test_client()
    res = client.get("/leaderboard?board=standard&difficulty=medium")
    print("Status code:", res.status_code)
    html = res.get_data(as_text=True)

    print("Rendered HTML length:", len(html))
    print("Is <style> in head:", "<style>" in html and html.find("<style>") < html.find("</head>"))

    div_open = len(re.findall(r"<div\b", html))
    div_close = len(re.findall(r"</div>", html))
    print("Div tags:", div_open, "opened,", div_close, "closed")

    svg_open = len(re.findall(r"<svg\b", html))
    svg_close = len(re.findall(r"</svg>", html))
    print("Svg tags:", svg_open, "opened,", svg_close, "closed")

    style_open = len(re.findall(r"<style\b", html))
    style_close = len(re.findall(r"</style>", html))
    print("Style tags:", style_open, "opened,", style_close, "closed")

    print("Has realm-bg:", "realm-bg" in html)
    print("Has main-content:", "main-content" in html)
    print("Has leaderboard-view-container:", "leaderboard-view-container" in html)

    leaderboard_path = os.path.join(os.path.dirname(__file__), "..", "templates", "leaderboard.html")
    with open(leaderboard_path, "r", encoding="utf-8") as f:
        lb_content = f.read()

    print("leaderboard.html has position: relative:", "position: relative" in lb_content)
    print("leaderboard.html has z-index:", "z-index" in lb_content)

if __name__ == "__main__":
    diagnose()

