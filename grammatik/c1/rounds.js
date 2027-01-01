// The ten exercises inside a C1 film, read into one shape whatever film they come from, and the check of an answer.
(() => {
'use strict';

const bare = s => { let t = String(s ?? '').replace(/<[^>]*>/g, ''), u; while ((u = t.replace(/\{\w+:([^{}]*)\}/g, '$1')) !== t) t = u; return t.replace(/\s+/g, ' ').trim(); };
const same = s => bare(s).normalize('NFC')
  .replace(/[„“”"«»‚‘]/g, '').replace(/[’`´]/g, "'").replaceAll('...', '…')
  .replace(/^…\s*,?\s*/, '').replace(/\s*([,;:])\s*/g, '$1 ').replace(/\s+/g, ' ').trim()
  .replace(/[\s.!?…,]+$/, '');
const plainLetters = s => s.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/Ä/g, 'Ae').replace(/Ö/g, 'Oe').replace(/Ü/g, 'Ue');
const first = s => s.charAt(0).toLowerCase() + s.slice(1);
const list = x => x == null ? [] : Array.isArray(x) ? x : [x];
const joined = parts => parts.join(' ').replace(/\s+([,.!?])/g, '$1');

// The beginning a task already gives („Jemand …“) stands in the field, so that only the rest is to be written.
function opening(task, answers) {
  const m = /„([^„“]*[^„“\s…])\s*…\s*“[\s.]*$/.exec(task);
  return m && answers.every(a => same(a).toLowerCase().startsWith(same(m[1]).toLowerCase())) ? m[1].trim() : '';
}

// {kind: choice | order | type, task, options, answers, lead, react: [line names], why(index, text): own hint or ''}
function read(film) {
  const own = film.rounds || film.games || film.practice || [];
  return own.map((r, i) => {
    const kind = r.kind === 'act' || r.kind === 'choice' ? 'choice' : r.kind;
    const task = bare(String(r.cue ?? r.prompt ?? r.q ?? '').replace(/\[Bild:[^\]]*\]\s*/g, ''));
    const options = list(r.opts || (r.options?.length ? r.options : null) || r.tiles).map(bare);
    let answers = r.answers || (Number.isInteger(r.right) ? [options[r.right]] : r.ok) || (kind === 'order' ? [joined(options)] : []);
    answers = answers.map(bare);
    const given = r.lead ? bare(r.lead) : '';
    if (given) answers = answers.flatMap(a => same(a).toLowerCase().startsWith(same(given).toLowerCase()) ? [a] : [given + ' ' + a]);
    const miss = (at, text) => {
      const known = Object.entries(r.bad || {}).find(([s]) => same(s).toLowerCase() === same(text).toLowerCase());
      return known?.[1] || r.why?.[at] || (kind === 'order' && (r.why?.mid || r.why?.first || Object.values(r.why || {})[0])) || r.hint || '';
    };
    return {
      i, kind, task, options, answers, react: list(r.react), why: miss, comma: r.comma ? bare(r.comma) : '',
      lead: kind === 'type' ? given || opening(task, answers) : '',
      spare: kind === 'order' && answers.every(a => same(a).replace(/[\s,]/g, '').length < same(joined(options)).replace(/[\s,]/g, '').length)
    };
  });
}

// ok · case (only capital letters differ) · comma · no
function grade(round, value) {
  const said = same(value), ok = round.answers.map(same), eq = f => ok.some(a => f(a) === f(said));
  if (!said) return 'no';
  if (round.kind === 'choice') return eq(x => x) ? 'ok' : 'no';
  if (round.kind === 'order') return eq(x => x.toLowerCase()) ? 'ok' : 'no';
  const loose = s => plainLetters(first(s));
  if (eq(loose)) return 'ok';
  if (eq(s => loose(s).toLowerCase())) return 'case';
  return eq(s => loose(s).toLowerCase().replace(/,/g, '')) ? 'comma' : 'no';
}

window.C1Rounds = { read, grade, joined, bare };
if (typeof module !== 'undefined') module.exports = window.C1Rounds;
})();
