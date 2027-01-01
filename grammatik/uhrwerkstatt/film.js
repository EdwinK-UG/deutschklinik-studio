/* One long film from several short files. The film comes in parts (the chapter's private recordings): the first one is
   short, so that the picture moves soon after the tap, and the next ones load while it plays. Two video elements take
   turns: one plays, the other waits with the next part. To the page the whole behaves like one video.

   Phones: a video may only sound after a tap. Both elements are woken inside the first tap and then stay allowed, also
   when they get another file later. Each part is fetched whole and played from memory (see docs/film-narration.md). */
export function createFilm({ parts, duration, get, stage, before, poster, wait, at = 0, limit = null }) {
  const ev = new EventTarget(), say = (n) => ev.dispatchEvent(new Event(n)), last = parts.length - 1;
  const E = [0, 1].map((i) => {
    const e = document.createElement('video'); e.className = 'vid'; e.playsInline = true; e.setAttribute('webkit-playsinline', ''); e.preload = 'auto'; e.poster = poster; e.piece = -1; e.hidden = i > 0; e.tabIndex = -1; e.setAttribute('aria-hidden', 'true');
    stage.insertBefore(e, before); return e;
  });
  let cur = 0, k = 0, want = false, awake = false, job = 0, target = 0;      // target: the wished place while a part is on its way
  const partAt = (t) => { let i = last; while (i && t < parts[i].at - 0.001) i--; return i; };
  const saver = () => navigator.connection?.saveData;

  function give(e, i, url) { e.pause(); e.piece = i; e.inline = false; e.src = url; }
  function drop(e) { e.piece = -1; e.pause(); e.removeAttribute('src'); e.load(); }
  // the next part waits in the resting element; the one after it is fetched, too
  async function ahead() {
    const id = job, i = k + 1; if (i > last || (limit && parts[i].at >= limit())) return;      // limit: where the section of the guided lesson ends
    try { const url = await get(i), o = E[1 - cur]; if (id === job && o.piece !== i) give(o, i, url); if (id === job && i < last && !limit && !saver()) await get(i + 1); } catch { /* asked for again when the film gets there */ }
  }
  const until = (e, names, ok, ms) => new Promise((resolve, reject) => {
    if (ok()) return resolve();
    const off = () => { clearTimeout(timer); names.forEach((n) => e.removeEventListener(n, on)); e.removeEventListener('error', bad); };
    const on = () => { if (ok()) { off(); resolve(); } }, bad = () => { off(); reject(e.error || Error('film part')); }, timer = setTimeout(() => { off(); reject(Error('film part timed out')); }, ms);
    names.forEach((n) => e.addEventListener(n, on)); e.addEventListener('error', bad);
  });
  // some phones cannot open a file from memory at the first try: hand over the same bytes once more, written out
  const written = async (url) => { const b = await (await fetch(url)).blob(); return new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(b); }); };

  async function show(i, t) {
    const id = ++job; target = parts[i].at + t; if (i !== k) E[cur].pause();
    const slow = setTimeout(() => { if (id === job && awake) wait(true, i); }, 250);
    try {
      const url = await get(i); if (id !== job) return;
      let e = E.find((x) => x.piece === i); if (!e) { e = E[cur].piece < 0 ? E[cur] : E[1 - cur]; give(e, i, url); }
      const ready = async () => {
        await until(e, ['loadedmetadata'], () => e.readyState >= 1, 15000); if (id !== job) return;
        if (Math.abs(e.currentTime - t) > 0.03) e.currentTime = Math.min(t, Math.max(0, (e.duration || Infinity) - 0.05));
        await until(e, ['loadeddata', 'canplay', 'seeked'], () => e.readyState >= 2 && !e.seeking, 15000);
      };
      try { await ready(); } catch (err) { if (id !== job || e.inline) throw err; const data = await written(url); if (id !== job) return; e.inline = true; e.src = data; await ready(); }
      if (id !== job) return;
      const n = E.indexOf(e); if (n !== cur) { E[cur].pause(); e.hidden = false; E[cur].hidden = true; cur = n; }
      k = i; target = null; clearTimeout(slow); wait(false); say('seeked');
      if (want) roll();
      ahead();
    } catch (err) {
      clearTimeout(slow); if (id !== job) return;
      E.forEach((x) => { if (x.piece === i) x.piece = -1; }); want = false; wait(false); say('pause'); say('failed');
    }
  }
  function roll() {
    const e = E[cur], p = e.play();
    if (p) p.catch((err) => { if (err?.name === 'NotAllowedError' && want && e === E[cur]) { want = false; say('pause'); say('blocked'); } });
  }
  E.forEach((e) => {
    e.addEventListener('ended', () => { if (e !== E[cur] || e.piece !== k || target !== null) return; if (k < last) show(k + 1, 0); else { want = false; say('pause'); say('ended'); } });
    e.addEventListener('playing', () => { if (e === E[cur] && want) say('play'); });
    // the phone or a headset paused it
    e.addEventListener('pause', () => { if (e === E[cur] && want && target === null && !e.ended && e.piece === k) { want = false; say('pause'); } });
    e.addEventListener('click', () => say('tap'));
  });
  const api = {
    get currentTime() { return target ?? parts[k].at + E[cur].currentTime; },
    set currentTime(t) { t = Math.max(0, Math.min(duration - 0.1, t)); const i = partAt(t); if (target === null && i === k && E[cur].piece === i) E[cur].currentTime = t - parts[i].at; else show(i, t - parts[i].at); },
    get duration() { return duration; }, get settled() { return target === null; }, get paused() { return !want; }, get part() { return k; }, elements: E,
    play() {
      want = true;
      if (!awake) {      // inside the tap: both elements may sound from now on
        awake = true;
        for (const e of E) { if (e === E[cur] && target === null) continue; const p = e.play(); if (p) p.catch(() => {}); e.pause(); if (e.piece >= 0 && e.readyState >= 1 && target === null) e.currentTime = 0; }
      }
      if (target === null) roll(); else show(partAt(target), target - parts[partAt(target)].at);
    },
    pause() { want = false; E[cur].pause(); say('pause'); },
    // gives the phone's sound to the practice rounds; play() goes on where it was
    rest() { const t = api.currentTime; want = false; ++job; E.forEach(drop); target = t; wait(false); say('pause'); },
    place(x) { E.forEach((e) => { e.style.objectPosition = x; }); },
    addEventListener: (n, f) => ev.addEventListener(n, f),
  };
  api.currentTime = at;
  return api;
}
