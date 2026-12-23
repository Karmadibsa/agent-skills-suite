"""Choisir, comparer, dessiner et assembler les squelettes neutres de ux-ui-design.

  python squelettes.py lister [famille]
  python squelettes.py chercher "prise de rendez-vous"
  python squelettes.py montrer ID
  python squelettes.py comparer ID ID [ID]
  python squelettes.py maquette ID [ID…] --sortie maquette.html     gris, ordinateur et téléphone
  python squelettes.py assembler ID [ID…] --sortie projet.json      manifeste à compléter
  python squelettes.py couverture projet.json                       ce qui manque (code 1)
  python squelettes.py verifier                                     cohérence du catalogue

Aucune dépendance, aucun accès réseau. Un fichier existant n'est jamais remplacé.
"""
import argparse
import html
import json
import re
import sys
import unicodedata
from pathlib import Path

BASE = Path(__file__).resolve().parents[1] / "assets/squelettes/catalogue.json"
COMPOSANTS = Path(__file__).resolve().parents[2] / "ux-component-library/assets/catalogue.jsonl"
STATUTS = {"prevu", "sans_objet", "manquant"}
VIDES = set("a au aux avec ce d de des du en et je l la le les mon mes ou par pour qui sur un une veux site application appli".split())
PRINCIPALES = {"liste", "détail", "vue", "travail", "texte", "contenu", "messages", "développement", "champs", "tendance", "réglages"}
STYLE = re.compile(r"#[0-9a-f]{6}\b|\b(dégradé|ombre portée|serif|glassmorphism|hero)\b", re.I)


def charger() -> dict:
    return json.loads(BASE.read_text(encoding="utf-8"))


def racine(m: str) -> str:
    """« réserver », « réservation » et « réservé » se rejoignent ; un mot court reste entier."""
    m = m[:-1] if len(m) > 3 and m[-1] in "sx" else m
    return re.sub(r"(ations?|ements?|er|ee?|ant)$", "", m) if len(m) > 6 else m


def mots(texte: str) -> set[str]:
    t = unicodedata.normalize("NFKD", texte.lower().replace("œ", "oe").replace("’", "'"))
    t = "".join(c for c in t if not unicodedata.combining(c))
    return {racine(m) for m in re.findall(r"[a-z0-9]+", t) if m not in VIDES}


def trouver(cat: dict, ident: str) -> dict:
    for s in cat["squelettes"]:
        if s["id"] == ident:
            return s
    raise ValueError(f"squelette inconnu : {ident} (voir « lister »)")


def chercher(cat: dict, besoin: str, limite: int = 3) -> list[dict]:
    voulu, notes = mots(besoin), []
    for s in cat["squelettes"]:
        titre = mots(" ".join([s["nom"], s["id"], *s["termes"]]))
        corps = mots(" ".join([s["usage"], *(p["nom"] + " " + p["but"] for p in s["pages"]),
                               *(cat["parcours"][p]["nom"] for p in s["parcours"])]))
        note = 5 * len(voulu & titre) + 2 * len(voulu & (corps - titre))
        if note >= 4:  # un seul mot trouvé dans une description ne suffit pas
            notes.append((note, s))
    notes.sort(key=lambda x: -x[0])
    return [s for n, s in notes[:limite] if n >= notes[0][0] * .4]


def etats_page(cat: dict, page: dict) -> list[str]:
    return list(dict.fromkeys(cat["gabarits"][page["gabarit"]]["etats"] + page.get("etats", [])))


