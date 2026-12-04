#!/usr/bin/env python3
"""Générateur de foyers et budgets FICTIFS, reproductible, sans dépendance.

Skill : synthetic-data (Agent Skills Suite). Aucune personne réelle : noms tirés
de listes, e-mails sur example.org, IBAN à clé volontairement invalide (FR00…).

Usage :
    python generer_foyers.py --graine 42                      # résumé + invariants
    python generer_foyers.py --graine 42 --cas-limites --sortie demo.json
    python generer_foyers.py --verifier demo.json             # relit un fichier et revérifie

Code de sortie : 0 si tous les invariants sont respectés, 1 sinon.
Paramètres des lois : supposés [N6], à remplacer par une source si le projet en a une.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import math
import platform
import random
import sys
import unicodedata
from datetime import date, timedelta

VERSION = "1.0.0"
DOMAINE_EMAIL = "example.org"  # RFC 2606

# --- Paramètres (tous supposés [N6]) -------------------------------------------------
SALAIRE_MEDIAN = 190_000      # centimes nets par adulte actif
SALAIRE_SIGMA = 0.35
COURSES_MEDIAN = 4_500
COURSES_SIGMA = 0.5
LOISIRS_MEDIAN = 2_500
LOISIRS_LAMBDA = 3.0          # sorties par mois
SOLDE_COURANT_MEDIAN = 120_000
SOLDE_LIVRET_MEDIAN = 500_000
POIDS_JOUR_COURSES = [0.6, 0.7, 0.9, 0.9, 1.6, 2.2, 0.3]  # lundi → dimanche

CATEGORIES = [  # id, libellé, sens
    ("CAT-REV", "Revenus", "revenu"),
    ("CAT-LOG", "Logement", "depense"),
    ("CAT-ENE", "Énergie", "depense"),
    ("CAT-TEL", "Téléphone et internet", "depense"),
    ("CAT-ASS", "Assurances", "depense"),
    ("CAT-ALI", "Courses alimentaires", "depense"),
    ("CAT-TRA", "Transport", "depense"),
    ("CAT-LOI", "Loisirs et sorties", "depense"),
    ("CAT-EXC", "Dépenses exceptionnelles", "depense"),
    ("CAT-VIR", "Virements internes", "transfert"),
]
PRENOMS = sorted([
    "Aïcha", "Amadou", "Anaïs", "Bernard", "Camille", "Chloé", "Claude", "Dominique",
    "Élodie", "Emma", "Fatou", "Gabriel", "Hugo", "Inès", "Jade", "Jean-Pierre", "Karim",
    "Léa", "Linh", "Louis", "Manon", "Mehdi", "Nathalie", "Noé", "Océane", "Paul",
    "Sacha", "Sofia", "Thi Hoa", "Yanis", "Yasmine", "Zoé",
])
NOMS = sorted([
    "Bernard", "Bonnet", "Da Silva", "Diallo", "Dubois", "Durand", "Fontaine", "Garcia",
    "Girard", "Haddad", "Lambert", "Laurent", "Le Gall", "Lefebvre", "Martin", "Mercier",
    "Moreau", "Nguyen", "Petit", "Roux", "Traoré", "Vincent",
])
COMPOSITIONS = [("seul", 1, 0), ("couple", 2, 0), ("couple_enfants", 2, 2),
                ("monoparental", 1, 1), ("colocation", 3, 0)]


# --- Calendrier français ---------------------------------------------------------------
def paques(annee: int) -> date:
    """Algorithme de Meeus/Jones/Butcher (calendrier grégorien)."""
    a, b, c = annee % 19, annee // 100, annee % 100
    d, e = b // 4, b % 4
    f = (b + 8) // 25
    g = (b - f + 1) // 3
    h = (19 * a + b - d - g + 15) % 30
    i, k = c // 4, c % 4
    l = (32 + 2 * e + 2 * i - h - k) % 7
    m = (a + 11 * h + 22 * l) // 451
    mois = (h + l - 7 * m + 114) // 31
    jour = (h + l - 7 * m + 114) % 31 + 1
    return date(annee, mois, jour)


def feries(annee: int) -> set[date]:
    """11 jours fériés légaux (Code du travail, art. L3133-1), hors Alsace-Moselle."""
    p = paques(annee)
    fixes = [(1, 1), (5, 1), (5, 8), (7, 14), (8, 15), (11, 1), (11, 11), (12, 25)]
    return {date(annee, m, j) for m, j in fixes} | {
        p + timedelta(days=1), p + timedelta(days=39), p + timedelta(days=50)}


def ouvre(d: date) -> bool:
    return d.weekday() < 5 and d not in feries(d.year)


def ouvre_precedent(d: date) -> date:
    while not ouvre(d):
        d -= timedelta(days=1)
    return d


def ouvre_suivant(d: date) -> date:
    while not ouvre(d):
        d += timedelta(days=1)
    return d


def dernier_jour(annee: int, mois: int) -> date:
    suivant = date(annee + (mois == 12), mois % 12 + 1, 1)
    return suivant - timedelta(days=1)


def mois_couverts(debut: date, fin: date) -> list[tuple[int, int]]:
    out, a, m = [], debut.year, debut.month
    while (a, m) <= (fin.year, fin.month):
        out.append((a, m))
        a, m = (a + 1, 1) if m == 12 else (a, m + 1)
    return out


# --- Tirages ---------------------------------------------------------------------------
def lognormal(rng: random.Random, mediane: int, sigma: float) -> int:
    return max(1, round(mediane * math.exp(sigma * rng.gauss(0, 1))))


def poisson(rng: random.Random, lam: float) -> int:
    seuil, k, p = math.exp(-lam), 0, 1.0
    while True:
        p *= rng.random()
        if p <= seuil:
            return k
        k += 1


def sans_accents(texte: str) -> str:
    nfkd = unicodedata.normalize("NFKD", texte)
    return "".join(c for c in nfkd if not unicodedata.combining(c)).lower().replace(" ", "-")


def iban_fictif(rng: random.Random) -> str:
    """IBAN français à clé 00, jamais attribuée (ISO 13616 : clés 02 à 98).

    Attention : 00 ≡ 97 (mod 97), donc un contrôle mod 97 seul accepterait la clé 00 quand
    la vraie clé serait 97 (≈ 1 cas sur 97). On retire donc ces tirages : l'IBAN échoue
    aussi au contrôle mod 97. Défaut trouvé par le test sur 200 graines.
    """
    while True:
        iban = "FR00" + "".join(str(rng.randrange(10)) for _ in range(23))
        if not iban_valide(iban):
            return iban


def iban_valide(iban: str) -> bool:
    s = iban[4:] + iban[:4]
    n = "".join(str(int(c, 36)) for c in s)
    return int(n) % 97 == 1


# --- Génération ------------------------------------------------------------------------
def generer(graine: int, nb_foyers: int, date_ref: date, nb_mois: int, cas_limites: bool) -> dict:
    rng = random.Random(graine)
    a, m = date_ref.year, date_ref.month - (nb_mois - 1)
    while m < 1:
        a, m = a - 1, m + 12
    debut = date(a, m, 1)
    jeu = {
        "meta": {
            "source": "synthetique", "avertissement": "Données fictives — aucune personne réelle",
            "generateur": f"generer_foyers.py {VERSION}", "python": platform.python_version(),
            "graine": graine, "date_debut": debut.isoformat(), "date_ref": date_ref.isoformat(),
            "cas_limites": {},
        },
        "categories": [{"id": i, "libelle": l, "sens": s} for i, l, s in CATEGORIES],
        "foyers": [], "membres": [], "comptes": [], "echeances": [], "operations": [],
    }
    ops = jeu["operations"]
    compteur = {"op": 0, "vir": 0}
    deja_vus = set()  # évite les doublons accidentels : seul le doublon voulu est permis

    def ajouter_op(compte_id, jour, libelle, montant, cat, echeance_id=None, **extra):
        while (compte_id, jour, libelle, montant) in deja_vus:
            montant += 1 if montant > 0 else -1
        deja_vus.add((compte_id, jour, libelle, montant))
        compteur["op"] += 1
        ops.append({"id": f"OP-{compteur['op']:06d}", "compte_id": compte_id, "date": jour.isoformat(),
                    "libelle": libelle, "montant_centimes": montant, "categorie_id": cat,
                    "echeance_id": echeance_id, "pointee": rng.random() < 0.8, **extra})

    for n in range(1, nb_foyers + 1):
        fid = f"F-{n:03d}"
        compo, adultes, enfants = rng.choice(COMPOSITIONS)
        nom = rng.choice(NOMS)
        jeu["foyers"].append({"id": fid, "libelle": f"Foyer {nom} — fictif", "composition": compo})
        actifs = []
        for k in range(adultes + enfants):
            adulte = k < adultes
            prenom = rng.choice(PRENOMS)
            nom_m = nom if compo != "colocation" else rng.choice(NOMS)
            naissance = date_ref.year - (rng.randint(19, 75) if adulte else rng.randint(1, 16))
            mid = f"M-{n:03d}-{k + 1}"
            jeu["membres"].append({
                "id": mid, "foyer_id": fid, "prenom": prenom, "nom": nom_m, "annee_naissance": naissance,
                "titulaire": adulte,
                "email": f"{sans_accents(prenom)}.{sans_accents(nom_m)}.{mid.lower()}@{DOMAINE_EMAIL}" if adulte else None})
            if adulte and naissance > date_ref.year - 66 and rng.random() < 0.85:
                actifs.append(mid)

        courant = {"id": f"C-{n:03d}-1", "foyer_id": fid, "type": "courant", "iban": iban_fictif(rng),
                   "solde_initial_centimes": lognormal(rng, SOLDE_COURANT_MEDIAN, 0.8)}
        comptes = [courant]
        if rng.random() < 0.6:
            comptes.append({"id": f"C-{n:03d}-2", "foyer_id": fid, "type": "livret", "iban": iban_fictif(rng),
                            "solde_initial_centimes": lognormal(rng, SOLDE_LIVRET_MEDIAN, 0.9)})
        jeu["comptes"].extend(comptes)

        # Échéances : revenus et charges fixes
        revenus = 0
        ech = []
        for mid in actifs:
            s = lognormal(rng, SALAIRE_MEDIAN, SALAIRE_SIGMA)
            revenus += s
            ech.append(("Salaire", s, "fin_mois", "CAT-REV"))
        if not actifs:
            s = lognormal(rng, 120_000, 0.3)
            revenus += s
            ech.append(("Pension ou allocation", s, 5, "CAT-REV"))
        ech += [("Loyer", -round(revenus * rng.uniform(0.25, 0.35)), 5, "CAT-LOG"),
                ("Électricité", -lognormal(rng, 7_000, 0.3), 10, "CAT-ENE"),
                ("Box internet et mobiles", -lognormal(rng, 4_500, 0.3), 12, "CAT-TEL"),
                ("Assurance habitation", -lognormal(rng, 2_000, 0.3), 15, "CAT-ASS")]
        for j, (lib, montant, jour, cat) in enumerate(ech, 1):
            jeu["echeances"].append({"id": f"E-{n:03d}-{j}", "compte_id": courant["id"], "libelle": lib,
                                     "montant_centimes": montant, "jour": jour, "categorie_id": cat,
                                     "debut": debut.isoformat(), "fin": None})

        voiture = rng.random() < 0.7
        for (an, mo) in mois_couverts(debut, date_ref):
            fin_mois = dernier_jour(an, mo)
            # échéances
            for e in [e for e in jeu["echeances"] if e["compte_id"] == courant["id"]]:
                if e["jour"] == "fin_mois":
                    jour = ouvre_precedent(fin_mois)
                else:
                    jour = ouvre_suivant(date(an, mo, e["jour"]))
                if jour <= date_ref:
                    variation = 1 + (rng.uniform(-0.02, 0.02) if e["categorie_id"] == "CAT-REV" else 0)
                    if e["categorie_id"] == "CAT-ENE" and mo in (11, 12, 1, 2):
                        variation = 1.6
                    ajouter_op(courant["id"], jour, e["libelle"], round(e["montant_centimes"] * variation),
                               e["categorie_id"], e["id"])
            # courses : 1 à 3 par semaine, jour pondéré
            lundi = date(an, mo, 1) - timedelta(days=date(an, mo, 1).weekday())
            while lundi <= fin_mois:
                for _ in range(rng.randint(1, 3)):
                    jour = lundi + timedelta(days=rng.choices(range(7), POIDS_JOUR_COURSES)[0])
                    if jour.month == mo and jour <= date_ref and jour not in feries(jour.year):
                        ajouter_op(courant["id"], jour, rng.choice(["Supermarché", "Marché", "Épicerie", "Boulangerie"]),
                                   -lognormal(rng, COURSES_MEDIAN, COURSES_SIGMA), "CAT-ALI")
                lundi += timedelta(days=7)
            # carburant et loisirs
            for _ in range(rng.randint(2, 4) if voiture else 0):
                jour = date(an, mo, rng.randint(1, fin_mois.day))
                if jour <= date_ref:
                    ajouter_op(courant["id"], jour, "Station-service", -rng.randint(4_000, 8_000), "CAT-TRA")
            lam = LOISIRS_LAMBDA * (1.5 if mo in (7, 8, 12) else 1)
            for _ in range(poisson(rng, lam)):
                jour = date(an, mo, rng.randint(1, fin_mois.day))
                if jour <= date_ref:
                    ajouter_op(courant["id"], jour, rng.choice(["Restaurant", "Cinéma", "Librairie", "Piscine"]),
                               -lognormal(rng, LOISIRS_MEDIAN, 0.6), "CAT-LOI")
            # épargne : virement interne équilibré
            if len(comptes) > 1:
                jour = ouvre_suivant(date(an, mo, 2))
                if jour <= date_ref:
                    compteur["vir"] += 1
                    vid, montant = f"V-{compteur['vir']:05d}", rng.choice([5_000, 10_000, 15_000, 20_000])
                    ajouter_op(courant["id"], jour, "Virement vers livret", -montant, "CAT-VIR", virement_id=vid)
                    ajouter_op(comptes[1]["id"], jour, "Virement depuis compte courant", montant, "CAT-VIR", virement_id=vid)

    if cas_limites:
        cl = jeu["meta"]["cas_limites"]
        # foyer vide, nom accentué et composé
        fid = f"F-{nb_foyers + 1:03d}"
        jeu["foyers"].append({"id": fid, "libelle": "Foyer Lefèvre-Ngô — fictif", "composition": "seul"})
        jeu["membres"].append({"id": f"M-{nb_foyers + 1:03d}-1", "foyer_id": fid, "prenom": "Éloïse",
                               "nom": "Lefèvre-Ngô", "annee_naissance": date_ref.year - 18, "titulaire": True,
                               "email": f"eloise.lefevre-ngo@{DOMAINE_EMAIL}"})
        jeu["comptes"].append({"id": f"C-{nb_foyers + 1:03d}-1", "foyer_id": fid, "type": "courant",
                               "iban": iban_fictif(rng), "solde_initial_centimes": 0})
        cl["foyer_sans_operation"] = 1
        cible = jeu["comptes"][0]["id"]
        jour = ouvre_precedent(date_ref)
        ajouter_op(cible, jour, "Œuvre caritative « Les Amis de l'Été » — don exceptionnel, reçu fiscal à conserver " * 2,
                   -lognormal(rng, 5_000, 0.2), "CAT-EXC", cas_limite="libelle_long_accentue")
        cl["libelle_long_accentue"] = 1
        ajouter_op(cible, jour, "Achat véhicule d'occasion", -9_999_999, "CAT-EXC", cas_limite="montant_extreme")
        cl["montant_extreme"] = 1  # rend aussi le compte à découvert
        cl["compte_a_decouvert"] = 1
        source = next(o for o in ops if o["compte_id"] == cible and o["categorie_id"] == "CAT-ALI")
        compteur["op"] += 1
        ops.append({**source, "id": f"OP-{compteur['op']:06d}", "cas_limite": "doublon_voulu"})
        cl["doublon_voulu"] = 1

    ops.sort(key=lambda o: (o["compte_id"], o["date"], o["id"]))
    for c in jeu["comptes"]:
        c["solde_final_centimes"] = c["solde_initial_centimes"] + sum(
            o["montant_centimes"] for o in ops if o["compte_id"] == c["id"])
    return jeu


# --- Invariants ------------------------------------------------------------------------
def verifier(jeu: dict) -> list[tuple[str, list[str]]]:
    ids = lambda cle: {x["id"] for x in jeu[cle]}
    foyers, comptes, cats, echs = ids("foyers"), ids("comptes"), ids("categories"), ids("echeances")
    sens = {c["id"]: c["sens"] for c in jeu["categories"]}
    debut, ref = date.fromisoformat(jeu["meta"]["date_debut"]), date.fromisoformat(jeu["meta"]["date_ref"])
    ops = jeu["operations"]
    res = []

    e = []
    for cle in ("foyers", "membres", "comptes", "echeances", "operations", "categories"):
        if len(ids(cle)) != len(jeu[cle]):
            e.append(f"identifiants en double dans {cle}")
    res.append(("Identifiants uniques", e))

    e = [f"{m['id']} → foyer inconnu" for m in jeu["membres"] if m["foyer_id"] not in foyers]
    e += [f"{c['id']} → foyer inconnu" for c in jeu["comptes"] if c["foyer_id"] not in foyers]
    e += [f"{x['id']} → compte inconnu" for x in jeu["echeances"] + ops if x["compte_id"] not in comptes]
    e += [f"{o['id']} → catégorie inconnue" for o in ops if o["categorie_id"] not in cats]
    e += [f"{o['id']} → échéance inconnue" for o in ops if o["echeance_id"] and o["echeance_id"] not in echs]
    res.append(("Clés étrangères valides", e))

    e = []
    for c in jeu["comptes"]:
        somme = sum(o["montant_centimes"] for o in ops if o["compte_id"] == c["id"])
        if c["solde_initial_centimes"] + somme != c["solde_final_centimes"]:
            e.append(f"{c['id']} : {c['solde_initial_centimes']} + {somme} ≠ {c['solde_final_centimes']}")
    res.append(("Solde final = solde initial + Σ opérations", e))

    e = [f"{o['id']} hors période ({o['date']})" for o in ops
         if not debut <= date.fromisoformat(o["date"]) <= ref]
    e += [f"ordre rompu sur {a['compte_id']}" for a, b in zip(ops, ops[1:])
          if a["compte_id"] == b["compte_id"] and a["date"] > b["date"]]
    res.append(("Dates dans la période et ordonnées", e))

    e = [f"{o['id']} : signe incohérent avec {o['categorie_id']}" for o in ops
         if (sens[o["categorie_id"]] == "revenu" and o["montant_centimes"] <= 0)
         or (sens[o["categorie_id"]] == "depense" and o["montant_centimes"] >= 0)]
    res.append(("Signe compatible avec la catégorie", e))

    e, virs = [], {}
    for o in ops:
        if o.get("virement_id"):
            virs.setdefault(o["virement_id"], []).append(o)
    foyer_de = {c["id"]: c["foyer_id"] for c in jeu["comptes"]}
    for vid, paire in virs.items():
        if (len(paire) != 2 or sum(p["montant_centimes"] for p in paire) != 0
                or paire[0]["date"] != paire[1]["date"] or paire[0]["compte_id"] == paire[1]["compte_id"]
                or foyer_de[paire[0]["compte_id"]] != foyer_de[paire[1]["compte_id"]]):
            e.append(f"virement {vid} déséquilibré")
    res.append(("Virements internes équilibrés", e))

    e = [f"{o['id']} : salaire un jour non ouvré ({o['date']})" for o in ops
         if o["libelle"] == "Salaire" and not ouvre(date.fromisoformat(o["date"]))]
    res.append(("Salaires versés un jour ouvré", e))

    e = [f"{c['id']} : IBAN potentiellement réel" for c in jeu["comptes"]
         if not c["iban"].startswith("FR00") or iban_valide(c["iban"])]
    e += [f"{m['id']} : e-mail hors {DOMAINE_EMAIL}" for m in jeu["membres"]
          if m["email"] and not m["email"].endswith("@" + DOMAINE_EMAIL)]
    res.append(("Identifiants fictifs (IBAN clé invalide, e-mail réservé)", e))

    e = [f"{m['id']} titulaire mineur" for m in jeu["membres"]
         if m["titulaire"] and ref.year - m["annee_naissance"] < 18]
    res.append(("Titulaires majeurs", e))

    e, vus = [], {}
    for o in ops:
        cle = (o["compte_id"], o["date"], o["libelle"], o["montant_centimes"])
        if cle in vus and "doublon_voulu" not in (o.get("cas_limite"), vus[cle].get("cas_limite")):
            e.append(f"doublon non voulu {o['id']}")
        vus[cle] = o
    res.append(("Aucun doublon non étiqueté", e))

    attendus = jeu["meta"]["cas_limites"]
    e = []
    if attendus:
        presents = {o.get("cas_limite") for o in ops}
        for cas in ("libelle_long_accentue", "montant_extreme", "doublon_voulu"):
            if cas in attendus and cas not in presents:
                e.append(f"cas limite absent : {cas}")
        actifs = {o["compte_id"] for o in ops}
        if "foyer_sans_operation" in attendus and not any(
                all(c["id"] not in actifs for c in jeu["comptes"] if c["foyer_id"] == f["id"]) for f in jeu["foyers"]):
            e.append("cas limite absent : foyer_sans_operation")
        if "compte_a_decouvert" in attendus and not any(c["solde_final_centimes"] < 0 for c in jeu["comptes"]):
            e.append("cas limite absent : compte_a_decouvert")
    res.append(("Cas limites demandés présents", e))
    return res


def canonique(jeu: dict) -> bytes:
    return json.dumps(jeu, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode("utf-8")


def resume(jeu: dict) -> None:
    ops = jeu["operations"]
    courses = sorted(-o["montant_centimes"] for o in ops if o["categorie_id"] == "CAT-ALI")
    jours = [0] * 7
    for o in ops:
        if o["categorie_id"] == "CAT-ALI":
            jours[date.fromisoformat(o["date"]).weekday()] += 1
    m = jeu["meta"]
    print(f"Jeu FICTIF — graine {m['graine']}, période {m['date_debut']} → {m['date_ref']}, Python {m['python']}")
    print(f"  {len(jeu['foyers'])} foyers, {len(jeu['membres'])} membres, {len(jeu['comptes'])} comptes, "
          f"{len(jeu['echeances'])} échéances, {len(ops)} opérations")
    if courses:
        print(f"  Courses : médiane {courses[len(courses) // 2] / 100:.2f} € (paramètre {COURSES_MEDIAN / 100:.2f} €), "
              f"vendredi + samedi = {100 * (jours[4] + jours[5]) / len(courses):.0f} % des passages")
    if m["cas_limites"]:
        print("  Cas limites : " + ", ".join(f"{k} ×{v}" for k, v in sorted(m["cas_limites"].items())))


def valider_schema(jeu: dict, chemin_schema: str) -> str:
    try:
        import jsonschema  # facultatif
    except ImportError:
        return "Non fait — module jsonschema absent (pip install jsonschema)"
    with open(chemin_schema, encoding="utf-8") as f:
        schema = json.load(f)
    erreurs = list(jsonschema.Draft202012Validator(schema).iter_errors(jeu))
    return "Exécuté — 0 erreur" if not erreurs else f"Exécuté — {len(erreurs)} erreur(s) : {erreurs[0].message}"


def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):  # consoles Windows en cp1252
        sys.stdout.reconfigure(encoding="utf-8")
    p = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    p.add_argument("--graine", type=int, default=42)
    p.add_argument("--foyers", type=int, default=5)
    p.add_argument("--date-ref", default="2026-06-30", help="date de référence fixe (AAAA-MM-JJ)")
    p.add_argument("--mois", type=int, default=6, help="nombre de mois couverts")
    p.add_argument("--cas-limites", action="store_true", help="injecter les cas limites étiquetés")
    p.add_argument("--sortie", help="fichier JSON à écrire")
    p.add_argument("--verifier", metavar="FICHIER", help="relire un jeu existant et revérifier ses invariants")
    p.add_argument("--schema", help="JSON Schema pour validation (nécessite jsonschema)")
    a = p.parse_args()

    if a.verifier:
        with open(a.verifier, encoding="utf-8") as f:
            jeu = json.load(f)
    else:
        jeu = generer(a.graine, a.foyers, date.fromisoformat(a.date_ref), a.mois, a.cas_limites)
    resume(jeu)
    print("Invariants :")
    total = 0
    for nom, erreurs in verifier(jeu):
        total += len(erreurs)
        print(f"  [{'OK ' if not erreurs else 'ÉCHEC'}] {nom}" + (f" — {len(erreurs)} violation(s) : {erreurs[:3]}" if erreurs else ""))
    if a.schema:
        print(f"Schéma : {valider_schema(jeu, a.schema)}")
    donnees = canonique(jeu)
    print(f"Empreinte SHA-256 : {hashlib.sha256(donnees).hexdigest()}")
    if a.sortie and not a.verifier:
        with open(a.sortie, "w", encoding="utf-8") as f:
            json.dump(jeu, f, ensure_ascii=False, indent=2, sort_keys=True)
        print(f"Écrit : {a.sortie}")
    print("Résultat : " + ("tous les invariants sont respectés" if total == 0 else f"{total} violation(s)"))
    return 0 if total == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
