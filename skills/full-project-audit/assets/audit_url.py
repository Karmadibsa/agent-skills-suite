#!/usr/bin/env python3
"""Relevé passif d'un site à partir de son adresse. Python seul, aucune dépendance.

Usage :
    python audit_url.py https://exemple.fr [--pages 15] [--delai 0.5] [--json releve.json] [--md releve.md]
    python audit_url.py https://exemple.fr --comparer ancien.json

Ce que fait l'outil : des requêtes GET ordinaires, sur le même domaine, dans la limite de pages demandée,
en respectant robots.txt. Il ne remplit aucun formulaire, n'essaie aucune faille, ne suit pas les liens
de déconnexion ou de suppression, et n'écrit jamais la valeur d'un cookie ou d'un paramètre.
Ce qu'il ne fait pas : exécuter le JavaScript, mesurer la vitesse, juger l'ergonomie ou la conformité.
Aucun score global. Code 0 si le relevé est fait, 2 si le site n'a pas pu être lu.
"""
from __future__ import annotations

import argparse
import http.client
import json
import re
import socket
import ssl
import sys
import time
import urllib.robotparser
from collections import deque
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, urlunsplit

AGENT = "releve-site/1.0"
MAX_OCTETS = 3_000_000
MAX_SAUTS = 5
ACTIONS = re.compile(r"(log-?out|sign-?out|deconnexion|d%C3%A9connexion|delete|supprim|remove|unsubscribe|desabonn|add-to-cart|ajouter-au-panier)", re.I)
FICHIERS = re.compile(r"\.(pdf|zip|jpe?g|png|gif|webp|avif|svg|ico|mp4|webm|mp3|css|js|json|xml|txt|woff2?|docx?|xlsx?|pptx?)$", re.I)
LOCAUX = {"localhost", "127.0.0.1", "::1"}
NON_VERIFIE = [
    "Rendu après JavaScript, captures, clavier, lecteur d'écran : à faire dans un navigateur.",
    "Vitesse, Core Web Vitals, poids total : Lighthouse ou PageSpeed Insights.",
    "Cookies posés par JavaScript et respect du choix : recette des cookies.",
    "Indexation réelle : Search Console, avec l'accord du propriétaire.",
    "Pages derrière une connexion, formulaires, paiement : non parcourus.",
]


