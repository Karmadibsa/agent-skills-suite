#!/usr/bin/env python3
"""Hook Claude Code (PreToolUse) : demande confirmation avant d'écrire une décision humaine dans l'état d'une porte.

Ne regarde que les fichiers .portes/*.json. Demande confirmation quand l'assistant :
- valide un point au nom d'une personne (« par »), ou ajoute ou change une dérogation ;
- renouvelle avec `porte.py sceller --revu` un point validé par une personne ;
- allège la porte : point retiré, rendu non bloquant, repoussé après la publication, ou qui n'exige plus le responsable ;
- change .portes/config.json, ou modifie .portes/ par une commande dont on ne peut pas lire le résultat.

Les preuves ordinaires, `init`, `check`, `resume` et `sceller` sans --revu passent sans question.
Installation et limites : fiche portes-par-etape de start-here. Réponse « ask » : Claude Code interroge l'utilisateur.
"""
from __future__ import annotations

import json
import os
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from hook_deploiement import HEREDOC, _nettoyer, _nom, segments  # noqa: E402

LECTURE = {"cat", "ls", "dir", "grep", "rg", "head", "tail", "less", "wc", "jq", "diff", "test", "[", "echo", "printf", "mkdir",
           "stat", "type", "get-content", "gc", "get-childitem", "gci", "select-string", "test-path", "cd", "pushd", "set-location", "sl"}
GIT_LECTURE = {"add", "commit", "status", "diff", "log", "show", "ls-files", "check-ignore", "blame"}
DEPLACEMENT = {"cd", "pushd", "set-location", "sl"}
EDITION = {"Write", "Edit", "MultiEdit"}

# Par genre, du plus risqué au moins risqué : ce que change un oui, puis pourquoi la question est posée.
EXPLICATIONS = {
    "illisible": ("la commande est lancée et peut effacer des accords",
                  "le résultat de cette commande ne peut pas être connu à l'avance"),
    "reglages": ("des mises en ligne pourraient échapper au contrôle",
                 "ces réglages décident quelles mises en ligne sont surveillées"),
    "allegement": ("le contrôle devient moins strict",
                   "une IA ne doit pas alléger seule le contrôle qu'elle doit passer"),
    "derogation": ("un point non réglé ne bloquera plus",
                   "seule une personne peut accepter de continuer sans régler ce point"),
    "renouvellement": ("un ancien accord vaudra pour la nouvelle version",
                       "les fichiers ont changé depuis cet accord"),
    "accord": ("un accord est noté, rien n'est publié pour l'instant",
               "une IA n'a pas le droit de donner cet accord elle-même"),
}


class Constat(str):
    """Une ligne à montrer, avec son genre (clé de EXPLICATIONS)."""

    genre: str

    def __new__(cls, texte: str, genre: str):
        c = super().__new__(cls, texte)
        c.genre = genre
        return c


def message(constats: list[str]) -> str:
    """Texte de la fenêtre. Vu à l'écran : environ 150 caractères visibles, retours à la ligne ignorés.

    L'effet d'un oui et le conseil de refus viennent donc en premier, le détail ensuite.
    """
    presents = {getattr(c, "genre", "illisible") for c in constats}
    genres = [g for g in EXPLICATIONS if g in presents]
    effet = EXPLICATIONS[genres[0]][0] + (" (et d'autres changements)" if len(genres) > 1 else "")
    liste = [str(c) for c in constats[:8]]
    if len(constats) > 8:
        liste.append(f"et {len(constats) - 8} autre(s), à faire lister avant d'accepter")
    detail = liste[0] if len(liste) == 1 else " ; ".join(f"{n}) {c}" for n, c in enumerate(liste, 1))
    return (f"Si tu acceptes : {effet}. Refuse si l'IA ne te l'a pas expliqué avant. — Demande : {detail} "
            f"— Pourquoi cette question : {' ; '.join(EXPLICATIONS[g][1] for g in genres)}.")


def dans_portes(chemin: str) -> bool:
    return ".portes" in [m.lower() for m in re.split(r"[\\/]", chemin)]


