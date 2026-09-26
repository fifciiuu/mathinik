import os
import re
import subprocess
import sys

def test_majors_catalog_demographics():
    with open("static/js/data/majors_catalog.js", "r", encoding="utf-8") as f:
        content = f.read()

    majors = re.findall(r'gender:\s*"([^"]+)"', content)
    male_count = sum(1 for g in majors if g == "MALE")
    female_count = sum(1 for g in majors if g == "FEMALE")

    assert len(majors) == 30, f"Expected 30 majors, found {len(majors)}"
    assert male_count == 15, f"Expected 15 MALE majors, found {male_count}"
    assert female_count == 15, f"Expected 15 FEMALE majors, found {female_count}"

def test_enemies_catalog_demographics():
    with open("static/js/data/enemies_catalog.js", "r", encoding="utf-8") as f:
        content = f.read()

    common_matches = re.findall(r'(?:miniboss|tier|pinnacle):\s*[^,]+,\s*gender:\s*"([^"]+)"', content)
    if len(common_matches) < 48:
        all_enemies = re.findall(r'id:\s*"([^"]+)"[\s\S]*?gender:\s*"([^"]+)"', content)
        bosses = [g for i, g in all_enemies if i.startswith("boss_")]
        commons = [g for i, g in all_enemies if not i.startswith("boss_")]
    else:
        commons = common_matches

    assert len(bosses) == 12, f"Expected 12 bosses, found {len(bosses)}"
    assert len(commons) == 48, f"Expected 48 common/elite enemies, found {len(commons)}"

    c_male = sum(1 for g in commons if g == "MALE")
    c_female = sum(1 for g in commons if g == "FEMALE")
    c_synth = sum(1 for g in commons if g == "SYNTHETIC")

    assert c_male == 16, f"Expected 16 common MALE, found {c_male}"
    assert c_female == 16, f"Expected 16 common FEMALE, found {c_female}"
    assert c_synth == 16, f"Expected 16 common SYNTHETIC, found {c_synth}"

    b_female = sum(1 for g in bosses if g == "FEMALE")
    b_male = sum(1 for g in bosses if g == "MALE")
    assert b_female == 1, f"Expected 1 female boss (Lovelace), found {b_female}"
    assert b_male == 11, f"Expected 11 male bosses, found {b_male}"

def test_bottom_dock_damage_badges():
    hash_ch = chr(35)
    with open("templates/briefing.html", "r", encoding="utf-8") as f:
        b_html = f.read()

    assert f'id="dockDmgBadge"' in b_html, "dockDmgBadge container missing"
    assert "badge-capsule" in b_html, "badge-capsule missing in briefing.html"
    assert "dTypes.forEach" in b_html, "dTypes loop missing in updateBottomDock"
    assert "badge-dmg-physical" in b_html, "badge-dmg-physical missing"
    assert "badge-dmg-magic" in b_html, "badge-dmg-magic missing"
    assert "badge-dmg-true" in b_html, "badge-dmg-true missing"

    with open("static/css/briefing.css", "r", encoding="utf-8") as f:
        b_css = f.read()

    white_hex = f"{hash_ch}ffffff"
    assert ".badge-dmg-true" in b_css, ".badge-dmg-true rule missing in briefing.css"
    assert white_hex in b_css, f"True damage white hex {white_hex} missing in briefing.css"
    assert ".dock-dmg-badges-wrap" in b_css, ".dock-dmg-badges-wrap rule missing in briefing.css"

    with open("static/css/global.css", "r", encoding="utf-8") as f:
        g_css = f.read()

    assert ".badge-capsule" in g_css, ".badge-capsule rule missing in global.css"
    assert "border-radius: 9999px" in g_css, "Pill border-radius missing in global.css"

def test_geometry_factory_weapons_and_wardrobes():
    with open("static/js/render/geometry_factory.js", "r", encoding="utf-8") as f:
        gf = f.read()

    assert "char-wand-crystal" not in gf, "Hardcoded char-wand-crystal must be removed"
    assert "GeometryFactory.FALLBACK_MAJOR_GENDER" in gf, "FALLBACK_MAJOR_GENDER missing"
    assert "GeometryFactory.FALLBACK_ENEMY_GENDER" in gf, "FALLBACK_ENEMY_GENDER missing"
    assert "GeometryFactory.FALLBACK_ENEMY_COMBAT_CLASS" in gf, "FALLBACK_ENEMY_COMBAT_CLASS missing"

    bosses = [
        "pythagoras", "newton", "lovelace", "tesla", "babbage",
        "euler", "descartes", "gauss", "neumann", "shannon"
    ]
    for b in bosses:
        assert f'cleanWKey.includes("{b}")' in gf or f'characterKey.includes("{b}")' in gf, f"Boss {b} weapon/styling missing"

    archetypes = [
        "slacker_jock", "stressed_crammer", "freshman", "scalper",
        "gatekeeper", "red_pen", "bell_curve", "grader", "lecturer", "euclidean"
    ]
    for a in archetypes:
        assert f'cleanWKey.includes("{a}")' in gf or f'characterKey.includes("{a}")' in gf, f"Archetype {a} weapon/styling missing"

    node_cmd = [
        "node", "-e",
        """
        const GF = require('./static/js/render/geometry_factory.js');
        const cs = GF.renderHumanoidCharacter('student_cs', 100, 'player');
        const cram = GF.renderHumanoidCharacter('student_crammer', 100, 'player');
        const synth = GF.renderHumanoidCharacter('deans_list_enforcer', 100, 'enemy');
        const jock = GF.renderHumanoidCharacter('slacker_jock', 100, 'enemy');
        const pyth = GF.renderHumanoidCharacter('boss_pythagoras', 100, 'enemy');

        if (!cs.includes('39 66 Z')) process.exit(1);
        if (!cram.includes('37 86 Z')) process.exit(2);
        if (!synth.includes('103')) process.exit(3);
        if (!jock.includes('cbd5e1')) process.exit(4);
        if (!pyth.includes('86,46 104,46 86,64')) process.exit(5);

        const wRanged = GF.getWeaponSvg('unknown_mob', { combatClass: 'RANGED' });
        if (!wRanged.includes('ef4444')) process.exit(6);

        const wHybrid = GF.getWeaponSvg('unknown_mob', { combatClass: 'HYBRID' });
        if (!wHybrid.includes('a855f7')) process.exit(7);

        const wMelee = GF.getWeaponSvg('unknown_mob', { combatClass: 'MELEE' });
        if (!wMelee.includes('64748b')) process.exit(8);

        console.log('NODE_OK');
        """
    ]
    res = subprocess.run(node_cmd, capture_output=True, text=True)
    assert res.returncode == 0 and "NODE_OK" in res.stdout, f"Node verification failed: {res.stderr}"

if __name__ == "__main__":
    test_majors_catalog_demographics()
    test_enemies_catalog_demographics()
    test_bottom_dock_damage_badges()
    test_geometry_factory_weapons_and_wardrobes()
    print("ALL BATCH P37 WARDROBE AND WEAPON TESTS PASSED SUCCESSFULLY!")
