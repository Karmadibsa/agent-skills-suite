"""Relève les 60 types de composants de https://component.gallery (noms, synonymes, exemples).

Écrit component-gallery.json dans ce dossier. À relancer seulement pour mettre à jour le relevé.
"""
import html
import json
import re
import time
import urllib.request
from pathlib import Path

ICI = Path(__file__).resolve().parent
BASE = "https://component.gallery"
ENTETES = {"User-Agent": "tri-composants/1.0 (usage personnel)"}


def lire(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=ENTETES), timeout=20) as r:
        return r.read().decode("utf-8", "ignore")


def texte(h):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", h))).strip()


index = lire(BASE + "/components/")
slugs = sorted(set(re.findall(r'href="/components/([a-z0-9-]+)/?"', index)))
types = []
for slug in slugs:
    page = lire(f"{BASE}/components/{slug}/")
    titre = texte(re.search(r"<h1[^>]*>(.*?)</h1>", page, re.S).group(1)) if "<h1" in page else slug
    desc = re.search(r'<meta name="description" content="([^"]*)"', page)
    desc = html.unescape(desc.group(1)) if desc else ""
    t = texte(page)
    alias = []
    i = t.find("Also known as:")
    if i >= 0:
        bout = t[i + len("Also known as:"):]
        if desc and desc[:30] in bout:
            bout = bout[: bout.find(desc[:30])]
        alias = [a.strip() for a in bout.split(",") if a.strip()][:12]
    liens = []
    for u in re.findall(r'href="(https?://[^"]+)"', page):
        if "component.gallery" not in u and u not in liens:
            liens.append(u)
    types.append({"slug": slug, "nom": titre, "alias": alias, "description": desc, "exemples": liens[:60]})
    time.sleep(0.4)

(ICI / "component-gallery.json").write_text(json.dumps(types, ensure_ascii=False, indent=1), encoding="utf-8")
print(len(types), "types relevés")
