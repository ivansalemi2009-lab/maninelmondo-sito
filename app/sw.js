const CACHE = 'mani-nel-mondo-v12';
const ASSETS = ['./','index.html','styles.css','app.bundle.js','store.js','account.js','media.js','music.js','push.js','live.js','translate.js','novita.js','i18n.js','vendor/firebase-app-compat.js','vendor/firebase-auth-compat.js','vendor/firebase-firestore-compat.js','manifest.webmanifest','privacy.html','termini.html','assets/icon-192.png','assets/icon-512.png','assets/logo.webp','assets/music/turno-calmo.mp3','assets/music/atmosfera.mp3','assets/music/energia-giocosa.mp3','assets/music/positiva.mp3'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  // Navigazioni (apertura/ricarica della pagina): PRIMA LA RETE.
  // Con la sola cache, un telefono che aveva la versione vecchia
  // continuava a vedere quella anche dopo la pubblicazione della
  // nuova (successo a Ivan con la 1.3.0: vedeva ancora la 1.2.5,
  // senza giochi arcade e con la mappa non toccabile). Ora la
  // pagina fresca arriva appena c'è rete e la copia in cache si
  // aggiorna da sola; senza rete risponde la cache, come prima.
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put('index.html', copy)).catch(() => {});
        }
        return response;
      }).catch(() => caches.match(event.request).then(cached => cached || caches.match('index.html')))
    );
    return;
  }
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
