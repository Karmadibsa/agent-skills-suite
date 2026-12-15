"""Construit un dossier hors ligne par public. À exécuter côté éditeur uniquement."""
import argparse
from datetime import date
from html import escape
import json
from pathlib import Path
import re
from zipfile import ZipFile, ZIP_DEFLATED

from flux import ROUTES, ERREURS

ROOT = Path(__file__).resolve().parent
VERSION = "1.0"
PUBLICS = {"metier", "admin", "integration", "support"}


def lire(nom):
    return json.loads((ROOT / nom).read_text(encoding="utf-8"))


def verifier(articles, contrat):
    if contrat["info"]["version"] != VERSION:
        raise ValueError("Version de contrat différente")
    routes = {op["operationId"]: method.upper() + " " + path
              for path, methods in contrat["paths"].items() for method, op in methods.items()}
    if routes != ROUTES:
        raise ValueError("Routes documentées différentes du simulateur")
    errors = {r["description"]: int(status) for methods in contrat["paths"].values()
              for op in methods.values() for status, r in op["responses"].items() if int(status) >= 400}
    if errors != {code: e[0] for code, e in ERREURS.items()}:
        raise ValueError("Catalogue des erreurs différent du contrat")
    attendus = set(routes.values()) | set(errors)
    ids = set()
    actuels = {}
    for page in articles:
        for key in ("id", "titre", "module", "resume", "langue", "version", "source"):
            if not isinstance(page.get(key), str) or not page[key].strip():
                raise ValueError("Champ manquant ou vide " + key)
        for key in ("roles", "alias", "etapes"):
            if not isinstance(page.get(key), list) or not page[key] or not all(
                    isinstance(v, str) and v.strip() for v in page[key]):
                raise ValueError("Liste incorrecte " + key)
        if not set(page["roles"]) <= PUBLICS:
            raise ValueError("Public inconnu")
        slug = page["id"]
        if not re.fullmatch("[a-z][a-z0-9-]*", slug) or slug in ids:
            raise ValueError("ID incorrect ou dupliqué " + slug)
        ids.add(slug)
        if page["statut"] not in ("à vérifier", "vérifié", "partiel", "obsolète"):
            raise ValueError("Statut inconnu")
        if page["verification"] and date.fromisoformat(page["verification"]) > date.today():
            raise ValueError("Vérification future")
        if page["statut"] == "vérifié" and not (page["responsable"] and page["verification"]):
            raise ValueError("Validation sans trace")
        if page["version"] == VERSION and page["statut"] != "obsolète":
            actuels[slug] = page
    ecarts = attendus ^ {p["source"] for p in actuels.values()}
    if ecarts:
        raise ValueError("Écarts de couverture " + repr(sorted(ecarts)))
    for code, (_, _, article) in ERREURS.items():
        if actuels.get(article, {}).get("source") != code:
            raise ValueError("Lien de diagnostic absent " + code)
    return list(actuels.values())


def construire(public, sortie):
    if public not in PUBLICS:
        raise ValueError("Public inconnu")
    contrat = lire("openapi.json")
    pages = verifier(lire("corpus.json"), contrat)
    selection = [p for p in pages if public in p["roles"]]
    if not selection:
        raise ValueError("Aucune page autorisée")
    # Une diffusion neuve évite de conserver un ancien fichier désormais interdit.
    sortie.mkdir(parents=True, exist_ok=False)
    meta = f"Flux · {VERSION} · fr · diffusion {public} · {date.today().isoformat()}"
    sections = []
    sommaire = ["# " + meta, ""]
    archive = {}
    for p in selection:
        slug = p["id"]
        stamp = " · ".join([p["module"], p["source"], p["statut"]])
        lignes = [p["resume"], ""] + [f"{i}. {s}" for i, s in enumerate(p["etapes"], 1)]
        contenu = "\n".join(lignes)
        archive[slug + ".md"] = f"# {p['titre']}\n\n{meta} · {stamp}\n\n{contenu}\n"
        sommaire.append(f"- [{p['titre']}]({slug}.md)")
        steps = "".join("<li>" + escape(s) + "</li>" for s in p["etapes"])
        sections.append(f"""<article id="{slug}" data-module="{escape(p['module'])}"
          data-source="{escape(p['source'])}" data-alias="{escape(' '.join(p['alias']))}">
          <small>{escape(stamp)}</small><h2><a href="#{slug}">{escape(p['titre'])}</a></h2>
          <p>{escape(p['resume'])}</p><ol>{steps}</ol></article>""")
    archive["README.md"] = "\n".join(sommaire) + "\n"
    if public in {"admin", "integration"}:
        if public == "integration":
            del contrat["paths"]["/flux"]["post"]
        archive["openapi.json"] = json.dumps(contrat, indent=2, ensure_ascii=False)
        archive["README.md"] += "\n[Contrat du simulateur](openapi.json)\n"
    if public == "admin":
        archive["diagnostic.svg"] = (ROOT / "diagnostic.svg").read_text(encoding="utf-8")
        archive["README.md"] += "\n[Chemin de diagnostic et retour au service](diagnostic.svg)\n"
    with ZipFile(sortie / "guides.zip", "w", ZIP_DEFLATED) as z:
        for name, body in archive.items():
            z.writestr(name, body)
    template = (ROOT / "aide.html").read_text(encoding="utf-8")
    html = template.replace("{{meta}}", escape(meta)).replace("{{articles}}", "".join(sections))
    (sortie / "index.html").write_text(html, encoding="utf-8")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("public", choices=sorted(PUBLICS))
    cli.add_argument("sortie", type=Path)
    args = cli.parse_args()
    construire(args.public, args.sortie)
