from pathlib import Path
import json,datetime,hashlib,re
root=Path('/Users/edwin/woerterbuch')
variants=[('de','320×640','.local/scenes/k86-long/frames-final-320x640-20261130-0615'),('de','390×844','.local/scenes/k86-long/frames-final-390x844-20261130-0615'),('de','844×390','.local/scenes/k86-long/frames-landscape'),('de','1280×800','.local/scenes/k86-long/frames-desktop'),('en','320×640','.local/scenes/k86-en-long/frames-phone'),('en','390×844','.local/scenes/k86-en-long/frames-final-390x844-20261130-0615'),('en','844×390','.local/scenes/k86-en-long/frames-final-844x390-20261130-0615'),('en','1280×800','.local/scenes/k86-en-long/frames-final-1280x800-20261130-0615')]
verified=[]
for lang,size,path in variants:
 f=root/(path+'-verification.json')
 if not f.exists():raise SystemExit('Not ready: '+str(f))
 d=json.loads(f.read_text())
 if not d['accepted']:raise SystemExit('Not accepted: '+path)
 verified.append((lang,size,path,d))
last_edit=max((root/p).stat().st_mtime for p in ['.local/scenes/k86-long/staging.mjs','.local/scenes/k86-long/script.mjs','.local/scenes/k86-en-long/script.mjs','.local/scenes/k86-long/lines.json','.local/scenes/k86-en-long/lines.json'])
assert (root/'.local/scenes/k86-long/practice-qa.json').stat().st_mtime>last_edit, 'Practice evidence predates final edit'
assert (root/'.local/scenes/k86-long/final-check-status.json').stat().st_mtime>last_edit, 'Check evidence predates final edit'
assert json.loads((root/'.local/scenes/k86-long/final-practice-status.json').read_text())['exit']==0
qa=json.loads((root/'.local/scenes/k86-long/practice-qa.json').read_text())
for lang in ['de','en']:
 assert len(qa[lang]['right'])==10 and len(qa[lang]['wrong'])==10 and not qa[lang]['errors']
check=json.loads((root/'.local/scenes/k86-long/final-check-status.json').read_text());assert check['exit']==0
film={lang:json.loads((root/f'.local/scenes/{"k86-long" if lang=="de" else "k86-en-long"}/lines.json').read_text()) for lang in ['de','en']}
md='''# k86 build report — Wäschetag

Built lesson 86 only, German and English, for the shared web/native format-v1 player. No commit, push, deployment, audio upload, release wiring, Worker change or iOS change was performed. No secret file was opened.

**Status:** the automated build, fidelity, captures and practice checks below are complete. **Required listening checks are NOT DONE:** the tools can play local audio but do not return audible sound to the agent. File decoding and successful local playback are not represented as listening. Narrator boards also cover some non-speaking figures on small/landscape views; those warnings are disclosed below. Do not treat this report as a claim that every subjective check in section 9 passed.

## 1. What was built

- `.local/scenes/k86-long/`: shared `staging.mjs`, German `script.mjs`, `voices.json`, compiled `lines.json`, 65 MP3 recordings, capture folders and private QA scripts/logs.
- `.local/scenes/k86-en-long/`: English `script.mjs`, `voices.json`, compiled `lines.json`, 71 MP3 recordings and capture folders. German character lines reuse German recordings; shorter reactions reuse trimmed German clips.
- `grammatik/satzklammer/index.html` and `main.js`: k86, set `garten`, cast `huber`, `lena`, cases false, German and English.
- `grammatik/buehne/sets/garten.js`: original Canvas garden. Parts `gate`, `eve`, `wind`; original sky/evening sky, hedge/house roof, fence/gate, lawn and vegetable beds, clothesline/posts/hook, apple tree, bench, gust/leaves and front flowers. Exports `SPOTS`, `LINE`, `BASKET`.
- New things: `waeschekorb`, `waeschekorbkipp`, `socke`, `sockealt`, `kuerbis`, `giesskanne`, `bettdecke`, `apfelkorb`, `apfelkorbvoll`, `huhn`, `regenwurm`.
- New picture: `gewaechshaus`.
- Garden and things/pictures were baked using the prescribed tool under the Chrome lock. The generated public assets are under `assets/scene/`; the shared bake comparison sheet is `.local/scene-assets-check.jpg`. Existing shared bake outputs were not manually restored or removed.

## 2. Check results

### Script fidelity and acts

| Check | German | English |
|---|---:|---:|
| Reviewed script lines, including reactions | 60 | 66 |
| Missing | 0 | 0 |
| Extra, excluding i01/ok1–ok3/fin | 0 | 0 |
| Changed speaker/text/gloss | 0 | 0 |
| Cue words absent from their spoken line | 0 | 0 |
| Acts, in the script’s exact order/names | 12 | 12 |
| Spoken film-line order changes | 0 | 0 |
| Recordings | 65 | 71 |
| Decode errors | 0 | 0 |

Beat counts in **both** versions: `6, 11, 10, 2, 2, 6, 3, 5, 1, 1, 1, 2` (50 spoken film lines). Staging compares identically after normalizing act names and language-specific cue words. Byte-identical German character lines have byte-identical audio in both versions. Evidence: `.local/scenes/k86-long/audit.log`, `audit.mjs`, `audio-check.json`.

### Format / repository check

`npm run check` was rerun after the last film edit and passed (exit 0). Evidence: `.local/scenes/k86-long/check.log` and `final-check-status.json`. It includes scene-format validation for both k86 files and the page/set/cast/state checks. No versioning/release command was run separately.

### All eight captures

Only the following complete captures are accepted. Old German 320/390 captures and the interrupted English 390 capture are superseded; zero edges in an incomplete run was not accepted. The five replacement runs use `--speed 1`, fresh output folders and separate logs. The preview server was checked immediately before every new capture. Every browser run used its own outer-subshell lock/traps, released on run exit.

| Language | Size | Frames / expected | Missing line IDs | Edge findings | Speaking-face overlaps |
|---|---|---:|---|---:|---:|
'''
for lang,size,path,d in verified:
 md+=f'| {lang} | {size} | {d["frames"]} / {d["expected"]} | '+(', '.join(d['missing']) or 'none')+f' | {len(d["edgeFrames"])} | {len(d["speakingFaceOverlaps"])} |\n'
