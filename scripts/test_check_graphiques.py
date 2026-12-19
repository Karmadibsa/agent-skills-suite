import json, tempfile, unittest
from pathlib import Path
import check_graphiques as c


class T(unittest.TestCase):
    def test_depot_valide(self):
        self.assertEqual(c.check(), [])

    def test_detecte_erreurs(self):
        with tempfile.TemporaryDirectory() as t:
            f = Path(t) / "g.jsonl"
            rows = [{"id": "a", "question": "q", "composant": "absent", "statut": "existant"},
                    {"id": "a", "question": "q", "composant": None, "statut": "a-creer"},
                    {"id": "b", "question": "q", "composant": None, "statut": "?"}]
            f.write_text("\n".join(json.dumps(r) for r in rows))
            errs = c.check(f, Path(t))
            self.assertEqual(len(errs), 3)


if __name__ == "__main__":
    unittest.main()
