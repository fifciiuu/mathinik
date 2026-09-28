import os
import subprocess
import sys
import unittest

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app import app
import db_helper

class TestP41Debrief(unittest.TestCase):
    def setUp(self):
        app.config["TESTING"] = True
        self.client = app.test_client()
        db_helper.init_db()

    def test_debrief_route_status_code(self):
        response = self.client.get("/debrief")
        self.assertEqual(response.status_code, 200)
        self.assertIn(b"ACADEMIC EVALUATION DOSSIER", response.data)

    def test_debrief_template_elements(self):
        h = chr(35)
        with open("templates/debrief.html", encoding="utf-8") as f:
            html = f.read()
        self.assertIn("id=\"modalAcademicTranscript\"", html)
        self.assertIn("id=\"radarChartContainer\"", html)
        self.assertIn("id=\"splitSummaryGrid\"", html)
        self.assertIn("id=\"syllabusGrid\"", html)
        self.assertIn("id=\"btnDebriefRestart\"", html)
        self.assertIn("id=\"btnDebriefHome\"", html)
        self.assertIn("cinematic-curtain active", html)

    def test_battle_template_compact_modal(self):
        with open("templates/battle.html", encoding="utf-8") as f:
            html = f.read()
        self.assertIn("id=\"compactEndModal\"", html)
        self.assertIn("id=\"btnCompactExamineDebrief\"", html)
        self.assertIn("id=\"btnCompactContinueEndless\"", html)
        self.assertIn("id=\"battleCurtain\"", html)
        self.assertNotIn("id=\"defeatModal\"", html)
        self.assertNotIn("id=\"graduateModal\"", html)

    def test_debrief_css_rules(self):
        with open("static/css/debrief.css", encoding="utf-8") as f:
            css = f.read()
        self.assertIn("100dvh", css)
        self.assertIn("--accent-cyan", css)
        self.assertIn("@media (max-width: 860px)", css)
        self.assertIn(".transcript-operations-grid", css)

    def test_node_headless_debrief_controller(self):
        node_script = """
        const DebriefController = require('./static/js/ui/debrief_controller.js');
        const StorageManager = require('./static/js/core/storage_manager.js');

        if (typeof DebriefController.init !== 'function') {
          console.error('DebriefController.init missing');
          process.exit(1);
        }
        if (typeof StorageManager.getLastRun !== 'function') {
          console.error('StorageManager.getLastRun missing');
          process.exit(1);
        }
        if (typeof StorageManager.recordRun !== 'function') {
          console.error('StorageManager.recordRun missing');
          process.exit(1);
        }
        console.log('DEBRIEF CONTROLLER & STORAGE INTERFACES VERIFIED');
        """
        res = subprocess.run(["node", "-e", node_script], capture_output=True, text=True)
        self.assertEqual(res.returncode, 0, res.stderr or res.stdout)
        self.assertIn("DEBRIEF CONTROLLER & STORAGE INTERFACES VERIFIED", res.stdout)

if __name__ == "__main__":
    unittest.main()
