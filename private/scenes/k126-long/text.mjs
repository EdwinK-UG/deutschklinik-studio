// Bilingual presentation data keyed to the reviewed Chapter 37 scripts.
const WHO = { 'ERZÄHLER': null, OPA: 'opa', ADLER: 'adler' };

function readScript(md, narrator) {
  const out = {};
  function add(id, who, raw) {
    if (!(who in WHO) || out[id]) throw Error('Invalid speaker or duplicate line: ' + id);
    const [text, gloss] = raw.split(/\s*‖\s*en:\s*/);
    out[id] = { who: WHO[who] || narrator, text: text.trim().replace(/\s*✗$/, ''),
      ...(gloss ? { gloss: gloss.trim().replace(/\s*✗$/, '') } : {}) };
  }
  for (const raw of md.split('\n')) {
    const spoken = /^([a-z]\d\d[a-z]?) ([A-ZÄÖÜ]+): (.+)$/.exec(raw);
    if (spoken) add(...spoken.slice(1));
    for (const reaction of raw.matchAll(/→ (r\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*?)(?= → r\d\d|$)/g)) add(...reaction.slice(1));
  }
  return out;
}

const extras = {
  i01: ['opa', 'Ein paar Fotos fehlen noch. Ziehst du eins aus der Schachtel?', 'There are a few photos left. Will you pull one out of the box?'],
  ok1: ['opa', 'Genau so.', 'Just like that.'],
  ok2: ['adler', 'Das passt.', 'That fits.'],
  ok3: ['opa', 'Gut getroffen.', 'You got it.'],
  fin: ['adler', 'Jetzt leuchten alle Fotos. Danke fürs Mitspielen.', 'All the photos are glowing now. Thanks for playing along.'],
};

const row = (at, ...c) => ({ c, ...(at ? { at } : {}) });
const rows = (...list) => ({ rows: list });
const chip = (t, at) => ({ t, ...(at ? { at } : {}) });
const chips = (...list) => ({ chips: list });
const flip = (t, to, toAt, at) => ({ morph: [{ t, to, toAt, ...(at ? { at } : {}), fx: 'flip' }] });
const board = (items, title) => ({ ...(title ? { title } : {}), items });

function readPractice(md, lines) {
  return md.split('\n').filter((line) => /^p\d\d /.test(line)).map((raw) => {
    const match = /^(p\d\d) \(([^)]+)\) (.*?) → Antwort: (.*?) \|/.exec(raw);
    if (!match) throw Error('Cannot parse practice: ' + raw);
    const [, src, form, cue, solutions] = match;
    const [answer, ...other] = solutions.split(' · auch richtig: ');
    const react = ['r' + src.slice(1), 'r' + src.slice(1) + 'b'].filter((id) => lines[id]);
    if (!react.length) throw Error('Missing practice response: ' + src);
    const reason = lines[react.at(-1)].text;
    const common = { src, cue, react };
    const sansEnd = (text) => text.replace(/[.!?]$/, '');
    if (form.includes('choice: ')) {
      const options = form.split('choice: ')[1].split(' / '), right = options.indexOf(answer);
      if (right < 0) throw Error('Missing correct option: ' + src);
      return { ...common, part: form.startsWith('act') ? 'act' : 'choice', kind: 'choice',
        q: cue.includes('___') ? cue : cue + ' ___', options, right,
        why: Object.fromEntries(options.map((_, i) => [i, reason])) };
    }
    const ok = [answer, ...other].map(sansEnd), end = answer.at(-1);
    if (form.startsWith('order: ')) {
      const tiles = form.slice(7).split(' · '), subordinate = src === 'p09';
      return { ...common, part: 'order', kind: 'order', tiles, ok, end, first: 0,
        roles: subordinate ? ['x', 'c', 'n', 'x', 't', 'x'] : ['x', 'v', 'n', 'x', 't', 't'],
        seats: subordinate ? tiles.map(() => '') : ['1', '2', '', '', '', ''],
        why: Object.fromEntries(['first', 'mid', 't_end', 'v_1', 'v_2'].map((key) => [key, reason])) };
    }
    return { ...common, part: 'type', kind: 'type', q: cue, ok, end, hint: reason, why: { type: reason } };
  });
}

