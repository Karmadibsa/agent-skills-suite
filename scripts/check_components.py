#!/usr/bin/env python3
"""Vérifie la bibliothèque de composants (website/composants/).

Usage :
    python scripts/check_components.py    # code de sortie 1 en cas d'erreur

Contrôles (format : skill ux-component-library, fiche 02) :
- catalog.js contient un tableau JSON strict après « window.COMPONENT_CATALOG = » ;
- chaque fiche a ses champs texte non vides, un slug valide et unique, un statut connu,
  au moins un terme de recherche ;
- chaque fiche « ready » a son dossier, une demo.html avec viewport et un seul [data-snippet],
  son CSS (et son JS s'il en a un), une note d'intégration, une gestion de prefers-reduced-motion,
  et aucune ressource externe (police, script, image ou feuille de style servie par un autre site) ;
- avertissement pour un dossier absent du catalogue ou un composant sans thème sombre.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LIB = ROOT / "website" / "composants"
CATALOG = LIB / "catalog.js"
PREFIX = "window.COMPONENT_CATALOG ="
SKELETONS = "squelettes.js"  # même format, préfixe window.COMPONENT_SQUELETTES, slugs « squelettes/… »
SLUG_RE = re.compile(r"^(squelettes/)?[a-z0-9]+(-[a-z0-9]+)*$")
TEXT_FIELDS = ("slug", "family", "status", "name", "what", "use", "avoid", "phone", "reduced", "keyboard")
STATUSES = {"idea", "ready"}
LIB_FILES = {"index.html", "catalog.js", "library.js", "page.js", "styles.js", "composants.css", "demo.css", "ecran.css", "suite.js", "tokens.css", "squelettes.js", "habiller.js", "habillages.css"}
TYPES_REGLAGE = {"range", "segmented", "toggle", "accent", "texte"}
EXTERNAL_RE = re.compile(
    r"""(?:\b(?:src|href)\s*=\s*["']\s*(?:https?:)?//)"""  # balise qui charge une ressource externe
    r"""|(?:url\(\s*["']?\s*(?:https?:)?//)"""           # image ou police externe en CSS
    r"""|(?:@import\b)"""                                # feuille de style importée
    r"""|(?:\bimport\s*\(?\s*["']https?:)""",            # module JS distant
    re.IGNORECASE,
)


def read(path: Path) -> str:
    return path.read_text(encoding="utf-8").replace("\r\n", "\n")


def load_catalog(errors: list[str], path: Path | None = None, prefix: str = PREFIX) -> list[dict]:
    path = path or CATALOG
    if not path.exists():
        errors.append(f"{path.relative_to(ROOT).as_posix()} introuvable")
        return []
    text = read(path)
    start = text.find(prefix)
    if start == -1:
        errors.append(f"{path.name} : « {prefix} » introuvable")
        return []
    body = text[start + len(prefix):].strip()
    if body.endswith(";"):
        body = body[:-1]
    def unique_fields(pairs):
        item = {}
        for key, value in pairs:
            if key in item:
                errors.append(f"{path.name} : champ en double « {key} » dans {dict(pairs).get('slug', 'un objet')}")
            item[key] = value
        return item

    try:
        data = json.loads(body, object_pairs_hook=unique_fields)
    except json.JSONDecodeError as exc:
        errors.append(f"{path.name} : JSON invalide ligne {exc.lineno} du tableau — {exc.msg} (guillemets doubles, pas de virgule finale)")
        return []
    if not isinstance(data, list):
        errors.append(f"{path.name} : le catalogue doit être un tableau")
        return []
    return data


def check_controls(entry: dict, where: str, errors: list[str]) -> None:
    """Réglages et noms des parties : facultatifs, mais complets quand ils existent."""
    ids: set[str] = set()
    for c in entry.get("controls", []):
        if not c.get("id") or not str(c.get("label", "")).strip() or c.get("type") not in TYPES_REGLAGE:
            errors.append(f"{where} : réglage incomplet ou de type inconnu — {c.get('id') or c.get('label')}")
        elif c["id"] in ids:
            errors.append(f"{where} : réglage en double « {c['id']} »")
        ids.add(c.get("id"))
    for p in entry.get("parts", []):
        if not str(p.get("fr", "")).strip() or not str(p.get("en", "")).strip():
            errors.append(f"{where} : chaque partie se nomme en français (fr) et en anglais (en)")


def check_ready(entry: dict, where: str, errors: list[str], warnings: list[str]) -> None:
    folder = LIB / entry["slug"]
    if not folder.is_dir():
        errors.append(f"{where} : dossier {folder.relative_to(ROOT).as_posix()}/ absent")
        return
    demo = folder / "demo.html"
    if not demo.exists():
        errors.append(f"{where} : demo.html absent")
        return
    demo_text = read(demo)
    if 'name="viewport"' not in demo_text:
        errors.append(f"{where} : demo.html sans balise meta viewport")
    snippets = len(re.findall(r"\bdata-snippet\b", demo_text))
    if snippets != 1:
        errors.append(f"{where} : demo.html doit avoir exactement un élément [data-snippet] (trouvé : {snippets})")

    code = entry.get("code")
    if not isinstance(code, dict):
        errors.append(f"{where} : champ « code » absent (css, js, note)")
        return
    sources = [demo_text]
    for kind in ("css", "js"):
        name = code.get(kind)
        if kind == "js" and name is None:
            continue  # composant 100 % CSS : le JS est facultatif
        if not isinstance(name, str) or not name:
            errors.append(f"{where} : code.{kind} absent")
            continue
        path = folder / name
        if not path.exists():
            errors.append(f"{where} : fichier {name} introuvable")
            continue
        sources.append(read(path))
        if name not in demo_text:
            errors.append(f"{where} : demo.html ne charge pas {name}")
    if not str(code.get("note", "")).strip():
        errors.append(f"{where} : code.note vide (comment intégrer et personnaliser le composant)")

    joined = "\n".join(sources)
    # Rien ne bouge (cas de la plupart des squelettes) : rien à réduire.
    bouge = re.search(r"\btransition\b|\banimation\b|@keyframes|\.animate\(|requestAnimationFrame|behavior", joined)
    if (bouge or not entry["slug"].startswith("squelettes/")) and "prefers-reduced-motion" not in joined:
        errors.append(f"{where} : aucune gestion de prefers-reduced-motion dans la démo, le CSS ou le JS")
    for src in sources:
        m = EXTERNAL_RE.search(src)
        if m:
            errors.append(f"{where} : ressource externe interdite (« {m.group(0).strip()} »)")
            break
    # Un composant sans couleur propre (il hérite de la page) n'a pas besoin de version sombre ni de jetons --ui-*
    css_text = sources[1] if len(sources) > 1 else ""
    has_colors = re.search(r"#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|oklch\(", re.sub(r"var\(--ui-[^()]*\)", "", css_text))
    if has_colors:
        # Les squelettes tirent leurs couleurs de tokens.css, qui porte la version sombre ; leurs aplats de marque sont voulus.
        if not entry["slug"].startswith("squelettes/") and "light-dark(" not in joined and "prefers-color-scheme" not in joined:
            warnings.append(f"{where} : pas de version sombre (light-dark() ou prefers-color-scheme)")
        if "var(--ui-" not in css_text:
            warnings.append(f"{where} : couleurs propres non branchées sur le socle tokens.css (var(--ui-*))")
        if "../tokens.css" not in demo_text:
            errors.append(f"{where} : demo.html ne charge pas ../tokens.css")


def main() -> int:
    errors: list[str] = []
    warnings: list[str] = []
    catalog = load_catalog(errors)
    if (LIB / SKELETONS).exists():
        catalog = catalog + load_catalog(errors, LIB / SKELETONS, "window.COMPONENT_SQUELETTES =")
    seen: set[str] = set()
    for i, entry in enumerate(catalog):
        if not isinstance(entry, dict):
            errors.append(f"fiche n° {i + 1} : n'est pas un objet")
            continue
        where = f"fiche « {entry.get('slug') or f'n° {i + 1}'} »"
        missing = [f for f in TEXT_FIELDS if not isinstance(entry.get(f), str) or not entry[f].strip()]
        if missing:
            errors.append(f"{where} : champs vides ou absents — {', '.join(missing)}")
        slug = entry.get("slug", "")
        if isinstance(slug, str) and slug:
            if not SLUG_RE.match(slug):
                errors.append(f"{where} : slug invalide (minuscules, chiffres et tirets)")
            if slug in seen:
                errors.append(f"{where} : slug en double")
            seen.add(slug)
        terms = entry.get("terms")
        if not isinstance(terms, list) or not terms or not all(isinstance(t, str) and t.strip() for t in terms):
            errors.append(f"{where} : « terms » doit lister au moins un nom, le nom de référence anglais en premier")
        status = entry.get("status")
        if status not in STATUSES:
            errors.append(f"{where} : statut « {status} » inconnu ({', '.join(sorted(STATUSES))})")
        check_controls(entry, where, errors)
        if status == "ready" and not missing:
            check_ready(entry, where, errors, warnings)

    for child in sorted((LIB / "squelettes").iterdir()) if (LIB / "squelettes").is_dir() else []:
        if child.is_dir() and child.name != "images" and f"squelettes/{child.name}" not in seen:
            warnings.append(f"dossier squelettes/{child.name}/ absent de {SKELETONS}")
    if LIB.is_dir():
        for child in sorted(LIB.iterdir()):
            # Les briques « Sites web » ont leur propre fiche et leur propre catalogue.
            if child.is_dir() and child.name not in seen and child.name != "squelettes" and not (child / "catalogue.jsonl").is_file():
                warnings.append(f"dossier {child.name}/ absent du catalogue")
            elif child.is_file() and child.name not in LIB_FILES:
                warnings.append(f"fichier inattendu : {child.name}")

    for w in warnings:
        print(f"avertissement : {w}")
    for e in errors:
        print(f"ERREUR : {e}")
    ready = sum(1 for e in catalog if isinstance(e, dict) and e.get("status") == "ready")
    print(f"{len(catalog)} composants vérifiés (dont {ready} prêt{'s' if ready > 1 else ''}), {len(errors)} erreur(s), {len(warnings)} avertissement(s).")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
