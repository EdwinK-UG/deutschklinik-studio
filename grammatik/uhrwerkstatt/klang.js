/* The sounds and voices of the practice rounds. They play through one audio context that the learner's tap wakes, so a
   phone lets them sound later, too. */
let ctx = null; const bufs = {}; let live = [];
export function wake() {
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* older phones */ }
  ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state !== 'running') ctx.resume().catch(() => {});
  return ctx;
}
export function load(name, bytes) { return bufs[name] || (bufs[name] = bytes(name).then((b) => new Promise((ok, no) => { wake().decodeAudioData(b, ok, no); })).catch((e) => { delete bufs[name]; throw e; })); }
const stop = (h) => { try { h.src.stop(); } catch { /* it had ended */ } };
export function hush(which = () => true) { live.filter(which).forEach(stop); live = live.filter((h) => !which(h)); }
// resolves with the running sound, or null when it could not be loaded
export async function play(name, bytes, { vol = 1, fx = false, still = () => true } = {}) {
  let b; try { b = await load(name, bytes); } catch { return null; }
  if (!still()) return null; const c = wake(), src = c.createBufferSource(), g = c.createGain(); g.gain.value = vol; src.buffer = b; src.connect(g); g.connect(c.destination);
  const h = { src, fx, seconds: b.duration }; h.over = new Promise((r) => { src.onended = () => { live = live.filter((x) => x !== h); r(); }; }); live.push(h); src.start(); return h;
}
document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
