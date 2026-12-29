# Deutschklinik · 3D Verstehen · 159 chapters

Implement the assigned chapters yourself in EdwinK-UG/woerterbuch. This is a preview. Do not delegate, merge, publish to production or modify main. The owner is coordinating this work with a separate developer.

## Start from the shared sample

Fetch origin/preview/verstehen-3d. The prepared base commit is 9f74e8fba9585fbd05bef0b37ab0cec54095278d. Make an isolated branch named feature/verstehen-159 from that commit. If you already started on the compatible earlier base 5eb5058534d94bef1d6a4ebfe786dd16f8b5c491, keep your work and consult the newer commit for reference. Preserve any unrelated local work. Verify the base contains grammatik/verstehen/course.mjs, grammatik/verstehen/chapters/index.mjs and tests/verstehen-bridge.test.cjs before starting. Read the repository instructions and use Node 24 and npm ci --ignore-scripts.

Study grammatik/verstehen/roles.mjs, roles.css, luna.mjs and ball.mjs for the Liv and Minka style. Liv speaks to Minka about Luna, the dog playing with the ball. This is the visibility standard. Read grammatik/verstehen/foundations.mjs and workshop.mjs to see how the first 40 lessons use the shared interface. In particular run #/g/14/grs-v for countable objects, #/g/35/grs-v for spatial positions and #/g/46/grs-v for the A2 sentence controls with ?review=liv-erklaert before the hash. A2 ID 36 should extend the spatial idea with destinations and case changes. Use the same annotations and feedback behavior across all assigned chapters. Read grammatik/ueben/figures.mjs and tools/build-ueben-renderer.cjs for the existing 3D API. The sample is available locally at /?review=liv-erklaert#/g/1/grs-v when lesson access is configured. Keep the warm garden, lighting, proportions, typography, rounded controls and lesson colours. The important correction is that every speaker, listener, third party, target and object a gesture refers to must be visibly present, distinguishable and correctly labelled. Never point offscreen or use one figure for two incompatible roles.

## Own exactly this set

Use stable numeric chapter IDs from grammatik/activities/{a2,b1,b2,c1}.mjs, filtered by inChapterSet(level, n) in grammatik/verstehen/course.mjs. IDs do not follow the display order.

- A2 only 29, 30, 36, 37, 38, 39, 40, 41, 42, 51. This is 10 chapters and 43 examples.
- All B1, 35 chapters and 114 examples.
- All B2, 66 chapters and 226 examples.
- All C1, 48 chapters and 159 examples.

The total is 159 chapters and 542 examples. The other developer owns A1, the remaining 10 A2 chapters, the shared bridge, the feedback form and backend, and final integration. Exclude reference lists, vocabulary, Üben, scoring, audio, subtitles, all existing animations, films, videos, player code and original assets. Do not re-export, edit, move, hide, cover or replace existing media.

Confine authored changes to grammatik/verstehen/chapters/ and tests/verstehen-chapters*.test.cjs. Replace the placeholder in chapters/index.mjs. Scope CSS under .lv-course. Use relative imports and load local styles relative to import.meta.url. No new CDN, media player, global style, dependency or generated renderer. If necessary run node tools/version-assets.cjs in your isolated checkout to test. Keep generated index.html and release.js changes out of the handoff commit. The integrating developer regenerates these once. If you add modules or styles, list their paths in your handoff so they can be added to tools/version-assets.cjs.

## Build the interaction into the lesson

Make the first fully working examples A2 36, B1 76, B2 131 and C1 482. Inspect them on a small phone and desktop, correct any problems, then complete all 159 without waiting for further approval. Before coding the full set, map each ID to its teaching point, its learner action, the visible consequence and a short German explanation. Reuse 3D components across related concepts but author the mapping to each chapter and every example. A generic pointing gesture, unchanged mascot, spinning word tile, video or duplicate quiz is insufficient.

Each selection must visibly change the meaningful part of the scene and the corresponding German form. Keep both legible together without scrolling across the page. Give the learner an obvious action within the scene and immediate cause-and-effect feedback. Use the existing source and target sentences exactly. In the course data [brackets] mark the focus and ~tildes~ mark related words. Strip markup from speech and visible plain text. Explain the reason in natural, level-appropriate German. Use the app languages de/en/fr/sw for new interface labels. Maintain the original controls, before/after/compare, sound, practice, reset and illustrations.

