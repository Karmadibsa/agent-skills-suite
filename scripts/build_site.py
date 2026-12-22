#!/usr/bin/env python3
"""Écrit dans les pages du site les listes tirées des données : 109 composants, 48 fiches.

  python scripts/build_site.py                      # vérifie que les pages sont à jour
  python scripts/build_site.py --fix                # réécrit les listes
  python scripts/build_site.py --vignettes DOSSIER  # assemble les planches d'images (Pillow avec AVIF), puis réécrit

Les listes sont dans le HTML pour rester lisibles sans JavaScript et par les moteurs de recherche.
Chaque ligne tient en un ou deux éléments : le poids de la page (EcoIndex) dépend de leur nombre.
"""
import argparse, html, json, math, re, subprocess, sys, unicodedata
from pathlib import Path

R = Path(__file__).resolve().parent.parent
SITE = R / "website"
COLONNES = 5
# (famille du catalogue, titre court, phrase, fond du plateau)
FAMILLES = [
    ("Comprendre une donnée", "Écarts, cibles, parts, évolutions : le bon dessin pour chaque question.", "#8cc6ff"),
    ("Saisir et agir", "Choisir, filtrer, trier, valider, au doigt comme au clavier.", "#ffc933"),
    ("Se repérer et naviguer", "Savoir où l’on est, revenir, retrouver une action.", "#7fe3be"),
    ("Informer d'un état", "Hors ligne, enregistré, en retard, annulable : dire ce qui se passe.", "#ff9466"),
    ("Donner du caractère", "Du mouvement qui sert le contenu, et qui sait s’arrêter.", "#ffa6cf"),
    ("Écrans complets", "Des pages entières à brancher sur vos couleurs.", "#ffdf70"),
]


def slugifie(t):
    t = unicodedata.normalize("NFD", t.lower())
    return re.sub(r"[^a-z0-9]+", "-", "".join(c for c in t if not unicodedata.combining(c))).strip("-")


def catalogue():
    t = (SITE / "composants/catalog.js").read_text(encoding="utf-8")
    return json.loads(t[t.index("CATALOG =") + 9:].strip().rstrip(";"))


def fiches():
    js = "globalThis.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.CONNAISSANCES_FICHES))"
    r = subprocess.run(["node", "-e", js, str(SITE / "connaissances/fiches.js")], capture_output=True, check=True)
    return json.loads(r.stdout.decode("utf-8"))


# Espace insécable avant ? ! : ; % : jamais de signe seul en début de ligne.
e = lambda t: html.escape(re.sub(r' (?=[?!:;%»])|(?<=«) ', '\u00a0', t).replace(' — Principes', ''), quote=True)


def liste_composants():
    cat, out = catalogue(), []
    for nom, phrase, fond in FAMILLES:
        items = [c for c in cat if c["family"] == nom]
        lignes = "\n".join(
            f'<a class="specimen" href="{c["slug"]}/demo.html" style="--x:{i % COLONNES};--y:{i // COLONNES}" data-q="{e(c.get("question") or c["use"])}">{e(c["name"])}</a>'
            for i, c in enumerate(items))
        s = slugifie(nom)
        out.append(f'<section class="famille tard" id="famille-{s}" aria-labelledby="h-{s}" style="--fond:{fond};--r:{math.ceil(len(items) / COLONNES)}" data-planche="{s}">\n'
                   f'<h2 id="h-{s}">{e(nom.replace(chr(39), "’"))} <span>{len(items)}</span></h2>\n<p>{phrase}</p>\n<div class="grille">\n{lignes}\n</div>\n</section>')
    assert sum(1 for c in cat if c["family"] in {f[0] for f in FAMILLES}) == len(cat), "famille inconnue dans le catalogue"
    return "\n".join(out)


def liste_fiches():
    out, chap = [], {}
    for f in fiches():
        chap.setdefault(f["chapitre"], []).append(f)
    for titre, fs in chap.items():
        court = re.sub(r"^[IVX]+\.\s*", "", titre)
        lignes = "\n".join(f'<details class="know-entry" id="{f["id"]}" data-d="{e(f["domaine"])}"{" data-conseil" if f["nature"] == "conseil" else ""}><summary>{e(f["titre"])}<small>{e(f["resume"])}</small></summary></details>' for f in fs)
        s = slugifie(court)
        out.append(f'<section class="chapitre tard" aria-labelledby="c-{s}">\n<h2 id="c-{s}">{e(court)}</h2>\n<div class="liste">\n{lignes}\n</div>\n</section>')
    return "\n".join(out)


PAGES = {"composants/index.html": liste_composants, "connaissances/index.html": liste_fiches}


def planches(dossier):
    from PIL import Image
    but = SITE / "assets/site/planches"; but.mkdir(parents=True, exist_ok=True)
    for nom, _, _ in FAMILLES:
        items = [c["slug"] for c in catalogue() if c["family"] == nom]
        im = Image.new("RGB", (COLONNES * 480, math.ceil(len(items) / COLONNES) * 328), "white")
        for i, s in enumerate(items):
            im.paste(Image.open(dossier / f"{s}.png").convert("RGB").resize((480, 328), Image.LANCZOS), (i % COLONNES * 480, i // COLONNES * 328))
        f = but / f"{slugifie(nom)}.avif"; im.save(f, quality=48, speed=4); print(f"{f.name} : {len(items)} vignettes, {f.stat().st_size // 1024} Ko")


def main():
    p = argparse.ArgumentParser(); p.add_argument("--fix", action="store_true"); p.add_argument("--vignettes", type=Path); a = p.parse_args()
    if a.vignettes: planches(a.vignettes)
    retard = 0
    for rel, fabrique in PAGES.items():
        f = SITE / rel; t = f.read_text(encoding="utf-8")
        neuf = re.sub(r"(<!-- liste : écrite par scripts/build_site.py -->\n).*?(\n<!-- fin de la liste -->)", lambda m: m[1] + fabrique() + m[2], t, count=1, flags=re.S)
        if "<!-- fin de la liste -->" not in t: print(f"ÉCHEC : {rel} n'a plus les repères de liste"); retard = 1
        elif neuf != t:
            if a.fix or a.vignettes: f.write_text(neuf, encoding="utf-8", newline="\n"); print(f"réécrit : {rel}")
            else: print(f"ÉCHEC : {rel} n'est pas à jour, lancer python scripts/build_site.py --fix"); retard = 1
    if not retard: print("Listes du site à jour.")
    return retard


if __name__ == "__main__":
    sys.exit(main())
