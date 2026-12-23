#!/usr/bin/env python3
"""Suivi des portes : checklist par étape, état dans .portes/<nom>.json.

Usage :
    python scripts/porte.py init <checklist.md> [--etat .portes/nom.json] [--niveau module]   # crée l'état (tout « non_verifiable »)
    python scripts/porte.py sceller <etat.json> [--revu ML2,ML6]            # lie chaque vert à la version actuelle des fichiers
    python scripts/porte.py check <etat.json> [--avant-publication]         # code 1 si la porte n'est pas franchissable
    python scripts/porte.py resume <etat.json>                              # compte par type et statut

Règles (fiche portes-par-etape de start-here) :
- statuts : vert, rouge, non_verifiable, sans_objet, differe ; non_verifiable compte comme rouge ;
- differe : exige « raison » et « echeance » (AAAA-MM-JJ) ; un point bloquant différé bloque toujours,
  un point conseillé bloque une fois l'échéance dépassée ;
- niveau : « produit » (défaut) garde tous les points, « module » ceux de la ligne « Niveau module : » de la checklist ;
- sans_objet : seulement si la fonctionnalité visée n'existe pas, avec une preuve qui montre cette absence ;
  si elle existe ou si son absence n'est pas établie, le point n'est pas sans_objet ;
- aucun vert sans preuve ; un point [Responsable] vert doit porter « par » : le nom d'une personne, jamais une IA ;
- un point bloquant non vert n'est levé que par une dérogation {raison, date, par: nom de la personne} ;
- un vert ou un sans_objet scellé périme quand les fichiers changent ; « fichiers » (liste de motifs) limite ce qui
  le fait périmer. « sceller » ne renouvelle jamais seul un point périmé : le revérifier, puis le citer dans --revu ;
- --avant-publication ignore les points de la ligne « Après publication : » (impossibles à prouver avant).
"""
from __future__ import annotations

import fnmatch
import hashlib
import json
import os
import re
import subprocess
import sys
from datetime import date
from pathlib import Path

ROW = re.compile(r"^\|\s*([A-Za-z]{0,3}\d+(?:\.[A-Za-z0-9]+)*[a-z]?)\s*\|(.*)\|\s*$")
BULLET = re.compile(r"^\s*[-*]\s+\*{0,2}\[(Auto|Relecture|Responsable|Axel)\]")
TYPE = re.compile(r"\[(Auto|Relecture|Responsable|Axel)\]")
ROLES_IA = {"claude", "ia", "ai", "agent", "assistant", "codex", "gpt", "chatgpt", "gemini", "copilot", "cursor", "script", "auto", "responsable", "<nom de la personne>"}
STATUTS = {"vert", "rouge", "non_verifiable", "sans_objet", "differe"}
NIVEAUX = ("module", "produit")
# Écrits pendant le suivi lui-même : les compter ferait périmer un vert dès qu'on le note.
HORS_VERSION = (".portes/*", ".agents/*", ".claude/*", "docs/HANDOFF.md", "CHANGELOG.md")
DOSSIERS_IGNORES = {".git", "node_modules", "dist", "build", "out", "coverage", "__pycache__", ".venv", "venv", ".next", ".pytest_cache"}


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


def ignores(texte: str) -> list[str]:
    """Lignes qui ressemblent à un point (« **1.1 [Relecture] ... ») mais que extraire() ne sait pas lire."""
    return [l.strip()[:100] for l in texte.splitlines()
            if TYPE.search(l) and not ROW.match(l) and not BULLET.match(l) and re.match(r"^\s*(?:[-*]\s+)?\*{0,2}[A-Za-z]{0,3}\d", l)]


def filtrer(points: list[dict], texte: str, niveau: str) -> list[dict]:
    """Garde les points du niveau demandé. Lève ValueError si la checklist ne le définit pas correctement."""
    if niveau not in NIVEAUX:
        raise ValueError(f"niveau « {niveau} » inconnu ({', '.join(NIVEAUX)}) ; une correction ciblée n'a pas de porte")
    if niveau == "produit":
        return points
    m = re.search(rf"^Niveau {niveau}\s*:\s*(.+)$", texte, re.M)
    if not m:
        raise ValueError(f"cette checklist n'a pas de ligne « Niveau {niveau} : »")
    voulus = {x.strip() for x in m.group(1).split(",") if x.strip()}
    inconnus = voulus - {p["id"] for p in points}
    if inconnus:
        raise ValueError(f"points inconnus dans « Niveau {niveau} » : {', '.join(sorted(inconnus))}")
    return [p for p in points if p["id"] in voulus]