- A2 36. For each preposition, show Minka at the actual location and moving toward the actual destination. Show the table, box, chairs or other referent in full. Contrast “auf dem Tisch” with “auf den Tisch”. The distinction is location versus destination. Movement within one location can still take the dative.
- A2 42. Show two apples, balls or books matching that row. Change their relative sizes, labels and comparative phrase together. Equality must look equal.
- B1 76. Show which noun the relative pronoun refers to and which verb or preposition determines its case. Connect it visibly to the correct person. Highlight the relative verb position.
- B2 131. Let learners change the speaker’s degree of certainty. Synchronize the stage, the existing slider and the selected modal verb. Avoid invented probability percentages.
- C1 419. Show the participant roles and why a particular passive is possible or blocked. Preserve the supplied exceptions.
- C1 482. Let learners transform an action into its noun phrase, keeping the participants visible. Show how the clause becomes “nach der Prüfung des Antrags” in the relevant example.
- For abstract chapters use labelled 3D word groups, clause boundaries, timelines, cause and consequence, focus or transformations that demonstrate the exact rule. Every chapter must teach something specific even with motion disabled.

## Integrate through the interface already in the branch

Read grammatik/verstehen/course.mjs and the root.explanation implementation in grammatik/activities/explore.mjs. The preview route /?review=liv-erklaert#/g/36/grs-v loads the assigned entry point automatically. Do not change the app loader.

Export a synchronous mount(host, {state, lang, select, report, signal}) returning {update(state), dispose()}. The host is a dedicated .lv-course element inside the existing lesson. Only modify children you create inside the host. The shared feedback form is appended to the same host after mount. Never clear that form or attach another one when updating the scene. The bridge calls update immediately and again on every lesson change. Start lazy asynchronous WebGL loading inside the controller. Render the latest state once ready. Do not return a Promise from mount.

- State includes level, n, mode, title, first, second, index, count, art, label, source, target, before, after, view, practising, person and thing. The example index is zero based. View 0 is source, 1 is result, 2 is comparison. Use before and after for clean display. The host hides during practice. Never reveal answers there.
- Call select({index,view}) from learner actions to change the existing lab. Calling select in update would cause recursion. Synchronize on reset, slider movement, changing examples, comparison and navigation. Preserve keyboard focus.
- On every update and every internal scene choice, call report({part,caption,render,selection}). Use a stable, specific part such as "place.destination", the exact displayed German caption, render set to "3d" or "2d", and a short human-readable selection such as "Minka · auf · Ziel · den Tisch". These four fields are plain strings. The bridge adds the level, chapter, example and view. Keep the same values available on fallback. Never include identity, free-form learner input, credentials or analytics. Do not implement another feedback form or endpoint.
- Reuse renderActors(canvas,onLoss,createLesson) where suitable. The lesson factory receives {T,scene,liv,scale,reduced,stage} with stage.cat and stage.stand on the current base and returns {show(cue,now),frame(now)}. Use the returned actors.explain(cue), move(angle) and dispose(). The renderer exposes a subset of Three.js. For layouts that need different staging, compose a local adapter inside your folder using the existing exports and model. Never patch the shared renderer, practice or film code. Use genuine 3D meshes. Surrounding text should stay crisp and accessible.
- Lazy-load when the lesson is close to view. Pause offscreen. Respect reduced motion. Clean up all work, WebGL resources, listeners and observers on abort or dispose, including late async results. Handle WebGL loss and loading failure with an equally usable illustrated 2D interaction. No black or empty canvas. Vertical scrolling must remain easy. Provide keyboard equivalents, 44 px touch targets, visible focus, clear labels and good light/dark contrast.

## Verify and hand back

Use tests/verstehen-bridge.test.cjs and tests/grammar-interactions.test.cjs as examples. Add tests enumerating all 159 IDs and 542 rows. Assert meaningful state for each view, synchronized selection, correct labels and feedback context, reset, practice isolation, fallback and cleanup. Check that original media nodes, sources and Üben remain unchanged. Use the real course data. If authenticated lessons are unavailable, create a local test fixture using enhance and createActivity as in the bridge tests. Never copy private lessons, bypass access controls or commit private data.

Run node --test tests/verstehen*.test.cjs tests/grammar-interactions.test.cjs tests/ueben.test.cjs and npm run check after local asset regeneration. Inspect representative scenes in Chromium and WebKit at 320, 375, 390 and 430 px and desktop. Include reduced motion, dark mode, WebGL failure and rapid navigation. Distinguish browser emulation from real-device tests. Check git diff against the base and report every skipped check or known limitation honestly.

Push only feature/verstehen-159. Return the branch and commit SHA, a coverage table by level, the chapter-to-action mapping, test results, representative before/after screenshots and preview routes. Do not merge or deploy. The owner will review the combined preview first.
