// Service worker do Dinheiro da Sandra: guarda o aplicativo no aparelho
// para abrir mesmo sem internet. Os dados ficam no IndexedDB do aparelho.
const VERSION = 'mx90k4vx';
const SHELL = `sandra-${VERSION}`;
const scope = self.registration.scope;
const ASSETS = ["assets/figtree-latin-ext-wght-normal-DCwSJGxG.woff2","assets/figtree-latin-wght-normal-D_ZTVpCC.woff2","assets/fraunces-latin-ext-wght-normal-Ca2vKHc0.woff2","assets/fraunces-latin-wght-normal-ukD16Tqj.woff2","assets/fraunces-vietnamese-wght-normal-CnvboYUG.woff2","assets/index-D8pRqvbo.css","assets/index-DtfEk7tg.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon.svg","icons/maskable-512.png","manifest.webmanifest"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll([scope, ...ASSETS.map((a) => scope + a)])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== SHELL && k.startsWith('sandra-')).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || !url.href.startsWith(scope)) return;
  if (req.mode === 'navigate') {
    // Página: tenta a versão nova; sem internet, usa a guardada.
    e.respondWith(fetch(req).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(SHELL).then((c) => c.put(scope, copy)); } return res; }).catch(() => caches.match(scope)));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(SHELL).then((c) => c.put(req, copy)); } return res; })));
});
