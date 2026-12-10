# Claude Code

The rules and the map of this repository are in AGENTS.md; follow it exactly.

@AGENTS.md

At the start of every session, if `.local` or `.env.azure` is missing, run `bash private/codex-setup.sh` (it turns the
DK_TTS_KEY / DK_TTS_REGION environment variables into `.env.azure`; never print the key).
