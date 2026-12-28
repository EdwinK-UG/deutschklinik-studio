// Only override beats that need a different performance. A null cue rests
// the speaker's hands. Keep other characters' gestures and blocking intact.
const reactions = {
  31: { o01:'think' },
  32: { a01:'think', l01:'surprised', l05:null },
  33: { mx01:'think', mx06:'laugh' },
  34: { l01:'surprised', mx05:null, mx11:'surprised' },
  35: { o02:'surprised', mi09:'cheer' },
  36: { fi03:'think', fi09:'cheer', fi10:'think' },
  37: { mi01:'think', mi06:'point', o09:'point', o11:'think' },
  38: { mx01:'point', mx03:'laugh', mx06:'think' },
  39: { l01:'think', o02:'laugh' },
  40: { l01:'think', a01:'laugh' },
  41: { mi01b:'cheer', h04:null, h05:'think', h06:'laugh' },
  42: { lv01:'think', mx01:'laugh', lv03a:null, mx06:'surprised' },
  43: { fi01:'think', mi01:'point', mi06:'point' },
  44: { l05:'think', o05:null, l08:'surprised' },
  45: { mi01:'wave', o03:'surprised' },
  46: { h01:'think', h05:null, h06:'think' },
  47: { mx05:'pull', mx07:'surprised' },
  48: { mi01:'think', mx03:'laugh', o05:'surprised' },
  49: { mi01:'cheer', mi02:'point', a07:'surprised' },
  50: { o01:'think', mi02:'point', mi06:'point', o05:'laugh' },
};

// Reveal the second example at the comparison or explanation, instead
// of showing the learner the answer while asking the question.
const reveals = {
  33: { e03:.58, e12:.24, e17:.52 }, 34: { e11:.52 }, 37: { e09:.42 },
  41: { e01:.30 }, 42: { e04a:.45, e07:.68 }, 43: { e08:.55, e18:.42 },
  45: { e06:.56 }, 46: { e05:.60 }, 49: { e19:.36 },
};

function stageReaction(beat, line, who, pose) {
  for (const step of [...beat]) {
    if (!step.trig?.[who]) continue;
    delete step.trig[who];
    if (!Object.keys(step.trig).length) beat.splice(beat.indexOf(step), 1);
  }
  if (!pose) return;
  const index = beat.indexOf(line);
  if (pose === 'laugh' || pose === 'surprised') {
    beat.splice(index, 1, { face:{ [who]:pose } }, line, { calm:[who] });
  } else {
    const delay = beat.some(step => step.walk?.[who] != null) ? .58 : .16;
    beat.splice(index, 0, { cues:[[delay, { trig:{ [who]:pose } }]] });
  }
}

export function directA2(scene) {
  const cast = reactions[scene.chapter] || {};
  for (const act of scene.acts) {
    for (const beat of act.beats) {
      const line = beat.find(step => Object.hasOwn(cast, step.say));
      if (line) stageReaction(beat, line, scene.lines[line.say].who, cast[line.say]);
    }
  }
  for (const [id, at] of Object.entries(reveals[scene.chapter] || {})) {
    const row = scene.boards?.[id]?.items[0]?.rows?.[1];
    if (row) row.at ??= at;
  }
  const rows = id => scene.boards?.[id]?.items[0]?.rows;
  // Finn gives the answer after the thinking pause. Keep the blank until then.
  if (scene.chapter === 36 && rows('e16')?.length === 2) {
    const answer = rows('e16').pop();
    scene.boards.fi12 ??= { items:[{ rows:[answer] }] };
  }
  // The lesson is matching six people to the forms of one modal verb.
  // Group singular and plural side by side, keeping the next quiz offscreen.
  if (scene.chapter === 41) {
    const table = rows('e09a');
    if (table?.length === 6) {
      const [subjects, forms] = table.slice(0, 2).map(row => row.c[0].split(' · '));
      if (subjects.length === 6 && forms.length === 6) {
        const pair = i => subjects[i] + ' {de:' + forms[i] + '}';
        table.splice(0, table.length, ...[0,1,2].map(i => ({ c:[pair(i), pair(i+3)] })));
      }
    }
    const prompt = rows('e09b')?.[0]?.c;
    if (prompt) prompt[0] = prompt[0].replace('musstet', '___').replace('spielen?', '___?');
  }
  if (scene.chapter === 44) {
    const prompt = rows('e09')?.[0]?.c;
    if (prompt) prompt[0] = prompt[0].replace('an den Schalter', '___ den Schalter');
  }
  if (scene.chapter === 46 && rows('e10')?.length === 2) rows('e10').pop();
  // Each guest gets a separate introduction. Only show the cat column
  // during the first example, before the other animals have appeared.
  if (scene.chapter === 48 && rows('e03')?.length === 4) {
    for (const row of rows('e03').slice(0, 3)) {
      const cells = row.c[0].split(' · ');
      if (cells.length === 5) row.c = [cells[0] + ' · {de:' + cells[3] + '}'];
    }
  }
  if (scene.chapter === 49 && rows('e19')?.length === 2) {
    rows('e19')[1].c = ['schneller {e:als}   ·   nicht so schnell {e:wie}'];
  }
  highlight(scene);
}

// Keep repeated contrasts legible on a small screen. Highlight the actual
// word on the board, without changing its spelling or existing markup.
const focus = {
  31:'muss|hänge|kannst|aufhängen|auf|an|abholen',
  32:'deshalb|sonst|dann|danach|trotzdem|denn',
  33:'wenn|weil|dass|wann', 34:'doch|mal|denn|ja|aber|eigentlich',
  35:'mich|mir|ihm|ihn|dir|dich|der|dem|den', 36:'mir|dir|uns|ihm|ihn|dich',
  37:'wer|wen|wem|was|wofür|womit', 38:'mich|dich|sich|uns|euch',
  39:'bin|ist|sind|habe|haben|sein', 40:'ge|iert|en|t',
  41:'durfte|durften|konnte|konnten|musste|mussten|wollte|sollte',
  42:'hatte|hatten|war|waren|ging|musste|konnte|wollte',
  43:'im|in|ins|auf|aufs|ans|am|unter|über|vor|hinter|neben|zwischen',
  44:'zu|zum|zur|nach|in|ins|ans|auf', 45:'in|im|an|am|auf|bei|beim',
  46:'aus|von|vom', 47:'e|er|en|es', 48:'en|er|e|em|es',
  49:'als|wie|mehr|besser|lieber', 50:'chen|lein|ung|in|innen|er',
};

function highlight(scene) {
  if (!focus[scene.chapter]) return;
  const word = new RegExp('(^|[^\\p{L}])(' + focus[scene.chapter] + ')(?![\\p{L}])', 'giu');
  for (const board of Object.values(scene.boards || {})) {
    for (const item of board?.items || []) {
      for (const row of item.rows || []) {
        row.c = row.c.map(text => text.includes('{') ? text : text.replace(word, '$1{de:$2}'));
      }
    }
  }
}
