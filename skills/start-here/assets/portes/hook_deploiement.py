#!/usr/bin/env python3
"""Hook Claude Code (PreToolUse, Bash et PowerShell) : bloque une mise en ligne tant que la porte 6 n'est pas franchie.

Ne fait rien si le projet n'a pas de dossier .portes/. Sinon, une commande de mise en production exige un état créé
depuis la checklist 06, sans erreur ni point bloquant (hors points « Après publication »), avec des verts scellés et
encore valables. Les prévisualisations et les retours arrière restent permis.

Reconnaît Netlify, Vercel, Cloudflare, Firebase, Fly, Railway, Surge, gh-pages, les scripts npm qui les appellent, et
`git push` vers la branche de production. Réglages facultatifs dans .portes/config.json :
    {"commandes": ["rsync .*prod"], "branche_production": "main"}
Sans réglage, main et master comptent comme production si un fichier d'hébergeur (netlify.toml, vercel.json) existe.

Installation et limites : fiche portes-par-etape de start-here. Code 2 = commande bloquée, 0 = laissée passer.
Une commande reconnue comme mise en ligne est bloquée si le contrôle échoue ; toute autre commande passe.
"""
from __future__ import annotations

import json
import os
import re
import shlex
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import porte  # noqa: E402

SEPARATEURS = set(";&|()\n")
MOTS_SHELL = {"then", "do", "else", "elif", "if", "while", "time", "!", "{", "sudo", "command", "exec", "nohup", "env", "call"}
LANCEURS = {"npx", "bunx", "pnpx"}
GESTIONNAIRES = {"npm", "pnpm", "yarn", "bun"}
SHELLS = {"bash", "sh", "zsh", "pwsh", "powershell", "cmd"}
HEREDOC = re.compile(r"<<-?\s*(['\"]?)(\w+)\1[^\n]*\n.*?^\s*\2\s*$", re.S | re.M)


def segments(commande: str) -> list[list[str]]:
    """Découpe en commandes simples. Un texte entre guillemets reste un seul argument."""
    texte = HEREDOC.sub("\n", commande.replace("\r\n", "\n"))
    texte = re.sub(r"[\\`]\n", " ", texte)
    try:
        lex = shlex.shlex(texte, posix=True, punctuation_chars=";&|()\n")
        lex.whitespace, lex.whitespace_split, lex.commenters, lex.escape = " \t\r", True, "", ""
        mots = list(lex)
    except ValueError:  # guillemet non fermé : découpe simple
        mots = [m for m in re.split(r"([;&|()\n])|[ \t\r]+", texte) if m]
    out, courant, commentaire = [], [], False
    for m in mots:
        if m and set(m) <= SEPARATEURS:
            if courant:
                out.append(courant)
            courant, commentaire = [], commentaire and "\n" not in m
        elif commentaire or (m.startswith("#") and len(m) > 0):
            commentaire = True
        else:
            courant.append(m)
    return out + ([courant] if courant else [])


def sans_flux(commande: str) -> str:
    """Retire « 2>&1 » : sinon « & » couperait la commande en deux."""
    return re.sub(r"[\d*]?>&[\d-]", " ", commande).replace("&>", ">")


def sans_redirections(mots: list[str]) -> list[str]:
    """« > journal » ou « 2>/dev/null » ne sont pas des arguments de Git."""
    out, sauter = [], False
    for m in mots:
        if sauter:
            sauter = False
        elif r := re.match(r"[\d*]?(?:>>?|<)", m):
            sauter = r.end() == len(m)
        else:
            out.append(m)
    return out


def _variables(texte: str) -> str:
    """Remplace $P par sa valeur quand la commande contient une seule affectation simple « P=chemin »."""
    trouve = re.findall(r"""(?:^|[;&\n])[ \t]*([A-Za-z_]\w*)=("[^"$`\n]*"|'[^'\n]*'|[^\s;&|$`"'()<>]+)[ \t]*(?=[;&\n]|$)""", texte)
    for nom, valeur in trouve:
        if len(re.findall(rf"\b{nom}\+?=", texte)) == 1 and not re.search(rf"\b(?:read|for|export|unset|printf\s+-v)\b[^;&\n]*\b{nom}\b", texte):
            valeur = valeur.strip("\"'")
            texte = re.sub(rf"\$(?:{nom}\b|\{{{nom}\}})", lambda _: valeur, texte)
    return texte


