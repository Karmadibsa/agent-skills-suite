import json, tempfile, unittest
from pathlib import Path
import check_briques as c


class T(unittest.TestCase):
    def test_depot_valide(self):
        self.assertEqual(c.check(), [])

    def test_detecte_slug_et_fiche(self):
        with tempfile.TemporaryDirectory() as t:
            d = Path(t) / "a"; d.mkdir()
            (d / "catalogue.jsonl").write_text(json.dumps({"slug": "b", "name": "x", "terms": [], "family": "f", "status": "s", "what": "w", "use": "u"}))
            errs = c.check(Path(t))
            self.assertTrue(any("slug différent" in e for e in errs))
            self.assertTrue(any("fiche.md manquant" in e for e in errs))


if __name__ == "__main__":
    unittest.main()
