#!/usr/bin/env python3
"""Écrit dans les pages du site les listes tirées des données : composants, squelettes et fiches.

  python scripts/build_site.py                    # vérifie que les pages sont à jour
  python scripts/build_site.py --fix              # réécrit les listes
  python scripts/build_site.py --mesurer [slug…]  # mesure les démos (Playwright), puis réécrit

Les listes sont dans le HTML pour rester lisibles sans JavaScript et par les moteurs de recherche.
Une carte = un seul élément : le poids de la page (EcoIndex) dépend de leur nombre.
Ajouter un contenu : voir docs/AJOUTER_AU_SITE.md.
"""
import argparse, html, json, random, re, subprocess, sys, unicodedata
from pathlib import Path

R = Path(__file__).resolve().parent.parent
SITE = R / "website"
# (famille du catalogue, mot du filtre, titre, phrase, fond du plateau, cartes larges : deux par ligne)
FAMILLES = [
    ("Comprendre une donnée", "Données", "Comprendre une donnée", "Écarts, cibles, parts, évolutions : le bon dessin pour chaque question.", "#8cc6ff"),
    ("Saisir et agir", "Saisie", "Saisir et agir", "Choisir, filtrer, trier, valider, au doigt comme au clavier.", "#ffc933"),
    ("Se repérer et naviguer", "Repères", "Se repérer et naviguer", "Savoir où l’on est, revenir, retrouver une action.", "#7fe3be"),
    ("Informer d'un état", "États", "Informer d’un état", "Hors ligne, enregistré, en retard, annulable : dire ce qui se passe.", "#ff9466"),
    ("Donner du caractère", "Caractère", "Donner du caractère", "Du mouvement qui sert le contenu, et qui sait s’arrêter.", "#ffa6cf"),
    ("Écrans complets", "Écrans", "Écrans complets", "Des pages entières à brancher sur vos couleurs.", "#ffdf70", 1),
]
SQUELETTES = [
    ("Hero", "Hero", "Premiers écrans (hero)", "Le premier écran d’un site : une idée, une preuve, une action.", "#bfe3c8", 1),
    ("Barre de navigation", "Navigation", "Barres de navigation", "En haut de la page, du site vitrine à la boutique.", "#c9c2ff", 1),
    ("Barre latérale", "Latérales", "Barres latérales", "Pour les outils : beaucoup de sections, toujours visibles.", "#ffd0a8", 1),
    ("Navigation mobile", "Mobile", "Navigations mobiles", "Tout sous le pouce. Essayez-les ici, elles réagissent.", "#a9e4f2"),
    ("Pied de page", "Pieds de page", "Pieds de page", "La fin de la page répond aux dernières questions.", "#f5c4dc", 1),
]

# Sujets des fiches, dans l'ordre des filtres : (champ « domaine », mot affiché).
SUJETS = [("Interface", "Interface"), ("Mouvement", "Mouvement"), ("Données", "Données"), ("Code & Sécurité", "Code et sécurité"), ("IA & Confiance", "IA et confiance"), ("Mise en ligne", "Mise en ligne")]
# « Qu'est-ce qui vous amène ? » : (champ « pour », bouton, titre du parcours, trois fiches pour commencer).
SITUATIONS = [
    ("dessiner", "Dessiner un écran", "dessiner un écran", "gestalt-saillance-hierarchie charge-cognitive-hick nommer-les-parties"),
    ("accueillir", "Accueillir un nouvel utilisateur", "accueillir un nouvel utilisateur", "onboarding-premier-resultat assistant-de-configuration divulgation-progressive"),
    ("saisir", "Faire saisir ou filtrer", "faire saisir ou filtrer", "filtres-manipulation-directe retour-non-bloquant-annulation microcopie-etats-limites"),
    ("chiffres", "Montrer des chiffres", "montrer des chiffres", "encodage-cleveland-mcgill objectif-bullet-chart fraicheur-qualite-donnees"),
    ("animer", "Animer sans gêner", "animer sans gêner", "motion-philosophie transition-de-vue motion-interruptible-reversible"),
    ("acces", "Rendre utilisable par tous", "rendre un écran utilisable par tous", "accessibilite-clavier-focus couleurs-contraste-oklch loi-fitts-pouce"),
    ("proteger", "Protéger code et données", "protéger le code et les données", "minimisation-secrets sources-non-fiables resilience-idempotence"),
    ("publier", "Reprendre ou publier un site", "reprendre ou publier un site", "reprise-refonte-sure seo-geo-verifiable vingt-deux-antipatterns-ux"),
    ("ia", "Travailler avec une IA", "travailler avec une IA", "gouvernance-autonomie-humain-ia sources-non-fiables interfaces-agents-ia-observabilite"),
]


