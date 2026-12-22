// Service Worker: App-Hülle vorab, Bilder beim ersten Ansehen, Server-Anfragen nie aus dem Cache.
const V = "fp2-db847cc300";
const SHELL = ["./","index.html","app.js","app.css","manifest.webmanifest","assets/icon.svg","teile/actions-HOI53EY4.js","teile/chatpush-CELBDWIY.js","teile/chunk-24QJSOT5.js","teile/chunk-3ZTZINXI.js","teile/chunk-5IWDM5A7.js","teile/chunk-77KTOJXU.js","teile/chunk-BA576YQT.js","teile/chunk-BAAS77Z7.js","teile/chunk-ECOM35OF.js","teile/chunk-FGZFFP23.js","teile/chunk-FKJTHPCB.js","teile/chunk-IAM3WI67.js","teile/chunk-J2J56QOZ.js","teile/chunk-JZ2LSX4D.js","teile/chunk-MOH2XCAO.js","teile/chunk-N2ZEWEIA.js","teile/chunk-OEMM4A3C.js","teile/chunk-OMKHF7WF.js","teile/chunk-OQOBCHRI.js","teile/chunk-POYHOXFS.js","teile/chunk-QCZTSL73.js","teile/chunk-SQUPV5YM.js","teile/chunk-TMEP635S.js","teile/chunk-UGIG73KI.js","teile/chunk-UYVP5KSD.js","teile/chunk-WDHBGSJP.js","teile/chunk-WODD3O4Z.js","teile/chunk-XPY4VS46.js","teile/chunk-XX2ZRERC.js","teile/chunk-YGERAKD5.js","teile/chunk-Z7IBBWVL.js","teile/cloud-G4XBJMFY.js","teile/core-DW4MSXMD.js","teile/einstellungen-GRQVBRZK.js","teile/erfassen-DJEXSTVL.js","teile/extras-LZUOUCMF.js","teile/karte-7MRRI2MX.js","teile/konto-HJ5NHIVS.js","teile/markt-MDWHS4HL.js","teile/markt-NVYTTOIV.js","teile/menue-TW4UJ4LK.js","teile/nah-GTOON4XC.js","teile/stats-5H26LNZ2.js","teile/supa-YTHB53MW.js","teile/update-P4Z35R2E.js","teile/woche-JUHLQ4Z5.js"];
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
