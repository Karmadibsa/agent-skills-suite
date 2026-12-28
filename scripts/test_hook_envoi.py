#!/usr/bin/env python3
"""Tests de hook_envoi.py sur de vrais dépôts Git temporaires. Les fausses clés sont assemblées ici pour ne pas être publiées."""
import json
import shutil
import subprocess
import sys
import tempfile
import time
import unittest
from pathlib import Path

ICI = Path(__file__).resolve().parent
sys.path.insert(0, str(ICI))
import hook_envoi  # noqa: E402
CLE = "sk-" + "ant-" + "api03-Qw7eRt9yUiOpAsDfGhJkLz"
JETON = "gh" + "p_" + "aB3dE5fG7hI9jK1lM3nO5pQ7rS9tU1vW3xY5"


class Envoi(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        """Un dépôt modèle, copié pour chaque test : bien moins de commandes Git."""
        cls.modele = tempfile.TemporaryDirectory(ignore_cleanup_errors=True)
        cls.addClassCleanup(cls.modele.cleanup)
        e, base = cls("g"), Path(cls.modele.name)
        e.d = base / "projet"
        e.g("init", "-q", "--bare", "distant.git", ou=base)
        e.g("init", "-q", "-b", "main", "projet", ou=base)
        e.g("remote", "add", "origin", "../distant.git")
        e.ecrire(".gitignore", "docs/prive/\n.env\n")
        e.ecrire("a.txt", "bonjour\n")
        e.commit("depart")
        e.g("push", "-q", "-u", "origin", "main")

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(ignore_cleanup_errors=True)
        self.addCleanup(self.tmp.cleanup)
        shutil.copytree(self.modele.name, self.tmp.name, dirs_exist_ok=True)
        self.d = Path(self.tmp.name) / "projet"

    def g(self, *args, ou=None):
        subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@example.org", "-c", "core.autocrlf=false", *args],
                       cwd=ou or self.d, check=True, capture_output=True)

    def ecrire(self, chemin, texte):
        f = self.d / chemin
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(texte, encoding="utf-8")

    def commit(self, message, *chemins):
        self.g("add", "-f", *(chemins or ["."]))
        self.g("commit", "-q", "-m", message)

    def hook(self, commande, outil="Bash", cwd=None, **params):
        e = {"tool_name": outil, "cwd": str(cwd or self.d), "tool_input": params or {"command": commande}}
        r = subprocess.run([sys.executable, str(ICI / "hook_envoi.py")], input=json.dumps(e).encode(), capture_output=True)
        return r.returncode, r.stderr.decode("utf-8"), r.stdout.decode("utf-8")

    def bloque(self, commande, *attendus, **k):
        code, err, _ = self.hook(commande, **k)
        self.assertEqual(code, 2, (commande, err))
        for a in attendus:
            self.assertIn(a, err)
        self.assertNotIn(CLE, err)
        self.assertNotIn(JETON, err)

    def passe(self, commande, **k):
        self.assertEqual(self.hook(commande, **k), (0, "", ""), commande)

    def test_travail_ordinaire(self):
        self.ecrire("a.txt", "bonsoir\n")
        for c in ("git status", "git add a.txt && git commit -m x && git push", "git commit -am x", "npm test", "git push", "git log -p"):
            self.passe(c)

    def test_cle_au_commit(self):
        self.ecrire("a.txt", f"bonjour\ncle = '{CLE}'\n")
        for c in ("git commit -am x", "git add a.txt && git commit -m x", "git add -A; git commit -m x", 'git add "$F" && git commit -m x',
                  'bash -c "git commit -am x"'):
            self.bloque(c, "a.txt, ligne 2", "clé Anthropic", "Commit bloqué")
        self.passe("git commit -m x")  # rien d'indexé
        self.g("add", "a.txt")
        self.bloque("git commit -m x", "a.txt, ligne 2")
        self.bloque(f'cd "{self.d.as_posix()}" && git commit -m x', "clé Anthropic", cwd=Path(self.tmp.name))
        self.bloque(f'git -C "{self.d.as_posix()}" commit -m x', "clé Anthropic", cwd=Path(self.tmp.name))

    def test_nouveau_fichier(self):
        self.ecrire("src/n.js", f"const t='{JETON}'\n")
        self.bloque("git add src && git commit -m x", "src/n.js, ligne 1", "jeton GitHub")
        self.passe("git add a.txt && git commit -m x")

    def test_cle_effacee_reste_dans_l_historique(self):
        self.ecrire("a.txt", CLE + "\n")
        self.commit("oups")
        self.ecrire("a.txt", "propre\n")
        self.commit("nettoyage")
        for c in ("git push", "git push origin main", "git push origin HEAD:refs/heads/x", "git push --all", "git add . && git commit -m x; git push"):
            self.bloque(c, "Envoi bloqué", "historique")
        for c in ("git push --dry-run", "git push origin --delete x", "git push origin :x"):
            self.passe(c)
        self.g("push", "-q")
        self.passe("git push")  # déjà sur le distant : plus rien à bloquer ici

    def branche(self, nom, contenu):
        self.g("switch", "-q", "-c", nom)
        self.ecrire(f"{nom}.txt", contenu)
        self.commit(nom)
        self.g("switch", "-q", "main")

    def test_cle_ajoutee_pendant_une_fusion(self):
        self.branche("cote", "propre\n")
        self.ecrire("b.txt", "b\n")
        self.commit("b")
        self.g("merge", "-q", "--no-commit", "--no-ff", "cote")
        self.ecrire("a.txt", "bonjour\n" + CLE + "\n")
        self.ecrire("neuf.txt", JETON + "\n")
        self.ecrire("docs/prive/f.md", "x\n")
        self.commit("fusion")
        self.bloque("git push", "a.txt, ligne 2 : clé Anthropic", "neuf.txt, ligne 1 : jeton GitHub", "docs/prive/f.md")

    def test_fusion_propre(self):
        self.branche("cote", "propre\n")
        self.ecrire("b.txt", "b\n")
        self.commit("b")
        self.g("merge", "-q", "--no-ff", "-m", "fusion", "cote")
        self.passe("git push")

    def test_branches_envoyees_par_reglage(self):
        self.branche("release", CLE + "\n")
        self.passe("git push")  # main seule est envoyée, elle est propre
        self.passe("git push origin main")
        for c in ("git push origin :", "git push origin 'refs/heads/*:refs/heads/*'", "git push origin release"):
            self.bloque(c, "release.txt")
        for cle, valeur in (("remote.origin.push", "refs/heads/release:refs/heads/release"), ("remote.origin.push", "+refs/heads/*:refs/heads/*"),
                            ("remote.origin.push", ":"), ("push.default", "matching"), ("remote.origin.mirror", "true")):
            self.g("config", cle, valeur)
            self.bloque("git push", "release.txt")
            self.g("config", "--unset", cle)
        self.bloque("git -c push.default=matching push", "release.txt")

    def test_alias_git(self):
        self.g("config", "alias.envoie", "push origin")
        self.g("config", "alias.tout", "!git add -A && git commit -m x")
        self.ecrire("a.txt", CLE + "\n")
        self.bloque("git tout", "a.txt, ligne 1")
        self.commit("oups")
        self.bloque("git envoie main", "a.txt, ligne 1")

    def test_redirections_et_variables(self):
        suites = ("git push -q -u origin main 2>&1 | grep a", "git push 2>&1 origin main", "git push origin main > j.txt", "git push >>j 2>>e",
                  "git push &> j", "git push *> $null", "git push 2>/dev/null", 'git push origin "$B" 2>&1', "git push origin $(git branch --show-current)")
        self.ecrire("a.txt", "bonsoir\n")
        for c in (*suites, "git add a.txt >/dev/null 2>&1 && git commit -m 'a > b' 2>&1"):
            self.passe(c)
        self.ecrire("a.txt", CLE + "\n")
        self.bloque("git add a.txt 2>&1 && git commit -m x > j", "a.txt, ligne 1")
        self.commit("oups")
        for c in suites:
            self.bloque(c, "a.txt, ligne 1")

    def test_dossier_dans_une_variable(self):
        self.ecrire("a.txt", CLE + "\n")
        d, sain = self.d.as_posix(), Path(self.tmp.name) / "sain"
        self.g("init", "-q", str(sain))
        formes = [f'B="{d}"; cd "$B" && git commit -am x', f'B="{d}"\ngit -C "$B" commit -am x']
        if sys.platform == "win32":
            formes.append(f'cd "/{d[0].lower()}{d[2:]}" && git commit -am x')
        for c in formes:
            self.bloque(c, "a.txt, ligne 1", cwd=sain)
        for c in ('cd "$INCONNU" && git commit -am x', "mkdir n && cd n && git init && git commit -m x"):
            self.bloque(c, "impossible de vérifier", cwd=sain)
        self.passe('cd "$INCONNU" && ls', cwd=sain)

    def test_autre_depot_distant(self):
        self.ecrire("a.txt", CLE + "\n")
        self.commit("oups")
        self.g("push", "-q")
        self.g("remote", "add", "public", str(Path(self.tmp.name) / "distant.git"))
        self.bloque("git push public main", "clé Anthropic")

    def test_fichiers_prives(self):
        self.ecrire("docs/prive/note.md", "note\n")
        self.ecrire("conf/.env.local", "A=1\n")
        self.ecrire(".env.example", "A=\n")
        self.bloque("git add -f docs/prive && git commit -m x", "docs/prive/note.md", "ajouté de force")
        self.bloque("git add conf && git commit -m x", "conf/.env.local : fichier sensible")
        self.passe("git add .env.example && git commit -m x")
        self.commit("force", "docs/prive/note.md")
        self.bloque("git push", "docs/prive/note.md")

    def test_liste_et_exception(self):
        self.ecrire(".claude/prive.txt", "# chantier local\nsocle/ci/\nbrouillon-*\n!tests/\n")
        self.ecrire("socle/ci/x.yml", "a: 1\n")
        self.ecrire("notes/brouillon-1.md", "a\n")
        self.ecrire("tests/faux.txt", CLE + "\n")
        self.bloque("git add socle && git commit -m x", "socle/ci/x.yml : chemin privé")
        self.bloque("git add notes && git commit -m x", "brouillon-1.md")
        self.passe("git add tests && git commit -m x")

    def test_changer_la_liste(self):
        """Retirer une protection : question qui dit laquelle. En ajouter une : rien. Illisible : bloqué."""
        self.ecrire(".claude/prive.txt", "# note\nsocle/ci/\nplans/\n!tests/\n")
        f = str(self.d / ".claude/prive.txt")

        def question(r, *attendus):
            self.assertEqual(r[0], 0, r)
            d = json.loads(r[2])["hookSpecificOutput"]
            self.assertEqual(d["permissionDecision"], "ask")
            for a in attendus:
                self.assertIn(a, d["permissionDecisionReason"])
            return d["permissionDecisionReason"]

        retrait = question(self.hook("", "Write", file_path=f, content="socle/ci/\n!tests/\n"), "arrêter de protéger : plans/.")
        self.assertNotIn("socle", retrait)
        question(self.hook("", "Edit", file_path=f, old_string="plans/\n", new_string=""), "plans/")
        question(self.hook("", "Edit", file_path=f, old_string="!tests/", new_string="!tests/\n!plans/x"), "plans/x")
        question(self.hook("", "MultiEdit", file_path=f, edits=[{"old_string": "# note", "new_string": "# n"}, {"old_string": "socle/ci/", "new_string": ""}]), "socle/ci/")
        for c in ("rm .claude/prive.txt", "git rm .claude/prive.txt"):
            question(self.hook(c), "supprimer la liste")
        for r in (self.hook("", "Write", file_path=f, content="docs/da/\nplans/\nsocle/ci/\n"),
                  self.hook("", "Edit", file_path=f, old_string="plans/", new_string="plans/\ndocs/da/"),
                  self.hook("", "Edit", file_path=f, old_string="# note", new_string="# autre")):
            self.assertEqual(r, (0, "", ""))
        for c in ("echo '!a' >> .claude/prive.txt", "sed -i d .claude/prive.txt", "git -C . checkout HEAD~1 -- .claude/prive.txt", "cat x > .claude/prive.txt",
                  'echo > "/tmp/mon projet/.claude/prive.txt"', 'echo >"/tmp/mon projet/.claude/prive.txt"', 'echo a 1>> "C:/mon projet/.claude/prive.txt" 2>&1',
                  'echo >| "/tmp/mon projet/.claude/prive.txt"', 'git -C "/tmp/x add y" checkout -- .claude/prive.txt'):
            self.bloque(c, "outil d'édition")
        for c in ("cat .claude/prive.txt", "git log -- .claude/prive.txt", "git diff .claude/prive.txt 2>&1", 'cat "/tmp/mon projet/.claude/prive.txt" 2>/dev/null',
                  'git -C "/tmp/mon projet" log -- .claude/prive.txt > /dev/null', "git add .claude/prive.txt 2>/dev/null; git commit -qm x"):
            self.passe(c)

    def test_faux_positifs(self):
        self.ecrire("doc.md", "\n".join(["AKIA" + "IOSFODNN7EXAMPLE", "sk-ant-" + "x" * 30, "postgres://user:password@db.example.org/x",
                                         "task-list-with-a-very-long-kebab-case-name-here", "postgres://u:secret123@localhost/x", "ghp_" + "0" * 36]))
        self.passe("git add doc.md && git commit -m x")

    def test_autres_cles(self):
        for v in ("AKIA" + "Q7ZP3MLK9TRW2XVB", "-----BEGIN " + "RSA PRIVATE KEY-----", "postgres://app:" + "Zk9vQ2pL@db.interne.net/x",
                  "sk_" + "live_4eC39HqLyjWDarjtT1zdp7dc", "xox" + "b-2468101214-aBcDeFgHiJkLmNoP"):
            self.ecrire("a.txt", v + "\n")
            self.bloque("git commit -am x", "a.txt, ligne 1")

    def test_message_et_script_npm(self):
        self.ecrire("package.json", '{"scripts": {"envoyer": "git push"}}')
        self.commit("jeton " + JETON)
        self.bloque("npm run envoyer", "message de commit")

    def test_controle_impossible_bloque(self):
        self.bloque("git push", "impossible de vérifier", "commande séparée", cwd=Path(self.tmp.name))
        n = Path(self.tmp.name) / "neuf"
        n.mkdir()
        self.bloque("git init && git add . && git commit -m x", "commande séparée", cwd=n)
        self.passe("git init", cwd=n)
        self.g("init", "-q", ou=n)  # étape séparée, comme demandé : le contrôle redevient possible
        self.passe("git add . && git commit -m x", cwd=n)
        self.assertEqual(self.hook("ls", cwd=Path(self.tmp.name)), (0, "", ""))

    def test_binaire_ignore(self):
        (self.d / "i.bin").write_bytes(b"\x89PNG\0" + CLE.encode())
        self.passe("git add i.bin && git commit -m x")

    def test_beaucoup_de_fichiers(self):
        (self.d / "img").mkdir()
        for i in range(1500):
            (self.d / "img" / f"{i}.png").write_bytes(b"\x89PNG\0" + b"a\n" * 50000)
        self.ecrire("img/z.txt", CLE)
        debut = time.monotonic()
        self.bloque("git add -A && git commit -m x", "img/z.txt, ligne 1")
        self.assertLess(time.monotonic() - debut, 30)

    def test_temps_ecoule(self):
        fin = hook_envoi.FIN
        self.addCleanup(setattr, hook_envoi, "FIN", fin)
        hook_envoi.FIN = 0  # main() transforme cette exception en blocage
        self.ecrire("n.txt", "x")
        with self.assertRaises(hook_envoi.GitMuet):
            hook_envoi.controler("git add n.txt && git commit -m x", self.d)
        self.assertLess(hook_envoi.DELAI, 60)

    def test_premier_commit(self):
        n = Path(self.tmp.name) / "neuf"
        self.g("init", "-q", str(n), ou=Path(self.tmp.name))
        (n / "k.txt").write_text(CLE, encoding="utf-8")
        self.bloque("git add . && git commit -m x", "k.txt, ligne 1", cwd=n)


