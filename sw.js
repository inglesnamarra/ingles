// Guarda o app para abrir sem internet (usa a rede quando houver)
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copia = r.clone();
      caches.open('app').then(c => c.put(e.request, copia));
      return r;
    }).catch(() => caches.match(e.request))
  );
});