export function textPack(md, lang) {
  const en = lang === 'en', t = (de, eng) => en ? eng : de;
  const lines = readScript(md, t('elisa', 'narrator'));
  for (const [id, [who, text, gloss]] of Object.entries(extras)) lines[id] = { who, text, ...(en ? { gloss } : {}) };
  const strips = {
    simple: [['Ich', 'n', 'subject'], ['{v:musste}', 'v', 'verb'], ['um drei', 'x', 'when'], ['{t:aufstehen}.', 't', 'end']],
    perfect: [['Ich', 'n', 'subject'], ['{v:habe}', 'v', 'verb'], ['um drei', 'x', 'when'], ['{t:aufstehen}', 't', 'main'], ['{e:müssen}.', 't', 'end']],
  };
  const boards = {
    e01: board([chips(chip(t('Dorfblatt', 'Village paper'), 'Frau Adler'))]),
    e02: board([chips(chip('müssen · dürfen', t('Modalverben', 'modal verbs')))], 'Das Perfekt der Modalverben'),
    e03: board([{ cards: [
      { pic: 'fotowerktag', t: t('Kindheit', 'childhood'), at: t('Kindheit', 'childhood') },
      { pic: 'fotobuero', t: t('Arbeit', 'work'), at: t('Büro', 'office') },
      { pic: 'fotosueden', t: t('Bayern · Österreich', 'Bavaria · Austria'), at: t('Süden', 'south') },
    ] }]),
    e04: board([rows(row(t('einmal', 'Once'), 'Ich {v:habe} {t:aufstehen} {e:müssen}.'),
      row(t('Und einmal', 'And once'), 'Ich {v:habe} nicht {t:gemusst}.'),
      row(t('Warum', 'why'), '?'))]),
    e05: board([{ strip: 'simple', at: 'Präteritum' }, { strip: 'perfect', at: 'Perfekt', steps: [
      { at: t('Position 2', 'position two'), mark: 'verb', label: 'Position 2' },
      { at: t('zwei Verben', 'two verbs'), mark: 'end', label: t('zwei Infinitive', 'two infinitives'), clamp: true },
    ] }]),
    e06: board([rows(row(null, '{v:haben} … {t:aufstehen} {e:müssen}'),
      row(t('Vollverb', 'main verb'), 'aufstehen', t('Vollverb', 'main verb')),
      row(t('Ganz am Ende', 'very end'), '{e:müssen}', t('Modalverb am Ende', 'modal verb at the end')))], t('Bauplan', 'Bauplan · the pattern')),
    e07: board([flip('{e:gemusst}', '{e:müssen}', t('ausgewechselt', 'substituted')), chips(chip('Ersatzinfinitiv', 'Ersatzinfinitiv'))]),
    e08: board([rows(row(null, 'Präteritum', 'Perfekt'),
      row('spielen wollen', 'wollte spielen', '{v:habe} {t:spielen} {e:wollen}'),
      row('halten können', 'konnte halten', '{v:hast} {t:halten} {e:können}'),
      row('mitspielen dürfen', 'durfte mitspielen', '{v:habe} {t:mitspielen} {e:dürfen}'),
      row('sollen', 'sollte aushelfen', '{v:hat} {t:aushelfen} {e:sollen}'))]),
    e09: board([chips(chip('Position 2: {v:haben}', t('Position', 'position')), chip(t('Ende: zwei Infinitive', 'End: two infinitives'), t('zwei Infinitive', 'two infinitives')))]),
    e10: board([rows(row('geblieben', 'Ich {e:bin} geblieben.', 'Ich {v:habe} {t:bleiben} {e:wollen}.'),
      row('gegangen', 'Ich {e:bin} gegangen.', 'Ich {v:habe} {t:gehen} {e:müssen}.'),
      row(t('immer haben', 'always haben'), '→', t('immer haben', 'always haben')))]),
    e11: board([chips(chip('{v:haben} + {t:bleiben} {e:wollen}', 'haben'))]),
    e12: board([rows(row(t('Möchte', 'ich möchte'), t('heute', 'today'), '{v:möchte}'),
      row(t('keine eigene', 'no past'), 'möchte', t('keine Vergangenheit', 'no past')),
      row('wollen', t('früher', 'back then'), '{v:wollte} · {v:habe} … {t:sehen} {e:wollen}'))]),
    e13: board([rows(row(null, 'Am Sonntag {v:habe} ich nicht {t:gemusst}.'),
      row(t('kein zweites Verb', 'no second verb'), t('zweites Verb? – keins', 'second verb? none')))]),
    e14: board([chips(chip('ge + Stamm + t', t('Partizip', 'participle'))),
      chips(chip('{t:gekonnt}', 'gekonnt'), chip('{t:gemusst}', 'gemusst'), chip('{t:gedurft}', 'gedurft')),
      chips(chip('{t:gewollt}', 'gedurft'), chip('{t:gesollt}', 'gedurft'), chip('{t:gemocht}', 'gedurft'))]),
    e15: board([rows(row('gesehen', 'Ich {v:habe} das Spiel {t:gesehen}.'),
      row('gehört', 'Ich {v:habe} die Band geh{e:ö}rt.'),
      row('gelassen', 'Ich {v:habe} den Hut im Gasthaus {t:gelassen}.'),
      row(t('später', 'later'), t('mit zweitem Verb: später, auf C1', 'with a second verb: later, at C1')))], t('Allein: Partizip', 'On their own: participle')),
    e16: board([rows(row(t('erzählt', 'told it'), 'Perfekt', '{v:habe} … {t:aufstehen} {e:müssen}'),
      row(t('Präteritum', 'Präteritum'), 'Präteritum', '{v:musste} … {t:aufstehen}'),
      row(t('natürlicher', 'more natural'), '✓', t('meistens Präteritum', 'usually Präteritum')))]),
    e17: board([chips(chip(t('Im Süden: Perfekt üblich', 'In the south: Perfekt is common'), t('Süden', 'south')))]),
    e18: board([rows(row(t('vor den zwei', 'before the two'), '…, weil ich um drei {v:habe} {t:aufstehen} {e:müssen}.'),
      row(t('einfacher', 'simpler'), '…, weil ich um drei {t:aufstehen} {v:musste}.'))]),
    e19: board([rows(row(t('immer haben', 'always take haben'), '✗ ich {e:bin} bleiben wollen', '✓ ich {v:habe} {t:bleiben} {e:wollen}'),
      row(t('zweiten Verb', 'second verb'), '✗ gehen {e:gemusst}', '✓ {t:gehen} {e:müssen}'),
      row(t('andersherum', 'other way round'), '✗ Das habe ich nicht {e:können}.', '✓ Das {v:habe} ich nicht {t:gekonnt}.'))]),
    e20: board([rows(row(t('Infinitive', 'infinitives'), '✗ Brezeln {e:geformt} können', '✓ Brezeln {t:formen} {e:können}'),
      row(t('Nebensatz', 'subordinate clause'), '✗ weil er {e:musste} aufstehen', '✓ weil er {t:aufstehen} {v:musste}'))]),
    e21: board([rows(row(t('Merksatz', 'little rhyme'), 'Zweites Verb dabei – dann hat das ge frei.',
      ...(en ? ['Second verb there? Then ge has the day off.'] : [])),
      row(t('allein', 'on its own'), 'ge + Stamm + t'))]),
    e22: board([rows(row(t('Erstens', 'One'), '1', '{v:haben} … {t:warten} {e:müssen}'),
      row(t('Zweitens', 'Two'), '2', t('immer haben · möchte → wollen', 'always haben · möchte → wollen')),
      row(t('Drittens', 'Three'), '3', t('Modalverb allein, ohne Umlaut', 'Modal alone, no umlaut') + ': {t:gekonnt} · {t:gemusst} · {t:gedurft}'),
      row('Sehen, hören', '', '{t:gesehen} · geh{e:ö}rt · {t:gelassen}'),
      row(t('Gehört behält', 'gehört keeps'), '', t('Behält sein {e:ö}.', 'Keeps its {e:ö}.')),
      row(t('viertens', 'four'), '4', t('meistens Präteritum', 'usually Präteritum') + ': Ich {v:musste} {t:warten}.'))], t('Zusammenfassung', 'Summary')),
    e23: board([flip('Was {v:soll} das?', 'Was {v:hat} das denn {t:gesollt}?', 'Was hat das denn', 'Was soll das'),
      chips(chip(t('Das war unnötig.', 'That was pointless.'), t('unnötig', 'pointless')))]),
    e24: board([chips(chip('Üben · Neu', 'Üben'), chip('Sprechen', 'Sprechen'))], t('So übst du weiter', 'Keep practising')),
    e25: board([chips(chip(t('▶ Mitspielen', '▶ Play along'), t('Mitspielen', 'Play along')))]),
  };
  const cue = {
    replacement: t('ausgewechselt', 'substituted'), shop: t('Samstags', 'on Saturdays'), helper: t('immer mit haben', 'always form'),
    dayOff: t('dann hat das ge frei', 'gets the day off'), notes: t('Sie nimmt', 'She uses'),
    dots: t('ohne Umlaut', 'without an umlaut'), modal: t('letzten Platz', 'very last place'), clause: t('vor den zwei', 'before the two'),
  };
  return { lines, strips, boards, practice: readPractice(md, lines),
    acts: [...md.matchAll(/^## \d+ · (.+)$/gm)].map((m) => m[1]), cue };
}
