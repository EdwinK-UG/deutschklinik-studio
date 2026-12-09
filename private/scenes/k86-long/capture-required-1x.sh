#!/bin/zsh
export PATH=/opt/homebrew/bin:$PATH
run_one() {
 local tag="$1" lang="$2" dims="$3" flag="$4"
 local out=".local/scenes/$tag/frames-final-$dims-20261130-0615"
 local logfile="$out.log"
 if test -e "$out"; then return 1; fi
 (
  until mkdir /tmp/dk-chrome.lock 2>/dev/null; do sleep 20; done
  trap 'rmdir /tmp/dk-chrome.lock' EXIT
  trap 'exit 1' INT TERM HUP
  python3 - "$out" <<'PY'
import os,json,datetime,sys,hashlib
from pathlib import Path
s=os.stat('/tmp/dk-chrome.lock')
print(json.dumps({'event':'lock-acquired','run':sys.argv[1],'utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'birth':s.st_birthtime,'mtimeNs':s.st_mtime_ns}),flush=True)
PY
  curl --fail --silent --show-error -o /dev/null http://127.0.0.1:8798/grammatik/satzklammer/index.html || exit 1
  node tools/scene-frames.cjs "http://127.0.0.1:8798/grammatik/satzklammer/index.html?local&lang=$lang" "$out" "$flag" "$dims" --speed 1
 ) > "$logfile" 2>&1
 local result=$?
 python3 - "$out" "$result" <<'PY'
import datetime,json,sys
print(json.dumps({'event':'run-ended','run':sys.argv[1],'exit':int(sys.argv[2]),'utc':datetime.datetime.now(datetime.timezone.utc).isoformat()}),flush=True)
PY
 if (( result != 0 )); then tail -8 "$logfile"; return $result; fi
 python3 .local/scenes/k86-long/verify-capture.py "$lang" "$out" || return $?
 # Give the other agents a chance; this wait occurs after releasing the lock.
 sleep 20
}
run_one k86-long de 320x640 --phone || exit $?
run_one k86-long de 390x844 --phone || exit $?
run_one k86-en-long en 390x844 --phone || exit $?
run_one k86-en-long en 844x390 --size || exit $?
run_one k86-en-long en 1280x800 --size || exit $?
