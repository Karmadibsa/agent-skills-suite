#!/usr/bin/env python3
"""Vérifie la structure de la suite de skills.

Usage :
    python scripts/check_skills.py          # vérifie, code de sortie 1 en cas d'erreur
    python scripts/check_skills.py --fix    # régénère le bloc commun, les copies du registre et l'index
    python scripts/check_skills.py --strict # exige PyYAML (utilisé en CI)
    python scripts/check_skills.py --budget # affiche l'estimation de taille (lignes, mots, tokens ~mots×1,3)

Contrôles :
- frontmatter YAML : name (= nom du dossier, minuscules/chiffres/tirets, <= 64 car.)
  et description (non vide, <= 1024 car.) ;
- SKILL.md de moins de 500 lignes et <= 5000 tokens estimés (avertissement au-delà) ;
- chaque `references/*.md` cité dans SKILL.md existe, et chaque fiche est citée (sinon avertissement) ;
- le bloc commun (shared/skill-preamble.md) est présent et à jour dans chaque SKILL.md ;
- les fiches partagées (registre 00B) sont des copies identiques de leur source ;
- aucun ID de règle en double dans le registre 00B ;
- l'index global skills/start-here/references/index-fiches.md est à jour ;
- en mode strict, les liens locaux et les ancres Markdown de skills, docs et evals existent ;
- aucun tableau aplati par un export Google Docs (suite de lignes courtes isolées).
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

try:  # validation YAML stricte si PyYAML est disponible (obligatoire en CI avec --strict)
    import yaml
except ImportError:  # pragma: no cover
    yaml = None

ROOT = Path(__file__).resolve().parent.parent
SKILLS = ROOT / "skills"
PREAMBLE_SRC = ROOT / "shared" / "skill-preamble.md"
START = "<!-- suite:preamble:start — généré depuis shared/skill-preamble.md, ne pas modifier ici -->"
END = "<!-- suite:preamble:end -->"
NAME_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
REF_RE = re.compile(r"references/[A-Za-z0-9_.-]+\.md")
SECTION_ONE_RE = re.compile(r"^#{1,2} 1\. ")
EXTERNAL_SRC = ROOT / "shared" / "external-skills.md"
INDEX_PATH = SKILLS / "start-here" / "references" / "index-fiches.md"
REGISTRY = "skills/ux-ui-design/references/00B-registre-central-regles.md"
SHARED_COPIES = {
    REGISTRY: [
        f"skills/{s}/references/00B-registre-central-regles.md"
        for s in ("ux-forms-navigation", "ux-dataviz-admin", "ux-art-direction", "ux-feedback-module")
    ],
}

# Fichiers copiés tels quels dans start-here (installés avec le skill) : source -> cible.
PORTES_SRC = "docs/atelier-open-claude/checklists"
SYNC_FILES = {
    **{f"{PORTES_SRC}/{n}.md": f"skills/start-here/assets/portes/{n}.md" for n in (
        "01-cadrage-cahier-des-charges", "02-direction-artistique-landing", "03-accessibilite",
        "04-performance-eco-conception", "05-juridique", "06-qualite-mise-en-ligne", "07-reprise-projet")},
    "scripts/porte.py": "skills/start-here/assets/portes/porte.py",
    "scripts/hook_deploiement.py": "skills/start-here/assets/portes/hook_deploiement.py",
    "scripts/hook_envoi.py": "skills/start-here/assets/portes/hook_envoi.py",
    "scripts/hook_validation.py": "skills/start-here/assets/portes/hook_validation.py",
}


def read(path: Path) -> str:
    return path.read_text(encoding="utf-8").replace("\r\n", "\n")


def frontmatter(text: str) -> dict[str, str] | None:
    if not text.startswith("---\n"):
        return None
    end = text.find("\n---\n", 4)
    if end == -1:
        return None
    raw = text[4:end]
    if yaml is not None:
        try:
            data = yaml.safe_load(raw)
        except yaml.YAMLError as exc:
            return {"__error__": " ".join(str(exc).split())[:160]}
        if not isinstance(data, dict):
            return {"__error__": "le frontmatter n'est pas un dictionnaire YAML"}
        bad = [k for k in ("name", "description", "license") if k in data and not isinstance(data[k], str)]
        if "metadata" in data and not isinstance(data["metadata"], dict):
            bad.append("metadata")
        if bad:
            return {"__error__": "types invalides pour : " + ", ".join(bad)}
        return {k: v for k, v in data.items() if isinstance(v, str)}
    fields: dict[str, str] = {}
    for line in raw.split("\n"):
        m = re.match(r"^([a-z_-]+):\s*(.*)$", line)
        if m:
            fields[m.group(1)] = m.group(2).strip().strip('"')
    return fields


def preamble_block() -> str:
    return f"{START}\n\n{read(PREAMBLE_SRC).strip()}\n\n{END}"


def sync_preamble(text: str) -> str:
    block = preamble_block()
    if START in text and END in text:
        before, rest = text.split(START, 1)
        _, after = rest.split(END, 1)
        return before + block + after
    lines = text.split("\n")
    idx = next((i for i, l in enumerate(lines) if SECTION_ONE_RE.match(l)), None)
    if idx is None:
        raise ValueError("aucune section « 1. » où insérer le bloc commun")
    return "\n".join(lines[:idx] + [block, ""] + lines[idx:])


def short(text: str, limit: int = 180) -> str:
    text = re.sub(r"\s*(<br>|•)\s*", " · ", text).strip(" ·")
    return text if len(text) <= limit else text[: limit - 1].rstrip() + "…"


def build_index(skill_dirs: list[Path]) -> str:
    """Index compact de toutes les fiches, extrait des tables de routage des SKILL.md."""
    copies = {Path(c).parent.parent.name for targets in SHARED_COPIES.values() for c in targets}
    out = [
        "# Index des fiches de la suite",
        "",
        "<!-- Généré par scripts/check_skills.py --fix à partir des tables de routage des SKILL.md. Ne pas modifier à la main. -->",
        "",
        "Utilisation : repérer la ligne qui correspond à la tâche, charger le `SKILL.md` du skill indiqué, puis seulement la fiche citée. "
        "Chemins relatifs au dossier du skill (`<skill>/references/...`). Si le skill n'est pas installé, le signaler à l'utilisateur.",
        "",
    ]
    for d in skill_dirs:
        if d.name == "start-here":
            continue
        text = read(d / "SKILL.md")
        rows = []
        for line in text.split(chr(10)):
            if not (line.startswith("| references/") or line.startswith("| `references/")):
                continue
            cells = [c.strip() for c in line.strip().strip("|").split(" | ")]
            ref = cells[0].strip("`")
            if ref.endswith("00B-registre-central-regles.md") and d.name in copies:
                continue
            desc = cells[1] if len(cells) > 1 else ""
            when = cells[-1] if len(cells) > 2 else ""
            rows.append(f"| `{ref}` | {short(desc, 110)} | {short(when, 70)} |")
        out += [f"## {d.name}", ""]
        if rows:
            out += ["| Fiche | Contenu | Quand la charger |", "| --- | --- | --- |", *rows, ""]
        else:
            out += ["Pas de fiche listée dans la table de routage : lire le SKILL.md.", ""]
    if EXTERNAL_SRC.exists():
        out += [read(EXTERNAL_SRC).strip(), ""]
    return chr(10).join(out)


def flattened_runs(text: str, min_run: int = 6) -> list[int]:
    """Lignes de début des suites de paragraphes courts d'une seule ligne (tableau aplati)."""
    runs, run, start, in_fence = [], 0, 0, False
    blocks: list[tuple[int, list[str]]] = []
    cur: list[str] = []
    cur_start = 0
    for i, line in enumerate(text.split("\n"), 1):
        if line.strip().startswith("```"):
            in_fence = not in_fence
            if cur:
                blocks.append((cur_start, cur))
                cur = []
            blocks.append((i, ["```"]))
            continue
        if in_fence:
            continue
        if line.strip():
            if not cur:
                cur_start = i
            cur.append(line.strip())
        elif cur:
            blocks.append((cur_start, cur))
            cur = []
    if cur:
        blocks.append((cur_start, cur))
    for lineno, blk in blocks:
        cell = len(blk) == 1 and len(blk[0]) < 80 and not re.match(r"^(#|- |\* |> |\||\d+\. |```|<|\*\*)", blk[0])
        if cell:
            if run == 0:
                start = lineno
            run += 1
        else:
            if run >= min_run:
                runs.append(start)
            run = 0
    if run >= min_run:
        runs.append(start)
    return runs


