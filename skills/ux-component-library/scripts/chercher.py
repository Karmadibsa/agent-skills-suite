"""Recherche locale dans les fiches livrées avec ux-component-library."""
import argparse
import json
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
STOP = set("a au aux avec ce cette dans de des du en et la le les par pour qui sur un une voir mon mes je veux".split())
ALIASES = (
    "fauteuil siège place cinéma".split(),
    "fournée pain recette pesée".split(),
    "horaire train correspondance retard".split(),
    "dépense montant total ventilation".split(),
    "objectif cible bullet".split(),
    "filtre filtrer facette".split(),
    "défaire annuler undo".split(),
    "courbe évolution tendance".split(),
    "sommaire chapitre lecture".split(),
    "commande palette raccourci".split(),
)


def words(text):
    text = text.casefold().replace("’", " ").replace("œ", "oe")
    plain = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    return {w[:-1] if len(w) > 4 and w.endswith("s") else w
            for w in re.findall("[a-z0-9]+", plain) if w not in STOP}


def search(query, family="", limit=3):
    terms = words(query)
    aliases = [words(" ".join(group)) for group in ALIASES]
    related = set().union(*(group for group in aliases if terms & group)) - terms
    results = []
    assets = ROOT / "assets"
    scenes = json.loads((assets / "scenes.json").read_text(encoding="utf-8"))
    catalogue = map(json.loads, (assets / "catalogue.jsonl").read_text(encoding="utf-8").splitlines())
    for item in [*catalogue, *scenes]:
        if not words(family) <= words(item["family"]):
            continue
        title = words(" ".join([item["name"], item["slug"], *item["terms"]]))
        use = words(" ".join(item.get(k, "") for k in ("use", "question", "what", "twist")))
        direct = terms & (title | use)
        score = 7 * len(terms & title) + 4 * len(direct) + min(3, len(related & (title | use)))
        if query.strip().casefold() == item["slug"]:
            score += 100
        elif terms and any(terms == words(term) for term in item["terms"]):
            score += 9
        if score:
            results.append((score, item))
    ordered = sorted(results, key=lambda x: -x[0])
    return [item for score, item in ordered[:limit] if score >= ordered[0][0] * .45]


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("besoin")
    parser.add_argument("--famille", default="")
    parser.add_argument("--limite", type=int, default=3, choices=range(1, 11))
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")
    matches = search(args.besoin, args.famille, args.limite)
    if args.json:
        print(json.dumps(matches, ensure_ascii=False, indent=2))
    elif not matches:
        print("Aucune correspondance. Reformuler le geste ou consulter la fiche 06.")
    else:
        for item in matches:
            print(f"{item['name']} · {item['slug']} · {item['status']}\n"
                  f"  Usage — {item['use']}\n  Limite — {item['avoid']}\n"
                  f"  Sur téléphone — {item['phone']}")
            if "demo" in item:
                print(f"  Démo locale — {item['demo']}")
