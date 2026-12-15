"""Contrat, droits et vérification de la reprise fictive, sans accès réseau."""
from contextlib import redirect_stderr
from io import StringIO
import json
from pathlib import Path
import re
import sys
import tempfile
import unittest
from zipfile import ZipFile

KIT = Path(__file__).resolve().parents[1] / "skills/product-spec-docs/assets/reprise"
sys.path.insert(0, str(KIT))
import construire as guide
import flux


class Reprise(unittest.TestCase):
    def setUp(self):
        self.pages = guide.lire("corpus.json")
        self.contract = guide.lire("openapi.json")

    def test_routes_et_erreurs(self):
        for op, args, expected in [
            ("lire", {}, 200), ("lire", {"panne": True}, 503),
            ("ajouter", {"source": "CRM", "destination": "ERP"}, 201),
            ("ajouter", {"source": "CRM", "destination": "CRM"}, 422),
        ]:
            with self.subTest(op=op, status=expected), redirect_stderr(StringIO()) as log:
                status, body = flux.executer(op, **args)
                self.assertEqual(status, expected)
                method, path = flux.ROUTES[op].split()
                response = self.contract["paths"][path][method.lower()]["responses"][str(status)]
                if expected >= 400:
                    self.assertEqual(response["description"], body["code"])
                    event = json.loads(log.getvalue())
                    self.assertEqual(body["traceId"], event["traceId"])
                    self.assertEqual(body["code"], event["code"])
                    self.assertNotIn("CRM", log.getvalue())
                    self.assertIn(body["aide"][1:], [page["id"] for page in self.pages])
                else:
                    self.assertEqual(log.getvalue(), "")
                    self.assertEqual((body[0] if op == "lire" else body)["destination"], "ERP")

    def test_ecarts(self):
        for mutation in ("route", "erreur", "preuve", "doublon", "role", "version"):
            with self.subTest(mutation=mutation), self.assertRaises(ValueError):
                pages, contract = guide.lire("corpus.json"), guide.lire("openapi.json")
                if mutation == "route":
                    contract["paths"].clear()
                elif mutation == "erreur":
                    pages.pop(1)
                elif mutation == "preuve":
                    pages[0]["statut"] = "vérifié"
                elif mutation == "doublon":
                    pages.append(pages[0])
                elif mutation == "role":
                    pages[0]["roles"] = ["inconnu"]
                else:
                    pages[0]["version"] = "0.9"
                guide.verifier(pages, contract)

    def test_diffusion(self):
        with tempfile.TemporaryDirectory() as folder:
            dest = Path(folder)
            for role in sorted(guide.PUBLICS):
                guide.construire(role, dest / role)
                html = (dest / role / "index.html").read_text(encoding="utf-8")
                with ZipFile(dest / role / "guides.zip") as archive:
                    self.assertIsNone(archive.testzip())
                    index = archive.read("README.md").decode()
                    for link in re.findall(r"\]\(([^)]+)\)", index):
                        self.assertIn(link, archive.namelist())
                    for p in self.pages:
                        allowed = role in p["roles"] and p["version"] == guide.VERSION
                        self.assertEqual(p["titre"] in html, allowed)
                        self.assertEqual(p["titre"] in index, allowed)
                        self.assertEqual(p["id"] + ".md" in archive.namelist(), allowed)
                    self.assertEqual("diagnostic.svg" in archive.namelist(), role == "admin")
                    self.assertEqual("openapi.json" in archive.namelist(), role in ("admin","integration"))
                    if role == "integration":
                        self.assertNotIn("post", json.loads(archive.read("openapi.json"))["paths"]["/flux"])
                    if role == "metier":
                        self.assertNotIn("GLPI", html + "".join(archive.read(n).decode() for n in archive.namelist()))
            with self.assertRaises(FileExistsError):
                guide.construire("metier", dest / "admin")
            with self.assertRaises(ValueError):
                guide.construire("inconnu", dest / "inconnu")


if __name__ == "__main__":
    unittest.main()
