const VERSION = '2026.12.23-16';
// Buyuk dosyalar (model, ses, gokyuzu) degisince VERI'yi de artir; yoksa her surumde yeniden inmez.
const VERI = 'veri-1', APP = 'app-' + VERSION;
const KABUK = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
const KALICI = ['./bostan-3.glb', './ugur.glb', './altin.glb', './larva.glb', './yerlesim-3.json', './gok.jpg', './bati.jpg', ...'a1 a2 a3 a4 a5 a6 a7 a8 d1 d2 d3 d4 d5 d6 d7 d8 f1 f2 f3 h1 h2 h3 i1 i2 i3 i4 k1 k2 k3 r1 s1 u1 u2 u3 u4 u5 u6 u7 u8 w1 w2 w3 w4'.split(' ').map(n => './ses/y_' + n + '.mp3'), ...Array.from({length: 14}, (_, i) => './ses/c' + String(i + 1).padStart(2, '0') + '.mp3'), ...[1, 14, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(i => './ses/d' + String(i).padStart(2, '0') + '.mp3'),
  ...['build/three.module.js', 'build/three.core.js', 'examples/jsm/controls/OrbitControls.js', 'examples/jsm/loaders/GLTFLoader.js', 'examples/jsm/utils/BufferGeometryUtils.js'].map(f => 'https://cdn.jsdelivr.net/npm/three@0.180.0/' + f)];
const veriAl = async () => { const c = await caches.open(VERI); let yeni = 0; const tam = KALICI.map(u => new URL(u, location.href).href); for (const q of await c.keys()) if (!tam.includes(q.url)) await c.delete(q); for (const u of KALICI) if (!await c.match(u)) { await c.add(new Request(u, { mode: 'cors' })); yeni++; } return yeni; };
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(APP).then(c => c.addAll(KABUK.map(u => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if ((k.startsWith('app-') && k !== APP) || (k.startsWith('veri-') && k !== VERI)) await caches.delete(k);
  await clients.claim();
  veriAl().then(async n => { if (n) for (const c of await clients.matchAll()) c.postMessage('hazir'); }).catch(() => {});
})()));
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET') return;
  if (q.mode === 'navigate') { // sayfa: once ag, olmazsa onbellek
    e.respondWith(fetch(q).then(r => { if (r.ok) { const k = r.clone(); caches.open(APP).then(c => c.put('./index.html', k)); } return r; }).catch(() => caches.match('./index.html'))); return; }
  const u = new URL(q.url), bizim = u.origin === location.origin || u.href.startsWith('https://cdn.jsdelivr.net/npm/three@0.180.0/'); if (!bizim) return;
  e.respondWith(caches.match(q, { ignoreVary: true }).then(h => h || fetch(q).then(r => {
    if (r.ok && r.status === 200) { const k = r.clone(), ad = KALICI.some(x => new URL(x, location.href).href === u.href) ? VERI : APP; e.waitUntil(caches.open(ad).then(c => c.put(q, k))); } return r; })));
});
