#!/usr/bin/env bash
set -euo pipefail
export PATH=/usr/local/bin:$PATH
cd "$(dirname "$0")/../../.."
de=private/scenes/k126-long
en=private/scenes/k126-en-long
node "$de/script.mjs"
node "$en/script.mjs"
for file in "$de/lines.json" "$en/lines.json"; do
  for source in "$de/staging.mjs" "$de/text.mjs" "$de/script.mjs" "$en/script.mjs" private/films-b2c1/{de,en}/k126.md; do
    if [[ "$source" -nt "$file" ]]; then echo "Outdated build: $file predates $source" >&2; exit 1; fi
  done
done
node "$de/audit.mjs"
node "$de/overlaps.mjs"
