#!/usr/bin/env python3
"""Hook Claude Code (PreToolUse) et hooks Git (pre-commit, pre-push) : bloque un commit ou un `git push` qui contient une clé secrète ou un fichier privé.

Contrôle, au commit, ce qui va être enregistré ; à l'envoi, tous les commits que le dépôt distant n'a pas encore
(une clé ajoutée puis effacée reste lisible dans l'historique). Bloque :
- une clé reconnaissable (Anthropic, OpenAI, GitHub, AWS, Google, Slack, Stripe, npm, clé privée, adresse avec mot de passe) ;
- un fichier sensible (.env, *.pem, *.key, id_rsa, .claude/settings.local.json...) ;
- un nouveau fichier que .gitignore écarte, donc ajouté de force ;
- un chemin listé dans .claude/prive.txt (un par ligne ; « dossier/ » ou motif ; « !chemin » pour une exception).

Retirer une protection de .claude/prive.txt demande une confirmation ; en ajouter une, non. Si le contrôle ne peut pas se faire, la commande est
bloquée et l'IA doit la relancer autrement : le responsable n'a pas à trancher une vérification technique.
La valeur trouvée n'est jamais affichée en entier. Marche sans dossier .portes/.
Installer dans Git, pour tous les outils et le terminal : python hook_envoi.py --installer [dossier du projet]
Installation dans Claude Code et limites : fiche portes-par-etape de start-here. Code 2 = commande bloquée.
"""
from __future__ import annotations

import json
import os
import re
import shlex
import shutil
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from fnmatch import fnmatch
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from hook_deploiement import GESTIONNAIRES, SHELLS, _chemin, _nettoyer, _nom, _script, _variables, sans_flux, sans_redirections, segments  # noqa: E402

LISTE = ".claude/prive.txt"
LECTURE = {"cat", "ls", "grep", "rg", "head", "tail", "less", "wc", "diff", "test", "echo", "type", "get-content", "gc", "select-string", "test-path"}
SUPPRESSION = {"rm", "del", "erase", "remove-item", "ri", "unlink"}
GIT_LECTURE = {"add", "commit", "status", "diff", "log", "show", "ls-files", "check-ignore", "blame", "grep"}
COURANTES = GIT_LECTURE | {"push", "pull", "fetch", "switch", "checkout", "branch", "merge", "rebase", "restore", "reset", "stash", "rev-parse", "remote", "config"}
SECRETS = [
    ("clé Anthropic", re.compile(r"\bsk-ant-[\w-]{20,}")),
    ("clé OpenAI", re.compile(r"\bsk-(?!ant-)(?:proj-|svcacct-|admin-)?[A-Za-z0-9_-]*[A-Za-z0-9]{20,}")),
    ("jeton GitHub", re.compile(r"\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_\w{40,})")),
    ("clé AWS", re.compile(r"\b(?:AKIA|ASIA)[0-9A-Z]{16}\b")),
    ("clé Google", re.compile(r"\bAIza[\w-]{35}")),
    ("jeton Slack", re.compile(r"\bxox[abeprs]-[\w-]{20,}")),
    ("clé Stripe", re.compile(r"\b[sr]k_live_[A-Za-z0-9]{20,}")),
    ("jeton npm", re.compile(r"\bnpm_[A-Za-z0-9]{36}\b")),
    ("clé privée", re.compile(r"-----BEGIN (?:[A-Z]+ )*PRIVATE KEY(?: BLOCK)?-----")),
    ("mot de passe dans une adresse", re.compile(r"\b(?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?|redis|amqp)://[^\s:/@\"']+:[^\s@/\"'<>{}$]{6,}@(?!localhost|127\.0\.0\.1)[\w.-]+")),
]
FACTICE = re.compile(r"example|exemple|fictif|factice|placeholder|redacted|changeme|x{6,}|0{8,}|1234567|user:password@|user:motdepasse@", re.I)
SENSIBLES = (".env", ".env.*", "*.pem", "*.key", "*.p12", "*.pfx", "id_rsa", "id_ed25519", "id_ecdsa", ".netrc", "settings.local.json")
MODELES = ("*.example", "*.sample", "*.template", "*.exemple", "*.dist")


