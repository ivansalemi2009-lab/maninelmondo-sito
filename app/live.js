// Livello servizi DIRETTE — fondamenta Blocco 3 della versione definitiva.
//
// Interfaccia del servizio dirette: creazione, stati (programmata ->
// in-diretta -> conclusa), commenti in tempo reale sull'archivio dati
// unico (Blocco 4). Lo streaming video vero passa da un provider
// dedicato tramite l'interfaccia StreamingProvider:
//   start(diretta) -> { streamId, playbackUrl, mode }
//   stop(diretta)  -> { ok }
// Adapter disponibili in questo file:
//   - LOCALE SIMULATO (predefinito): dichiara mode "locale-simulato",
//     nessun video viene trasmesso e playbackUrl è null.
//   - AGORA (createAgoraStreamingProvider): provider vero scelto da
//     Ivan, account gratuito attivo e App ID inserito in
//     src/agora-config.js. Senza token valido o senza rete ripiega
//     sull'adapter locale dichiarato: la simulazione è dichiarata
//     in app e nel risultato (campo fallback), mai nascosta.

import { AGORA_CONFIG, agoraTokenMode, isAgoraConfigured } from './agora-config.js';

export const LIVE_STATES = ['programmata', 'in-diretta', 'conclusa'];

export function validateLive(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.title ?? '').trim()) errors.push('Dai un titolo alla diretta.');
  if (String(data.title ?? '').length > 90) errors.push('Titolo troppo lungo: massimo 90 caratteri.');
  if (!String(data.hostName ?? '').trim()) errors.push('Indica chi tiene la diretta.');
  if (data.state !== undefined && !LIVE_STATES.includes(data.state)) errors.push('Stato diretta non valido.');
  if (data.isSaleLive !== undefined && typeof data.isSaleLive !== 'boolean') errors.push('Tipo di diretta non valido.');
  if (data.showcaseProductId !== undefined && (typeof data.showcaseProductId !== 'string' || data.showcaseProductId.length > 200)) errors.push('Prodotto in vetrina non valido.');
  return errors;
}

export function createLocalStreamingProvider() {
  return {
    name: 'locale-simulato',
    async start() {
      return { streamId: null, playbackUrl: null, mode: 'locale-simulato' };
    },
    async stop() {
      return { ok: true, mode: 'locale-simulato' };
    },
    // Nessun video locale da mostrare o filtrare nella simulazione.
    playLocalPreview() { return false; },
    setVideoFilter() { return false; }
  };
}

// ---------------------------------------------------------------------
// FILTRI VIDEO DELLA DIRETTA (completamento 2026-12-28).
// Preset di filtri/effetti applicati con CSS `filter` all'elemento
// che mostra il video (anteprima del conduttore e riproduzione sul
// dispositivo di chi guarda): l'effetto sul rendering locale è REALE
// e immediato. Limite tecnico dichiarato: il CSS non modifica il
// flusso codificato pubblicato verso Agora — per filtrare il flusso
// in uscita servirebbero le estensioni di elaborazione video di
// Agora, fuori da questo stack WebView. Due preset («cuori» e
// «festa») aggiungono un livello decorativo animato sopra il video:
// effetti locali gratuiti, generati sul dispositivo.
// ---------------------------------------------------------------------
export const LIVE_VIDEO_FILTERS = [
  { id: 'nessuno', name: 'Nessuno', css: '', overlay: '' },
  { id: 'luminoso', name: 'Luminoso', css: 'brightness(1.25) contrast(1.05)', overlay: '' },
  { id: 'contrasto', name: 'Contrasto forte', css: 'contrast(1.35) saturate(1.1)', overlay: '' },
  { id: 'vivido', name: 'Colori vividi', css: 'saturate(1.6) contrast(1.05)', overlay: '' },
  { id: 'caldo', name: 'Toni caldi', css: 'sepia(0.35) saturate(1.2) brightness(1.05)', overlay: '' },
  { id: 'freddo', name: 'Toni freddi', css: 'hue-rotate(18deg) saturate(0.9) brightness(1.05)', overlay: '' },
  { id: 'seppia', name: 'Seppia', css: 'sepia(0.65)', overlay: '' },
  { id: 'biancoenero', name: 'Bianco e nero', css: 'grayscale(1) contrast(1.1)', overlay: '' },
  { id: 'cuori', name: 'Pioggia di cuori', css: '', overlay: 'cuori' },
  { id: 'festa', name: 'Festa', css: 'saturate(1.4)', overlay: 'festa' }
];

