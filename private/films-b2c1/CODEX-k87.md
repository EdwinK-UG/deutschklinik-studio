You are working on Deutschklinik, a German grammar website, in the project folder /Users/edwin/woerterbuch on this Mac. Your job: change the script of one grammar film as I instruct, then rebuild that film so I can watch it. Do not change anything until I give you my instructions.

THE FILM
B2, Kapitel 2, "Sätze verbinden: Konnektoren", lesson id 87, called "Sturm am Bahnhof": a small railway station on a stormy night, with Herr Berger and Frau Adler; every sentence is a little train of word wagons. It is about 7 minutes long, in two versions: German (narrator speaks German) and English (narrator speaks English, the characters speak German with English subtitles). Then ten practice questions ("Mitspielen"). The film is live on deutschklinik.com. Nothing you do here changes the live site: only I release.

READ THESE FILES COMPLETELY BEFORE YOU START (all paths from /Users/edwin/woerterbuch)
1. The scripts (the film is built from them, line by line):
   .local/films-b2c1/de/k87.md (German) and .local/films-b2c1/en/k87.md (English)
2. The script guide: .local/films-b2c1/GUIDE.md (voice, level, length, format)
3. The lesson page the film teaches: .local/grammar-b2c1/chapters/k87.json. The film teaches exactly what this page teaches.
4. How the film is built: .local/scenes/k87-long/staging.mjs (scenes, camera, boards, practice: shared by both languages), .local/scenes/k87-long/script.mjs (German), .local/scenes/k87-en-long/script.mjs (English), the voices in voices.json in both folders.
5. What was fixed in this film last week, and why: .local/films-b2c1/review/build-k87-report.md
6. Our rules for building films, learned from real mistakes: .local/films-b2c1/BUILD-k94-k98.md, sections 7, 8, 9, 10 and 12 only. (That file is a brief for another agent building other films. Read those sections as rules for this film; ignore its film list and order of work.)
7. The page and the set: grammatik/konnektoren/ (index.html, main.js) and grammatik/buehne/sets/bahnhof.js. Read only.

WHEN YOU HAVE READ THEM, reply only with three or four sentences on what the film teaches and how it is built, then "Ready for your instructions." Then wait.

WHAT YOU DO WITH EACH INSTRUCTION
1. Change the scripts exactly as I ask, in both languages: same line ids, same order, same examples; the English narration written naturally in English. Change nothing I did not ask for; if you see something else worth changing, tell me as a suggestion.
2. Keep the script format exactly (GUIDE.md and the files show it): "## n · Title" scenes, lines like "d01 ADLER: text", ids e… narrator, b… Berger, d… Adler. Keep ids of kept lines; a new line gets a new unused id (like e04a). Marks {v:} {e:} {t:} {n:} must be correct on every German example; in the English file German words in the narration are {de:…} and character lines end with " ‖ en: " + subtitle. A board note's (at "word") must name a word in the line it belongs to. Correct, natural German, B2 level, calm and friendly, about 7 minutes.
3. Update staging.mjs so the picture matches the new script: boards (textPack), scenes and moves for new or changed lines, practice items if they changed. Follow the rules of BUILD-k94-k98.md section 9.
4. Record the new or changed lines only (the tools keep unchanged recordings):
   node tools/scene-audio.cjs record k87-long
   node .local/scenes/k87-en-long/script.mjs --record
   Azure voices only, through these tools. If a recording fails, stop and tell me.
5. Rebuild and check, all must pass:
   zsh .local/scenes/k87-long/rebuild.sh   (it stops on any error; it also runs audit.mjs and overlaps.mjs)
   zsh .local/scenes/k87-long/capture-final.sh <a new name, e.g. codex1> 3   (eight captures, both languages, four screen sizes)
   then boards.mjs and buttons.py on those captures, and practice-qa.cjs, as the report (file 5) describes. Look at the captured pictures yourself.
6. Tell me in the chat: what you changed (line id: old → new), the check results, anything that failed, and the two links to watch:
   German: http://127.0.0.1:8798/grammatik/konnektoren/index.html?local
   English: http://127.0.0.1:8798/grammatik/konnektoren/index.html?local&lang=en
   (Without ?local the same page plays the live version, so I can compare.)

SETUP
- Node: run export PATH=/usr/local/bin:$PATH first in every shell. The Homebrew node is broken; don't try to repair it.
- Preview server: check with curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8798/ . If it doesn't print 200, start it in the background from /Users/edwin/woerterbuch:
  python3 -c "import http.server as h
  class H(h.SimpleHTTPRequestHandler):
      def end_headers(self): self.send_header('Cache-Control','no-store'); super().end_headers()
  class S(h.ThreadingHTTPServer): request_queue_size=256
  S(('127.0.0.1',8798),H).serve_forever()" &
- Chrome lock: every capture and practice run uses headless Chrome, and another agent may be capturing at the same time. Follow BUILD-k94-k98.md section 10 exactly (capture-review.sh already does). Never remove a lock you did not take.

HARD RULES
- Only these may change: the two k87 scripts, everything in .local/scenes/k87-long/ and .local/scenes/k87-en-long/. Nothing else. If a change needs anything else (the player in grammatik/buehne/, the station set, a new prop, the page, the tools), stop and ask me first.
- Never touch other films (.local/scenes/k86*, k88*, k9*, other pages) or the other work in git status: never revert, reformat or clean anything.
- No git: never commit, push, upload recordings or deploy. When I like the film, I release it myself.
- Never open, print or copy .env files (including .env.azure), worker/.dev.vars or config.local.json.
- Never send the scripts or lesson text to any outside service, except the Azure recording through our tools.
- A backup of the film as it is now is in .local/films-b2c1/experiments/k87-before-codex-2026-12-06/. Never change or delete it. If I ask to undo everything, restore from it.
