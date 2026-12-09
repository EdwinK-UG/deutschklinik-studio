#!/bin/zsh
# Rebuild film 86 without new recordings. Stops at the first error, and fails if a lines.json is older than its sources.
set -e
export PATH=/opt/homebrew/bin:$PATH
cd /Users/edwin/woerterbuch
A=.local/scenes/k86-long B=.local/scenes/k86-en-long
python3 $A/build-packs.py
node --no-warnings $A/script.mjs
node --no-warnings $B/script.mjs
for f in $A/lines.json $B/lines.json; do for s in $A/staging.mjs $A/build-packs.py $A/script.mjs $B/script.mjs grammatik/buehne/sets/garten.js; do
 [[ $f -nt $s ]] || { echo "OUT OF DATE: $f is not newer than $s"; exit 1; }
done; done
node $A/audit.mjs > $A/audit.log
echo "rebuilt and audited"
