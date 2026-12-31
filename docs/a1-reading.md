# Read and listen with Liv

All 30 guided A1 chapters have one reading per teaching clip. Chapter 2 has six readings. The other chapters have seven each. A teaching clip opens the matching reading. The welcome screen starts with the first unfinished reading. Each chapter also has three listening stories with two spoken questions each.

## Content and sound

The original German texts follow the order of the teaching clips. Chapters 1 and 2 use `grammatik/mit-liv/readings.js`. Chapters 3–30 each load their own `grammatik/mit-liv/readings/<chapter>.js`, numbered in course order. Each item has its own `shot`, a picture line for `steps-scenes.js`. Reading checks use a zero-based `right` index and `why`, one hint per wrong choice. `en: true` marks English choices. Each listening question lists the prompt, model answer and two distractors. `clue` holds the first and last line that contain each answer: a wrong choice offers that part again, and from the second miss also as text. The player spreads the choices by a fixed hash of the item.

Practice uses static MP3s in `assets/lesen-a1/`. Chapters 1–2 retain their 43 original recordings by Sarah – Storyteller (Eleven Multilingual v2, German, speed 0.87).

Chapters 3–30 have 616 temporary recordings. Piper rendered these locally with [Thorsten, German (Germany), medium](https://huggingface.co/rhasspy/piper-voices/tree/main/de/de_DE/thorsten/medium) using the CC0 Thorsten dataset. Settings were length scale 1.155, noise scale 0.47 and noise width 0.295, at 22.05 kHz mono. Each line was rendered separately with a pause at the boundary and joined before encoding to MP3 at 64 kbps. The app needs no voice model, API key or runtime synthesis service. Existing lesson grants, film recordings and course exercises continue to come from the host.

- `1-r3.mp3` is chapter 1, reading 3.
- `2-l1.mp3` is chapter 2, listening story 1.
- `2-l1q0.mp3` and `2-l1a0.mp3` are its first question and model answer. Question indexes start at zero.

## Replacing the temporary voice

1. Run `node tools/a1-reader-audio.cjs > /tmp/a1-script.json` to export chapters 3–30. For a pilot, use `node tools/a1-reader-audio.cjs 3`. Keys are MP3 names without the extension. Values are the German lines to read in order. Each question and answer has its own file.
2. Replace each MP3 under its existing name. Keep one contiguous track per passage. Use either the new recording's alignment or the measured start of each separately rendered line after pauses. Update only the matching entries in `grammatik/mit-liv/line-times.js` in seconds, starting at zero. The per-line play buttons and highlighting depend on these offsets.
3. Check audio against the script, including pronunciation, playback speed, line jumps and model answers. Bump the timing file's version in the player, regenerate asset versions with `node tools/version-assets.cjs`, then run the checks below. Serve MP3s with HTTP byte range support. No change to activity IDs or learner progress is needed.

## Progress and privacy

The chapter's existing per-learner state stores progress under `reader`. Listening questions and transcripts unlock when the track ends, or when the recording cannot be played. Correct checks count only in this activity. No attempt is sent to course grading.

Microphone capture is optional, starts only on request and stops after 20 seconds at most. A temporary local audio URL allows comparison with the model. The recording is discarded on deletion, re-recording, changing questions or leaving the activity. Browsers without a usable microphone still offer oral prompts, answer choices and recorded models. Speech is not scored automatically.

## Verification

Run `node tests/a1-reader.test.cjs` for the activity flow and media coverage, and `npm run check` for the full suite. Test playback, line highlighting, transcript disclosure, optional recording and resume in the player. The host uses lesson IDs for routes and course numbers for recordings. For example, chapter 5 opens at `#/g/10/liv` and chapter 30 at `#/g/44/liv`.