md+='\nCapture folders and detailed verification files:\n\n'
for lang,size,path,d in verified:md+=f'- {lang} {size}: `{path}/`; `{path}-verification.json`.\n'
md+='''
**Faces / visual review:** the checked speaking character is not covered by a board or bubble in any accepted frame. Boards close for character speech. Some dense **narrator** boards cover non-speaking figures, particularly in 844×390 landscape and the summary on narrow phones. These are genuine visual warnings, not edge findings; they have not been hidden or counted as zero. Per-frame warning details are in each `*-verification.json` under `allFaceOverlapWarnings`. The report distinguishes the current speaker from other figures rather than claiming zero face coverage overall.

### Practice

All ten items were rerun in German and English after the last film edit. Each language passed 10/10 right-answer reactions and 10/10 wrong-answer reactions. Answers remain locked while reactions play; typed inputs become read-only. Both 3-option choices (p02 and p08) also executed the final wrong pick’s staging and reaction-line steps before revealing the answer. All required English reaction pairs were observed. Browser console errors: 0 in both versions. Evidence: `.local/scenes/k86-long/practice-qa.json` and `practice-qa.log`.

### Sound

Every line has a recording and all 136 files decode. Five samples per version were played locally (German e01/l01/h01/e08/e30; English e01/l01/h01/e09/e21), including every speaker and two English lines containing German passages. The agent cannot actually hear the output. **Listening, pronunciation and confirmation that no markup names are audible remain NOT DONE.** No acoustic quality claim is made.

## 3. Simplified pictures / board staging

- The camera centre, character depth and basket placement are compressed for narrow phones. The basket prop is 0.7 m inward from exported `BASKET`; the set geometry/exports retain the brief’s coordinates. This keeps the word props within the existing player’s fit range without adding player code.
- Opening sentences hang as four word groups, using the narration’s actual words as cue anchors; they are not phoneme-accurate individual-word choreography.
- Watering is represented by Huber holding the green can; there is no separate water stream or tomato-watering action. The phone call uses the handset prop, gesture and call picture rather than a new ringtone sound.
- The bird on the empty post is omitted: no new bird thing or animal kind was added.
- The hedge retrieval uses walking, fading and the existing figure plus old sock; no custom leaves-in-hair Rive appearance was added. During the hedge shot, its complete example stays on the board instead of leaving word props outside the view.
- The duvet is a rolled thing with a separate paper phrase; it does not deform or acquire printed lettering inside its bitmap.
- The long comparison is a paper word prop that sags and moves to the hook. The actual baked line/post does not bend: the allowed set parts do not include such a state.
- The memory-aid subject moves toward the verb; no physical magnet prop is added to k86.
- The hens are still `huhn` things moved across the stage, not a new animated animal kind. Their gate action is visible in practice p08; the film’s central clothesline camera does not follow them toward the gate.
- The opening question returns as a corrected sentence strip rather than a literal animated question-mark-to-check-mark card.
- The bonus email uses `handy`, as section 8.1 explicitly directs, instead of the script’s laptop drawing.
- The existing `kuchen` thing stands for the plum cake; no new cake look is added.
- The wind uses standard arcs and pops rather than a new continuous swirling behaviour.
- Practice starts with the correct sentence groups already visible on the line as visual support, rather than a separate jumbled-word animation; a right answer lights them and a miss sags them. This can reveal the target word order and is disclosed for editorial review.
- The requested `telefonieren` picture is an existing crossed-out-phone sign. k86 uses the existing `anrufen` picture for the phone call/card instead, without changing any shared picture drawing.
- The four “what goes at the end” categories are distributed across e08–e11, where the appropriate narration words are actually said. The unspoken extra gardening example on e11’s note is omitted.
- The Mitspielen chip from the e32 note is placed on e33, where Mitspielen / Play along is actually spoken.
- Dense labelled examples and the summary are compacted using supported rows/strips; no new board item or layout field is added. Spoken explanations remain verbatim.

## 4. Script / source observations, left unchanged

- **de e02:** the note cues capitalized “Klammer”, but the line says “Satzklammer” with a lower-case k inside the compound. The actual spoken “Satzklammer” anchors the cue.
- **de/en e11:** the note includes a Gartenarbeit/müde example whose cue is not spoken by e11. Huber’s following h03 says the gardening example. The extra board example is omitted; both spoken lines remain exact.
- **de e23b:** the board sentence says “als sie”, but the drawing instruction also says “als ich”. The board/prop uses the actual example “als sie”.
- **en e04:** the note’s “Why not” capitalization differs from the spoken lower-case “why not”; the cue uses the spoken case.
- **de/en e32:** the note’s Mitspielen / Play along cue is only spoken in e33, so that chip is attached to e33.
- **de/en e31 [Bild]:** laptop in the script’s picture note conflicts with the explicit k86 implementation mapping; the brief’s `handy` wins.
- **Existing picture asset:** `telefonieren` depicts a telephone prohibition, contrary to the intended call meaning. This is an asset-selection conflict in the brief rather than a spoken-script edit; `anrufen` is used.

## 5. Shared-file additions

| Shared file | k86 addition |
|---|---|
| `grammatik/buehne/tiere.js` | Eleven complete original thing drawing functions, each labelled k86. |
| `grammatik/buehne/bilder.js` | `gewaechshaus` drawing. |
| `grammatik/buehne/szene.js` | Garden import and `garten` key in SETS. |
| `tests/scene-format.test.cjs` | Garden PARTS, garden manifest-state comparison and k86 page entry. |
| `docs/scene-assets.md` | Garden paragraph, things paragraph, picture paragraph. |
| `docs/scene-format.md` | k86 tag/page and garden set name. |
| `tools/bake-scene-assets.js` | Exactly the five owner-authorized garden additions: import, `bakeGarten`, --set registry key, all-sets call and live/baked comparisons. |

Other agents’ additions were retained. No shared player implementation, bake reference player or bake HTML was changed for k86. No lesson page wiring, Worker, release, iOS or Supabase change was made. Private QA helpers remain inside k86’s own scene folder; this report is in the additional path explicitly requested by the owner.

## 6. Five frames to inspect first

'''
# Resolve IDs from verified reports instead of relying on stale sequence numbers.
def frame(folder,id):
 r=json.loads((root/folder/'report.json').read_text())
 return root/folder/'frames'/next(f['file'] for f in r if f['line']==id)
