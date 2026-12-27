// İnternetsiz çalışma. Bu dosyayı elle değiştirme: araclar/surum.js, araclar/sw-kalip.js'ten üretir.
const SURUM = "8cd9ca8d3b", LISTE = ["./","uygulama.webmanifest","simge/192.png","simge/180.png","stil.css?v=11","js/ingilizce.js?v=2","js/dil.js?v=2","js/studyo.js","js/three.min.js","js/mantik.js","js/vakalar.js","js/vakalar2.js","js/ozel.js","js/gizli.js","js/bonus.js?v=2","js/komplo.js","js/uretec.js","js/atolye.js","js/hikaye.js","js/gunluk-veri.js","js/gunluk.js","js/modeller.js?v=6","js/ses.js?v=9","js/calgi.js?v=5","js/acilis.js","js/filmler.js","js/filmler2.js","js/filmler3.js","js/filmler4.js","js/filmler5.js","js/kapanis.js?v=2","js/atmosfer.js","js/sorguveri.js","js/sorgu.js?v=2","js/ogretici.js?v=5","js/birlikte.js?v=9","js/hesap.js","js/reklam.js","js/oyun.js?v=12","studyo/fredoka-700.woff2","font/abril-latin.woff2","font/abril-latin-ext.woff2","font/caveat-latin.woff2","font/caveat-latin-ext.woff2","font/alegreya-400-latin.woff2","font/alegreya-400-latin-ext.woff2","font/alegreya-700-latin.woff2","font/alegreya-700-latin-ext.woff2","font/alegreya-800-latin.woff2","font/alegreya-800-latin-ext.woff2","js/peerjs.min.js","simge/512.png"], OYUN = 'odada-' + SURUM, MUZIK = 'odada-muzik', KOK = new URL('./', location).href;
self.addEventListener('install', e => { e.waitUntil(caches.open(OYUN).then(c => c.addAll(LISTE.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('odada-') && k !== OYUN && k !== MUZIK).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// çalınan müzik arkadan bir kez saklanır; saklıysa oradan, parça istekleri de karşılanarak verilir
const inen = new Set();
async function sakla(u) { if (inen.has(u) || self.navigator.connection && self.navigator.connection.saveData) return; inen.add(u); try { await new Promise(r => setTimeout(r, 6000)); const y = await fetch(u); if (y.status === 200) await (await caches.open(MUZIK)).put(u, y); } catch { } inen.delete(u); }
async function muzik(e, u) {
  const y = await (await caches.open(MUZIK)).match(u); if (!y) { e.waitUntil(sakla(u)); return fetch(e.request); }
  const m = /^bytes=(\d+)-(\d*)$/.exec(e.request.headers.get('range') || ''); if (!m) return y;
  const b = await y.blob(), a = +m[1], z = m[2] ? Math.min(+m[2], b.size - 1) : b.size - 1; if (a >= b.size) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + b.size } });
  return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': z - a + 1, 'Content-Range': `bytes ${a}-${z}/${b.size}`, 'Accept-Ranges': 'bytes' } });
}
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || !q.url.startsWith(KOK)) return; const u = new URL(q.url);
  if (u.pathname.endsWith('.mp3')) return e.respondWith(muzik(e, u.origin + u.pathname));
  if (q.mode === 'navigate') { if (u.pathname === new URL(KOK).pathname || u.pathname.endsWith('/index.html')) e.respondWith(caches.open(OYUN).then(c => c.match('./')).then(y => y || fetch(q))); return; }
  e.respondWith(caches.open(OYUN).then(c => c.match(q)).then(y => y || fetch(q)));
});
