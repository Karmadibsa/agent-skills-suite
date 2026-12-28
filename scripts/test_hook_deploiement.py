"""Tests du hook de mise en ligne et de la péremption des verts. Usage : python scripts/test_hook_deploiement.py"""
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ICI = Path(__file__).resolve().parent
sys.path.insert(0, str(ICI))
import hook_deploiement as h  # noqa: E402
import porte as p  # noqa: E402

CHECKLIST = ICI.parent / "docs/atelier-open-claude/checklists/06-qualite-mise-en-ligne.md"

PRODUCTION = [
    "netlify deploy --prod",
    "npx netlify-cli@17 deploy --dir=dist --prod",
    "netlify deploy -p -d dist",
    "npm run build && netlify deploy --prod",
    "npm run build\nvercel --prod",
    "vercel deploy --target=production",
    "npx --yes vercel@latest --prod --yes",
    "vercel promote https://x.vercel.app",
    "NODE_ENV=production wrangler deploy",
    "$env:CI='1'; wrangler pages deploy dist",
    "pnpm exec firebase deploy --only hosting",
    "bash -c 'cd . && netlify deploy --prod'",
    'powershell -NoProfile -Command "netlify deploy --prod"',
    "(fly deploy)",
    "npm run deploy",
    "npm run enligne",
    "yarn enligne",
    "git push origin main",
    "git push origin HEAD:main",
    "git push --force origin +refs/heads/main",
    "git push",
    "git -C . push origin main",
    "echo l'essai; netlify deploy --prod",
    "netlify deploy \\\n  --prod",
]
AUTRES = [
    "netlify deploy",
    "netlify deploy --dir=dist --alias essai",
    "vercel",
    "vercel build --prod",
    "vercel rollback",
    "vercel pull --environment=production",
    "wrangler pages deploy dist --branch essai",
    "wrangler deploy --dry-run",
    "firebase hosting:channel:deploy essai",
    "netlify deploy --prod --help",
    "npm run apercu",
    "npm test",
    "git push origin feat/x",
    "git push origin main:essai",
    "git push --tags",
    "git push --dry-run origin main",
    'git commit -m "netlify deploy --prod"',
    'echo "npm run x && netlify deploy --prod"',
    "grep -rn 'vercel --prod' docs",
    "# netlify deploy --prod",
    "cat <<'EOF' > notes.md\nnetlify deploy --prod\nEOF",
    "",
]


