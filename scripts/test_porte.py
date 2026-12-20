"""Tests de porte.py. Usage : python scripts/test_porte.py"""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import porte as p  # noqa: E402

TABLE = """| # | Point | Type | Bloquant | Preuve |
| --- | --- | --- | --- | --- |
| A1 | Mandat fixé et écrit en lecture seule | [Auto] | Oui | sortie |
| A2 | Périmètre validé par la personne | [Axel] | Oui | trace |
| A3 | Rappel conseillé de l'outillage | [Relecture] | *(conseillé)* | note |
| A1 | doublon ignoré | [Auto] | Oui | x |
"""


class Porte(unittest.TestCase):
    def etat(self):
        return {"points": p.extraire(TABLE)}

    def test_extraction(self):
        pts = self.etat()["points"]
        self.assertEqual([x["id"] for x in pts], ["A1", "A2", "A3"])
        self.assertEqual([x["bloquant"] for x in pts], [True, True, False])

    def test_tout_non_verifiable_bloque(self):
        err, blo = p.verifier(self.etat())
        self.assertEqual(err, [])
        self.assertEqual(len(blo), 2)

    def test_vert_sans_preuve_refuse(self):
        e = self.etat()
        e["points"][0]["statut"] = "vert"
        self.assertTrue(any("sans preuve" in x for x in p.verifier(e)[0]))

    def test_axel_vert_exige_axel(self):
        e = self.etat()
        e["points"][1].update(statut="vert", preuve="oui")
        self.assertTrue(any("Axel" in x for x in p.verifier(e)[0]))
        e["points"][1]["par"] = "Axel"
        self.assertEqual(p.verifier(e)[0], [])

    def test_derogation(self):
        e = self.etat()
        e["points"][0]["derogation"] = {"raison": "images = contenu"}
        self.assertTrue(any("dérogation" in x for x in p.verifier(e)[0]))
        e["points"][0]["derogation"] = {"raison": "r", "date": "2026-12-20", "par": "Axel"}
        e["points"][1]["derogation"] = e["points"][0]["derogation"]
        self.assertEqual(p.verifier(e), ([], []))

    def test_checklists_du_depot(self):
        racine = Path(__file__).resolve().parent.parent / "docs" / "atelier-open-claude" / "checklists"
        for f in ("03-accessibilite.md", "05-juridique.md", "07-reprise-projet.md"):
            self.assertGreater(len(p.extraire((racine / f).read_text(encoding="utf-8"))), 40, f)


if __name__ == "__main__":
    unittest.main()
