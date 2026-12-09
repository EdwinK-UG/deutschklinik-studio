#!/bin/zsh
# All eight final captures at normal speed. Refuses an out-of-date build; repeats a capture that misses a line or a character.
export PATH=/opt/homebrew/bin:$PATH
cd /Users/edwin/woerterbuch
A=.local/scenes/k86-long B=.local/scenes/k86-en-long N=final4
for f in $A/lines.json $B/lines.json; do for s in $A/staging.mjs $A/build-packs.py $A/script.mjs $B/script.mjs grammatik/buehne/sets/garten.js; do
 [[ $f -nt $s ]] || { echo "OUT OF DATE: $f is not newer than $s"; exit 1; }
done; done
node --no-warnings $A/overlaps.mjs | tail -1
sums() { shasum $A/staging.mjs $A/build-packs.py $A/script.mjs $B/script.mjs $A/lines.json $B/lines.json grammatik/buehne/sets/garten.js assets/scene/sets/garten.json }
sums > $A/final-sums.txt; cat $A/final-sums.txt
for job in "de --phone 320x640" "de --phone 390x844" "de --size 844x390" "de --size 1280x800" "en --phone 320x640" "en --phone 390x844" "en --size 844x390" "en --size 1280x800"; do
 p=(${=job}); out=$A; [[ $p[1] == en ]] && out=$B
 for try in 1 2 3 4; do
  $A/capture-review.sh $p[1] $p[2] $p[3] $N-$p[3] 1
  n=$(ls $out/$N-$p[3]/frames | wc -l | tr -d ' '); if [[ $n == 50 ]] && ! grep -q 'NOT LOADED\|characters missing' $out/$N-$p[3].log; then break; fi
  echo "REPEAT: $p[1] $p[3] had $n frames or missing characters"; cp $out/$N-$p[3].log $out/$N-$p[3].failed$try.log; [[ $try != 4 ]] && { mv $out/$N-$p[3] $out/$N-$p[3]-failed$try; sleep 5 }
 done
 sleep 5
done
sums | diff - $A/final-sums.txt > /dev/null && echo "film unchanged during the captures" || echo "FILM CHANGED DURING THE CAPTURES"
echo ALL-DONE
