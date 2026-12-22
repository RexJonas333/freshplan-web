// Service Worker: App-Hülle vorab, Bilder beim ersten Ansehen, Server-Anfragen nie aus dem Cache.
const V = "fp2-71aa7de2ca";
const SHELL = ["./","index.html","app.js","app.css","manifest.webmanifest","assets/icon.svg","teile/actions-HOI53EY4.js","teile/chunk-24QJSOT5.js","teile/chunk-3ZTZINXI.js","teile/chunk-77KTOJXU.js","teile/chunk-7WM2EOV7.js","teile/chunk-BAAS77Z7.js","teile/chunk-FKJTHPCB.js","teile/chunk-GBXGBYN3.js","teile/chunk-IHJAPAVX.js","teile/chunk-J2J56QOZ.js","teile/chunk-KTCT6FJQ.js","teile/chunk-MOH2XCAO.js","teile/chunk-N2ZEWEIA.js","teile/chunk-NFEWBZPJ.js","teile/chunk-OEMM4A3C.js","teile/chunk-OMKHF7WF.js","teile/chunk-PISIBKNK.js","teile/chunk-POYHOXFS.js","teile/chunk-TIXWIKSV.js","teile/chunk-TMEP635S.js","teile/chunk-U342BMEL.js","teile/chunk-UYVP5KSD.js","teile/chunk-W4F25EDO.js","teile/chunk-WDHBGSJP.js","teile/chunk-XX2ZRERC.js","teile/chunk-YGERAKD5.js","teile/chunk-YUYP4OWC.js","teile/cloud-NCYIIXGP.js","teile/core-DW4MSXMD.js","teile/einstellungen-55MXBNNN.js","teile/erfassen-W664JQMR.js","teile/extras-2FSGW6QM.js","teile/karte-7MRRI2MX.js","teile/konto-F6OVMCE5.js","teile/markt-FXHCLOXM.js","teile/markt-NONSFPPG.js","teile/menue-Y3BX6YSG.js","teile/stats-5H26LNZ2.js","teile/supa-YTHB53MW.js","teile/update-6WIILM6K.js","teile/woche-Y77PBK4V.js"];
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
