import re
import json
import subprocess

with open("static/js/combat_engine.js", encoding="utf-8") as f:
    engine_code = f.read()

ow_match = re.search(r"overworldRoundRoster\s*=\s*\[(.*?)\];", engine_code, re.DOTALL)
assert ow_match, "overworldRoundRoster not found in combat_engine.js"
ow_active = [x.strip().strip('"').strip("'") for x in ow_match.group(1).split(",") if x.strip()]
assert len(ow_active) == 30, f"Expected 30 active Overworld enemies, got {len(ow_active)}"

nc_match = re.search(r"nethercoreRoundRoster\s*=\s*\[(.*?)\];", engine_code, re.DOTALL)
assert nc_match, "nethercoreRoundRoster not found in combat_engine.js"
nc_active = [x.strip().strip('"').strip("'") for x in nc_match.group(1).split(",") if x.strip()]
assert len(nc_active) == 30, f"Expected 30 active Nethercore enemies, got {len(nc_active)}"

with open("templates/codex.html", encoding="utf-8") as f:
    codex_code = f.read()

orphans = ["pop_quiz_terror", "robot_ta", "department_chair", "thesis_panelist"]
for orphan_id in orphans:
    assert orphan_id not in codex_code, f"Orphan {orphan_id} still found in templates/codex.html"

with open("static/js/data/enemies_catalog.js", encoding="utf-8") as f:
    catalog_code = f.read()

for orphan_id in orphans:
    assert orphan_id not in catalog_code, f"Orphan {orphan_id} still found in static/js/data/enemies_catalog.js"

node_code = """
const fs = require('fs');
const catalog = require('./static/js/data/enemies_catalog.js');
const catalogEntries = Object.values(catalog);
const owCatalog = catalogEntries.filter(e => e.realm === 'OVERWORLD');
const ncCatalog = catalogEntries.filter(e => e.realm === 'NETHERCORE');

const codexHtml = fs.readFileSync('./templates/codex.html', 'utf8');
const titansMatch = codexHtml.match(/const TITANS_ORDER = (\\[[\\s\\S]*?\\]);/);
const titans = eval(titansMatch[1]);
const owTitans = titans.filter(t => t.realm === 'OVERWORLD');
const ncTitans = titans.filter(t => t.realm === 'NETHERCORE');

const loreMatch = codexHtml.match(/const TITAN_LORE = (\\{[\\s\\S]*?\\});/);
const lore = eval('(' + loreMatch[1] + ')');
const loreKeys = Object.keys(lore);

console.log(JSON.stringify({
    catalogTotal: catalogEntries.length,
    catalogOW: owCatalog.length,
    catalogNC: ncCatalog.length,
    titansTotal: titans.length,
    titansOW: owTitans.length,
    titansNC: ncTitans.length,
    firstTitanId: titans[0].id,
    owTitansList: owTitans.map(t => ({ id: t.id, round: t.round })),
    ncTitansList: ncTitans.map(t => ({ id: t.id, round: t.round })),
    loreTotal: loreKeys.length,
    missingLoreOW: owTitans.filter(t => !lore[t.id]).map(t => t.id),
    missingLoreNC: ncTitans.filter(t => !lore[t.id]).map(t => t.id)
}));
"""

node_eval = subprocess.run(
    ["node", "-e", node_code],
    capture_output=True,
    text=True,
    check=True
)

data = json.loads(node_eval.stdout)

assert data["catalogTotal"] == 60, f"Expected 60 enemies in catalog, got {data['catalogTotal']}"
assert data["catalogOW"] == 30, f"Expected 30 Overworld in catalog, got {data['catalogOW']}"
assert data["catalogNC"] == 30, f"Expected 30 Nethercore in catalog, got {data['catalogNC']}"

assert data["titansTotal"] == 60, f"Expected 60 in TITANS_ORDER, got {data['titansTotal']}"
assert data["titansOW"] == 30, f"Expected 30 Overworld in TITANS_ORDER, got {data['titansOW']}"
assert data["titansNC"] == 30, f"Expected 30 Nethercore in TITANS_ORDER, got {data['titansNC']}"
assert data["firstTitanId"] == "slacker_jock", f"Expected default index 0 titan to be slacker_jock, got {data['firstTitanId']}"

for i, active_id in enumerate(ow_active):
    titan_entry = data["owTitansList"][i]
    assert titan_entry["id"] == active_id, f"Overworld round {i+1} mismatch: expected {active_id}, got {titan_entry['id']}"
    assert titan_entry["round"] == i + 1, f"Overworld round number mismatch at index {i}: expected {i+1}, got {titan_entry['round']}"

for i, active_id in enumerate(nc_active):
    titan_entry = data["ncTitansList"][i]
    assert titan_entry["id"] == active_id, f"Nethercore round {i+1} mismatch: expected {active_id}, got {titan_entry['id']}"
    assert titan_entry["round"] == i + 1, f"Nethercore round number mismatch at index {i}: expected {i+1}, got {titan_entry['round']}"

assert data["loreTotal"] == 60, f"Expected 60 TITAN_LORE entries, got {data['loreTotal']}"
assert len(data["missingLoreOW"]) == 0, f"Missing lore for Overworld titans: {data['missingLoreOW']}"
assert len(data["missingLoreNC"]) == 0, f"Missing lore for Nethercore titans: {data['missingLoreNC']}"

print("ALL P30 CODEX TRIAD & 30/30 PARITY VERIFICATIONS PASSED!")
