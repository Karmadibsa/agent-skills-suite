#!/usr/bin/env python3
"""Tests du plugin : fichiers et version, hook unique, surveillance de la protection Git."""
import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import check_plugin  # noqa: E402

CLE = "sk-" + "ant-" + "api03-Qw7eRt9yUiOpAsDfGhJkLz"


class Plugin(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(ignore_cleanup_errors=True)
        self.addCleanup(self.tmp.cleanup)
        self.d = Path(self.tmp.name) / "projet"
        self.d.mkdir()
        self.g("init", "-q")
        (self.d / "a.txt").write_text("x", encoding="utf-8")
        self.g("add", ".")
        self.g("commit", "-qm", "a")

    def g(self, *args):
        return subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@example.org", *args], cwd=self.d, check=True, capture_output=True, text=True).stdout

    def lancer(self, commande, entree):
        r = subprocess.run(commande, input=json.dumps(entree).encode(), capture_output=True)
        return r.returncode, r.stdout.decode("utf-8"), r.stderr.decode("utf-8")

    def outil(self, commande, avec=None):
        return self.lancer(avec or [sys.executable, "-B", str(ROOT / "plugin/hook_suite.py")],
                           {"tool_name": "Bash", "cwd": str(self.d), "tool_input": {"command": commande}})

    def session(self, cwd=None):
        code, sortie, _ = self.lancer([sys.executable, "-B", str(ROOT / "plugin/hook_session.py")], {"cwd": str(cwd or self.d)})
        self.assertEqual(code, 0)
        return json.loads(sortie)["hookSpecificOutput"]["additionalContext"] if sortie else ""

    def test_fichiers(self):
        self.assertEqual(check_plugin.verifier(ROOT), [])

    def test_oubli_de_version(self):
        r = Path(self.tmp.name) / "copie"
        for n in (".claude-plugin", ".codex-plugin", "plugin"):
            shutil.copytree(ROOT / n, r / n)
        (r / "skills").mkdir()
        (r / "CHANGELOG.md").write_text("## Non publié\n\n- a\n- b\n\n## 0.0.1\n", encoding="utf-8")
        p = r / ".codex-plugin/plugin.json"
        p.write_text(p.read_text(encoding="utf-8").replace('"version": "', '"version": "9'), encoding="utf-8")
        erreurs = " ".join(check_plugin.verifier(r))
        for attendu in ("version différente", "pas de section", "doit annoncer"):
            self.assertIn(attendu, erreurs)
        self.assertEqual(check_plugin.en_attente(r), 2)

    def test_relecteurs_en_lecture_seule(self):
        r = Path(self.tmp.name) / "copie"
        for n in (".claude-plugin", ".codex-plugin", "plugin", "agents"):
            shutil.copytree(ROOT / n, r / n)
        (r / "skills").mkdir()
        (r / "CHANGELOG.md").write_text("", encoding="utf-8")
        a = r / "agents/relecteur-code.md"
        a.write_text(a.read_text(encoding="utf-8").replace("tools: Read", "tools: Bash, Read").replace("name: relecteur-code", "name: autre"), encoding="utf-8")
        erreurs = " ".join(check_plugin.verifier(r))
        for attendu in ("relecteur-code.md : un relecteur", "le champ name", "02-securite-applicative-owasp-secrets.md n'existe pas"):
            self.assertIn(attendu, erreurs)
        self.assertNotIn("relecteur-interface.md : un relecteur", erreurs)

    def test_hook_unique(self):
        self.assertEqual(self.outil("ls"), (0, "", ""))
        (self.d / "a.txt").write_text(CLE, encoding="utf-8")
        code, _, erreur = self.outil("git commit -am x")
        self.assertEqual(code, 2)
        self.assertIn("a.txt, ligne 1", erreur)
        self.assertNotIn(CLE, erreur)
        (self.d / ".portes").mkdir()
        self.assertIn("Mise en ligne bloquée", self.outil("netlify deploy --prod")[2])
        code, sortie, _ = self.outil("rm -rf .portes")
        self.assertEqual((code, json.loads(sortie)["hookSpecificOutput"]["permissionDecision"]), (0, "ask"))

    def test_deux_decisions_separees(self):
        (self.d / ".portes").mkdir()
        code, sortie, erreur = self.outil("rm -rf .claude/prive.txt .portes")
        self.assertEqual((code, sortie), (2, ""))
        self.assertIn("une commande par décision", erreur)
        for c in ("rm .claude/prive.txt", "rm -rf .portes"):
            self.assertIn('"ask"', self.outil(c)[1])

    @unittest.skipUnless(shutil.which("sh"), "sh absent")
    def test_sans_python(self):
        """PATH réduit aux outils de base : aucun Python."""
        sh, outils = shutil.which("sh"), Path(self.tmp.name) / "outils"
        outils.mkdir()
        chemin = str(Path(shutil.which("dirname")).parent) if os.name == "nt" else str(outils)
        if os.name != "nt":
            for n in ("cat", "dirname"):
                (outils / n).symlink_to(shutil.which(n))

        def code(outil, commande, script="hook_suite.py"):
            e = json.dumps({"tool_name": outil, "cwd": str(self.d), "tool_input": {"command": commande}}, separators=(",", ":")).encode()
            r = subprocess.run([sh, (ROOT / "plugin/lanceur.sh").as_posix(), script], input=e, capture_output=True, cwd=self.d, env={**os.environ, "PATH": chemin})
            return r.returncode

        self.assertEqual([code("Bash", c) for c in ("ls", "npm run release", "git push", "vercel --prod", "rm .claude/prive.txt")], [0, 0, 2, 2, 2])
        (self.d / ".portes").mkdir()
        self.assertEqual([code("Bash", "npm run release"), code("Bash", "make x"), code("Write", "x"), code("Bash", "ls", "hook_session.py")], [2, 2, 0, 0])

    @unittest.skipUnless(shutil.which("sh"), "sh absent")
    def test_lanceur(self):
        sh, lanceur = shutil.which("sh"), (ROOT / "plugin/lanceur.sh").as_posix()
        (self.d / "a.txt").write_text(CLE, encoding="utf-8")
        self.assertEqual(self.outil("git commit -am 'é \\n x'", [sh, lanceur, "hook_suite.py"])[0], 2)
        self.assertEqual(self.outil("ls", [sh, lanceur, "hook_suite.py"])[0], 0)

    def test_session_sans_protection(self):
        self.assertIn("--installer", self.session())
        self.g("config", "suite.protection", "non")
        self.assertEqual(self.session(), "")
        self.assertEqual(self.session(self.tmp.name), "")  # pas un dépôt Git

    def test_session_met_a_jour(self):
        script = ROOT / "skills/start-here/assets/portes/hook_envoi.py"
        subprocess.run([sys.executable, "-B", str(script), "--installer", str(self.d)], check=True, capture_output=True)
        posee = self.d / ".git/hooks/agent-skills"
        actuelle = (posee / "version").read_text(encoding="utf-8")
        for version, attendu in (("0.0.1", True), ("99.0.0", False)):
            (posee / "version").write_text(version, encoding="utf-8")
            (posee / "porte.py").write_text("ancien", encoding="utf-8")
            self.assertEqual(self.session(), "")
            self.assertEqual((posee / "porte.py").read_text(encoding="utf-8") != "ancien", attendu, version)
        self.assertEqual(actuelle, json.loads((ROOT / ".claude-plugin/plugin.json").read_text(encoding="utf-8"))["version"])

    def test_session_respecte_un_autre_hook(self):
        f = self.d / ".git/hooks/pre-commit"
        f.parent.mkdir(exist_ok=True)
        f.write_text("#!/bin/sh\n", encoding="utf-8")
        self.assertEqual(self.session(), "")
        self.assertEqual(os.listdir(f.parent).count("agent-skills"), 0)


if __name__ == "__main__":
    unittest.main()
