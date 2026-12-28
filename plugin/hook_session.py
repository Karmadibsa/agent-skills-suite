#!/usr/bin/env python3
"""Hook du plugin (SessionStart) : surveille la protection contre les fuites installée dans Git.

Absente : demande à l'assistant de la proposer. Installée par une version plus ancienne du plugin : la met à jour, car
elle a déjà été acceptée. Refusée (git config suite.protection non) : ne dit rien. Ne bloque jamais l'ouverture.
"""
from __future__ import annotations

import contextlib
import io
import json
import os
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RACINE / "skills/start-here/assets/portes"))
import hook_envoi as h  # noqa: E402


def version(texte: str) -> tuple[int, ...]:
    return tuple(int(x) for x in texte.strip().split(".")) if texte.strip().replace(".", "").isdigit() else (0,)


def verifier(dossier: Path) -> str:
    """Message pour l'assistant, vide s'il n'y a rien à dire."""
    try:
        h.git(dossier, "rev-parse", "--show-toplevel")
    except h.GitMuet:
        return ""
    if h.git(dossier, "config", "--get", "suite.protection", codes=(0, 1)).strip().lower() in ("non", "false"):
        return ""
    script = (RACINE / "skills/start-here/assets/portes/hook_envoi.py").as_posix()
    if h.installe(dossier):
        marque = h.dossier_hooks(dossier) / "agent-skills/version"
        posee = marque.read_text(encoding="utf-8") if marque.is_file() else "0"
        if version(posee) >= version(h.version_suite()):
            return ""
        with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
            code = h.installer(dossier)
        return "" if code == 0 else "La protection contre les fuites de ce dépôt n'a pas pu être mise à jour : le signaler en une phrase."
    if h.git(dossier, "config", "--get", "core.hooksPath", codes=(0, 1)).strip() or any((h.dossier_hooks(dossier) / n).exists() for n in ("pre-commit", "pre-push")):
        return ""  # Husky ou autre : installation impossible sans toucher à l'existant
    return ("Ce dépôt Git n'a pas la protection contre l'envoi de clés secrètes et de fichiers privés hors de Claude Code. "
            "Avant le premier commit de cette session, proposer en une phrase simple de l'installer. "
            f"Si oui : python \"{script}\" --installer . — Si non : git config suite.protection non (la question ne reviendra plus).")


def main() -> int:
    try:
        entree = json.loads(sys.stdin.buffer.read().decode("utf-8-sig"))
        message = verifier(Path(entree.get("cwd") or os.getcwd()))
    except Exception:
        return 0
    if message:
        sys.stdout.reconfigure(encoding="utf-8")
        print(json.dumps({"hookSpecificOutput": {"hookEventName": "SessionStart", "additionalContext": message}}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
