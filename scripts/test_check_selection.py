"""Recette en boîte noire du skill copié sans site ni scripts du dépôt."""
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest


class SelectionTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        temp = tempfile.TemporaryDirectory()
        cls.addClassCleanup(temp.cleanup)
        cls.root = Path(temp.name)
        source = Path(__file__).resolve().parents[1] / "skills/ux-component-library"
        shutil.copytree(source, cls.root / "skill")

    def find(self, query, *options):
        output = subprocess.check_output(
            [sys.executable, "-I", "skill/scripts/chercher.py", query, *options, "--json"],
            cwd=self.root, encoding="utf-8")
        return [item["slug"] for item in json.loads(output)]

    def test_usage(self):
        for query, slug in [("places voisines", "seat-map"), ("objectif trimestriel", "bullet-chart"),
                            ("annuler une suppression", "snackbar-undo"),
                            ("supprimer définitivement", "confirm-destructive"), ("page introuvable", "not-found-page"),
                            ("fourchette de prix", "dual-range"), ("session expirée", "session-timeout")]:
            with self.subTest(query=query):
                self.assertEqual(self.find(query)[0], slug)

    def test_family_and_limit(self):
        self.assertEqual(self.find("objectif", "--famille", "donnee", "--limite", "1"), ["bullet-chart"])
        self.assertEqual(self.find("seat-map", "--famille", "inconnue"), [])

    def test_no_unrelated_fallback(self):
        self.assertEqual(self.find("xyzzzy"), [])
        self.assertEqual(self.find("pour une"), [])

    def test_exact_slug(self):
        self.assertEqual(self.find("skeleton-empty-states"), ["skeleton-empty-states"])

    def test_optics_are_not_metaballs(self):
        for query in ("verre liquide", "liquid glass", "réfraction", "lentille optique"):
            self.assertEqual(self.find(query)[0], "verre-optique")
        self.assertEqual(self.find("metaballs")[0], "gooey-menu")

    def test_local_examples(self):
        self.assertEqual(self.find("shimmer")[0], "skeleton-empty-states")
        self.assertEqual(self.find("shared shimmer")[0], "releve-factures")
        self.assertEqual(self.find("défilement commenté")[0], "ordre-du-pli")
        root = self.root / "skill"
        for scene in json.loads((root / "assets/scenes.json").read_text(encoding="utf-8")):
            path, anchor = scene["demo"].split("#")
            self.assertIn(f'id="{anchor}"', (root / path).read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