export function liveVideoFilter(filterId) {
  return LIVE_VIDEO_FILTERS.find(f => f.id === filterId) || LIVE_VIDEO_FILTERS[0];
}

export function liveVideoFilterCss(filterId) {
  return liveVideoFilter(filterId).css;
}

// Raffica di cuori delle reazioni: descrive `count` cuori animati
// (posizione, ritardo, dimensione, durata) senza toccare il DOM —
// la schermata li crea e li lascia salire. rng iniettabile per i test.
export function heartBurst(count = 8, rng = Math.random) {
  const total = Math.max(1, Math.min(24, Math.floor(Number(count) || 0) || 1));
  return Array.from({ length: total }, (_, i) => ({
    id: i,
    left: Math.round(5 + rng() * 88),
    delay: Math.round(rng() * 350),
    size: Math.round(18 + rng() * 18),
    duration: Math.round(1500 + rng() * 1200)
  }));
}

// ---------------------------------------------------------------------
// REGALI VIRTUALI E MONETE (completamento 2026-12-28, modello deciso
// da Ivan: «I regali poi le persone le comprano. Io c'ho guadagno.»).
// Le monete si COMPRANO con denaro vero tramite Google Play Billing
// (prodotti in-app dell'account sviluppatore di Ivan, che incassa i
// proventi al netto della commissione Google) e si spendono per i
// regali ai creator durante le dirette. Il creator riceve le monete
// del regalo sul suo portafoglio e il regalo resta nel registro dei
// regali ricevuti del suo profilo.
// IN QUESTO PASSAGGIO NESSUN PAGAMENTO REALE È ATTIVO: l'acquisto è
// predisposto dietro il ponte «ManiPlayBilling» (vedi purchaseCoins).
// ---------------------------------------------------------------------
export const GIFT_CATALOG = [
  { id: 'caffe', name: 'Un caffè', icon: '☕', coins: 10 },
  { id: 'applauso', name: 'Applauso', icon: '👏', coins: 20 },
  { id: 'cuore', name: 'Cuore grande', icon: '❤️', coins: 50 },
  { id: 'stella', name: 'Stella del mestiere', icon: '⭐', coins: 100 },
  { id: 'trofeo', name: 'Trofeo', icon: '🏆', coins: 250 },
  { id: 'corona', name: 'Corona del cantiere', icon: '👑', coins: 500 }
];

export function giftById(giftId) {
  return GIFT_CATALOG.find(g => g.id === giftId) || null;
}

// Pacchetti di monete = prodotti in-app di Google Play Billing.
// productId è l'ID da creare IDENTICO in Play Console (Prodotti
// in-app) perché il ponte nativo lo ritrovi; priceLabel è solo
// indicativo in schermata: il prezzo vero lo mostra Google Play
// nella scheda di acquisto.
export const COIN_PACKS = [
  { productId: 'mani_monete_120', coins: 120, priceLabel: '€ 0,99' },
  { productId: 'mani_monete_650', coins: 650, priceLabel: '€ 4,99' },
  { productId: 'mani_monete_1400', coins: 1400, priceLabel: '€ 9,99' },
  { productId: 'mani_monete_3000', coins: 3000, priceLabel: '€ 19,99' }
];

export function coinPackById(productId) {
  return COIN_PACKS.find(p => p.productId === productId) || null;
}

// Monete di benvenuto: accreditate una sola volta, alla prima
// apertura del portafoglio, perché chiunque possa provare i regali
// prima di decidere se comprare un pacchetto.
export const COIN_WELCOME_BONUS = 100;

