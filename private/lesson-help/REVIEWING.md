# Reviewing the translated A1–B1 explanations

You are an independent reviewer. Other agents translated the explanation texts of the A1–B1 grammar chapters following
`.local/lesson-help/TRANSLATING.md` (read it first: the rules there are the standard you review against). You did not
write these translations. Your job is to find and fix every error, with the German original as the reference.

## What you review

For each chapter in your assignment:

- German texts: `.local/lesson-help/source/k<n>.json` (`strings`, in reading order).
- Translation: `.local/lesson-help/<lang>/k<n>.json` (`map`: German text → translation). A German text that is not in
  the map is shown in German on the page.

Read every pair. Check, in this order of importance:

1. **The grammar statement is correct and complete.** Nothing added, nothing left out, no condition, exception or
   number changed. A wrong or misleading rule is the most serious error.
2. **German that is taught stays German**, character for character: example words and sentences, forms, `{x:…}`
   tokens, words in „…“ that are examples. A translated example is a serious error. (German in „…“ that is only a gloss
   of a meaning may be translated.)
3. **Nothing that must be translated was left out.** A German explanation, label, title or instruction missing from the
   map stays German on the page: add it. Leave out only German being taught.
4. **German grammar names** stay German with a gloss where helpful, as in the brief; the glossary terms are used
   consistently, also across chapters.
5. **Words of the page.** The page's own buttons are translated (table below). When an explanation names a button,
   it must use the same word as the button in that language, e.g. a German text saying `bei jedem „Neu“` must say
   "each time you press “New”" in English.
6. **Natural, clear language** for an A1–B1 learner, addressed to one learner (English "you", French « tu »,
   Swahili *wewe*), in the tone of a friendly teacher. For Swahili: natural Kenyan Swahili, correct noun-class
   agreement, no word-by-word German syntax.
7. Typography: French uses a non-breaking space before : ; ? ! and inside « », and ’ as apostrophe; be consistent with
   the existing files.

| German button | en | fr | sw |
|---|---|---|---|
| Prüfen | Check | Vérifier | Kagua |
| Lösung zeigen | Show solution | Voir la solution | Onyesha jibu |
| Neu | New | Recommencer | Upya |
| Lösung (speaking cards) | Solution | Solution | Jibu |
| Merksatz (label) | Remember | À retenir | Kumbuka |

## How you fix

- Edit the map with a script (Python `json.load` / `json.dump(..., ensure_ascii=False, indent=1)`), never by retyping
  keys. Keys must stay exact copies of the German.
- After each chapter run `node tools/lesson-help/check.cjs <lang> <n>` from `/Users/edwin/woerterbuch`; it must show
  0 errors. Warnings about German quotes: fix the real ones.
- Keep a log at `.local/lesson-help/review/<lang>-<first>-<last>.md`: for each change, the chapter, the German key
  (shortened), old → new, and one word for the kind (rule, example, missing, term, button, style). Style-only changes:
  make them when they clearly help a learner; do not rewrite good sentences to your taste.
- Work only in `.local/lesson-help/<lang>/` and your log. Do not commit or run git commands that change anything. The
  material is private: do not copy it anywhere else.

## When you finish

Report: chapters reviewed; number of changes by kind; the most serious errors you found (quote German → wrong → fixed);
anything you could not decide; and the final `check.cjs` summary line for your chapters.
