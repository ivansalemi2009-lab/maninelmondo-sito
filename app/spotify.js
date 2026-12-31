// ------------------------------------------------------------------
// COLLEGAMENTO SPOTIFY (release 1.7.1, punto 20 — chiesto da
// Gaia, autorizzato da Ivan).
//
// Ogni utente collega il PROPRIO account Spotify dal Profilo
// con il login ufficiale: l'app apre l'indirizzo /spotify/login
// del server dei token, che fa tutto il giro OAuth lato server
// (client id e secret SOLO nelle variabili d'ambiente del
// server; mai chiavi nell'app). Il server salva il collegamento
// in Firestore: documento pubblico «spotifyLinks/{userId}»
// (solo nome e id Spotify) e segreto lato server.
//
// Da qui l'app legge: stato del servizio (configurato o no),
// il proprio collegamento, le playlist, i brani di una
// playlist e la ricerca nel catalogo — sempre passando dal
// server, che rinnova i token per conto dell'utente.
//
// Riproduzione secondo le regole Spotify: i brani viaggiano
// come RIFERIMENTI (titolo, artista, copertina, link e
// anteprima ufficiale da 30 secondi quando Spotify la offre).
// L'ascolto completo avviene nell'app Spotify e richiede
// Premium: qui non si scarica e non si riproduce nessun file
// Spotify fuori dalle sue regole.
//
// DEGRADO: se il server non ha le credenziali Spotify, la voce
// nel Profilo mostra «Collegamento Spotify in arrivo» e il
// selettore musica delle storie mostra solo la libreria
// dell'app — nessun errore, nessun blocco.
// ------------------------------------------------------------------

import { AGORA_CONFIG } from './agora-config.js';

export const SPOTIFY_UNAVAILABLE_TEXT = 'Collegamento Spotify in arrivo';

export function spotifyBaseUrl(config = AGORA_CONFIG) {
  const provider = String(config?.tokenProviderUrl || '');
  return provider.replace(/\/token\/?$/, '').replace(/\/$/, '');
}

// Un brano Spotify scelto per una storia diventa i campi
// «music*» della storia: riferimento, non file. La storia lo
// mostra con copertina e link e riproduce solo l'anteprima
// ufficiale (previewUrl), se c'è.
export function spotifyTrackToStoryMusic(track) {
  if (!track || !track.id) return null;
  return {
    musicSource: 'spotify',
    musicSpotifyTrackId: String(track.id),
    musicTitle: String(track.title || ''),
    musicArtist: String(track.artist || ''),
    musicCoverUrl: String(track.coverUrl || ''),
    musicSpotifyUrl: String(track.spotifyUrl || ''),
    musicPreviewUrl: String(track.previewUrl || '')
  };
}

export function isSpotifyStoryMusic(moment) {
  return Boolean(moment && moment.musicSource === 'spotify');
}

export function createSpotifyService({ config = AGORA_CONFIG, fetchImpl } = {}) {
  const doFetch = typeof fetchImpl === 'function'
    ? fetchImpl
    : (typeof fetch === 'function' ? fetch.bind(globalThis) : null);
  const base = spotifyBaseUrl(config);

  async function getJson(path) {
    if (!doFetch || !base) return null;
    try {
      const res = await doFetch(`${base}${path}`);
      if (!res || !res.ok) return null;
      return await res.json();
    } catch { return null; }
  }

  return {
    baseUrl: base,

    // Il servizio è configurato sul server? Senza credenziali
    // Spotify lato server la risposta è available:false e
    // l'app degrada in silenzio («…in arrivo»).
    async status() {
      const data = await getJson('/spotify/status');
      return { available: Boolean(data && data.available) };
    },

    // Indirizzo del login ufficiale Spotify (via server): si
    // apre nel browser/WebView; al ritorno il server ha già
    // salvato il collegamento.
    loginUrl(userId) {
      if (!base || !userId) return '';
      return `${base}/spotify/login?userId=${encodeURIComponent(userId)}`;
    },

    async playlists(userId) {
      const data = await getJson(`/spotify/playlists?userId=${encodeURIComponent(userId || '')}`);
      return data && Array.isArray(data.items) ? data.items : [];
    },

    async playlistTracks(userId, playlistId) {
      const data = await getJson(`/spotify/playlist-tracks?userId=${encodeURIComponent(userId || '')}&playlistId=${encodeURIComponent(playlistId || '')}`);
      return data && Array.isArray(data.items) ? data.items : [];
    },

    async search(userId, query) {
      const q = String(query || '').trim();
      if (!q) return [];
      const data = await getJson(`/spotify/search?userId=${encodeURIComponent(userId || '')}&q=${encodeURIComponent(q)}`);
      return data && Array.isArray(data.items) ? data.items : [];
    },

    async unlink(userId) {
      if (!doFetch || !base || !userId) return { ok: false };
      try {
        const res = await doFetch(`${base}/spotify/unlink`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId })
        });
        if (!res || !res.ok) return { ok: false };
        const data = await res.json().catch(() => null);
        return { ok: Boolean(data && data.ok) };
      } catch { return { ok: false }; }
    }
  };
}