class Hook(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(ignore_cleanup_errors=True)
        self.d = Path(self.tmp.name) / "projet été"
        self.d.mkdir()
        self.git("init", "-q", "-b", "main")
        self.ecrire("index.html", "<h1>Bonjour</h1>")
        self.ecrire("netlify.toml", "")
        self.ecrire("package.json", json.dumps({"scripts": {
            "deploy": "node publier.js", "enligne": "netlify deploy --prod", "apercu": "netlify deploy", "test": "node t.js"}}))

    def tearDown(self):
        self.tmp.cleanup()

    def git(self, *a):
        subprocess.run(["git", "-C", str(self.d), *a], check=True, capture_output=True)

    def ecrire(self, nom, texte):
        f = self.d / nom
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(texte, encoding="utf-8")

    def lancer(self, commande="netlify deploy --prod", outil="Bash", cwd=None):
        r = subprocess.run([sys.executable, str(ICI / "hook_deploiement.py")], capture_output=True,
                           input=json.dumps({"tool_name": outil, "tool_input": {"command": commande}, "cwd": str(cwd or self.d)}).encode())
        return r.returncode, r.stderr.decode("utf-8")

    def cli(self, *a):
        return subprocess.run([sys.executable, str(ICI / "porte.py"), *a], cwd=self.d, capture_output=True).returncode

    def etat(self):
        return json.loads((self.d / ".portes/mel.json").read_text(encoding="utf-8"))

    def ouvrir(self, vert=True, sceller=True):
        self.assertEqual(self.cli("init", str(CHECKLIST), "--etat", ".portes/mel.json", "--niveau", "module"), 0)
        if vert:
            e = self.etat()
            for x in e["points"]:
                if not x.get("apres"):
                    x.update(statut="vert", preuve="essai")
                    if x["type"] == "Responsable":
                        x["par"] = "Camille Roux"
            self.ecrire(".portes/mel.json", json.dumps(e))
            if sceller:
                self.assertEqual(self.cli("sceller", ".portes/mel.json"), 0)

    def test_commandes(self):
        for c in PRODUCTION:
            self.assertTrue(h.deploiement(c, self.d, {"main"}), c)
        for c in AUTRES:
            self.assertFalse(h.deploiement(c, self.d, {"main"}), c)

    def test_sans_portes_rien_ne_change(self):
        self.assertEqual(self.lancer(), (0, ""))

    def test_porte_non_ouverte_ou_rouge(self):
        self.ecrire(".portes/juridique.json", json.dumps({"checklist": "05-juridique.md", "points": []}))
        code, msg = self.lancer()
        self.assertEqual(code, 2)
        self.assertIn("pas ouverte", msg)
        self.ouvrir(vert=False)
        for outil in ("Bash", "PowerShell"):
            code, msg = self.lancer(outil=outil)
            self.assertEqual(code, 2)
            self.assertIn("ML2", msg)
            self.assertLess(msg.index("ML33"), msg.index("ML2 "))  # la décision du responsable passe en premier
        self.assertEqual(self.lancer("npm test"), (0, ""))
        self.assertEqual(self.lancer(outil="Read"), (0, ""))

    def test_verte_puis_perimee_puis_revue(self):
        self.ouvrir()
        self.assertEqual(self.lancer(), (0, ""))  # les points « après publication » ne bloquent pas
        self.assertEqual(self.cli("check", ".portes/mel.json"), 1)  # mais la porte entière n'est pas finie
        self.assertEqual(self.cli("check", ".portes/mel.json", "--avant-publication"), 0)
        self.git("add", "-A")
        self.git("-c", "user.name=t", "-c", "user.email=t@example.org", "commit", "-qm", "x")
        self.ecrire("docs/HANDOFF.md", "note")
        self.assertEqual(self.lancer(), (0, ""))  # un commit ou la passation ne périme rien
        self.ecrire("index.html", "<h1>Changé</h1>")
        code, msg = self.lancer()
        self.assertEqual(code, 2)
        self.assertIn("à revérifier", msg)
        self.assertEqual(self.cli("sceller", ".portes/mel.json"), 1)  # jamais renouvelé en silence
        self.assertEqual(self.lancer()[0], 2)
        ids = ",".join(x["id"] for x in self.etat()["points"])
        self.assertEqual(self.cli("sceller", ".portes/mel.json", "--revu", ids), 0)
        self.assertEqual(self.lancer(), (0, ""))

    def test_fichier_ajoute_ou_supprime(self):
        self.ouvrir()
        self.ecrire("nouveau.html", "x")
        self.assertEqual(self.lancer()[0], 2)
        (self.d / "nouveau.html").unlink()
        self.assertEqual(self.lancer()[0], 0)
        (self.d / "index.html").unlink()
        self.assertEqual(self.lancer()[0], 2)

    def test_motifs_limitent_la_peremption(self):
        pt = {"id": "A", "type": "Auto", "bloquant": True, "statut": "vert", "preuve": "x", "fichiers": ["*.css"]}
        p.sceller({"points": [pt]}, {"a.css": "1", "b.html": "1"}, set())
        self.assertFalse(p.perime(pt, {"a.css": "1", "b.html": "2"}))
        self.assertTrue(p.perime(pt, {"a.css": "2", "b.html": "1"}))

    def test_non_scelle_bloque(self):
        self.ouvrir(sceller=False)
        self.assertIn("non scellés", self.lancer()[1])

    def test_derogation_accepte(self):
        self.ouvrir()
        e = self.etat()
        e["points"][0].update(statut="rouge", derogation={"raison": "r", "date": "2026-12-22", "par": "Camille Roux"})
        self.ecrire(".portes/mel.json", json.dumps(e))
        self.assertEqual(self.lancer(), (0, ""))

    def test_etat_ou_config_casse(self):
        self.ouvrir()
        self.ecrire(".portes/config.json", "{")
        self.assertEqual(self.lancer()[0], 2)
        self.assertEqual(self.lancer("npm test")[0], 0)
        (self.d / ".portes/config.json").unlink()
        self.ecrire(".portes/mel.json", "{")
        self.assertEqual(self.lancer()[0], 2)
        self.assertEqual(self.lancer("npm test")[0], 0)

    def test_config(self):
        self.ouvrir(vert=False)
        self.assertEqual(self.lancer("rsync -a dist/ serveur:/prod")[0], 0)
        self.ecrire(".portes/config.json", json.dumps({"commandes": ["rsync .*prod"], "branche_production": "live"}))
        self.assertEqual(self.lancer("rsync -a dist/ serveur:/prod")[0], 2)
        self.assertEqual(self.lancer("git push origin main")[0], 0)
        self.assertEqual(self.lancer("git push origin live")[0], 2)

    def test_autre_dossier(self):
        self.ouvrir(vert=False)
        (self.d / "src").mkdir()
        self.assertEqual(self.lancer(cwd=self.d / "src")[0], 2)
        self.assertEqual(self.lancer(f'cd "{self.d.as_posix()}" && netlify deploy --prod', cwd=self.tmp.name)[0], 2)

    def test_entree_illisible(self):
        r = subprocess.run([sys.executable, str(ICI / "hook_deploiement.py")], input=b"pas du json", capture_output=True)
        self.assertEqual(r.returncode, 0)
        self.assertIn("non fait", r.stderr.decode("utf-8"))

    def test_panne_sur_une_mise_en_ligne(self):
        """Dans le doute : bloquer, sans question au responsable."""
        for brut, code in ((b"netlify deploy --prod", 2), (b'{"tool_name": "Bash", "tool_input": "git push"}', 2), (b'{"tool_name": "Bash", "tool_input": "ls"}', 0)):
            r = subprocess.run([sys.executable, str(ICI / "hook_deploiement.py")], input=brut, capture_output=True)
            self.assertEqual((r.returncode, r.stdout), (code, b""), brut)

    def test_redirections_et_branche_inconnue(self):
        self.ouvrir(vert=False)
        (self.d / "netlify.toml").write_text("", encoding="utf-8")
        for c in ("git push > journal", "git push 2> err", "git push 2>&1 | tail", 'git push origin "$B"', "git push origin main 2>&1"):
            self.assertEqual(self.lancer(c)[0], 2, c)
        for c in ("git push origin essai 2>&1", "git push origin essai > main"):
            self.assertEqual(self.lancer(c)[0], 0, c)

    def test_apres_publication(self):
        t = CHECKLIST.read_text(encoding="utf-8")
        pts = p.extraire(t)
        p.marquer_apres(pts, t)
        self.assertEqual([x["id"] for x in pts if x.get("apres")], [f"ML{i}" for i in range(34, 40)])
        with self.assertRaises(ValueError):
            p.marquer_apres(p.extraire(t), "Après publication : ZZ1")


if __name__ == "__main__":
    unittest.main()
