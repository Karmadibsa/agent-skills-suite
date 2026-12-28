#!/usr/bin/env python3
"""Vérifie le plugin : fichiers valides, même version partout, version décrite dans CHANGELOG.md.

Usage : python scripts/check_plugin.py
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def verifier(racine: Path) -> list[str]:
    erreurs, lus = [], {}
    for nom in (".claude-plugin/plugin.json", ".codex-plugin/plugin.json", ".claude-plugin/marketplace.json", "plugin/hooks.json"):
        try:
            lus[nom] = json.loads((racine / nom).read_text(encoding="utf-8"))
        except (OSError, ValueError) as e:
            erreurs.append(f"{nom} : illisible ({e})")
    if erreurs:
        return erreurs
    claude, codex, marche = (lus[n] for n in list(lus)[:3])
    v = str(claude.get("version"))
    if not re.fullmatch(r"\d+\.\d+\.\d+", v):
        erreurs.append(f"version « {v} » : attendu trois nombres, par exemple 1.2.0")
    if codex.get("version") != v:
        erreurs.append(f"version différente : Claude {v}, Codex {codex.get('version')}")
    if not claude.get("name") == codex.get("name") == marche["plugins"][0].get("name"):
        erreurs.append("le nom du plugin n'est pas le même dans les trois fichiers")
    if "version" in marche["plugins"][0]:
        erreurs.append("marketplace.json : ne pas répéter la version, plugin.json fait foi")
    journal = (racine / "CHANGELOG.md").read_text(encoding="utf-8")
    if not re.search(rf"^## {re.escape(v)}\b", journal, re.M):
        erreurs.append(f"CHANGELOG.md : pas de section « ## {v} » pour la version du plugin")
    nombre = len([d for d in (racine / "skills").iterdir() if (d / "SKILL.md").is_file()])
    for nom in (".claude-plugin/plugin.json", ".codex-plugin/plugin.json"):
        if f"{nombre} skills" not in lus[nom].get("description", ""):
            erreurs.append(f"{nom} : la description doit annoncer {nombre} skills")
    if "hooks" in codex:
        erreurs.append(".codex-plugin/plugin.json : les hooks sont faits pour Claude Code, ne pas les déclarer")
    for chemin in re.findall(r"\$\{CLAUDE_PLUGIN_ROOT\}/([\w./-]+)", json.dumps(lus["plugin/hooks.json"])):
        if not (racine / chemin).is_file():
            erreurs.append(f"plugin/hooks.json : {chemin} n'existe pas")
    for agent in sorted((racine / "agents").glob("*.md")):
        texte = agent.read_text(encoding="utf-8")
        outils = re.search(r"^tools: (.+)$", texte, re.M)
        if not outils or set(re.split(r",\s*", outils.group(1).strip())) - {"Read", "Grep", "Glob"}:
            erreurs.append(f"agents/{agent.name} : un relecteur n'a droit qu'à Read, Grep et Glob")
        if f"\nname: {agent.stem}\n" not in texte:
            erreurs.append(f"agents/{agent.name} : le champ name doit reprendre le nom du fichier")
        for chemin in re.findall(r"\$\{CLAUDE_PLUGIN_ROOT\}/([\w./-]+)", texte):
            if not (racine / chemin).is_file():
                erreurs.append(f"agents/{agent.name} : {chemin} n'existe pas")
    return erreurs


def en_attente(racine: Path) -> int:
    """Changements écrits mais pas encore publiés dans une version."""
    m = re.search(r"^## Non publié\n(.*?)(?=^## )", (racine / "CHANGELOG.md").read_text(encoding="utf-8"), re.M | re.S)
    return len(re.findall(r"^- ", m.group(1), re.M)) if m else 0


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    problemes = verifier(ROOT)
    for x in problemes:
        print("ERREUR", x)
    if not problemes:
        n = en_attente(ROOT)
        print("Plugin valide." + (f" {n} changement(s) non publiés : les utilisateurs du plugin dans Claude Code ne les ont pas encore." if n else ""))
    sys.exit(bool(problemes))