# Un seul passage sur le texte entier ; le détail par ligne n'est cherché que s'il trouve quelque chose.
INDICE = re.compile(r"sk-|gh[pousr]_|github_pat_|AKIA|ASIA|AIza|xox[abeprs]-|[sr]k_live_|npm_|PRIVATE KEY|://[^\s/@]+@")
# Jamais ouverts : dans un projet plein de captures, les ouvrir prendrait plus d'une minute.
MEDIAS = (".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif", ".ico", ".mp3", ".wav", ".ogg", ".mp4", ".webm", ".mov", ".woff", ".woff2", ".ttf", ".otf",
          ".zip", ".gz", ".7z", ".pdf", ".exe", ".dll")
DELAI = 40  # secondes, sous la limite de 60 s du réglage : au-delà, Claude Code laisserait passer sans contrôle
FIN = time.monotonic() + DELAI


class GitMuet(Exception):
    """Contrôle impossible : Git n'a pas répondu ou le temps manque."""


def reste() -> float:
    r = FIN - time.monotonic()
    if r <= 0:
        raise GitMuet(f"trop de fichiers à lire en {DELAI} s")
    return r


def secrets_fichier(f: Path, nom: str) -> list[str]:
    """Clés d'un fichier nouveau. Un fichier binaire (octet nul au début, comme pour Git) est ignoré."""
    reste()
    if f.suffix.lower() in MEDIAS or not f.is_file() or f.stat().st_size >= 5_000_000:
        return []
    with f.open("rb") as flux:
        debut = flux.read(8000)
        if b"\0" in debut:
            return []
        texte = (debut + flux.read()).decode("utf-8", "replace")
    if not INDICE.search(texte):
        return []
    return [x for n, ligne in enumerate(texte.split("\n"), 1) if INDICE.search(ligne) for x in secrets(ligne, f"{nom}, ligne {n}")]


def git(dossier: Path, *args: str, entree: str | None = None, codes: tuple = (0,)) -> str:
    try:
        r = subprocess.run(["git", "-c", "core.quotePath=false", "-C", str(dossier), *args], capture_output=True, timeout=min(15, reste()),
                           input=None if entree is None else entree.encode("utf-8"))
    except (OSError, subprocess.TimeoutExpired) as e:
        raise GitMuet(type(e).__name__) from e
    if r.returncode not in codes:
        raise GitMuet(r.stderr.decode("utf-8", "replace").strip().split("\n")[0][:160])
    return r.stdout.decode("utf-8", "replace")


def _liste(racine: Path) -> tuple[list[str], list[str]]:
    f = racine / LISTE
    return _lire_liste(f.read_text(encoding="utf-8-sig") if f.is_file() else "")


def _lire_liste(texte: str) -> tuple[list[str], list[str]]:
    lignes = [x.strip().replace("\\", "/") for x in texte.splitlines()]
    lignes = [x for x in lignes if x and not x.startswith("#")]
    return [x for x in lignes if not x.startswith("!")], [x[1:] for x in lignes if x.startswith("!")]


def _dans(chemin: str, motifs: list[str]) -> bool:
    c = chemin.lower()
    for m in (m.lower().lstrip("/") for m in motifs):
        if not m.endswith("/"):
            trouve = fnmatch(c, m) or ("/" not in m and fnmatch(c.rsplit("/", 1)[-1], m))
        else:  # « prive/ » vaut partout, « docs/prive/ » depuis la racine, comme dans .gitignore
            trouve = f"/{m}" in f"/{c}" if m.count("/") == 1 else c.startswith(m)
        if trouve:
            return True
    return False