def verifier(cat: dict, composants: set[str] | None = None) -> list[str]:
    e = []
    ids = [s["id"] for s in cat["squelettes"]]
    e += [f"identifiant en double : {i}" for i in set(ids) if ids.count(i) > 1]
    for nom, g in cat["gabarits"].items():
        if {z for rang in g["bureau"] for z in rang} != set(g["zones"]):
            e.append(f"gabarit {nom} : zones et plan différents")
        if len({len(r) for r in g["bureau"]}) != 1:
            e.append(f"gabarit {nom} : rangées de longueurs différentes")
        e += [f"gabarit {nom} : état inconnu {x}" for x in g["etats"] if x not in cat["etats"]]
    for s in cat["squelettes"]:
        n, pages = s["id"], s["pages"]
        for champ in ("nom", "termes", "famille", "usage", "eviter", "contraintes", "limites", "pages", "parcours"):
            if not s.get(champ):
                e.append(f"{n} : champ vide {champ}")
        if s["coquille"] not in cat["coquilles"]:
            e.append(f"{n} : coquille inconnue {s['coquille']}")
        e += [f"{n} : parcours inconnu {p}" for p in s["parcours"] if p not in cat["parcours"]]
        if composants is not None:
            e += [f"{n} : composant inconnu {c}" for c in s["composants"] if c not in composants]
        connus, routes = {p["id"] for p in pages}, [p["route"] for p in pages]
        if len(connus) != len(pages) or len(set(routes)) != len(routes):
            e.append(f"{n} : page ou adresse en double")
        if len([p for p in pages if not p["parent"]]) != 1:
            e.append(f"{n} : il faut une seule page de départ")
        for p in pages:
            if p["parent"] and p["parent"] not in connus:
                e.append(f"{n}/{p['id']} : parent inconnu")
            if p["gabarit"] not in cat["gabarits"]:
                e.append(f"{n}/{p['id']} : gabarit inconnu")
                continue
            if list(p["contenu"]) != cat["gabarits"][p["gabarit"]]["zones"] or not all(p["contenu"].values()):
                e.append(f"{n}/{p['id']} : contenu et zones ne correspondent pas")
            e += [f"{n}/{p['id']} : état inconnu {x}" for x in p.get("etats", []) if x not in cat["etats"]]
        e += [f"{n} : style interdit dans un squelette « {m.group()} »" for m in STYLE.finditer(json.dumps(s, ensure_ascii=False))]
    return e


def assembler(cat: dict, idents: list[str]) -> dict:
    choix = [trouver(cat, i) for i in dict.fromkeys(idents)]
    pages, ecarts, routes, ids = [], [], {}, set()
    for s in choix:
        renom = {}
        for p in s["pages"]:
            if p["route"] in routes:
                renom[p["id"]] = routes[p["route"]]
                ecarts.append(f"{s['id']}/{p['id']} : adresse {p['route']} déjà prise par {routes[p['route']]}, à fusionner ou déplacer")
                continue
            ident = p["id"] if p["id"] not in ids else f"{s['id']}-{p['id']}"
            renom[p["id"]] = ident
            ids.add(ident)
            routes[p["route"]] = ident
            pages.append({"id": ident, "origine": f"{s['id']}/{p['id']}", "nom": p["nom"], "route": p["route"],
                          "parent": renom.get(p["parent"]), "menu": p["menu"], "requise": p["requise"], "but": p["but"],
                          "gabarit": p["gabarit"], "contenu": p["contenu"],
                          "etats": {x: {"statut": "manquant"} for x in etats_page(cat, p)}})
    union = lambda cle: list(dict.fromkeys(x for s in choix for x in s[cle]))
    return {"catalogue": cat["version"], "squelettes": [s["id"] for s in choix], "raison_du_choix": "À FOURNIR",
            "coquille": choix[0]["coquille"], "pages": pages,
            "parcours": {p: {"statut": "manquant", "etapes": cat["parcours"][p]["etapes"], "echecs": cat["parcours"][p]["echecs"]}
                         for p in union("parcours")},
            "composants_possibles": union("composants"),
            "direction_artistique": "à faire après le squelette (ux-art-direction)", "a_regler": ecarts}


def couverture(cat: dict, m: dict) -> list[str]:
    e = []
    if not str(m.get("raison_du_choix", "")).strip() or m.get("raison_du_choix") == "À FOURNIR":
        e.append("raison du choix absente")
    if m.get("coquille") not in cat["coquilles"]:
        e.append(f"coquille inconnue : {m.get('coquille')}")
    e += [f"à régler : {x}" for x in m.get("a_regler", [])]
    pages = m.get("pages", [])
    ids, routes = [p.get("id") for p in pages], [p.get("route") for p in pages]
    for liste, quoi in ((ids, "page"), (routes, "adresse")):
        e += [f"{quoi} en double : {x}" for x in dict.fromkeys(liste) if liste.count(x) > 1]
    parents = {p.get("id"): p.get("parent") for p in pages}
    for p in pages:
        i, vus = p.get("id"), set()
        if p.get("parent") and p["parent"] not in parents:
            e.append(f"{i} : parent absent ({p['parent']})")
        while i and i not in vus:
            vus.add(i)
            i = parents.get(i)
        if i:
            e.append(f"{p.get('id')} : boucle dans l'arborescence")
        if not p.get("but"):
            e.append(f"{p.get('id')} : aucun besoin servi")
        for nom, v in p.get("etats", {}).items():
            e += statut(f"{p.get('id')} : état {cat['etats'].get(nom, nom)}", v)
    for nom, v in m.get("parcours", {}).items():
        e += statut(f"parcours {cat['parcours'].get(nom, {}).get('nom', nom)}", v)
    gardees = {p.get("origine") for p in pages}
    raisons = m.get("pages_retirees", {})
    for ident in m.get("squelettes", []):
        try:
            s = trouver(cat, ident)
        except ValueError as x:
            e.append(str(x))
            continue
        for p in s["pages"]:
            o = f"{ident}/{p['id']}"
            if p["requise"] and o not in gardees and not raisons.get(o) and not any(o + " " in x for x in m.get("a_regler", [])):
                e.append(f"page requise retirée sans raison : {o} (la noter dans pages_retirees)")
    return e