first=variants[0][2]
choices=[('Opening',frame(first,'e01')),('Sentence-bracket board on a 320 px phone',frame(first,'e02')),('Animation-only scissors / split verb',frame(first,'e08')),('Practice p03',root/'.local/scenes/k86-long/practice-p03-question.jpg'),('Practice finale',root/'.local/scenes/k86-long/practice-finale.jpg')]
for n,(label,path) in enumerate(choices,1):md+=f'{n}. **{label}** — `{path}`\n\n![{label}]({path})\n\n'
md+='## Run ownership / final data\n\nThe five new capture logs begin with `lock-acquired`, UTC time, exact filesystem birth time and mtime nanoseconds. The serial runner’s log records each run’s end. This provides the ownership evidence requested for any future abandoned-lock diagnosis. No leftover lock was removed by this agent during these runs.\n\n'
md+='| New run | Lock acquired (UTC) | Lock birth time |\n|---|---|---:|\n'
for lang,size,path,d in verified:
 log=root/(path+'.log')
 if 'frames-final-' not in path:continue
 first=json.loads(log.read_text().splitlines()[0])
 md+=f'| {lang} {size} | {first["utc"]} | {first["birth"]} |\n'
practice_lock=json.loads((root/'.local/scenes/k86-long/practice-qa.log').read_text().splitlines()[0])
md+=f'| fresh practice (de + en) | {practice_lock["utc"]} | {practice_lock["birth"]} |\n\n'
for lang,d in film.items():
 tag='k86-long' if lang=='de' else 'k86-en-long';f=root/f'.local/scenes/{tag}/lines.json';md+=f'- {lang} `lines.json` SHA-256: `{hashlib.sha256(f.read_bytes()).hexdigest()}`\n'
md+='\nThe integrating owner still owns final baking/versioning, publication, audio upload, lesson wiring and native app integration, as section 11 specifies.\n'
f=root/'.local/films-b2c1/review/build-k86-report.md';f.parent.mkdir(parents=True,exist_ok=True);f.write_text(md)
print(f)