def fichiers_prives(racine: Path, touches: set[str], nouveaux: set[str]) -> list[str]:
    """Fichiers à ne pas publier. « nouveaux » : ceux qui entrent dans Git, comparés aussi à .gitignore."""
    prives, exceptions = _liste(racine)
    ignores: set[str] = set()
    if nouveaux:
        ignores = set(git(racine, "check-ignore", "--no-index", "--stdin", "-z", entree="\0".join(sorted(nouveaux)) + "\0", codes=(0, 1)).split("\0"))
    out = []
    for c in sorted(touches | nouveaux):
        nom = c.rsplit("/", 1)[-1].lower()
        if _dans(c, exceptions):
            continue
        if _dans(c, prives):
            out.append(f"{c} : chemin privé ({LISTE})")
        elif any(fnmatch(nom, s) for s in SENSIBLES) and not any(fnmatch(nom, m) for m in MODELES):
            out.append(f"{c} : fichier sensible")
        elif c in ignores:
            out.append(f"{c} : écarté par .gitignore, donc ajouté de force")
    return out


def secrets(texte: str, ou: str) -> list[str]:
    out = []
    for nom, motif in SECRETS:
        for m in motif.finditer(texte):
            v = m.group(0)
            if FACTICE.search(v) or (nom != "clé privée" and len(set(v)) < 10):
                continue
            debut = "" if nom in ("clé privée", "mot de passe dans une adresse") else f" ({v[:6]}…)"
            out.append(f"{ou} : {nom}{debut}")
    return out


def secrets_diff(diff: str, racine: Path) -> list[str]:
    """Clés dans les lignes ajoutées d'un diff produit avec -U0.

    Une fusion a un diff combiné (« @@@ », une colonne par parent) : seule une ligne absente de tous les parents y est nouvelle.
    """
    exceptions, out, chemin, n, entete, colonnes = _liste(racine)[1], [], "", 0, False, 1
    for ligne in diff.split("\n"):
        if ligne.startswith(("diff --git ", "diff --cc ", "diff --combined ")):
            entete = True
        elif entete and ligne.startswith("+++ "):
            chemin = ligne[4:].strip().strip('"').removeprefix("b/")
        elif ligne.startswith("@@"):
            m, entete = re.search(r"\+(\d+)", ligne), False
            n, colonnes = int(m.group(1)) if m else 0, len(ligne) - len(ligne.lstrip("@")) - 1
        elif not entete and ligne and "-" not in ligne[:colonnes] and set(ligne[:colonnes]) <= {"+", " "}:
            if ligne[:colonnes] == "+" * colonnes and INDICE.search(ligne) and not _dans(chemin, exceptions):
                out += secrets(ligne[colonnes:], f"{chemin}, ligne {n}")
            n += 1
    return out


DIFF = ("-U0", "--no-color", "--no-ext-diff", "--no-textconv", "--src-prefix=a/", "--dst-prefix=b/")


def _z(texte: str) -> set[str]:
    return {x for x in texte.split("\0") if x.strip()}


def ajouts(racine: Path, dossier: Path, args: list[str]) -> set[str]:
    """Fichiers qu'un `git add` de la même commande ajouterait (simulation, rien n'est modifié)."""
    try:
        simple = [a for a in args if a not in ("-v", "--verbose", "-p", "--patch", "-i", "-q")]
        return set(re.findall(r"^add '(.*)'$", git(dossier, "add", "-n", *simple), re.M))
    except GitMuet:  # variable du shell, fichier pas encore créé : prendre tout ce qui a changé
        return _z(git(racine, "ls-files", "-mo", "--exclude-standard", "-z"))


