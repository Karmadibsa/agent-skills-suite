#!/usr/bin/env python3
"""Commande unique de contrôle local.

  python scripts/run_local_checks.py            # rapide hors-ligne (sans navigateur)
  python scripts/run_local_checks.py --full     # + suite Playwright locale complète
  python scripts/run_local_checks.py --params socle/site.params.json   # + contrôle légal du site réel
  python scripts/run_local_checks.py --full --jobs 4   # quatre contrôles à la fois, plus rapide
  python scripts/run_local_checks.py --list     # affiche les étapes sans rien lancer

Chaque étape est marquée Exécuté, ÉCHEC ou Non fait (outil ou script absent). Code 1 si une étape échoue.
"""
import argparse, shutil, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PY = sys.executable


def etapes(a):
    e = [
        ("Tests du contrôle légal", [PY, "scripts/test_check_legal.py"], "python"),
        ("Tests du contrôle des lots", [PY, "scripts/test_check_lots.py"], "python"),
        ("Tests du relevé de site par adresse", [PY, "scripts/test_audit_url.py"], "python"),
        ("Tests des squelettes de sites", [PY, "scripts/test_squelettes.py"], "python"),
        ("Tests du suivi des portes", [PY, "scripts/test_porte.py"], "python"),
        ("Tests du blocage des mises en ligne", [PY, "scripts/test_hook_deploiement.py"], "python"),
        ("Tests de la confirmation des décisions", [PY, "scripts/test_hook_validation.py"], "python"),
        ("Tests du blocage des clés et fichiers privés", [PY, "scripts/test_hook_envoi.py", "Envoi"], "python"),
        ("Tests du même blocage dans Git", [PY, "scripts/test_hook_envoi.py", "DansGit"], "python"),
        ("Plugin (fichiers et version)", [PY, "scripts/check_plugin.py"], "python"),
        ("Tests du plugin", [PY, "scripts/test_plugin.py"], "python"),
        ("Tests du contrôle des workflows GitHub", [PY, "scripts/test_check_actions.py"], "python"),
        ("Workflows GitHub (actions figées, commandes)", [PY, "scripts/check_actions.py"], "python"),
        ("Lots d'exemple (orchestrateur)", [PY, "scripts/check_lots.py", "skills/orchestrateur/assets/exemple-boutique-jeux/lots"], "python"),
        ("Paramètres légaux d'exemple", [PY, "scripts/check_legal.py", "socle/site.params.example.json", "--exemple"], "python"),
        ("Tests du vérificateur de skills", [PY, "scripts/test_check_skills.py"], "python"),
        ("Pilote de reprise et contrats", [PY, "scripts/test_check_reprise.py"], "python"),
        ("Couverture des parcours UI", [PY, "scripts/test_check_coverage.py"], "python"),
        ("Skills (strict)", [PY, "scripts/check_skills.py", "--strict"], "python"),
        ("Tests du format d'évaluation", [PY, "scripts/test_check_evals.py"], "python"),
        ("Cas d'évaluation", [PY, "scripts/check_evals.py", "--couverture"], "python"),
        ("Recherche par usage (isolée)", [PY, "scripts/test_check_selection.py"], "python"),
        ("Tests composants", [PY, "scripts/test_check_components.py"], "python"),
        ("Bibliothèque de composants", [PY, "scripts/check_components.py"], "python"),
        ("Tests briques", [PY, "scripts/test_check_briques.py"], "python"),
        ("Catalogue briques", [PY, "scripts/check_briques.py"], "python"),
        ("Tests catalogue graphiques", [PY, "scripts/test_check_graphiques.py"], "python"),
        ("Catalogue graphiques", [PY, "scripts/check_graphiques.py"], "python"),
        ("Listes du site à jour", [PY, "scripts/build_site.py"], "node"),
        ("Cohérence compteurs (skills/composants/connaissances)", [PY, "scripts/check_counts.py"], "python"),
        ("Durées et délais CSS (motion)", ["node", "--test", "scripts/test_motion_times.mjs"], "node"),
        ("Obstacles d'usage dans le balisage (K31 à K36)", ["node", "--test", "scripts/test_code_check.mjs"], "node"),
        ("Sécurité module retours (#240)", ["node", "--test", "scripts/test_feedback_security.mjs"], "node"),
        ("Syntaxe JS du site", [PY, "-c", "import subprocess,sys,pathlib;from concurrent.futures import ThreadPoolExecutor as T;fs=[str(p) for p in pathlib.Path('website').rglob('*.js')];sys.exit(max(list(T(4).map(lambda f:subprocess.call(['node','--check',f]),fs))+[0]))"], "node"),
    ]
    if a.params:
        e.append(("Contrôle légal du site", [PY, "scripts/check_legal.py", a.params, "--site-dir", "website"], "python"))
    if a.full:
        e += [
            ("Détecteur visuel (navigateur)", ["node", "--test", "scripts/test_slop_check.mjs"], "node"),
            ("Recette des cookies (navigateur)", ["node", "--test", "scripts/test_recette_cookies.mjs"], "node"),
            ("Pilote de reprise (navigateur)", ["node", "scripts/test_reprise.mjs"], "node"),
            ("Exemples locaux (navigateur)", ["node", "scripts/test_exemples.mjs"], "node"),
            ("Studio composants (navigateur)", ["node", "scripts/test_component_studio.mjs"], "node"),
            ("Réglages des composants (navigateur)", ["node", "scripts/test_reglages.mjs"], "node"),
            ("Fausses commandes des démos (navigateur)", ["node", "scripts/test_vivant.mjs"], "node"),
            ("Test de fumée navigateur", ["node", "scripts/smoke_site.mjs"], "node"),
            ("Parcours connaissances & pont", ["node", "scripts/smoke_site.mjs", "--knowledge"], "node"),
            ("Parcours composants interactifs", ["node", "scripts/smoke_site.mjs", "--flows"], "node"),
            ("Parcours graphiques (25)", ["node", "scripts/smoke_site.mjs", "--charts"], "node"),
        ]
    return e


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--full", action="store_true")
    ap.add_argument("--params")
    ap.add_argument("--list", action="store_true")
    ap.add_argument("--jobs", type=int, default=1, help="contrôles lancés en même temps (défaut 1)")
    a = ap.parse_args(argv)
    if a.list:
        for _, cmd, _ in etapes(a):
            print(" ".join(cmd))
        return 0

    def jouer(etape):
        nom, cmd, outil = etape
        script = next((c for c in cmd if c.startswith("scripts/")), None)
        if shutil.which(outil) is None or (script and not (ROOT / script).exists()):
            return nom, "Non fait", "outil ou script absent", ""
        t = time.time()
        r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace")
        ok = r.returncode == 0
        return nom, "Exécuté" if ok else "ÉCHEC", f"{time.time()-t:.1f} s", "" if ok else (r.stdout + r.stderr)[-1500:]

    with ThreadPoolExecutor(max_workers=max(1, a.jobs)) as pool:
        bilan = list(pool.map(jouer, etapes(a)))
    for n, _, _, sortie in bilan:
        if sortie:
            print(f"--- {n} ---\n{sortie}")
    for n, s, d, _ in bilan:
        print(f"{s:8} {n} ({d})")
    return 1 if any(s == "ÉCHEC" for _, s, _, _ in bilan) else 0


if __name__ == "__main__":
    sys.exit(main())