def slugifie(t):
    t = unicodedata.normalize("NFD", t.lower())
    return re.sub(r"[^a-z0-9]+", "-", "".join(c for c in t if not unicodedata.combining(c))).strip("-")


def catalogue(fichier="catalog.js"):
    t = (SITE / "composants" / fichier).read_text(encoding="utf-8")
    return json.loads(t[t.index(" = [") + 3:].strip().rstrip(";"))


def fiches():
    js = "globalThis.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.CONNAISSANCES_FICHES))"
    r = subprocess.run(["node", "-e", js, str(SITE / "connaissances/fiches.js")], capture_output=True, check=True)
    return json.loads(r.stdout.decode("utf-8"))


# Espace insécable avant ? ! : ; % : jamais de signe seul en début de ligne.
e = lambda t: html.escape(re.sub(r' (?=[?!:;%»])|(?<=«) ', '\u00a0', t).replace(' — Principes', ''), quote=True)


def vide(tailles, colonnes):
    """Rangées perdues quand la grille (dense) pose ces cartes sur N colonnes."""
    pris = set()
    for l, h in tailles:
        y = x = 0
        while any((x + i, y + j) in pris for i in range(l) for j in range(h)):
            x += 1
            if x + l > colonnes: x, y = 0, y + 1
        pris |= {(x + i, y + j) for i in range(l) for j in range(h)}
    return colonnes * (max(y for _, y in pris) + 1) - len(pris)


def ranger(items, cartes, apercu=9):
    """Ordre qui laisse le moins de trous, dans l'aperçu (9 premières) comme dans la famille entière. Toujours le même résultat."""
    if len(items) <= 1: return items
    def note(o):
        t = [cartes[c["slug"]][:2] for c in o]
        return sum(3 * vide(t[:apercu], n) + vide(t, n) for n in (3, 4))
    alea, bons, score = random.Random(7), items, note(items)
    for _ in range(700):
        o = bons[:]; i, j = alea.sample(range(len(o)), 2); o[i], o[j] = o[j], o[i]
        if (n := note(o)) <= score: bons, score = o, n
    return bons


def vise(c):
    """Partie que le projecteur éclaire dans la carte."""
    return ' data-vise="' + e(c["vise"]) + '"' if c.get("vise") else ""


def section(items, cartes, nom, _, titre, phrase, fond, large=0):
    rang = {s: i for i, s in enumerate(cartes.get("_ordre", []))}
    if not large: items = sorted(items, key=lambda c: rang.get(c["slug"], 999))
    lignes = "\n".join(
        f'<a class="piece" href="{c["slug"]}/demo.html" style="--l:{cartes[c["slug"]][0]};--h:{cartes[c["slug"]][1]};--m:{cartes[c["slug"]][2]}px"{" data-defile" if c.get("defile") else ""}{" data-tel" if c.get("ecran") else ""}{vise(c)} data-q="{e(c.get("question") or c["what"])}">{e(c["name"])}</a>'
        for c in items)
    s = slugifie(nom)
    return (f'<section class="famille tard" id="famille-{s}" aria-labelledby="h-{s}" style="--fond:{fond};--r:{sum(cartes[c["slug"]][0] * cartes[c["slug"]][1] for c in items) // (2 if large else 3) + 1}">\n'
            f'<h2 id="h-{s}">{e(titre)} <span>{len(items)}</span></h2>\n<p>{phrase}</p>\n<div class="grille{" large" if large else ""}">\n{lignes}\n</div>\n' + (f'<a class="bouton suite" href="#famille-{s}">Voir les {len(items)}</a>\n' if len(items) > 10 else '') + '</section>')


