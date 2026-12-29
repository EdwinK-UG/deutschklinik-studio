const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

// Hold writes open, as on a slow device. A read must finish independently of
// those writes, and the fetch event must keep the worker alive for them.
function requestWithSlowStorage(file, mode = "cors") {
  const scope = "https://fixture.invalid/site/";
  const url = new URL(file, scope).href;
  const storage = Promise.withResolvers(), saving = Promise.withResolvers();
  const writes = [], deleted = [];
  let onFetch, response, downloads = 0;
  const cache = {
    match: async () => undefined,
    put: async (key, copy) => {
      saving.resolve(copy);
      await storage.promise;
    },
    keys: async (req, options) => req && options?.ignoreSearch
      ? [{ url }, { url: url.replace("v=new", "v=old") }]
      : [],
    delete: async key => deleted.push(key.url || key),
  };
  vm.runInNewContext(fs.readFileSync("sw.js", "utf8"), {
    URL, Response, setTimeout, clearTimeout,
    SHELL_RELEASE: "fixture",
    importScripts() {},
    self: {
      location: new URL("sw.js", scope), registration: { scope },
      addEventListener(name, fn) { if (name === "fetch") onFetch = fn; },
    },
    caches: { open: async () => cache },
    fetch: async () => {
      downloads++;
      return new Response("payload", { headers: { "Content-Type": "image/png" } });
    },
  });
  onFetch({
    request: { url, method: "GET", mode },
    respondWith: p => { response = p; },
    waitUntil: p => writes.push(p),
  });
  return { response, storage, saving, writes, deleted, downloads: () => downloads };
}

test("offline writes do not block dictionary, translation, script, picture or page responses", async () => {
  for (const file of ["defs.bin?v=new", "content/english/ab.json?v=new", "grammatik/catalog.js?v=new",
    "https://woerterbuch-bilder.edwin1kitaka.workers.dev/pic?w=Haus&seed=latest", ""]) {
    const run = requestWithSlowStorage(file, file ? "cors" : "navigate");
    const copy = await run.saving.promise;
    const body = await Promise.race([
      run.response.then(r => r.text()),
      new Promise(resolve => setImmediate(() => resolve("blocked"))),
    ]);
    assert.equal(body, "payload", file);
    assert.equal(await copy.text(), "payload");
    assert.ok(run.writes.length > 0);
    assert.equal(run.deleted.length, 0);
    run.storage.resolve();
    await Promise.all(run.writes);
    if (file.startsWith("defs") || file.startsWith("content")) {
      assert.equal(run.deleted[0], "https://fixture.invalid/site/" + file.replace("v=new", "v=old"));
    } else assert.deepEqual(run.deleted, []);
  }
});

test("a full cache does not repeat the download or delete the previous offline copy", async () => {
  const run = requestWithSlowStorage("core.bin?v=new");
  await run.saving.promise;
  run.storage.reject(new Error("quota exceeded"));
  assert.equal(await (await run.response).text(), "payload");
  await Promise.all(run.writes);
  assert.equal(run.downloads(), 1);
  assert.deepEqual(run.deleted, []);
});

test("offline shell survives while legacy lesson caches and public chapter URLs are retired", async () => {
  const scope = "https://fixture.invalid/site/",
    stores = new Map(),
    events = {},
    requests = [];
  let offline = false,
    context;
  const network = async (request) => {
    const url = typeof request === "string" ? request : request.url;
    requests.push(url);
    if (offline) throw Error("offline");
    return new Response("fixture " + url, { status: 200 });
  };
  const key = (value) => (typeof value === "string" ? value : value.url);
  const caches = {
    keys: async () => [...stores.keys()],
    delete: async (name) => stores.delete(name),
    open: async (name) => {
      if (!stores.has(name)) stores.set(name, new Map());
      const data = stores.get(name);
      return {
        match: async (request) => data.get(key(request))?.clone(),
        put: async (request, response) =>
          data.set(key(request), response.clone()),
        addAll: async (urls) => {
          for (const url of urls) data.set(url, await network(url));
        },
        keys: async () => [...data.keys()].map((url) => ({ url })),
        delete: async (request) => data.delete(key(request)),
      };
    },
  };
  context = vm.createContext({
    URL,
    Response,
    fetch: network,
    caches,
    setTimeout: () => 1,
    clearTimeout: () => {},
    importScripts: (file) =>
      vm.runInContext(fs.readFileSync(file, "utf8"), context),
    self: {
      location: new URL(scope + "sw.js"),
      registration: { scope },
      skipWaiting: async () => {},
      clients: { claim: async () => {} },
      addEventListener: (name, callback) => (events[name] = callback),
    },
  });
  vm.runInContext(fs.readFileSync("sw.js", "utf8"), context);
  let installed;
  events.install({ waitUntil: (p) => (installed = p) });
  await installed;
  stores.set("wb-lessons-/site/", new Map([[scope + "grammatik/k201.js?v=old", new Response("PRIVATE")]]));
  let activated;
  events.activate({ waitUntil: p => activated = p });
  await activated;
  assert.equal(stores.has("wb-lessons-/site/"), false);
  assert.ok(
    requests.every(
      (url) => !url.includes(".bin") && !url.includes("/grammatik/"),
    ),
  );
  const get = async (file, mode = "cors") => {
    let result;
    const work = [];
    events.fetch({
      request: { url: scope + file, method: "GET", mode },
      respondWith: (p) => (result = p),
      waitUntil: (p) => work.push(p),
    });
    const response = await result;
    await Promise.all(work);
    return response;
  };
  await get("grammatik/grammatik.js?v=test");
  await get("grammatik/catalog.js?v=test");
  assert.equal((await get("grammatik/k201.js?v=test")).status, 410);
  await get("", "navigate");
  // a course page is left to the browser and never stored as the offline start page
  let handled = false;
  events.fetch({
    request: { url: scope + "lernen/grammatik/b2/", method: "GET", mode: "navigate" },
    respondWith: () => (handled = true),
    waitUntil: () => {},
  });
  assert.equal(handled, false);
  offline = true;
  assert.equal(await (await get("", "navigate")).text(), "fixture " + scope);
  assert.equal(await (await get("index.html", "navigate")).text(), "fixture " + scope);
  assert.equal((await get("grammatik/k201.js?v=test")).status, 410);
  assert.ok(
    (await (await get("grammatik/grammatik.js?v=test")).text()).includes(
      "grammatik.js",
    ),
  );
});
