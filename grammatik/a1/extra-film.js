import { createFilm } from '../uhrwerkstatt/film.js?v=1';

// The private object holds independently playable MP4 parts. One signed URL covers
// the whole film. Request only the ranges needed by the existing two-video player.
// feedback(seconds): opens the course's feedback form for this moment. from: where to start (a feedback link).
export function openPreview(cue, index, english, { feedback, from = 0 } = {}) {
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-label', english ? '3D preview' : '3D-Vorschau');
  dialog.style.cssText = 'background:#142d29;color:white;border:0;border-radius:12px;padding:0;width:min(96vw,130vh,1280px);max-width:100vw;max-height:100dvh;margin:auto';
  dialog.innerHTML = `<div style="display:grid;grid-template-rows:auto minmax(0,1fr) auto;max-height:98dvh">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:.4rem .7rem;gap:.6rem">
      <span role="status" style="margin-right:auto"></span><button type="button" class="btn sm" data-feedback hidden>★ Feedback</button><button type="button" class="btn sm">${english ? 'Close' : 'Schließen'}</button>
    </div>
    <div data-screen style="width:100%;aspect-ratio:128/85;max-height:calc(98dvh - 8rem);background:black;overflow:hidden"></div>
    <div style="display:flex;align-items:center;gap:.6rem;padding:.6rem">
      <button type="button" class="btn sm">Play</button>
      <input type="range" min="0" step="0.1" value="0" style="min-width:2rem;flex:1;accent-color:#edb471">
      <span style="font-size:.82rem;white-space:nowrap;font-variant-numeric:tabular-nums"></span>
    </div></div>`;
  const report = dialog.querySelector('[data-feedback]');
  const [close, toggle] = dialog.querySelectorAll('button:not([data-feedback])');
  const [status, time] = dialog.querySelectorAll('span');
  const stage = dialog.querySelector('[data-screen]'), seek = dialog.querySelector('input');
  seek.max = cue.seconds;
  seek.setAttribute('aria-label', english ? 'Film position' : 'Filmposition');
  document.body.append(dialog);
  try { dialog.showModal(); } catch (error) { dialog.remove(); throw error; }

  const cache = new Map();
  let offset = 0;
  const parts = index.map(([at, bytes]) => {
    const start = offset;
    offset += bytes;
    return { at, bytes, range: 'bytes=' + start + '-' + (offset - 1) };
  });
  function release(i) {
    const item = cache.get(i);
    item.controller.abort();
    if (item.url) URL.revokeObjectURL(item.url);
    cache.delete(i);
  }
  function get(i) {
    if (cache.has(i)) return cache.get(i).loading;
    const item = { controller: new AbortController() };
    const { signal } = item.controller;
    cache.set(i, item);
    item.loading = (async () => {
      const { range, bytes } = parts[i];
      const response = await fetch(cue.url, { headers: { Range: range }, signal, cache: 'no-store' });
      if (response.status !== 206) {
        await response.body?.cancel();
        throw Error('Film range unavailable');
      }
      const data = await response.blob();
      if (signal.aborted || data.size !== bytes) throw Error('Incomplete film part');
      item.url = URL.createObjectURL(data.slice(0, bytes, 'video/mp4'));
      return item.url;
    })().catch(error => {
      if (cache.get(i) === item) release(i);
      throw error;
    });
    return item.loading;
  }

  const title = dialog.getAttribute('aria-label');
  const wait = busy => { status.textContent = busy ? (english ? 'Loading…' : 'Lädt …') : title; };
  const film = createFilm({ parts, duration: cue.seconds, get, stage, before: null, poster: '', wait });
  const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  let dragging = false, ended = false;
  function update() {
    const t = dragging ? +seek.value : ended ? cue.seconds : film.currentTime;
    if (!dragging) seek.value = t;
    time.textContent = clock(t) + ' / ' + clock(cue.seconds);
    seek.setAttribute('aria-valuetext', time.textContent);
    toggle.textContent = film.paused ? (english ? 'Play' : 'Start') : 'Pause';
  }
  function playPause() {
    if (film.paused) {
      if (ended) { ended = false; film.currentTime = 0; }
      wait(false);
      film.play();
    } else film.pause();
    update();
  }
  for (const video of film.elements) {
    video.style.cssText = 'width:100%;height:100%;object-fit:contain';
    video.addEventListener('timeupdate', update);
  }
  toggle.onclick = playPause;
  if (feedback) {
    report.hidden = false;
    report.onclick = () => { film.pause(); update(); feedback(film.currentTime); };
  }
  if (from > 0 && from < cue.seconds) film.currentTime = from;
  seek.oninput = () => { dragging = true; update(); };
  seek.onchange = () => { dragging = ended = false; film.currentTime = +seek.value; update(); };
  film.addEventListener('tap', playPause);
  film.addEventListener('play', update);
  film.addEventListener('pause', update);
  film.addEventListener('ended', () => { ended = true; update(); });
  film.addEventListener('blocked', () => { status.textContent = english ? 'Tap Play to start' : 'Zum Abspielen auf Start tippen'; });
  film.addEventListener('failed', () => { status.textContent = english ? 'Could not load. Tap Play to retry.' : 'Ladefehler. Zum Wiederholen auf Start tippen.'; });
  film.addEventListener('seeked', () => {
    for (const i of cache.keys()) if (i < film.part - 1 || i > film.part + 2) release(i);
    update();
  });
  function dispose() {
    if (!dialog.isConnected) return;
    film.rest();
    for (const i of cache.keys()) release(i);
    dialog.close();
    dialog.remove();
  }
  close.onclick = dispose;
  dialog.onclose = dispose;
  wait(true);
  film.play();
  update();
  return dispose;
}
