#!/bin/zsh
# All eight captures. usage: capture-final.sh <name> <speed>. Refuses an out-of-date build; repeats a capture that misses a line or a character.
export PATH=/usr/local/bin:/opt/homebrew/bin:$PATH
cd /Users/edwin/woerterbuch
A=.local/scenes/k87-long B=.local/scenes/k87-en-long N=${1:-final1} SPEED=${2:-1}
for f in $A/lines.json $B/lines.json; do for s in $A/staging.mjs $A/script.mjs $B/script.mjs grammatik/buehne/sets/bahnhof.js; do
 [[ $f -nt $s ]] || { echo "OUT OF DATE: $f is not newer than $s"; exit 1; }
done; done
node --no-warnings $A/overlaps.mjs 2>/dev/null | tail -1
sums() { shasum $A/staging.mjs $A/script.mjs $B/script.mjs $A/lines.json $B/lines.json grammatik/buehne/sets/bahnhof.js assets/scene/sets/bahnhof.json assets/scene/sets/bahnhof/* assets/scene/tiere.json assets/scene/tiere/thing-kupplung.webp grammatik/buehne/{stage,szene,figuren,tafel,regie,requisiten,platz}.js }
sums > $A/$N-sums.txt
for job in "de --phone 320x640" "de --phone 390x844" "de --size 844x390" "de --size 1280x800" "en --phone 320x640" "en --phone 390x844" "en --size 844x390" "en --size 1280x800"; do
 p=(${=job}); out=$A; [[ $p[1] == en ]] && out=$B
 for try in 1 2 3; do
  $A/capture-review.sh $p[1] $p[2] $p[3] $N-$p[3] $SPEED
  n=$(python3 -c "import json,sys;print(len({f['line'] for f in json.load(open('$out/$N-$p[3]/report.json'))}))" 2>/dev/null); if [[ $n == 41 ]] && ! grep -q 'NOT LOADED\|characters missing' $out/$N-$p[3].log; then break; fi
  echo "REPEAT: $p[1] $p[3] had $n different lines or missing characters"; cp $out/$N-$p[3].log $out/$N-$p[3].failed$try.log; [[ $try != 3 ]] && { mv $out/$N-$p[3] $out/$N-$p[3]-failed$try; sleep 5 }
 done
 sleep 5
done
sums | diff - $A/$N-sums.txt > /dev/null && echo "film unchanged during the captures" || echo "FILM CHANGED DURING THE CAPTURES"
python3 $A/buttons.py $A/$N-320x640 $A/$N-390x844 $A/$N-844x390 $A/$N-1280x800 $B/$N-320x640 $B/$N-390x844 $B/$N-844x390 $B/$N-1280x800 > $A/$N-buttons.log
for t in k87-long k87-en-long; do node --no-warnings $A/boards.mjs $t .local/scenes/$t/$N-{320x640,390x844,1280x800} 2>/dev/null; done > $A/$N-boards.log
echo ALL-DONE
