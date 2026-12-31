// CONFIGURAZIONE GIF (release 1.5.5) — UN SOLO PUNTO.
//
// La chiave gratuita del provider è stata creata il 2026-12-30
// con l'account del progetto (app «Mani nel Mondo» nella
// dashboard GIPHY Developers) e inserita qui sotto: le GIF con
// ricerca sono ACCESE. È una Beta Key GIPHY: chiave client
// pensata per stare dentro l'app (come l'App ID Agora e
// l'apiKey Firebase), con limite dichiarato dal provider di
// 100 chiamate API all'ora. Al superamento del limite la scheda
// GIF mostra un avviso semplice («riprova tra poco») e il
// servizio resta in pausa per il tempo indicato dal provider
// o per un minuto: niente errori a raffica, niente blocchi
// (gestione in src/gif.js).
// Per cambiare provider: modificare provider e, se serve, gli
// indirizzi in src/gif.js — nessun altro file va toccato.
export const GIF_CONFIG = {
  provider: 'giphy',
  apiKey: 'JxJyNbftqNePl41iKg9QlQUVIFzCWaNS'
};

export function isGifConfigured(config = GIF_CONFIG) {
  return Boolean(config && String(config.apiKey || '').trim());
}
