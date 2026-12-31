importScripts('release.js');
// Offline cache for the Wörterbuch.
// - core.bin / defs.bin ?v=… (the dictionary): kept after the first visit, so later visits do not download it
//   again. A new version has a new ?v=, so updates arrive automatically and the old copy is removed.
// - pictures from the picture service: kept on the device, so a picture seen once opens at once next time.
//   "latest" pictures are refreshed in the background at most once a day; numbered ones never change.
// - the page itself: always asked from the network first (so changes show at once), the saved copy is used
//   only when the network is slow (over 4 s) or offline.
const DATA = 'wb-data', PICS = 'wb-pics-1', PIC_HOST = 'woerterbuch-bilder.edwin1kitaka.workers.dev', MAXPICS = 1500;

// Cache Storage does not enforce HTTP cache directives. Keep it for public resources only.
const cacheable = response => response.ok &&
  !/(?:^|,)\s*(?:private|no-store)\s*(?:=|,|$)/i.test(response.headers.get('Cache-Control') || '');
const SCOPE = self.registration.scope;
const SHELL = 'wb-shell-' + new URL(SCOPE).pathname + '-' + SHELL_RELEASE;
// The player of the lessons with Liv: scripts, styles, fonts and pictures that were opened once. Every release starts a fresh set.
const PARTS = 'wb-parts-' + new URL(SCOPE).pathname + '-' + SHELL_RELEASE;
self.addEventListener('install', event => event.waitUntil((async()=>{
  const cache=await caches.open(SHELL);
  const assets = await Promise.all(SHELL_ASSETS.map(async file => {
    const url = new URL(file, SCOPE).href;
    const response = await fetch(url, { credentials: 'omit' });
    if (!cacheable(response)) throw Error('Offline shell requires public assets');
    return [url, response];
  }));
  await Promise.all(assets.map(([url, response]) => cache.put(url, response)));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async()=>{
  const prefix='wb-shell-'+new URL(SCOPE).pathname+'-';
  const releases=(await caches.keys()).filter(name=>name.startsWith(prefix));
  for(const name of releases.slice(0,-2))if(name!==SHELL)await caches.delete(name);
  for(const name of await caches.keys())if(name.startsWith('wb-lessons-')||name.startsWith('wb-parts-'+new URL(SCOPE).pathname+'-')&&name!==PARTS)await caches.delete(name);
  await self.clients.claim();
})()));

// Hand the response stream to the page immediately. The worker stays alive for
// the offline copy, but a full disk must not cause a second download.
function saveInBackground(event, work) {
  event.waitUntil(work.catch(() => {}));
}

async function cacheFirst(event, name, replaceOlder = false) {
  const req = event.request;
  const cache = await caches.open(name).catch(() => null);
  if (!cache) return fetch(req);
  const hit = await cache.match(req).catch(() => null);
  if (hit) return hit;
  const response = await fetch(req);
  if (cacheable(response)) {
    saveInBackground(event, cache.put(req, response.clone()).then(async () => {
      if (!replaceOlder) return;
      // A dictionary download can include 256 shards. Only look up versions of this path.
      const path = new URL(req.url).pathname;
      const versions = await cache.keys(req, { ignoreSearch: true });
      const old = versions.filter(k => k.url !== req.url && new URL(k.url).pathname === path);
      await Promise.all(old.map(k => cache.delete(k)));
      if (/\/(core|defs)\.bin$/.test(path)) {
        await cache.delete(new URL('data.bin', SCOPE).href, { ignoreSearch: true });
      }
    }));
  }
  return response;
}

async function trimPics(c) {
  const keys = await c.keys();
  for (let i = 0; i < keys.length - MAXPICS; i++) await c.delete(keys[i]);   // oldest first
}

async function picture(e, u) {
  const c = await caches.open(PICS).catch(() => null), key = u.href;
  const hit = c && await c.match(key).catch(() => null);
  const refresh = () => fetch(key, { mode: 'cors', credentials: 'omit' }).then(r => {
    if (c && cacheable(r) && /^image\//.test(r.headers.get('content-type') || '')) {
      const copy = new Response(hit ? r.body : r.clone().body, { headers: { 'Content-Type': r.headers.get('content-type'), 'X-Saved': String(Date.now()) } });
      saveInBackground(e, c.put(key, copy).then(() => trimPics(c)));
    }
    return r;
  });
  if (hit) {
    const age = Date.now() - (+hit.headers.get('X-Saved') || 0);
    if (u.searchParams.get('seed') === 'latest' && age > 864e5) e.waitUntil(refresh().catch(() => {}));
    return hit;
  }
  try { return await refresh(); } catch (err) { return fetch(e.request); }
}

self.addEventListener('fetch', e => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET') return;
  if (req.headers.has('Authorization') || req.headers.has('apikey') || req.cache === 'no-store') return;

  if (u.host === PIC_HOST && u.pathname === '/pic') { e.respondWith(picture(e, u)); return; }
  if (u.origin !== self.location.origin || !u.pathname.startsWith(new URL(SCOPE).pathname)) return;
  // Retire public lesson URLs and remove their legacy offline copies on activation.
  if (/\/grammatik\/k\d+\.js$/.test(u.pathname)) { e.respondWith(Promise.resolve(new Response('Lesson access requires enrolment.', {status:410,headers:{'Cache-Control':'no-store'}}))); return; }

  if (/\/(core|defs|data)\.bin$/.test(u.pathname) || /\/content\/english\/[0-9a-f]{2}\.json$/.test(u.pathname)) {
    e.respondWith(cacheFirst(e, DATA, true));
    return;
  }

  if (/\/(?:konto\.js|js\/[^/]+\.js|content\/dictionary-english\.json|grammatik\/[^/]+\.js|icon-[^/]+\.png|favicon\.(?:ico|svg)|site\.webmanifest|assets\/brand\/[^/]+\.(?:css|svg))$/.test(u.pathname)) {
    e.respondWith(cacheFirst(e, SHELL));
    return;
  }

  if (/\/grammatik\/mit-liv\/.+\.(?:m?js|css|svg|webp|woff2)$/.test(u.pathname) && !req.headers.has('Range')) {
    e.respondWith(cacheFirst(e, PARTS));
    return;
  }

  // Only the app's own start page is the offline shell; other pages (such as the course pages in
  // lernen/) load normally and must never replace the saved shell.
  const start = new URL(SCOPE).pathname;
  if (req.mode === 'navigate' && (u.pathname === start || u.pathname === start + 'index.html')) {
    // Start the network request without waiting for storage. A slow-network fallback
    // can win the race before the download finishes, so register the cache work now.
    const net = fetch(req);
    const cache = caches.open(SHELL).catch(() => null);
    saveInBackground(e, net.then(r => {
      if (u.search || !cacheable(r)) return;
      const copy = r.clone();
      return cache.then(c => c?.put(SCOPE, copy));
    }));
    e.respondWith((async () => {
      const saved = async () => (await cache)?.match(SCOPE).catch(() => null);
      let timer;
      const slow = new Promise(resolve => { timer = setTimeout(() => resolve(saved()), 4000); });
      try {
        const r = await Promise.race([net, slow]);
        return r || await net;
      } catch (err) {
        return (await saved()) || Response.error();
      } finally {
        clearTimeout(timer);
      }
    })());
  }
});
