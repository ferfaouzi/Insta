#!/bin/sh
# Prépare le programme de la page Web. Usage : tools/page.sh <commit complet> <https://xxx.supabase.co> <production|test> [retrait]
set -e
echo "$1" | grep -qE '^[0-9a-f]{40}$' || { echo "Commit complet attendu"; exit 1; }
case "$2" in https://*.supabase.co) ;; *) echo "Adresse Supabase attendue"; exit 1;; esac
case "$3" in production) F=/functions/v1;; test) F=/functions/v1/api-test;; *) echo "production ou test"; exit 1;; esac
sed -e "s#__COMMIT__#$1#g" -e "s#__API__#$2#" -e "s#__FN__#$F#" -e "s#__STOP__#$4#" "$(dirname "$0")/page-worker.js" | sed '2d'
