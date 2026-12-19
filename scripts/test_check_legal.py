#!/usr/bin/env python3
"""Tests du contrôle légal. Lancer : python scripts/test_check_legal.py"""
import copy, json, sys, tempfile, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import check_legal as cl

RACINE = Path(__file__).resolve().parent.parent
BASE = json.loads((RACINE / "socle" / "site.params.example.json").read_text(encoding="utf-8"))


def variante(f):
    p = copy.deepcopy(BASE); f(p); return cl.controle(p, exemple=True)


class T(unittest.TestCase):
    def test_exemple_valide(self): self.assertEqual(cl.controle(BASE, exemple=True), [])
    def test_exemple_refuse_hors_mode_exemple(self): self.assertTrue(cl.controle(BASE, exemple=False))
    def test_champ_manquant(self): self.assertTrue(any("editeur.adresse" in x for x in variante(lambda p: p["editeur"].update(adresse=""))))
    def test_societe_exige_siret(self): self.assertTrue(any("siret" in x for x in variante(lambda p: p["editeur"].pop("siret"))))
    def test_factice(self): self.assertTrue(any("factice" in x for x in variante(lambda p: p["editeur"].update(nom="Lorem ipsum"))))
    def test_gabarit_non_rempli(self): self.assertTrue(any("factice" in x for x in variante(lambda p: p["site"].update(nom="{{nom}}"))))
    def test_audience_sans_traitement(self): self.assertTrue(variante(lambda p: p["cookies"].update(mesure_audience=True, outil="Matomo")))
    def test_traitement_audience_sans_option(self):
        def f(p): p["traitements"].append(dict(p["traitements"][0], id="mesure_audience"))
        self.assertTrue(any("mesure_audience" in x for x in variante(f)))
    def test_transfert_sans_garanties(self): self.assertTrue(any("garanties" in x for x in variante(lambda p: p["traitements"][0].update(transfert_hors_ue=True))))
    def test_base_legale_inconnue(self): self.assertTrue(any("base_legale" in x for x in variante(lambda p: p["traitements"][0].update(base_legale="au_hasard"))))
    def test_url_http(self): self.assertTrue(any("https" in x for x in variante(lambda p: p["site"].update(url="http://atelier-fictif.test"))))
    def test_secret_dans_params(self): self.assertTrue(any("secret" in x for x in variante(lambda p: p.update(api_key="abc"))))
    def test_zero_traitement_ok(self): self.assertEqual(variante(lambda p: p.update(traitements=[])), [])

    def test_rendu(self):
        with tempfile.TemporaryDirectory() as d:
            cl.rendre(BASE, RACINE / "socle" / "templates", d)
            ml = (Path(d) / "mentions-legales.md").read_text(encoding="utf-8")
            pc = (Path(d) / "politique-confidentialite.md").read_text(encoding="utf-8")
            self.assertIn("Atelier Fictif SAS", ml); self.assertNotIn("{{", ml + pc)
            self.assertIn("Répondre aux messages", pc)

    def test_incoherence_avec_site(self):
        with tempfile.TemporaryDirectory() as d:
            (Path(d) / "mentions-legales.html").write_text("<p>Autre Société, 2 avenue X</p>", encoding="utf-8")
            self.assertTrue(cl.compare_site(BASE, d))

    def test_cli_code_retour(self):
        with tempfile.TemporaryDirectory() as d:
            f = Path(d) / "p.json"; f.write_text("{}", encoding="utf-8")
            self.assertEqual(cl.main([str(f)]), 1)


if __name__ == "__main__":
    unittest.main(verbosity=1)
