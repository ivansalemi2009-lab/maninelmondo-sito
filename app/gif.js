// GIF CON RICERCA (release 1.5.5): servizio piccolo sopra il
// provider configurato in src/gif-config.js (GIPHY, piano
// gratuito). Espone trending() e search(query): entrambi
// restituiscono { ok, configured, items:[{ id, title,
// previewUrl, url }] } — previewUrl è la versione leggera per
// la griglia, url quella da inviare (animata). Senza chiave:
// configured:false e NESSUNA chiamata di rete (la scheda mostra
// «GIF in arrivo»). fetch è iniettabile per le prove.
//
// LIMITE DEL PROVIDER (release 1.5.6): la Beta Key GIPHY
// gratuita dichiara 100 chiamate API all'ora. Se il provider
// risponde 429 (limite superato), il servizio NON insiste:
// restituisce { rateLimited:true, retryAfterSeconds } e resta
// in pausa fino alla scadenza (il valore «Retry-After» della
// risposta, oppure 60 secondi), rispondendo subito — senza
// rete — a ogni richiesta nel frattempo. La scheda mostra un
// avviso semplice e riprova da sola alla riapertura del
// selettore: niente errori a raffica, niente blocchi.
import { GIF_CONFIG, isGifConfigured } from './gif-config.js';

const GIPHY_BASE = 'https://api.giphy.com/v1/gifs';
export const GIF_PAGE_LIMIT = 24;
export const GIF_RATE_LIMIT_MESSAGE = 'Troppe richieste GIF in questo momento: riprova tra poco.';
export const GIF_RATE_LIMIT_DEFAULT_RETRY_SECONDS = 60;

export function mapGiphyItem(raw) {
  // Anteprima per la griglia: catena di ripiego COMPLETA
  // (1.7.1, punto 13). Prima la catena aveva solo due forme:
  // gli item del fornitore senza «fixed_width_small» (succede
  // per una parte del catalogo) venivano SCARTATI del tutto —
  // la griglia si svuotava a macchia e sul telefono sembrava
  // che «le GIF non funzionano». Ora ogni forma animata
  // disponibile vale come anteprima.
  const preview = raw?.images?.fixed_width_small?.url
    || raw?.images?.fixed_height_small?.url
    || raw?.images?.fixed_width?.url
    || raw?.images?.downsized?.url
    || raw?.images?.original?.url
    || '';
  // Versione da INVIARE (1.7.0): prima era «fixed_width» (200px)
  // — la GIF ricevuta si vedeva piccola e sgranata (prova reale
  // 1.6.1). Ora la versione grande del provider (downsized_large
  // o l'originale): in chat e nei post si vede a dimensione
  // piena e nitida. L'anteprima piccola resta solo nella
  // griglia del selettore, dove serve leggera.
  const full = raw?.images?.downsized_large?.url || raw?.images?.downsized?.url || raw?.images?.original?.url || raw?.images?.fixed_width?.url || '';
  if (!raw?.id || !preview || !full) return null;
  return {
    id: String(raw.id),
    title: String(raw.title || 'GIF'),
    previewUrl: String(preview),
    url: String(full)
  };
}

// «Retry-After» può essere secondi («120») o una data HTTP:
// si accettano solo i secondi interi positivi; il resto ripiega
// sul valore predefinito.
function retryAfterSecondsFrom(res) {
  try {
    const raw = res?.headers?.get?.('retry-after') ?? res?.headers?.get?.('Retry-After');
    const seconds = Number.parseInt(String(raw ?? ''), 10);
    if (Number.isInteger(seconds) && seconds > 0) return seconds;
  } catch { /* intestazioni non leggibili: valore predefinito */ }
  return GIF_RATE_LIMIT_DEFAULT_RETRY_SECONDS;
}

export function createGifService({ config = GIF_CONFIG, fetchImpl, nowFn } = {}) {
  const doFetch = fetchImpl || ((...args) => fetch(...args));
  const now = typeof nowFn === 'function' ? nowFn : () => Date.now();
  // Scadenza della pausa da limite (millisecondi, orologio di
  // nowFn): 0 = nessuna pausa in corso.
  let rateLimitedUntilMs = 0;

  function rateLimitedResult() {
    const remaining = Math.max(1, Math.ceil((rateLimitedUntilMs - now()) / 1000));
    return {
      ok: false,
      configured: true,
      rateLimited: true,
      retryAfterSeconds: remaining,
      items: [],
      errors: [GIF_RATE_LIMIT_MESSAGE]
    };
  }

  async function request(path, params) {
    if (!isGifConfigured(config)) return { ok: false, configured: false, items: [] };
    if (rateLimitedUntilMs > now()) return rateLimitedResult();
    const query = new URLSearchParams({
      api_key: String(config.apiKey).trim(),
      limit: String(GIF_PAGE_LIMIT),
      rating: 'pg-13',
      ...params
    });
    try {
      const res = await doFetch(`${GIPHY_BASE}/${path}?${query.toString()}`);
      if (res && res.status === 429) {
        rateLimitedUntilMs = now() + retryAfterSecondsFrom(res) * 1000;
        return rateLimitedResult();
      }
      if (!res || res.ok === false) return { ok: false, configured: true, items: [], errors: ['Servizio GIF non raggiungibile.'] };
      const body = await res.json();
      const items = (Array.isArray(body?.data) ? body.data : []).map(mapGiphyItem).filter(Boolean);
      return { ok: true, configured: true, items };
    } catch {
      return { ok: false, configured: true, items: [], errors: ['Servizio GIF non raggiungibile.'] };
    }
  }

  return {
    isConfigured: () => isGifConfigured(config),
    isRateLimited: () => rateLimitedUntilMs > now(),
    async trending() {
      return request('trending', {});
    },
    async search(term) {
      const q = String(term || '').trim();
      if (!q) return this.trending();
      return request('search', { q, lang: 'it' });
    }
  };
}