// Servizio regali e portafoglio monete sull'archivio dati unico
// (collezioni gifts e coinLedger; i validatori sono in src/store.js).
export function createGiftService(dataStore) {
  if (!dataStore) throw new Error('createGiftService richiede l’archivio dati unico.');
  const store = dataStore;

  async function ledger(userId) {
    const entries = await store.list('coinLedger');
    return entries.filter(e => String(e.userId) === String(userId));
  }

  async function balance(userId) {
    const entries = await ledger(userId);
    return entries.reduce((sum, e) => sum + (Number(e.delta) || 0), 0);
  }

  async function ensureWallet(userId) {
    const entries = await ledger(userId);
    if (!entries.length) {
      await store.insert('coinLedger', { userId: String(userId), delta: COIN_WELCOME_BONUS, reason: 'bonus-benvenuto', ref: 'benvenuto' });
    }
    return balance(userId);
  }

  async function listGiftsReceived(userId) {
    const all = await store.list('gifts');
    return all.filter(g => String(g.toId) === String(userId));
  }

  return {
    balance,
    ensureWallet,

    async ledger(userId) { return ledger(userId); },

    // Invia un regalo durante una diretta: controlla il saldo,
    // registra il regalo (registro del creator), addebita chi manda
    // e accredita chi riceve. Niente monete, niente regalo.
    async sendGift(input) {
      const gift = giftById(input?.giftId);
      if (!gift) return { ok: false, errors: ['Regalo non riconosciuto.'] };
      const fromId = String(input?.fromId || '');
      const toId = String(input?.toId || '');
      if (!fromId || !toId) return { ok: false, errors: ['Manca chi manda o chi riceve il regalo.'] };
      if (fromId === toId) return { ok: false, errors: ['Non puoi mandare un regalo a te stesso.'] };
      await ensureWallet(fromId);
      const available = await balance(fromId);
      if (available < gift.coins) return { ok: false, errors: [`Monete insufficienti: il regalo costa ${gift.coins} monete e ne hai ${available}.`] };
      const inserted = await store.insert('gifts', {
        fromId, fromName: String(input?.fromName || ''), toId, toName: String(input?.toName || ''),
        liveId: String(input?.liveId || ''), giftId: gift.id, giftName: gift.name, coins: gift.coins
      });
      if (!inserted.ok) return inserted;
      await store.insert('coinLedger', { userId: fromId, delta: -gift.coins, reason: 'regalo-inviato', ref: inserted.item.id });
      await store.insert('coinLedger', { userId: toId, delta: gift.coins, reason: 'regalo-ricevuto', ref: inserted.item.id });
      return { ok: true, errors: [], item: inserted.item, balance: await balance(fromId) };
    },

    listGiftsReceived,

    async listGiftsForLive(liveId) {
      const all = await store.list('gifts');
      return all.filter(g => String(g.liveId) === String(liveId));
    },

    // Registro riassuntivo per il profilo del creator: per tipo di
    // regalo, quante volte è arrivato e quante monete ha portato.
    async giftTotalsReceived(userId) {
      const received = await listGiftsReceived(userId);
      const byGift = new Map();
      for (const gift of received) {
        const row = byGift.get(gift.giftId) || { giftId: gift.giftId, name: gift.giftName || gift.giftId, count: 0, coins: 0 };
        row.count += 1;
        row.coins += Number(gift.coins) || 0;
        byGift.set(gift.giftId, row);
      }
      return [...byGift.values()].sort((a, b) => b.coins - a.coins);
    },

    // ACQUISTO MONETE — predisposto per Google Play Billing, NON
    // attivo in questo passaggio. Punto di integrazione: il livello
    // nativo Android (plugin Capacitor con la libreria Play Billing)
    // deve esporre globalThis.ManiPlayBilling.purchase(productId),
    // che apre la scheda di pagamento di Google Play e risolve
    // { ok: true, purchaseToken } a pagamento riuscito. Senza quel
    // ponte la funzione dichiara che gli acquisti non sono attivi e
    // NON accredita nulla. A ponte presente e pagamento riuscito,
    // accredita le monete del pacchetto nel registro (motivo
    // «acquisto», riferimento = ID prodotto).
    async purchaseCoins(productId, billingBridge) {
      const pack = coinPackById(productId);
      if (!pack) return { ok: false, active: false, errors: ['Pacchetto monete non riconosciuto.'] };
      const bridge = billingBridge || (typeof globalThis !== 'undefined' ? globalThis.ManiPlayBilling : null);
      if (!bridge || typeof bridge.purchase !== 'function') {
        return { ok: false, active: false, errors: ['Gli acquisti di monete non sono ancora attivi: saranno disponibili nell’app Android.'] };
      }
      const result = await bridge.purchase(pack.productId);
      if (!result || result.ok !== true) {
        return { ok: false, active: true, errors: (result && result.errors) || ['Pagamento non completato.'] };
      }
      return { ok: true, active: true, errors: [], pack, purchaseToken: result.purchaseToken || '' };
    },

    // Accredita un pacchetto già pagato (chiamata dalla schermata
    // SOLO dopo purchaseCoins riuscito col ponte Billing).
    async creditPurchasedPack(userId, productId, purchaseToken) {
      const pack = coinPackById(productId);
      if (!pack) return { ok: false, errors: ['Pacchetto monete non riconosciuto.'] };
      if (!String(purchaseToken || '').trim()) return { ok: false, errors: ['Prova di acquisto mancante: senza il token di Google Play le monete non vengono accreditate.'] };
      const inserted = await store.insert('coinLedger', { userId: String(userId), delta: pack.coins, reason: 'acquisto', ref: pack.productId, purchaseToken: String(purchaseToken || '') });
      if (!inserted.ok) return inserted;
      return { ok: true, errors: [], balance: await balance(userId) };
    }
  };
}

