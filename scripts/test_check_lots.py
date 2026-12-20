#!/usr/bin/env python3
"""Tests du contrôle des lots. Lancer : python scripts/test_check_lots.py"""
import sys, tempfile, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import check_lots as cl

RACINE = Path(__file__).resolve().parent.parent
EXEMPLE = RACINE / "skills" / "orchestrateur" / "assets" / "exemple-boutique-jeux" / "lots"

CORPS = "Objectif : x.\nContexte minimal :\n- a\nRéussite :\n- [ ] ok\n"


def lot(i, skill="start-here", dep="[]", fichiers="[a.txt]", par="false", modele="petit", corps=CORPS, refs="[]"):
    return (f"---\nid: {i}\ntitre: Lot {i}\nskill: {skill}\nrefs: {refs}\ndepend_de: {dep}\nparallele: {par}\n"
            f"fichiers_ecrits: {fichiers}\nmodele: {modele}\n---\n{corps}")


def lancer(*lots):
    with tempfile.TemporaryDirectory() as d:
        for i, t in lots:
            (Path(d) / f"{i}-x.md").write_text(t, encoding="utf-8")
        _, err, av = cl.controle(d)
        return err, av


class T(unittest.TestCase):
    def test_exemple_valide(self):
        _, err, _ = cl.controle(EXEMPLE)
        self.assertEqual(err, [])

    def test_vagues_exemple(self):
        lots, _, _ = cl.controle(EXEMPLE)
        niv = cl.vagues(lots)
        self.assertEqual((niv["01"], niv["02"], niv["03"], niv["04"], niv["05"], niv["06"]), (1, 2, 2, 2, 3, 4))

    def test_lot_simple_ok(self):
        self.assertEqual(lancer(("01", lot("01")))[0], [])

    def test_skill_inconnu(self):
        err, _ = lancer(("01", lot("01", skill="inexistant")))
        self.assertTrue(any("introuvable" in e for e in err))

    def test_skill_aucun_avertit(self):
        err, av = lancer(("01", lot("01", skill="AUCUN")))
        self.assertEqual(err, []); self.assertTrue(any("AUCUN" in a for a in av))

    def test_dependance_inconnue(self):
        err, _ = lancer(("01", lot("01", dep="[09]")))
        self.assertTrue(any("inconnue" in e for e in err))

    def test_cycle(self):
        err, _ = lancer(("01", lot("01", dep="[02]")), ("02", lot("02", dep="[01]", fichiers="[b.txt]")))
        self.assertTrue(any("cycle" in e for e in err))

    def test_collision_fichiers_sans_dependance(self):
        err, _ = lancer(("01", lot("01")), ("02", lot("02")))
        self.assertTrue(any("en commun" in e for e in err))

    def test_fichier_commun_avec_dependance_ok(self):
        self.assertEqual(lancer(("01", lot("01")), ("02", lot("02", dep="[01]")))[0], [])

    def test_fichier_commun_dependance_indirecte_ok(self):
        err, _ = lancer(("01", lot("01")), ("02", lot("02", dep="[01]", fichiers="[b.txt]")), ("03", lot("03", dep="[02]")))
        self.assertEqual(err, [])

    def test_trop_de_fichiers(self):
        err, _ = lancer(("01", lot("01", fichiers="[1,2,3,4,5,6]")))
        self.assertTrue(any("5 au plus" in e for e in err))

    def test_trop_de_refs(self):
        err, _ = lancer(("01", lot("01", refs="[a,b,c,d]")))
        self.assertTrue(any("3 refs" in e for e in err))

    def test_critere_absent(self):
        err, _ = lancer(("01", lot("01", corps="Objectif : x.\nContexte minimal :\n- a\nRéussite :\n")))
        self.assertTrue(any("critère" in e for e in err))

    def test_chemin_absolu_refuse(self):
        err, _ = lancer(("01", lot("01", fichiers="[/etc/passwd]")))
        self.assertTrue(any("non relatif" in e for e in err))

    def test_secret_refuse(self):
        err, _ = lancer(("01", lot("01", corps=CORPS + "api_key: abcdef123456\n")))
        self.assertTrue(any("secret" in e for e in err))

    def test_production_petit_modele_refusee(self):
        err, _ = lancer(("01", lot("01", corps=CORPS + "netlify deploy --prod\n")))
        self.assertTrue(any("production" in e for e in err))

    def test_modele_invalide(self):
        err, _ = lancer(("01", lot("01", modele="moyen")))
        self.assertTrue(any("modele" in e for e in err))

    def test_dossier_vide(self):
        with tempfile.TemporaryDirectory() as d:
            self.assertTrue(cl.controle(d)[1])

    def test_index(self):
        lots, _, _ = cl.controle(EXEMPLE)
        self.assertIn("| 2 | 02 | Navigation principale |", cl.index_md(lots))


if __name__ == "__main__":
    unittest.main()
