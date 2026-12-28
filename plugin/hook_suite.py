#!/usr/bin/env python3
"""Hook unique du plugin (PreToolUse) : enchaîne fuites, mise en ligne et accords dans un seul processus."""
from __future__ import annotations

import importlib
import io
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "skills/start-here/assets/portes"))
HOOKS = ("hook_envoi", "hook_deploiement", "hook_validation")
RISQUE = re.compile(r"\bgit\b.*\b(?:commit|push)\b|deploy|publish|--prod|\.portes", re.I | re.S)


def jouer(nom: str, entree: bytes) -> tuple[int, str, str]:
    """Lance main() d'un hook avec sa propre entrée et récupère ce qu'il aurait affiché."""
    avant = sys.stdin, sys.stdout, sys.stderr
    sys.stdin = io.TextIOWrapper(io.BytesIO(entree), encoding="utf-8")
    sys.stdout, sys.stderr = io.StringIO(), io.StringIO()
    try:
        code = importlib.import_module(nom).main()
        return code, sys.stdout.getvalue(), sys.stderr.getvalue()
    except Exception as e:
        if RISQUE.search(entree.decode("utf-8", "replace")):
            return 2, "", f"Commande bloquée : {nom} est en panne ({type(e).__name__} : {e}). L'expliquer au responsable en mots simples. Ne pas contourner."
        return 0, "", ""
    finally:
        sys.stdin, sys.stdout, sys.stderr = avant


def main() -> int:
    for flux in (sys.stdout, sys.stderr):
        flux.reconfigure(encoding="utf-8")
    entree, questions = sys.stdin.buffer.read(), []
    for nom in HOOKS:
        code, sortie, erreur = jouer(nom, entree)
        if code == 2:  # un blocage l'emporte sur une question
            print(erreur.strip(), file=sys.stderr)
            return 2
        questions += [sortie.strip()] if sortie.strip() else []
    if len(questions) > 1:  # un seul « oui » ne doit pas valoir pour deux décisions
        print("Commande bloquée : elle demande plusieurs décisions différentes au responsable (fichiers privés et suivi des accords). "
              "La séparer en une commande par décision, et expliquer chacune avant.", file=sys.stderr)
        return 2
    if questions:
        print(questions[0])
    return 0


if __name__ == "__main__":
    sys.exit(main())