// ---------------------------------------------------------------------
// ADAPTER AGORA — streaming vero, stessa interfaccia StreamingProvider.
//
// L'SDK Web ufficiale di Agora (agora-rtc-sdk-ng, oggetto globale
// AgoraRTC) viene caricato in modo pigro dallo script ufficiale sulla
// rete CDN di Agora SOLO quando parte una diretta vera: la build non
// include l'SDK. Ripieghi dichiarati, mai errori bloccanti per le
// schermate — in ogni ripiego il risultato ha mode «locale-simulato»
// e il campo fallback con il motivo:
//   configurazione assente          -> «agora-non-configurato»
//   token mancante (certificato su) -> «token-mancante»
//   SDK non raggiungibile (no rete) -> «sdk-non-raggiungibile»
//   ingresso nel canale fallito     -> «connessione-agora-non-riuscita»
// playbackUrl resta null anche con Agora: gli spettatori guardano la
// diretta dentro l'app tramite lo stesso SDK (joinAsViewer), non
// esiste un indirizzo pubblico di riproduzione.
// Oltre a start/stop, per la schermata della diretta:
//   joinAsViewer(diretta, opzioni): entra come spettatore (ruolo
//     «audience»), non pubblica nulla e si sottoscrive ai flussi del
//     conduttore appena arrivano;
//   on(evento, gestore): eventi del canale «user-joined»,
//     «user-left», «user-published», «user-unpublished»;
//   getSession(): sessione corrente oppure null.
// opzioni di ingresso (start e joinAsViewer): uid, token (vince sulla
// configurazione), localElement (anteprima video del conduttore),
// remoteElement (video del conduttore per gli spettatori).

export const AGORA_SDK_VERSION = '4.22.0';
export const AGORA_SDK_URL = `https://download.agora.io/sdk/release/AgoraRTC_N-${AGORA_SDK_VERSION}.js`;

function agoraDefaultDocument() {
  try { return typeof document !== 'undefined' ? document : null; } catch { return null; }
}

function agoraSdkPresent() {
  const sdk = globalThis.AgoraRTC;
  return sdk && typeof sdk.createClient === 'function' ? sdk : null;
}

// Caricamento pigro dell'SDK dallo script ufficiale. Restituisce null
// se non c'è un documento (ambiente di prova), se la rete manca o se
// lo script fallisce: chi chiama ripiega sul locale dichiarato.
export function loadAgoraSdk(doc = agoraDefaultDocument()) {
  const present = agoraSdkPresent();
  if (present) return Promise.resolve(present);
  if (!doc || typeof doc.createElement !== 'function') return Promise.resolve(null);
  return new Promise(resolve => {
    const script = doc.createElement('script');
    script.src = AGORA_SDK_URL;
    script.onload = () => resolve(agoraSdkPresent());
    script.onerror = () => resolve(null);
    (doc.head || doc.documentElement).appendChild(script);
  }).catch(() => null);
}

// Errori di accesso a telecamera/microfono (permesso negato dal
// browser, oppure dispositivi non disponibili): vanno distinti dagli
// altri guasti di connessione, perché per l'utente il rimedio è
// diverso (autorizzare i permessi nelle impostazioni del browser,
// non «riprovare e basta»). Restituisce il motivo di ripiego
// specifico, oppure null se l'errore non riguarda i media — 1.2.6.
export function agoraMediaErrorReason(error) {
  const text = `${error?.name || ''} ${error?.code || ''} ${error?.message || ''}`;
  if (/notallowed|permission|denied/i.test(text)) return 'permessi-camera-microfono-negati';
  if (/notsupported|not supported|can_not_get_media|mediastream|getusermedia|notfound|no device/i.test(text)) return 'camera-microfono-non-disponibili';
  return null;
}

