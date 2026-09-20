import re
import sys
import os
import subprocess
import json

def test_majors_catalog():
    path = os.path.join("static", "js", "data", "majors_catalog.js")
    assert os.path.exists(path), f"File {path} does not exist"
    
    node_script = """
    const { MAJORS_CATALOG, DISCIPLINES_ORDER } = require('./static/js/data/majors_catalog.js');
    const majors = Object.values(MAJORS_CATALOG);
    const order = DISCIPLINES_ORDER;
    const ranged = majors.filter(m => m.combatType === 'RANGED');
    const melee = majors.filter(m => m.combatType === 'MELEE');
    const hybrid = majors.filter(m => m.combatType === 'HYBRID');
    console.log(JSON.stringify({
        total: majors.length,
        orderTotal: order.length,
        order: order,
        rangedCount: ranged.length,
        meleeCount: melee.length,
        hybridCount: hybrid.length,
        firstMajor: order[0],
        cramName: MAJORS_CATALOG.CRAM.name,
        law: MAJORS_CATALOG.LAW,
        pharm: MAJORS_CATALOG.PHARM,
        genetics: MAJORS_CATALOG.GENETICS
    }));
    """
    proc = subprocess.run(["node", "-e", node_script], capture_output=True, text=True, encoding="utf-8", check=True)
    data = json.loads(proc.stdout)
    
    assert data["total"] == 30, f"Expected 30 majors, got {data['total']}"
    assert data["orderTotal"] == 30, f"Expected 30 in DISCIPLINES_ORDER, got {data['orderTotal']}"
    assert data["rangedCount"] == 10, f"Expected 10 ranged, got {data['rangedCount']}"
    assert data["meleeCount"] == 10, f"Expected 10 melee, got {data['meleeCount']}"
    assert data["hybridCount"] == 10, f"Expected 10 hybrid, got {data['hybridCount']}"
    assert data["firstMajor"] == "CRAM", f"Expected CRAM as first major, got {data['firstMajor']}"
    assert data["cramName"] == "Crammer", f"Expected Crammer display moniker, got {data['cramName']}"
    
    law = data["law"]
    assert law["combatType"] == "MELEE" and law["hp"] == 115 and law["def"] == 6 and law["res"] == 4
    
    pharm = data["pharm"]
    assert pharm["combatType"] == "RANGED" and pharm["hp"] == 90 and pharm["pen"] == 8 and pharm["res"] == 4
    
    genetics = data["genetics"]
    assert genetics["combatType"] == "HYBRID" and genetics["hp"] == 100 and genetics["atk"] == 18 and genetics["def"] == 4 and genetics["res"] == 4 and genetics["pen"] == 6

def test_backend_sync():
    with open("app.py", "r", encoding="utf-8") as f:
        app_code = f.read()
    assert ("'CRAM'" in app_code or '"CRAM"' in app_code) and ("'LAW'" in app_code or '"LAW"' in app_code)
    assert 'VALID_MAJORS = [' in app_code
    valid_majors_match = re.search(r"VALID_MAJORS\s*=\s*\[(.*?)\]", app_code, re.DOTALL)
    assert valid_majors_match
    majors_list = re.findall(r"['\"]([A-Z0-9_]+)['\"]", valid_majors_match.group(1))
    assert len(majors_list) == 30, f"Expected 30 majors in app.py VALID_MAJORS, got {len(majors_list)}"
    assert majors_list[0] == "CRAM"
    assert "LAW" in majors_list and "PHARM" in majors_list and "GENETICS" in majors_list
    assert 'major == "CRAMMER"' in app_code or 'major == \'CRAMMER\'' in app_code

    with open("db_helper.py", "r", encoding="utf-8") as f:
        db_code = f.read()
    assert "major='CRAM'" in db_code or 'major="CRAM"' in db_code
    assert 'major == "CRAMMER"' in db_code or 'major == \'CRAMMER\'' in db_code

