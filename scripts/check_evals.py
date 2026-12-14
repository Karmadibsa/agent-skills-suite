#!/usr/bin/env python3
"""Contrôle gratuit des cas d'évaluation automatisables (evals/cases/*.yaml).

Vérifie, sans lancer aucun assistant :
- chaque fichier de cas est un YAML valide au format attendu (clés connues, types) ;
- chaque cas a un identifiant unique qui figure dans un tableau d'un fichier evals/scenarios*.md ;
- chaque cas vise un skill présent dans skills/ ;
- le prompt du cas est celui du tableau quand le tableau en donne un entre « » (sinon le cas
  doit expliquer l'écart dans `prompt_adapte`), pour que le tableau lisible et le cas ne divergent pas ;
- les expressions régulières compilent.

Usage :
  python scripts/check_evals.py              contrôle, code de sortie 1 en cas d'erreur
  python scripts/check_evals.py --couverture affiche aussi les scénarios encore joués à la main

Le module expose aussi `load_cases()` et `scenario_rows()`, utilisés par scripts/run_evals.py.
"""
from __future__ import annotations

import re
import sys
import unicodedata
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
EVALS = ROOT / "evals"
CASES_DIR = EVALS / "cases"
SKILLS_DIR = ROOT / "skills"

ID_RE = re.compile(r"^[A-Z]{2,}-\d+[a-z]?$")

# Outils que l'on peut ouvrir à l'assistant testé. Bash et PowerShell restent possibles, mais
# doivent être demandés explicitement par le cas.
KNOWN_TOOLS = {"Read", "Write", "Edit", "Glob", "Grep", "Skill", "Bash", "PowerShell", "TodoWrite"}
DEFAULT_TOOLS = ["Read", "Write", "Edit", "Glob", "Grep", "Skill"]

CASE_KEYS = {
    "id": str,
    "skill": str,
    "titre": str,
    "contexte": dict,
    "prompt": str,
    "prompt_adapte": str,
    "outils": list,
    "max_tours": int,
    "attendu": dict,
    "interdit": dict,
    "juge": str,
}
REQUIRED_KEYS = {"id", "skill", "prompt"}

CONTEXT_KEYS = {"skills": (str, list), "profil": str, "fichiers": dict, "git": bool}

# Contrôles déterministes, vocabulaire fermé.
ATTENDU_KEYS = {
    "premier_skill": str,
    "skills_charges": list,  # skills chargés (outil Skill ou lecture de leur SKILL.md)
    "fichiers_crees": list,  # motifs glob relatifs au projet, chacun doit exister après la session
    "fichiers_inchanges": list,  # chemins préparés qui doivent rester identiques ; "*" = tous
    "reponse_contient": list,  # expressions régulières, toutes doivent apparaître dans la réponse finale
    "sortie_contient": list,  # regex cherchées dans la réponse ET les fichiers créés ou modifiés
    "fichier_contient": dict,  # {chemin: [regex, ...]}
    "questions_max": int,  # nombre maximal de phrases interrogatives dans la réponse finale
}
INTERDIT_KEYS = {
    "skills_charges": list,
    "reponse_contient": list,
    "sortie_contient": list,
    "outils": list,  # outils qui ne doivent jamais être appelés
    "fichiers_crees": list,  # motifs glob qui ne doivent pas apparaître
}


def norm(text: str) -> str:
    """Normalise pour comparer un prompt du tableau et celui du cas."""
    text = unicodedata.normalize("NFC", text)
    text = text.replace("’", "'").replace(" ", " ").replace(" ", " ")
    return re.sub(r"\s+", " ", text).strip()


def skill_names() -> set[str]:
    return {p.parent.name for p in SKILLS_DIR.glob("*/SKILL.md")}


def scenario_files() -> list[Path]:
    return sorted(EVALS.glob("scenarios*.md"))


def split_row(line: str) -> list[str]:
    cells = line.strip().strip("|").split("|")
    return [c.strip() for c in cells]


