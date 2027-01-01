// How a sentence is set on the chalkboard: as many lines as give the largest letters. A line breaks best between two
// parts (·, |, →, =), never leaves a mark alone at its edge, and a table row written with | becomes one line per column.
const LINE = 55, // the height of a line at full size (39 px letters)
  MAX = 1.18;
const marks = new Set(['·', '|', '/']);

// words: the tokens of the row, spaces included; widths: how wide each is at full size.
// Gives rows [first, end, width] and the scale that fits them into w × h.
export function boardRows(words, widths, w, h) {
  const last = words.length;
  // a line without the spaces and separating marks at its edges
  const trim = (a, b) => {
    const skip = (i) => !words[i].trim() || marks.has(words[i]);
    while (a < b && skip(a)) a++;
    while (b > a && skip(b - 1)) b--;
    let width = 0;
    for (let i = a; i < b; i++) width += widths[i];
    return [a, b, width];
  };
  const breaks = []; // [place, price]: what a new line here costs
  for (let i = 1; i < last; i++) {
    if (words[i - 1].trim()) continue;
    const next = words[i],
      before = words[i - 2] || '';
    breaks.push([i, next === '|' ? -0.12 : next === '·' || before === '·' ? 0 : /^(→|=|≠|✗|✓)$/.test(next) ? 0.02 : /[,;:.!?]$/.test(before) ? 0.03 : 0.07]);
  }
  let best = null;
  const most = Math.max(1, Math.min(5, Math.floor(h / 34)));
  for (let n = 1; n <= most; n++) {
    // the n lines whose widest is narrowest, cheap breaks first
    let plans = new Map([[0, [0, 0, []]]]); // place → [widest, price, cuts]
    for (let k = 1; k <= n; k++) {
      const next = new Map();
      for (const [from, [wide, price, cuts]] of plans) {
        const ends = k === n ? [[last, 0]] : breaks.filter(([i]) => i > from);
        for (const [to, cost] of ends) {
          const row = trim(from, to);
          if (row[0] === row[1]) continue;
          const plan = [Math.max(wide, row[2]), price + cost, [...cuts, row]],
            old = next.get(to),
            worth = (p) => p[0] * (1 + p[1]);
          if (!old || worth(plan) < worth(old)) next.set(to, plan);
        }
      }
      plans = next;
    }
    const plan = plans.get(last);
    if (!plan) break;
    const scale = Math.min(MAX, h / (n * LINE), w / Math.max(1, plan[0])),
      worth = scale * (1 - plan[1] * 0.5);
    if (!best || worth > best.worth * 1.04) best = { rows: plan[2], scale, worth };
  }
  return best ? { rows: best.rows, scale: best.scale } : { rows: [[0, last, widths.reduce((a, b) => a + b, 0)]], scale: 1 };
}
