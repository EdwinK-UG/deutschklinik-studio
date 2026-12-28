import { enrolment, LINK_SECONDS, signClip, verifyClip } from "./film-audio.js";

const route = "/worlds/alltag";
const prefix = "worlds/alltag";
const revisionPattern = /^[0-9a-f]{40}$/;
const segmentPattern = /^[\w-][\w.-]*$/;
const types = {
  html: "text/html; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  css: "text/css; charset=utf-8",
  json: "application/json; charset=utf-8",
  webp: "image/webp",
  woff2: "font/woff2",
};
const available = (env) => env.FILM_AUDIO && String(env.FILM_AUDIO_SIGNING_KEY || "").length >= 32;
const signatureKey = (revision) => `${prefix}/${revision}/`;
const reply = (status, data, headers) => Response.json(data, {
  status, headers: { ...headers, "Cache-Control": "private, no-store" },
});

export async function alltagGrant(req, env, headers) {
  if (req.method !== "GET") return reply(405, { error: "GET only." }, headers);
  const authorization = req.headers.get("Authorization") || "";
  if (!/^Bearer \S+$/i.test(authorization)) return reply(401, { error: "Sign in to open Alltag." }, headers);
  const profile = await enrolment(env, authorization, headers);
  if (profile instanceof Response) return profile;
  if (profile.role !== "founder") return reply(403, { error: "Owner access required." }, headers);
  if (!available(env)) return reply(404, { error: "Alltag is not available yet." }, headers);

  const release = await env.FILM_AUDIO.get(`${prefix}/current.json`);
  const revision = release && (await release.json()).revision;
  if (!revisionPattern.test(revision || "")) return reply(404, { error: "Alltag is not available yet." }, headers);

  const expires = Math.floor(Date.now() / 1000) + LINK_SECONDS;
  const signature = await signClip(env, signatureKey(revision), expires);
  const path = `${route}/${revision}/${expires}/${signature}/index.html`;
  return reply(200, { url: new URL(path, req.url).href }, headers);
}

export async function alltagAsset(req, env, headers, allowedOrigins) {
  if (req.method !== "GET" && req.method !== "HEAD") return reply(405, { error: "GET or HEAD only." }, headers);
  if (!available(env)) return reply(404, { error: "Alltag is not available yet." }, headers);

  const [revision, expiry, signature, ...file] = new URL(req.url).pathname.slice(route.length + 1).split("/");
  const expires = Number(expiry);
  const now = Math.floor(Date.now() / 1000);
  if (!revisionPattern.test(revision) || !/^[\w-]{43}$/.test(signature || "") ||
      !/^\d{10}$/.test(expiry || "") || expires < now || expires > now + LINK_SECONDS + 60 ||
      !await verifyClip(env, signatureKey(revision), expires, signature)) {
    return reply(403, { error: "Open a new link from the Alltag chapter." }, headers);
  }

  const extension = file.at(-1)?.split(".").at(-1);
  if (!file.length || !file.every((part) => segmentPattern.test(part)) || !Object.hasOwn(types, extension)) {
    return reply(404, { error: "File not found." }, headers);
  }
  const key = signatureKey(revision) + file.join("/");
  const object = await env.FILM_AUDIO[req.method === "HEAD" ? "head" : "get"](key);
  if (!object) return reply(404, { error: "File not found." }, headers);

  const frameOrigins = allowedOrigins.filter(origin => /^https?:\/\/[\w.-]+(?::\d+)?$/.test(origin));
  return new Response(req.method === "HEAD" ? null : object.body, {
    headers: {
      ...headers,
      "Content-Type": types[extension],
      "Content-Length": String(object.size),
      "Cache-Control": "private, no-store",
      "Referrer-Policy": "no-referrer",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": `frame-ancestors ${frameOrigins.join(" ") || "'none'"}`,
    },
  });
}
