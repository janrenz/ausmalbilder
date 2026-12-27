#!/usr/bin/env bash
# Verwirft neue Bilder, damit gen.sh sie neu erzeugt: löscht src/bilder/<slug>.png, aber nie eines, das schon im Repo ist.
# Aufruf: automatik/verwerfen.sh <slug> [<slug> …]
cd "$(dirname "$0")/.." || exit 1
for s in "$@"; do
  [[ "$s" =~ ^[a-z0-9-]+$ ]] || { echo "ungültiger slug: $s"; exit 2; }
  f="src/bilder/$s.png"
  if git ls-tree --name-only origin/main -- "$f" | grep . >/dev/null; then echo "bestehendes Bild, bleibt: $s"; exit 1; fi
  rm -f "$f"; echo "verworfen: $s"
done
