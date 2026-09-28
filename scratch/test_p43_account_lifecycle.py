import os
import unittest
import sqlite3
import re
from werkzeug.security import check_password_hash
import db_helper
from app import app, FAILED_TRANSFER_ATTEMPTS

class TestBatchP43AccountLifecycle(unittest.TestCase):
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

    def test_student_id_format_and_alphabet(self):
        conn = db_helper.get_connection()
        try:
            for _ in range(50):
                sid = db_helper.generate_unique_student_id(conn)
                self.assertTrue(bool(re.match(r'^STU-[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{5}$', sid)))
                for char in '0O1IL':
                    self.assertNotIn(char, sid)
        finally:
            conn.close()

    def test_strict_five_digit_pin_enforcement(self):
        with self.client.session_transaction() as sess:
            sess['player_id'] = 'test_student_pin'

        invalid_pins = ['1', '12', '123', '1234', '123456', 'abcde', '1234a', '']
        for bad_pin in invalid_pins:
            resp = self.client.post('/api/account/enroll', json={'pin': bad_pin})
            self.assertEqual(resp.status_code, 400)

        valid_resp = self.client.post('/api/account/enroll', json={
            'pin': '54321',
            'name': 'Archimedes',
            'major': 'PURE_MATH',
            'total_runs': 5,
            'has_victory': 1,
            'highest_round': 30
        })
        self.assertEqual(valid_resp.status_code, 200)
        data = valid_resp.get_json()
        self.assertTrue(data.get('success'))
        self.assertEqual(data.get('enrollment_status'), 'enrolled')
        self.assertTrue(data.get('is_enrolled'))
        self.assertFalse(data.get('is_auditing'))
        stu_id = data.get('student_id')
        self.assertTrue(bool(re.match(r'^STU-[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{5}$', stu_id)))

        bad_update_pins = ['9999', '999999', 'word1']
        for bad_pin in bad_update_pins:
            up_resp = self.client.post('/api/account/set-pin', json={'new_pin': bad_pin})
            self.assertEqual(up_resp.status_code, 400)

        good_update = self.client.post('/api/account/set-pin', json={'new_pin': '98765'})
        self.assertEqual(good_update.status_code, 200)
        self.assertTrue(good_update.get_json().get('success'))

        self.assertIsNone(db_helper.verify_student_credentials(stu_id, '54321'))
        self.assertIsNotNone(db_helper.verify_student_credentials(stu_id, '98765'))

    def test_legacy_endpoint_and_credential_aliases(self):
        with self.client.session_transaction() as sess:
            sess['player_id'] = 'test_legacy_student'

        mat_resp = self.client.post('/api/account/matriculate', json={
            'pin': '77777',
            'name': 'Euler',
            'major': 'CS'
        })
        self.assertEqual(mat_resp.status_code, 200)
        data = mat_resp.get_json()
        self.assertTrue(data.get('success'))
        self.assertIn('student_id', data)
        self.assertIn('account_number', data)
        self.assertEqual(data['student_id'], data['account_number'])

        verified_by_student_id = db_helper.verify_account_transfer(data['student_id'], '77777')
        self.assertIsNotNone(verified_by_student_id)
        self.assertEqual(verified_by_student_id['name'], 'Euler')

        verified_by_account_num = db_helper.verify_student_credentials(data['account_number'], '77777')
        self.assertIsNotNone(verified_by_account_num)

    def test_transfer_with_student_id_and_rate_limiting(self):
        with self.client.session_transaction() as sess:
            sess['player_id'] = 'transfer_source'

        enroll_resp = self.client.post('/api/account/enroll', json={
            'pin': '44444',
            'name': 'Noether'
        })
        stu_id = enroll_resp.get_json()['student_id']

        other_client = app.test_client()

        for _ in range(5):
            bad_resp = other_client.post('/api/account/transfer', json={'student_id': stu_id, 'pin': '00000'})
            self.assertEqual(bad_resp.status_code, 401)

        locked_resp = other_client.post('/api/account/transfer', json={'student_id': stu_id, 'pin': '44444'})
        self.assertEqual(locked_resp.status_code, 429)

        FAILED_TRANSFER_ATTEMPTS.clear()

        ok_resp = other_client.post('/api/account/transfer', json={'student_id': stu_id, 'pin': '44444'})
        self.assertEqual(ok_resp.status_code, 200)
        self.assertEqual(ok_resp.get_json()['player']['name'], 'Noether')

        with other_client.session_transaction() as sess:
            self.assertEqual(sess.get('player_id'), 'transfer_source')
            self.assertEqual(sess.get('transfer_pin'), '44444')

    def test_signout_clears_session(self):
        with self.client.session_transaction() as sess:
            sess['player_id'] = 'logged_in_student'
            sess['transfer_pin'] = '12345'

        resp = self.client.post('/api/account/signout')
        self.assertEqual(resp.status_code, 200)
        self.assertTrue(resp.get_json().get('success'))

        with self.client.session_transaction() as sess:
            self.assertIsNone(sess.get('player_id'))
            self.assertIsNone(sess.get('transfer_pin'))

    def test_delete_account_and_cascade_cleanup(self):
        with self.client.session_transaction() as sess:
            sess['player_id'] = 'student_to_delete'

        enroll_resp = self.client.post('/api/account/enroll', json={
            'pin': '33333',
            'name': 'Gauss'
        })
        self.assertEqual(enroll_resp.status_code, 200)

        conn = db_helper.get_connection()
        try:
            conn.execute(
                """INSERT INTO run_history (id, player_id, realm, round_reached, max_combo, fast_solves, total_solves)
                   VALUES ('run_to_delete', 'student_to_delete', 'OVERWORLD', 10, 5, 2, 8)"""
            )
            conn.commit()
        finally:
            conn.close()

        bad_delete_resp = self.client.post('/api/account/delete', json={'confirmation': 'delete'})
        self.assertEqual(bad_delete_resp.status_code, 400)

        empty_delete_resp = self.client.post('/api/account/delete', json={'confirmation': ''})
        self.assertEqual(empty_delete_resp.status_code, 400)

        ok_delete_resp = self.client.post('/api/account/delete', json={'confirmation': 'DELETE'})
        self.assertEqual(ok_delete_resp.status_code, 200)
        self.assertTrue(ok_delete_resp.get_json().get('success'))

        with self.client.session_transaction() as sess:
            self.assertIsNone(sess.get('player_id'))

        conn = db_helper.get_connection()
        try:
            cursor = conn.cursor()
            cursor.execute("SELECT * FROM players WHERE id = 'student_to_delete'")
            self.assertIsNone(cursor.fetchone())
            cursor.execute("SELECT * FROM run_history WHERE player_id = 'student_to_delete'")
            self.assertIsNone(cursor.fetchone())
        finally:
            conn.close()

if __name__ == '__main__':
    unittest.main()
