#!/usr/bin/env bash
# Sets up a fresh Linux cloud workspace (Codex) so the website, the films and our tools work as on the owner's Mac.
# Run from anywhere:  bash private/codex-setup.sh  (or bash deutschklinik-studio/private/codex-setup.sh from one folder up)
# The Azure voice key comes from DK_TTS_KEY / DK_TTS_REGION; it is written to .env.azure (git-ignored, readable only by
# this user) and never printed.
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT=$PWD
say() { printf '\n== %s\n' "$*"; }

say "private files at .local (our tools expect them there)"
[ -L .local ] || [ ! -e .local ] || { echo ".local exists and is not a link; leaving it"; }
[ -e .local ] || ln -s private .local

say "all 2D characters next to the ones the website already has"
mkdir -p tools/liv3d/models/cast/2d
for f in private/characters/2d/*.riv; do
  t=tools/liv3d/models/cast/2d/$(basename "$f")
  [ -e "$t" ] || cp "$f" "$t"
done
ls tools/liv3d/models/cast/2d/*.riv | wc -l | xargs echo "character files:"

if [ "$(uname)" = Linux ]; then
  SUDO=; [ "$(id -u)" = 0 ] || SUDO=sudo
  say "system tools: zsh, ffmpeg, Chrome, fonts"
  export DEBIAN_FRONTEND=noninteractive
  APT="$SUDO env DEBIAN_FRONTEND=noninteractive apt-get -o Dpkg::Options::=--force-confdef -o Dpkg::Options::=--force-confold"
  $APT update -qq
  $APT install -y -qq zsh ffmpeg python3-pil fonts-dejavu fonts-liberation wget ca-certificates >/dev/null
  if ! command -v google-chrome >/dev/null; then
    wget -q -O /tmp/chrome.deb https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
    $APT install -y -qq /tmp/chrome.deb >/dev/null && rm -f /tmp/chrome.deb
  fi
  # Our tools start Chrome at its macOS path; point that path at Linux Chrome (headless, no sandbox as root).
  M="/Applications/Google Chrome.app/Contents/MacOS"
  $SUDO mkdir -p "$M"
  printf '#!/bin/sh\nexec google-chrome --no-sandbox --disable-dev-shm-usage "$@"\n' | $SUDO tee "$M/Google Chrome" >/dev/null
  $SUDO chmod +x "$M/Google Chrome"
  # Film scripts written on the Mac start with `cd /Users/edwin/woerterbuch`: that path leads here too.
  [ -e /Users/edwin/woerterbuch ] || { $SUDO mkdir -p /Users/edwin && $SUDO ln -s "$ROOT" /Users/edwin/woerterbuch; }
  # Scripts copied from the Mac put /usr/local/bin and /opt/homebrew/bin first; make sure node is found there too.
  N=$(command -v node); [ -e /usr/local/bin/node ] || $SUDO ln -s "$N" /usr/local/bin/node
fi

say "node packages"
node --version
npm ci --no-audit --no-fund --silent || npm install --no-audit --no-fund --silent

say "Azure voice key"
# Codex reserves names starting with AZURE_, so the workspace uses DK_TTS_KEY (secret, allowed only for
# <region>.tts.speech.microsoft.com) and DK_TTS_REGION (plain variable). The old names still work elsewhere.
TTS_KEY=${DK_TTS_KEY:-${AZURE_SPEECH_KEY:-}} TTS_REGION=${DK_TTS_REGION:-${AZURE_SPEECH_REGION:-}}
if [ -n "$TTS_KEY" ] && [ -n "$TTS_REGION" ]; then
  umask 077; printf 'AZURE_SPEECH_KEY=%s\nAZURE_SPEECH_REGION=%s\n' "$TTS_KEY" "$TTS_REGION" > .env.azure
  echo "written to .env.azure (not shown)"
else
  echo "no DK_TTS_KEY / DK_TTS_REGION: recording new lines will not work, everything else will"
fi

say "check"
command -v zsh ffmpeg >/dev/null && echo "zsh and ffmpeg ok"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --version 2>/dev/null || echo "Chrome: macOS app"
python3 -c "import PIL; print('Pillow ok')"
node --no-warnings .local/scenes/k87-long/script.mjs >/dev/null && echo "film 87 builds: ok"
echo "setup done in $ROOT"
