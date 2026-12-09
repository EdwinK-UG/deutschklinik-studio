/* k125 · The wall's explanations follow the recorded words in each language. */
export function lessonBoards(en, lines) {
  const t = (de, english) => en ? english : de;
  const at = (de, english) => t(de, english);
  const row = (cue, ...c) => ({ c, ...(cue == null ? {} : { at: cue }) });
  const rows = (...list) => ({ rows: list });
  const chip = (text, cue) => ({ t: text, ...(cue == null ? {} : { at: cue }) });
  const chips = (...list) => ({ chips: list });
  const board = (...items) => ({ items });
  const title = (text, ...items) => ({ title: text, items });
  const flip = (from, to, cue) => ({ t: from, to, toAt: cue, fx: 'flip' });
  const photo = (pic, text, cue) => ({ pic, t: text, ...(cue == null ? {} : { at: cue }) });
  const photos = (...list) => ({ cards: list });
  const strip = (name, steps) => ({ strip: name, steps });
  const mark = (cue, id, label) => ({ at: cue, mark: id, ...(label ? { label } : {}) });
  const form = (cue, text) => row(cue, text);

  const strips = {
    opa: [['Opa', 'n', 'sub'], ['ist', 'v', 'aux'], ['gestern schon um zehn', 'x', 'mid'], ['eingeschlafen.', 't', 'part']],
    gestern: [['Gestern', 'x', 'time'], ['ist', 'v', 'aux'], ['Opa schon um zehn', 'n', 'sub'], ['eingeschlafen.', 't', 'part']],
  };

  const boards = {
    e01: board(chips(chip(t('Sonntagmorgen bei Lena', 'Sunday morning at Lena’s')))),
    e02: title(t('Drei Formen der Vergangenheit', 'Three past tenses'), rows(
      row('Perfekt', 'Perfekt', '{v:ist} {t:zerbrochen}'),
      row('Plusquamperfekt', 'Plusquamperfekt', '{v:war} {t:zerbrochen}'),
      row('Präteritum', 'Präteritum', '{v:zerbrach}'),
    )),
    e03: board(photos(
      photo('email', 'Ich {v:habe} dir eine Mail {t:geschickt}.', at('Gespräch', 'conversation')),
      photo('zeitung', 'Der Zug {v:kam} zu spät.', at('Zeitung', 'paper')),
      photo('fachbuch', 'Es {v:war} einmal …', at('Geschichte', 'story')),
    )),
    e04: title(t('Einmal ist, einmal hat?', 'Why ist here and hat there?'), rows(
      form(null, 'Die Tasse {v:ist} {t:zerbrochen}.'),
      form(null, 'Wer {v:hat} sie {t:gestoßen}?'),
    )),
    e05: board(rows(
      row(at('Präsens', 'present'), 'Perfekt', t('Präsens + Partizip II', 'Present + Partizip II'), '{v:ist} {t:gesprungen} · {v:hat} {t:geschlafen}'),
      row(at('Präteritum', 'Präteritum'), 'Plusquamperfekt', 'Präteritum + Partizip II', '{v:war} {t:gesprungen} · {v:hatte} {t:geschlafen}'),
    )),
    e06: title(t('Das Partizip bleibt gleich', 'The participle stays the same'), { morph: [
      flip('{v:ist} {t:gelandet}', '{v:war} {t:gelandet}', at('Plusquamperfekt', 'Plusquamperfekt')),
      flip('{v:hat} {t:geschlafen}', '{v:hatte} {t:geschlafen}', at('Plusquamperfekt', 'Plusquamperfekt')),
    ] }, chips(chip('ich {v:bin} · du {v:bist} · wir {v:waren}', 'ich bin'))),
    e07: title('Satzklammer',
      strip('opa', [mark(at('Position 2', 'position two'), 'aux', t('Position 2', 'Position 2')), { ...mark(at('ganz am Ende', 'right at the end'), 'part', t('Ende', 'End')), clamp: true }]),
      strip('gestern', [{ ...mark(at('rückt', 'moves'), 'sub', 'Subjekt'), clamp: true }]),
    ),
    e08: title('sein oder haben?', rows(
      form(at('Grundbedingung', 'basic condition'), t('sein nur ohne Akkusativobjekt', 'sein only with no Akkusativ object')),
      form(at('drei Bedeutungen', 'three meanings'), t('Dazu passt eine von drei Bedeutungen', 'Plus one of three meanings')),
    )),
    e09: title(t('1 · Bewegung', '1 · Movement'), rows(
      form(null, 'Mimi {v:ist} auf den Tisch {t:gesprungen}.'),
      form(at('Bewegung', 'meaning'), 'gehen · kommen · fliegen · fallen · springen · reisen'),
    )),
    e10: title(t('2 · Wechsel des Zustands', '2 · Change of state'), rows(
      form(at('eingeschlafen', 'eingeschlafen'), 'Opa {v:ist} {t:eingeschlafen}.'),
      form(at('zerbrochen', 'zerbrochen'), 'Die Tasse {v:ist} {t:zerbrochen}.'),
      form(at('Zustand', 'state changes'), 'einschlafen · aufwachen · wachsen · werden · sterben'),
    )),
    e11: title(t('3 · Etwas geschieht', '3 · Something happens'), rows(
      form(at('passiert', 'passiert'), 'Was {v:ist} {t:passiert}?'),
      form(at('Ereignis', 'event'), 'passieren · geschehen · gelingen · misslingen · scheitern'),
    )),
    e12: title(t('sein und bleiben', 'sein and bleiben'), rows(
      form(null, t('Kein Wechsel, trotzdem sein', 'No change, still sein')),
      form(at('trotzdem', 'still'), '{v:ist} {t:gewesen} · {v:ist} {t:geblieben}'),
    )),
    e13: title(t('haben ist der Normalfall', 'haben is the usual helper verb'), rows(
      row(at('Akkusativobjekt', 'Akkusativ object'), 'Akkusativobjekt', 'Wer {v:hat} {a:die Tasse} {t:gestoßen}?'),
      row(at('ohne Bewegung', 'without movement'), t('Ohne Bewegung oder Wechsel', 'No movement or change'), 'Opa {v:hat} {t:geschlafen}.'),
    )),
    e14: title('reflexiv → haben', rows(
      form(at('sich', 'sich'), 'Mimi {v:hat} {e:sich} {t:versteckt}.'),
      form(at('Bewegung', 'movement'), 'Ich {v:bin} nach Leipzig {t:gezogen}.'),
      form(at('Aber:', 'But:'), 'Ich {v:habe} {e:mich} {t:verlaufen}.'),
    )),
    e15: title(t('Ohne Objekt · mit Objekt', 'Without an object · with an object'), rows(
      row(at('Antwort', 'answer'), 'Die Tasse {v:ist} {t:zerbrochen}.', 'Mimi {v:hat} {a:die Tasse} {t:zerbrochen}.'),
      row('schmelzen', 'Die Butter {v:ist} {t:geschmolzen}.', 'Die Sonne {v:hat} {a:die Butter} {t:geschmolzen}.'),
      row('fliegen', 'Opa {v:ist} nach Rom {t:geflogen}.', 'Die Pilotin {v:hat} {a:den Airbus} {t:geflogen}.'),
      row('ziehen', 'Lena {v:ist} hierher {t:gezogen}.', 'Der Wind {v:hat} {a:den Vorhang} zur Seite {t:gezogen}.'),
    )),
    e16: board(rows(
      row(at('Rad fahren', 'Rad fahren'), t('Kein Objekt → sein', 'No object → sein'), 'Rad fahren · Ski laufen · Schlittschuh laufen'),
      row(at('Ich bin Rad', 'Ich bin Rad'), 'sein', 'Ich {v:bin} Rad {t:gefahren}.'),
      row(at('Aber:', 'But:'), t('Objekt → haben', 'Object → haben'), 'Ich {v:habe} {a:das Rad} in den Keller {t:gefahren}.'),
    )),
    e17: title('Präteritum', chips(chip(t('Einfache Form ohne Hilfsverb', 'Simple form without a helper verb')))),
    e18: title('Präteritum', rows(
      row(null, '', t('Regelmäßig', 'Regular'), t('Unregelmäßig', 'Irregular'), t('Gemischt', 'Mixed')),
      row(null, 'ich', 'frag{e:te}', 'flog', 'brach{e:te}'),
      row(null, 'du', 'frag{e:test}', 'flog{e:st}', 'brach{e:test}'),
      row(null, 'er/sie/es', 'frag{e:te}', 'flog', 'brach{e:te}'),
      row(null, 'wir', 'frag{e:ten}', 'flog{e:en}', 'brach{e:ten}'),
      row(null, 'ihr', 'frag{e:tet}', 'flog{e:t}', 'brach{e:tet}'),
      row(null, 'sie/Sie', 'frag{e:ten}', 'flog{e:en}', 'brach{e:ten}'),
    ), chips(chip(t('Stamm auf t/d: wartete, redete', 'Stem ends in t/d: wartete, redete'), at('wartete', 'wartete')),
      chip(t('ich flog · er flog: ohne Endung', 'ich flog · er flog: no ending'), at('keine Endung', 'no ending')))),
    e19: title(t('Gemischt: neuer Stamm + te', 'Mixed: new stem + te'), rows(
      form(null, 'bringen → brachte · denken → dachte'),
      form(null, 'kennen → kannte · wissen → wusste'),
      form(null, 'brennen → brannte · rennen → rannte · nennen → nannte'),
      form(null, 'senden → sandte / sendete · wenden → wandte / wendete'),
    )),
    e20: title(t('Zwei Stolpersteine', 'Two tricky forms'), rows(
      form(at('Konsonanten', 'consonants'), 'ziehen – zog – gezogen · sitzen – saß – gesessen · gehen – ging – gegangen'),
      form(at('bei du', 'with du'), 'du {e:aßest} / du {e:aßt}'),
    )),
    e21: title('Akkusativobjekt → haben', { morph: [
      flip('✗ Mimi {e:ist} die Tasse gestoßen.', '✓ Mimi {v:hat} {a:die Tasse} {t:gestoßen}.', at('Akkusativobjekt', 'Akkusativ object')),
    ] }),
    e22: title(t('Typische Fehler', 'Common mistakes'), { morph: [
      flip('✗ ich bin mich verlaufen', '✓ ich {v:habe} {e:mich} {t:verlaufen}', at('Mit sich', 'With sich')),
      flip('✗ er hat aufgewacht', '✓ er {v:ist} {t:aufgewacht}', at('Wechsel', 'change')),
      flip('✗ fliegte · gebringt', '✓ flog · gebracht', at('Formen', 'forms')),
    ] }),
    e23: title(t('Eselsbrücke', 'A way to remember'), rows(
      form(at('Anfassen', 'grab'), t('Akkusativobjekt zum Anfassen → haben', 'An Akkusativ object to grab → haben')),
      form(at('Weg', 'movement'), t('Ohne Objekt: Weg · Wechsel · Ereignis → sein', 'No object: movement · change · event → sein')),
      form(at('bleiben', 'bleiben'), '+ sein und bleiben'),
    )),
    e24: title(t('Zusammenfassung', 'Summary'), rows(
      row(at('Erstens', 'One'), '1', t('Perfekt: {v:ist}/{v:hat} · Plusquamperfekt: {v:war}/{v:hatte} · jeweils + Partizip II', 'Perfekt: {v:ist}/{v:hat} · Plusquamperfekt: {v:war}/{v:hatte} · both + Partizip II')),
      row(at('Zweitens', 'Two'), '2', t('sein: ohne Objekt · Weg, Wechsel, Ereignis · sein, bleiben', 'sein: no object · movement, change, event · sein, bleiben')),
      row(at('Drittens', 'Three'), '3', t('haben: Akkusativobjekt · reflexiv · Normalfall', 'haben: Akkusativ object · reflexive · usual case')),
      row(at('viertens', 'four'), '4', 'Präteritum: {v:fragte} · {v:flog} · {v:brachte}'),
    )),
    e25: title(t('Bonus-Tipp', 'Bonus tip'), rows(
      row(at('Süden', 'south'), t('Süden, Österreich, Schweiz', 'South, Austria, Switzerland'), '{v:ist} {t:gesessen} · {v:ist} {t:gestanden} · {v:ist} {t:gelegen}'),
      row(at('Norden', 'northern'), t('Norden und Mitte', 'North and centre'), '{v:hat} {t:gesessen}'),
    )),
    e26: title(t('So übst du weiter', 'Keep practising'), chips(chip('Üben', 'Üben'), chip('Sprechen', 'Sprechen'))),
    e27: board(chips(chip(t('▶ Mitspielen', '▶ Play along'), at('Mitspielen', 'Play along')))),
  };
  // Catch spelling or punctuation differences in localized cues before generating either film.
  for (const [id, spec] of Object.entries(boards)) {
    const text = lines[id].text.replace(/\{[a-z]+:([^}]+)\}/g, '$1');
    for (const item of spec.items) for (const values of Object.values(item)) {
      if (!Array.isArray(values)) continue;
      for (const part of values) for (const cue of [part.at, part.toAt]) {
        if (typeof cue === 'string' && !text.includes(cue)) throw new Error(`Board ${id} uses a cue absent from the ${t('German', 'English')} line: ${cue}`);
      }
    }
  }
  return { boards, strips };
}
