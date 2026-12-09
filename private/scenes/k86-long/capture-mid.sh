#!/bin/zsh
# usage: capture-review.sh <lang> <flag> <WxH> <folder name> [speed]   one capture, under the shared Chrome lock
export PATH=/opt/homebrew/bin:$PATH
cd /Users/edwin/woerterbuch
lang=$1 flag=$2 dims=$3 name=$4 speed=${5:-1}
tag=k86-long; [[ $lang == en ]] && tag=k86-en-long
out=.local/scenes/$tag/$name
(
 until mkdir /tmp/dk-chrome.lock 2>/dev/null; do sleep 10; done
 trap 'rmdir /tmp/dk-chrome.lock' EXIT
 trap 'exit 1' INT TERM HUP
 curl --fail --silent -o /dev/null http://127.0.0.1:8798/grammatik/satzklammer/index.html || { echo "preview server not running"; exit 1; }
 node tools/scene-frames.cjs "http://127.0.0.1:8798/grammatik/satzklammer/index.html?local&lang=$lang" $out $flag $dims --speed $speed --at ${AT:-0.9}
) > $out.log 2>&1
echo "$lang $dims exit $?"; tail -2 $out.log; grep -c waiting $out.log
