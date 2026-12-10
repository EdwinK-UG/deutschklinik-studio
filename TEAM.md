# Working together on Deutschklinik

Welcome! This private repository holds everything needed to make Deutschklinik's animated grammar films:

- the website code (grammar pages, the film player `grammatik/buehne/`)
- all grammar lessons (`private/lessons/`, `private/grammar-b2c1/`, `private/grammar-a1b1/`)
- every film script in German and English (`private/films-b2c1/de/`, `private/films-b2c1/en/`)
- every film's build files and voice recordings (`private/scenes/`)
- the 2D characters as Rive files, three views each (`tools/liv3d/models/cast/2d/`)

**Read `AGENTS.md` first.** It says where everything is and lists the rules. How films are written:
`private/films-b2c1/GUIDE.md`. How they are built, with the checks: `private/films-b2c1/BUILD-k94-k98.md` (sections 5–12).
The best example of a finished film is film 87, "Sturm am Bahnhof" (page `grammatik/konnektoren/`).

## 1. Get a workspace (nothing to install)

**GitHub Codespaces (in your browser):** on this repository's GitHub page, click **Code → Codespaces → Create
codespace on main**. A code editor opens in the browser. In its terminal, run once:

```bash
bash private/codex-setup.sh
```

That installs Chrome, ffmpeg and the node packages and links everything into place (takes a few minutes).
To watch a film in the codespace, start a small server and open the forwarded port 8798:

```bash
python3 -m http.server 8798
```

then go to `/grammatik/konnektoren/?local` on that address.

**Or an AI agent in the cloud** (Codex in ChatGPT, or Claude Code): give it this repository; its setup command is
`bash private/codex-setup.sh`, and it reads `AGENTS.md` by itself.

## 2. Voices

Films use Azure text-to-speech voices. The owner gives you the key privately (never in a chat, an issue or a file in
this repository). Store it as a secret named `DK_TTS_KEY`, and the region as `DK_TTS_REGION`:

- Codespaces: github.com → your Settings → Codespaces → Secrets, for this repository only;
- Codex: in the environment's secrets (allowed domain `<region>.tts.speech.microsoft.com`).

The setup script turns them into the `.env.azure` file our tools read. Record only through our tools
(`node tools/scene-audio.cjs record <film>-long`); never send script text anywhere else.

## 3. How we work together

1. **Say what you take.** Before starting, open a GitHub **Issue** like "Film 100 – Passiv mit Modalverben" and assign
   it to yourself, so two people never build the same film.
2. **Work on your own branch** with a short lowercase name, e.g. `jona-film-100`.
3. **Push often.** Every pushed branch gets a private preview link a few minutes later:
   `https://<branch>.deutschklinik-studio.pages.dev/grammatik/<page>/?local` (add `&lang=en` for English).
   Sign in with your email (jonakits9@gmail.com); Cloudflare sends you a code.
4. **Open a pull request** when something is ready to look at. Put the preview links and a few pictures in it.
   `main` is protected: the owner reviews and merges. Nothing goes to deutschklinik.com until the owner releases it.
5. **Shared files** (the player `grammatik/buehne/`, places, props, tests) go in small, separate pull requests, so we
   don't overwrite each other.

## 4. Rules

- The characters are used, never edited or renamed (the films control them by exact names).
- Never change the live films: k5, k17, k87, k89, k90, k91, k97, k99, k439, k482. Try new ideas on a copy.
- The scripts are reviewed: change a script line only when the owner asks.
- Never put keys in files, issues or chats. Never deploy or release anything.
- The lessons and scripts are private: don't share them outside this repository.
