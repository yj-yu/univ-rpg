import importlib.util
import unittest
from pathlib import Path
s=importlib.util.spec_from_file_location("runner",Path(__file__).with_name("run.py"))
m=importlib.util.module_from_spec(s)
s.loader.exec_module(m)
class Checks(unittest.TestCase):
    def test_catalog(self):
        c=m.catalog()
        self.assertGreaterEqual(len(c),39)
        for n in ["kaist-rpg","univ-rpg-template","world-rpg-template","rpg-core"]:
            self.assertIn(n,c)
        self.assertTrue(c["army-rpg"]["workflow"])
    def test_verdict(self):
        self.assertIsNone(m.verdict("approve"))
        self.assertIsNone(m.verdict('{"verdict":"APPROVE","findings":["bug"]}'))
        self.assertIsNotNone(m.verdict('{"verdict":"APPROVE","findings":[]}'))
        self.assertIsNotNone(m.verdict('{"verdict":"REJECT","findings":["bug"]}'))
    def test_paths(self):
        for p in [".github/workflows/pages.yml","a/.env.local","x/key.pem","CLAUDE.md","tools/dual-ralph/run.py"]:
            self.assertTrue(m.forbidden(p))
        for p in ["player.js","integration/army-life.js","HANDOFF.md","map/world.json"]:
            self.assertFalse(m.forbidden(p))
if __name__=="__main__":
    unittest.main()
