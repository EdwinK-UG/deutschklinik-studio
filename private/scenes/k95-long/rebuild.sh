#!/bin/zsh
set -e
export PATH=/usr/local/bin:$PATH
cd /Users/edwin/woerterbuch
A=.local/scenes/k95-long B=.local/scenes/k95-en-long
node --no-warnings $A/script.mjs
node --no-warnings $B/script.mjs
for f in $A/lines.json $B/lines.json; do for s in $A/staging.mjs $A/script.mjs $B/script.mjs grammatik/buehne/sets/keller.js; do
 [[ $f -nt $s ]] || { echo "OUT OF DATE: $f is not newer than $s"; exit 1; }
done; done
node $A/audit.mjs > $A/audit.log
node $A/overlaps.mjs
echo "rebuilt and audited"
