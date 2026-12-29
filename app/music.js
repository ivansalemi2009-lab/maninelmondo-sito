// ------------------------------------------------------------------
// MUSICA NEI VIDEO — catalogo di sottofondi liberi (release 1.3.2,
// richiesta di Ivan e Laura del 2026-12-29).
//
// Come funziona, in breve:
// - nel flusso di creazione/montaggio del video l'utente sceglie
//   «Aggiungi musica» e uno dei brani del catalogo (o nessuno);
// - i brani sono file dell'app (assets/music/), loop brevi di 24 s,
//   liberi da diritti con attribuzione CC BY 4.0 (Kevin MacLeod,
//   incompetech.com — licenze in assets/music/LICENZE.md);
// - la scheda video salva musicTrackId e musicTitle; nel player del
//   feed la traccia suona sotto il video (elemento audio in loop
//   sincronizzato con play/pausa del video), con pulsante dedicato
//   per silenziare SOLO la musica;
// - il mix avviene nel player, non riscrive il file video: il video
//   originale resta intatto e la scelta si può cambiare/togliere.
//
// Modulo puro + funzioni di appoggio al player: collaudabile senza
// rete né DOM vero (gli elementi audio/video sono iniettabili).
// ------------------------------------------------------------------

export const MUSIC_TRACKS = [
  {
    id: 'turno-calmo',
    title: 'Turno calmo',
    originalTitle: 'Local Forecast - Elevator',
    mood: 'Calma, da sottofondo di lavoro',
    src: 'assets/music/turno-calmo.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'atmosfera',
    title: 'Atmosfera',
    originalTitle: 'Wallpaper',
    mood: 'Leggera e moderna',
    src: 'assets/music/atmosfera.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'energia-giocosa',
    title: 'Energia giocosa',
    originalTitle: 'Itty Bitty 8 Bit',
    mood: 'Allegra, stile videogioco',
    src: 'assets/music/energia-giocosa.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'positiva',
    title: 'Positiva',
    originalTitle: 'Carefree',
    mood: 'Serena e positiva',
    src: 'assets/music/positiva.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  }
];

export function musicTrackById(trackId) {
  return MUSIC_TRACKS.find(t => t.id === String(trackId || '')) || null;
}

// Normalizza la scelta musicale di un video: id vuoto/null = nessuna
// musica (scelta valida); id presente ma sconosciuto = errore, così
// un catalogo cambiato non salva mai riferimenti rotti.
export function normalizeMusicSelection(trackId) {
  if (trackId === undefined || trackId === null || String(trackId).trim() === '') {
    return { ok: true, errors: [], musicTrackId: '', musicTitle: '' };
  }
  const track = musicTrackById(trackId);
  if (!track) return { ok: false, errors: ['Brano musicale non presente nel catalogo dell’app.'] };
  return { ok: true, errors: [], musicTrackId: track.id, musicTitle: track.title };
}

// Crediti obbligatori della licenza CC BY, da mostrare dove l'app
// elenca i brani.
export function musicCredits() {
  return MUSIC_TRACKS.map(t => `«${t.originalTitle}» di ${t.attribution} — Licensed under Creative Commons: By Attribution 4.0 License (http://creativecommons.org/licenses/by/4.0/)`);
}

// Collega una traccia musicale a un elemento video: la musica parte
// e si ferma con il video, ricomincia da capo a ogni play e va in
// loop. Ritorna il comando per silenziare/riattivare solo la musica.
// Funziona con elementi veri del DOM e con doppi di test.
export function attachMusicToVideo(videoEl, audioEl, trackId) {
  const track = musicTrackById(trackId);
  if (!videoEl || !audioEl || !track) return null;
  audioEl.src = track.src;
  audioEl.loop = true;
  audioEl.preload = 'metadata';
  const onPlay = () => { audioEl.play?.()?.catch?.(() => {}); };
  const onPause = () => { audioEl.pause?.(); };
  const onEnded = () => { audioEl.pause?.(); if ('currentTime' in audioEl) audioEl.currentTime = 0; };
  videoEl.addEventListener?.('play', onPlay);
  videoEl.addEventListener?.('pause', onPause);
  videoEl.addEventListener?.('ended', onEnded);
  return {
    track,
    isMusicMuted: () => Boolean(audioEl.muted),
    toggleMusicMute() {
      audioEl.muted = !audioEl.muted;
      return audioEl.muted;
    },
    detach() {
      videoEl.removeEventListener?.('play', onPlay);
      videoEl.removeEventListener?.('pause', onPause);
      videoEl.removeEventListener?.('ended', onEnded);
      audioEl.pause?.();
    }
  };
}
