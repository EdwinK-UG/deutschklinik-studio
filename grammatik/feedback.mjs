// Feedback on any part of the A1 course. One small form (stars, a few choices, one box), and with it the exact place
// it came from, so whoever reads it can open that spot again. Sent to the Worker (POST /grammar-feedback, the same
// pipeline as the reports on explanations); nothing about the person is sent.
export const REASONS = ['hard', 'mistake', 'sound', 'picture', 'broken', 'good'];
const TXT = {
  en: { open: 'Feedback', title: 'Feedback', rate: 'Your rating', hard: 'Hard to understand', mistake: 'There is a mistake', sound: 'Sound', picture: 'Picture or film', broken: 'Something broke', good: 'I like it',
    note: 'Tell us more (optional). Please leave out personal details.', send: 'Send', close: 'Close', need: 'Give stars, pick an option or write something.',
    sending: 'Sending …', thanks: 'Thank you! Your feedback was received.', local: 'Preview: saved on this device only.', fail: 'That did not work. Please try again.' },
  de: { open: 'Feedback', title: 'Feedback', rate: 'Deine Bewertung', hard: 'Schwer zu verstehen', mistake: 'Da ist ein Fehler', sound: 'Ton', picture: 'Bild oder Film', broken: 'Etwas geht nicht', good: 'Gefällt mir',
    note: 'Erzähl uns mehr (freiwillig). Bitte ohne persönliche Daten.', send: 'Senden', close: 'Schließen', need: 'Gib Sterne, wähle etwas aus oder schreib etwas.',
    sending: 'Wird gesendet …', thanks: 'Danke! Dein Feedback ist angekommen.', local: 'Vorschau: nur auf diesem Gerät gespeichert.', fail: 'Das hat nicht geklappt. Bitte noch einmal.' },
  fr: { open: 'Avis', title: 'Ton avis', rate: 'Ta note', hard: 'Difficile à comprendre', mistake: 'Il y a une erreur', sound: 'Son', picture: 'Image ou film', broken: 'Quelque chose ne marche pas', good: 'J’aime bien',
    note: 'Dis-nous en plus (facultatif). Sans données personnelles.', send: 'Envoyer', close: 'Fermer', need: 'Donne des étoiles, choisis une option ou écris quelque chose.',
    sending: 'Envoi …', thanks: 'Merci ! Nous avons reçu ton avis.', local: 'Aperçu : enregistré sur cet appareil uniquement.', fail: 'Ça n’a pas marché. Réessaie.' },
  sw: { open: 'Maoni', title: 'Maoni', rate: 'Tathmini yako', hard: 'Ni ngumu kuelewa', mistake: 'Kuna kosa', sound: 'Sauti', picture: 'Picha au filamu', broken: 'Kitu hakifanyi kazi', good: 'Naipenda',
    note: 'Tueleze zaidi (si lazima). Usiandike taarifa binafsi.', send: 'Tuma', close: 'Funga', need: 'Toa nyota, chagua jambo au andika kitu.',
    sending: 'Inatumwa …', thanks: 'Asante! Tumepokea maoni yako.', local: 'Hakikisho: imehifadhiwa kwenye kifaa hiki tu.', fail: 'Haikufaulu. Tafadhali jaribu tena.' },
};
export const words = (lang) => TXT[lang] || TXT.en;

