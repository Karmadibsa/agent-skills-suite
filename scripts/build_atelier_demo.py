#!/usr/bin/env python3
"""Génère website/atelier-demo/data.js depuis le catalogue « Sites web ».

Usage : python scripts/build_atelier_demo.py [--check]
--check : échoue si data.js n'est pas à jour, si un slug est en double ou si un dossier de démo manque.
"""
import json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "docs" / "catalogue-sites-web" / "catalogue-sites-web.jsonl"
COMP = ROOT / "website" / "composants"
OUT = ROOT / "website" / "atelier-demo" / "data.js"
KINDS = {"nav": "Navigations", "hero": "Heroes", "footer": "Footers"}


def load():
    items, seen = [], set()
    for n, line in enumerate(SRC.read_text(encoding="utf-8").splitlines(), 1):
        if not line.strip():
            continue
        d = json.loads(line)
        slug = d["slug"]
        if slug in seen:
            raise SystemExit(f"slug en double : {slug} (ligne {n})")
        seen.add(slug)
        if not (COMP / slug / "demo.html").is_file():
            raise SystemExit(f"démo absente : website/composants/{slug}/demo.html")
        kind = slug.split("-")[0]
        if kind not in KINDS:
            raise SystemExit(f"type inconnu pour {slug}")
        items.append({"slug": slug, "name": d["name"], "kind": KINDS[kind],
                      "what": d.get("what", ""), "use": d.get("use", "")})
    order = list(KINDS.values())
    items.sort(key=lambda i: (order.index(i["kind"]), i["slug"]))
    return items


def render(items):
    return ("/* Généré par scripts/build_atelier_demo.py : ne pas modifier à la main. */\n"
            "window.ATELIER_DEMO = " + json.dumps(items, ensure_ascii=False, indent=1) + ";\n")


if __name__ == "__main__":
    text = render(load())
    if "--check" in sys.argv:
        if not OUT.is_file() or OUT.read_text(encoding="utf-8") != text:
            raise SystemExit("data.js obsolète : lancer python scripts/build_atelier_demo.py")
        print("atelier-demo : à jour (%d composants)" % len(load()))
    else:
        OUT.write_text(text, encoding="utf-8")
        print("data.js écrit")
