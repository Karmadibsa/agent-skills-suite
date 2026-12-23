"""Tests du relevé de site par adresse, sur un faux site local. Usage : python scripts/test_audit_url.py"""
import contextlib
import io
import json
import sys
import tempfile
import threading
import unittest
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "skills/full-project-audit/assets"))
import audit_url as a  # noqa: E402

BON = '<html lang="fr"><head><title>{t}</title><meta name="description" content="d"><meta name="viewport" content="w"><link rel="canonical" href="{c}"></head><body><h1>x</h1>{b}</body></html>'
vus: list[str] = []


class Site(BaseHTTPRequestHandler):
    robots = "User-agent: *\nDisallow: /prive\n"
    corrige = False

    def log_message(self, *_):
        pass

    def do_GET(self):
        vus.append(self.path)
        h = f"http://127.0.0.1:{self.server.server_port}"
        chemin = self.path.split("?")[0]
        rep = {
            "/": (200, BON.format(t="Accueil", c="/", b='<a href="/a">a</a><a href="/prive/x">p</a><a href="/logout">q</a><a href="/casse">k</a><a href="/liste?tri=1&mail=x@y.fr">l</a><a href="https://ailleurs.example/">e</a><script src="https://tiers.example/t.js"></script>')),
            "/a": (200, BON.format(t="A", c="/a", b="ok") if self.corrige else "<html><body><img src=i.png><script src=/a.js></script></body></html>"),
            "/liste": (200, BON.format(t="Accueil", c="/", b='<a href="/liste?tri=2">2</a>')),
            "/robots.txt": (200, self.robots) if self.robots is not None else (503, ""),
            "/sitemap.xml": (200, f"<urlset><url><loc>{h}/</loc></url><url><loc>{h}/seule</loc></url></urlset>"),
        }.get(chemin)
        if chemin == "/vieux":
            self.send_response(301)
            self.send_header("Location", "/")
            self.end_headers()
            return
        code, corps = rep or (404, "absent")
        self.send_response(code)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        if chemin == "/":
            self.send_header("Set-Cookie", "session=SECRET123; Path=/; HttpOnly")
        self.end_headers()
        self.wfile.write(corps.encode())


class Releve(unittest.TestCase):
    def setUp(self):
        vus.clear()
        Site.robots, Site.corrige = "User-agent: *\nDisallow: /prive\n", False
        self.srv = ThreadingHTTPServer(("127.0.0.1", 0), Site)
        threading.Thread(target=self.srv.serve_forever, daemon=True).start()
        self.url = f"http://127.0.0.1:{self.srv.server_port}"

    def tearDown(self):
        self.srv.shutdown()
        self.srv.server_close()

    def ids(self, r, page=None):
        return {c["id"] for c in r["constats"] if page is None or c["url"] == self.url + page}

    def test_constats(self):
        r = a.relever(self.url, 15, 0)
        self.assertTrue(r["parcours"]["complet"])
        self.assertTrue({"SEO-TITRE", "SEO-DESCRIPTION", "STRUCT-H1", "A11Y-LANGUE", "MOBILE-VIEWPORT", "A11Y-ALT", "RENDU-JS"} <= self.ids(r, "/a"))
        self.assertIn("HTTP-ERREUR", self.ids(r, "/casse"))
        self.assertIn("SEO-CANONIQUE-AUTRE", self.ids(r, "/liste"))
        self.assertIn("SEO-TITRE-DOUBLE", self.ids(r))
        self.assertIn("STRUCT-ORPHELINE", self.ids(r, "/seule"))
        self.assertEqual(r["domaines_tiers"], ["tiers.example"])
        self.assertNotIn("TLS-ABSENT", self.ids(r))  # site local

    def test_prudence(self):
        r = a.relever(self.url, 15, 0)
        self.assertFalse(any(p.startswith(("/prive", "/logout")) for p in vus), vus)
        self.assertEqual((r["parcours"]["ecartes"]["robots"], r["parcours"]["ecartes"]["action"]), (1, 1))
        self.assertEqual(sum(p.startswith("/liste") for p in vus), 1)  # pas de boucle dans les filtres
        texte = json.dumps(r) + a.markdown(r)
        for prive in ("SECRET123", "x@y.fr"):
            self.assertNotIn(prive, texte)

    def test_limite_et_parcours_partiel(self):
        r = a.relever(self.url, 1, 0)
        self.assertEqual(r["parcours"]["pages_lues"], 1)
        self.assertFalse(r["parcours"]["complet"])
        self.assertNotIn("STRUCT-ORPHELINE", self.ids(r))  # rien à conclure sans tout lire

    def test_robots_injoignable(self):
        Site.robots = None
        r = a.relever(self.url, 15, 0)
        self.assertEqual(r["parcours"]["pages_lues"], 0)
        self.assertIn("ROBOTS-INJOIGNABLE", self.ids(r))

    def test_comparaison(self):
        avant = a.relever(self.url, 15, 0)
        Site.corrige = True
        d = a.comparer(avant, a.relever(self.url, 15, 0))
        self.assertIn("SEO-TITRE", {c["id"] for c in d["corriges"]})
        self.assertEqual(d["nouveaux"], [])
        court = a.comparer(avant, a.relever(self.url, 1, 0))
        self.assertNotIn(self.url + "/a", {c["url"] for c in court["corriges"]})  # non relue n'est pas corrigée
        self.assertIn(self.url + "/a", {c["url"] for c in court["non_relus"]})

    def test_redirection_et_cookie(self):
        r = a.requete(self.url + "/vieux")
        self.assertEqual((r["statut"], len(r["sauts"])), (200, 1))
        c = a.lire_cookie("__Host-s=abc; Secure; HttpOnly; SameSite=Lax; Path=/")
        self.assertEqual(c, {"nom": "__Host-s", "secure": True, "httponly": True, "samesite": "Lax", "persistant": False})
        self.assertEqual(a.nette("https://moi:mdp@ex.fr/p?cle=1#z"), "https://ex.fr/p")

    def test_contenu_mixte_et_noindex(self):
        p = a.Page()
        p.feed('<meta name="robots" content="NOINDEX"><img src="http://vieux.example/i.png" alt="" width="1" height="1">')
        rep = {"url": "https://ex.fr/", "sauts": [], "entetes": {}, "cookies": [a.lire_cookie("a=1")]}
        ids = {c[0]: c[2] for c in a.constats_page("https://ex.fr/", rep, p)}
        self.assertEqual(ids["TLS-MIXTE"], "vieux.example")
        self.assertIn("SEO-NOINDEX", ids)
        self.assertEqual(ids["COOKIE-ATTRIBUTS"], "a : sans Secure, HttpOnly, SameSite")

    def test_commande(self):
        with tempfile.TemporaryDirectory() as d, contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
            j, m = Path(d) / "r.json", Path(d) / "r.md"
            self.assertEqual(a.main([self.url, "--delai", "0", "--json", str(j), "--md", str(m)]), 0)
            self.assertIn("## Non vérifié", m.read_text(encoding="utf-8"))
            self.assertEqual(a.main([self.url, "--delai", "0", "--comparer", str(j)]), 0)
            self.assertEqual(a.main(["http://127.0.0.1:9", "--pages", "1"]), 2)


if __name__ == "__main__":
    unittest.main()
