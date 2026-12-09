#!/usr/bin/env bash
# Capture both finished films in the four studio review sizes.
set -euo pipefail
export PATH=/usr/local/bin:$PATH
cd "$(dirname "$0")/../../.."
out=${1:-/tmp/k126-review}
speed=${2:-3}
base=${DK_K126_QA_URL:-http://127.0.0.1:8798}
page="$base/grammatik/modalverben-perfekt/index.html"
mkdir -p "$out"
curl --silent --fail --output /dev/null "$page"
node private/scenes/k126-long/audit.mjs
node private/scenes/k126-long/overlaps.mjs

while ! mkdir /tmp/dk-chrome.lock 2>/dev/null; do sleep 5; done
trap 'rmdir /tmp/dk-chrome.lock' EXIT
trap 'exit 1' INT TERM HUP

sources=(private/scenes/k126-{long,en-long}/lines.json grammatik/modalverben-perfekt/{index.html,main.js})
snapshot=$(cksum "${sources[@]}")
for lang in de en; do
  for dimensions in 320x640 390x844 844x390 1280x800; do
    flag=--size
    case "$dimensions" in 320x640|390x844) flag=--phone ;; esac
    target="$out/$lang-$dimensions"
    node tools/scene-frames.cjs "$page?local&lang=$lang" "$target" "$flag" "$dimensions" --speed "$speed"
    node - "$target/report.json" <<'JS'
const fs = require('node:fs');
const target = process.argv[2], frames = JSON.parse(fs.readFileSync(target));
if (new Set(frames.map((frame) => frame.line)).size !== 43) throw Error('Missing film lines: ' + target);
const issues = frames.filter((frame) => frame.waiting || frame.edge.length || frame.board?.off || frame.outside?.length);
if (issues.length) console.warn(target + ' needs visual review: ' + issues.map((frame) => frame.line).join(', '));
JS
  done
done
if [[ "$(cksum "${sources[@]}")" != "$snapshot" ]]; then
  echo 'Film assets changed during review' >&2
  exit 1
fi
