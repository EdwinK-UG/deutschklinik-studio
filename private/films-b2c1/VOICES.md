# Voices for the B2–C1 films (German version)

Azure neural voices only (`tools/azure-tts.cjs`, key from `.env.azure`). Each film's folder has its own
`.local/scenes/<film>-long/voices.json`, which overrides the shared cast in `.local/scenes/voices.json` for that film
only (the pilots k05/k17 keep their ElevenLabs voices). Recording: `node tools/scene-audio.cjs record k99-long`
(only lines whose text or voice changed are recorded again).

| Role | Azure voice | Why |
|---|---|---|
| Narrator (`elisa`) | `de-DE-SeraphinaMultilingualNeural` | warm, calm, conversational, mid pitch; the most natural of the German voices for long explanations |
| Meister Anton | `de-DE-ConradNeural` | low, warm, unhurried male voice: the calm craftsman |
| Lena | `de-DE-AmalaNeural` | young adult, friendly, lively |
| Frau Huber | `de-DE-ElkeNeural` | mature, warm female voice |

Not used here on purpose: Katja (the English narrator) and Florian Multilingual (the French narrator), so a
character never shares a voice with a narrator of another version.

Audition clips (one sentence each, 26 Nov 2026): `.local/scenes/k99-long/audition/` — narrator: Seraphina, Katja,
Amala; Anton: Conrad, Klaus, Ralf; Lena: Amala, Louisa, Maja; Huber: Elke, Klarissa, Tanja. To change a role, edit
the film's `voices.json` and record again.

## k99 (Passiv) — recorded 26 Nov 2026
63 lines (48 film lines, 10 reactions, 5 practice lines), 7,672 characters (about $0.12), 595 s in all (the film
about 8½ minutes of speech; Seraphina reads calmly). Plus 687 characters for the audition.

## k97 (Konjunktiv II) — recorded 26 Nov 2026
Narrator Seraphina and Lena Amala as in k99 (the same people sound the same in every film). New role:

| Role | Azure voice | Why |
|---|---|---|
| Opa Sepp | `de-DE-KlausNeural` | the lowest and calmest of five candidates (median pitch about 122 Hz, narrow range, slowest pace): a relaxed grandfather; clearly apart from Conrad (Anton) |

Audition (one line each, 315 characters): `.local/scenes/k97-long/audition/` — Bernd, Klaus, Ralf, Kasper, de-AT Jonas. Film voices in
`.local/scenes/k97-long/voices.json`. 67 lines (52 film lines, 10 reactions, 5 practice lines), 7,835 characters (about $0.13),
587 s in all, of which 496 s are the film's lines (about 8¼ minutes of speech).

## k439 (Futur II) — recorded 26 Nov 2026
The same people as in k99 (Werkstatt cast): narrator Seraphina, Anton Conrad, Lena Amala, Frau Huber Elke; no new role,
no audition. Film voices in `.local/scenes/k439-long/voices.json`. 71 lines (56 film lines, 10 reactions, 5 practice
lines), 7,037 characters (about $0.11), 552 s in all, of which 450 s are the film's lines (about 7½
minutes of speech; with the wordless moments the film runs about 8 minutes).

## k482 (Nominalstil) — recorded 27 Nov 2026
Narrator Seraphina and Lena Amala as in the other films. Two new roles (the newsroom), chosen from a one-line audition
by pitch and pace (median f0 measured on each clip), so that no character sounds like the narrator (≈ 162 Hz) or Lena
(≈ 232 Hz):

| Role | Azure voice | Why |
|---|---|---|
| Frau Adler | `de-DE-TanjaNeural` | clear, brisk, mature (median ≈ 198 Hz, lively range): the editor with the red pen; well apart from Seraphina and Amala (Klarissa ≈ 178 Hz was too close to the narrator) |
| Herr Berger | `de-DE-ChristophNeural` | low and even (median ≈ 101 Hz, narrow range 75–117 Hz): the formal press officer; apart from Conrad (Anton) and Klaus (Opa) |

Audition (one line each, 540 characters): `.local/scenes/k482-long/audition/` — Adler: Tanja, Klarissa, Louisa, Maja; Berger:
Christoph, Killian, Ralf, Bernd. Film voices in `.local/scenes/k482-long/voices.json`. 64 lines (49 film lines, 10
reactions, 5 practice lines), 7,935 characters (about $0.13; with the audition about $0.14), 611 s in all, of which 503 s
are the film's lines (about 8½ minutes of speech; with the wordless moments the film runs about 8¾ minutes).
