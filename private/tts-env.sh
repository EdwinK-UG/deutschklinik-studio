#!/usr/bin/env bash
# Writes .env.azure from DK_TTS_KEY / DK_TTS_REGION when it is missing. Runs at the start of every Claude Code
# session (.claude/settings.json), because cloud setup scripts can't see the environment's variables. Never prints the key.
cd "$(dirname "$0")/.." || exit 0
[ -s .env.azure ] && exit 0
K=${DK_TTS_KEY:-${AZURE_SPEECH_KEY:-}} R=${DK_TTS_REGION:-${AZURE_SPEECH_REGION:-}}
[ -n "$K" ] && [ -n "$R" ] || exit 0
umask 077; printf 'AZURE_SPEECH_KEY=%s\nAZURE_SPEECH_REGION=%s\n' "$K" "$R" > .env.azure
echo "voice key file written (.env.azure)"
