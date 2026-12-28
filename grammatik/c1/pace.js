// A recording can be spoken faster or slower than the one its scene was timed for. Such a line
// carries `pace`, pairs of [time in the recording, time in the scene] that both only grow.
// The scene then follows the voice. A line without it runs one to one.
function between(pairs, value, from, to) {
  if (!pairs) return value;
  let i = 1;
  while (i < pairs.length - 1 && value > pairs[i][from]) i++;
  const a = pairs[i - 1],
    b = pairs[i];
  return a[to] + ((value - a[from]) * (b[to] - a[to])) / (b[from] - a[from] || 1);
}
export const clipTime = (line, scene) => between(line.pace, scene, 1, 0);
export const sceneTime = (line, clip) => between(line.pace, clip, 0, 1);
export const clipLength = (line) => (line.pace ? line.pace.at(-1)[0] : line.dur);
// where the scene of a line stands after `delta` more seconds
export function ahead(line, scene, delta) {
  if (!line?.pace || scene < 0 || scene >= line.dur) return scene + delta;
  const clip = clipTime(line, scene) + delta;
  return clip < clipLength(line) ? sceneTime(line, clip) : line.dur + clip - clipLength(line);
}
// the time a viewer spends: `rows` have the scene times start and end, `lines` belong to them
export function viewingTime(rows, lines) {
  let sum = 0;
  const from = rows.map((row, i) => {
    const start = sum;
    sum += clipLength(lines[i]) + (row.end - row.start - lines[i].dur);
    return start;
  });
  return (time) => {
    const found = rows.findIndex((row) => row.end > time);
    const i = found < 0 ? rows.length - 1 : found;
    const t = time - rows[i].start,
      line = lines[i];
    return from[i] + (t < line.dur ? clipTime(line, t) : clipLength(line) + t - line.dur);
  };
}
