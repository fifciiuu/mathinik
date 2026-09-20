import re
import sys

def test_p32_boss_vfx():
    ec_content = open("static/js/data/enemies_catalog.js", encoding="utf-8").read()
    
    assert "boss_einstein" in ec_content
    assert "Tensor Pierce" in ec_content
    assert "Brownian Flurry" in ec_content
    assert "Relativistic Distortion" in ec_content
    assert "General Metric Collapse" in ec_content
    
    assert "boss_turing" in ec_content
    assert "Bitwise Shift" in ec_content
    assert "Register Overwrite" in ec_content
    assert "Parity Check" in ec_content
    assert "Halting State Cascade" in ec_content

    assert re.search(
        r"0\.05,\s*0\.05,\s*0\.05,\s*0\.05,\s*0\.05,\s*0\.05,\s*0\.05,\s*0\.05,\s*0\.05,\s*0\.55",
        ec_content,
    )

    ce_content = open("static/js/combat_engine.js", encoding="utf-8").read()
    assert "this.onImpact = options.onImpact" in ce_content
    assert "triggerImpactSync(payload" in ce_content
    assert "this.onImpact(payload)" in ce_content
    assert "this.notifyState()" in ce_content
    assert "isDotTick: true" in ce_content
    assert "isHeal: true" in ce_content

    sfx_content = open("static/js/audio/sfx_synth.js", encoding="utf-8").read()
    for method in [
        "playSubBassDrone",
        "playDigitalGlitch",
        "playMetricImplosion",
        "playClockTicks",
        "playTensorPierce",
        "playRelativisticDistortion",
        "playBrownianFlurry",
        "playSingularityPulse",
        "playSingularityDetonation",
        "playBitwiseShift",
        "playRegisterOverwrite",
        "playParityCheck",
        "playClockAcceleration",
        "playGlitchBurst",
        "playKernelPanic",
    ]:
        assert f"{method}(" in sfx_content
    assert "exponentialRampToValueAtTime(0.0001" in sfx_content

    geom_content = open("static/js/render/geometry_factory.js", encoding="utf-8").read()
    for method in [
        "renderTensorPierceSvg",
        "renderRelativisticDistortionSvg",
        "renderBrownianShearSvg",
        "renderSingularityAccretionSvg",
        "renderBitwiseScanlineSvg",
        "renderRegisterOverwriteSvg",
        "renderParityCheckReticleSvg",
        "renderHexTilesClusterSvg",
        "renderHexMemoryDumpSvg",
    ]:
        assert f"static {method}(" in geom_content

    css_content = open("static/css/battle.css", encoding="utf-8").read()
    assert "transition: width 0.08s ease-out;" in css_content
    assert "transition: width 0.4s ease-out 0.3s;" in css_content
    assert ".boss-ultimate-overlay" in css_content
    assert "position: absolute;" in css_content
    assert "overflow: hidden;" in css_content
    assert ".anim-off" in css_content
    assert ".vfx-off" in css_content

    global_content = open("static/js/global.js", encoding="utf-8").read()
    assert "onImpact: handlePointOfImpactSync" in global_content
    assert "function handlePointOfImpactSync" in global_content
    assert "isEinsteinBoss" in global_content
    assert "isTuringBoss" in global_content

    print("ALL P32 BOSS VFX & POI SYNC TESTS PASSED!")

if __name__ == "__main__":
    test_p32_boss_vfx()