// Nome del canale di una diretta: quello fissato in configurazione,
// altrimenti ricavato dall'identificativo della diretta. Agora accetta
// lettere, cifre e pochi simboli, massimo 64 caratteri: gli altri
// caratteri vengono sostituiti con trattini.
export function agoraChannelForLive(config, diretta) {
  const data = config && typeof config === 'object' ? config : {};
  const fixed = typeof data.channel === 'string' ? data.channel.trim() : '';
  const raw = fixed || `mani-live-${String(diretta?.id || diretta?.hostId || 'generale')}`;
  return raw.replace(/[^a-zA-Z0-9 !#$%&()+\-:;<=>.?@[\]^_`{|}~]/g, '-').slice(0, 64);
}

// Risoluzione del token secondo la configurazione (vedi
// src/agora-config.js): statico da Console, oppure dal generatore
// lato server (tokenProviderUrl: il generatore nella cartella
// «token-server/» del progetto è pubblicato su Render e il suo
// indirizzo è in configurazione), oppure nessun token se il
// certificato fosse spento. Se il generatore non risponde o non
// restituisce un token, il risultato è «token mancante» e chi chiama
// ripiega sul locale dichiarato simulato.
async function resolveAgoraToken(config, request, fetchImpl) {
  const mode = agoraTokenMode(config);
  if (mode === 'statico') return { ok: true, token: String(config.token).trim() };
  if (mode === 'non-richiesto') return { ok: true, token: null };
  if (mode === 'provider') {
    try {
      const response = await fetchImpl(String(config.tokenProviderUrl).trim(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // «channelName» è il nome atteso dal generatore in
        // token-server/; «channel» resta per compatibilità.
        body: JSON.stringify({ ...request, channelName: request.channel })
      });
      const payload = response && typeof response.json === 'function' ? await response.json().catch(() => null) : null;
      if (response && response.ok && payload && typeof payload.token === 'string' && payload.token.trim()) {
        return { ok: true, token: payload.token.trim() };
      }
    } catch { /* generatore non raggiungibile: trattato come token mancante */ }
  }
  return { ok: false, token: null };
}

export function createAgoraStreamingProvider(config = AGORA_CONFIG, options = {}) {
  const cfg = config && typeof config === 'object' ? config : AGORA_CONFIG;
  const localFallback = createLocalStreamingProvider();
  const doFetch = options.fetchImpl || ((...args) => globalThis.fetch(...args));
  const listeners = new Map();
  let session = null;
  // Filtri video: il CSS scelto si applica agli elementi che
  // mostrano il video (anteprima locale e riproduzione remota su
  // questo dispositivo). Vedi LIVE_VIDEO_FILTERS per il limite
  // tecnico dichiarato (rendering locale, non flusso codificato).
  let videoFilterCss = '';
  const videoElements = { local: null, remote: null };
  function applyVideoFilter(element) {
    if (element && element.style) element.style.filter = videoFilterCss;
  }

  function emit(event, payload) {
    for (const handler of listeners.get(event) || []) {
      try { handler(payload); } catch { /* un gestore rotto non ferma la diretta */ }
    }
  }

  async function fallbackStart(diretta, reason) {
    const result = await localFallback.start(diretta);
    return { ...result, fallback: reason };
  }

  async function closeTracks(joined) {
    for (const track of [joined?.localAudioTrack, joined?.localVideoTrack]) {
      try { track?.stop?.(); } catch { /* traccia già chiusa */ }
      try { track?.close?.(); } catch { /* traccia già chiusa */ }
    }
  }

  async function leaveSession() {
    if (!session) return;
    const current = session;
    session = null;
    await closeTracks(current);
    try { await current.client.leave(); } catch { /* uscita già avvenuta */ }
  }

  async function joinSession(diretta, joinOptions = {}) {
    const role = joinOptions.role === 'audience' ? 'audience' : 'host';
    if (session) await leaveSession();
    if (!isAgoraConfigured(cfg)) return fallbackStart(diretta, 'agora-non-configurato');
    const channel = agoraChannelForLive(cfg, diretta);
    const uid = joinOptions.uid ?? diretta?.hostId ?? null;
    const tokenConfig = joinOptions.token ? { ...cfg, token: joinOptions.token } : cfg;
    const tokenResult = await resolveAgoraToken(tokenConfig, { channel, uid, role }, doFetch);
    if (!tokenResult.ok) return fallbackStart(diretta, 'token-mancante');
    const sdk = options.sdk || await (options.loadSdk ? options.loadSdk() : loadAgoraSdk());
    if (!sdk || typeof sdk.createClient !== 'function') return fallbackStart(diretta, 'sdk-non-raggiungibile');
    let joined = null;
    try {
      const client = sdk.createClient({ mode: 'live', codec: 'vp8' });
      joined = { client, channel, uid: null, role, localAudioTrack: null, localVideoTrack: null, remoteUsers: new Map() };
      client.on('user-joined', user => {
        joined.remoteUsers.set(user?.uid, user);
        emit('user-joined', { user, channel });
      });
      client.on('user-left', user => {
        joined.remoteUsers.delete(user?.uid);
        emit('user-left', { user, channel });
      });
      client.on('user-published', async (user, mediaType) => {
        joined.remoteUsers.set(user?.uid, user);
        try { await client.subscribe(user, mediaType); } catch { /* flusso non disponibile */ }
        if (mediaType === 'video' && joinOptions.remoteElement && user?.videoTrack) {
          try { user.videoTrack.play(joinOptions.remoteElement); videoElements.remote = joinOptions.remoteElement; applyVideoFilter(joinOptions.remoteElement); } catch { /* anteprima non disponibile */ }
        }
        if (mediaType === 'audio' && user?.audioTrack) {
          try { user.audioTrack.play(); } catch { /* audio non disponibile */ }
        }
        emit('user-published', { user, mediaType, channel });
      });
      client.on('user-unpublished', (user, mediaType) => {
        emit('user-unpublished', { user, mediaType, channel });
      });
      if (typeof client.setClientRole === 'function') await client.setClientRole(role);
      joined.uid = await client.join(cfg.appId, channel, tokenResult.token, uid);
      if (role === 'host') {
        // Conduttore: pubblica microfono e telecamera nel canale.
        // Se il browser nega i permessi (o non ha i dispositivi), il
        // ripiego dichiara il motivo specifico: la schermata lo
        // mostra all'utente, mai un fallimento muto — 1.2.6.
        try {
          joined.localAudioTrack = await sdk.createMicrophoneAudioTrack();
          joined.localVideoTrack = await sdk.createCameraVideoTrack();
        } catch (trackError) {
          const reason = agoraMediaErrorReason(trackError);
          await closeTracks(joined);
          try { await joined.client.leave(); } catch { /* mai entrato davvero */ }
          return fallbackStart(diretta, reason || 'connessione-agora-non-riuscita');
        }
        if (joinOptions.localElement && joined.localVideoTrack) {
          try { joined.localVideoTrack.play(joinOptions.localElement); videoElements.local = joinOptions.localElement; applyVideoFilter(joinOptions.localElement); } catch { /* anteprima non disponibile */ }
        }
        await client.publish([joined.localAudioTrack, joined.localVideoTrack]);
      }
      session = joined;
      return { streamId: channel, playbackUrl: null, mode: 'agora', channel, uid: joined.uid, role };
    } catch {
      if (joined) {
        await closeTracks(joined);
        try { await joined.client.leave(); } catch { /* mai entrato davvero */ }
      }
      return fallbackStart(diretta, 'connessione-agora-non-riuscita');
    }
  }

  return {
    name: 'agora',

    on(event, handler) {
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event).add(handler);
      return () => listeners.get(event)?.delete(handler);
    },

    getSession() {
      if (!session) return null;
      return { channel: session.channel, uid: session.uid, role: session.role, remoteUsers: [...session.remoteUsers.values()] };
    },

    // Filtro video corrente (CSS) sugli elementi video di questa
    // sessione: si può cambiare anche a diretta in corso.
    setVideoFilter(css) {
      videoFilterCss = String(css || '');
      applyVideoFilter(videoElements.local);
      applyVideoFilter(videoElements.remote);
      return true;
    },

    getVideoFilter() { return videoFilterCss; },

    // Microfono e camera locali (videochiamate uno-a-uno, 1.3.0):
    // spegnere/riaccendere la traccia pubblicata nel canale.
    async setLocalAudioEnabled(enabled) {
      if (!session?.localAudioTrack || typeof session.localAudioTrack.setEnabled !== 'function') return false;
      try { await session.localAudioTrack.setEnabled(Boolean(enabled)); return true; } catch { return false; }
    },

    async setLocalVideoEnabled(enabled) {
      if (!session?.localVideoTrack || typeof session.localVideoTrack.setEnabled !== 'function') return false;
      try { await session.localVideoTrack.setEnabled(Boolean(enabled)); return true; } catch { return false; }
    },

    // Mostra (o rimostra) l'anteprima della telecamera del
    // conduttore nell'elemento dato, col filtro corrente applicato.
    playLocalPreview(element) {
      if (!session?.localVideoTrack || !element) return false;
      try {
        session.localVideoTrack.play(element);
        videoElements.local = element;
        applyVideoFilter(element);
        return true;
      } catch { return false; }
    },

    // StreamingProvider: avvio della diretta del conduttore.
    async start(diretta, joinOptions = {}) {
      return joinSession(diretta, { ...joinOptions, role: 'host' });
    },

    // Spettatore: entra nel canale senza pubblicare e si sottoscrive
    // ai flussi del conduttore (vedi evento «user-published»).
    async joinAsViewer(diretta, joinOptions = {}) {
      return joinSession(diretta, { ...joinOptions, role: 'audience' });
    },

    // StreamingProvider: chiusura. Senza sessione Agora (diretta
    // ripiegata sul locale) risponde l'adapter locale dichiarato.
    async stop() {
      if (!session) return localFallback.stop();
      await leaveSession();
      return { ok: true, mode: 'agora' };
    }
  };
}

export function createLiveService(dataStore, streamingProvider = createLocalStreamingProvider(), options = {}) {
  if (!dataStore) throw new Error('createLiveService richiede l’archivio dati unico (Blocco 4).');
  const provider = streamingProvider || createLocalStreamingProvider();
  // Push best-effort (release 1.3.2): se l'app passa un pushSender,
  // ogni notifica «collega in diretta» viene anche spedita come
  // push FCM tramite il token server. Senza, solo notifica in app.
  const pushSender = typeof options.pushSender === 'function' ? options.pushSender : null;

  return {
    providerName: provider.name,

    // Filtri video e anteprima locale: inoltrati al provider di
    // streaming (Agora li applica agli elementi video; l'adapter
    // locale simulato dichiara false perché non c'è video).
    setVideoFilter(css) {
      return typeof provider.setVideoFilter === 'function' ? provider.setVideoFilter(css) : false;
    },

    playLocalPreview(element) {
      return typeof provider.playLocalPreview === 'function' ? provider.playLocalPreview(element) : false;
    },

    async startLive(input, joinOptions = {}) {
      const errors = validateLive(input);
      if (errors.length) return { ok: false, errors };
      const inserted = dataStore.insert('lives', {
        title: String(input.title).trim(),
        hostId: String(input.hostId || 'locale'),
        hostName: String(input.hostName).trim(),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        state: 'programmata',
        isSaleLive: input.isSaleLive === true,
        showcaseProductId: '',
        streamId: null,
        playbackUrl: null,
        streamMode: provider.name,
        startedAt: null,
        endedAt: null
      });
      if (!inserted.ok) return inserted;
      const stream = await provider.start(inserted.item, joinOptions);
      const updated = dataStore.update('lives', inserted.item.id, {
        state: 'in-diretta',
        streamId: stream.streamId ?? null,
        playbackUrl: stream.playbackUrl ?? null,
        streamMode: stream.mode || provider.name,
        startedAt: new Date().toISOString()
      });
      const live = updated.item || inserted.item;
      // Notifiche «collega in diretta»: ogni seguace del conduttore
      // riceve una notifica nell'archivio dati. Nel cloud le stesse
      // notifiche diventeranno push (FCM) senza cambiare le schermate.
      const followers = dataStore.query('follows', f => f.followedId === live.hostId);
      for (const follow of followers) {
        dataStore.insert('notifications', {
          userId: follow.followerId,
          type: 'collega-in-diretta',
          liveId: live.id,
          hostId: live.hostId,
          hostName: live.hostName,
          text: `${live.hostName} è in diretta ora: «${live.title}».`,
          read: false
        });
        if (pushSender) {
          try {
            await pushSender({
              userId: follow.followerId,
              title: 'Mani nel Mondo — diretta ora',
              body: `${live.hostName} è in diretta ora: «${live.title}».`,
              data: { type: 'collega-in-diretta', liveId: live.id }
            });
          } catch { /* push mancata: la notifica in app resta */ }
        }
      }
      // streamMode e streamFallback viaggiano nel risultato: la
      // schermata deve poter dire all'utente se è davvero in onda
      // oppure se il video non è partito, e perché — 1.2.6.
      return { ok: true, errors: [], item: live, notificationsSent: followers.length, streamMode: live.streamMode, streamFallback: stream.fallback || null };
    },

    async endLive(liveId) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['La diretta non è in corso.'] };
      await provider.stop(live);
      const updated = dataStore.update('lives', liveId, { state: 'conclusa', endedAt: new Date().toISOString() });
      return { ok: true, errors: [], item: updated.item };
    },

    getLive(liveId) {
      return dataStore.getById('lives', liveId);
    },

    followColleague(followerId, followedId) {
      const existing = dataStore.query('follows', f => f.followerId === followerId && f.followedId === followedId);
      if (existing.length) return { ok: true, errors: [], item: existing[0], alreadyFollowing: true };
      return dataStore.insert('follows', { followerId: String(followerId || ''), followedId: String(followedId || '') });
    },

    unfollowColleague(followerId, followedId) {
      const existing = dataStore.query('follows', f => f.followerId === followerId && f.followedId === followedId);
      if (!existing.length) return { ok: false, errors: ['Non segui questo collega.'] };
      return dataStore.remove('follows', existing[0].id);
    },

    isFollowing(followerId, followedId) {
      return dataStore.query('follows', f => f.followerId === followerId && f.followedId === followedId).length > 0;
    },

    listFollowers(userId) {
      return dataStore.query('follows', f => f.followedId === userId);
    },

    listFollowing(userId) {
      return dataStore.query('follows', f => f.followerId === userId);
    },

    listNotifications(userId) {
      return dataStore.query('notifications', n => n.userId === userId);
    },

    unreadNotificationCount(userId) {
      return dataStore.query('notifications', n => n.userId === userId && !n.read).length;
    },

    markNotificationRead(notificationId) {
      return dataStore.update('notifications', notificationId, { read: true });
    },

    markAllNotificationsRead(userId) {
      const unread = dataStore.query('notifications', n => n.userId === userId && !n.read);
      for (const notification of unread) dataStore.update('notifications', notification.id, { read: true });
      return { ok: true, errors: [], count: unread.length };
    },

    listLives(stateFilter) {
      const items = dataStore.list('lives');
      return stateFilter ? items.filter(live => live.state === stateFilter) : items;
    },

    addLiveComment(liveId, input) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['I commenti sono aperti solo durante la diretta.'] };
      return dataStore.insert('messages', {
        fromId: String(input?.fromId || 'locale'),
        authorName: String(input?.authorName || ''),
        text: String(input?.text || ''),
        liveId,
        kind: 'commento-diretta'
      });
    },

    listLiveComments(liveId) {
      // L'archivio restituisce dai più recenti: inverto per avere l'ordine
      // di arrivo, poi ordino per data (stabile: a pari data resta l'ordine
      // di arrivo, anche per commenti nello stesso millisecondo).
      // Solo i commenti veri: i sottotitoli della diretta viaggiano
      // nella stessa collezione ma con kind dedicato e NON devono
      // comparire tra i commenti.
      return dataStore.query('messages', message => message.liveId === liveId && message.kind !== 'sottotitolo-diretta')
        .slice()
        .reverse()
        .sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    },

    // Sottotitoli della diretta: il conduttore parla, il riconoscimento
    // vocale del suo dispositivo trascrive (vedi schermata in app.js) e
    // ogni frase finisce qui come messaggio con kind
    // «sottotitolo-diretta» e la lingua parlata (campo lang). Gli
    // spettatori leggono i sottotitoli da listLiveCaptions e li
    // traducono nella propria lingua con il servizio unico
    // (src/translate.js). Solo il conduttore può pubblicare
    // sottotitoli sulla propria diretta.
    addLiveCaption(liveId, input) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['I sottotitoli sono aperti solo durante la diretta.'] };
      if (String(input?.fromId || '') !== String(live.hostId)) return { ok: false, errors: ['Solo il conduttore può pubblicare i sottotitoli.'] };
      return dataStore.insert('messages', {
        fromId: String(input?.fromId || 'locale'),
        authorName: String(input?.authorName || ''),
        text: String(input?.text || ''),
        lang: String(input?.lang || 'it'),
        liveId,
        kind: 'sottotitolo-diretta'
      });
    },

    listLiveCaptions(liveId) {
      return dataStore.query('messages', message => message.liveId === liveId && message.kind === 'sottotitolo-diretta')
        .slice()
        .reverse()
        .sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    }
  };
}