def controle_commit(dossier: Path, args: list[str], ajoutes: set[str]) -> list[str]:
    racine = Path(git(dossier, "rev-parse", "--show-toplevel").strip())
    touches = _z(git(racine, "diff", "--cached", "--name-only", "--diff-filter=ACMRT", "-z"))
    nouveaux = _z(git(racine, "diff", "--cached", "--name-only", "--diff-filter=A", "-z"))
    out = secrets_diff(git(racine, "diff", "--cached", *DIFF), racine)
    if any(a == "--all" or re.fullmatch(r"-[a-zA-Z]*a[a-zA-Z]*", a) for a in args) or "--" in args or "-o" in args or "--only" in args:
        ajoutes = ajoutes | _z(git(racine, "diff", "--name-only", "--diff-filter=ACMRT", "-z"))
    if ajoutes:
        suivis = _z(git(racine, "ls-files", "-z"))
        connus, neufs = sorted(ajoutes & suivis), sorted(ajoutes - suivis)
        if connus:
            out += secrets_diff(git(racine, "diff", *DIFF), racine)
        exceptions = _liste(racine)[1]
        with ThreadPoolExecutor(8) as lecteurs:
            for trouve in lecteurs.map(lambda c: secrets_fichier(racine / c, c), [c for c in neufs if not _dans(c, exceptions)]):
                out += trouve
        touches, nouveaux = touches | ajoutes, nouveaux | set(neufs)
    return fichiers_prives(racine, touches, nouveaux) + out


def _sources(racine: Path, refs: list[str], depot: str, reglages: list[str]) -> list[str]:
    """Branches réellement envoyées : celles de la commande, sinon celles des réglages Git, sinon la branche courante."""
    lire = lambda cle: git(racine, *reglages, "config", "--get-all", cle, codes=(0, 1)).split()  # noqa: E731
    if not refs:
        if lire(f"remote.{depot}.mirror")[-1:] == ["true"]:
            return ["--branches", "--tags"]
        refs = lire(f"remote.{depot}.push")
        if not refs and lire("push.default")[-1:] == ["matching"]:
            refs = [":"]
        if not refs:
            return ["HEAD"]
    out = []
    for r in refs:
        r = r.lstrip("+")
        source = r.split(":")[0]
        if r == ":":
            out.append("--branches")
        elif "*" in source:
            out.append(f"--glob={source}")
        elif source and source != "tag" and not source.startswith("^"):
            out.append(source)
    return out


def controle_push(dossier: Path, args: list[str], reglages: list[str]) -> list[str]:
    if {"--dry-run", "-n", "--delete", "-d", "--help", "-h"} & set(args):
        return []
    racine = Path(git(dossier, "rev-parse", "--show-toplevel").strip())
    libres, i, depot = [], 0, None
    while i < len(args):
        if args[i] in ("-o", "--push-option", "--repo", "--receive-pack", "--exec"):
            depot = args[i + 1] if args[i] == "--repo" and i + 1 < len(args) else depot
            i += 1
        elif not args[i].startswith("-"):
            libres.append(args[i])
        i += 1
    distants = git(racine, "remote").split()
    if libres:
        depot = libres[0]
    if not depot:
        branche = git(racine, "branch", "--show-current").strip()
        for cle in (f"branch.{branche}.pushRemote", "remote.pushDefault", f"branch.{branche}.remote"):
            depot = depot or git(racine, "config", "--get", cle, codes=(0, 1)).strip()
        depot = depot or "origin"
    sources = _sources(racine, libres[1:], depot, reglages)
    if not sources and "--tags" not in args:  # « :branche » : suppression
        return []
    if any(not x.startswith("--") and not git(racine, "rev-parse", "--verify", "--quiet", x, codes=(0, 1, 128)).strip() for x in sources):
        sources = ["--branches", "--tags"]  # variable du shell : nom inconnu, tout contrôler
    if {"--all", "--mirror", "--branches"} & set(args):
        sources = ["--branches", "--tags"]
    elif "--tags" in args or "--follow-tags" in args:
        sources = [*sources, "--tags"]
    portee = [*sources]
    if depot in distants:
        portee += ["--not", f"--remotes={depot}"]
    return controle_portee(racine, portee)


