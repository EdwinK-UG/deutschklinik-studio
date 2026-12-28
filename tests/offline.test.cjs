const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
test("offline shell survives while legacy lesson caches and public chapter URLs are retired", async () => {
  const scope = "https://fixture.invalid/site/",
    stores = new Map(),
    events = {},
    requests = [];
  let cacheControl = 'public', offline = false,
    context;
  let installedShell = false;
  const network = async (request, options) => {
    if (!installedShell) assert.equal(options.credentials, "omit");
    const url = typeof request === "string" ? request : request.url;
    requests.push(url);
    if (offline) throw Error("offline");
    return new Response("fixture " + url, { status: 200, headers: { "Cache-Control": cacheControl } });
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
  installedShell = true;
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
  const get = async (file, mode = "cors", options = {}) => {
    let result;
    const work = [];
    events.fetch({
      request: { url: scope + file, method: "GET", mode, headers: new Headers(), ...options },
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
  // Account requests must bypass even a warm public cache.
  for (const options of [
    { headers: new Headers({ Authorization: "Bearer fixture" }) },
    { headers: new Headers({ apikey: "fixture" }) },
    { cache: "no-store" }
  ]) assert.equal(await get("grammatik/catalog.js?v=test", "cors", options), undefined);
  for (const policy of ["private", "max-age=60, No-Store"]) {
    cacheControl = policy;
    for (const file of ["core.bin?v=1", "content/english/ab.json?v=1", "js/pages.js?v=1"]) {
      assert.equal((await get(file)).status, 200);
      assert.ok([...stores.values()].every(store => !store.has(scope + file)));
    }
    await get("index.html", "navigate");
  }
  cacheControl = "public";
  await get("?join=fixture", "navigate");
  await get("core.bin?v=1");
  // a course page is left to the browser and never stored as the offline start page
  let handled = false;
  events.fetch({
    request: { url: scope + "lernen/grammatik/b2/", method: "GET", headers: new Headers(), mode: "navigate" },
    respondWith: () => (handled = true),
    waitUntil: () => {},
  });
  assert.equal(handled, false);
  offline = true;
  assert.equal((await get("core.bin?v=1")).status, 200);
  assert.equal(await (await get("", "navigate")).text(), "fixture " + scope);
  assert.equal(await (await get("index.html", "navigate")).text(), "fixture " + scope);
  assert.equal((await get("grammatik/k201.js?v=test")).status, 410);
  assert.ok(
    (await (await get("grammatik/grammatik.js?v=test")).text()).includes(
      "grammatik.js",
    ),
  );
});
