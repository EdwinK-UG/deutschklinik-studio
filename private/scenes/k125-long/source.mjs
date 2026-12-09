import fs from 'node:fs';
import { compileScene, staging } from '../../../tools/scene-compile.mjs';
import { film, STAGING } from './staging.mjs';
import { lessonBoards } from './boards.mjs';

const WHO = { LENA: 'lena', OPA: 'opa' };
const marks = /\{[a-z]+:([^}]+)\}/g;
export const plain = (text) => text.replace(marks, '$1');
const answerText = (text) => text.replace(/[.!?]$/, '');

export function readScript(md, lang) {
  const lines = {}, acts = [];
  const add = (id, speaker, raw) => {
    const [text, gloss] = raw.split(/\s+‖\s+en:\s+/).map((s) => s.trim().replace(/\s+✗$/, ''));
    if (lines[id]) throw new Error('Duplicate script line ' + id);
    const who = speaker === 'ERZÄHLER' ? (lang === 'en' ? 'narrator' : 'elisa') : WHO[speaker];
    if (!who) throw new Error('Unknown speaker ' + speaker);
    lines[id] = { who, text, ...(gloss ? { gloss } : {}) };
  };
  for (const raw of md.split('\n')) {
    const act = /^## \d+ · (.+)$/.exec(raw);
    if (act) acts.push({ name: act[1], ids: [] });
    const line = /^([elo]\d\d) ([A-ZÄÖÜ]+): (.+)$/.exec(raw);
    if (line) {
      add(line[1], line[2], line[3]);
      acts.at(-1).ids.push(line[1]);
    }
    if (/^p\d\d /.test(raw)) {
      for (const reaction of raw.matchAll(/→ (r\d\d[a-z]?) ([A-ZÄÖÜ]+): ([^|→]+?)(?=\s*(?:\||→ r\d|$))/g)) {
        add(reaction[1], reaction[2], reaction[3]);
      }
    }
  }
  return { lines, acts };
}

const extraLines = {
  i01: ['lena', 'Hilfst du mir mit dem Protokoll? Für jede richtige Antwort kommt ein Hinweis an die Wand.', 'Will you help me with the report? Each right answer puts a clue on the wall.'],
  ok1: ['lena', 'Das passt genau.', 'That fits exactly.'],
  ok2: ['opa', 'Gut kombiniert.', 'Nicely worked out.'],
  ok3: ['lena', 'Ein guter Hinweis.', 'A good clue.'],
  fin: ['lena', 'Der Fall ist gelöst. Danke fürs Mitspielen.', 'The case is solved. Thanks for playing along.'],
};