def marquer_apres(points: list[dict], texte: str) -> None:
    """Marque les points de la ligne « Après publication : ». Lève ValueError si l'un d'eux n'existe pas."""
    m = re.search(r"^Après publication\s*:\s*(.+)$", texte, re.M)
    if not m:
        return
    voulus = {x.strip() for x in m.group(1).split(",") if x.strip()}
    inconnus = voulus - {p["id"] for p in points}
    if inconnus:
        raise ValueError(f"points inconnus dans « Après publication » : {', '.join(sorted(inconnus))}")
    for p in points:
        if p["id"] in voulus:
            p["apres"] = True


def racine_projet(etat: Path) -> Path:
    """Dossier du projet : celui qui contient .portes/, sinon le dossier courant."""
    etat = etat.resolve()
    return etat.parent.parent if etat.parent.name == ".portes" else Path.cwd()


def lire_fichiers(racine: Path) -> dict[str, str]:
    """Chemin relatif -> empreinte du contenu. Avec Git : fichiers suivis et nouveaux, sauf ceux de .gitignore."""
    racine = Path(racine)
    try:
        r = subprocess.run(["git", "-C", str(racine), "ls-files", "-z", "-co", "--exclude-standard"],
                           capture_output=True, timeout=30)
        noms = [n for n in r.stdout.decode("utf-8", "surrogateescape").split("\0") if n] if r.returncode == 0 else None
    except (OSError, subprocess.TimeoutExpired):
        noms = None
    if noms is None:
        noms = []
        for dossier, sous, fichiers in os.walk(racine):
            sous[:] = [s for s in sous if s not in DOSSIERS_IGNORES]
            noms += [(Path(dossier) / f).relative_to(racine).as_posix() for f in fichiers]
    out = {}
    for n in sorted(set(noms)):
        chemin = racine / n
        if any(fnmatch.fnmatchcase(n, m) for m in HORS_VERSION) or not chemin.is_file():
            continue
        with chemin.open("rb") as f:
            out[n] = hashlib.file_digest(f, "sha256").hexdigest() if hasattr(hashlib, "file_digest") else hashlib.sha256(f.read()).hexdigest()
    return out


def empreinte(fichiers: dict[str, str], motifs=None) -> str:
    """Empreinte des fichiers, limitée aux motifs s'il y en a. Un commit seul ne la change pas."""
    motifs = [motifs] if isinstance(motifs, str) else motifs
    h = hashlib.sha256()
    for n, e in sorted(fichiers.items()):
        if not motifs or any(fnmatch.fnmatchcase(n, m) for m in motifs):
            h.update(f"{n}\0{e}\n".encode("utf-8", "surrogateescape"))
    return h.hexdigest()[:20]


def scellable(p: dict) -> bool:
    return p.get("statut") in ("vert", "sans_objet") and bool(str(p.get("preuve", "")).strip())


def perime(p: dict, fichiers: dict[str, str]) -> bool:
    return scellable(p) and bool(p.get("version")) and p["version"] != empreinte(fichiers, p.get("fichiers"))


def sceller(etat: dict, fichiers: dict[str, str], revus: set[str]) -> tuple[list[str], list[str]]:
    """Scelle les points verts ou sans objet. Retourne (scellés, périmés laissés tels quels)."""
    faits, restes = [], []
    for p in etat.get("points", []):
        if not scellable(p):
            continue
        if perime(p, fichiers) and p.get("id") not in revus:
            restes.append(p.get("id", "?"))
            continue
        neuf = empreinte(fichiers, p.get("fichiers"))
        if p.get("version") != neuf:
            p["version"] = neuf
            faits.append(p.get("id", "?"))
    return faits, restes


def _echeance(valeur) -> date | None:
    try:
        return date.fromisoformat(str(valeur))
    except ValueError:
        return None


