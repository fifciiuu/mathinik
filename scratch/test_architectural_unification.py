import os
import subprocess
import sys

node_code = """
const EventBus = require('./static/js/core/event_bus.js');
const bus = new EventBus();

let received = [];
const unsub = bus.on('COMBAT_LOG', (payload) => {
  received.push(payload);
});

bus.emit('COMBAT_LOG', { text: 'Test event 1' });
bus.emit('COMBAT_LOG', { text: 'Test event 2' });

if (received.length !== 2 || received[0].text !== 'Test event 1') {
  console.error('EventBus emit/on failed');
  process.exit(1);
}

unsub();
bus.emit('COMBAT_LOG', { text: 'Test event 3' });
if (received.length !== 2) {
  console.error('EventBus unsubscribe failed');
  process.exit(1);
}

const replayed = bus.replayRecent('COMBAT_LOG');
if (replayed.length !== 3) {
  console.error('EventBus ring buffer replay failed: ' + replayed.length);
  process.exit(1);
}

console.log('EVENTBUS VERIFIED: PubSub, Unsubscribe, & Ring Buffer Replay.');
"""

res = subprocess.run(["node", "-e", node_code], capture_output=True, text=True)
if res.returncode != 0:
    print("FAILED:", res.stderr or res.stdout)
    sys.exit(1)
print(res.stdout.strip())

base_css = open("static/css/tokens.css", encoding="utf-8").read()
hash_char = chr(35)
if "--z-arena-overlay" not in base_css or "--accent-primary" not in base_css:
    print("FAILED: tokens.css missing canonical tokens")
    sys.exit(1)

comp_css = open("static/css/components.css", encoding="utf-8").read()
if ".cinematic-curtain" not in comp_css or ".arena-overlay-layer" not in comp_css:
    print("FAILED: components.css missing required classes")
    sys.exit(1)

battle_html = open("templates/battle.html", encoding="utf-8").read()
overlay_id = hash_char + "arenaOverlayLayer"
if "id=\"arenaOverlayLayer\"" not in battle_html:
    print("FAILED: arenaOverlayLayer not mounted in battle.html")
    sys.exit(1)

global_js = open("static/js/global.js", encoding="utf-8").read()
required_facades = [
    "CombatLogController",
    "TimelineController",
    "StatusTrayController",
    "ModalManager",
    "IntelInspector"
]
for rf in required_facades:
    if rf not in global_js:
        print(f"FAILED: global.js missing UI facade reference: {rf}")
        sys.exit(1)

print("ARCHITECTURAL UNIFICATION VERIFIED: Tokens, Components, EventBus, Overlay Layer, & UI Facades.")
