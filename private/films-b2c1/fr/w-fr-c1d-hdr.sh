#!/bin/bash
# scratch (w-fr-c1d-): write the counts from w-fr-c1d-count.mjs into the header of each file
cd "$(dirname "$0")/.."
for f in "$@"; do
  read t n p r < <(node fr/w-fr-c1d-count.mjs "$f" | head -1 | sed -E 's/.*total ([0-9]+) \| narrateur ([0-9]+) \| personnages ([0-9]+) \| réactions ([0-9]+).*/\1 \2 \3 \4/')
  fmt() { if [ "$1" -ge 1000 ]; then echo "$(( $1 / 1000 )).$(printf %03d $(( $1 % 1000 )))"; else echo "$1"; fi; }
  perl -i -pe "s/Wörter: [0-9.]+ \(narrateur [0-9.]+, personnages [0-9.]+, sans les sous-titres ; réactions du Mitspielen [0-9.]+\)/Wörter: $(fmt $t) (narrateur $(fmt $n), personnages $(fmt $p), sans les sous-titres ; réactions du Mitspielen $(fmt $r))/" "$f"
  grep -o 'Wörter: [^)]*)' "$f"
done
