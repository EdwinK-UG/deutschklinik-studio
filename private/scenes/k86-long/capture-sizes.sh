#!/bin/zsh
export PATH=/opt/homebrew/bin:$PATH
capture() {
 local tag="$1" lang="$2" name="$3" flag="$4" dims="$5"
 (
  until mkdir /tmp/dk-chrome.lock 2>/dev/null; do sleep 20; done
  trap 'rmdir /tmp/dk-chrome.lock 2>/dev/null' EXIT
  node tools/scene-frames.cjs "http://127.0.0.1:8798/grammatik/satzklammer/index.html?local&lang=$lang" ".local/scenes/$tag/$name" "$flag" "$dims" > ".local/scenes/$tag/$name.log" 2>&1
 )
 local result=$?
 tail -2 ".local/scenes/$tag/$name.log"
 if (( result != 0 )); then return $result; fi
 sleep 20
}
capture k86-long de frames-390 --phone 390x844 || exit $?
capture k86-long de frames-landscape --size 844x390 || exit $?
capture k86-long de frames-desktop --size 1280x800 || exit $?
capture k86-en-long en frames-phone --phone 320x640 || exit $?
capture k86-en-long en frames-390 --phone 390x844 || exit $?
capture k86-en-long en frames-landscape --size 844x390 || exit $?
capture k86-en-long en frames-desktop --size 1280x800 || exit $?