class DansGit(Envoi):
    """Le même contrôle, lancé par Git : aucun hook Claude Code dans ces essais."""

    def setUp(self):
        super().setUp()
        r = self.installer()
        self.assertEqual(r.returncode, 0, r.stderr)

    def installer(self):
        return subprocess.run([sys.executable, str(ICI / "hook_envoi.py"), "--installer", str(self.d)], capture_output=True)

    def git(self, *args, ou=None):
        r = subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@example.org", *args], cwd=ou or self.d, capture_output=True)
        return r.returncode, r.stderr.decode("utf-8", "replace")

    def refuse(self, *args, attendu, ou=None):
        code, err = self.git(*args, ou=ou)
        self.assertNotEqual(code, 0, args)
        self.assertIn(attendu, err)
        self.assertNotIn(CLE, err)

    def test_git_commit(self):
        self.ecrire("a.txt", CLE + "\n")
        self.refuse("commit", "-qam", "x", attendu="a.txt, ligne 1")
        self.refuse("commit", "-qm", "x", "a.txt", attendu="a.txt, ligne 1")
        self.ecrire("a.txt", "bonsoir\n")
        self.assertEqual(self.git("commit", "-qam", "x")[0], 0)
        self.assertEqual(self.git("push", "-q")[0], 0)

    def test_git_push(self):
        self.ecrire("a.txt", CLE + "\n")
        self.g("commit", "-qam", "oups", "--no-verify")
        self.ecrire("a.txt", "propre\n")
        self.g("commit", "-qam", "efface")
        self.refuse("push", attendu="Envoi bloqué")
        self.refuse("push", str(Path(self.tmp.name) / "distant.git"), "HEAD:refs/heads/x", attendu="a.txt, ligne 1")
        self.g("branch", "sain", "origin/main")
        self.assertEqual(self.git("push", "-q", "origin", "sain")[0], 0)
        self.assertEqual(self.git("push", "-q", "origin", "--delete", "sain")[0], 0)

    def test_git_copie_de_travail(self):
        w = Path(self.tmp.name) / "copie"
        self.g("worktree", "add", "-q", str(w))
        (w / "k.txt").write_text(CLE, encoding="utf-8")
        self.g("add", "k.txt", ou=w)
        self.refuse("commit", "-qm", "x", attendu="k.txt, ligne 1", ou=w)

    def test_git_panne_bloque(self):
        (self.d / ".git/hooks/agent-skills/hook_envoi.py").unlink()
        self.ecrire("a.txt", "bonsoir\n")
        self.assertNotEqual(self.git("commit", "-qam", "x")[0], 0)

    def test_contournement_refuse(self):
        for c in ("git commit --no-verify -m x", "git commit -nm x", "git push --no-verify", "git -c core.hooksPath=/dev/null commit -m x",
                  "git config core.hooksPath ailleurs", "git config --unset core.hooksPath x"):
            self.bloque(c, "saute la vérification")
        for c in ("git commit -m no-verify", "git config --get core.hooksPath", "git config user.name x", "git push -n"):
            self.passe(c)
        (self.d / ".git/hooks/pre-commit").unlink()
        self.passe("git commit --no-verify -m x")

    def test_installation(self):
        self.assertEqual(self.installer().returncode, 0)  # remise à jour
        autre = self.d / ".git/hooks/pre-push"
        autre.write_text("#!/bin/sh\necho autre\n", encoding="utf-8")
        self.assertEqual(self.installer().returncode, 1)
        self.assertIn("echo autre", autre.read_text(encoding="utf-8"))
        autre.unlink()
        self.g("config", "core.hooksPath", ".husky")
        self.assertIn("Husky", self.installer().stderr.decode("utf-8"))


for _nom in [n for n in vars(Envoi) if n.startswith("test_")]:  # déjà joués par Envoi
    setattr(DansGit, _nom, None)


if __name__ == "__main__":
    unittest.main()