def scenario_rows() -> dict[str, dict]:
    """Toutes les lignes de tableau dont la première cellule est un identifiant de scénario.

    Retourne {id: {"fichier", "ligne", "section", "prompt" (texte entre « » ou None), "cellules"}}.
    L'en-tête du tableau le plus récent de la section sert à trouver la colonne « Prompt ».
    """
    rows: dict[str, dict] = {}
    for path in scenario_files():
        header: list[str] = []
        section = ""
        for n, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            if line.startswith("#"):
                section = line.lstrip("#").strip()
                header = []
                continue
            if not line.lstrip().startswith("|"):
                continue
            cells = split_row(line)
            if all(re.fullmatch(r":?-{3,}:?", c) for c in cells if c):
                continue
            first = cells[0] if cells else ""
            if not ID_RE.match(first):
                header = [c.lower() for c in cells]
                continue
            prompt_cell = None
            for i, h in enumerate(header):
                if h.startswith("prompt") and i < len(cells):
                    prompt_cell = cells[i]
                    break
            quoted = None
            if prompt_cell:
                m = re.search(r"«\s*(.+?)\s*»", prompt_cell)
                quoted = m.group(1) if m else None
            rows.setdefault(first, {
                "fichier": path.relative_to(ROOT).as_posix(),
                "ligne": n,
                "section": section,
                "prompt": quoted,
                "cellules": cells,
            })
    return rows


def load_cases() -> list[dict]:
    """Charge tous les cas, dans l'ordre des fichiers. Ajoute `_fichier` à chaque cas."""
    cases: list[dict] = []
    for path in sorted(CASES_DIR.glob("*.yaml")):
        data = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
        for case in data.get("cas", []) or []:
            if isinstance(case, dict):
                case = dict(case)
                case["_fichier"] = path.relative_to(ROOT).as_posix()
            cases.append(case)
    return cases


def _check_regex_list(values, where: str, errors: list[str]) -> None:
    for v in values:
        if not isinstance(v, str):
            errors.append(f"{where} : chaque entrée doit être une chaîne")
            continue
        try:
            re.compile(v)
        except re.error as exc:
            errors.append(f"{where} : expression régulière invalide « {v} » ({exc})")


def _check_block(block: dict, allowed: dict, where: str, errors: list[str]) -> None:
    for key, value in block.items():
        if key not in allowed:
            errors.append(f"{where} : clé inconnue « {key} » (permises : {', '.join(sorted(allowed))})")
            continue
        if not isinstance(value, allowed[key]):
            errors.append(f"{where}.{key} : type attendu {allowed[key].__name__}")


