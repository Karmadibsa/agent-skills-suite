"""Petit serveur local de la vitrine : python scripts/servir.py [port]. File d'attente large, car la galerie ouvre beaucoup de démos à la fois."""
import functools, http.server, sys
from pathlib import Path


class Serveur(http.server.ThreadingHTTPServer):
    request_queue_size = 256
    allow_reuse_address = False


class Pages(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")  # toujours la dernière version des fichiers
        super().end_headers()

    def log_message(self, *a):
        pass


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
    racine = Path(__file__).resolve().parent.parent / "website"
    try:
        Serveur(("127.0.0.1", port), functools.partial(Pages, directory=str(racine))).serve_forever()
    except KeyboardInterrupt:
        pass
