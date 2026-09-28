import subprocess
import sys

node_code = """
const VR = require('./static/js/render/vector_registry.js');
const CC = require('./static/js/render/character_compositor.js');
const { SvgEngine, defaultSvgEngine } = require('./static/js/render/svg_engine.js');

if (!VR.STATUS_SVGS || Object.keys(VR.STATUS_SVGS).length < 25) {
  console.error('VectorRegistry STATUS_SVGS incomplete: ' + Object.keys(VR.STATUS_SVGS || {}).length);
  process.exit(1);
}

const burnSvg = VR.getStatusSvg('BURN', 24);
if (!burnSvg || !burnSvg.includes('viewBox="0 0 24 24"')) {
  console.error('VectorRegistry getStatusSvg failed');
  process.exit(1);
}

const emblemPath = VR.getEmblemPath('PENCIL', 32);
if (!emblemPath || !emblemPath.includes('path d=')) {
  console.error('VectorRegistry getEmblemPath failed');
  process.exit(1);
}

if (!CC.FALLBACK_MAJOR_GENDER || !CC.FALLBACK_ENEMY_GENDER || !CC.FALLBACK_ENEMY_COMBAT_CLASS) {
  console.error('CharacterCompositor fallback maps missing');
  process.exit(1);
}

const csGender = CC.resolveGender('student_cs', 'player');
if (csGender !== 'MALE') {
  console.error('CharacterCompositor resolveGender failed: ' + csGender);
  process.exit(1);
}

const medGender = CC.resolveGender('student_med', 'player');
if (medGender !== 'FEMALE') {
  console.error('CharacterCompositor resolveGender med failed: ' + medGender);
  process.exit(1);
}

const charSvg = CC.render('student_cs', 100, 'player');
if (!charSvg || !charSvg.includes('<svg')) {
  console.error('CharacterCompositor render failed');
  process.exit(1);
}

const engine = new SvgEngine(3);
let genCount = 0;
const gen = () => { genCount++; return '<svg><circle/></svg>'; };

const res1 = engine.compile('k1', gen);
const res2 = engine.compile('k1', gen);
if (res1 !== res2 || genCount !== 1) {
  console.error('SvgEngine cache hit failed');
  process.exit(1);
}

engine.compile('k2', gen);
engine.compile('k3', gen);
engine.compile('k4', gen);

if (engine.stringCache.has('k1')) {
  console.error('SvgEngine LRU eviction failed');
  process.exit(1);
}

console.log('VECTOR ENGINE VERIFIED: VectorRegistry, CharacterCompositor & SvgEngine LRU Cache.');
"""

res = subprocess.run(["node", "-e", node_code], capture_output=True, text=True)
if res.returncode != 0:
    print("FAILED:", res.stderr or res.stdout)
    sys.exit(1)
print(res.stdout.strip())