def _points(texte: str) -> dict[str, dict]:
    try:
        data = json.loads(texte.lstrip("\ufeff"))
        return {str(p["id"]): p for p in data.get("points", []) if isinstance(p, dict) and "id" in p}
    except (ValueError, AttributeError, TypeError):
        return {}


def _responsable(p: dict) -> bool:
    return p.get("type") in ("Responsable", "Axel")


def _decision(p: dict) -> tuple | None:
    """Ce qu'une personne est censée avoir décidé sur ce point : son nom, le statut et la preuve."""
    if p.get("par") and p.get("statut") in ("vert", "sans_objet"):
        return str(p["par"]), p["statut"], str(p.get("preuve", ""))
    return None


def changements(avant: str, apres: str) -> list[str]:
    """Décisions humaines ajoutées ou changées, et allègements de la porte."""
    a, b, out = _points(avant), _points(apres), []
    for pid, p in b.items():
        vieux, titre = a.get(pid, {}), str(p.get("point", "")).rstrip(".")
        decision, derogation = _decision(p), p.get("derogation")
        if decision and decision != _decision(vieux):
            quoi = "noter que ce point ne concerne pas le projet" if decision[1] == "sans_objet" else "noter l'accord"
            out.append(Constat(f"{quoi} au nom de {decision[0]} : « {titre} » ({pid}). Preuve notée : {decision[2][:140] or 'aucune'}", "accord"))
        if derogation and derogation != vieux.get("derogation"):
            d = derogation if isinstance(derogation, dict) else {}
            out.append(Constat(f"noter une dérogation au nom de {d.get('par', '?')} : « {titre} » ({pid}). Raison : « {str(d.get('raison', '?'))[:140]} »", "derogation"))
        if vieux:
            if _responsable(vieux) and not _responsable(p):
                out.append(Constat(f"ne plus exiger l'accord du responsable : « {titre} » ({pid})", "allegement"))
            if vieux.get("bloquant", True) and not p.get("bloquant", True):
                out.append(Constat(f"rendre ce point facultatif : « {titre} » ({pid})", "allegement"))
            if p.get("apres") and not vieux.get("apres"):
                out.append(Constat(f"ne plus exiger ce point avant la mise en ligne : « {titre} » ({pid})", "allegement"))
            if p.get("version") != vieux.get("version") and vieux.get("version") and decision:
                out.append(Constat(f"renouveler l'accord de {decision[0]} : « {titre} » ({pid})", "renouvellement"))
    if b or not apres.strip():
        retires = [pid for pid in a if pid not in b]
        if retires:
            out.append(Constat("supprimer des points du contrôle : " + ", ".join(retires[:12]), "allegement"))
    return out


def edition(outil: str, entree: dict, dossier: Path) -> list[str]:
    chemin = str(entree.get("file_path") or "")
    if not dans_portes(chemin) or not chemin.lower().endswith(".json"):
        return []
    f = dossier / os.path.expanduser(chemin)
    avant = f.read_text(encoding="utf-8-sig").replace("\r\n", "\n") if f.is_file() else ""
    if outil == "Write":
        apres = str(entree.get("content") or "")
    else:
        apres = avant
        for e in entree.get("edits") or [entree]:
            vieux, neuf = str(e.get("old_string") or "").replace("\r\n", "\n"), str(e.get("new_string") or "")
            apres = apres.replace(vieux, neuf, -1 if e.get("replace_all") else 1) if vieux else neuf + apres
    if f.name.lower() == "config.json":
        return [Constat("changer les réglages du contrôle (.portes/config.json)", "reglages")] if avant != apres else []
    return changements(avant, apres)


def _sceller(mots: list[str], dossier: Path) -> list[str]:
    """Points validés par une personne que `sceller --revu` renouvellerait."""
    if "sceller" not in mots or "--revu" not in mots[:-1]:
        return []
    revus = {x.strip() for x in mots[mots.index("--revu") + 1].split(",")}
    cible = next((m for m in mots[mots.index("sceller") + 1:] if m.endswith(".json")), None)
    points = _points((dossier / cible).read_text(encoding="utf-8-sig")) if cible else {}
    if not points:
        return [Constat("renouveler des accords dans un fichier de suivi illisible", "illisible")]
    return [Constat(f"renouveler l'accord de {p.get('par')} : « {str(p.get('point', '')).rstrip('.')} » ({pid})", "renouvellement")
            for pid, p in points.items() if pid in revus and _decision(p)]


