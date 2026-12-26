// Cangkang offline SakinahMind V6.6.5. Data hadis disimpan di IndexedDB, bukan di sini.
// Semua path relatif, jadi aman untuk GitHub Pages dengan subpath /NAMAREPO/.
const PREFIX = "sm-shell-" + self.registration.scope + "|"; // cache dipakai bersama satu origin (user.github.io)
const C = PREFIX + "v665";
const SHELL = ["./", "index.html"];
const EXTRA = ["manifest.json", "splash-logo.webp", "splash-bg.png", "favicon.ico", "favicon-48.png", "icon-192.png", "icon-512.png", "icon-maskable-192.png", "icon-maskable-512.png", "apple-touch-icon.png"];
self.addEventListener("install", (e) => e.waitUntil(
  caches.open(C).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" })))).then(() => caches.open(C)).then((c) => Promise.allSettled(EXTRA.map((u) => c.add(u)))) // aset tampilan boleh gagal
    .then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(
  caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => (k.startsWith(PREFIX) && k !== C) || k === "sm-shell-v662").map((k) => caches.delete(k))))
    .then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || /(?:\/data\/.*|\/(?:bukhari|muslim|abu-daud|tirmidzi|nasai|ibnu-majah|ahmad|malik|darimi))\.json$/.test(u.pathname) || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(C).then((c) => fetch(e.request)
    .then((r) => { if (r.ok) e.waitUntil(c.put(e.request, r.clone())); return r; })
    .catch(async () => (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === "navigate" && (await c.match("index.html"))) || Response.error())));
});
