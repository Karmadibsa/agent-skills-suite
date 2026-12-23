"""Tests de porte.py. Usage : python scripts/test_porte.py"""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import porte as p  # noqa: E402

TABLE = """| # | Point | Type | Bloquant | Preuve |
| --- | --- | --- | --- | --- |
| A1 | Mandat fixé et écrit en lecture seule | [Auto] | Oui | sortie |
| A2 | Périmètre validé par la personne | [Responsable] | Oui | trace |
| A3 | Rappel conseillé de l'outillage | [Relecture] | *(conseillé)* | note |
| A1 | Mandat fixé et écrit en lecture seule | [Auto] | Oui | sortie |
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

    def test_vert_du_responsable_exige_une_personne(self):
        e = self.etat()
        e["points"][1].update(statut="vert", preuve="oui")
        self.assertTrue(any("nom de la personne" in x for x in p.verifier(e)[0]))
        for faux in ("Claude", "claude-opus", "IA", "agent", "<nom de la personne>", " "):
            e["points"][1]["par"] = faux
            self.assertEqual(len(p.verifier(e)[0]), 1, faux)
        e["points"][1]["par"] = "Camille Roux"
        self.assertEqual(p.verifier(e)[0], [])

    def test_derogation(self):
        e = self.etat()
        e["points"][0]["derogation"] = {"raison": "images = contenu"}
        self.assertTrue(any("dérogation" in x for x in p.verifier(e)[0]))
        e["points"][0]["derogation"] = {"raison": "r", "date": "2026-12-20", "par": "Camille Roux"}
        e["points"][1]["derogation"] = e["points"][0]["derogation"]
        self.assertEqual(p.verifier(e), ([], []))

    def test_sans_objet_exige_preuve(self):
        e = self.etat()
        e["points"][0]["statut"] = "sans_objet"
        self.assertTrue(any("sans_objet sans preuve" in x for x in p.verifier(e)[0]))
        e["points"][0]["preuve"] = "index.html:1 : aucune animation"
        self.assertEqual(p.verifier(e)[0], [])
        self.assertFalse(any(x.startswith("A1 ") for x in p.verifier(e)[1]))

    def test_meme_id_autre_point_conserve(self):
        pts = p.extraire(TABLE + "| A1 | Un autre point sous le même identifiant | [Relecture] | Oui | x |\n")
        self.assertIn("A1.2", [x["id"] for x in pts])

    def test_puces_sans_identifiant(self):
        pts = p.extraire("- [Auto] **Profil mobile** mesuré\n- [Axel] Tu regardes la page *(conseillé)*\n", "04")
        self.assertEqual([(x["id"], x["type"], x["bloquant"]) for x in pts],
                         [("04-01", "Auto", True), ("04-02", "Responsable", False)])

    def test_differe(self):
        e = self.etat()
        for x in e["points"]:
            x["statut"] = "differe"
        self.assertEqual(len(p.verifier(e)[0]), 3)
        for x in e["points"]:
            x.update(raison="attend le contenu", echeance="2999-01-31")
        err, blo = p.verifier(e)
        self.assertEqual(err, [])
        self.assertEqual([x.split()[0] for x in blo], ["A1", "A2"])  # le point conseillé ne bloque pas
        e["points"][2]["echeance"] = "2020-01-31"
        self.assertIn("A3", [x.split()[0] for x in p.verifier(e)[1]])  # échéance dépassée
        e["points"][2]["echeance"] = "bientôt"
        self.assertEqual(len(p.verifier(e)[0]), 1)

    def test_point_illisible_signale(self):
        self.assertEqual(len(p.ignores("**1.1 [Relecture] Fiche écrite.**\n- **4.1 [Auto]** Jetons\n| A1 | [Auto] | Point |\n- [Auto] Puce lisible\nTexte [Auto] courant")), 2)

    def test_niveaux(self):
        texte = TABLE + "\nNiveau module : A1, A3\n"
        pts = p.extraire(texte)
        self.assertEqual([x["id"] for x in p.filtrer(pts, texte, "module")], ["A1", "A3"])
        self.assertEqual(p.filtrer(pts, texte, "produit"), pts)
        for t, n in ((TABLE, "module"), (texte, "correction"), (texte.replace("A3\n", "Z9\n"), "module")):
            with self.assertRaises(ValueError):
                p.filtrer(pts, t, n)

    def test_niveau_module_du_cadrage(self):
        f = Path(__file__).resolve().parent.parent / "docs/atelier-open-claude/checklists/01-cadrage-cahier-des-charges.md"
        t = f.read_text(encoding="utf-8")
        pts = p.extraire(t, "01")
        self.assertLess(len(p.filtrer(pts, t, "module")), len(pts) * 0.6)

    def test_checklists_du_depot(self):
        racine = Path(__file__).resolve().parent.parent / "docs" / "atelier-open-claude" / "checklists"
        for f in sorted(racine.glob("0*.md")):
            pts = p.extraire(f.read_text(encoding="utf-8"), f.stem.split("-")[0])
            texte = f.read_text(encoding="utf-8")
            self.assertGreaterEqual(len(pts), 25, f.name)
            self.assertEqual(p.ignores(texte), [], f.name)
            self.assertLess(len(p.filtrer(pts, texte, "module")), len(pts), f.name)
            for prive in ("Open Claude", "/mnt/", "je n'ai pas"):
                self.assertNotIn(prive, texte, f.name)
            self.assertEqual(len({x["id"] for x in pts}), len(pts), f.name)


if __name__ == "__main__":
    unittest.main()
