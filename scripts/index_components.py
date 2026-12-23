"""Conserve les usages du catalogue dans une installation isolée du skill."""
import argparse
import json
from pathlib import Path

from check_components import load_catalog

INDEX = Path(__file__).resolve().parents[1] / "skills/ux-component-library/assets/catalogue.jsonl"
FIELDS = ("slug", "name", "terms", "family", "status", "question", "twist", "what", "use", "avoid", "phone",
          "keyboard", "reduced")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--fix", action="store_true", help="Régénérer l’index depuis catalog.js")
    args = parser.parse_args()
    errors = []
    items = load_catalog(errors)
    if errors or not items:
        raise SystemExit(errors or "Catalogue vide")
    output = "".join(json.dumps({k: item[k] for k in FIELDS if k in item}, ensure_ascii=False) + "\n"
                     for item in items)
    if args.fix:
        INDEX.parent.mkdir(exist_ok=True, parents=True)
        INDEX.write_text(output, encoding="utf-8")
    if not INDEX.exists() or INDEX.read_text(encoding="utf-8") != output:
        raise SystemExit("Index obsolète. Exécuter python scripts/index_components.py --fix")
    print(f"{len(items)} fiches synchronisées avec le catalogue.")


if __name__ == "__main__":
    main()