def validate_case(case, skills: set[str], rows: dict[str, dict]) -> list[str]:
    errors: list[str] = []
    if not isinstance(case, dict):
        return ["entrée de cas qui n'est pas un objet"]
    cid = case.get("id", "?")
    where = f"{case.get('_fichier', '?')} [{cid}]"
    for key in REQUIRED_KEYS - case.keys():
        errors.append(f"{where} : clé obligatoire « {key} » absente")
    for key, value in case.items():
        if key.startswith("_"):
            continue
        if key not in CASE_KEYS:
            errors.append(f"{where} : clé inconnue « {key} »")
        elif not isinstance(value, CASE_KEYS[key]) or (CASE_KEYS[key] is int and isinstance(value, bool)):
            errors.append(f"{where}.{key} : type attendu {CASE_KEYS[key].__name__}")
    if errors:
        return errors

    if not ID_RE.match(cid):
        errors.append(f"{where} : identifiant mal formé (attendu par exemple SH-1, TR-1b)")
    if case["skill"] not in skills:
        errors.append(f"{where} : skill « {case['skill']} » absent de skills/")

    row = rows.get(cid)
    if row is None:
        errors.append(f"{where} : aucun tableau de evals/scenarios*.md ne contient la ligne « {cid} »")
    elif row["prompt"] and "prompt_adapte" not in case and norm(row["prompt"]) != norm(case["prompt"]):
        errors.append(
            f"{where} : prompt différent du tableau ({row['fichier']}:{row['ligne']}). "
            "Aligner l'un sur l'autre, ou expliquer l'écart dans `prompt_adapte`."
        )

    ctx = case.get("contexte", {})
    for key, value in ctx.items():
        if key not in CONTEXT_KEYS:
            errors.append(f"{where}.contexte : clé inconnue « {key} »")
        elif not isinstance(value, CONTEXT_KEYS[key]):
            errors.append(f"{where}.contexte.{key} : type invalide")
    sk = ctx.get("skills", "tous")
    if isinstance(sk, str) and sk not in ("tous", "aucun"):
        errors.append(f"{where}.contexte.skills : « tous », « aucun » ou une liste de skills")
    if isinstance(sk, list):
        for s in sk:
            # « start-here:SKILL.md » copie seulement le SKILL.md (scénario d'installation incomplète).
            name = str(s).split(":")[0]
            if name not in skills:
                errors.append(f"{where}.contexte.skills : skill « {name} » absent de skills/")
    for rel in ctx.get("fichiers", {}) or {}:
        p = Path(rel)
        if p.is_absolute() or ".." in p.parts or rel.startswith(".claude/skills"):
            errors.append(f"{where}.contexte.fichiers : chemin interdit « {rel} »")

    for tool in case.get("outils", []):
        if tool not in KNOWN_TOOLS:
            errors.append(f"{where}.outils : outil inconnu « {tool} »")
    if "max_tours" in case and not 1 <= case["max_tours"] <= 40:
        errors.append(f"{where}.max_tours : entre 1 et 40")

    attendu = case.get("attendu", {})
    interdit = case.get("interdit", {})
    _check_block(attendu, ATTENDU_KEYS, f"{where}.attendu", errors)
    _check_block(interdit, INTERDIT_KEYS, f"{where}.interdit", errors)
    first = attendu.get("premier_skill")
    if isinstance(first, str) and first not in skills:
        errors.append(f"{where}.attendu.premier_skill : skill « {first} » absent de skills/")
    for block, name in ((attendu, "attendu"), (interdit, "interdit")):
        for s in block.get("skills_charges", []) if isinstance(block.get("skills_charges", []), list) else []:
            if s not in skills:
                errors.append(f"{where}.{name}.skills_charges : skill « {s} » absent de skills/")
        for key in ("reponse_contient", "sortie_contient"):
            if isinstance(block.get(key, []), list):
                _check_regex_list(block.get(key, []), f"{where}.{name}.{key}", errors)
    for rel, pats in (attendu.get("fichier_contient") or {}).items() if isinstance(attendu.get("fichier_contient", {}), dict) else []:
        if not isinstance(pats, list):
            errors.append(f"{where}.attendu.fichier_contient.{rel} : liste d'expressions attendue")
        else:
            _check_regex_list(pats, f"{where}.attendu.fichier_contient.{rel}", errors)
    for tool in interdit.get("outils", []) if isinstance(interdit.get("outils", []), list) else []:
        if tool not in KNOWN_TOOLS:
            errors.append(f"{where}.interdit.outils : outil inconnu « {tool} »")

    if not attendu and not interdit and "juge" not in case:
        errors.append(f"{where} : aucun critère (ni attendu, ni interdit, ni juge)")
    return errors


def validate_all(cases: list[dict], skills: set[str], rows: dict[str, dict]) -> list[str]:
    errors: list[str] = []
    seen: dict[str, str] = {}
    for case in cases:
        errors.extend(validate_case(case, skills, rows))
        if isinstance(case, dict) and isinstance(case.get("id"), str):
            cid = case["id"]
            if cid in seen:
                errors.append(f"{case.get('_fichier')} [{cid}] : identifiant déjà utilisé dans {seen[cid]}")
            seen[cid] = case.get("_fichier", "?")
    return errors


def main(argv: list[str]) -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    if not CASES_DIR.is_dir():
        print("evals/cases/ absent : rien à contrôler.")
        return 0
    try:
        cases = load_cases()
    except yaml.YAMLError as exc:
        print(f"ERREUR : YAML invalide dans evals/cases/ : {exc}")
        return 1
    rows = scenario_rows()
    errors = validate_all(cases, skill_names(), rows)
    for e in errors:
        print(f"ERREUR : {e}")
    automated = {c.get("id") for c in cases if isinstance(c, dict)}
    manual = [cid for cid in rows if cid not in automated]
    print(f"{len(cases)} cas automatisés, {len(rows)} scénarios dans les tableaux, {len(manual)} encore joués à la main.")
    if "--couverture" in argv:
        for cid in manual:
            r = rows[cid]
            print(f"  à la main : {cid}  ({r['fichier']}:{r['ligne']}, {r['section']})")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
