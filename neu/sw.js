// Service Worker: App-Hülle vorab, Bilder beim ersten Ansehen, Server-Anfragen nie aus dem Cache.
const V = "fp2-362b1dd93d";
const SHELL = ["./","index.html","app.js","app.css","manifest.webmanifest","assets/icon.svg","teile/chunk-4GIVVHCV.js","teile/chunk-77KTOJXU.js","teile/chunk-7YX6BM55.js","teile/chunk-BCF7D7H5.js","teile/chunk-FKJTHPCB.js","teile/chunk-GECYYTAO.js","teile/chunk-LHYOJONN.js","teile/chunk-SJCQYCW2.js","teile/chunk-TNWWJ6ZS.js","teile/chunk-VKS5CZKK.js","teile/chunk-XGMJJATM.js","teile/chunk-XX2ZRERC.js","teile/chunk-YOU4XIUM.js","teile/chunk-YZWBAMLW.js","teile/einstellungen-PPEZQYGL.js","teile/erfassen-XDRNJF5T.js","teile/extras-3E3NUEQ3.js","teile/menue-6SS4AKAY.js","teile/update-NOD4D2NV.js","teile/woche-Z5CWA3MA.js"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("fp2-") && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  // Nicht anfassen: APK-Dateien, Versionsinfo, die alte App unter /alt/ und die Vorstellungsseite
  if (/\.apk$|version\.json$/.test(u.pathname) || /\/(alt|website)\//.test(u.pathname)) return;
  if (u.pathname.includes("/assets/")) {
    e.respondWith(caches.open(V).then(async (c) => (await c.match(e.request)) || fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; })));
    return;
  }
  // Seite und Code: erst Netz, dann Cache (damit Updates sofort ankommen)
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) caches.open(V).then((c) => c.put(e.request, r.clone())); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
