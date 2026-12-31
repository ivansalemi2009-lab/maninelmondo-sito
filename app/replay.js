// REPLAY DELLE DIRETTE (release 1.5.6, richiesta di Ivan del
// 2026-12-30: «nelle dirette si possono registrare gli utenti?
// Possono registrare la loro diretta?»).
//
// Come funziona, detto semplice:
// - il conduttore, nel modulo di avvio, accende l'interruttore
//   «Registra questa diretta» (spento in partenza);
// - la registrazione la fa il SERVER (Agora Cloud Recording,
//   tramite il token server Mani nel Mondo): un registratore
//   entra nel canale e salva il flusso in un archivio esterno.
//   L'app comanda solo avvio e stop e legge lo stato;
// - a fine diretta, quando il file è pronto, il replay viene
//   pubblicato come MOMENTO VIDEO sul profilo del conduttore,
//   con il badge «Replay della diretta»: si guarda e si
//   commenta come un video normale, e il documento della
//   diretta conserva stato e indirizzo del replay.
//
// GATE ONESTO: se sul server la registrazione non è configurata
// (credenziali Agora REST e bucket mancanti), l'interruttore in
// app mostra «Replay non attivo», la diretta parte comunque e
// NON viene registrato nulla — mai un replay finto o promesso.
//
// Campi sul documento della diretta (collezione «lives»):
//   recordLive          scelta del conduttore (booleano);
//   recordingStatus     uno di RECORDING_STATES;
//   recordingResourceId / recordingSid / recordingUid
//                       coordinate della sessione di registrazione;
//   recordingUrl        indirizzo del file quando è pronto;
//   recordingVideoId / recordingMomentId
//                       scheda video e momento pubblicati;
//   recordingError      ultimo motivo dichiarato di mancata
//                       registrazione (mai un fallimento muto).

import { AGORA_CONFIG } from './agora-config.js';
import { agoraChannelForLive } from './live.js';
import { extractHashtags } from './core.js';

export const RECORDING_STATES = ['non-attiva', 'in-attesa', 'in-registrazione', 'in-elaborazione', 'pronto', 'fallita'];
export const REPLAY_BADGE_LABEL = 'Replay della diretta';
export const REPLAY_NOT_ACTIVE_MESSAGE = 'Replay non attivo: la registrazione non è ancora configurata sul server. La diretta parte comunque, senza replay.';

// Indirizzo del token server: stessa origine del generatore di
// token Agora (agora-config), senza il percorso /token.
export function recordingServerBase(config = AGORA_CONFIG) {
  const provider = String(config?.tokenProviderUrl || '').trim();
  try {
    if (provider) return new URL(provider).origin;
  } catch { /* indirizzo non valido: ripiego dichiarato sotto */ }
  return 'https://mani-token-server.onrender.com';
}

function replayId(prefix, now = new Date()) {
  const random = globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2, 10);
  return `${prefix}-${now.getTime()}-${random}`;
}

// Etichetta leggibile dello stato di registrazione di una
// diretta, per le schermate (conduttore).
export function recordingStatusLabel(live) {
  if (!live || live.recordLive !== true) return '';
  switch (live.recordingStatus) {
    case 'in-registrazione': return '🔴 Registrazione del replay in corso: a fine diretta il video resterà sul tuo profilo.';
    case 'in-elaborazione': return '⏳ Replay in elaborazione: comparirà sul tuo profilo appena il file è pronto.';
    case 'pronto': return '↺ Replay pubblicato sul tuo profilo.';
    case 'fallita': return 'Replay non disponibile per questa diretta.';
    case 'non-attiva': return REPLAY_NOT_ACTIVE_MESSAGE;
    default: return 'Registrazione del replay richiesta.';
  }
}

