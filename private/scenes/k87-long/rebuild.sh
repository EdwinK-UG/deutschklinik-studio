#!/bin/zsh
# Rebuild film 87 without new recordings. Stops at the first error, and fails if a lines.json is older than its sources.
set -e
export PATH=/usr/local/bin:/opt/homebrew/bin:$PATH
cd /Users/edwin/woerterbuch
A=.local/scenes/k87-long B=.local/scenes/k87-en-long
node --no-warnings $A/script.mjs
node --no-warnings $B/script.mjs
for f in $A/lines.json $B/lines.json; do for s in $A/staging.mjs $A/script.mjs $B/script.mjs grammatik/buehne/sets/bahnhof.js; do
 [[ $f -nt $s ]] || { echo "OUT OF DATE: $f is not newer than $s"; exit 1; }
done; done
node $A/audit.mjs > $A/audit.log
node $A/overlaps.mjs
echo "rebuilt and audited"
