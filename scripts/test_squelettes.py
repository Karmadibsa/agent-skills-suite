"""Tests du catalogue de squelettes et de son outil (ux-ui-design)."""
import copy
import importlib.util
import io
import json
import re
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location("squelettes", RACINE / "skills/ux-ui-design/scripts/squelettes.py")
q = importlib.util.module_from_spec(spec)
spec.loader.exec_module(q)
CAT = q.charger()


class Squelettes(unittest.TestCase):
    def test_catalogue_coherent(self):
        slugs = {json.loads(l)["slug"] for l in q.COMPOSANTS.read_text(encoding="utf-8").splitlines() if l.strip()}
        self.assertEqual(q.verifier(CAT, slugs), [])
        self.assertLessEqual(len(CAT["squelettes"]), 32)

    def test_etats_identiques_a_la_fiche_26(self):
        fiche = (RACINE / "skills/ux-ui-design/references/26-ecrans-et-etats-a-prevoir.md").read_text(encoding="utf-8")
        tableau = [l.split("|")[1].strip() for l in fiche.splitlines() if re.match(r"\| [A-ZÀ-Ý]", l)]
        self.assertEqual(tableau[1:], list(CAT["etats"].values()))

    def test_erreurs_du_catalogue_reperees(self):
        c = copy.deepcopy(CAT)
        s = c["squelettes"][0]
        s["pages"][1]["parent"] = "nulle-part"
        s["pages"][2]["route"] = s["pages"][1]["route"]
        s["composants"] = ["inconnu"]
        s["contraintes"] = "Fond #ff00aa"
        texte = "\n".join(q.verifier(c, {"autre"}))
        for attendu in ("parent inconnu", "adresse en double", "composant inconnu inconnu", "style interdit"):
            self.assertIn(attendu, texte)

    def test_recherche_avec_les_mots_du_besoin(self):
        for besoin, attendu in (("prise de rendez-vous pour un coiffeur", "reservation"), ("suivre mes dépenses", "finances"),
                                ("vendre des savons", "boutique"), ("gérer les stocks", "gestion"),
                                ("tournées sans réseau", "terrain-hors-ligne")):
            self.assertEqual(q.chercher(CAT, besoin)[0]["id"], attendu, besoin)
        self.assertEqual(q.chercher(CAT, "simulateur de vol"), [])

    def test_assembler_puis_couvrir(self):
        m = q.assembler(CAT, ["vitrine", "reservation"])
        self.assertEqual(len({p["route"] for p in m["pages"]}), len(m["pages"]))
        self.assertTrue(any("reservation/choisir" in x for x in m["a_regler"]))
        self.assertIn("raison du choix absente", q.couverture(CAT, m))
        m["raison_du_choix"], m["a_regler"] = "Le téléphone sonne pendant le travail", []
        m["pages_retirees"] = {"reservation/choisir": "fusionnée avec l'accueil"}
        for v in [*m["parcours"].values(), *(e for p in m["pages"] for e in p["etats"].values())]:
            v["statut"] = "prevu"
        self.assertEqual(q.couverture(CAT, m), [])
        m["pages"][0]["parent"] = m["pages"][1]["id"]
        next(iter(m["parcours"].values())).update(statut="sans_objet")
        texte = "\n".join(q.couverture(CAT, m))
        self.assertIn("boucle", texte)
        self.assertIn("sans raison", texte)

    def test_page_requise_retiree(self):
        m = q.assembler(CAT, ["vitrine"])
        m["pages"] = [p for p in m["pages"] if p["id"] != "offre"]
        self.assertTrue(any("vitrine/offre" in x for x in q.couverture(CAT, m)))

    def test_maquette_autonome_et_sans_ecrasement(self):
        page = q.maquette(CAT, [s["id"] for s in CAT["squelettes"]])
        self.assertNotRegex(page, r"https?://|<script")
        with tempfile.TemporaryDirectory() as d, redirect_stdout(io.StringIO()):
            f = Path(d) / "docs" / "m.html"
            self.assertEqual(q.main(["maquette", "vitrine", "--sortie", str(f)]), 0)
            self.assertEqual(q.main(["maquette", "vitrine", "--sortie", str(f)]), 2)
            self.assertEqual(q.main(["montrer", "inconnu"]), 2)


if __name__ == "__main__":
    unittest.main()