def _chemin(dossier: Path, texte: str) -> Path:
    """Dossier visé par cd ou git -C ; accepte $HOME, ~ et l'écriture Git Bash /c/dossier."""
    texte = os.path.expanduser(os.path.expandvars(texte))
    return dossier / (re.sub(r"^/([A-Za-z])(?=/|$)", r"\1:/", texte) if os.name == "nt" else texte)


def _nom(mot: str) -> str:
    base = re.sub(r"\.(exe|cmd|bat|ps1)$", "", re.split(r"[\\/]", mot)[-1].lower())
    return base.split("@")[0] or base


def _nettoyer(mots: list[str]) -> list[str]:
    """Retire variables d'environnement, mots du shell et lanceurs (npx, pnpm exec...)."""
    mots = list(mots)
    while mots:
        n = _nom(mots[0])
        if re.match(r"^(\$env:)?\w+=", mots[0]) or n in MOTS_SHELL:
            mots.pop(0)
        elif n in LANCEURS or (n in GESTIONNAIRES and len(mots) > 1 and mots[1] in ("exec", "dlx", "x")):
            mots = mots[1:] if n in LANCEURS else mots[2:]
            while mots and mots[0].startswith("-"):
                option = mots.pop(0)
                if option in ("-p", "--package") and mots:
                    mots.pop(0)
        else:
            break
    return mots


def _valeur(args: list[str], *noms: str) -> str | None:
    for i, a in enumerate(args):
        for n in noms:
            if a == n:
                return args[i + 1] if i + 1 < len(args) else ""
            if a.startswith(n + "="):
                return a[len(n) + 1:]
    return None


def _git(dossier: Path, *args: str) -> str:
    try:
        r = subprocess.run(["git", "-C", str(dossier), *args], capture_output=True, text=True, timeout=10)
        return r.stdout.strip() if r.returncode == 0 else ""
    except (OSError, subprocess.TimeoutExpired):
        return ""


def _pousse_production(args: list[str], dossier: Path, branches: set[str]) -> bool:
    while args and args[0].startswith("-"):  # options globales : git -C dossier -c clé=valeur push
        option = args.pop(0)
        if option in ("-C", "-c", "--git-dir", "--work-tree") and args:
            v = args.pop(0)
            dossier = _chemin(dossier, v) if option == "-C" else dossier
    if not branches or not args or args[0] != "push":
        return False
    args = sans_redirections(args[1:])
    if {"--dry-run", "-n", "--delete", "-d"} & set(args):
        return False
    if {"--all", "--mirror", "--branches"} & set(args):
        return True
    libres, i = [], 0
    while i < len(args):
        if args[i] in ("-o", "--push-option", "--repo", "--receive-pack", "--exec"):
            i += 1
        elif not args[i].startswith("-"):
            libres.append(args[i])
        i += 1
    refs = libres[1:]
    if not refs and "--tags" in args:
        return False
    courante = _git(dossier, "branch", "--show-current")
    for r in refs or ["HEAD"]:
        cible = r.lstrip("+").split(":")[-1].removeprefix("refs/heads/")
        cible = courante if cible in ("HEAD", "@") else cible
        if not cible or cible.startswith("$") or cible in branches:  # branche inconnue : traitée comme la production
            return True
    return False


def _script(nom: str, dossier: Path) -> str | None:
    for d in (dossier, *dossier.parents):
        f = d / "package.json"
        if f.is_file():
            try:
                return (json.loads(f.read_text(encoding="utf-8-sig")).get("scripts") or {}).get(nom)
            except (ValueError, OSError, AttributeError):
                return None
    return None


