import os
import unittest
import sqlite3
import re
from werkzeug.security import check_password_hash
import db_helper
from app import app, FAILED_TRANSFER_ATTEMPTS

class TestBatchP42AccountTransfer(unittest.TestCase):
    def setUp(self):
        app.config['TESTING'] = True
        self.client = app.test_client()
        FAILED_TRANSFER_ATTEMPTS.clear()
        conn = db_helper.get_connection()
        try:
            conn.execute("DELETE FROM run_history")
            conn.execute("DELETE FROM players")
            conn.commit()
        finally:
            conn.close()

    def tearDown(self):
        FAILED_TRANSFER_ATTEMPTS.clear()

    def test_anonymous_visits_zero_db_allocation(self):
        routes = ['/', '/briefing', '/profile', '/battle']
        for r in routes:
            resp = self.client.get(r)
            self.assertEqual(resp.status_code, 200)

        conn = db_helper.get_connection()
        try:
            cursor = conn.cursor()
            cursor.execute("SELECT COUNT(*) FROM players")
            count = cursor.fetchone()[0]
            self.assertEqual(count, 0)
        finally:
            conn.close()

    def test_provisional_profile_and_run_zero_db_allocation(self):
        resp_prof = self.client.post('/api/profile/update', json={'name': 'ProvisionalGhost', 'major': 'CS'})
        self.assertEqual(resp_prof.status_code, 200)
        data_prof = resp_prof.get_json()
        self.assertTrue(data_prof.get('provisional'))

        resp_run = self.client.post('/api/run/record', json={
            'realm': 'OVERWORLD',
            'round_reached': 5,
            'max_combo': 10,
            'fast_solves': 3,
            'total_solves': 5,
            'outcome': 'DEFEAT'
        })
        self.assertEqual(resp_run.status_code, 200)
        data_run = resp_run.get_json()
        self.assertTrue(data_run.get('provisional'))

        conn = db_helper.get_connection()
        try:
            cursor = conn.cursor()
            cursor.execute("SELECT COUNT(*) FROM players")
            self.assertEqual(cursor.fetchone()[0], 0)
            cursor.execute("SELECT COUNT(*) FROM run_history")
            self.assertEqual(cursor.fetchone()[0], 0)
        finally:
            conn.close()

    def test_opt_in_matriculation_and_pin_hashing(self):
        resp_inv = self.client.post('/api/account/matriculate', json={'pin': '12'})
        self.assertEqual(resp_inv.status_code, 400)

        resp = self.client.post('/api/account/matriculate', json={
            'pin': '84920',
            'name': 'MatriculatedHero',
            'major': 'CS',
            'total_runs': 3,
            'has_victory': 1,
            'highest_round': 30
        })
        self.assertEqual(resp.status_code, 200)
        data = resp.get_json()
        self.assertTrue(data.get('success'))
        acc_num = data.get('account_number')
        stu_id = data.get('student_id')
        active_id = stu_id or acc_num
        self.assertTrue(active_id.startswith('STU-'))
        self.assertTrue(bool(re.match(r'^STU-[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{5}$', active_id)))

        conn = db_helper.get_connection()
        try:
            cursor = conn.cursor()
            cursor.execute("SELECT * FROM players WHERE student_id = ? OR account_number = ?", (active_id, active_id))
            row = cursor.fetchone()
            self.assertIsNotNone(row)
            self.assertNotEqual(row['transfer_pin_hash'], '84920')
            self.assertTrue(check_password_hash(row['transfer_pin_hash'], '84920'))
            self.assertEqual(row['total_runs'], 3)
            self.assertEqual(row['has_victory'], 1)
        finally:
            conn.close()

    def test_set_and_update_pin(self):
        mat_resp = self.client.post('/api/account/matriculate', json={'pin': '11111'})
        self.assertEqual(mat_resp.status_code, 200)
        acc_num = mat_resp.get_json().get('student_id') or mat_resp.get_json().get('account_number')

        inv_resp = self.client.post('/api/account/set-pin', json={'new_pin': '99'})
        self.assertEqual(inv_resp.status_code, 400)

        up_resp = self.client.post('/api/account/set-pin', json={'new_pin': '99999'})
        self.assertEqual(up_resp.status_code, 200)
        self.assertTrue(up_resp.get_json().get('success'))

        self.assertIsNone(db_helper.verify_account_transfer(acc_num, '11111'))
        self.assertIsNotNone(db_helper.verify_account_transfer(acc_num, '99999'))

    def test_account_transfer_and_rate_limiting(self):
        mat_resp = self.client.post('/api/account/matriculate', json={'pin': '55555', 'name': 'OriginalCandidate'})
        acc_num = mat_resp.get_json().get('student_id') or mat_resp.get_json().get('account_number')

        other_client = app.test_client()

        for _ in range(4):
            bad_resp = other_client.post('/api/account/transfer', json={'account_number': acc_num, 'pin': '00000'})
            self.assertEqual(bad_resp.status_code, 401)

        fifth_bad = other_client.post('/api/account/transfer', json={'account_number': acc_num, 'pin': '00000'})
        self.assertEqual(fifth_bad.status_code, 401)

        rate_limited_resp = other_client.post('/api/account/transfer', json={'account_number': acc_num, 'pin': '55555'})
        self.assertEqual(rate_limited_resp.status_code, 429)

        FAILED_TRANSFER_ATTEMPTS.clear()

        ok_resp = other_client.post('/api/account/transfer', json={'account_number': acc_num, 'pin': '55555'})
        self.assertEqual(ok_resp.status_code, 200)
        ok_data = ok_resp.get_json()
        self.assertTrue(ok_data.get('success'))
        self.assertEqual(ok_data['player']['name'], 'OriginalCandidate')

    def test_tiered_zombie_pruning(self):
        conn = db_helper.get_connection()
        try:
            cursor = conn.cursor()
            cursor.execute(
                """INSERT INTO players (id, account_number, transfer_pin_hash, name, major, total_runs, has_victory, last_active)
                   VALUES ('p_t1', 'MNK-TIER1', 'hash', 'Tier1Ghost', 'CRAM', 0, 0, datetime('now', '-20 days'))"""
            )
            cursor.execute(
                """INSERT INTO players (id, account_number, transfer_pin_hash, name, major, total_runs, has_victory, last_active)
                   VALUES ('p_t2', 'MNK-TIER2', 'hash', 'Tier2Dormant', 'CRAM', 2, 0, datetime('now', '-400 days'))"""
            )
            cursor.execute(
                """INSERT INTO players (id, account_number, transfer_pin_hash, name, major, total_runs, has_victory, last_active)
                   VALUES ('p_t3_vic', 'MNK-TIER3A', 'hash', 'Tier3Victor', 'CRAM', 1, 1, datetime('now', '-500 days'))"""
            )
            cursor.execute(
                """INSERT INTO players (id, account_number, transfer_pin_hash, name, major, total_runs, has_victory, last_active)
                   VALUES ('p_t3_runs', 'MNK-TIER3B', 'hash', 'Tier3Veteran', 'CRAM', 6, 0, datetime('now', '-500 days'))"""
            )
            cursor.execute(
                """INSERT INTO run_history (id, player_id, realm, round_reached, max_combo, fast_solves, total_solves)
                   VALUES ('r_t1', 'p_t1', 'OVERWORLD', 1, 0, 0, 0)"""
            )
            conn.commit()
        finally:
            conn.close()

        res = db_helper.prune_zombie_accounts(retention_days=14)
        self.assertEqual(res['tier1_deleted'], 1)
        self.assertEqual(res['tier2_deleted'], 1)

        conn = db_helper.get_connection()
        try:
            cursor = conn.cursor()
            cursor.execute("SELECT id FROM players")
            remaining = [r[0] for r in cursor.fetchall()]
            self.assertNotIn('p_t1', remaining)
            self.assertNotIn('p_t2', remaining)
            self.assertIn('p_t3_vic', remaining)
            self.assertIn('p_t3_runs', remaining)

            cursor.execute("SELECT id FROM run_history WHERE id = 'r_t1'")
            self.assertIsNone(cursor.fetchone())
        finally:
            conn.close()

if __name__ == '__main__':
    unittest.main()
