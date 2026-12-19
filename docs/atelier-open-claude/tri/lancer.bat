@echo off
rem Ouvre la page de tri des composants (serveur local, visible seulement depuis ce PC).
rem Les choix sont enregistres dans decisions.json, dans ce dossier.
cd /d "%~dp0"
start "" "http://127.0.0.1:8095/docs/atelier-open-claude/tri/index.html"
python serveur.py