def statut(nom: str, v: dict) -> list[str]:
    s = v.get("statut")
    if s not in STATUTS:
        return [f"{nom} : statut inconnu {s}"]
    if s == "manquant":
        return [f"{nom} : manquant"]
    if s == "sans_objet" and not v.get("raison"):
        return [f"{nom} : sans objet, mais sans raison"]
    return []


CSS = """*{box-sizing:border-box}body{margin:0;padding:24px;font:15px/1.45 system-ui,sans-serif;color:#222;background:#fff}
h1,h2,h3{line-height:1.2;text-wrap:balance}h2{margin-top:56px;padding-top:16px;border-top:1px solid #999}h3{margin:32px 0 4px}p{max-width:70ch;margin:4px 0 12px}
.vues{display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:24px;align-items:start}figure{margin:0;min-width:0}figcaption{font-size:13px;color:#555;margin-bottom:4px}
.cadre{border:1px solid #777;padding:8px;background:#fff}.coq{font-size:13px;color:#444;padding:6px 8px;background:#e6e6e6}.cadre{display:grid;gap:8px}.lateral{display:grid;grid-template-columns:132px minmax(0,1fr);gap:8px}
.g{display:grid;gap:8px}.z{border:1px solid #aaa;padding:10px;min-height:76px;background:#f6f6f6;min-width:0;overflow-wrap:anywhere}.p{min-height:190px}.z b{display:block;font-size:13px;font-weight:600;color:#555}
@media(max-width:760px){body{padding:16px}.vues{grid-template-columns:minmax(0,1fr)}}"""


def maquette(cat: dict, idents: list[str]) -> str:
    x, o = html.escape, []
    for i in idents:
        s = trouver(cat, i)
        c = cat["coquilles"][s["coquille"]]
        o.append(f"<section><h2>{x(s['nom'])}</h2><p>{x(s['usage'])} Coquille : {x(c['nom'].lower())}. Téléphone : {x(c['telephone'][0].lower() + c['telephone'][1:])}</p>")
        for p in s["pages"]:
            g = cat["gabarits"][p["gabarit"]]
            cle = {z: f"z{n}" for n, z in enumerate(g["zones"])}
            plan = " ".join('"' + " ".join(cle[z] for z in r) + '"' for r in g["bureau"])
            grand = lambda z: " p" if z in PRINCIPALES else ""
            blocs = [f"<div class='z{grand(z)}'{{}}><b>{x(z)}</b>{x(t)}</div>" for z, t in p["contenu"].items()]
            large = "".join(b.format(f' style="grid-area:{cle[z]}"') for b, z in zip(blocs, p["contenu"]))
            barre = lambda vue, ou: f"<div class=coq>{x(c['cadre'][vue][ou])}</div>" if c["cadre"][vue].get(ou) else ""
            cote = barre("ordinateur", "cote")
            o.append(f"<h3>{x(p['nom'])} <small>{x(p['route'])}{'' if p['requise'] else ' · facultative'}</small></h3><p>{x(p['but'])}. {x(g['attention'])}</p>"
                     f"<div class=vues><figure><figcaption>Ordinateur</figcaption><div class=cadre>{barre('ordinateur', 'haut')}<div class='corps{' lateral' if cote else ''}'>{cote}"
                     f"<div class=g style='grid-template-columns:repeat({len(g['bureau'][0])},minmax(0,1fr));grid-template-areas:{plan}'>{large}</div></div>{barre('ordinateur', 'bas')}</div></figure>"
                     f"<figure><figcaption>Téléphone</figcaption><div class=cadre>{barre('telephone', 'haut')}"
                     f"<div class=g>{''.join(b.format('') for b in blocs)}</div>{barre('telephone', 'bas')}</div></figure></div>")
        o.append("</section>")
    page = ("<!doctype html><html lang=fr><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'>"
            f"<title>Maquette grise</title><style>{CSS}</style><main><h1>Maquette grise</h1>"
            "<p>Place et ordre de l'information seulement. Rien ici n'est un choix de style.</p>" + "".join(o) + "</main></html>\n")
    return page.replace("« ", "«\u00a0").replace(" »", "\u00a0»").replace(" : ", "\u00a0: ").replace(" ;", "\u00a0;")


