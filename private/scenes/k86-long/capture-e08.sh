#!/bin/zsh
# After final4 only one English title changed (e08): recapture English chapter 2 at all four sizes, at normal speed.
export PATH=/opt/homebrew/bin:$PATH
cd /Users/edwin/woerterbuch
(
 until mkdir /tmp/dk-chrome.lock 2>/dev/null; do sleep 10; done
 trap 'rmdir /tmp/dk-chrome.lock' EXIT
 trap 'exit 1' INT TERM HUP
 for p in "--phone 320x640" "--phone 390x844" "--size 844x390" "--size 1280x800"; do
  q=(${=p})
  for try in 1 2 3 4; do
   until curl -sf -m 15 -o /dev/null https://cdn.jsdelivr.net/npm/@rive-app/canvas@2.49.0/rive.js && curl -sf -m 15 -o /dev/null https://unpkg.com/@rive-app/canvas@2.49.0/rive.wasm; do echo "waiting for the internet"; sleep 10; done
   node tools/scene-frames.cjs "http://127.0.0.1:8798/grammatik/satzklammer/index.html?local&lang=en" .local/scenes/k86-en-long/final4-e08-$q[2]-try$try $q[1] $q[2] --speed 1 --acts 1-1 && { echo "OK $q[2] try $try"; break; }
   echo "REPEAT $q[2]"
  done
 done
)
echo DONE
