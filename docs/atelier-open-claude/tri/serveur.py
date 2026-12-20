"""Serveur local de la page de tri (visible seulement depuis ce PC).

Sert la racine du dépôt (pour les démos de la suite de skills) et enregistre
les décisions dans tri/decisions.json à chaque changement.
Lancement : python serveur.py  (ou double-clic sur lancer.bat)
"""
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ICI = Path(__file__).resolve().parent
RACINE = ICI.parent.parent.parent  # racine du dépôt
FICHIER = ICI / "decisions.json"
PORT = 8095


class Gestionnaire(SimpleHTTPRequestHandler):
    def _json(self, code, corps):
        data = json.dumps(corps, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if self.path == "/api/decisions":
            contenu = json.loads(FICHIER.read_text(encoding="utf-8")) if FICHIER.exists() else {}
            return self._json(200, contenu)
        return super().do_GET()

    def do_POST(self):
        if self.path != "/api/decisions":
            return self._json(404, {"erreur": "inconnu"})
        taille = int(self.headers.get("Content-Length", 0))
        if taille > 5_000_000:
            return self._json(413, {"erreur": "trop gros"})
        try:
            corps = json.loads(self.rfile.read(taille) or b"{}")
            if not isinstance(corps, dict):
                raise ValueError
        except ValueError:
            return self._json(400, {"erreur": "JSON invalide"})
        FICHIER.write_text(json.dumps(corps, ensure_ascii=False, indent=1), encoding="utf-8")
        return self._json(200, {"ok": True})

    def log_message(self, *args):
        pass


if __name__ == "__main__":
    serveur = ThreadingHTTPServer(("127.0.0.1", PORT), partial(Gestionnaire, directory=str(RACINE)))
    print(f"Page de tri : http://127.0.0.1:{PORT}/docs/atelier-open-claude/tri/index.html")
    serveur.serve_forever()