def ecrire(chemin: str | None, texte: str) -> None:
    if not chemin:
        print(texte)
        return
    p = Path(chemin)
    if p.exists():
        raise ValueError(f"{p} existe déjà : choisir un autre nom")
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(texte, encoding="utf-8")
    print("écrit :", p)


def decrire(cat: dict, s: dict) -> str:
    c = cat["coquilles"][s["coquille"]]
    o = [f"{s['nom']} · {s['id']} · {s['famille']}", f"Usage : {s['usage']}", f"Éviter si : {s['eviter']}",
         f"Coquille : {c['nom']}. Téléphone : {c['telephone']}", "Pages :"]
    for p in s["pages"]:
        o.append(f"  {p['route']:<34} {p['nom']} [{p['gabarit']}]{'' if p['requise'] else ' facultative'} : {p['but']}")
        o.append(f"      états : {', '.join(cat['etats'][x].lower() for x in etats_page(cat, p)) or 'aucun de plus'}")
    o += ["Parcours : " + ", ".join(cat["parcours"][p]["nom"] for p in s["parcours"]),
          "Composants possibles : " + ", ".join(s["composants"]), f"Contraintes : {s['contraintes']}", f"Limites : {s['limites']}"]
    return "\n".join(o)


def comparer(cat: dict, idents: list[str]) -> str:
    choix = [trouver(cat, i) for i in idents]
    lignes = [("", [s["nom"] for s in choix]), ("Usage", [s["usage"] for s in choix]), ("Éviter si", [s["eviter"] for s in choix]),
              ("Coquille", [cat["coquilles"][s["coquille"]]["nom"] for s in choix]),
              ("Pages requises", [", ".join(p["nom"] for p in s["pages"] if p["requise"]) for s in choix]),
              ("Premier écran", [f"{s['pages'][0]['but']} ({s['pages'][0]['gabarit']})" for s in choix]),
              ("Parcours", [", ".join(cat["parcours"][p]["nom"] for p in s["parcours"]) for s in choix]),
              ("Limites", [s["limites"] for s in choix])]
    o = ["| " + " | ".join([t, *v]) + " |" for t, v in lignes]
    return "\n".join([o[0], "|" + " --- |" * (len(choix) + 1), *o[1:]])


def main(argv: list[str] | None = None) -> int:
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("commande", choices=["lister", "chercher", "montrer", "comparer", "maquette", "assembler", "couverture", "verifier"])
    a.add_argument("valeurs", nargs="*")
    a.add_argument("--sortie")
    args = a.parse_args(argv)
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    cat, v = charger(), args.valeurs
    try:
        if args.commande not in ("lister", "verifier") and not v:
            raise ValueError("il manque un identifiant, un besoin ou un fichier")
        if args.commande == "lister":
            for s in cat["squelettes"]:
                if not v or v[0] in s["famille"]:
                    print(f"{s['famille']:<15} {s['id']:<20} {s['usage']}")
        elif args.commande == "chercher":
            r = chercher(cat, " ".join(v))
            for s in r:
                print(f"{s['id']} : {s['usage']}\n  Éviter si : {s['eviter']}")
            if not r:
                print("Aucun squelette proche. Partir des gabarits de page (fiche 27) sans forcer un modèle.")
        elif args.commande == "montrer":
            print("\n\n".join(decrire(cat, trouver(cat, i)) for i in v))
        elif args.commande == "comparer":
            if not 2 <= len(v) <= 3:
                raise ValueError("comparer deux ou trois squelettes")
            print(comparer(cat, v))
        elif args.commande == "maquette":
            ecrire(args.sortie, maquette(cat, v))
        elif args.commande == "assembler":
            ecrire(args.sortie, json.dumps(assembler(cat, v), ensure_ascii=False, indent=2) + "\n")
        else:
            if args.commande == "couverture":
                e = couverture(cat, json.loads(Path(v[0]).read_text(encoding="utf-8")))
            else:
                slugs = {json.loads(l)["slug"] for l in COMPOSANTS.read_text(encoding="utf-8").splitlines() if l.strip()} if COMPOSANTS.exists() else None
                e = verifier(cat, slugs)
                if slugs is None:
                    print("composants non vérifiés : ux-component-library absent")
            for x in e:
                print("MANQUE " if args.commande == "couverture" else "ERREUR ", x)
            print(f"{len(e)} point(s) à régler")
            return 1 if e else 0
    except (ValueError, OSError) as x:
        print("ERREUR", x)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