def controle_portee(racine: Path, portee: list[str]) -> list[str]:
    """Contrôle les commits désignés par des arguments de git log."""
    portee = ["--cc", *portee, "--"]  # --cc : sans quoi git log ne montre rien pour un commit de fusion
    touches = _z(git(racine, "log", "--format=", "--name-only", "--diff-filter=ACMRT", "-z", *portee))
    nouveaux = _z(git(racine, "log", "--format=", "--name-only", "--diff-filter=A", "-z", *portee))
    out = fichiers_prives(racine, {c.strip("\n") for c in touches}, {c.strip("\n") for c in nouveaux})
    out += secrets_diff(git(racine, "log", "--format=", "-p", *DIFF, *portee), racine)
    return out + secrets(git(racine, "log", "--format=%B", *portee), "message de commit")


MARQUE = "agent-skills : hook_envoi"
LANCEUR = """#!/bin/sh
# {marque} — bloque une clé secrète ou un fichier privé. Remis à jour par : hook_envoi.py --installer
script="$(dirname "$0")/agent-skills/hook_envoi.py"
for p in python3 python py; do
  if "$p" -c "" </dev/null >/dev/null 2>&1; then exec "$p" -B "$script" --git {nom} "$@"; fi
done
echo "Bloqué : Python est introuvable, impossible de vérifier s'il y a une clé secrète." >&2
exit 1
"""


class Contournement(Exception):
    """La commande saute le contrôle installé dans Git."""


def dossier_hooks(dossier: Path) -> Path:
    return (dossier / git(dossier, "rev-parse", "--git-path", "hooks").strip()).resolve()


def installe(dossier: Path) -> bool:
    f = dossier_hooks(dossier) / "pre-commit"
    return f.is_file() and MARQUE in f.read_text(encoding="utf-8", errors="replace")


def version_suite() -> str:
    """Version du plugin qui contient ce script ; « 0 » pour une copie isolée."""
    for d in Path(__file__).resolve().parents:
        f = d / ".claude-plugin/plugin.json"
        if f.is_file():
            return str(json.loads(f.read_text(encoding="utf-8")).get("version") or "0")
    return "0"


def installer(dossier: Path) -> int:
    """Pose pre-commit et pre-push. Vaut pour toutes les copies de travail (worktrees) du dépôt."""
    racine = Path(git(dossier, "rev-parse", "--show-toplevel").strip())
    hooks = dossier_hooks(racine)
    if git(racine, "config", "--get", "core.hooksPath", codes=(0, 1)).strip():
        print(f"Non installé : ce dépôt range ses hooks ailleurs ({hooks}, par exemple avec Husky). Y ajouter la vérification à la main.", file=sys.stderr)
        return 1
    for nom in ("pre-commit", "pre-push"):
        f = hooks / nom
        if f.exists() and MARQUE not in f.read_text(encoding="utf-8", errors="replace"):
            print(f"Non installé : {f} existe déjà et vient d'ailleurs. Rien n'a été modifié.", file=sys.stderr)
            return 1
    ici = Path(__file__).resolve().parent
    (hooks / "agent-skills").mkdir(parents=True, exist_ok=True)
    for nom in ("hook_envoi.py", "hook_deploiement.py", "porte.py"):
        if ici != hooks / "agent-skills":
            shutil.copyfile(ici / nom, hooks / "agent-skills" / nom)
    (hooks / "agent-skills/version").write_text(version_suite(), encoding="utf-8")
    for nom in ("pre-commit", "pre-push"):
        (hooks / nom).write_bytes(LANCEUR.format(marque=MARQUE, nom=nom).encode("utf-8"))
        (hooks / nom).chmod(0o755)
    print(f"Installé : chaque commit et chaque envoi de {racine} est vérifié, quel que soit l'outil. Pour retirer : supprimer pre-commit et pre-push dans {hooks}")
    return 0


