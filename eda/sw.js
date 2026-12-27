// Офлайн-кэш «Еды». При обновлении файлов поменяй номер версии.
const CACHE = 'eda-v1', SHARE = 'eda-share';
const SHELL = ['./', './index.html', './app.js', './foods.js', './config.js', './manifest.webmanifest', './icon-192.png', './apple-touch-icon.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));

// Чистим только свои старые кэши: на этом же адресе живут «Финансы» и «Наше меню»
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => /^eda-v/.test(k) && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));

function put(req, res) {
  if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
  return res;
}

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  // «Поделиться → Еда» на Android: кладём картинку в кэш, приложение её заберёт
  if (req.method === 'POST' && url.origin === location.origin && url.pathname.endsWith('/share')) {
    e.respondWith((async () => {
      try {
        const f = (await req.formData()).get('photo');
        if (f) await (await caches.open(SHARE)).put('./shared-photo', new Response(f, {headers: {'Content-Type': f.type || 'image/jpeg'}}));
      } catch (x) {}
      return Response.redirect('./?shared=1', 303);
    })());
    return;
  }
  if (req.method !== 'GET') return;
  if (url.origin === location.origin) {
    e.respondWith(fetch(url.href, {cache: 'no-cache', credentials: 'same-origin'}).then(r => url.search ? r : put(req, r))
      .catch(() => caches.open(CACHE).then(c => c.match(req, {ignoreSearch: true}).then(m => m || c.match('./index.html')))));
    return;
  }
  if (/^(www|fonts)\.gstatic\.com$|^fonts\.googleapis\.com$/.test(url.hostname))
    e.respondWith(caches.open(CACHE).then(c => c.match(req)).then(m => m || fetch(req).then(r => put(req, r))));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(l => {
    const w = l.find(c => c.url.includes('/eda/'));
    return w ? w.focus() : self.clients.openWindow('./');
  }));
});
