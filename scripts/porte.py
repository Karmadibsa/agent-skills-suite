#!/usr/bin/env python3
"""Suivi des portes : checklist par étape, état dans .portes/<nom>.json.

Usage :
    python scripts/porte.py init <checklist.md> [--etat .portes/nom.json]   # crée l'état (tout « non_verifiable »)
    python scripts/porte.py check <etat.json>                               # code 1 si la porte n'est pas franchissable
    python scripts/porte.py resume <etat.json>                              # compte par type et statut

Règles (docs/atelier-open-claude/05-portes-et-checklists.md) :
- statuts : vert, rouge, non_verifiable ; non_verifiable compte comme rouge ;
- aucun vert sans preuve ; un point [Axel] vert doit porter « par »: « Axel » ;
- un point bloquant non vert n'est levé que par une dérogation {raison, date, par: Axel}.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROW = re.compile(r"^\|\s*([A-Z]{1,3}\d+[a-z]?)\s*\|(.*)\|\s*$")
TYPE = re.compile(r"\[(Auto|Relecture|Axel)\]")
STATUTS = {"vert", "rouge", "non_verifiable"}


def extraire(texte: str) -> list[dict]:
    """Lit les lignes de tableau « | ID | ... » d'une checklist ; tolère les colonnes dans n'importe quel ordre."""
    points, vus = [], set()
    for ligne in texte.replace("\r\n", "\n").split("\n"):
        m = ROW.match(ligne)
        if not m or m.group(1) in vus:
            continue
        t = TYPE.search(ligne)
        if not t:
            continue
        vus.add(m.group(1))
        cellules = [c.strip() for c in m.group(2).split("|")]
        titre = next((c for c in cellules if len(c) > 12 and not TYPE.fullmatch(c)), cellules[0])
        points.append({
            "id": m.group(1),
            "type": t.group(1),
            "bloquant": "(conseillé)" not in ligne and "*(conseillé)*" not in ligne,
            "point": titre[:160],
            "statut": "non_verifiable",
            "preuve": "",
        })
    return points


def verifier(etat: dict) -> tuple[list[str], list[str]]:
    """Retourne (erreurs d'état, points qui bloquent encore la porte)."""
    erreurs, bloquants = [], []
    for p in etat.get("points", []):
        pid, st = p.get("id", "?"), p.get("statut")
        if st not in STATUTS:
            erreurs.append(f"{pid}: statut invalide « {st} »")
            continue
        if st == "vert":
            if not str(p.get("preuve", "")).strip():
                erreurs.append(f"{pid}: vert sans preuve")
            if p.get("type") == "Axel" and p.get("par") != "Axel":
                erreurs.append(f"{pid}: point [Axel] vert sans « par »: « Axel »")
        d = p.get("derogation")
        if d is not None and not (d.get("raison") and d.get("date") and d.get("par") == "Axel"):
            erreurs.append(f"{pid}: dérogation incomplète (raison, date, par: Axel)")
            d = None
        if p.get("bloquant", True) and st != "vert" and not d:
            bloquants.append(f"{pid} [{p.get('type')}] {st} : {p.get('point', '')}")
    return erreurs, bloquants


def resume(etat: dict) -> dict:
    out: dict[str, dict[str, int]] = {}
    for p in etat.get("points", []):
        out.setdefault(p.get("type", "?"), {}).setdefault(p.get("statut", "?"), 0)
        out[p["type"]][p["statut"]] += 1
    return out


def main(argv: list[str]) -> int:
    if len(argv) < 3 or argv[1] not in {"init", "check", "resume"}:
        print(__doc__)
        return 2
    cmd, src = argv[1], Path(argv[2])
    if cmd == "init":
        dest = Path(argv[argv.index("--etat") + 1]) if "--etat" in argv else Path(".portes") / (src.stem + ".json")
        points = extraire(src.read_text(encoding="utf-8"))
        if not points:
            print("aucun point trouvé dans", src)
            return 1
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(json.dumps({"checklist": src.name, "points": points}, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"{len(points)} points écrits dans {dest}")
        return 0
    etat = json.loads(src.read_text(encoding="utf-8"))
    if cmd == "resume":
        print(json.dumps(resume(etat), ensure_ascii=False, indent=2))
        return 0
    erreurs, bloquants = verifier(etat)
    for e in erreurs:
        print("ERREUR", e)
    for b in bloquants:
        print("BLOQUE ", b)
    print(f"{len(erreurs)} erreur(s), {len(bloquants)} point(s) bloquant(s).")
    return 1 if erreurs or bloquants else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