// Documento «videos» del replay: stessa forma delle schede
// video dei momenti (media.js), ma il file nasce già online,
// nell'archivio della registrazione.
export function buildReplayVideoRecord(live, url, now = new Date()) {
  return {
    id: replayId('video', now),
    title: String(live?.title || 'Diretta').trim() || 'Diretta',
    ownerId: String(live?.hostId || ''),
    ownerName: String(live?.hostName || ''),
    occupation: String(live?.occupation || ''),
    country: String(live?.country || ''),
    hashtags: extractHashtags(live?.title || ''),
    musicTrackId: '',
    musicTitle: '',
    mimeType: 'video/mp4',
    sizeBytes: 0,
    durationSec: null,
    state: 'pubblico',
    storage: 'registrazione-cloud',
    remoteUrl: String(url || ''),
    liveReplay: true,
    replayLiveId: String(live?.id || '')
  };
}

// Momento del replay: stessa forma dei momenti del feed
// (core.createMoment), già pubblicato online (localOnly false)
// e legato alla scheda video; il campo liveReplay accende il
// badge «Replay della diretta» nelle schede.
export function buildReplayMoment(live, videoId, now = new Date()) {
  const title = String(live?.title || 'Diretta').trim() || 'Diretta';
  return {
    id: replayId('local', now),
    ownerId: String(live?.hostId || ''),
    name: String(live?.hostName || '').trim() || 'Io',
    occupation: String(live?.occupation || '').trim(),
    country: String(live?.country || '').trim(),
    countryCode: '',
    city: '',
    scene: 'Diretta',
    emotion: 'Orgoglio',
    title,
    story: `↺ ${REPLAY_BADGE_LABEL} di «${title}»: la registrazione della diretta resta qui, la puoi rivedere quando vuoi.`,
    photoUrl: '',
    ownerPhotoURL: String(live?.hostPhotoURL || ''),
    hashtags: extractHashtags(title),
    reactions: 0,
    simulated: false,
    localOnly: false,
    videoId: String(videoId || ''),
    liveReplay: true,
    replayLiveId: String(live?.id || ''),
    createdAt: now.toISOString()
  };
}