def depuis_git(nom: str, args: list[str]) -> tuple[list[str], str]:
    """Appelé par Git lui-même : il donne exactement ce qui part."""
    ici = Path.cwd()
    if nom == "pre-commit":
        return controle_commit(ici, [], set()), "commit"
    racine, out = Path(git(ici, "rev-parse", "--show-toplevel").strip()), []
    connu = args and args[0] in git(racine, "remote").split()
    for ligne in sys.stdin.buffer.read().decode("utf-8").splitlines():
        _, local, _, distant = ligne.split()
        if set(local) == {"0"}:  # suppression d'une branche
            continue
        exclus = [f"--remotes={args[0]}"] if connu else []
        if set(distant) != {"0"} and git(racine, "rev-parse", "--verify", "--quiet", distant + "^{commit}", codes=(0, 1, 128)).strip():
            exclus.append(distant)
        out += controle_portee(racine, [local, *(["--not", *exclus] if exclus else [])])
    return list(dict.fromkeys(out)), "envoi"


def refuser_contournement(dossier: Path, sous: str, args: list[str], reglages: list[str]) -> None:
    saute = "--no-verify" in args or sous == "commit" and any(re.fullmatch(r"-[aqsve]*n[aqsvem]*", a) for a in args)
    chemin = any("core.hookspath" in a.lower() for a in reglages)
    if sous == "config" and any(a.lower() == "core.hookspath" for a in args):
        chemin = not {"--get", "--get-all", "get"} & set(args) and len([a for a in args if not a.startswith("-")]) > 1
    if (saute or chemin) and installe(dossier):
        raise Contournement("--no-verify" if saute else "core.hooksPath")


def controler(commande: str, dossier: Path, profondeur: int = 0) -> tuple[list[str], str]:
    """Problèmes trouvés et étape concernée (« commit » ou « envoi »)."""
    out, etape, ajoutes = [], "", {}
    commande = sans_flux(_variables(commande))
    for brut in segments(commande) if profondeur < 4 else []:
        mots = _nettoyer(brut)
        if not mots:
            continue
        n, args = _nom(mots[0]), mots[1:]
        if n == "git":
            args = sans_redirections(args)
        if n in ("cd", "pushd", "set-location", "sl") and args:
            dossier = _chemin(dossier, args[-1])  # dossier inconnu : git échouera, donc blocage, au lieu de contrôler le mauvais dépôt
        elif n in SHELLS:
            for i, a in enumerate(args[:-1]):
                if re.fullmatch(r"-\w*c|-command|/c", a.lower()):
                    r, e = controler(" ".join(args[i + 1:]) if n in ("cmd", "pwsh", "powershell") else args[i + 1], dossier, profondeur + 1)
                    out, etape = out + r, e or etape
                    break
        elif n in GESTIONNAIRES:
            libres = [a for a in args if not a.startswith("-")]
            nom = libres[1] if libres[:1] in (["run"], ["run-script"]) and len(libres) > 1 else (libres or [""])[0]
            corps = _script(nom, dossier) if nom else None
            if corps:
                r, e = controler(corps, dossier, profondeur + 1)
                out, etape = out + r, e or etape
        elif n == "git":
            ici, reglages = dossier, []
            while args and args[0].startswith("-"):
                option = args.pop(0)
                if option in ("-C", "-c", "--git-dir", "--work-tree") and args:
                    v = args.pop(0)
                    ici = _chemin(ici, v) if option == "-C" else ici
                    reglages += [option, v] if option == "-c" else []
            sous, reste = (args[0], args[1:]) if args else ("", [])
            if re.fullmatch(r"[\w-]+", sous) and sous not in COURANTES:
                alias = git(ici, *reglages, "config", "--get", f"alias.{sous}", codes=(0, 1, 128)).strip()
                if alias:
                    suite = " ".join(shlex.quote(a) for a in reste)
                    r, e = controler(f"{alias[1:]} {suite}" if alias.startswith("!") else f"git {alias} {suite}", ici, profondeur + 1)
                    out, etape = out + r, e or etape
                    continue
            if sous in ("commit", "push", "config", "merge"):
                refuser_contournement(ici, sous, reste, reglages)
            if sous == "add":
                racine = Path(git(ici, "rev-parse", "--show-toplevel").strip())
                ajoutes.setdefault(racine, set()).update(ajouts(racine, ici, reste))
            elif sous == "commit" and "--dry-run" not in reste:
                racine = Path(git(ici, "rev-parse", "--show-toplevel").strip())
                r = controle_commit(ici, reste, ajoutes.get(racine, set()))
                out, etape = out + r, etape or ("commit" if r else "")
            elif sous == "push":
                r = controle_push(ici, reste, reglages)
                out, etape = out + r, "envoi" if r else etape
    return list(dict.fromkeys(out)), etape