const CSS = `
button.dkfb-link.dkfb-link{display:inline-flex;flex:none;width:auto;align-items:center;gap:.3rem;min-height:32px;margin:0 0 0 auto;padding:.2rem .65rem;border:1px solid var(--line,#d9d9d9);border-radius:99px;background:none;box-shadow:none;color:var(--mut,#666);font:600 12.5px/1.2 Inter,system-ui,sans-serif;letter-spacing:0;text-transform:none;cursor:pointer;white-space:nowrap}
button.dkfb-link.dkfb-link:hover,button.dkfb-link.dkfb-link:focus-visible{color:var(--fg,#222);border-color:var(--ac,#3558d4)}
.dkfb-row{display:flex;justify-content:flex-end;margin:.35rem 0}
.dkfb-head>h3{flex:1 1 9rem;min-width:0}
.dkfb{box-sizing:border-box;width:min(26rem,calc(100vw - 1.5rem));max-height:calc(100dvh - 1.5rem);overflow:auto;padding:1.1rem 1.2rem;border:1px solid var(--line,#ddd);border-radius:1rem;background:var(--card,#fff);color:var(--fg,#222);font:400 .95rem/1.45 Inter,system-ui,sans-serif;text-align:left;box-shadow:0 18px 60px rgba(0,0,0,.25)}
.dkfb::backdrop{background:rgba(10,14,25,.45)}
.dkfb h2{margin:0;font:600 1.25rem/1.3 Fraunces,Georgia,serif;color:inherit}
.dkfb p{margin:.15rem 0 .7rem;color:var(--mut,#666);font-size:.82rem;overflow-wrap:anywhere}
.dkfb fieldset{border:0;margin:0 0 .7rem;padding:0;display:flex;flex-wrap:wrap;gap:.4rem}
.dkfb legend{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.dkfb button{font:inherit;cursor:pointer}
.dkfb-star{width:44px;height:44px;border:0;background:none;color:var(--line,#ccc);font-size:1.7rem!important;line-height:1;padding:0}
.dkfb-star.on{color:#e8a11c}
.dkfb-chip{min-height:38px;padding:.3rem .8rem;border:1px solid var(--line,#d5d5d5);border-radius:99px;background:none;color:inherit;font-size:.85rem!important}
.dkfb-chip[aria-pressed=true]{background:var(--ac,#3558d4);border-color:var(--ac,#3558d4);color:#fff}
.dkfb textarea{box-sizing:border-box;width:100%;min-height:5.5rem;padding:.6rem .7rem;border:1px solid var(--line,#ccc);border-radius:.7rem;background:transparent;color:inherit;font:inherit;font-size:16px;resize:vertical}
.dkfb-foot{display:flex;gap:.6rem;justify-content:flex-end;align-items:center;margin-top:.7rem;flex-wrap:wrap}
.dkfb-foot [role=status]{margin-right:auto;font-size:.82rem}
.dkfb-foot button{min-height:42px;padding:.4rem 1.1rem;border-radius:.7rem;border:1px solid var(--line,#ccc);background:none;color:inherit}
.dkfb-foot button[type=submit]{background:var(--ac,#3558d4);border-color:var(--ac,#3558d4);color:#fff;font-weight:600}
@media (max-width:480px){.dkfb-link .t{display:none}button.dkfb-link.dkfb-link{min-width:36px;min-height:36px;justify-content:center}}`;

function style(d) {
  if (d.getElementById('dkfb-css')) return;
  const s = d.createElement('style'); s.id = 'dkfb-css'; s.textContent = CSS; d.head.append(s);
}

export function device(win) {
  const ua = win.navigator.userAgent, w = Math.min(win.screen?.width || 0, win.screen?.height || 0) || win.innerWidth;
  const kind = /iPad|Tablet/i.test(ua) || (w >= 600 && /Mobi|Android/i.test(ua)) ? 'tablet' : /Mobi|iPhone|Android/i.test(ua) ? 'phone' : 'desktop';
  const os = /iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac OS X/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'other';
  const br = /SamsungBrowser/.test(ua) ? 'Samsung' : /Edg\//.test(ua) ? 'Edge' : /Firefox|FxiOS/.test(ua) ? 'Firefox' : /CriOS|Chrome/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : 'other';
  return kind + ' · ' + os + ' · ' + br;
}