def estimate_tokens(text: str) -> int:
    """Estimation prudente (~mots × 1,3) quand aucun tokenizer exact n'est installé."""
    return round(len(text.split()) * 1.3)


def tier1_budget(skill_dirs: list[Path]) -> tuple[list[tuple[str, int, int, int]], tuple[int, int, int]]:
    """Calcule le coût fixe Tier 1 cumulé (name + description de chaque SKILL.md)."""
    rows: list[tuple[str, int, int, int]] = []
    tot_chars = tot_words = tot_tok = 0
    for d in skill_dirs:
        skill_md = d / "SKILL.md"
        if not skill_md.exists():
            continue
        fm = frontmatter(read(skill_md)) or {}
        if "__error__" in fm:
            continue
        chunk = f"{fm.get('name', '')}: {fm.get('description', '')}".strip()
        chars = len(chunk)
        words = len(chunk.split())
        tok = estimate_tokens(chunk)
        rows.append((d.name, chars, words, tok))
        tot_chars += chars
        tot_words += words
        tot_tok += tok
    return rows, (tot_chars, tot_words, tot_tok)


def file_budget(path: Path) -> tuple[int, int, int, int]:
    """Retourne (lignes, caractères, mots, tokens estimés) pour un fichier Markdown."""
    text = read(path)
    return text.count("\n") + 1, len(text), len(text.split()), estimate_tokens(text)


