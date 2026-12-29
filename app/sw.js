const CACHE = 'mani-nel-mondo-v14';
const ASSETS = ['./','index.html','styles.css','app.bundle.js','store.js','account.js','media.js','music.js','push.js','live.js','translate.js','novita.js','i18n.js','vendor/firebase-app-compat.js','vendor/firebase-auth-compat.js','vendor/firebase-firestore-compat.js','manifest.webmanifest','privacy.html','termini.html','assets/icon-192.png','assets/icon-512.png','assets/logo.webp','assets/music/turno-calmo.mp3','assets/music/bossa-rilassata.mp3','assets/music/concentrazione.mp3','assets/music/musica-per-pensare.mp3','assets/music/azione-anni-ottanta.mp3','assets/music/funky-loop.mp3','assets/music/la-discesa.mp3','assets/music/cavallo-di-ferro.mp3','assets/music/ritmo-continuo.mp3','assets/music/rivoluzione-pixel.mp3','assets/music/chitarre-rilassate.mp3','assets/music/melodia-irlandese.mp3','assets/music/passo-furtivo.mp3','assets/music/razzo-in-partenza.mp3','assets/music/notte-sul-molo.mp3','assets/music/nebbia-scura.mp3','assets/music/energia-giocosa.mp3','assets/music/ape-felice.mp3','assets/music/atmosfera.mp3','assets/music/positiva.mp3','assets/music/limone-leggero.mp3','assets/music/meditazione.mp3','assets/music/fiume-sereno.mp3','assets/music/giorno-d-autunno.mp3','assets/music/attesa-serena.mp3','assets/music/arcobaleni.mp3','assets/music/valle-incantata.mp3','assets/music/sottofondo-sereno.mp3','assets/music/piuma-blu.mp3','assets/music/regina-delle-nevi.mp3','assets/music/momento-zen.mp3','assets/music/vibrazioni-su-venere.mp3','assets/music/serenita.mp3','assets/music/filone-d-oro.mp3','assets/music/prendi-il-comando.mp3','assets/music/go-kart.mp3','assets/music/colpo-elettrico.mp3','assets/music/frenesia.mp3','assets/music/presentatore.mp3','assets/music/si-parte.mp3','assets/music/tutta-forza.mp3','assets/music/eta-eroica.mp3','assets/music/reazione-esplosiva.mp3','assets/music/implosione.mp3','assets/music/rinoceronte.mp3','assets/music/lunga-strada.mp3','assets/music/jazz-spaziale.mp3','assets/music/quasi-movimento.mp3','assets/music/tech-live.mp3','assets/music/futuro-retro.mp3','assets/music/codice-segreto.mp3','assets/music/flusso-di-ghiaccio.mp3','assets/music/chiaro-di-luna.mp3','assets/music/senza-tasti.mp3','assets/music/brunch-jazz.mp3','assets/music/ritmo-morbido.mp3','assets/music/fresco-e-rilassato.mp3','assets/music/zig-zag.mp3','assets/music/tutti-in-pista.mp3','assets/music/spirito-allegro.mp3','assets/music/mattina-festosa.mp3','assets/music/luna-park.mp3','assets/music/natale-nuovo.mp3','assets/music/lo-spettacolo-continua.mp3','assets/music/affare-segreto.mp3','assets/music/sardana.mp3','assets/music/note-della-notte.mp3','assets/music/gobbo-misterioso.mp3','assets/music/piano-segreto.mp3','assets/music/cane-buffo.mp3','assets/music/dolce-sintetizzatore.mp3','assets/music/mondo-pixel.mp3','assets/music/gatti-swing.mp3','assets/music/semi-funk.mp3','assets/music/tempo-allegro.mp3','assets/music/lunedi-allegro.mp3','assets/music/ritmo-cittadino.mp3','assets/music/per-strada.mp3','assets/music/cuore-caldo.mp3','assets/music/l-occasione.mp3','assets/music/desiderio-luminoso.mp3','assets/music/gymnopedie.mp3','assets/music/canzone-d-amore.mp3','assets/music/sogno-dolce.mp3','assets/music/risveglio.mp3','assets/music/primo-valzer.mp3','assets/music/valzer-elegante.mp3','assets/music/ispirazione.mp3','assets/music/vita-bella.mp3','assets/music/aggiungi-il-sole.mp3','assets/music/parte-degli-angeli.mp3','assets/music/nuovi-orizzonti.mp3','assets/music/senza-sosta.mp3','assets/music/odissea.mp3','assets/music/scimmie-giranti.mp3','assets/music/papera-soffice.mp3','assets/music/corri-e-ridi.mp3','assets/music/il-costruttore.mp3','assets/music/marcia-del-bombo.mp3','assets/music/valzer-dell-orsetto.mp3'];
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