def verifier(etat: dict, fichiers: dict[str, str] | None = None, avant: bool = False) -> tuple[list[str], list[str]]:
    """Retourne (erreurs d'état, points qui bloquent encore la porte).

    Avec `fichiers` (voir lire_fichiers), un point scellé dont les fichiers ont changé bloque de nouveau.
    Avec `avant`, les points à prouver après la publication sont ignorés.
    """
    erreurs, bloquants = [], []
    for p in etat.get("points", []):
        if avant and p.get("apres"):
            continue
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
        en_retard = False
        if st == "differe":
            limite = _echeance(p.get("echeance"))
            if not str(p.get("raison", "")).strip() or limite is None:
                erreurs.append(f"{pid}: différé incomplet (raison, echeance: AAAA-MM-JJ)")
            else:
                en_retard = limite < date.today()
        d = p.get("derogation")
        if d is not None and not (d.get("raison") and d.get("date") and _personne(d.get("par"))):
            erreurs.append(f"{pid}: dérogation incomplète (raison, date, par: nom de la personne)")
            d = None
        if (p.get("bloquant", True) or en_retard) and st not in ("vert", "sans_objet") and not d:
            bloquants.append(f"{pid} [{p.get('type')}] {st} : {p.get('point', '')}")
        elif p.get("bloquant", True) and not d and fichiers is not None and perime(p, fichiers):
            bloquants.append(f"{pid} [{p.get('type')}] à revérifier (fichiers modifiés depuis) : {p.get('point', '')}")
    return erreurs, bloquants


def resume(etat: dict) -> dict:
    out: dict[str, dict[str, int]] = {}
    for p in etat.get("points", []):
        out.setdefault(p.get("type", "?"), {}).setdefault(p.get("statut", "?"), 0)
        out[p["type"]][p["statut"]] += 1
    return out


def main(argv: list[str]) -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    if len(argv) < 3 or argv[1] not in {"init", "sceller", "check", "resume"}:
        print(__doc__)
        return 2
    cmd, src = argv[1], Path(argv[2])
    if cmd == "init":
        dest = Path(argv[argv.index("--etat") + 1]) if "--etat" in argv else Path(".portes") / (src.stem + ".json")
        texte = src.read_text(encoding="utf-8")
        niveau = argv[argv.index("--niveau") + 1] if "--niveau" in argv[:-1] else "produit"
        try:
            points = extraire(texte, src.stem.split("-")[0])
            marquer_apres(points, texte)
            points = filtrer(points, texte, niveau)
        except ValueError as e:
            print("ERREUR", e)
            return 2
        if not points:
            print("aucun point trouvé dans", src)
            return 1
        for l in ignores(texte):
            print("IGNORÉ  ", l, "(mettre ce point dans un tableau)")
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(json.dumps({"checklist": src.name, "niveau": niveau, "points": points}, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"{len(points)} points écrits dans {dest}")
        return 0
    etat = json.loads(src.read_text(encoding="utf-8"))
    if cmd == "resume":
        print(json.dumps(resume(etat), ensure_ascii=False, indent=2))
        return 0
    fichiers = lire_fichiers(racine_projet(src))
    if cmd == "sceller":
        revus = {x.strip() for x in argv[argv.index("--revu") + 1].split(",")} if "--revu" in argv[:-1] else set()
        faits, restes = sceller(etat, fichiers, revus)
        src.write_text(json.dumps(etat, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"{len(faits)} point(s) scellé(s).")
        if restes:
            print("À REVÉRIFIER, puis sceller avec --revu :", ",".join(restes))
        return 1 if restes else 0
    erreurs, bloquants = verifier(etat, fichiers, "--avant-publication" in argv)
    for e in erreurs:
        print("ERREUR", e)
    for b in bloquants:
        print("BLOQUE ", b)
    libres = [p.get("id", "?") for p in etat.get("points", []) if scellable(p) and not p.get("version")]
    if libres:
        print(f"NOTE    {len(libres)} point(s) non scellé(s) : un changement de code ne les fera pas périmer (porte.py sceller).")
    print(f"{len(erreurs)} erreur(s), {len(bloquants)} point(s) bloquant(s).")
    return 1 if erreurs or bloquants else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