export function createReplayService(store, options = {}) {
  if (!store) throw new Error('createReplayService richiede l’archivio dati (store).');
  const fetchFn = typeof options.fetchFn === 'function'
    ? options.fetchFn
    : (...args) => globalThis.fetch(...args);
  const serverBase = String(options.serverBase || recordingServerBase(options.agoraConfig || AGORA_CONFIG)).replace(/\/+$/, '');
  // Stato del server: si chiede una volta e si conserva; se la
  // risposta era «non attivo» (o un errore di rete) si riprova
  // dopo 30 secondi, perché il server gratuito può svegliarsi.
  let statusCache = null;
  let statusCheckedAt = 0;

  async function serverAvailable(nowMs = Date.now()) {
    if (statusCache === true) return { available: true };
    if (statusCache === false && nowMs - statusCheckedAt < 30000) return { available: false };
    try {
      const res = await fetchFn(`${serverBase}/recording/status`);
      const data = res && typeof res.json === 'function' ? await res.json().catch(() => null) : null;
      statusCache = Boolean(res && res.ok && data && data.available === true);
    } catch { statusCache = false; }
    statusCheckedAt = nowMs;
    return { available: statusCache };
  }

  async function post(path, body) {
    const res = await fetchFn(`${serverBase}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {})
    });
    const data = res && typeof res.json === 'function' ? await res.json().catch(() => null) : null;
    if (!res || !res.ok) throw new Error(String(data?.error || `Il server della registrazione ha risposto ${res ? res.status : 'senza risposta'}.`));
    return data || {};
  }

  const getLive = async liveId => (await store.getById('lives', liveId)) || null;
  const updateLive = (liveId, fields) => store.update('lives', liveId, fields);
  // Aggiornamento «senza mai bloccare»: gli archivi locali sono
  // sincroni e quelli cloud asincroni — si avvolge sempre in una
  // promessa vera prima di agganciare il catch.
  const updateLiveQuiet = async (liveId, fields) => {
    try { await updateLive(liveId, fields); } catch { /* l'esito è dichiarato nel risultato del servizio */ }
  };

  // Avvio della registrazione per una diretta appena partita.
  // Non lancia mai: l'esito è dichiarato nel risultato e sul
  // documento; la diretta NON dipende da questo esito.
  async function beginRecording(live) {
    if (!live || live.recordLive !== true) return { started: false, reason: 'non-richiesto' };
    const status = await serverAvailable().catch(() => ({ available: false }));
    if (!status.available) {
      await updateLiveQuiet(live.id, { recordingStatus: 'non-attiva', recordingError: REPLAY_NOT_ACTIVE_MESSAGE });
      return { started: false, reason: 'non-configurato' };
    }
    // Avvio con UNA riprova (1.7.0): il server gratuito può
    // impiegare secondi a svegliarsi e la prima richiesta può
    // fallire mentre la registrazione parte comunque lato
    // server — era la radice dei messaggi contraddittori della
    // prova reale 1.6.1 («replay non riuscito» in app e
    // registrazione attiva sul server). Si ritenta una volta
    // dopo una breve attesa prima di dichiarare l'esito.
    let lastError = null;
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const result = await post('/recording/start', {
          channelName: agoraChannelForLive(AGORA_CONFIG, live),
          liveId: live.id
        });
        if (!result.started) {
          await updateLiveQuiet(live.id, { recordingStatus: 'non-attiva', recordingError: REPLAY_NOT_ACTIVE_MESSAGE });
          return { started: false, reason: 'non-configurato' };
        }
        await updateLive(live.id, {
          recordingStatus: 'in-registrazione',
          recordingResourceId: String(result.resourceId || ''),
          recordingSid: String(result.sid || ''),
          recordingUid: String(result.uid || ''),
          recordingError: null
        });
        return { started: true };
      } catch (error) {
        lastError = error;
        if (attempt < 2) await new Promise(resolve => setTimeout(resolve, 2500));
      }
    }
    await updateLiveQuiet(live.id, { recordingStatus: 'fallita', recordingError: String(lastError?.message || lastError) });
    return { started: false, reason: 'errore-server' };
  }

  // Pubblica il replay come momento video sul profilo del
  // conduttore. Idempotente: se il momento esiste già (campo sul
  // documento o ricerca per replayLiveId), lo riusa e non
  // pubblica due volte.
  async function publishReplay(live, url) {
    if (live.recordingMomentId) {
      return { published: false, already: true, momentId: live.recordingMomentId, videoId: live.recordingVideoId || null };
    }
    let existing = [];
    try { existing = await store.query('moments', m => m && m.replayLiveId === live.id && m.liveReplay === true); } catch { existing = []; }
    if (Array.isArray(existing) && existing.length) {
      const moment = existing[0];
      await updateLive(live.id, {
        recordingStatus: 'pronto',
        recordingUrl: String(url || live.recordingUrl || ''),
        recordingVideoId: moment.videoId || live.recordingVideoId || null,
        recordingMomentId: moment.id,
        recordingError: null
      });
      return { published: false, already: true, momentId: moment.id, videoId: moment.videoId || null };
    }
    const video = buildReplayVideoRecord(live, url);
    const insertedVideo = await store.insert('videos', video);
    if (insertedVideo && insertedVideo.ok === false) {
      return { published: false, errors: insertedVideo.errors || ['Scheda video del replay non creata.'] };
    }
    const moment = buildReplayMoment(live, video.id);
    const insertedMoment = await store.insert('moments', moment);
    if (insertedMoment && insertedMoment.ok === false) {
      return { published: false, errors: insertedMoment.errors || ['Momento del replay non pubblicato.'] };
    }
    await updateLive(live.id, {
      recordingStatus: 'pronto',
      recordingUrl: String(url || ''),
      recordingVideoId: video.id,
      recordingMomentId: moment.id,
      recordingError: null
    });
    return { published: true, momentId: moment.id, videoId: video.id };
  }

  // Stop della registrazione a fine diretta: il documento passa
  // «in-elaborazione»; se lo stop restituisce già l'indirizzo del
  // file, il replay si pubblica subito.
  async function endRecording(liveRef) {
    const live = (liveRef && liveRef.id) ? (await getLive(liveRef.id)) || liveRef : null;
    if (!live) return { stopped: false, reason: 'diretta-mancante' };
    // Recupero (1.7.0): se l'avvio era stato dichiarato
    // «fallita» ma le coordinate della registrazione CI SONO
    // (la registrazione era partita sul server e solo la
    // risposta si era persa), a fine diretta si prova lo stesso
    // a fermarla e recuperarla — prima questo passaggio mollava
    // subito e il replay restava «non riuscito» mentre il file
    // esisteva (messaggi contraddittori della prova reale).
    const recoverable = live.recordingStatus === 'fallita' && live.recordingResourceId && live.recordingSid;
    if (live.recordingStatus !== 'in-registrazione' && !recoverable) return { stopped: false, reason: 'non-in-registrazione' };
    try {
      const result = await post('/recording/stop', {
        channelName: agoraChannelForLive(AGORA_CONFIG, live),
        resourceId: live.recordingResourceId || '',
        sid: live.recordingSid || ''
      });
      await updateLive(live.id, { recordingStatus: 'in-elaborazione', recordingError: null });
      if (result.url) {
        const published = await publishReplay({ ...live, recordingStatus: 'in-elaborazione' }, result.url);
        return { stopped: true, ...published };
      }
      return { stopped: true, published: false };
    } catch (error) {
      // Lo stop non risponde: il file può esistere lo stesso
      // (Agora chiude la registrazione a canale vuoto). Il
      // documento resta «in-elaborazione» e il controllo
      // successivo (refreshReplay) decide: mai un fallimento
      // dichiarato a vuoto, mai un successo finto.
      await updateLiveQuiet(live.id, { recordingStatus: 'in-elaborazione', recordingError: String(error?.message || error) });
      return { stopped: false, reason: 'errore-server' };
    }
  }

  // Controllo dello stato: se il file è pronto, pubblica il
  // replay. Da chiamare quando l'app mostra il profilo/feed del
  // conduttore: è il giro che fa comparire il replay appena
  // Agora lo ha caricato nell'archivio.
  async function refreshReplay(liveRef) {
    const live = (liveRef && liveRef.id) ? (await getLive(liveRef.id)) || liveRef : null;
    if (!live) return { status: null };
    if (live.recordingStatus === 'pronto' || live.recordingMomentId) return { status: 'pronto', published: false };
    if (live.recordingStatus !== 'in-elaborazione') return { status: live.recordingStatus || 'non-attiva', published: false };
    if (!live.recordingResourceId || !live.recordingSid) {
      // Grazia (1.7.0): il file può non essere pronto subito e
      // le coordinate possono arrivare con l'aggiornamento di
      // fine diretta — dichiarare «fallita» appena mancano era
      // l'altro pezzo dei messaggi contraddittori. Si dichiara
      // fallita solo se la diretta è finita da oltre 15 minuti;
      // prima resta «in elaborazione» e si riprova al giro
      // successivo.
      const endedAtMs = live.endedAt ? Date.parse(live.endedAt) : NaN;
      if (Number.isFinite(endedAtMs) && Date.now() - endedAtMs > 15 * 60 * 1000) {
        await updateLiveQuiet(live.id, { recordingStatus: 'fallita', recordingError: 'Coordinate della registrazione mancanti: il replay non si può recuperare.' });
        return { status: 'fallita', published: false };
      }
      return { status: 'in-elaborazione', published: false };
    }
    try {
      const result = await post('/recording/query', { resourceId: live.recordingResourceId, sid: live.recordingSid });
      if (result.ready && result.url) {
        const published = await publishReplay(live, result.url);
        return { status: 'pronto', ...published };
      }
      return { status: 'in-elaborazione', published: false };
    } catch (error) {
      return { status: 'in-elaborazione', published: false, error: String(error?.message || error) };
    }
  }

  return { serverAvailable, beginRecording, endRecording, refreshReplay, publishReplay };
}
