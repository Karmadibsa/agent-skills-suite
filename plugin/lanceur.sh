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
# Sans Python, seul ce qui peut publier est bloqué.
case "$entree" in
  *git*commit*|*git*push*|*deploy*|*--prod*)
    echo "Commande bloquée : Python 3.9 ou plus est introuvable, impossible de vérifier les clés secrètes et la mise en ligne. Expliquer au responsable qu'il faut installer Python. Ne pas contourner." >&2
    exit 2 ;;
esac
exit 0