def liste_composants():
    cat, cartes, out = catalogue() + catalogue("squelettes.js"), json.loads((R / "scripts/cartes.json").read_text(encoding="utf-8")), []
    manquent = [c["slug"] for c in cat if c["slug"] not in cartes]
    if manquent: sys.exit(f"ÉCHEC : carte à mesurer, lancer python scripts/build_site.py --mesurer {' '.join(manquent)}")
    familles = FAMILLES + SQUELETTES
    inconnues = {c["family"] for c in cat} - {f[0] for f in familles}
    if inconnues: sys.exit(f"ÉCHEC : famille inconnue dans le catalogue : {', '.join(inconnues)}")
    for famille in familles:
        out.append(section([c for c in cat if c["family"] == famille[0]], cartes, *famille))
    return "\n".join(out)


def filtres():
    cat = catalogue() + catalogue("squelettes.js")
    lien = lambda f: f'<a class="puce" href="#famille-{slugifie(f[0])}" data-n="{sum(c["family"] == f[0] for c in cat)}">{f[1]}</a>'
    return (f'<a class="puce" href="#tout" data-n="{len(cat)}" aria-current="true">Tout</a>\n' + "\n".join(map(lien, FAMILLES)) + "\n<b>Squelettes</b>\n" + "\n".join(map(lien, SQUELETTES)))


def liste_fiches():
    out, chap, toutes = [], {}, fiches()
    sujets, situations, ids = {s[0] for s in SUJETS}, {s[0] for s in SITUATIONS}, {f["id"] for f in toutes}
    for f in toutes:
        if f["domaine"] not in sujets: sys.exit(f"ÉCHEC : fiche {f['id']}, sujet inconnu « {f['domaine']} » (choix : {', '.join(sujets)})")
        if not f.get("pour") or set(f["pour"]) - situations: sys.exit(f"ÉCHEC : fiche {f['id']}, champ « pour » absent ou inconnu (choix : {', '.join(sorted(situations))})")
    for s in SITUATIONS:
        for i in s[3].split():
            if i not in ids or s[0] not in next(f for f in toutes if f["id"] == i)["pour"]: sys.exit(f"ÉCHEC : la situation « {s[0]} » commence par une fiche absente ou non rattachée : {i}")
    for f in toutes:
        chap.setdefault(f["chapitre"], []).append(f)
    for titre, fs in chap.items():
        court = re.sub(r"^[IVX]+\.\s*", "", titre)
        lignes = "\n".join(f'<a class="know-entry" href="#{f["id"]}" id="{f["id"]}" data-d="{slugifie(f["domaine"])}" data-pour="{" ".join(f["pour"])}"{" data-conseil" if f["nature"] == "conseil" else ""}><b>{e(f["titre"])}</b><small>{e(f["resume"])}</small></a>' for f in fs)
        s = slugifie(court)
        out.append(f'<section class="chapitre tard" aria-labelledby="c-{s}">\n<h2 id="c-{s}">{e(court)}</h2>\n<div class="liste">\n{lignes}\n</div>\n</section>')
    return "\n".join(out)


def filtres_fiches():
    fs = fiches()
    return f'<a class="puce" href="#tout" data-n="{len(fs)}" aria-current="true">Tout</a>\n' + "\n".join(f'<a class="puce" href="#sujet-{slugifie(d)}" data-n="{sum(f["domaine"] == d for f in fs)}">{mot}</a>' for d, mot in SUJETS)