def _publie(mots: list[str], dossier: Path, branches: set[str], profondeur: int) -> bool:
    mots = _nettoyer(mots)
    if not mots:
        return False
    n, args = _nom(mots[0]), mots[1:]
    if {"--help", "-h", "--version"} & set(args):
        return False
    libres = [a for a in args if not a.startswith("-")]
    sous = libres[0] if libres else ""
    prod = any(a == "--prod" or a.startswith(("--prod=", "--prod-")) and not a.endswith("=false") for a in args)

    if n == "git":
        return _pousse_production(list(args), dossier, branches)
    if n in SHELLS:
        for i, a in enumerate(args[:-1]):
            if re.fullmatch(r"-\w*c|-command|/c", a.lower()):
                return deploiement(" ".join(args[i + 1:]) if n in ("cmd", "pwsh", "powershell") else args[i + 1],
                                   dossier, branches, profondeur + 1)
        return False
    if n in GESTIONNAIRES:
        nom = libres[1] if sous in ("run", "run-script") and len(libres) > 1 else sous
        corps = _script(nom, dossier) if nom else None
        if corps is None:
            return False
        suite = " ".join(shlex.quote(a) for a in args[args.index(nom) + 1:] if a != "--")
        return bool(re.fullmatch(r"deploy([:_-]prod(uction)?)?", nom)) or deploiement(f"{corps} {suite}", dossier, branches, profondeur + 1)
    if n in ("netlify", "ntl", "netlify-cli"):
        return "deploy" in libres and (prod or "-p" in args)
    if n in ("vercel", "vc"):
        if sous in ("build", "pull", "env", "logs", "list", "ls", "inspect", "rollback", "dev", "link", "domains", "alias"):
            return False
        return sous == "promote" or prod or _valeur(args, "--target") == "production"
    if n == "wrangler":
        if "--dry-run" in args:
            return False
        if sous == "pages":
            branche = _valeur(args, "--branch")
            return libres[1:2] in (["deploy"], ["publish"]) and branche in (None, "main", "master", *branches)
        return sous in ("deploy", "publish") or libres[:2] == ["versions", "deploy"]
    if n in ("firebase", "firebase-tools", "fly", "flyctl"):
        return sous == "deploy"
    if n == "railway":
        return sous in ("up", "deploy")
    return n in ("surge", "gh-pages") and sous not in ("list", "login", "whoami", "logout", "token", "teardown")


def deploiement(commande: str, dossier: Path, branches: set[str], profondeur: int = 0) -> bool:
    """Vrai si la commande met en production."""
    if profondeur > 4:
        return False
    for mots in segments(sans_flux(commande)):
        if _nom(mots[0]) in ("cd", "pushd", "set-location", "sl") and len(mots) > 1:
            cible = _chemin(dossier, mots[-1])
            dossier = cible if cible.is_dir() else dossier
        elif _publie(mots, dossier, branches, profondeur):
            return True
    return False


def dossiers(commande: str, depart: Path) -> list[Path]:
    """Dossiers où la commande peut agir : celui de départ, puis ceux des cd et git -C."""
    out, courant = [depart], depart
    for mots in segments(commande):
        n = _nom(mots[0])
        if n in ("cd", "pushd", "set-location", "sl") and len(mots) > 1:
            suivant = _chemin(courant, mots[-1])
        elif n == "git" and "-C" in mots[:-1]:
            suivant = _chemin(courant, mots[mots.index("-C") + 1])
        else:
            continue
        if suivant.is_dir():
            out.append(suivant)
            courant = suivant if n != "git" else courant
    return out


def trouver_racine(dossier: Path) -> Path | None:
    dossier = dossier.resolve()
    return next((d for d in (dossier, *dossier.parents) if (d / ".portes").is_dir()), None)


def lire_config(racine: Path) -> dict:
    f = racine / ".portes" / "config.json"
    if not f.is_file():
        return {}
    data = json.loads(f.read_text(encoding="utf-8-sig"))
    if not isinstance(data, dict):
        raise ValueError(".portes/config.json doit contenir un objet")
    return data


def branches_production(racine: Path, config: dict) -> set[str]:
    if "branche_production" in config:
        return {config["branche_production"]} - {"", None}
    return {"main", "master"} if any((racine / f).is_file() for f in ("netlify.toml", "vercel.json")) else set()