def _variables(texte: str) -> str:
    """Remplace $P par sa valeur quand la commande contient une seule affectation simple « P=chemin »."""
    trouve = re.findall(r"""(?:^|[;&\n])[ \t]*([A-Za-z_]\w*)=("[^"$`\n]*"|'[^'\n]*'|[^\s;&|$`"'()<>]+)[ \t]*(?=[;&\n]|$)""", texte)
    for nom, valeur in trouve:
        if len(re.findall(rf"\b{nom}\+?=", texte)) == 1 and not re.search(rf"\b(?:read|for|export|unset|printf\s+-v)\b[^;&\n]*\b{nom}\b", texte):
            valeur = valeur.strip("\"'")
            texte = re.sub(rf"\$(?:{nom}\b|\{{{nom}\}})", lambda _: valeur, texte)
    return texte


def commande(texte: str, dossier: Path) -> list[str]:
    texte = _variables(texte)
    if ".portes" not in texte.lower() and not dans_portes(str(dossier)) and "--revu" not in texte:
        return []
    out, dedans = [], dans_portes(str(dossier))
    opaque = Constat("lancer une commande qui peut modifier le suivi des accords (.portes) : « " + " ".join(texte.split())[:160] + " »", "illisible")
    corps = " ".join(m.group(0) for m in HEREDOC.finditer(texte.replace("\r\n", "\n"))).lower()
    for brut in segments(texte):
        mots = _nettoyer(brut)
        if not mots:
            continue
        n, ligne = _nom(mots[0]), " ".join(mots)
        if n in DEPLACEMENT and len(mots) > 1:
            suivant = dossier / os.path.expanduser(mots[-1])
            dossier, dedans = suivant, dans_portes(str(suivant))
            continue
        # 2>&1 est coupé par segments() : seule une redirection vers un fichier compte ici.
        vers = re.findall(r"(?<![0-9])>{1,2}\s*([^\s>]+)", ligne)
        if any(dans_portes(v) or (dedans and v != "/dev/null") for v in vers):
            out.append(opaque)
        elif any(_nom(m) in ("porte.py", "porte") and m.endswith(".py") for m in mots):
            out += _sceller(mots, dossier)
        elif n == "git":
            sous = next((m for m in mots[1:] if not m.startswith("-")), "")
            if (dedans or ".portes" in ligne.lower()) and sous not in GIT_LECTURE:
                out.append(opaque)
        elif n not in LECTURE:
            ecrit_par_script = ".portes" in corps and n in ("python", "python3", "py", "node", "bash", "sh", "ruby", "perl", "pwsh", "powershell")
            if dedans or ".portes" in ligne.lower() or ecrit_par_script:
                out.append(opaque)
    return list(dict.fromkeys(out))


def controler(entree: dict) -> list[str]:
    outil, params = entree.get("tool_name"), entree.get("tool_input") or {}
    dossier = Path(entree.get("cwd") or os.getcwd())
    if outil in EDITION:
        return edition(outil, params, dossier)
    if outil in ("Bash", "PowerShell"):
        return commande(str(params.get("command") or ""), dossier)
    return []


def main() -> int:
    for flux in (sys.stdout, sys.stderr):
        if hasattr(flux, "reconfigure"):
            flux.reconfigure(encoding="utf-8")
    brut = ""
    try:
        brut = sys.stdin.buffer.read().decode("utf-8-sig")
        trouve = controler(json.loads(brut))
    except Exception as e:
        if ".portes" not in brut:  # panne sans rapport avec une porte : ne pas gêner le travail
            print(f"hook_validation : contrôle non fait ({type(e).__name__} : {e})", file=sys.stderr)
            return 0
        trouve = [Constat(f"modifier le suivi des accords (.portes) ; le contrôle automatique a échoué ({type(e).__name__})", "illisible")]
    if trouve:
        print(json.dumps({"hookSpecificOutput": {"hookEventName": "PreToolUse", "permissionDecision": "ask",
                                                 "permissionDecisionReason": message(trouve)}}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
