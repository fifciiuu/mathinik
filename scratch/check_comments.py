import re
import sys

files = [
    "static/js/render/geometry_factory.js",
    "static/js/audio/sfx_synth.js",
    "static/js/data/enemy_dialogue_catalog.js",
    "static/js/data/enemies_catalog.js",
    "static/js/data/discipline_lores_catalog.js",
    "templates/battle.html",
    "templates/home.html",
    "templates/codex.html",
    "templates/profile.html",
    "app.py",
    "db_helper.py",
    "schema.sql",
    "static/css/global.css",
    "static/css/battle.css",
    "static/js/combat_engine.js",
    "static/js/global.js",
    "static/js/math_engine.js",
    "static/js/settings_manager.js",
    "static/js/data/perks_catalog.js",
    "templates/base.html",
    "scratch/test_p22_math_chaining.js",
    "scratch/test_p20_5_balance_sim.js",
    "scratch/test_p22_5_combat_legibility.js",
    "scratch/test_p22_6_presentation.js",
    "scratch/test_p22_7_syllabus_matrix.js",
    "templates/leaderboard.html",
    "scratch/test_p23_leaderboard_ui.py",
    "scratch/diagnose_p23.py",
    "scratch/test_p23_2_visibility.py",
    "scratch/test_p23_3_leaderboard_polish.py",
    "scratch/test_p24_analytics.js",
    "scratch/test_p25_ghost_pacing.js",
    "scratch/test_p25_5_nav_debloat.py",
    "static/css/codex.css",
    "scratch/test_p25_6_polish.py",
    "scratch/test_p26_hotkeys.js",
    "scratch/test_p27_audio_lifecycle.js",
    "scratch/test_p28_mobile_layout.js",
    "scratch/test_p29_pfp_backend.py",
    "scratch/test_p29_5_profile_polish.py",
    "scratch/test_p30_codex_triad.py",
    "static/js/data/majors_catalog.js",
    "scratch/test_p30_5_discipline_triad.py",
    "templates/briefing.html",
    "static/css/briefing.css",
    "static/css/home.css",
    "scratch/test_p31_briefing_flow.py",
    "static/js/data/mutators_catalog.js",
    "scratch/test_p31_5_briefing_flow.py",
    "scratch/test_p32_boss_vfx.py",
    "scratch/test_p32_5_cohesion.py",
    "scratch/test_p33_radar_math.js",
    "scratch/test_p33_transcript_radar.py",
    "scratch/test_p34_ui_hardening.py",
    "scratch/test_p34_5_polish.py",
    "scratch/test_p35_polish.py",
    "scratch/test_p35_1_reconciliation.py",
    "scratch/test_p35_2_polish.py",
    "scratch/test_p35_3_polish.py",
    "scratch/test_p36_combat_engine.py",
    "static/css/leaderboard.css",
    "scratch/test_p36_2_ui_polish.py",
    "scratch/test_p36_3_dossier_polish.py",
    "scratch/test_p37_wardrobe_weapons.py",
    "scratch/test_codex_visual_overhaul.py",
    "scratch/build_discipline_lores.py",
    "scratch/test_p38_combat_theater.py",
    "scratch/test_batch_p39.js",
    "scratch/test_batch_p39_5.js",
    "scratch/test_battle_init.js",
    "static/css/tokens.css",
    "static/css/components.css",
    "static/js/core/event_bus.js",
    "static/js/core/storage_manager.js",
    "static/js/core/scene_manager.js",
    "static/js/core/input_manager.js",
    "static/js/audio/audio_director.js",
    "static/js/render/vector_registry.js",
    "static/js/render/svg_engine.js",
    "static/js/render/character_compositor.js",
    "static/js/engine/curriculum_engine.js",
    "static/js/ui/combat_log_controller.js",
    "static/js/ui/timeline_controller.js",
    "static/js/ui/status_tray_controller.js",
    "static/js/ui/modal_manager.js",
    "static/js/ui/intel_inspector.js",
    "scratch/test_schema_integrity.py",
    "scratch/test_vector_engine.py",
    "scratch/test_storage_migrations.py",
    "scratch/test_architectural_unification.py",
    "templates/debrief.html",
    "static/css/debrief.css",
    "static/js/ui/debrief_controller.js",
    "scratch/test_p41_debrief.py",
    "scratch/test_p42_account_transfer.py",
    "scratch/test_p43_account_lifecycle.py",
    "scratch/test_p44a_responsive_arena.py",
    "scratch/test_p44b_responsive_portals.py",
    "scratch/test_p45_boss_wardrobes.py",
    "scratch/test_p46_major_wardrobes.py",
    "scratch/test_p46_5_visual_depth.py",
    "scratch/test_p47_bugfixes.py",
    "scratch/test_p47_1_arena_lifecycle.py",
    "scratch/test_p48_razors_edge.py",
    "scratch/test_p47_2_combat_staging.py",
    "scratch/test_p47_3_combat_overhaul.py",
    "scratch/test_p47_4_softlocks_timers.py",
    "scratch/test_p47_5_pause_settings_drafting.py",
    "scratch/test_p47_6_rigs_codex.py",
    "templates/debug_lab.html",
    "static/css/dev/combat_lab.css",
    "static/js/controllers/arena_view_controller.js",
    "static/js/controllers/combat_ui_bridge.js",
    "static/js/dev/combat_lab_app.js",
    "scratch/test_p48_combat_lab.py",
    "scratch/test_p48_1_lab_codex.py",
    "scratch/test_p48_2_codex_briefing.py",
    "scratch/test_p48_3_sprites_governor.py",
    "scratch/test_p48_4_runtime_pinnacle.py",
    "scratch/test_p48_5_debrief_persistence.py",
]

total_comments = 0
for f in files:
    content = open(f, encoding="utf-8").read()
    if f.endswith(".html"):
        comments = re.findall(r"<!--[\s\S]*?-->|//.*|/\*[\s\S]*?\*/", content)
    elif f.endswith(".py"):
        comments = re.findall(r"#.*|//.*|/\*[\s\S]*?\*/", content)
    elif f.endswith(".sql"):
        comments = re.findall(r"--.*|/\*[\s\S]*?\*/", content)
    else:
        comments = re.findall(r"//.*|/\*[\s\S]*?\*/", content)
    total_comments += len(comments)
    print(f"{f}: {len(comments)} comments")
    if len(comments) > 0:
        for c in comments[:5]:
            print(f"  Found comment: {c[:80]}")

if total_comments == 0:
    print("\nSUCCESS: All files strictly contain 0 comments.")
    sys.exit(0)
else:
    print(f"\nFAILURE: Found {total_comments} comments.")
    sys.exit(1)
