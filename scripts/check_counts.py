#!/usr/bin/env python3
"""Vérifie la cohérence des compteurs affichés (skills, composants, fiches connaissances)."""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def actual_counts(root: Path = ROOT) -> tuple[int, int, int]:
    skills = sum(1 for d in (root / "skills").iterdir() if d.is_dir() and (d / "SKILL.md").is_file())
    cat_txt = (root / "website" / "composants" / "catalog.js").read_text(encoding="utf-8")
    marker = "window.COMPONENT_CATALOG ="
    comps = len(json.loads(cat_txt[cat_txt.index(marker) + len(marker):].strip().rstrip(";")))
    fiches_txt = (root / "website" / "connaissances" / "fiches.js").read_text(encoding="utf-8")
    # Chaque fiche racine a un bloc id: '...' avec deux espaces d'indentation
    fiches = len(re.findall(r"^\s{2}\{\s*\n\s{4}id:\s*'[^']+'", fiches_txt, re.M))
    if fiches == 0:
        fiches = len(re.findall(r"^\s*id:\s*'[^']+',", fiches_txt, re.M))
    return skills, comps, fiches


def check(root: Path = ROOT) -> list[str]:
    skills, comps, fiches = actual_counts(root)
    errors: list[str] = []

    def check_pattern(rel: str, pattern: str, expected: int, label: str) -> None:
        path = root / rel
        if not path.is_file():
            return
        text = path.read_text(encoding="utf-8")
        for m in re.finditer(pattern, text, re.I):
            val = int(m.group(1))
            if val != expected:
                errors.append(f"{rel}: « {m.group(0)} » alors que la suite compte {expected} {label}")

    for rel in ("README.md", "website/index.html", "website/app.js"):
        check_pattern(rel, r"\b(\d{2}) skills\b", skills, "skills")
    check_pattern("website/index.html", r'data-count="(\d+)">\d+</strong> skills', skills, "skills")
    check_pattern("website/app.js", r"introCounter\.textContent = String\(Math\.round\(k \* (\d+)\)\)", skills, "skills (compteur d'ouverture)")

    for rel in ("website/index.html", "website/composants/index.html"):
        check_pattern(rel, r"\b(\d{2,3}) composants\b", comps, "composants")
    check_pattern("website/composants/index.html", r'id="comp-hero-count" data-count="(\d+)"', comps, "composants")
    check_pattern("website/index.html", r'data-count="(\d+)">\d+</strong> composants', comps, "composants")
    check_pattern("website/app.js", r"introDemos\.textContent = String\(Math\.round\(k \* (\d+)\)\)", comps, "composants (compteur d'ouverture)")

    check_pattern("website/connaissances/index.html", r"\b(\d{2}) fiches\b", fiches, "fiches connaissances")
    return errors


def main() -> int:
    skills, comps, fiches = actual_counts()
    errs = check()
    for e in errs:
        print(f"ERREUR : {e}")
    print(f"Compteurs réels : {skills} skills, {comps} composants, {fiches} fiches connaissances — {len(errs)} écart(s).")
    return 1 if errs else 0


if __name__ == "__main__":
    sys.exit(main())