def test_home_and_codex_templates():
    with open(os.path.join("templates", "home.html"), "r", encoding="utf-8") as f:
        home_html = f.read()
    assert 'candidate-dossier-pill' in home_html
    assert 'id="homeCandidateDiscipline"' in home_html

    with open(os.path.join("templates", "briefing.html"), "r", encoding="utf-8") as f:
        briefing_html = f.read()
    assert 'data-filter="ALL"' in briefing_html
    assert 'data-filter="RANGED"' in briefing_html
    assert 'data-filter="MELEE"' in briefing_html
    assert 'data-filter="HYBRID"' in briefing_html
    assert 'id="majorsGridContainer"' in briefing_html
    assert 'renderMajorsGrid' in briefing_html
    
    with open(os.path.join("templates", "codex.html"), "r", encoding="utf-8") as f:
        codex_html = f.read()
    assert '{ id: "RANGED", label: "RANGED" }' in codex_html
    assert '{ id: "MELEE", label: "MELEE" }' in codex_html
    assert '{ id: "HYBRID", label: "HYBRID" }' in codex_html
    assert not re.search(r'label:\s*"[A-Z]+\s*\(\d+\)"', codex_html)
    assert '"CRAM"' in codex_html
    assert '"LAW"' in codex_html
    assert '"PHARM"' in codex_html
    assert '"GENETICS"' in codex_html

def test_grid_layout_css():
    with open(os.path.join("static", "css", "global.css"), "r", encoding="utf-8") as f:
        global_css = f.read()
    assert 'repeat(5, 1fr)' in global_css

def test_combat_engine_and_safeguards():
    with open(os.path.join("static", "js", "combat_engine.js"), "r", encoding="utf-8") as f:
        ce_code = f.read()
    assert 'majorKey === "LAW"' in ce_code
    assert 'majorKey === "PHARM"' in ce_code
    assert 'majorKey === "GENETICS"' in ce_code
    assert 'isReflect: Boolean(options && options.isReflect)' in ce_code or '!(options && options.isReflect)' in ce_code
    assert '{ isReflect: true }' in ce_code
    assert 'st.type === "SEPSIS"' in ce_code
    assert 'Chemical Sepsis' in ce_code
    assert 'this.player.major === "CRAM"' in ce_code

def test_perks_and_render_catalogs():
    with open(os.path.join("static", "js", "data", "perks_catalog.js"), "r", encoding="utf-8") as f:
        perks_code = f.read()
    assert 'law_tort_liability:' in perks_code
    assert 'law_summary_judgment:' in perks_code
    assert 'law_habeas_corpus:' in perks_code
    assert 'pharm_dosage_titration:' in perks_code
    assert 'pharm_lethal_shock:' in perks_code
    assert 'pharm_clinical_mastery:' in perks_code
    assert 'genetics_crispr_splice:' in perks_code
    assert 'genetics_adaptive_codon:' in perks_code
    assert 'genetics_telomere_longevity:' in perks_code
    assert 'LAW:' in perks_code and 'PHARM:' in perks_code and 'GENETICS:' in perks_code
    assert 'CRAM:' in perks_code

    with open(os.path.join("static", "js", "render", "geometry_factory.js"), "r", encoding="utf-8") as f:
        geom_code = f.read()
    assert 'law_gavel_maul' in geom_code
    assert 'pharm_titration_pipette' in geom_code
    assert 'genetics_crispr_emitter' in geom_code
    assert 'genetics_helix_blade' in geom_code
    assert 'student_law' in geom_code
    assert 'student_pharm' in geom_code
    assert 'student_genetics' in geom_code
    assert 'SEPSIS:' in geom_code

    with open(os.path.join("static", "js", "global.js"), "r", encoding="utf-8") as f:
        global_js = f.read()
    assert '"SEPSIS"' in global_js
    assert 'student_law' in global_js
    assert 'student_pharm' in global_js
    assert 'student_genetics' in global_js

if __name__ == "__main__":
    test_majors_catalog()
    test_backend_sync()
    test_home_and_codex_templates()
    test_grid_layout_css()
    test_combat_engine_and_safeguards()
    test_perks_and_render_catalogs()
    print("ALL P30.5 DISCIPLINE TRIAD TESTS PASSED.")