def duplicate_registry_ids(text: str) -> list[str]:
    """Détecte les identifiants en double dans la colonne ID du registre central 00B."""
    seen: set[str] = set()
    dups: list[str] = []
    for line in text.split("\n"):
        m = re.match(r"^\|\s*([A-Z]+-\d+)\s*\|", line)
        if not m:
            continue
        rid = m.group(1)
        if rid in seen and rid not in dups:
            dups.append(rid)
        seen.add(rid)
    return dups


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    fix = "--fix" in sys.argv
    budget = "--budget" in sys.argv
    budget_rows: list[tuple[str, int, int, int]] = []
    if yaml is None:
        if "--strict" in sys.argv:
            print("ERREUR : PyYAML est requis avec --strict (pip install pyyaml).")
            return 1
        print("avertissement : PyYAML absent, frontmatter vérifié sans parseur YAML (pip install pyyaml).")
    errors: list[str] = []
    warnings: list[str] = []
    skill_dirs = sorted(p for p in SKILLS.iterdir() if p.is_dir())
    for d in skill_dirs:
        skill_md = d / "SKILL.md"
        rel = skill_md.relative_to(ROOT).as_posix()
        if not skill_md.exists():
            errors.append(f"{d.name}: SKILL.md manquant")
            continue
        text = read(skill_md)
        if fix:
            try:
                new = sync_preamble(text)
            except ValueError as exc:
                errors.append(f"{rel}: {exc}")
                new = text
            if new != text:
                skill_md.write_text(new, encoding="utf-8")
                print(f"bloc commun mis à jour : {rel}")
                text = new
        fm = frontmatter(text)
        if fm is None:
            errors.append(f"{rel}: frontmatter YAML absent ou mal fermé")
        elif "__error__" in fm:
            errors.append(f"{rel}: frontmatter YAML invalide — {fm['__error__']}")
        else:
            name, desc = fm.get("name", ""), fm.get("description", "")
            if name != d.name:
                errors.append(f"{rel}: name « {name} » différent du dossier « {d.name} »")
            if not NAME_RE.match(name) or len(name) > 64:
                errors.append(f"{rel}: name invalide « {name} »")
            if not desc:
                errors.append(f"{rel}: description vide")
            elif len(desc) > 1024:
                errors.append(f"{rel}: description de {len(desc)} caractères (> 1024)")
            elif len(desc) > 600:
                warnings.append(f"{rel}: description de {len(desc)} caractères (> 600), condenser pour le budget Tier 1")
        n_lines = text.count("\n") + 1
        n_words = len(text.split())
        est_tok = estimate_tokens(text)
        budget_rows.append((d.name, n_lines, n_words, est_tok))
        if n_lines > 500:
            errors.append(f"{rel}: {n_lines} lignes (> 500), déplacer du contenu vers references/")
        if est_tok > 5000:
            warnings.append(f"{rel}: ~{est_tok} tokens estimés (mots×1,3 > 5000), alléger vers references/")
        if START not in text or END not in text:
            errors.append(f"{rel}: bloc commun absent (lancer --fix)")
        elif preamble_block() not in text:
            errors.append(f"{rel}: bloc commun obsolète (lancer --fix)")
        cited = set(REF_RE.findall(text))
        for ref in sorted(cited):
            if not (d / ref).exists():
                errors.append(f"{rel}: référence introuvable {ref}")
        ref_dir = d / "references"
        if ref_dir.is_dir():
            for f in sorted(ref_dir.glob("*.md")):
                if f"references/{f.name}" not in cited:
                    warnings.append(f"{rel}: references/{f.name} n'est cité nulle part dans SKILL.md")
    for src, targets in SHARED_COPIES.items():
        src_text = read(ROOT / src)
        for dup in duplicate_registry_ids(src_text):
            errors.append(f"{src}: identifiant de règle en double « {dup} »")
        for target in targets:
            path = ROOT / target
            if fix and (not path.exists() or read(path) != src_text):
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text(src_text, encoding="utf-8")
                print(f"copie mise à jour : {target}")
            if not path.exists() or read(path) != src_text:
                errors.append(f"{target}: copie absente ou différente de {src} (lancer --fix)")
    for src, target in SYNC_FILES.items():
        path, src_text = ROOT / target, read(ROOT / src)
        if fix and (not path.exists() or read(path) != src_text):
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(src_text, encoding="utf-8")
            print(f"copie mise à jour : {target}")
        if not path.exists() or read(path) != src_text:
            errors.append(f"{target}: copie absente ou différente de {src} (lancer --fix)")
    choix = ROOT / "skills" / "orchestrateur" / "references" / "choix-du-skill.md"
    if choix.exists():
        choix_text = read(choix)
        for d in skill_dirs:
            if d.name != "orchestrateur" and f"`{d.name}`" not in choix_text:
                errors.append(f"orchestrateur/references/choix-du-skill.md: skill « {d.name} » absent de la table")
    count_re = re.compile(r"\b(\d{2}) skills\b")
    for rel_doc in ("README.md", "website/index.html"):
        doc = ROOT / rel_doc
        if not doc.exists():
            continue
        for m in count_re.finditer(read(doc)):
            if int(m.group(1)) != len(skill_dirs):
                errors.append(f"{rel_doc}: « {m.group(0)} » alors que la suite compte {len(skill_dirs)} skills")
    index = build_index(skill_dirs)
    if fix and (not INDEX_PATH.exists() or read(INDEX_PATH) != index):
        INDEX_PATH.write_text(index, encoding="utf-8")
        print(f"index régénéré : {INDEX_PATH.relative_to(ROOT).as_posix()}")
    if not INDEX_PATH.exists() or read(INDEX_PATH) != index:
        errors.append("skills/start-here/references/index-fiches.md: index obsolète (lancer --fix)")
    md_files = [ROOT / "README.md", *sorted((ROOT / "docs").rglob("*.md")), *sorted(SKILLS.rglob("*.md"))]
    for f in md_files:
        for line in flattened_runs(read(f)):
            errors.append(f"{f.relative_to(ROOT).as_posix()}:{line}: tableau probablement aplati (lignes courtes isolées)")
    if "--strict" in sys.argv:
        from check_links import check_links
        sources = (f for folder in ("skills", "docs", "evals")
                   for f in sorted((ROOT / folder).rglob("*.md")))
        errors.extend(check_links(ROOT, sources))
    for w in warnings:
        print(f"avertissement : {w}")
    for e in errors:
        print(f"ERREUR : {e}")
    if budget:
        t1_rows, (t1_chars, t1_words, t1_tok) = tier1_budget(skill_dirs)
        print(f"\nBudget fixe Tier 1 cumulé (name + description des {len(t1_rows)} skills, tokens ≈ mots × 1,3) :")
        print(f"  TOTAL Tier 1 : {t1_chars:6d} car.  {t1_words:5d} mots  ~{t1_tok:5d} tok")
        print("  Top 5 descriptions les plus longues :")
        for name, chars, words, tok in sorted(t1_rows, key=lambda r: -r[1])[:5]:
            print(f"    {name:30s} {chars:4d} car.  {words:4d} mots  ~{tok:4d} tok")
        if INDEX_PATH.exists():
            idx_l, idx_c, idx_w, idx_t = file_budget(INDEX_PATH)
            print(f"\nTaille de {INDEX_PATH.relative_to(ROOT).as_posix()} :")
            print(f"  {idx_l:4d} l.  {idx_c:6d} car.  {idx_w:5d} mots  ~{idx_t:5d} tok")
        tot_l = sum(r[1] for r in budget_rows)
        tot_w = sum(r[2] for r in budget_rows)
        tot_t = sum(r[3] for r in budget_rows)
        print("\nBudget d'activation estimé (SKILL.md seul, tokens ≈ mots × 1,3) :")
        for name, lines, words, tok in sorted(budget_rows, key=lambda r: -r[3]):
            print(f"  {name:30s} {lines:4d} l.  {words:5d} mots  ~{tok:5d} tok")
        print(f"  {'TOTAL SKILL.md':30s} {tot_l:4d} l.  {tot_w:5d} mots  ~{tot_t:5d} tok")
    print(f"{len(skill_dirs)} skills vérifiés, {len(errors)} erreur(s), {len(warnings)} avertissement(s).")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
