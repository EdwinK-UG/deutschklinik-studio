#!/bin/sh
# scratch (w-fr-b2c-): fill the Wörter field of a French film header from the check script's counts
f=$1; out=$(node "$(dirname "$0")/w-fr-b2c-check.mjs" "$f" | head -1)
tot=$(echo "$out" | sed -E 's/.*total ([0-9]+).*/\1/'); er=$(echo "$out" | sed -E 's/.*narrateur ([0-9]+).*/\1/')
fi=$(echo "$out" | sed -E 's/.*personnages ([0-9]+).*/\1/'); re=$(echo "$out" | sed -E 's/.*réactions ([0-9]+).*/\1/')
fmt() { if [ "$1" -ge 1000 ]; then echo "$(($1/1000)).$(printf %03d $(($1%1000)))"; else echo "$1"; fi; }
perl -0pi -e "s/Wörter: [^\n]*?(\n)/Wörter: $(fmt $tot) (narrateur $(fmt $er), personnages $fi, sans les sous-titres ; réactions du Mitspielen $re)\1/" "$f"
grep -m1 -o 'Wörter: .*' "$f"; node "$(dirname "$0")/w-fr-b2c-check.mjs" "$f" | tail -n +2