def situations():
    return "\n".join(f'<button type="button" class="puce" data-pour="{s}" data-titre="{e(titre)}" data-debut="{debut}" aria-pressed="false">{e(mot)}</button>' for s, mot, titre, debut in SITUATIONS)


# (page, nom du bloc, fabrique) : chaque bloc est entouré de deux commentaires dans la page.
BLOCS = [("composants/index.html", "filtres", filtres), ("composants/index.html", "liste", liste_composants), ("connaissances/index.html", "situations", situations), ("connaissances/index.html", "filtres", filtres_fiches), ("connaissances/index.html", "liste", liste_fiches)]


# Nombres écrits en toutes lettres dans les textes : (fichiers, motif, quoi compter).
COMPTES = [
    (["website/index.html", "website/composants/index.html", "README.md", "docs/HANDOFF.md"], r"\b\d{2,3}(?= composants\b)", "composants"),
    (["website/composants/index.html"], r"\b\d{2,3}(?= squelettes\b)", "squelettes"),
    (["website/index.html", "website/connaissances/index.html", "README.md", "docs/HANDOFF.md"], r"\b\d{2,3}(?= (?:fiches (?:pour|de connaissances)|règles)\b)", "fiches"),
    (["AGENTS.md"], r"(?<=/ `)\d{2,3}(?=` composants)", "composants"), (["AGENTS.md"], r"(?<=/ `)\d{2,3}(?=` fiches)", "fiches"),
]


def compter(ecrire):
    n = {"composants": len(catalogue()), "squelettes": len(catalogue("squelettes.js")), "fiches": len(fiches())}; retard = 0
    for rels, motif, quoi in COMPTES:
        for rel in rels:
            f = R / rel; t = f.read_text(encoding="utf-8"); neuf = re.sub(motif, str(n[quoi]), t)
            if neuf == t: continue
            if ecrire: f.write_text(neuf, encoding="utf-8", newline="\n"); print(f"réécrit : {rel} ({n[quoi]} {quoi})")
            else: print(f"ÉCHEC : {rel} n'affiche pas {n[quoi]} {quoi}, lancer python scripts/build_site.py --fix"); retard = 1
    return retard


def main():
    p = argparse.ArgumentParser(); p.add_argument("--fix", action="store_true"); p.add_argument("--mesurer", nargs="*"); a = p.parse_args()
    if a.mesurer is not None:
        subprocess.run(["node", str(R / "scripts/mesurer_cartes.mjs"), *a.mesurer], check=True)
        f = R / "scripts/cartes.json"; cartes = json.loads(f.read_text(encoding="utf-8")); cat = catalogue() + catalogue("squelettes.js")
        ordre = [c["slug"] for x in FAMILLES + SQUELETTES if len(x) < 6 for c in ranger([c for c in cat if c["family"] == x[0]], cartes)]
        f.write_text(f.read_text(encoding="utf-8").replace("{\n", '{\n  "_ordre": ' + json.dumps(ordre) + ",\n", 1), encoding="utf-8", newline="\n")
    retard = 0
    for rel, bloc, fabrique in BLOCS:
        f = SITE / rel; t = f.read_text(encoding="utf-8")
        neuf, n = re.subn(rf"(<!-- {bloc} : écrite?s? par scripts/build_site.py -->\n).*?(\n<!-- fin {bloc} -->)", lambda m: m[1] + fabrique() + m[2], t, count=1, flags=re.S)
        if not n: print(f"ÉCHEC : {rel} n'a plus les repères « {bloc} »"); retard = 1
        elif neuf != t:
            if a.fix or a.mesurer is not None: f.write_text(neuf, encoding="utf-8", newline="\n"); print(f"réécrit : {rel} ({bloc})")
            else: print(f"ÉCHEC : {rel} n'est pas à jour, lancer python scripts/build_site.py --fix"); retard = 1
    retard |= compter(a.fix or a.mesurer is not None)
    if not retard: print("Listes du site à jour.")
    return retard


if __name__ == "__main__":
    sys.exit(main())
