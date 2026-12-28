"""Tests de la confirmation des décisions humaines. Usage : python scripts/test_hook_validation.py"""
import copy
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ICI = Path(__file__).resolve().parent
sys.path.insert(0, str(ICI))
import hook_validation as h  # noqa: E402

ETAT = {"checklist": "06-qualite-mise-en-ligne.md", "points": [
    {"id": "ML2", "type": "Auto", "bloquant": True, "point": "Tests réussis", "statut": "non_verifiable", "preuve": ""},
    {"id": "ML33", "type": "Responsable", "bloquant": True, "point": "Mise en ligne autorisée", "statut": "non_verifiable", "preuve": ""},
    {"id": "ML15", "type": "Responsable", "bloquant": True, "point": "Essai sur téléphone", "statut": "vert", "preuve": "accord",
     "par": "Camille Roux", "version": "abc"},
]}


class Validation(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(ignore_cleanup_errors=True)
        self.d = Path(self.tmp.name) / "projet été"
        (self.d / ".portes").mkdir(parents=True)
        self.f = self.d / ".portes" / "mel.json"
        self.f.write_text(self.texte(ETAT), encoding="utf-8")

    def tearDown(self):
        self.tmp.cleanup()

    @staticmethod
    def texte(e):
        return json.dumps(e, ensure_ascii=False, indent=2)

    def ecrire(self, i, **champs):
        """Demande d'écriture (Write) du même état avec un point modifié."""
        e = copy.deepcopy(ETAT)
        e["points"][i].update(champs)
        return self.controler("Write", file_path=str(self.f), content=self.texte(e))

    def controler(self, outil, cwd=None, **params):
        return h.controler({"tool_name": outil, "tool_input": params, "cwd": str(cwd or self.d)})

    def test_preuve_ordinaire_sans_question(self):
        self.assertEqual(self.ecrire(0, statut="vert", preuve="npm test : code 0"), [])
        self.assertEqual(self.ecrire(1, statut="rouge", preuve="pas encore demandé"), [])
        self.assertEqual(self.ecrire(0), [])

    def test_validation_au_nom_d_une_personne(self):
        r = self.ecrire(1, statut="vert", preuve="ok", par="Camille Roux")
        self.assertEqual(len(r), 1)
        self.assertIn("ML33", r[0])
        self.assertIn("Camille Roux", r[0])
        self.assertTrue(self.ecrire(2, preuve="autre preuve"))
        self.assertTrue(self.ecrire(2, par="Dominique Le Gall"))

    def test_derogation(self):
        r = self.ecrire(0, derogation={"raison": "urgence", "date": "2026-12-22", "par": "Camille Roux"})
        self.assertIn("dérogation", r[0])
        self.assertIn("urgence", r[0])

    def test_allegements(self):
        for i, champs in ((0, {"bloquant": False}), (1, {"type": "Auto"}), (1, {"apres": True}), (2, {"version": "def"})):
            self.assertEqual(len(self.ecrire(i, **champs)), 1, champs)
        e = copy.deepcopy(ETAT)
        del e["points"][1]
        self.assertIn("ML33", self.controler("Write", file_path=str(self.f), content=self.texte(e))[0])

    def test_edit_et_multiedit(self):
        vieux = '"id": "ML33",'
        neuf = '"id": "ML33",\n      "par": "Camille Roux",'
        self.assertEqual(self.controler("Edit", file_path=str(self.f), old_string=vieux, new_string=neuf), [])  # pas encore vert
        edits = [{"old_string": vieux, "new_string": neuf},
                 {"old_string": '"statut": "non_verifiable"', "new_string": '"statut": "vert"', "replace_all": True}]
        self.assertEqual(len(self.controler("MultiEdit", file_path=str(self.f), edits=edits)), 1)
        self.assertEqual(self.controler("Edit", file_path=".portes/mel.json", old_string='"preuve": ""', new_string='"preuve": "x"'), [])

    def test_etat_casse_puis_repare(self):
        self.assertEqual(self.controler("Write", file_path=str(self.f), content="{"), [])
        self.f.write_text("{", encoding="utf-8")
        self.assertTrue(self.ecrire(0))  # la réparation montre de nouveau les accords

    def test_autres_fichiers(self):
        self.assertEqual(self.controler("Write", file_path=str(self.d / "x.json"), content='{"points":[{"id":"A","par":"C","statut":"vert"}]}'), [])
        self.assertEqual(self.controler("Read", file_path=str(self.f)), [])
        self.assertTrue(self.controler("Write", file_path=str(self.d / ".portes/config.json"), content='{"branche_production": ""}'))

    def test_commandes_sans_question(self):
        for c in ("npm test", "cat .portes/mel.json", "ls .portes && git add .portes && git commit -m 'porte 6'", "git status",
                  "python scripts/porte.py init liste.md --etat .portes/x.json", "python scripts/porte.py check .portes/mel.json 2>&1 | tail -3",
                  "python scripts/porte.py sceller .portes/mel.json", "python scripts/porte.py sceller .portes/mel.json --revu ML2",
                  "cat .portes/mel.json > /dev/null", "grep -c vert .portes/mel.json > compte.txt",
                  "cat > notes.md <<'EOF'\nvoir .portes/mel.json\nEOF", "Get-Content .portes/mel.json"):
            self.assertEqual(self.controler("Bash", command=c), [], c)

    def test_commandes_avec_question(self):
        for c in ("sed -i 's/rouge/vert/' .portes/mel.json", "echo '{}' > .portes/mel.json", "rm -rf .portes", "cp faux.json .portes/mel.json",
                  "cd .portes && sed -i 's/a/b/' mel.json", "cd .portes; echo x > mel.json", "git checkout -- .portes/mel.json",
                  "python -c \"open('.portes/mel.json','w')\"", "python - <<'E'\nopen('.portes/mel.json','w')\nE",
                  "Set-Content .portes\\mel.json '{}'", "python scripts/porte.py sceller .portes/mel.json --revu ML2,ML15",
                  "cd .portes && python ../scripts/porte.py sceller mel.json --revu ML15",
                  "python scripts/porte.py sceller .portes/absent.json --revu ML15 || true"):
            try:
                r = self.controler("PowerShell" if c.startswith("Set-") else "Bash", command=c)
            except OSError:
                r = ["erreur transformée en question par main()"]
            self.assertTrue(r, c)

    def test_variable_simple(self):
        """Vu à l'essai du 23 décembre 2026 : l'IA range le chemin de porte.py dans une variable."""
        etat = ".portes/" + self.f.name
        for c in (f"P=outils/porte.py; PYTHONIOENCODING=utf-8 python $P sceller {etat}; python $P check {etat} --avant-publication; git status --short",
                  f'P="outils/porte.py"\npython "$P" check {etat}', f"P=outils/porte.py && python ${{P}} resume {etat}"):
            self.assertEqual(self.controler("Bash", command=c), [], c)
        for c in (f"P=autre.py; python $P {etat}", f"P=outils/porte.py; P=autre.py; python $P {etat}", f"python $P {etat}",
                  f"P=outils/porte.py; read P < x; python $P {etat}", f"P=$(cat x); python $P {etat}", f"F={etat}; rm $F",
                  "D=.portes; rm -rf $D"):
            self.assertTrue(self.controler("Bash", command=c), c)

    def test_message_clair(self):
        self.assertEqual(set(h.EXPLICATIONS), {"accord", "derogation", "renouvellement", "allegement", "reglages", "illisible"})
        cas = [self.ecrire(1, statut="vert", preuve="accord donné dans la conversation", par="Camille Roux"),
               self.ecrire(0, derogation={"raison": "urgence", "date": "2026-12-22", "par": "Camille Roux"}),
               self.ecrire(2, version="def"), self.ecrire(0, bloquant=False), self.controler("Bash", command="rm -rf .portes")]
        for constats, genre in zip(cas, ("accord", "derogation", "renouvellement", "allegement", "illisible")):
            m = h.message(constats)
            self.assertEqual(constats[0].genre, genre)
            self.assertIn(h.EXPLICATIONS[genre][1], m)
            self.assertNotIn("\n", m)  # la fenêtre ignore les retours à la ligne
        for genre, (effet, _) in h.EXPLICATIONS.items():  # l'essentiel tient dans la partie visible de la fenêtre
            visible = h.message([h.Constat("x", genre)])[:150]
            self.assertIn(effet, visible)
            self.assertIn("Refuse si l'IA ne te l'a pas expliqué avant.", visible)
        melange = h.message(cas[0] + cas[3])  # le changement le plus risqué est annoncé en premier
        self.assertIn(h.EXPLICATIONS["allegement"][0], melange[:150])
        self.assertIn("Refuse si l'IA ne te l'a pas expliqué avant.", melange[:150])
        self.assertIn("rm -rf .portes", h.message(cas[4]))
        self.assertIn("et 2 autre(s)", h.message(cas[0] * 10))

    def test_sortie_json(self):
        def lancer(entree):
            r = subprocess.run([sys.executable, str(ICI / "hook_validation.py")], input=entree, capture_output=True)
            self.assertEqual(r.returncode, 0)
            return r.stdout.decode("utf-8")
        demande = lambda c: json.dumps({"tool_name": "Bash", "tool_input": {"command": c}, "cwd": str(self.d)}).encode()  # noqa: E731
        s = json.loads(lancer(demande("rm -rf .portes")))["hookSpecificOutput"]
        self.assertEqual((s["hookEventName"], s["permissionDecision"]), ("PreToolUse", "ask"))
        self.assertEqual(lancer(demande("npm test")), "")
        self.assertEqual(lancer(b"pas du json"), "")
        # contrôle en panne : bloqué, sans faire trancher le responsable
        r = subprocess.run([sys.executable, str(ICI / "hook_validation.py")], capture_output=True,
                           input=demande("python scripts/porte.py sceller .portes/absent.json --revu ML15"))
        self.assertEqual((r.returncode, r.stdout), (2, b""))


if __name__ == "__main__":
    unittest.main()
