#!/bin/sh
# Lance un hook du plugin avec le Python disponible (python, python3 ou py selon le système).
script="$(dirname "$0")/$1"
entree="$(cat)"
for p in python3 python py; do
  if command -v "$p" >/dev/null 2>&1 && "$p" -c "import sys; sys.exit(sys.version_info < (3, 9))" </dev/null >/dev/null 2>&1; then
    printf '%s' "$entree" | "$p" -B "$script"
    exit $?
  fi
done
[ "$1" = hook_suite.py ] || exit 0

# Sans Python : bloquer ce qui peut publier ou changer un accord.
bloquer() {
  echo "Commande bloquée : Python 3.9 ou plus est introuvable, impossible de vérifier les clés secrètes et la mise en ligne. Expliquer au responsable qu'il faut installer Python. Ne pas contourner." >&2
  exit 2
}
case "$entree" in
  *git*commit*|*git*push*|*deploy*|*publish*|*promote*|*--prod*|*.portes*|*prive.txt*) bloquer ;;
esac
# Projet suivi par étapes : une commande peut cacher une mise en ligne (npm run release, make, script). Tout ce qui s'exécute attend Python.
case "$entree" in *'"Bash"'*|*'"PowerShell"'*) ;; *) exit 0 ;; esac
d="$(pwd)"
while :; do
  [ -d "$d/.portes" ] && bloquer
  parent="$(dirname "$d")"
  [ "$parent" = "$d" ] && exit 0
  d="$parent"
done
