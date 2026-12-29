import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";
import { signClip } from "../src/film-audio.js";

test("Alltag launches without an account and serves its files through signed links", async () => {
  const origin = "https://site.example.invalid";
  const workerOrigin = "https://worker.example.invalid";
  const revision = "3".repeat(40);
  const prefix = "worlds/alltag/" + revision + "/";
  const requests = [];
  const bytes = '<title>World fixture</title>';
  const files = new Map([
    ["worlds/alltag/current.json", JSON.stringify({ revision })],
    [prefix + "index.html", bytes],
    [prefix + "kapitel/261/spiele.json", '{"spiele":[]}'],
  ]);
  const env = {
    OPEN_ACCESS: "false",
    ALLOWED_ORIGINS: origin,
    FILM_AUDIO_SIGNING_KEY: "test-only-release-signing-key-0".repeat(2),
    FILM_AUDIO: {
      async get(key) {
        requests.push(key);
        const text = files.get(key);
        return text ? { body: text, size: text.length, json: () => JSON.parse(text) } : null;
      },
      async head(key) {
        requests.push(key);
        const text = files.get(key);
        return text ? { size: text.length } : null;
      },
    },
  };
  const visit = (url, options) => worker.fetch(new Request(new URL(url, workerOrigin), options), env, {});
  const grant = (site = origin) => visit("/worlds/alltag", { headers: { Origin: site } });
  assert.equal((await grant("https://another-site.invalid")).status, 403);
  assert.equal((await visit("/worlds/alltag", { method: "POST", headers: { Origin: origin } })).status, 405);
  assert.deepEqual(requests, []);

  const issued = await grant();
  assert.equal(issued.status, 200);
  assert.equal(issued.headers.get("Cache-Control"), "private, no-store");
  const { url } = await issued.json();
  const page = await visit(url);
  assert.equal(page.status, 200);
  assert.equal(await page.text(), bytes);
  assert.equal(page.headers.get("Content-Security-Policy"), "frame-ancestors " + origin);
  assert.equal(page.headers.get("Referrer-Policy"), "no-referrer");
  assert.equal((await visit(new URL("kapitel/261/spiele.json", url))).headers.get("Content-Type"),
    "application/json; charset=utf-8");
  const head = await visit(url, { method: "HEAD" });
  assert.equal(head.headers.get("Content-Length"), String(bytes.length));
  assert.equal(await head.text(), "");

  const visitedAssets = requests.length;
  const expired = Math.floor(Date.now() / 1000) - 1;
  const signature = await signClip(env, prefix, expired);
  assert.equal((await visit(`/worlds/alltag/${revision}/${expired}/${signature}/index.html`)).status, 403);
  assert.equal((await visit(new URL(url).pathname.replace(revision, "4".repeat(40)))).status, 403);
  assert.equal((await visit(new URL("%2e%2fprivate.json", url))).status, 404);
  assert.equal((await visit("/worlds/alltag/index.html")).status, 403);
  assert.equal(requests.length, visitedAssets);
});
