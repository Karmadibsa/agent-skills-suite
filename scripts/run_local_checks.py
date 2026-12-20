#!/usr/bin/env python3
"""Commande unique de contrôle local.

  python scripts/run_local_checks.py            # rapide (secondes, sans navigateur)
  python scripts/run_local_checks.py --full     # + tests de fumée navigateur (Playwright)
  python scripts/run_local_checks.py --params socle/site.params.json   # + contrôle légal du site réel
  python scripts/run_local_checks.py --list     # affiche les étapes sans rien lancer

Chaque étape est marquée Exécuté, ÉCHEC ou Non fait (outil ou script absent). Code 1 si une étape échoue.
"""
import argparse, shutil, subprocess, sys, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PY = sys.executable


def etapes(a):
    e = [("Tests du contrôle légal", [PY, "scripts/test_check_legal.py"], "python"),
         ("Tests du contrôle des lots", [PY, "scripts/test_check_lots.py"], "python"),
         ("Tests du suivi des portes", [PY, "scripts/test_porte.py"], "python"),
         ("Lots d'exemple (orchestrateur)", [PY, "scripts/check_lots.py", "skills/orchestrateur/assets/exemple-boutique-jeux/lots"], "python"),
         ("Paramètres légaux d'exemple", [PY, "scripts/check_legal.py", "socle/site.params.example.json", "--exemple"], "python"),
         ("Skills (strict)", [PY, "scripts/check_skills.py", "--strict"], "python"),
         ("Cas d'évaluation", [PY, "scripts/check_evals.py", "--couverture"], "python"),
         ("Bibliothèque de composants", [PY, "scripts/check_components.py"], "python"),
         ("Syntaxe JS du site", [PY, "-c", "import subprocess,sys,pathlib;fs=[str(p) for p in pathlib.Path('website').rglob('*.js')];sys.exit(max([subprocess.call(['node','--check',f]) for f in fs]+[0]))"], "node")]
    if a.params:
        e.append(("Contrôle légal du site", [PY, "scripts/check_legal.py", a.params, "--site-dir", "website"], "python"))
    if a.full:
        e += [("Test de fumée navigateur", ["node", "scripts/smoke_site.mjs"], "node"),
              ("Parcours catalogue", ["node", "scripts/test_catalog_journey.mjs"], "node")]
    return e


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--full", action="store_true"); ap.add_argument("--params"); ap.add_argument("--list", action="store_true")
    a = ap.parse_args(argv)
    bilan = []
    for nom, cmd, outil in etapes(a):
        script = next((c for c in cmd if c.startswith("scripts/")), None)
        if a.list:
            print(" ".join(cmd)); continue
        if shutil.which(outil) is None or (script and not (ROOT / script).exists()):
            bilan.append((nom, "Non fait", "outil ou script absent")); continue
        t = time.time()
        r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
        ok = r.returncode == 0
        bilan.append((nom, "Exécuté" if ok else "ÉCHEC", f"{time.time()-t:.1f} s"))
        if not ok: print(f"--- {nom} ---\n{(r.stdout + r.stderr)[-1500:]}")
    for n, s, d in bilan: print(f"{s:8} {n} ({d})")
    return 1 if any(s == "ÉCHEC" for _, s, _ in bilan) else 0


if __name__ == "__main__":
    sys.exit(main())
