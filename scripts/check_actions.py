#!/usr/bin/env python3
"""Contrôle la chaîne d'approvisionnement des workflows GitHub (.github/workflows).

Usage : python scripts/check_actions.py [dossier]

Refuse :
- une action externe sans SHA complet de 40 caractères, ou sans sa version en commentaire ;
- une valeur venue de l'extérieur (inputs, github.event, github.head_ref) écrite dans une commande « run » : passer par « env » ;
- un paquet pip ou npm installé par la CI sans version exacte.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

import yaml

USES = re.compile(r"""^\s*(?:-\s+)?uses:\s*["']?([^\s"'#]+)["']?\s*(#.*)?$""")
EXTERNE = re.compile(r"\$\{\{[^}]*\b(?:inputs|github\.event|github\.head_ref)\b[^}]*\}\}")
INSTALLATION = re.compile(r"\b(pip3?|npm)\s+(?:install|i|add)\b([^\n;&|]*)")
EXACT = {"pip": re.compile(r"^[\w.\[\]-]+==[\w.]+$"), "npm": re.compile(r"^(?:@[\w.-]+/)?[\w.-]+@\d+\.\d+\.\d+[\w.-]*$")}


def controler(texte: str) -> list[str]:
    """Problèmes trouvés dans un workflow."""
    out = []
    for n, ligne in enumerate(texte.splitlines(), 1):
        m = USES.match(ligne)
        if not m or m.group(1).startswith("./"):
            continue
        if not re.search(r"@[0-9a-f]{40}$", m.group(1)):
            out.append(f"ligne {n} : {m.group(1)} n'est pas figée par un SHA complet")
        elif not re.search(r"\d+\.\d+", m.group(2) or ""):
            out.append(f"ligne {n} : {m.group(1).split('@')[0]} n'a pas sa version en commentaire")
    for nom, job in ((yaml.safe_load(texte) or {}).get("jobs") or {}).items():
        for i, etape in enumerate(job.get("steps") or [], 1):
            run = str(etape.get("run") or "")
            ou = f"job {nom}, étape {i}"
            out += [f"{ou} : {v} dans une commande, passer par env" for v in EXTERNE.findall(run)]
            for outil, reste in INSTALLATION.findall(run):
                for paquet in (p.strip("\"'") for p in reste.split() if not p.startswith("-")):
                    if not EXACT[outil[:3]].match(paquet):
                        out.append(f"{ou} : paquet {outil} sans version exacte : {paquet}")
    return out


def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    dossier = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent / ".github" / "workflows"
    fichiers = sorted(f for f in dossier.glob("*") if f.suffix in (".yml", ".yaml"))
    if not fichiers:
        print(f"ÉCHEC : aucun workflow dans {dossier}")
        return 1
    erreurs = [f"{f.name}, {e}" for f in fichiers for e in controler(f.read_text(encoding="utf-8"))]
    for e in erreurs:
        print("ÉCHEC :", e)
    print(f"{len(fichiers)} workflow(s) vérifié(s), {len(erreurs)} problème(s).")
    return 1 if erreurs else 0


if __name__ == "__main__":
    sys.exit(main())
