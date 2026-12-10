# Deutschklinik studio (private)

This private repository is the owner's whole working set for Deutschklinik (deutschklinik.com), a website that teaches
German grammar: the public website code (the same as github.com/EdwinK-UG/woerterbuch) **plus** the private working
files in `private/`. Agents work here; the owner releases to the public site separately.

## First, in every new workspace

```bash
bash private/codex-setup.sh
```

It links `.local` → `private/` (all our tools read `.local/…`), puts all 30 2D characters next to the website's, installs
Chrome, ffmpeg, zsh and the node packages, and writes the Azure voice key from the workspace secrets. Always
`export PATH=/usr/local/bin:$PATH` in a new shell.

## What is where

| What | Where |
|---|---|
| Grammar section pages, the film player, every film page | `grammatik/` (player: `grammatik/buehne/`, sets: `grammatik/buehne/sets/`) |
| Lessons (the grammar sections' text, all levels) | `private/lessons/k<id>.js`, B2–C1 sources `private/grammar-b2c1/chapters/`, A1–B1 `private/grammar-a1b1/chapters/`, explanations in other languages `private/lesson-help/` |
| Film scripts (German + English, reviewed) | `private/films-b2c1/de/k<id>.md`, `private/films-b2c1/en/k<id>.md`; how they are written: `private/films-b2c1/GUIDE.md` |
| How films are built, with the rules learned from real mistakes | `private/films-b2c1/BUILD-k94-k98.md` (sections 5–12), reports in `private/films-b2c1/review/` |
| Each film's build files and recordings | `private/scenes/k<id>-long/` (German) and `k<id>-en-long/` (English): `staging.mjs`, `script.mjs`, `voices.json`, `lines.json`, `audio/` |
| 2D characters (Rive), 3 views each | `tools/liv3d/models/cast/2d/<id>.riv` (`<id>-front.riv`, `<id>-back.riv`); originals in `private/characters/2d/` |
| Who is who | `grammatik/buehne/stage.js` `CAST`: liv c01, max c02, mia c03, finn c04, opa a01, anton a02, lena a03, huber a04, berger a05, adler a06 |
| Scene format | `docs/scene-format.md`, `docs/scene-assets.md` |

**Characters are used, never edited.** The films drive each one by exact names: artboard `<ID> 3q` (e.g. `A05 3q`),
view-model booleans `walking`, `running`, `sitting`, `facingLeft`, `talking`, the enum `face`, and gesture triggers.
Do not change, rename or re-export the `.riv` files. A new approach to animation uses them as they are, or makes new
files with new names next to them.

## Showing the owner a film: private preview links

Every branch pushed to this repository is published by Cloudflare Pages behind a Cloudflare login that only the owner
and invited team members can pass (build: `private/pages-build.sh`). Use **short, lowercase branch names** such as `idea-1` (Cloudflare turns the
branch name into the address). When your work is pushed, give the owner the film links, in this form:

`https://<branch>.deutschklinik-studio.pages.dev/grammatik/<page>/?local` (German) and `…/?local&lang=en` (English)

The preview shows only what is committed in the branch: commit the film's `lines.json` and `audio/` (in
`private/scenes/<film>/`) together with your code. A new film needs its page folder under `grammatik/`.

## Watching a film yourself

Serve the repository (`python3 -m http.server 8798` from the root) and open
`http://127.0.0.1:8798/grammatik/<page>/index.html?local` (German) or `…?local&lang=en`. `?local` plays the private
build in `private/scenes/`. The films load the Rive engine from unpkg.com / cdn.jsdelivr.net, so those hosts must be
reachable. `tools/scene-frames.cjs` and each film's `capture-*.sh` make picture sheets of a film; attach pictures
to your answer so the owner can see the result.

## Rules

- Never open, print, copy or commit `.env*` files (including `.env.azure`), `worker/.dev.vars` or `config.local.json`.
- Never send lesson or script text to an outside service, except Azure text-to-speech through our tools
  (`tools/scene-audio.cjs`, each English film's `script.mjs --record`).
- Never commit `.local` (it is only a link) or test captures (`final*`, `try*`, `frames-*`, `*.log` in film folders).
- Never push to, deploy or release the public site, never upload recordings, never run `wrangler`. The owner releases.
- Live films (do not change them unless the owner asks): k5, k17, k87, k89, k90, k91, k97, k99, k439, k482. Work on a copy with a new name when trying something new.
- German must be correct and natural; scripts are changed only when the owner asks.
- Work on a branch and describe what you did, what you checked, and what failed. `main` is protected: changes reach it
  only through a pull request the owner approves. Never merge a pull request yourself.
- Several people work here (see `TEAM.md`). One person per film at a time; never change files another person's open
  pull request changes; shared files (player, sets, props, tests) change only in small, separate pull requests.
