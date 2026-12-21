#!/usr/bin/env python3
"""Suivi des portes : checklist par étape, état dans .portes/<nom>.json.

Usage :
    python scripts/porte.py init <checklist.md> [--etat .portes/nom.json]   # crée l'état (tout « non_verifiable »)
    python scripts/porte.py check <etat.json>                               # code 1 si la porte n'est pas franchissable
    python scripts/porte.py resume <etat.json>                              # compte par type et statut

Règles (docs/atelier-open-claude/05-portes-et-checklists.md) :
- statuts : vert, rouge, non_verifiable, sans_objet ; non_verifiable compte comme rouge ;
- sans_objet : seulement si la fonctionnalité visée n'existe pas, avec une preuve qui montre cette absence ;
  si elle existe ou si son absence n'est pas établie, le point n'est pas sans_objet ;
- aucun vert sans preuve ; un point [Responsable] vert doit porter « par » : le nom d'une personne, jamais une IA ;
- un point bloquant non vert n'est levé que par une dérogation {raison, date, par: nom de la personne}.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROW = re.compile(r"^\|\s*([A-Za-z]{0,3}\d+(?:\.[A-Za-z0-9]+)*[a-z]?)\s*\|(.*)\|\s*$")
BULLET = re.compile(r"^\s*[-*]\s+\*{0,2}\[(Auto|Relecture|Responsable|Axel)\]")
TYPE = re.compile(r"\[(Auto|Relecture|Responsable|Axel)\]")
ROLES_IA = {"claude", "ia", "ai", "agent", "assistant", "codex", "gpt", "chatgpt", "gemini", "copilot", "cursor", "script", "auto", "responsable", "<nom de la personne>"}
STATUTS = {"vert", "rouge", "non_verifiable", "sans_objet"}


def _bloquant(ligne: str) -> bool:
    return "(conseillé)" not in ligne


def _personne(nom) -> bool:
    """Vrai si « par » nomme quelqu'un : ni vide, ni un modèle, ni le texte d'exemple."""
    n = str(nom or "").strip().lower()
    return bool(n) and n not in ROLES_IA and re.split(r"[\s\-_]", n)[0] not in ROLES_IA


def _type(ligne: str) -> str:
    t = TYPE.search(ligne).group(1)
    return "Responsable" if t == "Axel" else t  # ancien nom du type, états et checklists d'avant décembre 2026


def extraire(texte: str, prefixe: str = "") -> list[dict]:
    """Lit une checklist : lignes de tableau « | ID | ... » ou puces « - [Auto] ... ».

    Les colonnes peuvent être dans n'importe quel ordre. Une puce sans identifiant reçoit
    `<prefixe>-NN` (numéro d'ordre). Un identifiant déjà vu est ignoré.
    """
    points, vus, n_puce = [], set(), 0
    for ligne in texte.replace("\r\n", "\n").split("\n"):
        m = ROW.match(ligne)
        if m and TYPE.search(ligne):
            pid, cellules = m.group(1), [c.strip() for c in m.group(2).split("|")]
            titre = next((c for c in cellules if len(c) > 12 and not TYPE.fullmatch(c)), cellules[0])
        elif BULLET.match(ligne):
            n_puce += 1
            pid = f"{prefixe or 'P'}-{n_puce:02d}"
            titre = TYPE.sub("", ligne, count=1).strip(" -*")
        else:
            continue
        if pid in vus:
            if any(q["id"] == pid and q["point"] == titre[:160] for q in points):
                continue  # ligne répétée à l'identique
            k = 2
            while f"{pid}.{k}" in vus:
                k += 1
            pid = f"{pid}.{k}"  # même identifiant, autre point : on le garde
        vus.add(pid)
        points.append({
            "id": pid,
            "type": _type(ligne),
            "bloquant": _bloquant(ligne),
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
        if st == "sans_objet":
            if not str(p.get("preuve", "")).strip():
                erreurs.append(f"{pid}: sans_objet sans preuve (citer le fichier qui montre l'absence de la fonctionnalité)")
            if p.get("type") in ("Responsable", "Axel") and not _personne(p.get("par")):
                erreurs.append(f"{pid}: point [Responsable] sans_objet sans « par » : nom de la personne qui a décidé")
        if st == "vert":
            if not str(p.get("preuve", "")).strip():
                erreurs.append(f"{pid}: vert sans preuve")
            if p.get("type") in ("Responsable", "Axel") and not _personne(p.get("par")):
                erreurs.append(f"{pid}: point [Responsable] vert sans « par » : nom de la personne qui a décidé")
        d = p.get("derogation")
        if d is not None and not (d.get("raison") and d.get("date") and _personne(d.get("par"))):
            erreurs.append(f"{pid}: dérogation incomplète (raison, date, par: nom de la personne)")
            d = None
        if p.get("bloquant", True) and st not in ("vert", "sans_objet") and not d:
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
        points = extraire(src.read_text(encoding="utf-8"), src.stem.split("-")[0])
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