class ListeIllisible(Exception):
    """La liste des fichiers privés change d'une façon que ce script ne sait pas lire."""


def _apres(outil: str, params: dict, avant: str) -> str:
    """Contenu de la liste une fois la modification faite."""
    if outil == "Write":
        return str(params.get("content") or "")
    for e in params.get("edits") or [params]:
        vieux, neuf = (str(e.get(k) or "").replace("\r\n", "\n") for k in ("old_string", "new_string"))
        avant = avant.replace(vieux, neuf, -1 if e.get("replace_all") else 1) if vieux else avant + neuf
    return avant


def change_liste(outil: str, params: dict) -> str:
    """Question à poser si une protection disparaît ; vide si la liste ne change pas ou protège davantage."""
    if outil in ("Write", "Edit", "MultiEdit"):
        f = Path(str(params.get("file_path") or ""))
        if not f.as_posix().replace("\\", "/").lower().endswith(LISTE):
            return ""
        avant = f.read_text(encoding="utf-8-sig", errors="replace") if f.is_file() else ""
        (prives, exceptions), (prives2, exceptions2) = _lire_liste(avant), _lire_liste(_apres(outil, params, avant))
        perdus = [x for x in prives if x not in prives2] + [x for x in exceptions2 if x not in exceptions]
        if not perdus:
            return ""
        return (f"L'IA veut arrêter de protéger : {', '.join(perdus[:5])}{'…' if len(perdus) > 5 else ''}. "
                "Si tu acceptes, ces fichiers pourront partir sur GitHub. Si tu ne l'as pas demandé, refuse.")
    texte = str(params.get("command") or "")
    if "prive.txt" not in texte.lower():
        return ""
    for brut in segments(texte):
        mots = _nettoyer(brut)
        if not mots or "prive.txt" not in " ".join(mots).lower():
            continue
        nom = _nom(mots[0])
        if nom == "git":  # sous-commande, après les options globales
            args = mots[1:]
            while args and args[0].startswith("-"):
                args = args[2:] if args[0] in ("-C", "-c", "--git-dir", "--work-tree") else args[1:]
            nom = args[0] if args else ""
            lecture = nom in GIT_LECTURE
        else:
            lecture = nom in LECTURE
        # Mot par mot : un chemin peut contenir des espaces. « 2>/dev/null » n'écrit pas dans la liste.
        ecrit = any(re.search(r">.*prive\.txt", m, re.I | re.S) or re.search(r">\|?$", m) and "prive.txt" in suivant.lower()
                    for m, suivant in zip(mots, [*mots[1:], ""]))
        if lecture and not ecrit:
            continue
        if nom in SUPPRESSION:
            return ("L'IA veut supprimer la liste des fichiers protégés. Si tu acceptes, ils pourront tous partir sur GitHub. "
                    "Si tu ne l'as pas demandé, refuse.")
        raise ListeIllisible
    return ""


