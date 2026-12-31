// DUETTI (release 1.5.9) — il duetto stile TikTok: registri la
// tua parte guardando il video originale a fianco, e il duetto
// pubblicato mostra i DUE VIDEO AFFIANCATI E SINCRONIZZATI.
//
// STRADA TECNICA (dichiarata, come chiesto): i due video
// restano DUE FILE SEPARATI — l'originale dell'autore e la
// parte registrata da chi fa il duetto (caricata con lo stesso
// flusso dei video normali: registerVideo + uploadVideo su
// Cloudinary). NON esiste un file unico unito: il lettore
// dell'app li riproduce affiancati facendo partire insieme le
// due tracce e ricucendo gli scarti oltre la soglia
// (DUET_SYNC_THRESHOLD_SEC). Limiti onesti di questa strada:
// la sincronia è «al meglio» (rete e dispositivo possono far
// scivolare i due video di qualche decimo), e se l'autore
// cancella il video originale il duetto resta senza la metà
// originale (la scheda lo dichiara e mostra solo la parte del
// duetto).
//
// Dati: il duetto è un momento normale con il video della
// propria parte, più i campi duetOf* che puntano all'originale:
// - duetOfMomentId / duetOfVideoId: id del momento e del video
//   originali;
// - duetOfAuthorId / duetOfAuthorName: credito dell'autore.
// Divieto: l'autore può vietare i duetti sul singolo video
// (allowDuets: false sul momento) e come impostazione
// predefinita del profilo (allowDuetsDefault: false sul
// profilo: i video nuovi nascono già vietati).

export const DUET_SYNC_THRESHOLD_SEC = 0.35;

export function isDuet(moment) {
  return Boolean(moment && moment.duetOfMomentId && moment.duetOfVideoId);
}

export function duetCreditLabel(moment) {
  const name = String(moment?.duetOfAuthorName || '').trim();
  return name ? `🎤 Duetto con @${name}` : '🎤 Duetto';
}

// I duetti su un video sono consentiti salvo divieto esplicito:
// conta prima il divieto sul singolo video, poi l'impostazione
// predefinita del profilo dell'autore.
export function duetsAllowedFor(moment, authorProfile) {
  if (!moment || !moment.videoId) return false;
  if (moment.allowDuets === false) return false;
  if (moment.allowDuets === true) return true;
  if (authorProfile && authorProfile.allowDuetsDefault === false) return false;
  return true;
}

export function buildDuetFields(original) {
  if (!original) return null;
  return {
    duetOfMomentId: String(original.id || ''),
    duetOfVideoId: String(original.videoId || ''),
    duetOfAuthorId: String(original.ownerId || ''),
    duetOfAuthorName: String(original.name || '')
  };
}

// Azione di sincronia tra i due video del lettore duetto:
// il «leader» è il video della parte del duetto (quello che
// l'utente comanda), il «follower» è l'originale. Se lo scarto
// supera la soglia, il follower va riposizionato sul tempo del
// leader; altrimenti non si tocca nulla (niente micro-correzioni
// continue, che farebbero vibrare la riproduzione).
export function duetSyncAction(leader, follower) {
  const leaderTime = Number(leader?.currentTime);
  const followerTime = Number(follower?.currentTime);
  if (!Number.isFinite(leaderTime) || !Number.isFinite(followerTime)) return { action: 'none' };
  const drift = leaderTime - followerTime;
  if (Math.abs(drift) <= DUET_SYNC_THRESHOLD_SEC) return { action: 'none' };
  return { action: 'seek', to: leaderTime, drift };
}

// Collega due elementi <video> perché suonino insieme: play e
// pausa si propagano in entrambe le direzioni e il timeupdate
// del leader ricuce lo scarto del follower. Ritorna la
// funzione per scollegare. Funziona con qualsiasi coppia di
// oggetti con play/pause/addEventListener (nei test: finti).
export function linkDuetVideos(leader, follower) {
  if (!leader || !follower) return () => {};
  const bindings = [];
  const on = (el, event, fn) => {
    if (typeof el.addEventListener === 'function') { el.addEventListener(event, fn); bindings.push([el, event, fn]); }
  };
  const playOther = other => { try { const r = other.play?.(); if (r && typeof r.catch === 'function') r.catch(() => {}); } catch { /* autoplay negato: l'utente tocca play */ } };
  const pauseOther = other => { try { other.pause?.(); } catch { /* elemento già fermo */ } };
  on(leader, 'play', () => playOther(follower));
  on(follower, 'play', () => playOther(leader));
  on(leader, 'pause', () => pauseOther(follower));
  on(follower, 'pause', () => pauseOther(leader));
  on(leader, 'timeupdate', () => {
    const action = duetSyncAction(leader, follower);
    if (action.action === 'seek') { try { follower.currentTime = action.to; } catch { /* seek non riuscito: si riprova al prossimo giro */ } }
  });
  return () => {
    for (const [el, event, fn] of bindings) {
      if (typeof el.removeEventListener === 'function') el.removeEventListener(event, fn);
    }
    bindings.length = 0;
  };
}

// Formati video per la registrazione della parte del duetto
// (MediaRecorder): si prova in ordine e si usa il primo
// supportato dal dispositivo; '' = scelta libera del browser.
export const DUET_RECORD_MIME_CANDIDATES = ['video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', ''];

export function pickDuetMimeType(isTypeSupported) {
  for (const candidate of DUET_RECORD_MIME_CANDIDATES) {
    if (!candidate) return '';
    try { if (typeof isTypeSupported === 'function' && isTypeSupported(candidate)) return candidate; } catch { /* si prova il prossimo */ }
  }
  return '';
}
