#!/usr/bin/env bash
# Rebuild the preview in both languages from the existing k87 scripts and recordings.
set -euo pipefail
export PATH=/usr/local/bin:$PATH
cd "$(dirname "$0")/../../.."
de=private/scenes/k87-shoulder-long
en=private/scenes/k87-shoulder-en-long
node --no-warnings "$de/script.mjs"
node --no-warnings "$en/script.mjs"
