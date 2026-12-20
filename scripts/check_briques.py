#!/usr/bin/env python3
"""Valide briques/ : catalogue.jsonl unique par brique, slug = dossier, fiche, src/ et tests/ présents."""
import json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "briques"
REQUIRED = {"slug", "name", "terms", "family", "status", "what", "use"}


def check(root=ROOT):
    errors, seen = [], set()
    for d in sorted(p for p in root.iterdir() if p.is_dir()):
        cat = d / "catalogue.jsonl"
        if not cat.is_file():
            errors.append(f"{d.name}: catalogue.jsonl manquant"); continue
        lines = [l for l in cat.read_text(encoding="utf-8").splitlines() if l.strip()]
        if len(lines) != 1:
            errors.append(f"{d.name}: une ligne attendue"); continue
        try:
            e = json.loads(lines[0])
        except json.JSONDecodeError as x:
            errors.append(f"{d.name}: JSON invalide ({x})"); continue
        if REQUIRED - set(e):
            errors.append(f"{d.name}: champs manquants {sorted(REQUIRED - set(e))}")
        if e.get("slug") != d.name:
            errors.append(f"{d.name}: slug différent du dossier")
        if e.get("slug") in seen:
            errors.append(f"{d.name}: slug en double")
        seen.add(e.get("slug"))
        for need in ("fiche.md", "src", "tests"):
            if not (d / need).exists():
                errors.append(f"{d.name}: {need} manquant")
        if not list((d / "tests").glob("*.test.*")) if (d / "tests").is_dir() else False:
            errors.append(f"{d.name}: aucun test")
    return errors


if __name__ == "__main__":
    errs = check()
    print("\n".join(errs) if errs else "briques : OK")
    sys.exit(1 if errs else 0)