function readPractice(md, lines, en) {
  return md.split('\n').filter((s) => /^p\d\d /.test(s)).map((raw) => {
    const match = /^(p\d\d) \(([^)]+)\) (.*?) → Antwort: (.*?)(?: \(auch richtig: (.*?)\))? \|/.exec(raw);
    if (!match) throw new Error('Invalid question ' + raw.slice(0, 3));
    const [, src, form, prompt, answer] = match;
    const id = 'r' + src.slice(1);
    const react = [id, id + 'b'].filter((key) => lines[key]);
    if (!react.length) throw new Error('Missing reaction ' + src);
    const reason = lines[react.at(-1)].text;
    if (form.includes('choice:')) {
      const options = form.split('choice: ')[1].split(' / '), right = options.indexOf(answer);
      if (right < 0) throw new Error('Missing correct option ' + src);
      const types = Object.fromEntries(options.map((_, i) => [i, reason]));
      return { src, kind: 'choice', part: form.startsWith('act') ? 'act' : 'choice', q: prompt, options, right, why: types, react };
    }
    const end = /[.!?]$/.test(answer) ? answer.at(-1) : '';
    if (form.startsWith('order:')) {
      // Two main clauses share their subject, so the player must not draw one bracket across both.
      const tiles = form.slice(7).split(' · ');
      const why = Object.fromEntries(['first', 'mid', 't_end', 'v_1', 'v_2'].map((key) => [key, reason]));
      return { src, kind: 'order', part: 'order', cue: prompt, tiles, roles: tiles.map(() => 'x'),
        first: 0, ok: [answerText(answer)], end, why, react };
    }
    const ok = [answerText(answer)];
    if (src === 'p03') {
      ok.push('Um zehn Uhr ist Opa eingeschlafen', 'Opa ist um zehn eingeschlafen', 'Um zehn ist Opa eingeschlafen');
    }
    if (src === 'p09') {
      ok.push('Den Vorhang hat der Wind zur Seite gezogen', 'Zur Seite hat der Wind den Vorhang gezogen');
    }
    const mistakes = {
      p03: ['Opa hat um zehn Uhr eingeschlafen'],
      p07: ['brang', 'bringte'],
      p08: ['fliegte'],
      p09: ['Der Wind ist den Vorhang zur Seite gezogen'],
    };
    const bad = Object.fromEntries((mistakes[src] || []).map((value) => [value, reason]));
    const answerFormat = prompt.includes('___')
      ? (en ? 'Type only the missing verb.' : 'Schreib nur die fehlende Verbform.')
      : (en ? 'Write one complete German sentence in the Perfekt.' : 'Schreib einen vollständigen Satz im Perfekt.');
    const task = src === 'p03'
      ? (en ? 'Opa fell asleep at ten o’clock. Use Opa, einschlafen and um zehn Uhr.' : 'Verwende Opa, einschlafen und um zehn Uhr.')
      : prompt;
    return { src, kind: 'type', part: 'type', cue: answerFormat + '\n' + task, ok, end, bad, why: { type: reason }, hint: reason, react };
  });
}

export function makeScene(lang, dir) {
  const en = lang === 'en';
  const md = fs.readFileSync(new URL(`../../films-b2c1/${lang}/k125.md`, dir), 'utf8');
  const { lines, acts } = readScript(md, lang);
  for (const [id, [who, text, gloss]] of Object.entries(extraLines)) lines[id] = { who, text, ...(en && { gloss }) };
  const { boards, strips } = lessonBoards(en, lines);
  const scene = film(acts, readPractice(md, lines, en), en);
  return compileScene({
    chapter: 125, level: 'B2', lang, title: md.match(/^# (.*?) —/m)[1],
    start: {
      title: en ? 'The Case of the Broken Cup' : 'Der Fall der zerbrochenen Tasse',
      text: en ? 'Investigate with Lena and Opa Sepp and build the three past tenses.' : 'Ermittle mit Lena und Opa Sepp und bilde die drei Vergangenheitszeiten.',
    },
    lines, boards, strips, acts: scene.acts, practice: scene.practice,
    parts: en ? {
      choice: 'Choose the form that fits.', act: 'Choose the form and see what happens.',
      order: 'Put the pieces in order.', type: 'Type your answer in German.',
    } : {
      choice: 'Wähle die passende Form.', act: 'Wähle die Form und schau, was passiert.',
      order: 'Ordne die Satzteile.', type: 'Schreib deine Antwort.',
    },
    why: en ? {
      first: 'Check which part comes first.', mid: 'Look again at the order of the words.', form: 'Check the verb forms.',
      type: 'Compare your answer with the question.', t_end: 'The participle goes at the end.', v_1: 'Look at the helper verb.',
      v_2: 'The helper verb belongs in position two.', caps: 'Almost. Check the capital letters.',
    } : {
      first: 'Schau, welcher Teil vorne steht.', mid: 'Schau noch einmal auf die Wortstellung.', form: 'Schau auf die Verbformen.',
      type: 'Vergleiche deinen Satz mit der Aufgabe.', t_end: 'Das Partizip kommt ans Ende.', v_1: 'Schau auf das Hilfsverb.',
      v_2: 'Das Hilfsverb steht auf Position zwei.', caps: 'Fast. Schau auf die Groß- und Kleinschreibung.',
    },
  }, 'k125', staging({ ...STAGING, practice: scene.practiceStage }));
}
