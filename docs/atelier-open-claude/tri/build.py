"""Génère data.js pour la page de tri à partir des sources locales.

Sources :
- le catalogue de la suite de skills (catalogue.jsonl) ;
- sources/shadcn-index.json : composants officiels (https://ui.shadcn.com/r/index.json) ;
- sources/shadcn-registries.json : registres de la communauté (https://ui.shadcn.com/r/registries.json).

Relancer après une mise à jour du catalogue : python build.py
"""
import json
from pathlib import Path

ICI = Path(__file__).resolve().parent
SUITE = ICI.parent.parent.parent  # racine du dépôt
CATALOGUE = SUITE / "skills" / "ux-component-library" / "assets" / "catalogue.jsonl"
DEMOS = "../../../website/composants"


def suite():
    items = []
    for ligne in CATALOGUE.read_text(encoding="utf-8").splitlines():
        if not ligne.strip():
            continue
        c = json.loads(ligne)
        demo = SUITE / "website" / "composants" / c["slug"] / "demo.html"
        items.append({
            "id": "suite:" + c["slug"],
            "deck": "suite",
            "name": c["name"],
            "slug": c["slug"],
            "family": c.get("family", ""),
            "terms": c.get("terms", []),
            "what": c.get("what", ""),
            "use": c.get("use", ""),
            "avoid": c.get("avoid", ""),
            "phone": c.get("phone", ""),
            "keyboard": c.get("keyboard", ""),
            "reduced": c.get("reduced", ""),
            "demo": f"{DEMOS}/{c['slug']}/demo.html" if demo.exists() else "",
        })
    return items


def shadcn():
    # Liste des composants qui ont une page de démo seule (vérifiée le 2026-12-18) ;
    # les autres s'affichent avec leur page de documentation.
    avec_demo = set(json.loads((ICI / "sources" / "shadcn-demos.json").read_text(encoding="utf-8")))
    src = ICI / "sources" / "shadcn-index.json"
    if not src.exists():
        print("Ignoré (source absente, voir sources/LISEZ-MOI.md) :", src.name)
        return []
    items = []
    for c in json.loads(src.read_text(encoding="utf-8")):
        if c.get("type") != "registry:ui":
            continue
        liens = (c.get("meta") or {}).get("links") or {}
        docs = (liens.get("radix") or liens.get("base") or {}).get("docs") or f"https://ui.shadcn.com/docs/components/{c['name']}"
        items.append({
            "id": "shadcn:" + c["name"],
            "deck": "shadcn",
            "name": c["name"],
            "slug": c["name"],
            "family": "Composant de base",
            "what": "Composant officiel shadcn/ui, écrit en React avec Tailwind.",
            "link": docs,
            "demo": f"https://ui.shadcn.com/view/new-york-v4/{c['name']}-demo" if c["name"] in avec_demo else docs,
        })
    return items


def registres():
    items = []
    for r in json.loads((ICI / "sources" / "shadcn-registries.json").read_text(encoding="utf-8")):
        sante = r.get("health") or {}
        if sante.get("hidden"):
            continue
        rang = r.get("ranking") or {}
        items.append({
            "id": "registre:" + r["name"],
            "deck": "registres",
            "name": r["name"],
            "slug": r["name"],
            "family": "Registre shadcn",
            "what": r.get("description", ""),
            "link": r.get("homepage", ""),
            "count": rang.get("itemCount") or 0,
            "rank": rang.get("score") or 0,
            "health": sante.get("status", ""),
        })
    items.sort(key=lambda x: x["rank"], reverse=True)
    return items


def references(composants_suite):
    """Les 60 types de composants de component.gallery, avec ce que la suite a déjà."""
    src = ICI / "sources" / "component-gallery.json"
    if not src.exists():
        print("Ignoré (source absente, lancer sources/recuperer_component_gallery.py) :", src.name)
        return []
    items = []
    for t in json.loads(src.read_text(encoding="utf-8")):
        noms = {t["nom"].lower(), t["slug"].replace("-", " ")} | {a.lower() for a in t["alias"]}
        deja = [c["name"] for c in composants_suite
                if any(n in " ".join([c["slug"].replace("-", " ")] + [x.lower() for x in c["terms"]]) for n in noms if len(n) > 3)]
        items.append({
            "id": "reference:" + t["slug"],
            "deck": "references",
            "name": t["nom"],
            "slug": t["slug"],
            "family": "Type de composant",
            "what": t["description"],
            "aliases": ", ".join(t["alias"]),
            "already": ", ".join(deja[:6]),
            "count": len(t["exemples"]),
            "link": f"https://component.gallery/components/{t['slug']}/",
            "demo": f"https://component.gallery/components/{t['slug']}/",
        })
    return items


# Registres shadcn retirés le 2026-12-18 : ce sont des bibliothèques de code, on cherche des principes et des noms.
composants_suite = suite()
donnees = {"items": composants_suite + shadcn() + references(composants_suite)}
(ICI / "data.js").write_text(
    "// Généré par build.py, ne pas modifier à la main.\nwindow.TRI_DATA = "
    + json.dumps(donnees, ensure_ascii=False)
    + ";\n",
    encoding="utf-8",
)
compte = {}
for i in donnees["items"]:
    compte[i["deck"]] = compte.get(i["deck"], 0) + 1
print("data.js écrit :", compte)