def raisons(racine: Path) -> list[str]:
    """Ce qui empêche la mise en ligne. Liste vide : porte franchie."""
    etats = []
    for f in sorted((racine / ".portes").glob("*.json")):
        if f.name == "config.json":
            continue
        try:
            etat = json.loads(f.read_text(encoding="utf-8-sig"))
            if str(etat.get("checklist", "")).startswith("06-"):
                etats.append((f, etat))
        except (ValueError, OSError, AttributeError):
            return [f"{f.name} : état illisible"]
    if not etats:
        return ["la porte 6 n'est pas ouverte (porte.py init avec 06-qualite-mise-en-ligne.md)"]
    fichiers, out = porte.lire_fichiers(racine), []
    for f, etat in etats:
        points = etat.get("points") or []
        if not points:
            out.append(f"{f.name} : aucun point")
            continue
        if not any(p.get("apres") for p in points):  # état créé avant la ligne « Après publication »
            for p in points:
                if re.fullmatch(r"ML3[4-9]", str(p.get("id"))):
                    p["apres"] = True
        erreurs, bloquants = porte.verifier(etat, fichiers, avant=True)
        # d'abord ce qui attend une décision humaine : le message est coupé après huit lignes
        out += erreurs + sorted(bloquants, key=lambda b: "[Responsable]" not in b)
        libres = [p["id"] for p in points if porte.scellable(p) and not p.get("version") and not p.get("apres")]
        if libres:
            out.append(f"points non scellés (porte.py sceller .portes/{f.name}) : {', '.join(libres)}")
    return out


def controler(entree: dict) -> str | None:
    """Message de blocage, ou None si la commande peut passer."""
    if entree.get("tool_name") not in ("Bash", "PowerShell"):
        return None
    commande = _variables(str((entree.get("tool_input") or {}).get("command") or ""))
    depart = Path(entree.get("cwd") or os.getcwd())
    vues = set()
    for dossier in dossiers(commande, depart):
        racine = trouver_racine(dossier)
        if racine is None or racine in vues:
            continue
        vues.add(racine)
        try:
            config = lire_config(racine)
            motifs = config.get("commandes") or []
            touche = any(re.search(m, commande) for m in motifs) or deploiement(commande, depart, branches_production(racine, config))
        except (ValueError, OSError, TypeError, re.error) as e:
            config, touche = None, deploiement(commande, depart, {"main", "master"})
            if touche:
                return f"Mise en ligne bloquée : .portes/config.json est inutilisable ({e})."
        if not touche:
            continue
        try:
            bloque = raisons(racine)
        except Exception as e:  # une mise en ligne ne passe pas sur un contrôle en panne
            bloque = [f"contrôle impossible ({type(e).__name__} : {e})"]
        if bloque:
            reste = f"\n- et {len(bloque) - 8} autre(s)" if len(bloque) > 8 else ""
            return ("Mise en ligne bloquée : la porte 6 n'est pas franchie (simple envoi d'une autre branche : écrire son nom en clair).\n- " + "\n- ".join(bloque[:8]) + reste +
                    "\nNe pas contourner ni remplir l'état sans preuve : vérifier chaque point. Pour un point [Responsable] "
                    "ou une dérogation, expliquer d'abord en mots simples : ce qui est demandé, pourquoi maintenant, ce qui a été "
                    "vérifié ou non, ce que change un oui et un non. Attendre la réponse avant d'écrire. Détail : porte.py check .portes/<nom>.json --avant-publication")
    return None


RESSEMBLE = re.compile(r"deploy|publish|promote|--prod|\bpush\b|\bsurge\b|gh-pages|\brailway\b", re.I)


def main() -> int:
    for flux in (sys.stdout, sys.stderr):
        if hasattr(flux, "reconfigure"):
            flux.reconfigure(encoding="utf-8")
    brut = ""
    try:
        brut = sys.stdin.buffer.read().decode("utf-8-sig", "replace")
        message = controler(json.loads(brut))
    except Exception as e:
        if RESSEMBLE.search(brut):  # dans le doute sur une mise en ligne : bloquer, sans faire trancher le responsable
            print(f"Commande bloquée : impossible de vérifier si elle met en ligne ({type(e).__name__} : {e}).\n"
                  "À toi de la relancer plus simplement : une seule étape, dossier et branche en clair. "
                  "Si le blocage reste après deux essais, s'arrêter et l'expliquer au responsable en mots simples. Ne pas contourner.", file=sys.stderr)
            return 2
        print(f"hook_deploiement : contrôle non fait ({type(e).__name__} : {e})", file=sys.stderr)
        return 0
    if message:
        print(message, file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