const clip = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
// the report as the Worker takes it (worker/src/grammar-feedback.js, readSpot)
export function report(spot, { rating = null, reasons = [], note = '' }, win) {
  return {
    v: 2, level: spot.level || 'A1', n: spot.n || 0, number: spot.number || 0, chapter: clip(spot.chapter, 250),
    area: spot.area, section: clip(spot.section, 120), item: clip(spot.item, 120), label: clip(spot.label, 220),
    text: clip(spot.text, 1200), spot: clip(spot.spot, 80), time: Number.isFinite(spot.time) && spot.time >= 0 ? Math.round(spot.time * 1000) : null,
    version: clip(spot.version, 64), lang: ['de', 'en', 'fr', 'sw'].includes(spot.lang) ? spot.lang : 'en',
    build: clip(spot.build, 64) || 'web', device: device(win), opened: spot.opened, rating, reasons, note: note.trim().slice(0, 1200),
  };
}

// The line under the title: what this feedback is about.
export const describe = (s) => [s.number ? (s.n > 200 ? (s.lang === 'de' ? 'Wortschatz Thema ' : 'Vocabulary topic ') : s.lang === 'de' ? 'Kapitel ' : 'Chapter ') + s.number : s.chapter, s.section, s.area === 'exercise' ? s.label || s.item : s.item || s.label].filter(Boolean).join(' · ');

