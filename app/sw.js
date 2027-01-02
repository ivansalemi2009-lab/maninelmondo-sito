const CACHE = 'mani-nel-mondo-v46ml';
// Installazione LEGGERA (release 1.7.5 — riprova reale del
// 2027-01-01): la precarica dei 371 brani (103 MB) è STATA
// TOLTA. Misure sul campo: con la precarica il service worker
// nuovo impiegava minuti a installarsi sui telefoni (su rete
// veloce da laboratorio: 20 file su 372 dopo 23 secondi),
// ritardando l'attivazione — cioè l'arrivo degli aggiornamenti
// — e premendo sulla quota di archiviazione dell'origine,
// che su iPhone è piccola e condivisa con TUTTE le cache
// dell'app. Ora l'installazione è istantanea (skipWaiting
// subito) e i brani si mettono in cache DA SOLI al primo
// ascolto, dal gestore fetch qui sotto: la musica resta
// disponibile anche senza rete dopo il primo play, senza
// pagare 103 MB a ogni aggiornamento.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// File «dell'app» (pagina, codice, stili): sono quelli che decidono
// CHE VERSIONE VEDE l'utente. Per loro la strategia è PRIMA LA RETE
// (nel pacchetto Android la «rete» è il server locale di Capacitor:
// risponde sempre con i file del pacchetto installato, mai con resti
// di quello prima) e la cache — solo quella CORRENTE — è il ripiego
// senza connessione. Prima della 1.4.5 le richieste non-navigazione
// erano «prima la cache» su TUTTE le cache del telefono: bastava una
// copia vecchia di app.bundle.js o styles.css rimasta in una cache
// precedente per rivedere la schermata vecchia anche col pacchetto
// nuovo installato (Home «vecchia» vista da Ivan sulla 1.4.4).
const SHELL_FILES = ['app.bundle.js', 'styles.css'];
function shellName(request) {
  const path = new URL(request.url).pathname;
  if (path.endsWith('/')) return 'index.html';
  for (const name of SHELL_FILES) if (path.endsWith('/' + name)) return name;
  if (path.endsWith('/index.html')) return 'index.html';
  return null;
}
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  // Richieste verso ALTRI domini (tasselli della mappa Esri,
  // GIF e immagini GIPHY, foto e vocali Cloudinary, Firebase,
  // Agora, Stripe): dal 1.7.5 il service worker NON le tocca
  // più (release 1.7.5 — riprova reale del 2027-01-01: mappa,
  // GIF e sticker morti su entrambi i telefoni mentre gli
  // stessi indirizzi rispondevano benissimo fuori dall'app).
  // Prima OGNI richiesta passava dalla Cache Storage
  // dell'origine: un anello in più che sui telefoni — iOS in
  // testa, con quota piccola e cache sotto pressione per i
  // 103 MB di musica — poteva far fallire immagini e dati che
  // il browser da solo carica senza problemi. Ora il browser
  // le gestisce direttamente, come in una pagina normale.
  let requestOrigin = '';
  try { requestOrigin = new URL(event.request.url).origin; } catch { return; }
  if (requestOrigin !== self.location.origin) return;
  // Navigazioni e file dell'app: PRIMA LA RETE, ripiego sulla cache
  // corrente. Con la sola cache, un telefono che aveva la versione
  // vecchia continuava a vedere quella anche dopo la pubblicazione
  // della nuova (successo a Ivan con la 1.3.0: vedeva ancora la
  // 1.2.5, senza giochi arcade e con la mappa non toccabile).
  if (event.request.mode === 'navigate' || shellName(event.request)) {
    event.respondWith(
      fetch(event.request).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(event.request, copy)).catch(() => {});
        }
        return response;
      }).catch(() => caches.open(CACHE).then(cache =>
        cache.match(event.request).then(cached => cached || cache.match('index.html'))
      ))
    );
    return;
  }
  // Tutto il resto della STESSA origine (musica e altri
  // contenuti dell'app): prima la cache CORRENTE, poi la rete —
  // e ciò che arriva dalla rete si CONSERVA in cache: è così
  // che i brani diventano disponibili senza rete dopo il primo
  // ascolto, senza precarica all'installazione. Mai le cache
  // delle versioni vecchie: vengono cancellate all'attivazione
  // e qui non si consultano.
  event.respondWith(
    caches.open(CACHE).then(cache => cache.match(event.request)).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(c => c.put(event.request, copy)).catch(() => {});
        }
        return response;
      });
    })
  );
});