def demander(texte: str) -> int:
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "PreToolUse", "permissionDecision": "ask",
                                             "permissionDecisionReason": texte}}, ensure_ascii=False))
    return 0


def main() -> int:
    for flux in (sys.stdout, sys.stderr):
        if hasattr(flux, "reconfigure"):
            flux.reconfigure(encoding="utf-8")
    brut, args = "", sys.argv[1:]
    depuis = args[1] if args[:1] == ["--git"] and len(args) > 1 else ""
    try:
        if args[:1] == ["--installer"]:
            return installer(Path(args[1] if len(args) > 1 else "."))
        if depuis:
            return rapport(*depuis_git(depuis, args[2:]))
        brut = sys.stdin.buffer.read().decode("utf-8-sig")
        entree = json.loads(brut)
        outil, params = entree.get("tool_name"), entree.get("tool_input") or {}
        question = change_liste(outil, params)
        if question:
            return demander(question)
        if outil not in ("Bash", "PowerShell"):
            return 0
        trouve, etape = controler(str(params.get("command") or ""), Path(entree.get("cwd") or os.getcwd()))
    except Exception as e:
        if args[:1] == ["--installer"]:
            print(f"Non installé : {e or type(e).__name__}", file=sys.stderr)
            return 1
        if isinstance(e, ListeIllisible):
            print(f"Commande bloquée : elle réécrit {LISTE} d'une façon impossible à vérifier.\n"
                  "Modifier ce fichier avec l'outil d'édition (Edit ou Write) : un ajout passe sans question, "
                  "un retrait est montré clairement au responsable.", file=sys.stderr)
            return 2
        if isinstance(e, Contournement):
            print(f"Commande bloquée : {e} saute la vérification des clés secrètes installée dans ce dépôt.\n"
                  "Relancer sans cette option. Si la vérification bloque à tort, l'expliquer au responsable en mots simples.", file=sys.stderr)
            return 2
        if not depuis and not re.search(r"\bgit\b.*\b(push|commit)\b", brut, re.S):  # sans rapport avec un envoi : ne pas gêner
            return 0
        print(f"Commande bloquée : impossible de vérifier s'il y a une clé secrète ou un fichier privé ({e or type(e).__name__}).\n"
              "À toi de rendre la vérification possible, sans demander au responsable de trancher :\n"
              "- lancer chaque étape dans une commande séparée (git init ou clone, puis git add, puis git commit, puis git push) ;\n"
              "- écrire le dossier et la branche en clair, sans variable ;\n"
              "- s'il y a trop de fichiers, ajouter seulement ceux qui sont utiles, par petits groupes.\n"
              "Si le blocage reste après deux essais, s'arrêter et l'expliquer au responsable en mots simples. Ne pas contourner.", file=sys.stderr)
        return 2
    return rapport(trouve, etape)


def rapport(trouve: list[str], etape: str) -> int:
    if not trouve:
        return 0
    lignes = [f"{'Envoi' if etape == 'envoi' else 'Commit'} bloqué : une clé secrète ou un fichier privé serait publié."]
    lignes += [f"- {t}" for t in trouve[:10]] + ([f"- et {len(trouve) - 10} autre(s)"] if len(trouve) > 10 else [])
    if etape == "envoi":
        lignes.append("C'est déjà dans un commit local : effacer la ligne ne suffit pas, il faut la retirer de l'historique non envoyé. "
                      "Demander l'accord du responsable avant de réécrire l'historique.")
    else:
        lignes.append("Retirer la clé du fichier (variable d'environnement) ou le fichier du commit (git restore --staged).")
    lignes.append("Expliquer le problème au responsable en mots simples, sans recopier la clé. Une clé déjà partagée doit être remplacée. "
                  f"Fausse alerte : proposer une exception « !chemin » dans {LISTE}. Ne pas contourner.")
    print("\n".join(lignes), file=sys.stderr)
    return 2


if __name__ == "__main__":
    sys.exit(main())
