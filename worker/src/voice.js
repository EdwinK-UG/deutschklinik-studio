// Which voice Liv speaks with. ElevenLabs is only for the owner and for people with one of the owner's codes (the same
// codes as the speaking trainer, speak.js). Everyone else hears Azure. The owner can also switch everybody to Azure.
//   GET  /voice/mine      signed in -> { id, code, voice: "elevenlabs" | "azure" }   (asked by Liv's voice service)
//   GET  /voice/choice    founder -> { elevenlabs: true | false, ready: { elevenlabs, azure } }
//   POST /voice/choice    founder, { elevenlabs: true | false } -> { elevenlabs }
// Secrets: AZURE_SPEECH_KEY; AZURE_SPEECH_REGION, AZURE_SPEECH_VOICE (optional).
import { authenticated } from "./control.js";
import { founder, redeemed } from "./speak.js";

const reply = (status, data, h) => new Response(JSON.stringify(data), { status, headers: { ...h, "Content-Type": "application/json", "Cache-Control": "no-store" } });
const region = (env) => (/^[a-z0-9]{4,30}$/.test(env.AZURE_SPEECH_REGION || "") ? env.AZURE_SPEECH_REGION : "");
const azure = (env) => !!(env.AZURE_SPEECH_KEY && region(env));

// true unless the owner has switched everybody to Azure
export async function elevenlabsOn(env) {
  try { return (await env.DB.prepare("SELECT value FROM platform_settings WHERE key='elevenlabs'").first())?.value !== "off"; }
  catch { return true; }                   // the table is not there yet: as before the switch existed
}

export async function voiceMine(req, env, h, deps = {}) {
  if (req.method !== "GET") return reply(405, { error: "GET only" }, h);
  const user = await (deps.auth || authenticated)(req, env, h); if (user instanceof Response) return user;
  const code = !!(await redeemed(env, user.id)) || (await founder(req, env, deps));
  return reply(200, { id: user.id, code, voice: code && (await elevenlabsOn(env)) ? "elevenlabs" : "azure" }, h);
}

// Asks each provider for a free list, so that a key that has expired shows up before learners notice.
async function works(url, headers, f) {
  try { const r = await f(url, { headers, signal: AbortSignal.timeout(6000) }); await r.body?.cancel(); return r.ok; } catch { return false; }
}
export async function voiceChoice(req, env, h, deps = {}) {
  const user = await (deps.auth || authenticated)(req, env, h); if (user instanceof Response) return user;
  if (!(await founder(req, env, deps))) return reply(403, { error: "Only the site owner may choose the voice." }, h);
  const f = deps.fetch || ((...a) => fetch(...a));
  const azureWorks = () => azure(env) ? works(`https://${region(env)}.tts.speech.microsoft.com/cognitiveservices/voices/list`, { "Ocp-Apim-Subscription-Key": env.AZURE_SPEECH_KEY }, f) : false;
  if (req.method === "GET") {
    const [on, a, e] = await Promise.all([elevenlabsOn(env), azureWorks(), env.ELEVENLABS_API_KEY ? works("https://api.elevenlabs.io/v1/models", { "xi-api-key": env.ELEVENLABS_API_KEY }, f) : false]);
    return reply(200, { elevenlabs: on, ready: { elevenlabs: e, azure: a } }, h);
  }
  if (req.method !== "POST") return reply(405, { error: "GET or POST" }, h);
  const on = (await req.json().catch(() => null))?.elevenlabs;
  if (typeof on !== "boolean") return reply(400, { error: "Choose a voice." }, h);
  if (!on && !(await azureWorks())) return reply(409, { error: "Azure is not connected yet, so nobody would hear Liv." }, h);
  await env.DB.prepare("INSERT INTO platform_settings(key,value,updated,updated_by) VALUES('elevenlabs',?1,?2,?3) ON CONFLICT(key) DO UPDATE SET value=?1,updated=?2,updated_by=?3")
    .bind(on ? "on" : "off", new Date().toISOString(), user.id).run();
  return reply(200, { elevenlabs: on }, h);
}

// One German sentence as an mp3, for the speaking trainer.
export async function azureSpeech(env, text, f) {
  if (!azure(env)) return null;
  const voice = /^[a-z]{2}-[A-Z]{2}-\w{3,60}$/.test(env.AZURE_SPEECH_VOICE || "") ? env.AZURE_SPEECH_VOICE : "de-DE-SeraphinaMultilingualNeural";
  const clean = text.replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`);
  const r = await f(`https://${region(env)}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: "POST", signal: AbortSignal.timeout(15000),
    headers: { "Ocp-Apim-Subscription-Key": env.AZURE_SPEECH_KEY, "Content-Type": "application/ssml+xml", "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3", "User-Agent": "liv" },
    body: `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='de-DE'><voice name='${voice}'><lang xml:lang='de-DE'>${clean}</lang></voice></speak>`,
  });
  return r.ok ? r.arrayBuffer() : null;
}
