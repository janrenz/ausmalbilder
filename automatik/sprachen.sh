#!/usr/bin/env bash
# Codes aller Übersetzungen (ohne Deutsch), abgeleitet aus den Dateien i18n/<code>.mjs. Neue Sprachen zählen so von selbst mit.
set -euo pipefail
cd "$(dirname "$0")/.."
for f in i18n/[a-z][a-z].mjs; do
  code=$(basename "$f" .mjs)
  [ "$code" = de ] || echo "$code"
done
