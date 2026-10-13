import os
import shutil
import re

def build_dist():
    dist_dir = os.path.abspath('dist')
    os.makedirs(dist_dir, exist_ok=True)

    static_src = os.path.abspath('static')
    static_dst = os.path.join(dist_dir, 'static')
    shutil.copytree(static_src, static_dst, dirs_exist_ok=True, ignore=shutil.ignore_patterns('uploads*'))

    templates_to_compile = {
        'home.html': 'index.html',
        'battle.html': 'battle.html',
        'briefing.html': 'briefing.html',
        'debrief.html': 'debrief.html',
        'pvp.html': 'pvp.html',
        'tutorial.html': 'tutorial.html',
        'codex.html': 'codex.html'
    }

    with open(os.path.join('templates', 'base.html'), encoding='utf-8') as f:
        base_html = f.read()

    for tmpl_name, out_name in templates_to_compile.items():
        tmpl_path = os.path.join('templates', tmpl_name)
        if not os.path.exists(tmpl_path):
            continue
        with open(tmpl_path, encoding='utf-8') as f:
            content = f.read()

        title_match = re.search(r'\{%\s*block title\s*%\}(.*?)\{%\s*endblock\s*%\}', content, re.DOTALL)
        page_title = title_match.group(1).strip() if title_match else 'MATHINIK'

        css_match = re.search(r'\{%\s*block extra_css\s*%\}(.*?)\{%\s*endblock\s*%\}', content, re.DOTALL)
        extra_css = css_match.group(1).strip() if css_match else ''

        body_match = re.search(r'\{%\s*block content\s*%\}(.*?)\{%\s*endblock\s*%\}', content, re.DOTALL)
        body_content = body_match.group(1).strip() if body_match else ''

        scripts_match = re.search(r'\{%\s*block scripts\s*%\}(.*?)\{%\s*endblock\s*%\}', content, re.DOTALL)
        extra_scripts = scripts_match.group(1).strip() if scripts_match else ''

        page_html = base_html
        page_html = re.sub(r'\{%\s*block title\s*%\}.*?\{%\s*endblock\s*%\}', page_title, page_html, flags=re.DOTALL)
        page_html = re.sub(r'\{%\s*block extra_css\s*%\}.*?\{%\s*endblock\s*%\}', extra_css, page_html, flags=re.DOTALL)
        page_html = re.sub(r'\{%\s*block content\s*%\}.*?\{%\s*endblock\s*%\}', body_content, page_html, flags=re.DOTALL)
        page_html = re.sub(r'\{%\s*block scripts\s*%\}.*?\{%\s*endblock\s*%\}', extra_scripts, page_html, flags=re.DOTALL)

        page_html = re.sub(r"\{\{\s*url_for\('static',\s*filename='(.*?)'\)\s*\}\}", r'static/\1', page_html)
        page_html = re.sub(r"\{\{\s*major\s*(?:or\s*'[^']*')?\s*\}\}", 'CRAM', page_html)
        page_html = re.sub(r"\{\{\s*realm\s*(?:or\s*'[^']*')?\s*\}\}", 'OVERWORLD', page_html)
        page_html = re.sub(r"\{\{\s*difficulty\s*(?:or\s*'[^']*')?\s*\}\}", 'medium', page_html)
        page_html = re.sub(r"\{\{\s*player_name\s*(?:or\s*'[^']*')?\s*\}\}", 'Candidate', page_html)
        page_html = re.sub(r"\{%\s*if\s+is_dev\s*%\}.*?\{%\s*endif\s*%\}", '', page_html, flags=re.DOTALL)
        page_html = re.sub(r"\{%.*?%\}", '', page_html)
        page_html = re.sub(r"\{\{.*?\}\}", '', page_html)

        out_path = os.path.join(dist_dir, out_name)
        with open(out_path, 'w', encoding='utf-8') as f:
            f.write(page_html)

    return dist_dir

if __name__ == '__main__':
    d = build_dist()
    print('Static dist built successfully in:', d)
