import unittest
import os
import sys
import re

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from app import app, PVP_ROOMS

class TestP53CollegiateDuel(unittest.TestCase):
    def setUp(self):
        self.app = app
        self.app.config['TESTING'] = True
        self.client = self.app.test_client()

    def test_01_pvp_spa_route(self):
        response = self.client.get('/pvp?role=host&room=CHAMBER-8F2A')
        self.assertEqual(response.status_code, 200)
        html = response.get_data(as_text=True)
        self.assertIn('pvpStageContainer', html)
        self.assertIn('pvpStageWAITING', html)
        self.assertIn('pvpStageFACEOFF', html)
        self.assertIn('pvpStageDRAFT', html)
        self.assertIn('pvpStageCOMBAT', html)
        self.assertIn('pvpStageDEBRIEF', html)
        self.assertIn('btnPvpLaunchDuel', html)
        self.assertIn('pvp_controller.js', html)

    def test_02_beacon_discovery_endpoint(self):
        response = self.client.get('/api/pvp/beacon')
        self.assertEqual(response.status_code, 200)
        data = response.get_json()
        self.assertEqual(data.get('status'), 'ONLINE')
        self.assertEqual(data.get('app'), 'MATHINIK')
        self.assertTrue('active_chambers' in data)

    def test_03_rooms_and_anticheat_revocation(self):
        create_res = self.client.post('/api/pvp/rooms', json={
            'room_id': 'CHAMBER-TEST',
            'room_name': 'Test Chamber',
            'solve_clock': 12.0
        })
        self.assertEqual(create_res.status_code, 200)

        join_res = self.client.post('/api/pvp/room/CHAMBER-TEST', json={
            'action': 'join',
            'guest': {'name': 'GuestScholar', 'ready': False}
        })
        self.assertEqual(join_res.status_code, 200)

        ready_res = self.client.post('/api/pvp/room/CHAMBER-TEST', json={
            'action': 'ready_toggle'
        })
        self.assertEqual(ready_res.status_code, 200)
        self.assertTrue(ready_res.get_json()['room']['guest']['ready'])

        tamper_res = self.client.post('/api/pvp/room/CHAMBER-TEST', json={
            'action': 'update_settings',
            'solve_clock': 8.0
        })
        self.assertEqual(tamper_res.status_code, 200)
        self.assertFalse(tamper_res.get_json()['room']['guest']['ready'])

    def test_04_homepage_bifurcation(self):
        response = self.client.get('/')
        self.assertEqual(response.status_code, 200)
        html = response.get_data(as_text=True)
        self.assertIn('cardPvpLobby', html)
        self.assertIn('COLLEGIATE DUEL (LAN PVP)', html)
        self.assertIn('btnPvpHost', html)
        self.assertIn('btnPvpJoin', html)
        self.assertIn('modalPvpHost', html)
        self.assertIn('modalPvpJoin', html)
        self.assertIn('cardModeSelection', html)
        self.assertIn('cardLastRunDebrief', html)
        self.assertIn('btnReportBriefing', html)

    def test_05_pvp_controller_invariants(self):
        js_path = os.path.join('static', 'js', 'controllers', 'pvp_controller.js')
        with open(js_path, 'r', encoding='utf-8') as f:
            code = f.read()
        self.assertIn('p2Shield = 10', code)
        self.assertIn('graceMs = isMobile ? 150 : 0', code)
        self.assertIn('isGuestReady = false', code)
        self.assertIn('WAITING', code)
        self.assertIn('FACEOFF', code)
        self.assertIn('DRAFT', code)
        self.assertIn('COMBAT', code)
        self.assertIn('DEBRIEF', code)

    def test_06_zero_comments_in_pvp_files(self):
        files_to_check = [
            os.path.join('static', 'css', 'pvp.css'),
            os.path.join('static', 'js', 'controllers', 'pvp_controller.js'),
            os.path.join('templates', 'pvp.html'),
            os.path.join('scratch', 'test_p53_collegiate_duel.py')
        ]
        c_slash = chr(47) + chr(47)
        c_star_start = chr(47) + chr(42)
        c_star_end = chr(42) + chr(47)
        c_html_start = chr(60) + chr(33) + chr(45) + chr(45)
        c_html_end = chr(45) + chr(45) + chr(62)
        base_pattern = rf'{re.escape(c_html_start)}[\s\S]*?{re.escape(c_html_end)}|{re.escape(c_slash)}.*|{re.escape(c_star_start)}[\s\S]*?{re.escape(c_star_end)}'
        for fpath in files_to_check:
            with open(fpath, 'r', encoding='utf-8') as f:
                content = f.read()
            pattern = rf'\x23.*|' + base_pattern if fpath.endswith('.py') else base_pattern
            comments = re.findall(pattern, content)
            self.assertEqual(len(comments), 0, f"Found comments in {fpath}: {comments}")

if __name__ == '__main__':
    unittest.main()