class Page(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.title, self.h1, self.lang, self.canonical, self.robots = "", 0, "", "", ""
        self.description, self.viewport, self.noeuds, self.texte = "", False, 0, 0
        self.liens: list[str] = []
        self.ressources: list[tuple[str, str]] = []
        self.img_sans_alt = self.img_sans_taille = 0
        self.base = ""
        self._dans: list[str] = []

    def handle_starttag(self, tag, attrs):
        a = {k: (v or "") for k, v in attrs}
        self.noeuds += 1
        if tag in ("title", "script", "style", "noscript"):
            self._dans.append(tag)
        if tag == "html":
            self.lang = a.get("lang", "")
        elif tag == "base":
            self.base = self.base or a.get("href", "")
        elif tag == "h1":
            self.h1 += 1
        elif tag == "a" and a.get("href"):
            self.liens.append(a["href"])
        elif tag == "meta":
            n = a.get("name", "").lower()
            if n == "robots":
                self.robots += " " + a.get("content", "").lower()
            elif n == "description":
                self.description = a.get("content", "").strip()
            elif n == "viewport":
                self.viewport = True
        elif tag == "link":
            rel = a.get("rel", "").lower().split()
            if "canonical" in rel:
                self.canonical = a.get("href", "")
            elif a.get("href") and set(rel) & {"stylesheet", "icon", "preload", "modulepreload", "manifest"}:
                self.ressources.append((tag, a["href"]))
        elif tag in ("script", "img", "iframe", "video", "audio", "source", "embed"):
            if a.get("src"):
                self.ressources.append((tag, a["src"]))
            if tag == "img":
                self.img_sans_alt += "alt" not in a
                self.img_sans_taille += not (a.get("width") and a.get("height"))

    def handle_endtag(self, tag):
        if self._dans and self._dans[-1] == tag:
            self._dans.pop()

    def handle_data(self, data):
        if self._dans:
            if self._dans[-1] == "title":
                self.title += data
        else:
            self.texte += len(data.strip())


def nette(url: str) -> str:
    """Adresse sans identifiants, ni paramètres, ni ancre : rien de personnel dans un relevé."""
    u = urlsplit(url)
    hote = (u.hostname or "") + (f":{u.port}" if u.port else "")
    return urlunsplit((u.scheme, hote, u.path or "/", "", ""))


def requete(url: str, delai_max: float = 15) -> dict:
    """GET avec suivi manuel des redirections. Lève OSError ou http.client.HTTPException."""
    sauts = []
    while True:
        u = urlsplit(url)
        if u.scheme not in ("http", "https") or not u.hostname:
            raise OSError("adresse non prise en charge")
        classe = http.client.HTTPSConnection if u.scheme == "https" else http.client.HTTPConnection
        c = classe(u.hostname, u.port, timeout=delai_max)
        try:
            chemin = (u.path or "/") + (f"?{u.query}" if u.query else "")
            c.request("GET", chemin, headers={"User-Agent": AGENT, "Accept": "text/html,*/*;q=0.5"})
            r = c.getresponse()
            cible = r.getheader("Location")
            if r.status in (301, 302, 303, 307, 308) and cible:
                sauts.append({"de": nette(url), "statut": r.status})
                if len(sauts) > MAX_SAUTS:
                    raise OSError("trop de redirections")
                url = urljoin(url, cible)
                continue
            corps = r.read(MAX_OCTETS + 1)
            return {
                "url": url, "statut": r.status, "sauts": sauts, "corps": corps[:MAX_OCTETS],
                "tronque": len(corps) > MAX_OCTETS,
                "entetes": {k.lower(): v for k, v in r.getheaders() if k.lower() != "set-cookie"},
                "cookies": [lire_cookie(v) for k, v in r.getheaders() if k.lower() == "set-cookie"],
            }
        finally:
            c.close()


def lire_cookie(ligne: str) -> dict:
    """Nom et protections seulement. La valeur est oubliée ici."""
    morceaux = [m.strip() for m in ligne.split(";")]
    attrs = {m.split("=", 1)[0].lower(): (m.split("=", 1)[1] if "=" in m else "") for m in morceaux[1:]}
    return {"nom": morceaux[0].split("=", 1)[0], "secure": "secure" in attrs, "httponly": "httponly" in attrs,
            "samesite": attrs.get("samesite") or None, "persistant": "max-age" in attrs or "expires" in attrs}


def certificat(hote: str, port: int) -> dict:
    ctx = ssl.create_default_context()
    try:
        with socket.create_connection((hote, port), timeout=10) as s, ctx.wrap_socket(s, server_hostname=hote) as t:
            fin = datetime.fromtimestamp(ssl.cert_time_to_seconds(t.getpeercert()["notAfter"]), timezone.utc)
            return {"valide": True, "protocole": t.version(), "jours_restants": (fin - datetime.now(timezone.utc)).days}
    except ssl.SSLCertVerificationError as e:
        return {"valide": False, "raison": e.verify_message}
    except OSError as e:
        return {"valide": None, "raison": type(e).__name__}


def constats_page(url: str, rep: dict, p: Page) -> list[tuple[str, str, str]]:
    """(identifiant, constat, preuve). Des faits, sans gravité : elle dépend du projet."""
    c = []
    https = urlsplit(rep["url"]).scheme == "https"
    base = urljoin(rep["url"], p.base) if p.base else rep["url"]
    if len(rep["sauts"]) > 1:
        c.append(("HTTP-SAUTS", "Plusieurs redirections de suite", f"{len(rep['sauts'])} sauts"))
    if not p.title.strip():
        c.append(("SEO-TITRE", "Titre de page absent", "<title> vide ou absent"))
    if not p.description:
        c.append(("SEO-DESCRIPTION", "Description absente", "meta description"))
    if p.h1 != 1:
        c.append(("STRUCT-H1", "Nombre de titres principaux différent de un", f"{p.h1} <h1> dans le HTML reçu"))
    if not p.lang:
        c.append(("A11Y-LANGUE", "Langue de la page non déclarée", "<html> sans lang"))
    if not p.viewport:
        c.append(("MOBILE-VIEWPORT", "Affichage mobile non déclaré", "meta viewport absente"))
    if p.img_sans_alt:
        c.append(("A11Y-ALT", "Images sans attribut alt", f"{p.img_sans_alt} image(s)"))
    if p.img_sans_taille:
        c.append(("CLS-TAILLE", "Images sans largeur et hauteur en HTML", f"{p.img_sans_taille} image(s), vérifier le CSS"))
    if not p.canonical:
        c.append(("SEO-CANONIQUE", "Adresse de référence non déclarée", "link canonical absent"))
    elif nette(urljoin(base, p.canonical)) != nette(rep["url"]):
        c.append(("SEO-CANONIQUE-AUTRE", "L'adresse de référence désigne une autre page", nette(urljoin(base, p.canonical))))
    if "noindex" in p.robots or "noindex" in rep["entetes"].get("x-robots-tag", "").lower():
        c.append(("SEO-NOINDEX", "Page exclue des moteurs, volontaire ou non", "noindex"))
    if p.texte < 200 and any(t == "script" for t, _ in p.ressources):
        c.append(("RENDU-JS", "Presque pas de texte avant JavaScript", f"{p.texte} caractères dans le HTML reçu"))
    if https:
        mixtes = sorted({urlsplit(urljoin(base, r)).hostname or "?" for _, r in p.ressources if urljoin(base, r).startswith("http://")})
        if mixtes:
            c.append(("TLS-MIXTE", "Ressources demandées en HTTP sur une page HTTPS", ", ".join(mixtes)))
    for k in rep["cookies"]:
        manque = [n for n, ok in (("Secure", k["secure"] or not https), ("HttpOnly", k["httponly"]), ("SameSite", k["samesite"])) if not ok]
        if manque:
            c.append(("COOKIE-ATTRIBUTS", "Cookie posé par le serveur sans toutes ses protections", f"{k['nom']} : sans {', '.join(manque)}"))
    return c


def tiers(url: str, p: Page) -> set[str]:
    ici = urlsplit(url).hostname
    return {h for _, r in p.ressources if (h := urlsplit(urljoin(url, r)).hostname) and h != ici}


def lire_robots(origine: str) -> tuple[urllib.robotparser.RobotFileParser, dict]:
    rp = urllib.robotparser.RobotFileParser()
    try:
        r = requete(origine + "/robots.txt")
    except (OSError, http.client.HTTPException) as e:
        rp.disallow_all = True  # RFC 9309 : injoignable = tout interdire
        return rp, {"etat": "injoignable", "detail": type(e).__name__, "sitemaps": []}
    if r["statut"] >= 500:
        rp.disallow_all = True
        return rp, {"etat": "injoignable", "detail": str(r["statut"]), "sitemaps": []}
    if r["statut"] >= 400:
        rp.allow_all = True
        return rp, {"etat": "absent", "detail": str(r["statut"]), "sitemaps": []}
    lignes = r["corps"].decode("utf-8", "replace").splitlines()
    rp.parse(lignes)
    return rp, {"etat": "present", "detail": "200", "sitemaps": [x.split(":", 1)[1].strip() for x in lignes if x.lower().startswith("sitemap:")]}


def lire_sitemap(adresses: list[str], hote: str, limite: int = 5) -> tuple[set[str], str]:
    """Adresses du plan de site, index compris. Lecture par motif : pas d'analyse XML d'une source inconnue."""
    trouvees, file, lus, etat = set(), deque(adresses), 0, "absent"
    while file and lus < limite:
        a = file.popleft()
        if urlsplit(a).hostname != hote:
            continue
        lus += 1
        try:
            r = requete(a)
        except (OSError, http.client.HTTPException):
            continue
        if r["statut"] != 200:
            continue
        etat, texte = "present", r["corps"].decode("utf-8", "replace")
        locs = [x.strip().replace("&amp;", "&") for x in re.findall(r"<loc>\s*([^<]+?)\s*</loc>", texte)]
        if "<sitemapindex" in texte:
            file.extend(locs)
        else:
            trouvees.update(nette(x) for x in locs)
    return trouvees, etat if not file else "partiel"


def relever(depart: str, max_pages: int = 15, delai: float = 0.5) -> dict:
    if "://" not in depart:
        depart = "https://" + depart
    premiere = requete(depart)
    u = urlsplit(premiere["url"])
    hote, origine = u.hostname, f"{u.scheme}://{u.netloc.rsplit('@', 1)[-1]}"
    local = hote in LOCAUX
    constats: list[dict] = []

    def noter(ident, constat, preuve, url):
        constats.append({"id": ident, "constat": constat, "preuve": preuve, "url": url, "etat": "observé"})

    robots, info_robots = lire_robots(origine)
    if info_robots["etat"] == "injoignable":
        noter("ROBOTS-INJOIGNABLE", "robots.txt injoignable : parcours arrêté par prudence", info_robots["detail"], origine + "/robots.txt")
    plan, etat_plan = lire_sitemap(info_robots["sitemaps"] or [origine + "/sitemap.xml"], hote)
    if etat_plan == "absent":
        noter("SEO-SITEMAP", "Plan de site introuvable", "robots.txt et /sitemap.xml", origine)

    # parcours en largeur : la profondeur est le nombre de clics depuis la page de départ
    pages, liens_vers, ecartes = {}, {}, {"robots": 0, "action": 0, "parametres": 0}
    ext_tiers: set[str] = set()
    file, vues = deque([(premiere["url"], 0)]), {nette(premiere["url"])}
    while file and len(pages) < max_pages:
        url, prof = file.popleft()
        if not robots.can_fetch(AGENT, url):
            ecartes["robots"] += 1
            continue
        try:
            if pages:
                time.sleep(delai)
            rep = premiere if url == premiere["url"] else requete(url)
        except (OSError, http.client.HTTPException) as e:
            noter("HTTP-ECHEC", "Page impossible à lire", type(e).__name__, nette(url))
            pages[nette(url)] = {"statut": None, "profondeur": prof}
            continue
        cle = nette(url)
        pages[cle] = {"statut": rep["statut"], "profondeur": prof, "octets_html": len(rep["corps"])}
        if rep["statut"] >= 400:
            noter("HTTP-ERREUR", "Lien interne vers une page en erreur", f"{rep['statut']}, depuis {liens_vers.get(cle, 'départ')}", cle)
            continue
        if urlsplit(rep["url"]).hostname != hote or "html" not in rep["entetes"].get("content-type", "html"):
            continue
        p = Page()
        p.feed(rep["corps"].decode("utf-8", "replace"))
        vues.add(nette(rep["url"]))
        pages[cle].update(titre=re.sub(r"\s+", " ", p.title).strip()[:120], elements_html=p.noeuds,
                          noindex="noindex" in p.robots, arrivee=nette(rep["url"]))
        for ident, constat, preuve in constats_page(url, rep, p):
            noter(ident, constat, preuve, cle)
        ext_tiers |= tiers(rep["url"], p)
        base = urljoin(rep["url"], p.base) if p.base else rep["url"]
        for h in p.liens:
            v = urlsplit(urljoin(base, h))
            if v.scheme not in ("http", "https") or v.hostname != hote or FICHIERS.search(v.path):
                continue
            n = nette(urlunsplit(v))
            liens_vers.setdefault(n, cle)
            if v.query and n in vues:
                ecartes["parametres"] += 1
            elif ACTIONS.search(v.path + "?" + v.query):
                ecartes["action"] += 1
            elif n not in vues:
                vues.add(n)
                file.append((n, prof + 1))  # sans paramètres : pas de boucle dans les filtres

    complet = not file and info_robots["etat"] != "injoignable"
    titres: dict[str, list[str]] = {}
    for k, v in pages.items():
        if v.get("titre"):
            titres.setdefault(v["titre"], []).append(k)
    for t, ou in titres.items():
        if len({pages[k]["arrivee"] for k in ou}) > 1:
            noter("SEO-TITRE-DOUBLE", "Même titre sur plusieurs pages", f"« {t} » : {len(ou)} pages", ou[0])
    for k in sorted(k for k in plan if pages.get(k, {}).get("noindex")):
        noter("SEO-PLAN-NOINDEX", "Page du plan de site exclue des moteurs", "noindex et présente dans le sitemap", k)
    if complet and plan:
        for k in sorted(plan - set(liens_vers) - vues)[:20]:
            noter("STRUCT-ORPHELINE", "Page du plan de site sans lien interne trouvé", "HTML seulement, un lien JavaScript échappe au relevé", k)

    e = premiere["entetes"]
    securite = {"https": u.scheme == "https"}
    if u.scheme == "https":
        securite["certificat"] = certificat(hote, u.port or 443)
        s = securite["certificat"]
        if s.get("valide") and s["jours_restants"] < 21:
            noter("TLS-EXPIRATION", "Certificat bientôt expiré", f"{s['jours_restants']} jours", origine)
        if "strict-transport-security" not in e:
            noter("TLS-HSTS", "HSTS absent", "en-tête non reçu en HTTPS", origine)
        if not u.port:
            try:
                r = requete(f"http://{hote}/")
                if not r["url"].startswith("https://"):
                    noter("TLS-REDIRECTION", "La version HTTP ne mène pas à HTTPS", nette(r["url"]), f"http://{hote}/")
            except (OSError, http.client.HTTPException) as x:
                securite["http"] = f"non joignable ({type(x).__name__})"
    elif not local:
        noter("TLS-ABSENT", "Site servi sans HTTPS", origine, origine)
    csp = e.get("content-security-policy", "")
    for ident, nom, ok in (("SEC-CSP", "Content-Security-Policy", bool(csp)),
                           ("SEC-NOSNIFF", "X-Content-Type-Options: nosniff", "nosniff" in e.get("x-content-type-options", "").lower()),
                           ("SEC-CADRE", "Protection contre l'affichage dans un cadre", "x-frame-options" in e or "frame-ancestors" in csp),
                           ("SEC-REFERRER", "Referrer-Policy", "referrer-policy" in e)):
        if not ok:
            noter(ident, "En-tête de protection absent", nom, origine)
    try:
        r = requete(origine + "/page-inexistante-releve-site")
        if r["statut"] not in (404, 410):
            noter("HTTP-404", "Une adresse inexistante ne répond pas 404", str(r["statut"]), origine)
    except (OSError, http.client.HTTPException):
        pass

    return {"outil": AGENT, "date": datetime.now(timezone.utc).isoformat(timespec="seconds"), "depart": nette(depart),
            "origine": origine, "parcours": {"pages_lues": len(pages), "limite": max_pages, "complet": complet, "ecartes": ecartes},
            "robots": info_robots["etat"], "plan_de_site": {"etat": etat_plan, "adresses": len(plan)}, "securite": securite,
            "domaines_tiers": sorted(ext_tiers), "pages": pages, "constats": constats, "non_verifie": NON_VERIFIE}


def comparer(avant: dict, apres: dict) -> dict:
    """Une page non relue ne compte jamais comme corrigée."""
    cle = lambda c: (c["id"], c["url"])
    a, b = {cle(c): c for c in avant["constats"]}, {cle(c): c for c in apres["constats"]}
    relues = set(apres["pages"]) | {apres["origine"], apres["origine"] + "/robots.txt"}
    partis = [k for k in a if k not in b]
    return {"corriges": [a[k] for k in partis if k[1] in relues], "non_relus": [a[k] for k in partis if k[1] not in relues],
            "nouveaux": [b[k] for k in b if k not in a], "inchanges": len(set(a) & set(b))}


def markdown(r: dict) -> str:
    sur = lambda s: str(s).replace("|", "\\|").replace("\n", " ").replace("<", "&lt;").replace("`", "'")
    p = r["parcours"]
    o = [f"# Relevé de {r['origine']}", "", f"{r['date']} · {p['pages_lues']} page(s) lue(s), limite {p['limite']}, parcours {'complet' if p['complet'] else 'partiel'}.",
         "", "Des faits observés dans le HTML et les en-têtes. La gravité reste à décider selon le projet.", ""]
    groupes: dict[str, list[dict]] = {}
    for c in r["constats"]:
        groupes.setdefault(c["id"], []).append(c)
    o += ["| Contrôle | Constat | Pages | Exemple et preuve |", "| --- | --- | --- | --- |"]
    o += [f"| `{k}` | {sur(v[0]['constat'])} | {len(v)} | {sur(v[0]['url'])} : {sur(v[0]['preuve'])} |" for k, v in groupes.items()]
    o += ["", f"Domaines tiers appelés par le HTML : {', '.join(map(sur, r['domaines_tiers'])) or 'aucun'}.", "", "## Non vérifié", ""]
    o += [f"- {x}" for x in r["non_verifie"]]
    if "comparaison" in r:
        d = r["comparaison"]
        o += ["", "## Depuis le relevé précédent", "", f"Corrigés : {len(d['corriges'])}. Nouveaux : {len(d['nouveaux'])}. Inchangés : {d['inchanges']}. Pages non relues : {len(d['non_relus'])}."]
        o += [f"- Nouveau : `{c['id']}` {sur(c['url'])}" for c in d["nouveaux"]]
    return "\n".join(o) + "\n"


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("url")
    ap.add_argument("--pages", type=int, default=15, help="1 à 50 (défaut 15)")
    ap.add_argument("--delai", type=float, default=0.5, help="secondes entre deux pages (défaut 0,5)")
    ap.add_argument("--json", type=Path)
    ap.add_argument("--md", type=Path)
    ap.add_argument("--comparer", type=Path, help="relevé JSON précédent")
    a = ap.parse_args(argv)
    try:
        r = relever(a.url, max(1, min(50, a.pages)), max(0.0, a.delai))
    except (OSError, http.client.HTTPException) as e:
        raison = getattr(e, "verify_message", "") or str(e) or type(e).__name__
        if isinstance(e, ssl.SSLCertVerificationError):
            raison += " ; certificat refusé par cet ordinateur : ouvrir le site dans un navigateur avant d'accuser le site"
        print(f"Non fait : site impossible à lire ({raison}).", file=sys.stderr)
        return 2
    if a.comparer:
        r["comparaison"] = comparer(json.loads(a.comparer.read_text(encoding="utf-8")), r)
    if a.json:
        a.json.write_text(json.dumps(r, ensure_ascii=False, indent=2), encoding="utf-8")
    texte = markdown(r)
    if a.md:
        a.md.write_text(texte, encoding="utf-8")
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    print(texte)
    return 0


if __name__ == "__main__":
    sys.exit(main())
