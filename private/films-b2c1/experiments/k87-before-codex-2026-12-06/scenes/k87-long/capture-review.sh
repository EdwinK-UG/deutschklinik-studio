#!/bin/zsh
# usage: capture-review.sh <lang> <flag> <WxH> <folder name> [speed]   one capture, under the shared Chrome lock
export PATH=/usr/local/bin:/opt/homebrew/bin:$PATH
cd /Users/edwin/woerterbuch
lang=$1 flag=$2 dims=$3 name=$4 speed=${5:-1}
tag=k87-long; [[ $lang == en ]] && tag=k87-en-long
out=.local/scenes/$tag/$name
(
 until mkdir /tmp/dk-chrome.lock 2>/dev/null; do sleep 10; done
 trap 'rmdir /tmp/dk-chrome.lock' EXIT
 trap 'exit 1' INT TERM HUP
 # the characters' player comes from two outside servers; this Mac's connection drops now and then
 until curl --fail --silent -m 15 -o /dev/null https://cdn.jsdelivr.net/npm/@rive-app/canvas@2.49.0/rive.js && curl --fail --silent -m 15 -o /dev/null https://unpkg.com/@rive-app/canvas@2.49.0/rive.wasm; do echo "waiting for the internet"; sleep 10; done
 curl --fail --silent -o /dev/null http://127.0.0.1:8798/grammatik/konnektoren/index.html || { echo "preview server not running"; exit 1; }
 node tools/scene-frames.cjs "http://127.0.0.1:8798/grammatik/konnektoren/index.html?local&lang=$lang" $out $flag $dims --speed $speed
) > $out.log 2>&1
echo "$lang $dims exit $?"; tail -2 $out.log; grep -c waiting $out.log
