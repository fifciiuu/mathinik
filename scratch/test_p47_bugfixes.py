import unittest
import subprocess
import json
import os

class TestBatchP47Bugfixes(unittest.TestCase):
    def test_scene_manager_lifecycle_and_registration(self):
        node_script = """
        const { Scene, SceneManager, defaultSceneManager } = require('./static/js/core/scene_manager.js');

        const sm = new SceneManager();
        if (typeof sm.registerScene !== 'function') process.exit(1);
        if (typeof sm.getScene !== 'function') process.exit(2);
        if (typeof sm.hasScene !== 'function') process.exit(3);
        if (typeof sm.unregisterScene !== 'function') process.exit(4);
        if (typeof sm.transitionTo !== 'function') process.exit(5);
        if (typeof sm.teardown !== 'function') process.exit(6);

        let battleMounted = false;
        let battleUnmounted = false;
        let menuMounted = false;

        const battleScene = {
            mount: () => { battleMounted = true; },
            unmount: () => { battleUnmounted = true; }
        };

        const menuScene = {
            mount: () => { menuMounted = true; },
            unmount: () => {}
        };

        sm.registerScene('battle', battleScene);
        if (!sm.hasScene('battle')) process.exit(7);
        if (sm.getScene('battle') !== battleScene) process.exit(8);

        sm.transitionTo('battle');
        if (!battleMounted) process.exit(9);
        if (sm.currentScene !== battleScene) process.exit(10);
        if (sm.currentSceneName !== 'battle') process.exit(11);

        sm.registerScene('menu', menuScene);
        sm.transitionTo('menu');
        if (!battleUnmounted) process.exit(12);
        if (!menuMounted) process.exit(13);
        if (sm.currentScene !== menuScene) process.exit(14);
        if (sm.currentSceneName !== 'menu') process.exit(15);

        sm.teardown();
        if (sm.currentScene !== null) process.exit(16);
        if (sm.currentSceneName !== null) process.exit(17);

        if (typeof SceneManager.registerScene !== 'function') process.exit(18);
        SceneManager.registerScene('staticTest', battleScene);
        if (!defaultSceneManager.hasScene('staticTest')) process.exit(19);

        console.log(JSON.stringify({ success: true }));
        """
        proc = subprocess.run(
            ["node", "-e", node_script],
            capture_output=True,
            text=True
        )
        self.assertEqual(proc.returncode, 0, f"SceneManager test failed: {proc.stderr or proc.stdout}")
        data = json.loads(proc.stdout)
        self.assertTrue(data.get("success"))

    def test_global_js_scene_registration_guard(self):
        global_path = os.path.join("static", "js", "global.js")
        with open(global_path, "r", encoding="utf-8") as f:
            content = f.read()

        self.assertIn("window.Mathinik?.Core?.SceneManager", content)
        self.assertIn("typeof window.Mathinik.Core.SceneManager.registerScene === \"function\"", content)
        self.assertIn("window.Mathinik.Core.SceneManager.registerScene(\"battle\"", content)
        self.assertIn("window.Mathinik.Core.SceneManager.transitionTo(\"battle\")", content)

    def test_redundant_account_button_eradicated_from_templates(self):
        home_path = os.path.join("templates", "home.html")
        with open(home_path, "r", encoding="utf-8") as f:
            home_content = f.read()

        self.assertNotIn("btnHomeLinkDossier", home_content)
        self.assertNotIn("Link Existing Dossier", home_content)

        templates_dir = "templates"
        for fname in os.listdir(templates_dir):
            if fname.endswith(".html"):
                fpath = os.path.join(templates_dir, fname)
                with open(fpath, "r", encoding="utf-8") as f:
                    c = f.read()
                    self.assertNotIn("btnHomeLinkDossier", c, f"{fname} still contains btnHomeLinkDossier")

    def test_settings_tab_persistence_decoupled(self):
        node_script = """
        class MockStorage {
            constructor() { this.store = {}; }
            getItem(k) { return this.store[k] !== undefined ? this.store[k] : null; }
            setItem(k, v) { this.store[k] = String(v); }
            removeItem(k) { delete this.store[k]; }
            clear() { this.store = {}; }
        }

        global.sessionStorage = new MockStorage();
        global.localStorage = new MockStorage();
        global.window = {
            addEventListener: () => {},
            dispatchEvent: () => {}
        };
        global.document = {
            querySelectorAll: () => [],
            getElementById: () => null
        };

        global.sessionStorage.setItem('mathinik_settings_tab', 'account');

        const SettingsManager = require('./static/js/settings_manager.js');
        const sm = new SettingsManager();

        if (sm.activeTab !== 'graphics') process.exit(1);
        if (global.sessionStorage.getItem('mathinik_settings_tab') !== null) process.exit(2);

        sm.setActiveTab('account');
        if (sm.activeTab !== 'account') process.exit(3);
        if (global.sessionStorage.getItem('mathinik_settings_tab') !== null) process.exit(4);

        sm.modalEl = {
            classList: {
                remove: () => {},
                add: () => {}
            }
        };

        sm.open();
        if (sm.activeTab !== 'graphics') process.exit(5);

        const settings = sm.getSettings();
        if ('activeTab' in settings) process.exit(6);

        console.log(JSON.stringify({ success: true }));
        """
        proc = subprocess.run(
            ["node", "-e", node_script],
            capture_output=True,
            text=True
        )
        self.assertEqual(proc.returncode, 0, f"Settings persistence decoupling failed: {proc.stderr or proc.stdout}")
        data = json.loads(proc.stdout)
        self.assertTrue(data.get("success"))

    def test_storage_manager_schema_excludes_transient_tab(self):
        node_script = """
        const StorageManager = require('./static/js/core/storage_manager.js');
        const schema = StorageManager.DEFAULT_SCHEMA;

        if ('activeTab' in schema.settings) process.exit(1);
        if ('tab' in schema.settings) process.exit(2);

        console.log(JSON.stringify({ schemaValid: true }));
        """
        proc = subprocess.run(
            ["node", "-e", node_script],
            capture_output=True,
            text=True
        )
        self.assertEqual(proc.returncode, 0, f"Storage schema invalid: {proc.stderr or proc.stdout}")
        data = json.loads(proc.stdout)
        self.assertTrue(data.get("schemaValid"))

if __name__ == "__main__":
    unittest.main()