export function openFeedback(d, spot, config = d.defaultView.APP_CONFIG || {}) {
  style(d);
  if (d.querySelector('dialog.dkfb')) return d.querySelector('dialog.dkfb');
  const win = d.defaultView, t = words(spot.lang), at = { ...spot, opened: new Date().toISOString() };
  const local = config.readOnly || !config.workerUrl;
  const dialog = d.createElement('dialog');
  dialog.className = 'dkfb';
  dialog.setAttribute('aria-label', t.title);
  dialog.innerHTML = `<form novalidate><h2>${t.title}</h2><p></p>
    <fieldset><legend>${t.rate}</legend>${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="dkfb-star" data-star="${n}" aria-label="${n}/5" aria-pressed="false">★</button>`).join('')}</fieldset>
    <fieldset>${REASONS.map((k) => `<button type="button" class="dkfb-chip" data-reason="${k}" aria-pressed="false">${t[k]}</button>`).join('')}</fieldset>
    <textarea maxlength="1200" aria-label="${t.note}" placeholder="${t.note}"></textarea>
    <div class="dkfb-foot"><span role="status"></span><button type="button" data-close>${t.close}</button><button type="submit">${t.send}</button></div></form>`;
  dialog.querySelector('p').textContent = describe(at);
  d.body.append(dialog);
  const form = dialog.querySelector('form'), note = form.querySelector('textarea'), status = form.querySelector('[role=status]'), send = form.querySelector('[type=submit]');
  let rating = null;
  const reasons = new Set();
  const close = () => { if (dialog.open) dialog.close(); dialog.remove(); };
  form.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.star) {
      rating = rating === +b.dataset.star ? null : +b.dataset.star;
      for (const s of form.querySelectorAll('[data-star]')) { s.classList.toggle('on', +s.dataset.star <= rating); s.setAttribute('aria-pressed', String(+s.dataset.star === rating)); }
      status.textContent = '';
    } else if (b.dataset.reason) {
      reasons.delete(b.dataset.reason) || reasons.add(b.dataset.reason);
      b.setAttribute('aria-pressed', String(reasons.has(b.dataset.reason)));
      status.textContent = '';
    } else if (b.hasAttribute('data-close')) close();
  };
  dialog.addEventListener('close', () => dialog.remove());
  // keys belong to the form, not to a film or a lesson behind it
  dialog.addEventListener('keydown', (e) => e.stopPropagation());
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (send.disabled) return;
    if (!rating && !reasons.size && !note.value.trim()) { status.textContent = t.need; return; }
    send.disabled = true;
    status.textContent = t.sending;
    const body = report(at, { rating, reasons: REASONS.filter((k) => reasons.has(k)), note: note.value }, win);
    try {
      if (local) {
        const previous = JSON.parse(win.localStorage.getItem('grammar.preview.notes') || '[]');
        win.localStorage.setItem('grammar.preview.notes', JSON.stringify([body, ...previous].slice(0, 30)));
      } else {
        const response = await win.fetch(config.workerUrl.replace(/\/$/, '') + '/grammar-feedback', {
          method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(12000),
        });
        if (!response.ok || !(await response.json()).saved) throw Error('save');
      }
      const done = d.createElement('p');
      done.setAttribute('role', 'status');
      done.textContent = local ? t.local : t.thanks;
      const ok = d.createElement('button');
      ok.type = 'button'; ok.textContent = t.close; ok.onclick = close;
      const foot = d.createElement('div'); foot.className = 'dkfb-foot'; foot.append(ok);
      form.replaceChildren(done, foot);
      ok.focus();
    } catch { status.textContent = t.fail; send.disabled = false; }
  };
  if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open', '');
  return dialog;
}

export function link(d, lang, onClick) {
  style(d);
  const t = words(lang), b = d.createElement('button');
  b.type = 'button';
  b.className = 'dkfb-link';
  b.setAttribute('aria-label', t.open);
  b.innerHTML = `<span aria-hidden="true">★</span><span class="t">${t.open}</span>`;
  b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); onClick(e); };
  return b;
}

/* ---------- the chapter page ("Course content") ---------- */
const plain = (el) => {
  if (!el) return '';
  const copy = el.cloneNode(true);
  copy.querySelectorAll('button,input,select,textarea,.dkfb-link,svg,i[data-lucide]').forEach((x) => { if (!x.matches('.a1-option')) x.remove(); });
  return copy.textContent.replace(/\s+/g, ' ').trim();
};
// Every part of a chapter a learner can have an opinion about. head: where the button goes; where: what it is about.
const PARTS = [
  { sel: '#grs-v > h2, #grs-b > h2, #grs-u > h2, #grs-s > h2, #vocab-exercises', where: (h) => { const s = h.closest('[id^="grs-"]'); return {
    area: { 'grs-v': 'explain', 'grs-b': 'examples', 'grs-u': 'exercise', 'grs-s': 'speak' }[s.id] || 'page', section: plain(h).replace(/^\d\s*/, ''), spot: s.id }; } },
  { sel: '#grs-v .a1-lab .a1-head', where: (h) => { const lab = h.closest('.a1-lab'), state = lab.explanation?.state?.(); return {
    area: 'explain', section: 'Try it out', label: plain(h.querySelector('h3')), item: state?.label, text: state?.after, spot: 'grs-v' }; } },
  { sel: '#grs-v .a1-practice .a1-head', where: (h) => { const box = h.closest('.a1-practice'); return {
    area: 'practice', section: 'Quick check', item: plain(box.querySelector('.a1-progress')), text: plain(box.querySelector('.a1-cloze')), spot: 'grs-v' }; } },
  { sel: '.gr-ue > .gr-ueh', where: (h) => { const ex = h.closest('.gr-ue'); return {
    area: 'exercise', section: 'Exercise', item: ex.id.slice(3), label: plain(h.querySelector('h3')), text: plain(ex.querySelector('.gr-uei')), spot: ex.id }; } },
  { sel: '#grs-v .vs-shell', prepend: true, where: (box) => ({ area: 'explain', section: 'Story', label: plain(box.querySelector('.vs-tabs [aria-selected=true], .vs-tabs [aria-pressed=true]')), text: plain(box.querySelector('.vs-sentence')), spot: 'grs-v' }) },
  { sel: '#grs-l > summary', where: () => ({ area: 'words', section: 'Wortliste', spot: 'grs-l' }) },
  { sel: '#grs-k', prepend: true, where: () => ({ area: 'cards', section: 'Lernkarten', spot: 'grs-k' }) },
  { sel: '.gr-hero, .vocab-header', after: true, where: () => ({ area: 'page', section: 'Chapter page' }) },
];

// chapter: {n, number, chapter, level, lang}. Parts that load later (stories, examples lab) get their button when they appear.
export function decorate(page, chapter, build = 'web') {
  const d = page.ownerDocument, done = new WeakSet();
  style(d);
  const add = (target, part) => {
    if (done.has(target)) return;
    done.add(target);
    const button = link(d, chapter.lang, () => openFeedback(d, { ...chapter, build, ...part.where(target) }));
    if (part.after || part.prepend) {
      const row = d.createElement('div');
      row.className = 'dkfb-row';
      row.append(button);
      if (part.after) target.after(row); else target.prepend(row);
    } else { target.classList.add('dkfb-head'); target.append(button); }
  };
  const run = () => {
    for (const part of PARTS) page.querySelectorAll(part.sel).forEach((el) => add(el, part));
  };
  run();
  const MutationObserver = d.defaultView.MutationObserver;
  let queued = false;
  const observer = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    d.defaultView.queueMicrotask(() => { queued = false; if (page.isConnected) run(); else observer.disconnect(); });
  });
  observer.observe(page, { childList: true, subtree: true });
  return () => observer.disconnect();
}

/* ---------- Liv's lesson (a frame of its own, same site) ---------- */
// The button sits in the lesson's header and in its film windows; the form opens on the course page, above the frame.
// at(spot) completes what the frame reports (window.livSpot) with chapter and level.
export function decorateFrame(frame, lang, at) {
  const win = frame.contentWindow, d = win.document, host = frame.ownerDocument;
  style(d);
  const open = (extra) => () => {
    win.livPause?.();
    const spot = win.livSpot?.() || { section: 'Lesson' };
    openFeedback(host, at({ area: 'lesson', ...spot, ...extra?.() }));
  };
  const run = () => {
    const user = d.getElementById('user');
    if (user && !user.querySelector('.dkfb-link')) {
      const button = link(d, lang, open());
      button.style.marginRight = '.35rem';
      user.prepend(button);
    }
    for (const dialog of d.querySelectorAll('dialog')) {
      if (!dialog.firstElementChild || dialog.querySelector('.dkfb-link')) continue;
      const row = d.createElement('div');
      row.className = 'dkfb-row';
      row.append(link(d, lang, open(() => {
        const title = dialog.querySelector('h2')?.textContent.trim() || dialog.getAttribute('aria-label') || '';
        const now = win.livSpot?.() || {};
        return { area: 'lesson', section: dialog.id === 'settings' || dialog.id === 'profile' ? 'Settings' : dialog.id === 'book' ? 'My words' : 'Film replay', item: title, label: now.label, text: '' };
      })));
      dialog.append(row);
    }
  };
  run();
  let queued = false;
  new win.MutationObserver(() => {
    if (queued) return;
    queued = true;
    win.queueMicrotask(() => { queued = false; run(); });
  }).observe(d.body, { childList: true, subtree: true });
}

// A link from the feedback inbox reopens the spot: the parts of the saved state that lead there (spot: 'step.3.2',
// 'practice.1.4' …). single: chapter 1, which keeps its place in other fields.
export function spotState(spot, saved, single) {
  if (!/^[a-z]+(\.\d{1,3}){0,2}$/.test(spot || '')) return null;
  const [view, a = 0, b = 0] = spot.split('.'), state = { ...(saved || {}) };
  if (view === 'step') {
    const steps = { at: {}, done: {}, ...state.steps };
    const clip = Number(a) - 1;
    state.steps = clip < 0 ? { ...steps, open: null } : { ...steps, open: clip, at: { ...steps.at, [clip]: Number(b) - 1 }, done: { ...steps.done, [clip]: false } };
    return single ? { ...state, current: 'steps', readerOpen: false, inIntro: false } : { ...state, view: 'cinema', film: false };
  }
  const first = Number(a), second = Number(b);
  if (single) {
    const place = { learn: { mini: first }, play: { round: first }, practice: { pack: first, index: second }, speaking: { say: first }, cinema: { part: first } }[view] || {};
    const watched = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [i, true]));
    return { ...state, ...place, watched, current: view === 'reader' ? 'steps' : view, readerOpen: view === 'reader', inIntro: view === 'first' };
  }
  if (view === 'film') return { ...state, view: 'cinema', film: true, part: first };
  const place = { cinema: { part: first }, game: { part: first, round: second }, results: { part: first }, practice: { pack: first, index: second }, examples: { say: first }, speak: { say: first } }[view] || {};
  return { ...state, ...place, view };
}
