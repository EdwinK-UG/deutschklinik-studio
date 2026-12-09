#!/bin/sh
# scratch (w-en-b2b-): expand draft, then run the b2a checker on a copy where ".}" ends a sentence
D=/Users/edwin/woerterbuch/.local/films-b2c1
node $D/en/w-en-b2b-expand.mjs $1 >/dev/null || exit 1
mkdir -p $D/en/w-en-b2b-tmp/en; cp $D/de/k$1.md $D/en/w-en-b2b-tmp/de.md 2>/dev/null
mkdir -p $D/en/w-en-b2b-tmp/de; cp $D/de/k$1.md $D/en/w-en-b2b-tmp/de/k$1.md
sed -E 's/([.?!])\} /}\1 /g' $D/en/k$1.md > $D/en/w-en-b2b-tmp/en/k$1.md
node $D/en/w-en-b2a-check.mjs $D/en/w-en-b2b-tmp/en/k$1.md
