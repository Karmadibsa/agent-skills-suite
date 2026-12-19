#!/usr/bin/env python3
"""Contrôle et génération des documents légaux à partir de socle/site.params.json.

Usage :
  python scripts/check_legal.py socle/site.params.json            # contrôle seul
  python scripts/check_legal.py socle/site.params.json --render out/   # contrôle puis génère
  python scripts/check_legal.py ... --site-dir website              # compare avec les pages HTML existantes
  python scripts/check_legal.py ... --exemple                       # accepte le jeu fictif du dépôt
Sortie : code 1 si au moins une erreur (champ manquant, incohérence, texte factice).
Aucun secret ne doit se trouver dans le fichier de paramètres ; une clé suspecte est signalée.
"""
import argparse, json, re, sys
from pathlib import Path

BASES = {"consentement", "contrat", "obligation_legale", "interet_legitime", "mission_interet_public", "sauvegarde_interets_vitaux"}
BASES_LIBELLE = {"consentement": "consentement", "contrat": "exécution d'un contrat", "obligation_legale": "obligation légale",
                 "interet_legitime": "intérêt légitime", "mission_interet_public": "mission d'intérêt public",
                 "sauvegarde_interets_vitaux": "sauvegarde des intérêts vitaux"}
FACTICE = re.compile(r"lorem|ipsum|todo|tbd|xxx+|à compléter|a completer|changeme|votre nom|nom de l'entreprise|\[[^\]]*\]|<[^>]+>|\{\{|example\.(com|org|net)|test@|0{6,}", re.I)
FACTICE_EXEMPLE = re.compile(r"fictif|\.test\b", re.I)
SECRET_KEY = re.compile(r"secret|token|password|passwd|api[_-]?key|private[_-]?key", re.I)
EMAIL = re.compile(r"^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$")


def get(d, path):
    for k in path.split("."):
        if not isinstance(d, dict) or k not in d:
            return None
        d = d[k]
    return d


def vide(v):
    return v is None or (isinstance(v, str) and not v.strip()) or v == []


def walk(o, prefix=""):
    if isinstance(o, dict):
        for k, v in o.items():
            yield from walk(v, f"{prefix}{k}.")
            if not isinstance(v, (dict, list)):
                yield f"{prefix}{k}", k, v
    elif isinstance(o, list):
        for i, v in enumerate(o):
            yield from walk(v, f"{prefix}{i}.") if isinstance(v, (dict, list)) else [(f"{prefix}{i}", str(i), v)]


def controle(p, exemple=False):
    """Retourne la liste des problèmes (chaîne 'ERREUR|CHAMP|message')."""
    pb = []
    def err(champ, msg): pb.append(f"{champ} : {msg}")

    req = ["date_maj", "site.nom", "site.url", "editeur.type", "editeur.nom", "editeur.adresse", "editeur.email",
           "editeur.directeur_publication", "hebergeur.nom", "hebergeur.adresse", "contact_rgpd"]
    typ = get(p, "editeur.type")
    if typ == "societe":
        req += ["editeur.forme_juridique", "editeur.capital", "editeur.siret"]
    elif typ == "association":
        req += ["editeur.siret"]
    elif typ not in ("personne_physique",):
        err("editeur.type", "doit valoir societe, association ou personne_physique")
    for c in req:
        if vide(get(p, c)):
            err(c, "champ manquant")

    if not isinstance(p.get("traitements"), list):
        err("traitements", "liste absente (mettre [] si le site ne collecte aucune donnée)")
    for i, t in enumerate(p.get("traitements") or []):
        pre = f"traitements[{i}]"
        for c in ("id", "finalite", "base_legale", "duree_conservation"):
            if vide(t.get(c)): err(f"{pre}.{c}", "champ manquant")
        if vide(t.get("donnees")): err(f"{pre}.donnees", "liste de données vide")
        if vide(t.get("destinataires")): err(f"{pre}.destinataires", "destinataires non renseignés")
        if t.get("base_legale") and t["base_legale"] not in BASES:
            err(f"{pre}.base_legale", "valeur inconnue (" + ", ".join(sorted(BASES)) + ")")
        if t.get("transfert_hors_ue") and vide(t.get("garanties_transfert")):
            err(f"{pre}.garanties_transfert", "transfert hors UE déclaré sans garanties")
    ids = [t.get("id") for t in p.get("traitements") or []]
    for d in {x for x in ids if ids.count(x) > 1}:
        err("traitements", f"identifiant en double : {d}")

    ck = p.get("cookies") or {}
    if ck.get("mesure_audience"):
        if vide(ck.get("outil")): err("cookies.outil", "mesure d'audience activée sans outil nommé")
        if "mesure_audience" not in ids: err("traitements", "mesure d'audience activée mais aucun traitement « mesure_audience »")
    elif "mesure_audience" in ids:
        err("cookies.mesure_audience", "traitement « mesure_audience » déclaré mais cookies.mesure_audience est faux")

    url = get(p, "site.url") or ""
    if url and not url.startswith("https://"): err("site.url", "doit commencer par https://")
    if url.endswith("/"): err("site.url", "sans slash final")
    for c in ("editeur.email", "contact_rgpd"):
        v = get(p, c)
        if v and not EMAIL.match(v): err(c, "adresse e-mail invalide")
    if get(p, "date_maj") and not re.match(r"^\d{4}-\d{2}-\d{2}$", get(p, "date_maj")): err("date_maj", "format AAAA-MM-JJ attendu")
    if typ == "societe" and get(p, "editeur.siret"):
        if len(re.sub(r"\s", "", get(p, "editeur.siret"))) != 14: err("editeur.siret", "14 chiffres attendus")

    for chemin, cle, val in walk({k: v for k, v in p.items() if k != "_aide"}):
        if SECRET_KEY.search(cle): err(chemin, "clé ressemblant à un secret : à sortir du fichier (variables d'environnement)")
        if isinstance(val, str) and val.strip():
            if FACTICE.search(val): err(chemin, f"texte factice ou gabarit non rempli : « {val} »")
            elif not exemple and FACTICE_EXEMPLE.search(val): err(chemin, f"valeur du jeu fictif : « {val} »")
    return pb


