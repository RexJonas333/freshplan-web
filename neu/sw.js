// Service Worker: App-Hülle vorab, Bilder beim ersten Ansehen, Server-Anfragen nie aus dem Cache.
const V = "fp2-c1c9572d21";
const SHELL = ["./","index.html","app.js","app.css","manifest.webmanifest","assets/icon.svg","teile/actions-E5KBAFMT.js","teile/chatpush-L6A4OJUO.js","teile/chunk-2JEGMTIK.js","teile/chunk-36KQOAIY.js","teile/chunk-3F43CAPT.js","teile/chunk-3FZK7AF3.js","teile/chunk-3ZTZINXI.js","teile/chunk-77KTOJXU.js","teile/chunk-BAAS77Z7.js","teile/chunk-CAK466JP.js","teile/chunk-ECOM35OF.js","teile/chunk-FKJTHPCB.js","teile/chunk-FTBOXOTR.js","teile/chunk-IAM3WI67.js","teile/chunk-MDM7SFT3.js","teile/chunk-MOH2XCAO.js","teile/chunk-MSKAUITG.js","teile/chunk-N2ZEWEIA.js","teile/chunk-NRUPIFLW.js","teile/chunk-OEMM4A3C.js","teile/chunk-OMKHF7WF.js","teile/chunk-POYHOXFS.js","teile/chunk-PWX7KGRO.js","teile/chunk-S2LFI634.js","teile/chunk-UINGHY6I.js","teile/chunk-WDHBGSJP.js","teile/chunk-WT3WVFMX.js","teile/chunk-XX2ZRERC.js","teile/chunk-YGERAKD5.js","teile/chunk-ZFZG5CEO.js","teile/chunk-ZRZCYYV7.js","teile/cloud-CLZVDWEK.js","teile/core-SG6ESIJD.js","teile/einstellungen-NV4PZGCT.js","teile/erfassen-RULMZ6HD.js","teile/extras-5MRZJ5MN.js","teile/karte-7MRRI2MX.js","teile/konto-7S5H5DAW.js","teile/markt-JAZ6Y53G.js","teile/markt-SZJKIFMN.js","teile/menue-MCZASMVM.js","teile/nah-UA4MR3LR.js","teile/stats-5H26LNZ2.js","teile/supa-YTHB53MW.js","teile/update-H3LIHL7B.js","teile/woche-2DTFFR33.js"];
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
