# Claude Code

The rules and the map of this repository are in AGENTS.md; follow it exactly.

@AGENTS.md

At the start of every session, if `.local` is missing, run `bash private/codex-setup.sh`. `.env.azure` is written
automatically at session start from DK_TTS_KEY / DK_TTS_REGION (private/tts-env.sh); if it is still missing, run
`bash private/tts-env.sh`. Never print the key.
