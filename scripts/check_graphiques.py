#!/usr/bin/env python3
"""Valide docs/catalogue-graphiques/graphiques.jsonl : ids uniques, composants existants, statut cohérent."""
import json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "docs" / "catalogue-graphiques" / "graphiques.jsonl"
COMP = ROOT / "website" / "composants"


def check(src=SRC, comp=COMP):
    errors, seen = [], set()
    for n, line in enumerate(src.read_text(encoding="utf-8").splitlines(), 1):
        if not line.strip():
            continue
        e = json.loads(line)
        if e["id"] in seen:
            errors.append(f"ligne {n}: id en double {e['id']}")
        seen.add(e["id"])
        if e["statut"] == "existant":
            if not e["composant"] or not (comp / e["composant"] / "demo.html").is_file():
                errors.append(f"ligne {n}: composant introuvable {e['composant']}")
        elif e["statut"] == "a-creer":
            if e["composant"]:
                errors.append(f"ligne {n}: 'a-creer' ne doit pas nommer de composant")
        else:
            errors.append(f"ligne {n}: statut inconnu {e['statut']}")
    return errors


if __name__ == "__main__":
    errs = check()
    print("\n".join(errs) if errs else "graphiques : OK")
    sys.exit(1 if errs else 0)
