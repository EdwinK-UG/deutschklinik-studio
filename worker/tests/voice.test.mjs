import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { voiceMine, voiceChoice } from "../src/voice.js";
import { BRIEFS } from "../src/speak-briefs.js";
import { speakCodes, speakRedeem, speakRevoke, speakTurn } from "../src/speak.js";

function d1(...files) {
  const db = new DatabaseSync(":memory:");
  for (const f of files) db.exec(readFileSync(new URL("../migrations/" + f, import.meta.url), "utf8"));
  const prep = (sql, args = []) => ({ bind: (...a) => prep(sql, a), first: async () => db.prepare(sql).get(...args) ?? null, all: async () => ({ results: db.prepare(sql).all(...args) }), run: async () => db.prepare(sql).run(...args) });
  return { prepare: (sql) => prep(sql) };
}
const both = () => d1("0009_speak_trainer.sql", "0014_platform_settings.sql");
const OWNER = { id: "f0000000-0000-4000-8000-000000000001", email: "owner@example.invalid" }, AMINA = { id: "a0000000-0000-4000-8000-000000000002", email: "a@example.invalid" };
const env0 = (DB, more = {}) => ({ DB, SUPABASE_URL: "https://auth.example.invalid", SUPABASE_PUBLISHABLE_KEY: "x", SPEAK_ENABLED: "true", ANTHROPIC_API_KEY: "x", ELEVENLABS_API_KEY: "el", SPEAK_VOICE_ID: "voice", AZURE_SPEECH_KEY: "az", AZURE_SPEECH_REGION: "westeurope", ...more });
const as = (user, answer = () => new Response("[]"), calls = []) => ({ calls, auth: async () => user, fetch: async (url, init = {}) => {
  const u = String(url); calls.push({ u, init }); return u.endsWith("/rpc/is_founder") ? Response.json(user === OWNER) : answer(u, init); } });
const post = (path, body) => new Request("https://w.example" + path, { method: "POST", headers: { Authorization: "Bearer x" }, body: JSON.stringify(body) });
const get = (path) => new Request("https://w.example" + path, { headers: { Authorization: "Bearer x" } });
const mine = async (env, who) => (await voiceMine(get("/voice/mine"), env, {}, as(who))).json();

test("ElevenLabs needs the owner's code; withdrawing the code brings Azure back", async () => {
  const env = env0(both());
  assert.deepEqual(await mine(env, AMINA), { id: AMINA.id, code: false, voice: "azure" });
  const { code } = await (await speakCodes(post("/speak/codes", { label: "Amina" }), env, {}, as(OWNER))).json();
  assert.equal((await speakRedeem(post("/speak/redeem", { code }), env, {}, as(AMINA))).status, 200);
  assert.deepEqual(await mine(env, AMINA), { id: AMINA.id, code: true, voice: "elevenlabs" });
  await speakRevoke(post("/speak/codes/revoke", { code }), env, {}, as(OWNER));
  assert.equal((await mine(env, AMINA)).voice, "azure");
  assert.equal((await mine(env, OWNER)).voice, "elevenlabs");
});
test("only the owner switches, and only to a voice that works", async () => {
  const env = env0(both());
  for (const r of [get("/voice/choice"), post("/voice/choice", { elevenlabs: false })]) assert.equal((await voiceChoice(r, env, {}, as(AMINA))).status, 403);
  assert.deepEqual(await (await voiceChoice(get("/voice/choice"), env, {}, as(OWNER))).json(), { elevenlabs: true, ready: { elevenlabs: true, azure: true } });
  const refused = as(OWNER, (u) => new Response("", { status: u.includes("microsoft") ? 401 : 200 }));
  assert.equal((await voiceChoice(post("/voice/choice", { elevenlabs: false }), env, {}, refused)).status, 409);
  assert.equal((await voiceChoice(post("/voice/choice", { elevenlabs: false }), env0(env.DB, { AZURE_SPEECH_KEY: "" }), {}, as(OWNER))).status, 409);
  assert.equal((await mine(env, OWNER)).voice, "elevenlabs");
  assert.equal((await voiceChoice(post("/voice/choice", { elevenlabs: "no" }), env, {}, as(OWNER))).status, 400);
  assert.equal((await voiceChoice(post("/voice/choice", { elevenlabs: false }), env, {}, as(OWNER))).status, 200);
  assert.equal((await mine(env, OWNER)).voice, "azure");
  assert.equal((await voiceChoice(post("/voice/choice", { elevenlabs: true }), env, {}, as(OWNER))).status, 200);
  assert.equal((await mine(env, OWNER)).voice, "elevenlabs");
});
test("the speaking trainer follows the switch and never sends markup", async () => {
  const env = env0(both()), say = 'Kaffee & "Tee"?';
  const answer = (u) => u.includes("anthropic") ? Response.json({ id: "m", type: "message", role: "assistant", model: "x", usage: {}, content: [{ type: "text", text: JSON.stringify({ say, verdict: "none", fix: "", why: "", done: false }) }], stop_reason: "end_turn" }) : new Response(new Uint8Array([1, 2, 3]));
  const turn = async () => { const f = new FormData(); f.append("chapter", Object.keys(BRIEFS)[0]); f.append("history", "[]"); const d = as(OWNER, answer), r = await speakTurn(new Request("https://w.example/speak/turn", { method: "POST", headers: { Authorization: "Bearer x" }, body: f }), env, {}, d); const body = await r.json(); assert.equal(r.status, 200, JSON.stringify([body, d.calls.map((c) => c.u)])); return { r: body, calls: d.calls.filter((c) => /elevenlabs|microsoft/.test(c.u)) }; };
  let t = await turn(); assert.equal(t.calls.length, 1); assert.match(t.calls[0].u, /elevenlabs/); assert.equal(t.r.audio, "AQID");
  await env.DB.prepare("UPDATE speak_usage SET last_at=0").run();
  await voiceChoice(post("/voice/choice", { elevenlabs: false }), env, {}, as(OWNER));
  t = await turn(); assert.equal(t.calls.length, 1); assert.match(t.calls[0].u, /microsoft/); assert.equal(t.r.audio, "AQID");
  assert.ok(t.calls[0].init.body.includes("Kaffee &#38; &#34;Tee&#34;?"));
});
test("before the new table exists everything stays as it was", async () => {
  const env = env0(d1("0009_speak_trainer.sql"));
  assert.equal((await mine(env, OWNER)).voice, "elevenlabs");
  assert.equal((await mine(env, AMINA)).voice, "azure");
});