def texte_page(path):
    t = path.read_text(encoding="utf-8", errors="replace")
    t = re.sub(r"<(script|style)[\s\S]*?</\1>", " ", t, flags=re.I)
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", t))


def compare_site(p, site_dir):
    pb = []
    d = Path(site_dir)
    ml = d / "mentions-legales.html"
    if not ml.exists():
        return [f"{ml} : page absente"]
    t = texte_page(ml).lower()
    for c in ("editeur.nom", "editeur.adresse", "editeur.email", "hebergeur.nom"):
        v = get(p, c)
        if v and v.lower() not in t:
            pb.append(f"{ml.name} : « {c} » ({v}) absent de la page, incohérence avec les paramètres")
    if (p.get("traitements") or []) and not (d / "politique-confidentialite.html").exists():
        pb.append("politique-confidentialite.html : absente alors que des traitements sont déclarés")
    return pb


def liste_traitements(p):
    if not p["traitements"]:
        return "Ce site ne collecte aucune donnée personnelle."
    out = []
    for t in p["traitements"]:
        dest = ", ".join(t["destinataires"])
        tr = ("Transfert hors UE, garanties : " + t["garanties_transfert"]) if t.get("transfert_hors_ue") else "Aucun transfert hors de l'Union européenne."
        out.append(f"### {t['finalite']}\n\n- Données : {', '.join(t['donnees'])}\n- Base légale : {BASES_LIBELLE[t['base_legale']]}\n"
                   f"- Durée de conservation : {t['duree_conservation']}\n- Destinataires : {dest}\n- {tr}\n")
    return "\n".join(out)


def bloc_editeur(p):
    e = p["editeur"]
    lignes = [f"{e['nom']}"]
    if e.get("forme_juridique"): lignes[0] += f", {e['forme_juridique']}" + (f" au capital de {e['capital']}" if e.get("capital") else "")
    lignes.append(e["adresse"])
    if e.get("siret"): lignes.append(f"SIRET : {e['siret']}")
    if e.get("telephone"): lignes.append(f"Téléphone : {e['telephone']}")
    return "  \n".join(lignes)


def rendre(p, tpl_dir, out_dir):
    ck = p.get("cookies") or {}
    section = (f"Ce site utilise {ck['outil']} pour mesurer son audience. Les traceurs ne sont déposés qu'après votre consentement."
               if ck.get("mesure_audience") else "Ce site ne dépose aucun cookie ni traceur soumis au consentement.")
    extra = {"editeur_bloc": bloc_editeur(p), "traitements_liste": liste_traitements(p), "cookies_section": section}
    out = Path(out_dir); out.mkdir(parents=True, exist_ok=True)
    for tpl in sorted(Path(tpl_dir).glob("*.md.tpl")):
        def sub(m):
            k = m.group(1).strip()
            v = extra.get(k, get(p, k))
            if vide(v): raise SystemExit(f"{tpl.name} : champ {k} introuvable")
            return str(v)
        (out / tpl.name[:-4]).write_text(re.sub(r"\{\{([^}]+)\}\}", sub, tpl.read_text(encoding="utf-8")), encoding="utf-8")
        print(f"généré : {out / tpl.name[:-4]}")


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("params"); ap.add_argument("--render"); ap.add_argument("--site-dir")
    ap.add_argument("--templates", default=str(Path(__file__).resolve().parent.parent / "socle" / "templates"))
    ap.add_argument("--exemple", action="store_true")
    a = ap.parse_args(argv)
    try:
        p = json.loads(Path(a.params).read_text(encoding="utf-8"))
    except (OSError, ValueError) as e:
        print(f"ERREUR lecture {a.params} : {e}"); return 2
    pb = controle(p, a.exemple)
    if a.site_dir: pb += compare_site(p, a.site_dir)
    for x in pb: print("ERREUR", x)
    if pb:
        print(f"{len(pb)} problème(s) : documents non générés."); return 1
    if a.render: rendre(p, a.templates, a.render)
    print("OK : paramètres légaux complets et cohérents.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
