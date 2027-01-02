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
import { dedupeById } from './core.js';
import { createFaceDetector, createFaceOverlayPainter, createFaceTracker, faceEffectById, isFaceTrackingSupported } from './effetti-viso.js';

export const LIVE_STATES = ['programmata', 'in-diretta', 'conclusa'];

// Qualità video HD (1.5.3, richiesta di Ivan: «stile
// WhatsApp»): UNA sola configurazione per TUTTE le tracce
// fotocamera, chiamate e dirette: 1280×720 a 30 fps, bitrate
// massimo 2500 kbps. Prima di questa release le tracce
// nascevano senza encoderConfig, col profilo base di Agora.
// La costante si passa come encoderConfig a ogni
// createCameraVideoTrack; se un dispositivo debole la rifiuta,
// la creazione si ripete senza (createCameraTrackWithFallback):
// la chiamata parte comunque, in qualità base.
export const VIDEO_HD = { width: 1280, height: 720, frameRate: 30, bitrateMax: 2500 };

// Creazione di una traccia fotocamera con ripiego HD (1.5.3):
// prima con l'encoderConfig HD INSIEME alle altre opzioni
// (facingMode o cameraId: il giro fotocamera non si rompe), se
// l'SDK rifiuta si ripete senza encoderConfig tenendo le altre
// opzioni. Se anche così fallisce, l'errore sale a chi chiama,
// che dichiara il fallimento come ha sempre fatto.
async function createCameraTrackWithFallback(sdk, extra = {}) {
  try { return await sdk.createCameraVideoTrack({ ...extra, encoderConfig: VIDEO_HD }); }
  catch { return sdk.createCameraVideoTrack({ ...extra }); }
}

// Visibilità della diretta (release 1.4.2, decisione di Ivan:
// dirette anche PRIVATE). «pubblica» = la vedono tutti gli iscritti;
// «privata» = la vedono e la raggiungono solo il conduttore e gli
// invitati (campo invitedIds). Le dirette nate prima della 1.4.2 non
// hanno il campo: valgono come pubbliche.
export const LIVE_VISIBILITIES = ['pubblica', 'privata'];

export function sanitizeLiveIdList(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.map(v => String(v || '').trim()).filter(Boolean))].slice(0, 200);
}

// Titolo della diretta (1.7.0, ordine di Ivan dalla prova reale
// 1.6.1): NON è più obbligatorio — si parte in diretta anche
// senza titolo. Se manca, il titolo diventa «Diretta di <nome>»
// così elenchi e notifiche restano leggibili senza bloccare mai
// l'avvio.
export function liveTitleOrDefault(input) {
  const title = String(input?.title ?? '').trim();
  if (title) return title.slice(0, 90);
  const host = String(input?.hostName ?? '').trim();
  return host ? `Diretta di ${host}` : 'Diretta';
}

export function validateLive(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (String(data.title ?? '').length > 90) errors.push('Titolo troppo lungo: massimo 90 caratteri.');
  if (!String(data.hostName ?? '').trim()) errors.push('Indica chi tiene la diretta.');
  if (data.state !== undefined && !LIVE_STATES.includes(data.state)) errors.push('Stato diretta non valido.');
  if (data.isSaleLive !== undefined && typeof data.isSaleLive !== 'boolean') errors.push('Tipo di diretta non valido.');
  if (data.showcaseProductId !== undefined && (typeof data.showcaseProductId !== 'string' || data.showcaseProductId.length > 200)) errors.push('Prodotto in vetrina non valido.');
  if (data.visibility !== undefined && !LIVE_VISIBILITIES.includes(data.visibility)) errors.push('Visibilità della diretta non valida: pubblica o privata.');
  if (data.invitedIds !== undefined && (!Array.isArray(data.invitedIds) || data.invitedIds.some(v => typeof v !== 'string' || !v.trim() || v.length > 200))) errors.push('Elenco degli invitati alla diretta privata non valido.');
  // Replay delle dirette (1.5.6): la scelta di registrare è un
  // booleano; gli stati di registrazione li scrive solo il
  // servizio replay (src/replay.js), mai il modulo di avvio.
  if (data.recordLive !== undefined && typeof data.recordLive !== 'boolean') errors.push('Scelta di registrazione della diretta non valida.');
  return errors;
}

// Chi può vedere (e quindi raggiungere) questa diretta: le pubbliche
// sono di tutti gli iscritti; le private solo del conduttore e degli
// invitati. Funzione pura, usata da elenchi e schermate.
// Guardia di stantio delle dirette (1.5.1): una diretta rimasta
// «in-diretta» senza più aggiornamenti (es. diretta di test mai
// chiusa, app chiusa di colpo) restava nella striscia di TUTTI
// per sempre, perché listLivesFor filtrava solo per stato. Il
// campo affidabile è updatedAt (l'adapter lo timbra a ogni
// scrittura: avvio, ospiti, filtro, match, chiusura), con
// ripiego su startedAt e createdAt. Tetto: 6 ore dall'ultimo
// aggiornamento. Limite dichiarato: non esiste un battito sul
// documento durante la diretta, quindi anche una diretta vera
// ma «silenziosa» sparisce dopo 6 ore dall'avvio.
export const STALE_LIVE_MS = 6 * 60 * 60 * 1000;

export function isLiveStale(live, nowMs = Date.now()) {
  if (!live || live.state !== 'in-diretta') return false;
  const ts = Date.parse(live.updatedAt || live.startedAt || live.createdAt || '');
  if (!Number.isFinite(ts)) return true;
  return nowMs - ts > STALE_LIVE_MS;
}

export function liveVisibleTo(live, userId) {
  if (!live) return false;
  if (live.visibility !== 'privata') return true;
  const me = String(userId || '');
  if (!me) return false;
  if (String(live.hostId || '') === me) return true;
  // Ospiti in onda compresi (1.7.6): le regole Firestore
  // (firestore.rules, blocco /lives) fanno leggere il documento
  // anche a chi è in guestIds — un ospite che trasmette in una
  // diretta privata deve vederla nelle sue liste, come già la
  // legge il suo telefono. Prima il filtro in memoria lo
  // escludeva e la raccolta cloud per guestIds era inutile.
  return sanitizeLiveIdList(live.invitedIds).includes(me)
    || sanitizeLiveIdList(live.guestIds).includes(me);
}

// ---------------------------------------------------------------------
// OSPITI IN DIRETTA (release 1.4.2, decisione di Ivan): il conduttore
// invita uno spettatore a TRASMETTERE con lui. L'invito vive sul
// documento della diretta (campo guestInvites: elenco di
// { userId, userName, status, invitedAt, respondedAt }) con stati
// invitato -> accettato -> in-onda -> uscito, oppure rifiutato /
// rimosso. L'ospite in onda pubblica il proprio flusso nel canale
// Agora col ruolo broadcaster (vedi joinAsGuest del provider); quando
// esce, esce solo lui: la diretta del conduttore continua.
// ---------------------------------------------------------------------
// 'richiesta' aggiunta nella 1.4.8: lo SPETTATORE chiede di
// entrare in diretta (stile TikTok); fino alla 1.4.7 esisteva
// solo l'invito del conduttore, lo spettatore non aveva nessun
// modo di proporsi.
export const LIVE_GUEST_STATUSES = ['invitato', 'accettato', 'rifiutato', 'in-onda', 'uscito', 'rimosso', 'richiesta'];

export function liveGuestInvite(live, userId) {
  const invites = Array.isArray(live?.guestInvites) ? live.guestInvites : [];
  return invites.find(g => String(g?.userId || '') === String(userId || '')) || null;
}

// ---------------------------------------------------------------------
// REAZIONI CONDIVISE (release 1.4.2): le reazioni viaggiano sullo
// stesso canale dati condiviso dei commenti (collezione «messages»
// dell'archivio unico, kind «reazione-diretta»): conduttore e
// spettatori vedono le reazioni di TUTTI e il contatore è la somma
// degli eventi, uguale su ogni dispositivo. Prima della 1.4.2 i
// cuori erano solo un'animazione locale con conteggio di sessione.
// ---------------------------------------------------------------------
export const LIVE_REACTION_KINDS = [
  { id: 'cuore', icon: '❤️', name: 'Cuore' },
  { id: 'applauso', icon: '👏', name: 'Applauso' },
  { id: 'stella', icon: '⭐', name: 'Stella' },
  { id: 'fuoco', icon: '🔥', name: 'Fuoco' }
];

export function liveReactionKind(kindId) {
  return LIVE_REACTION_KINDS.find(k => k.id === kindId) || null;
}

// Simbolo dell'animazione volante per un tipo di reazione
// (release 1.4.6): OGNI reazione fa volare il SUO simbolo —
// applauso 👏, stella ⭐, fuoco 🔥, cuore ❤️. Fino alla 1.4.5
// l'animazione era costruita solo coi cuori e anche toccando
// «Applauso» volavano cuori (prova reale di Ivan in diretta).
// Tipo sconosciuto: si ripiega sul cuore, il simbolo storico.
export function liveReactionIcon(kindId) {
  const kind = liveReactionKind(kindId);
  return kind ? kind.icon : '❤️';
}

export function liveReactionCounts(reactions) {
  const counts = { totale: 0 };
  for (const kind of LIVE_REACTION_KINDS) counts[kind.id] = 0;
  for (const reaction of Array.isArray(reactions) ? reactions : []) {
    const kind = liveReactionKind(reaction?.reaction);
    if (!kind) continue;
    counts[kind.id] += 1;
    counts.totale += 1;
  }
  return counts;
}

// ---------------------------------------------------------------------
// MATCH IN DIRETTA (release 1.4.8, richiesta di Ivan del 2026-12-30:
// «su TikTok la gente ci guadagna anche con i match con i regali»).
// Due conduttori in diretta INSIEME (il secondo è un ospite in onda,
// meccanismo ospiti della 1.4.2/1.4.8) si sfidano per
// MATCH_DURATION_SECONDS secondi: il pubblico sostiene una parte
// con i REGALI (punti = monete del regalo, stessi regali e stesso
// registro «gifts» delle dirette normali) e con i LIKE del match
// (eventi condivisi «like-match» nella collezione messages, 1 punto
// l'uno). Il match vive sul documento della diretta (campo match,
// lo scrive il conduttore proprietario: le regole Firestore lo
// permettono già, nessuna modifica); punteggi e vincitore si
// CALCOLANO dagli eventi condivisi, uguali su ogni dispositivo —
// in cloud sono Firestore veri, non stato locale.
// ---------------------------------------------------------------------
export const MATCH_DURATION_SECONDS = 300;
export const MATCH_LIKE_POINTS = 1;
export const MATCH_STATES = ['in-corso', 'finito'];

export function sanitizeMatch(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const hostId = String(raw.hostId || '');
  const rivalId = String(raw.rivalId || '');
  if (!hostId || !rivalId || hostId === rivalId) return null;
  const startedAt = String(raw.startedAt || '');
  const endsAt = String(raw.endsAt || '');
  if (!startedAt || !endsAt) return null;
  return {
    hostId,
    hostName: String(raw.hostName || ''),
    rivalId,
    rivalName: String(raw.rivalName || ''),
    startedAt,
    endsAt,
    state: MATCH_STATES.includes(raw.state) ? raw.state : 'in-corso',
    winnerId: raw.winnerId ? String(raw.winnerId) : null,
    finalScores: (raw.finalScores && typeof raw.finalScores === 'object') ? raw.finalScores : null,
    finishedAt: raw.finishedAt ? String(raw.finishedAt) : null
  };
}

// Punteggio del match dagli eventi condivisi: regali (collezione
// gifts, campo coins) e like del match (messages kind «like-match»,
// campo targetId) DENTRO la finestra [startedAt, endsAt] e solo
// verso una delle due parti. Funzione pura: la usano il servizio
// locale, quello cloud e i test, con gli stessi numeri.
export function matchScoreFromEvents(match, gifts, likeEvents) {
  const empty = () => ({ giftCoins: 0, likes: 0, points: 0 });
  const scores = { host: empty(), rival: empty() };
  const m = sanitizeMatch(match);
  if (!m) return scores;
  const from = Date.parse(m.startedAt);
  const to = Date.parse(m.endsAt);
  const inWindow = ts => {
    const t = Date.parse(ts || '');
    return Number.isFinite(t) && t >= from && t <= to;
  };
  for (const gift of Array.isArray(gifts) ? gifts : []) {
    if (!inWindow(gift?.createdAt)) continue;
    const coins = Number(gift?.coins) || 0;
    if (String(gift?.toId || '') === m.hostId) { scores.host.giftCoins += coins; scores.host.points += coins; }
    else if (String(gift?.toId || '') === m.rivalId) { scores.rival.giftCoins += coins; scores.rival.points += coins; }
  }
  for (const event of Array.isArray(likeEvents) ? likeEvents : []) {
    if (!inWindow(event?.createdAt)) continue;
    if (String(event?.targetId || '') === m.hostId) { scores.host.likes += 1; scores.host.points += MATCH_LIKE_POINTS; }
    else if (String(event?.targetId || '') === m.rivalId) { scores.rival.likes += 1; scores.rival.points += MATCH_LIKE_POINTS; }
  }
  return scores;
}

// Vincitore dagli scores: id della parte con più punti, «pari» a
// parità, null se il match non è valido.
export function matchWinnerId(match, scores) {
  const m = sanitizeMatch(match);
  if (!m || !scores) return null;
  if (scores.host.points === scores.rival.points) return 'pari';
  return scores.host.points > scores.rival.points ? m.hostId : m.rivalId;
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
    // Ospite in diretta nella simulazione: dichiarato, nessun flusso.
    async joinAsGuest() {
      return { streamId: null, playbackUrl: null, mode: 'locale-simulato', role: 'ospite' };
    },
    // Spettatore nella simulazione: dichiarato, nessun flusso.
    async joinAsViewer() {
      return { streamId: null, playbackUrl: null, mode: 'locale-simulato', role: 'spettatore' };
    },
    // Nessun video locale da mostrare o filtrare nella simulazione.
    playLocalPreview() { return false; },
    setVideoFilter() { return false; },
    // Nessun flusso pubblicato da filtrare nella simulazione.
    async applyStreamFilter() { return { applied: false, mode: null }; },
    getVideoFilterMode() { return null; },
    // Maschere (1.6.0): nella simulazione locale non c'è video.
    async setFaceEffect() { return { applied: false, mode: 'non-supportato' }; },
    getFaceEffect() { return { id: 'nessuno', trackingSupported: false }; }
  };
}

// ---------------------------------------------------------------------
// FILTRI VIDEO DELLA DIRETTA (completamento 2026-12-28; flusso
// pubblicato dalla release 1.4.2).
// Preset di filtri/effetti. Dalla 1.4.2 il filtro scelto dal
// conduttore entra nel FLUSSO PUBBLICATO: il provider Agora
// costruisce una traccia video personalizzata da un canvas che
// ridisegna la telecamera con il CSS `filter` scelto fotogramma per
// fotogramma (AgoraRTC.createCustomVideoTrack), e gli spettatori
// ricevono il video già filtrato (vedi applyStreamFilter del
// provider e il suo esito dichiarato: mode «flusso» quando la
// traccia filtrata è attiva, «anteprima» quando l'SDK o l'ambiente
// non la sostengono e il filtro resta solo sul rendering locale).
// I preset con livello decorativo («cuori», «festa») aggiungono
// simboli animati SOPRA il video: quella parte resta un effetto
// locale del dispositivo che guarda, dichiarato come tale; la
// componente CSS del preset «festa» viaggia invece nel flusso.
// ---------------------------------------------------------------------
// Ricette ritoccate (1.7.1, estensione del punto 5): valori
// composti come i filtri dei grandi social — luce, contrasto
// e colore bilanciati insieme invece di un solo parametro
// spinto; gli id restano quelli di sempre (documenti e
// schermate salvano l'id, non la ricetta).
export const LIVE_VIDEO_FILTERS = [
  { id: 'nessuno', name: 'Nessuno', css: '', overlay: '' },
  { id: 'luminoso', name: 'Luminoso', css: 'brightness(1.18) contrast(1.06) saturate(1.12)', overlay: '' },
  { id: 'contrasto', name: 'Contrasto forte', css: 'contrast(1.28) saturate(1.15) brightness(1.02)', overlay: '' },
  { id: 'vivido', name: 'Colori vividi', css: 'saturate(1.55) contrast(1.08) brightness(1.03)', overlay: '' },
  { id: 'caldo', name: 'Toni caldi', css: 'sepia(0.32) saturate(1.25) brightness(1.06) contrast(1.02) hue-rotate(-8deg)', overlay: '' },
  { id: 'freddo', name: 'Toni freddi', css: 'hue-rotate(14deg) saturate(0.92) brightness(1.04) contrast(1.03)', overlay: '' },
  { id: 'seppia', name: 'Seppia', css: 'sepia(0.55) contrast(1.05) brightness(1.02)', overlay: '' },
  { id: 'biancoenero', name: 'Bianco e nero', css: 'grayscale(1) contrast(1.18) brightness(1.05)', overlay: '' },
  { id: 'cuori', name: 'Pioggia di cuori', css: '', overlay: 'cuori' },
  { id: 'festa', name: 'Festa', css: 'saturate(1.45) contrast(1.06) brightness(1.05)', overlay: 'festa' }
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

// ---------------------------------------------------------------------
// GUADAGNI DI CHI RICEVE REGALI (release 1.4.8, decisione di Ivan
// del 2026-12-30): ogni moneta ricevuta in regalo (dirette e match)
// vale EARNINGS_EUR_PER_COIN euro nel saldo «Guadagni» del creator.
// Il saldo si CALCOLA dal registro condiviso dei regali ricevuti
// (collezione gifts: in cloud è Firestore, la stessa contabilità
// dei regali) — nessuna seconda contabilità che possa divergere.
// Soglia di pagamento: EARNINGS_PAYOUT_THRESHOLD_EUR euro.
// STATO DEI PAGAMENTI (correzione 1.7.2, punto E): lo stato NON
// è più scritto fisso nel codice. Fino alla 1.7.1 il riepilogo
// dichiarava SEMPRE «in-attivazione» (decisione del 2026-12-30,
// quando la verifica Stripe era davvero incompleta): dopo
// l'attivazione vera dell'account (2026-12-31) l'app continuava
// a dire «in attivazione» perché nessuno le passava lo stato
// del server. Ora lo stato si ricava dalla risposta di
// /payments/status del server (earningsPayoutFromServerStatus):
// available:true → «attivo»; qualsiasi altra cosa (o stato non
// interrogato) → «in-attivazione», senza date promesse.
// ---------------------------------------------------------------------
export const EARNINGS_EUR_PER_COIN = 0.004;
export const EARNINGS_PAYOUT_THRESHOLD_EUR = 25;

// Stato dei versamenti ai creator dalla risposta del server
// (/payments/status): è il SERVER a dire se i pagamenti sono
// accesi (available) e in che modo (mode: 'live' quando veri).
// Pura e provata dai test: { available:true, mode:'live' } →
// attivo; tutto il resto → in attivazione.
export function earningsPayoutFromServerStatus(serverStatus) {
  const active = !!serverStatus && serverStatus.available === true;
  return { payoutActive: active, payoutState: active ? 'attivo' : 'in-attivazione' };
}

// Euro per un totale di monete ricevute, arrotondati al centesimo
// (1000 monete = 4,00 €; 10000 monete = 40,00 €). Aritmetica in
// millesimi di centesimo per non trascinare errori di virgola.
export function earningsEurForCoins(coins) {
  const total = Math.max(0, Math.floor(Number(coins) || 0));
  return Math.round(total * EARNINGS_EUR_PER_COIN * 100) / 100;
}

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

    // Saldo «Guadagni» del creator (1.4.8): monete ricevute in
    // regalo (dirette e match, stesso registro gifts) convertite
    // in euro a EARNINGS_EUR_PER_COIN. Lo stato dei pagamenti
    // (1.7.2, punto E) viene dallo stato del server passato dal
    // chiamante (la schermata interroga /payments/status): se
    // non viene passato, resta il prudente «in-attivazione».
    async earningsSummary(userId, serverStatus = null) {
      const received = await listGiftsReceived(userId);
      const coinsReceived = received.reduce((sum, g) => sum + (Number(g.coins) || 0), 0);
      const earningsEur = earningsEurForCoins(coinsReceived);
      const remainingEur = Math.round(Math.max(0, EARNINGS_PAYOUT_THRESHOLD_EUR - earningsEur) * 100) / 100;
      return {
        coinsReceived,
        earningsEur,
        thresholdEur: EARNINGS_PAYOUT_THRESHOLD_EUR,
        remainingEur,
        thresholdReached: earningsEur >= EARNINGS_PAYOUT_THRESHOLD_EUR,
        ...earningsPayoutFromServerStatus(serverStatus)
      };
    },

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
export function loadAgoraSdk(doc = agoraDefaultDocument(), timeoutMs = 15000) {
  const present = agoraSdkPresent();
  if (present) return Promise.resolve(present);
  if (!doc || typeof doc.createElement !== 'function') return Promise.resolve(null);
  return new Promise(resolve => {
    // Tetto di attesa (1.7.0): senza, uno script CDN che resta
    // appeso (rete lenta, server che non risponde) teneva
    // l'avvio della diretta bloccato per sempre, senza messaggi
    // — uno dei blocchi della prova reale 1.6.1 («le dirette non
    // le fa mettere»). Scaduto il tempo: SDK non raggiunto e
    // ripiego dichiarato, come per l'errore di caricamento.
    let settled = false;
    const done = value => { if (!settled) { settled = true; resolve(value); } };
    const timer = setTimeout(() => done(null), Math.max(0, timeoutMs));
    if (timer && typeof timer.unref === 'function') timer.unref();
    const script = doc.createElement('script');
    script.src = AGORA_SDK_URL;
    script.onload = () => { clearTimeout(timer); done(agoraSdkPresent()); };
    script.onerror = () => { clearTimeout(timer); done(null); };
    try { (doc.head || doc.documentElement).appendChild(script); }
    catch { clearTimeout(timer); done(null); }
  }).catch(() => null);
}

// Errori di accesso a telecamera/microfono: vanno distinti dagli
// altri guasti di connessione, perché per l'utente il rimedio è
// diverso per ciascun tipo (autorizzare i permessi nelle
// impostazioni, chiudere l'altra app che usa il microfono,
// aprire l'app in un ambiente sicuro…). Restituisce il motivo
// specifico, oppure null se l'errore non riguarda i media — 1.2.6.
//
// AMPLIATA in 1.7.4 (prova reale del 2026-12-31: videochiamata
// con Gaia morta con un generico «non disponibile»): la mappa
// precedente conosceva solo «negati» e «non disponibili» e gli
// errori più comuni sui telefoni veri cadevano fuori da
// entrambe — NotReadableError/TrackStartError (dispositivo
// OCCUPATO da un'altra app o da un'altra chiamata: è il caso
// del microfono preso da un'altra chiamata sullo stesso
// telefono) tornavano null e la schermata mostrava un motivo
// tecnico sbagliato («connessione non riuscita»). Ora ogni
// famiglia ha il suo motivo e il suo rimedio:
//  - permessi negati (NotAllowedError, PERMISSION_DENIED);
//  - dispositivo occupato (NotReadableError, TrackStartError,
//    «could not start», «in use»);
//  - contesto non sicuro (SecurityError: pagina non HTTPS o
//    WebView che non espone i media in modo sicuro);
//  - dispositivi assenti/non supportati (NotFoundError,
//    DevicesNotFoundError, NotSupportedError, CAN_NOT_GET_MEDIA).
export function agoraMediaErrorReason(error) {
  const text = `${error?.name || ''} ${error?.code || ''} ${error?.message || ''}`;
  if (/notallowed|permission|denied|not allowed/i.test(text)) return 'permessi-camera-microfono-negati';
  if (/notreadable|trackstart|could not start|in use|busy|not readable|device.*occupied|occupat/i.test(text)) return 'dispositivo-media-occupato';
  if (/securityerror|secure context|insecure|not secure/i.test(text)) return 'contesto-non-sicuro';
  if (/notfound|devicesnotfound|notsupported|not supported|can_not_get_media|mediastream|getusermedia|no device|overconstrained/i.test(text)) return 'camera-microfono-non-disponibili';
  return null;
}

// Messaggio per l'utente quando fotocamera/microfono sono negati
// durante una VIDEOCHIAMATA (release 1.4.5): deve dire il rimedio
// vero, non un «Motivo tecnico». Sulla 1.4.4 mancavano i permessi
// CAMERA/RECORD_AUDIO nel manifest Android e la WebView negava
// getUserMedia in automatico («camera negate» visto da Ivan); con i
// permessi dichiarati il rimedio, se l'utente ha detto no al
// permesso di sistema, è riattivarli nelle Impostazioni del
// telefono. Testo italiano fisso, come gli altri messaggi della
// schermata di chiamata in app.js (non passano dal dizionario i18n).
export function mediaPermissionsDeniedMessage() {
  return 'Fotocamera o microfono negati: consenti Fotocamera e Microfono per Mani nel Mondo nelle Impostazioni del telefono, poi riprova.';
}

// Messaggio SEMPLICE per l'utente quando il video della diretta
// (o della chiamata) non parte (1.7.0, ordine di Ivan: niente
// avvisi tecnici — «Il server del video non ha dato i permessi…»
// non si deve più vedere). Una frase sola, col rimedio quando
// c'è: i motivi tecnici restano nei log e nella diagnostica.
export function liveFallbackUserMessage(reason) {
  switch (reason) {
    case 'permessi-camera-microfono-negati':
      return 'Fotocamera o microfono non autorizzati: autorizzali nelle Impostazioni del telefono per Mani nel Mondo, poi riprova.';
    case 'dispositivo-media-occupato':
      return 'Fotocamera o microfono sono già usati da un’altra app o da un’altra chiamata su questo telefono: chiudila e riprova.';
    case 'contesto-non-sicuro':
      return 'Il video non è partito: fotocamera e microfono si possono usare solo dall’app installata o dal sito ufficiale con connessione sicura, non da dentro un’altra app.';
    case 'camera-microfono-non-disponibili':
      return 'Il video non è partito: questo dispositivo non dà accesso a fotocamera e microfono dall’app. Riprova.';
    case 'browser-senza-cattura':
      // Ambiente senza API di cattura (1.7.5 — riprova reale del
      // 2027-01-01: su Chrome per iPhone, che è una WebView
      // WKWebView, getUserMedia/MediaRecorder NON esistono: la
      // chiamata moriva col generico «il dispositivo non dà
      // accesso», senza che il sistema mostrasse alcuna richiesta
      // di permesso). Il rimedio vero è cambiare superficie:
      // Safari oppure l'app installata.
      return 'Fotocamera e microfono non sono disponibili in questo browser: apri Mani nel Mondo in Safari (o nell’app installata) e riprova da lì.';
    case 'token-mancante':
      return 'Il video non è partito: il servizio video non ha risposto. L’app ha già riprovato da sola: riprova tra poco.';
    case 'sdk-non-raggiungibile':
      return 'Il video non è partito: servizio video non raggiungibile. Controlla la connessione e riprova.';
    case 'agora-non-configurato':
      return 'Il video non è partito: il servizio video non è pronto. Riprova più tardi.';
    default:
      return 'Il video non è partito: controlla la connessione e riprova.';
  }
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
    // Tentativi automatici (1.7.0, ordine di Ivan: «se il token
    // fallisce, l'app deve riprovare da sola»): il generatore su
    // Render si addormenta e mentre si sveglia risponde 503
    // senza token o non risponde affatto — NON è un no
    // definitivo. Si ritenta fino a 3 volte con attese crescenti;
    // ogni tentativo ha un tetto di tempo (tokenTimeoutMs,
    // predefinito 12 secondi): una richiesta appesa non deve
    // tenere l'avvio bloccato per minuti. Definitivo solo un 4xx
    // con errore dichiarato dal generatore sveglio.
    const timeoutMs = Math.max(0, Number(config.tokenTimeoutMs ?? 12000) || 0);
    const fetchWithTimeout = async () => {
      const call = fetchImpl(String(config.tokenProviderUrl).trim(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // «channelName» è il nome atteso dal generatore in
        // token-server/; «channel» resta per compatibilità.
        body: JSON.stringify({ ...request, channelName: request.channel })
      });
      if (!timeoutMs) return call;
      let timer = null;
      try {
        return await Promise.race([
          call,
          new Promise((_, reject) => {
            timer = setTimeout(() => reject(new Error('token-timeout')), timeoutMs);
            if (timer && typeof timer.unref === 'function') timer.unref();
          })
        ]);
      } finally { if (timer) clearTimeout(timer); }
    };
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const response = await fetchWithTimeout();
        const payload = response && typeof response.json === 'function' ? await response.json().catch(() => null) : null;
        if (response && response.ok && payload && typeof payload.token === 'string' && payload.token.trim()) {
          return { ok: true, token: payload.token.trim() };
        }
        const status = response && typeof response.status === 'number' ? response.status : 0;
        if (status >= 400 && status < 500 && payload && typeof payload.error === 'string' && payload.error) break;
        if (attempt < 3) await new Promise(resolve => setTimeout(resolve, attempt === 1 ? 1500 : 3000));
      } catch {
        if (attempt < 3) await new Promise(resolve => setTimeout(resolve, attempt === 1 ? 1500 : 3000));
      }
    }
  }
  return { ok: false, token: null };
}

// Indirizzo di salute del generatore di token: il percorso
// /health sta accanto a /token sullo stesso servizio.
export function tokenServerHealthUrl(config = AGORA_CONFIG) {
  const provider = String(config?.tokenProviderUrl || '').trim();
  if (!provider) return '';
  return provider.replace(/\/token\/?$/, '/health');
}

// Risveglio del generatore di token (1.7.7 — prova reale 1.7.6:
// «ci sta tanto prima che parte la diretta»). Il servizio su
// Render si addormenta dopo un periodo senza richieste e la
// prima chiamata può impiegare decine di secondi a svegliarlo:
// quel costo finiva TUTTO dentro l'avvio della diretta, perché
// il token si chiede solo al momento di partire. Ora l'app
// «bussa» a /health all'avvio e quando si entra nelle Dirette:
// quando l'utente tocca «Vai in diretta» il server è già sveglio
// e il token arriva subito. Chiamata usa-e-getta: nessun esito
// da gestire, nessun errore da mostrare — se il server non
// risponde, i tentativi automatici del token restano la rete.
export function warmUpTokenServer(config = AGORA_CONFIG, fetchImpl) {
  const url = tokenServerHealthUrl(config);
  if (!url) return Promise.resolve(false);
  const doFetch = fetchImpl || ((...args) => fetch(...args));
  try {
    return Promise.resolve(doFetch(url, { method: 'GET', cache: 'no-store' }))
      .then(res => Boolean(res && res.ok))
      .catch(() => false);
  } catch {
    return Promise.resolve(false);
  }
}

// Ambiente media per la traccia filtrata: nei test si inietta con
// options.mediaEnv (stessa forma), nell'app vera si ricava dal
// documento/navigatore globali. Senza getUserMedia o senza elementi
// video/canvas non c'è traccia filtrata: si ripiega dichiarandolo.
// Supporto di CATTURA del browser (1.7.5 — riprova reale del
// 2027-01-01): distingue tre mondi che prima cadevano tutti nel
// generico «il dispositivo non dà accesso»:
//  - 'completo': getUserMedia e MediaRecorder esistono
//    (Safari iOS, Chrome Android, app installata): chiamate e
//    vocali possono funzionare;
//  - 'senza-registratore': getUserMedia c'è ma MediaRecorder
//    no: le chiamate possono partire, i vocali registrati
//    dall'app no;
//  - 'senza-cattura': manca getUserMedia — il caso di Chrome
//    su iPhone (WebView WKWebView: le API di cattura non sono
//    esposte, il sistema non mostra nemmeno la richiesta di
//    permesso e dare i permessi a Chrome nelle Impostazioni
//    iOS non cambia nulla). Il rimedio è aprire l'app in
//    Safari o nell'app installata, e l'app deve DIRLO.
// navigator e il tipo MediaRecorder sono iniettabili per le
// prove; di default si leggono dall'ambiente reale.
export function browserCaptureSupport({ nav, mediaRecorderType } = {}) {
  const n = nav !== undefined ? nav : (typeof navigator !== 'undefined' ? navigator : null);
  const hasGetUserMedia = Boolean(n?.mediaDevices?.getUserMedia);
  const recorderType = mediaRecorderType !== undefined ? mediaRecorderType : (typeof MediaRecorder !== 'undefined' ? 'function' : 'undefined');
  const hasMediaRecorder = recorderType !== 'undefined';
  if (hasGetUserMedia && hasMediaRecorder) return 'completo';
  if (hasGetUserMedia) return 'senza-registratore';
  return 'senza-cattura';
}

function agoraMediaEnvironment(options) {
  if (options.mediaEnv) return options.mediaEnv;
  const g = globalThis;
  const doc = g.document;
  const nav = g.navigator;
  if (!doc || typeof doc.createElement !== 'function' || !nav?.mediaDevices?.getUserMedia) return null;
  return {
    createElement: tag => doc.createElement(tag),
    getUserMedia: constraints => nav.mediaDevices.getUserMedia(constraints),
    setInterval: (fn, ms) => g.setInterval(fn, ms),
    clearInterval: id => g.clearInterval(id)
  };
}

// SONDA MEDIA DIRETTA (1.7.4): quando l'SDK non riesce a creare
// NESSUNA delle due tracce, prima di dichiarare il fallimento si
// chiede fotocamera+microfono DIRETTAMENTE alla piattaforma
// (getUserMedia del browser/WebView), una volta sola. Serve a
// tre cose, tutte viste mancare nella prova reale del
// 2026-12-31 (videochiamata partita con «Camera/microfono non
// disponibile» e nessuna via d'uscita):
//  - su Android è questa richiesta diretta a far comparire il
//    permesso di SISTEMA (il ponte Capacitor intercetta la
//    richiesta della pagina e mostra il dialogo): se il
//    permesso non era mai stato chiesto, la sonda lo chiede
//    invece di lasciare un fallimento muto;
//  - l'errore della piattaforma è la verità sul motivo
//    (negato / occupato / assente / contesto non sicuro) e
//    classifica il ripiego meglio di qualsiasi errore interno
//    dell'SDK;
//  - se la sonda RIESCE, i dispositivi ci sono e sono liberi:
//    chi chiama ritenta la creazione delle tracce una volta.
// Ritorna 'ok', un motivo di agoraMediaErrorReason, oppure null
// se l'ambiente non offre getUserMedia (la sonda non si può
// fare: decide l'errore dell'SDK). Le tracce della sonda si
// chiudono subito: non resta nessuna fotocamera accesa.
export async function probeMediaDevices(options = {}) {
  const env = agoraMediaEnvironment(options);
  if (!env || typeof env.getUserMedia !== 'function') return null;
  let stream = null;
  try {
    stream = await env.getUserMedia({ audio: true, video: true });
    return 'ok';
  } catch (error) {
    const reason = agoraMediaErrorReason(error);
    if (reason) return reason;
    // Errore non classificato sulla richiesta doppia: si prova
    // un dispositivo alla volta, il primo motivo chiaro vince.
    for (const constraints of [{ audio: true, video: false }, { audio: false, video: true }]) {
      try {
        const single = await env.getUserMedia(constraints);
        try { single?.getTracks?.().forEach(t => t.stop?.()); } catch { /* già chiuse */ }
      } catch (singleError) {
        const singleReason = agoraMediaErrorReason(singleError);
        if (singleReason) return singleReason;
      }
    }
    return 'camera-microfono-non-disponibili';
  } finally {
    try { stream?.getTracks?.().forEach(t => t.stop?.()); } catch { /* già chiuse */ }
  }
}

// Verso di una fotocamera dalla sua etichetta (1.5.3): le
// etichette dei device video su Android/WebView contengono
// «front»/«back» (o «facing front/back», «anteriore»/
// «posteriore»). Ritorna 'user' (anteriore), 'environment'
// (posteriore) o '' se l'etichetta non dice niente — in quel
// caso decide il deviceId confrontato con la traccia corrente.
export function cameraKindFromLabel(label) {
  const text = String(label || '').toLowerCase();
  if (!text) return '';
  if (/front|anteriore|user|selfie/.test(text)) return 'user';
  if (/back|posteriore|environment|rear/.test(text)) return 'environment';
  return '';
}

// Dimensioni del canvas della traccia filtrata (1.7.3): il
// canvas deve avere le STESSE proporzioni della fotocamera
// sorgente. La versione precedente lo fissava a 640×360
// (orizzontale 16:9): con la fotocamera verticale del telefono
// il fotogramma veniva stirato in orizzontale e il flusso
// pubblicato cambiava proporzioni appena si accendeva un
// filtro o una maschera — gli spettatori, col ritaglio a tutto
// schermo, vedevano il volto gigante e deformato (prova reale
// 31/12 di Gaia: «tutta faccia, si vede malissimo»). Ora il
// canvas segue la sorgente (con un tetto sul lato lungo per
// non pubblicare flussi enormi): applicare un effetto NON
// cambia più inquadratura né scala, né in locale né in remoto.
// Funzione pura, provata in test/release-173.test.js.
export function filteredCanvasSize(videoWidth, videoHeight, maxEdge = 1280) {
  const vw = Math.floor(Number(videoWidth) || 0);
  const vh = Math.floor(Number(videoHeight) || 0);
  if (vw <= 0 || vh <= 0) return { width: 640, height: 360 };
  const cap = Math.max(2, Math.floor(Number(maxEdge) || 1280));
  const scale = Math.min(1, cap / Math.max(vw, vh));
  const even = n => Math.max(2, Math.round(n / 2) * 2);
  return { width: even(vw * scale), height: even(vh * scale) };
}

// TRACCIA VIDEO FILTRATA (release 1.4.2): costruisce la traccia da
// pubblicare nel canale Agora passandola per un canvas che
// ridisegna la telecamera applicando il CSS `filter` scelto dal
// conduttore a ogni fotogramma. Gli spettatori ricevono il video
// GIÀ filtrato: non è un effetto sull'anteprima locale.
// Ritorna { track, setFilter, stop } oppure null se l'SDK non ha
// createCustomVideoTrack o l'ambiente non dà telecamera/canvas:
// chi chiama ripiega sulla telecamera normale e dichiara il
// filtro «solo anteprima».
async function createFilteredVideoTrack(sdk, css, options, facingMode = '', deviceId = '') {
  const env = agoraMediaEnvironment(options);
  if (!env || !sdk || typeof sdk.createCustomVideoTrack !== 'function') return null;
  let stream = null;
  let timer = null;
  try {
    // Sorgente del canvas: col deviceId esatto (giro fotocamera
    // 1.5.3) il vincolo è sul dispositivo preciso; altrimenti col
    // facingMode scelto (1.5.1); altrimenti la fotocamera libera.
    const videoConstraint = deviceId ? { deviceId: { exact: deviceId } } : (facingMode ? { facingMode } : true);
    stream = await env.getUserMedia({ video: videoConstraint, audio: false });
    const video = env.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.srcObject = stream;
    // play() NON deve far fallire la traccia (1.7.1, punto 5):
    // su alcune WebView la riproduzione dell'elemento sorgente
    // nascosto viene rifiutata (politiche di autoplay) anche
    // col permesso fotocamera concesso — e il rifiuto faceva
    // cadere TUTTA la traccia filtrata, così filtri e maschere
    // «non funzionavano» pur essendo il resto a posto. Il
    // canvas continua a ridisegnare dai fotogrammi del flusso:
    // se il video parte, si vede; il play si ritenta al primo
    // disegno riuscito.
    if (typeof video.play === 'function') {
      try { await video.play(); } catch { /* riproduzione sorgente rifiutata: il giro di disegno ritenta */ }
    }
    const canvas = env.createElement('canvas');
    // Dimensioni dalla sorgente vera (1.7.3): mai più il
    // 640×360 fisso che stirava la fotocamera verticale in
    // orizzontale. Se le misure della sorgente non sono ancora
    // note, si parte dal ripiego e il giro di disegno allinea il
    // canvas appena la sorgente le dichiara (vedi sotto).
    const sourceSize = () => {
      let settings = {};
      try { settings = stream?.getVideoTracks?.()[0]?.getSettings?.() || {}; } catch { settings = {}; }
      return filteredCanvasSize(video.videoWidth || settings.width, video.videoHeight || settings.height);
    };
    const initialSize = sourceSize();
    canvas.width = initialSize.width;
    canvas.height = initialSize.height;
    const ctx = typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
    if (!ctx || typeof canvas.captureStream !== 'function') throw new Error('canvas-non-supportato');
    // Allineamento continuo (1.7.3): se la sorgente dichiara le
    // sue misure DOPO l'avvio (metadati in ritardo) o cambia
    // fotocamera, il canvas la segue — le proporzioni del flusso
    // pubblicato restano quelle della fotocamera, sempre.
    const alignCanvasToSource = () => {
      const size = sourceSize();
      if (size.width !== canvas.width || size.height !== canvas.height) {
        canvas.width = size.width;
        canvas.height = size.height;
      }
    };
    let currentCss = String(css || '');
    // Maschere sul viso (1.6.0): pittore opzionale disegnato
    // SOPRA il fotogramma (senza il filtro colore, così gli
    // accessori restano nitidi) a ogni giro del canvas.
    let overlayPainter = null;
    const draw = () => {
      try {
        // Se la riproduzione della sorgente era stata rifiutata
        // all'avvio, si ritenta da qui (1.7.1): un play riuscito
        // in ritardo vale più di una traccia data per morta.
        if (video.paused && typeof video.play === 'function') {
          const retry = video.play();
          if (retry && typeof retry.catch === 'function') retry.catch(() => {});
        }
        alignCanvasToSource();
        ctx.filter = currentCss;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        if (overlayPainter) {
          ctx.filter = 'none';
          try { overlayPainter(ctx, video, canvas.width, canvas.height); } catch { /* maschera saltata: il video continua */ }
        }
      } catch { /* fotogramma saltato: il giro continua */ }
    };
    draw();
    timer = env.setInterval(draw, 33);
    // captureStream: con i fps espliciti, con ripiego senza
    // argomenti (1.7.1): qualche WebView rifiuta la forma con
    // frameRate e accetta quella libera — prima il rifiuto
    // buttava via tutta la traccia filtrata.
    let canvasStream = null;
    try { canvasStream = canvas.captureStream(30); } catch { canvasStream = null; }
    if (!canvasStream) {
      try { canvasStream = canvas.captureStream(); } catch { canvasStream = null; }
    }
    const sourceTrack = typeof canvasStream?.getVideoTracks === 'function' ? canvasStream.getVideoTracks()[0] : null;
    if (!sourceTrack) throw new Error('traccia-canvas-assente');
    const track = sdk.createCustomVideoTrack({ mediaStreamTrack: sourceTrack });
    if (!track) throw new Error('traccia-personalizzata-rifiutata');
    return {
      track,
      // Identità della fotocamera sorgente (1.5.3): il giro
      // fotocamera verifica da qui che la camera sia cambiata
      // davvero anche con la traccia filtrata attiva.
      deviceId() { try { return stream?.getVideoTracks?.()[0]?.getSettings?.().deviceId || ''; } catch { return ''; } },
      label() { try { return stream?.getVideoTracks?.()[0]?.label || ''; } catch { return ''; } },
      // Misure correnti del canvas pubblicato (1.7.3): la
      // schermata e i test verificano da qui che il flusso con
      // l'effetto attivo abbia le proporzioni della fotocamera.
      canvasSize() { return { width: canvas.width, height: canvas.height }; },
      // Cambio filtro a diretta in corso: basta aggiornare il CSS
      // usato dal giro di disegno, il flusso pubblicato cambia da
      // solo, senza ripubblicare la traccia.
      setFilter(nextCss) { currentCss = String(nextCss || ''); },
      // Maschera sul viso (1.6.0): il pittore riceve contesto,
      // video sorgente e dimensioni del canvas a ogni fotogramma.
      setFaceOverlay(painter) { overlayPainter = typeof painter === 'function' ? painter : null; },
      stop() {
        if (timer !== null) { try { env.clearInterval(timer); } catch { /* già fermo */ } timer = null; }
        try { stream?.getTracks?.().forEach(t => t.stop?.()); } catch { /* già chiuse */ }
        try { video.pause?.(); } catch { /* già in pausa */ }
      }
    };
  } catch {
    if (timer !== null) { try { env.clearInterval(timer); } catch { /* già fermo */ } }
    try { stream?.getTracks?.().forEach(t => t.stop?.()); } catch { /* già chiuse */ }
    return null;
  }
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
  // Maschere sul viso (1.6.0): effetto scelto e pittore attivo.
  // Il pittore è indipendente dalla traccia: a ogni ricostruzione
  // della traccia filtrata (giro fotocamera, filtri, ingresso)
  // viene riagganciato al nuovo canvas.
  let faceEffectId = 'nessuno';
  let facePainter = null;
  function buildFacePainter() {
    const detector = createFaceDetector(globalThis);
    if (!detector) return null;
    const tracker = createFaceTracker({ detect: video => detector.detect(video) });
    return createFaceOverlayPainter({ effectId: faceEffectId, tracker });
  }
  // Fotocamera attiva (1.5.1): 'user' = anteriore, 'environment'
  // = posteriore. Le tracce nuove (giro fotocamera, filtri) si
  // costruiscono con questo facingMode.
  let cameraFacing = 'user';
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
    // Sorgente filtrata (1.7.1, punto 4): la sua stop() spegne
    // il flusso getUserMedia Dietro il canvas — senza, la
    // fotocamera restava ACCESA dopo la chiusura quando la
    // sessione usciva da un percorso di errore che chiudeva
    // solo le tracce pubblicate (la traccia personalizzata
    // Agora non possiede la fotocamera: la possiede la
    // sorgente). Ogni uscita passa di qui: avvio fallito,
    // permessi negati, chiusura normale.
    try { joined?.filteredSource?.stop?.(); } catch { /* sorgente già fermata */ }
    for (const track of [joined?.localAudioTrack, joined?.localVideoTrack]) {
      try { track?.stop?.(); } catch { /* traccia già chiusa */ }
      try { track?.close?.(); } catch { /* traccia già chiusa */ }
    }
  }

  async function leaveSession() {
    if (!session) return;
    const current = session;
    session = null;
    // A sessione chiusa il contenitore remoto torna al segnaposto
    // (1.5.3): niente classe «has-remote-video» residua.
    try { current.remoteElement?.classList?.remove?.('has-remote-video'); } catch { /* contenitore senza classi */ }
    try { current.filteredSource?.stop?.(); } catch { /* sorgente già fermata */ }
    await closeTracks(current);
    try { await current.client.leave(); } catch { /* uscita già avvenuta */ }
  }

  // Sostituzione della traccia video pubblicata con una già
  // costruita (1.5.3, estratta da switchPublishedVideoTrack):
  // toglie la vecchia dalla pubblicazione, pubblica la nuova,
  // chiude la vecchia e rimette l'anteprima locale. Se qualcosa
  // fallisce la sessione resta com'era e l'esito è false.
  async function replacePublishedVideoTrack(newTrack, newFiltered) {
    const current = session;
    if (!current || !newTrack) return false;
    try {
      const oldTrack = current.localVideoTrack;
      const oldFiltered = current.filteredSource;
      if (oldTrack) { try { await current.client.unpublish([oldTrack]); } catch { /* non era pubblicata */ } }
      await current.client.publish([newTrack]);
      current.localVideoTrack = newTrack;
      current.filteredSource = newFiltered || null;
      // Maschera (1.6.0): il pittore segue la traccia filtrata
      // nuova, qualunque giro l'abbia ricostruita.
      if (newFiltered && facePainter) { try { newFiltered.setFaceOverlay(facePainter); } catch { /* canvas senza aggancio: video normale */ } }
      try { oldFiltered?.stop?.(); } catch { /* già fermata */ }
      if (oldTrack && oldTrack !== newTrack) {
        try { oldTrack.stop?.(); } catch { /* già ferma */ }
        try { oldTrack.close?.(); } catch { /* già chiusa */ }
      }
      if (videoElements.local) {
        try { newTrack.play(videoElements.local, { mirror: true }); applyVideoFilter(videoElements.local); } catch { /* anteprima non disponibile */ }
      }
      return true;
    } catch { return false; }
  }

  // Cambio della traccia video pubblicata a sessione in corso
  // (filtro acceso/spento dal conduttore): si costruisce la traccia
  // nuova e la si sostituisce con replacePublishedVideoTrack.
  async function switchPublishedVideoTrack(toFiltered, css) {
    const current = session;
    if (!current || current.role !== 'host' || !current.sdk) return false;
    let newTrack = null;
    let newFiltered = null;
    try {
      if (toFiltered) {
        newFiltered = await createFilteredVideoTrack(current.sdk, css, options, cameraFacing);
        if (!newFiltered) return false;
        newTrack = newFiltered.track;
      } else {
        // La traccia nuova nasce sulla fotocamera scelta e in
        // HD (1.5.3): encoderConfig insieme al facingMode, con
        // ripiego senza HD; se l'SDK rifiuta anche il vincolo
        // facingMode, ripiego sulla creazione semplice
        // (fotocamera predefinita).
        try { newTrack = await createCameraTrackWithFallback(current.sdk, { facingMode: cameraFacing }); }
        catch { newTrack = await current.sdk.createCameraVideoTrack(); }
      }
    } catch { return false; }
    if (!newTrack) return false;
    const replaced = await replacePublishedVideoTrack(newTrack, newFiltered);
    if (!replaced) {
      try { newFiltered?.stop?.(); } catch { /* già fermata */ }
      if (newTrack !== current.localVideoTrack) {
        try { newTrack.stop?.(); } catch { /* già ferma */ }
        try { newTrack.close?.(); } catch { /* già chiusa */ }
      }
      return false;
    }
    current.filterMode = toFiltered ? 'flusso' : (css ? 'anteprima' : null);
    return true;
  }

  // Elenco delle fotocamere del dispositivo (1.5.3): la strada
  // affidabile su WebView Android è enumerateDevices, che dà il
  // deviceId ESATTO di ogni camera; ripiego su sdk.getCameras().
  // Nei test si inietta con options.enumerateDevices.
  async function listCameras() {
    try {
      const enumerate = typeof options.enumerateDevices === 'function'
        ? options.enumerateDevices
        : (typeof globalThis.navigator?.mediaDevices?.enumerateDevices === 'function'
          ? () => globalThis.navigator.mediaDevices.enumerateDevices()
          : null);
      if (enumerate) {
        const devices = await enumerate();
        const videos = (Array.isArray(devices) ? devices : [])
          .filter(d => d && (d.kind === 'videoinput' || d.kind === undefined) && d.deviceId)
          .map(d => ({ deviceId: d.deviceId, label: d.label || '' }));
        if (videos.length) return videos;
      }
    } catch { /* ripiego su getCameras */ }
    try {
      if (typeof session?.sdk?.getCameras === 'function') {
        const cams = await session.sdk.getCameras();
        return (Array.isArray(cams) ? cams : [])
          .filter(c => c?.deviceId)
          .map(c => ({ deviceId: c.deviceId, label: c.label || '' }));
      }
    } catch { /* nessuna lista leggibile */ }
    return [];
  }

  // Verifica post-cambio del giro fotocamera (1.7.1, condivisa
  // dalle due strade di switchCamera): la fotocamera attiva
  // deve essere un'altra. Il deviceId è l'identità forte;
  // l'etichetta da sola non basta a bocciare (due fotocamere
  // possono avere la stessa etichetta: decide il deviceId).
  // Ritorna 'cambiata', 'uguale' o 'non-verificabile'.
  function cameraSwitchVerdict(before, after) {
    const deviceChanged = Boolean(before.deviceId && after.deviceId && before.deviceId !== after.deviceId);
    const deviceSame = Boolean(before.deviceId && after.deviceId && before.deviceId === after.deviceId);
    const labelChanged = Boolean(before.label && after.label && before.label !== after.label);
    const labelSame = Boolean(before.label && after.label && before.label === after.label);
    if (deviceChanged || (labelChanged && !deviceSame)) return 'cambiata';
    if (deviceSame || labelSame) return 'uguale';
    return 'non-verificabile';
  }

  // Identità della fotocamera attiva ORA: deviceId ed etichetta
  // della traccia pubblicata (o della sorgente del canvas, con la
  // traccia filtrata). Stringhe vuote se non leggibili.
  function currentCameraInfo() {
    let deviceId = '';
    let label = '';
    if (session?.filteredSource) {
      deviceId = session.filteredSource.deviceId?.() || '';
      label = session.filteredSource.label?.() || '';
    }
    if (!deviceId && !label) {
      const mst = session?.localVideoTrack?.getMediaStreamTrack?.();
      try { deviceId = mst?.getSettings?.().deviceId || ''; } catch { /* non leggibile */ }
      try { label = mst?.label || ''; } catch { /* non leggibile */ }
    }
    return { deviceId, label };
  }

  // --- Sottoscrizione ai flussi remoti (correzione 1.4.9) --------
  // Difetto dalla prova reale 1.4.8 (videochiamata di gruppo
  // Ivan–Laura–Gaia): Gaia sentiva Ivan e Ivan sentiva Laura, ma
  // LAURA NON SENTIVA IVAN — il ramo rotto era la sottoscrizione
  // audio di Ivan sul telefono di Laura. Nel codice precedente la
  // sottoscrizione era UN tentativo unico dentro «user-published»
  // con l'errore inghiottito in silenzio: se il subscribe falliva
  // (caso tipico: audio e video dello stesso utente pubblicati
  // quasi nello stesso istante, con le due sottoscrizioni
  // concorrenti sullo stesso utente che si disturbano), quel
  // flusso non veniva agganciato MAI PIÙ — l'evento non si ripete
  // e nessuno ritentava. Ora:
  //  - le sottoscrizioni sono SERIALIZZATE per utente (una coda
  //    per uid: mai due subscribe concorrenti sulla stessa persona);
  //  - ogni sottoscrizione si ritenta fino a 3 volte;
  //  - lo stato audio/video di ogni partecipante vive nella
  //    sessione (mediaState) ed è leggibile con
  //    getRemoteMediaState() — la schermata di chiamata lo mostra;
  //  - ensureRemoteMedia() riaggancia ciò che manca quando l'app
  //    riallinea la sessione (griglia e giro di controllo), invece
  //    di aspettare un evento che non arriverà più.
  const SUBSCRIBE_ATTEMPTS = 3;
  const waitMs = ms => new Promise(resolve => {
    const timer = setTimeout(resolve, ms);
    if (timer && typeof timer.unref === 'function') timer.unref();
  });

  function mediaStateFor(joined, uid) {
    const key = String(uid);
    if (!joined.mediaState.has(key)) {
      joined.mediaState.set(key, {
        audio: { published: false, subscribed: false, playing: false },
        video: { published: false, subscribed: false, playing: false }
      });
    }
    return joined.mediaState.get(key);
  }

  async function playRemoteTrack(joined, user, mediaType, state) {
    try {
      if (mediaType === 'audio' && user?.audioTrack) {
        await user.audioTrack.play();
        state.playing = true;
      } else if (mediaType === 'video' && joined.remoteElement && user?.videoTrack) {
        // A tutto schermo: classe «has-remote-video» sul
        // contenitore — il CSS mette il player in assoluto su
        // tutto lo stage e nasconde il segnaposto «Video
        // dell'altra persona…». Senza, il contenitore a griglia
        // divideva l'altezza col segnaposto e il video si vedeva
        // a metà con l'altra metà nera (prova reale 1.5.1).
        // Fit «contain» (1.7.3, prova reale 31/12 di Gaia): col
        // «cover» il video dell'altra persona veniva RITAGLIATO
        // per riempire lo schermo — telefono verticale visto su
        // tablet orizzontale = volto gigante che riempie tutto,
        // «si vede malissimo». Ora il video si vede INTERO e
        // proporzionato, con la tinta scura dello stage ai lati.
        // ECCEZIONE DIRETTE (1.7.8, punto 8): la visione di una
        // diretta passa videoFit «cover» — nella schermata della
        // diretta Ivan vuole il quadro INTERO a tutto schermo
        // («il quadro deve essere intero», prova reale 1.7.7);
        // le CHIAMATE restano «contain» come deciso nel 2026-12-31.
        user.videoTrack.play(joined.remoteElement, { fit: joined.videoFit || 'contain' });
        try { joined.remoteElement.classList?.add?.('has-remote-video'); } catch { /* contenitore senza classi: il CSS di base resta */ }
        videoElements.remote = joined.remoteElement;
        applyVideoFilter(joined.remoteElement);
        state.playing = true;
      }
    } catch { state.playing = false; }
  }

  async function subscribeRemoteWithRetry(joined, user, mediaType) {
    const state = mediaStateFor(joined, user?.uid)?.[mediaType];
    if (!state || !user) return false;
    state.published = true;
    if (!state.subscribed) {
      for (let attempt = 1; attempt <= SUBSCRIBE_ATTEMPTS; attempt += 1) {
        try {
          await joined.client.subscribe(user, mediaType);
          state.subscribed = true;
          break;
        } catch {
          state.subscribed = false;
          if (attempt < SUBSCRIBE_ATTEMPTS) await waitMs(300 * attempt);
        }
      }
    }
    if (!state.subscribed) {
      emit('remote-media-error', { user, mediaType, channel: joined.channel });
      return false;
    }
    await playRemoteTrack(joined, user, mediaType, state);
    return true;
  }

  function enqueueSubscribe(joined, user, mediaType) {
    const key = String(user?.uid);
    const previous = joined.subscribeChains.get(key) || Promise.resolve();
    const next = previous.then(() => subscribeRemoteWithRetry(joined, user, mediaType)).catch(() => false);
    joined.subscribeChains.set(key, next);
    return next;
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
      joined = { client, sdk, channel, uid: null, role, asGuest: !!joinOptions.asGuest, localAudioTrack: null, localVideoTrack: null, filteredSource: null, filterMode: null, mediaIssues: [], remoteUsers: new Map(), mediaState: new Map(), subscribeChains: new Map(), remoteElement: joinOptions.remoteElement || null, videoFit: joinOptions.videoFit || null };
      client.on('user-joined', user => {
        joined.remoteUsers.set(user?.uid, user);
        emit('user-joined', { user, channel });
      });
      client.on('user-left', user => {
        joined.remoteUsers.delete(user?.uid);
        joined.mediaState.delete(String(user?.uid));
        emit('user-left', { user, channel });
      });
      client.on('user-published', async (user, mediaType) => {
        joined.remoteUsers.set(user?.uid, user);
        // Sottoscrizione serializzata per utente e con ritentativi
        // (1.4.9): mai più un flusso perso in silenzio perché il
        // subscribe è fallito una volta — vedi subscribeRemoteWithRetry.
        await enqueueSubscribe(joined, user, mediaType);
        emit('user-published', { user, mediaType, channel });
      });
      client.on('user-unpublished', (user, mediaType) => {
        const state = joined.mediaState.get(String(user?.uid));
        if (state && state[mediaType]) {
          state[mediaType].published = false;
          state[mediaType].subscribed = false;
          state[mediaType].playing = false;
        }
        // Video remoto finito (1.5.3): il segnaposto torna
        // visibile togliendo la classe dal contenitore.
        if (mediaType === 'video' && joined.remoteElement) {
          try { joined.remoteElement.classList?.remove?.('has-remote-video'); } catch { /* contenitore senza classi */ }
        }
        emit('user-unpublished', { user, mediaType, channel });
      });
      if (typeof client.setClientRole === 'function') await client.setClientRole(role);
      joined.uid = await client.join(cfg.appId, channel, tokenResult.token, uid);
      if (role === 'host') {
        // Conduttore (o ospite che trasmette): pubblica microfono e
        // telecamera nel canale.
        //
        // ACQUISIZIONE PER DISPOSITIVO (1.7.4 — prova reale del
        // 2026-12-31: la videochiamata con Gaia moriva intera con
        // «Camera/microfono non disponibile» anche quando UN
        // dispositivo solo era guasto). Fino alla 1.7.3 la catena
        // era tutto-o-niente: microfono e fotocamera si prendevano
        // in sequenza e il primo errore buttava via TUTTA la
        // sessione, anche col dispositivo sano già acquisito.
        // Ora:
        //  - ogni dispositivo si prende da solo, con UN secondo
        //    tentativo (i guasti momentanei — dispositivo occupato
        //    per un istante — non devono uccidere la chiamata);
        //  - PERMESSO NEGATO su un dispositivo: stop dichiarato
        //    col motivo permessi (1.2.6: il rimedio è nelle
        //    Impostazioni del telefono; partire con metà chiamata
        //    senza dirlo sarebbe peggio);
        //  - altro guasto su UN dispositivo (occupato, assente):
        //    la sessione parte con l'altro e il risultato dichiara
        //    mediaIssues — la schermata dice quale dei due manca;
        //  - ENTRAMBI i dispositivi guasti: sonda diretta alla
        //    piattaforma (probeMediaDevices: fa comparire il
        //    permesso di sistema se non era mai stato chiesto e
        //    classifica il motivo vero); se la sonda riesce, si
        //    ritenta l'SDK una volta; altrimenti ripiego
        //    dichiarato col motivo specifico, mai un fallimento
        //    muto né un codice tecnico.
        const mediaIssues = [];
        let audioError = null;
        try {
          joined.localAudioTrack = await sdk.createMicrophoneAudioTrack();
        } catch {
          try { joined.localAudioTrack = await sdk.createMicrophoneAudioTrack(); }
          catch (secondError) { audioError = secondError; }
        }
        const audioReason = audioError ? agoraMediaErrorReason(audioError) : null;
        if (audioReason === 'permessi-camera-microfono-negati') {
          await closeTracks(joined);
          try { await joined.client.leave(); } catch { /* mai entrato davvero */ }
          return fallbackStart(diretta, audioReason);
        }
        if (audioError) mediaIssues.push('audio');
        // Filtro sul flusso (1.4.2): se il conduttore ha scelto un
        // filtro, la traccia video nasce dal canvas filtrato e gli
        // spettatori ricevono il video già filtrato (filterMode
        // «flusso»). Se la traccia personalizzata non è costruibile
        // (SDK o ambiente senza supporto), si pubblica la telecamera
        // normale e il filtro resta solo in anteprima («anteprima»):
        // l'esito viaggia nel risultato, mai nascosto.
        const wantedCss = String(joinOptions.videoFilterCss ?? videoFilterCss ?? '');
        let filtered = null;
        // Con una maschera scelta (1.6.0) la traccia nasce dal
        // canvas anche senza filtro colore: è il solo modo per
        // disegnare l'accessorio DENTRO il flusso pubblicato.
        if ((wantedCss || facePainter) && !joined.asGuest) filtered = await createFilteredVideoTrack(sdk, wantedCss, options);
        let videoError = null;
        // Acquisizione della fotocamera normale in UN punto solo
        // (1.7.4): primo tentativo e ritentativo dopo la sonda
        // passano dalla stessa funzione — e dall'helper HD
        // unico (1.5.3).
        const acquirePlainVideo = async () => {
          // Traccia fotocamera in HD (1.5.3): con ripiego
          // automatico senza encoderConfig se il dispositivo
          // la rifiuta — la chiamata parte comunque.
          const track = await createCameraTrackWithFallback(sdk);
          joined.filterMode = wantedCss ? 'anteprima' : null;
          return track;
        };
        if (filtered) {
          if (facePainter) { try { filtered.setFaceOverlay(facePainter); } catch { /* aggancio fallito: video filtrato senza maschera */ } }
          joined.localVideoTrack = filtered.track;
          joined.filteredSource = filtered;
          joined.filterMode = 'flusso';
        } else {
          try { joined.localVideoTrack = await acquirePlainVideo(); }
          catch (trackError) { videoError = trackError; }
        }
        const videoReason = videoError ? agoraMediaErrorReason(videoError) : null;
        if (videoReason === 'permessi-camera-microfono-negati') {
          try { joined.filteredSource?.stop?.(); } catch { /* non presente */ }
          await closeTracks(joined);
          try { await joined.client.leave(); } catch { /* mai entrato davvero */ }
          return fallbackStart(diretta, videoReason);
        }
        if (videoError) mediaIssues.push('video');
        if (!joined.localAudioTrack && !joined.localVideoTrack) {
          // Nessun dispositivo dall'SDK: sonda diretta e, se la
          // piattaforma i media li concede, UN nuovo tentativo.
          const probe = await probeMediaDevices(options).catch(() => null);
          if (probe === 'ok') {
            mediaIssues.length = 0;
            try { joined.localAudioTrack = await sdk.createMicrophoneAudioTrack(); } catch { mediaIssues.push('audio'); }
            if (!joined.localVideoTrack && !filtered) {
              try { joined.localVideoTrack = await acquirePlainVideo(); }
              catch { mediaIssues.push('video'); }
            }
          }
          if (!joined.localAudioTrack && !joined.localVideoTrack) {
            // Ambiente SENZA cattura (1.7.5): la sonda non si è
            // potuta fare perché getUserMedia non esiste proprio
            // (Chrome su iPhone/WebView): il motivo deve dirlo —
            // «apri in Safari o nell'app» — non il generico
            // «dispositivo non disponibile», che mandava la
            // famiglia a cercare permessi che non c'entrano. MA
            // un motivo CLASSIFICATO dall'SDK (occupato, negato,
            // non sicuro) resta la verità e vince: l'inferenza
            // «senza cattura» scatta solo se dall'SDK non è
            // arrivato niente di più preciso del generico
            // «non disponibili» (che è anche ciò che un ambiente
            // senza API restituisce a valle).
            const sdkReason = (probe && probe !== 'ok') ? probe : (videoReason || audioReason || null);
            const captureMissing = probe === null && !agoraMediaEnvironment(options)
              && (!sdkReason || sdkReason === 'camera-microfono-non-disponibili');
            const reason = captureMissing ? 'browser-senza-cattura' : (sdkReason || 'connessione-agora-non-riuscita');
            await closeTracks(joined);
            try { await joined.client.leave(); } catch { /* mai entrato davvero */ }
            return fallbackStart(diretta, reason);
          }
        }
        joined.mediaIssues = mediaIssues;
        if (joinOptions.localElement && joined.localVideoTrack) {
          try { joined.localVideoTrack.play(joinOptions.localElement, { mirror: true }); videoElements.local = joinOptions.localElement; applyVideoFilter(joinOptions.localElement); } catch { /* anteprima non disponibile */ }
        }
        await client.publish([joined.localAudioTrack, joined.localVideoTrack].filter(Boolean));
      }
      session = joined;
      return { streamId: channel, playbackUrl: null, mode: 'agora', channel, uid: joined.uid, role: joined.asGuest ? 'ospite' : role, videoFilterMode: joined.filterMode, mediaIssues: joined.mediaIssues || [] };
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
      return { channel: session.channel, uid: session.uid, role: session.asGuest ? 'ospite' : session.role, videoFilterMode: session.filterMode, mediaIssues: session.mediaIssues || [], remoteUsers: [...session.remoteUsers.values()] };
    },

    // Stato audio/video per partecipante remoto (1.4.9): per ogni
    // persona nel canale dice se il suo audio è «collegato» (si
    // sente), «in-attesa» (pubblicato ma sottoscrizione o
    // riproduzione non riuscita) o «assente» (non pubblicato).
    // La schermata di chiamata lo mostra: un ramo audio rotto si
    // VEDE, invece di restare un silenzio senza spiegazioni.
    getRemoteMediaState() {
      if (!session) return [];
      return [...session.mediaState.entries()].map(([uid, media]) => ({
        uid,
        audio: !media.audio.published ? 'assente' : (media.audio.subscribed && media.audio.playing ? 'collegato' : 'in-attesa'),
        video: !media.video.published ? 'assente' : (media.video.subscribed ? 'collegato' : 'in-attesa')
      }));
    },

    // Riaggancio dei flussi remoti (1.4.9, video aggiunto in
    // 1.5.3): per ogni persona che l'SDK vede nel canale,
    // sottoscrive (con ritentativi) i flussi pubblicati ma non
    // ancora agganciati e riavvia le riproduzioni audio/video
    // ferme. L'app lo chiama quando riallinea la sessione
    // (griglia di gruppo, giro di controllo della chiamata —
    // dalla 1.5.3 anche per le chiamate uno-a-uno).
    async ensureRemoteMedia() {
      if (!session || !session.client) return { ok: false, reason: 'nessuna-sessione' };
      const sdkUsers = session.client.remoteUsers ? Object.values(session.client.remoteUsers) : [];
      let fixed = 0;
      for (const user of sdkUsers) {
        if (!user) continue;
        session.remoteUsers.set(user?.uid, user);
        const state = mediaStateFor(session, user?.uid);
        if (user.hasAudio) {
          state.audio.published = true;
          if (!state.audio.subscribed) { if (await enqueueSubscribe(session, user, 'audio')) fixed += 1; }
          else if (!state.audio.playing) await playRemoteTrack(session, user, 'audio', state.audio);
        }
        if (user.hasVideo) {
          state.video.published = true;
          if (!state.video.subscribed) { if (await enqueueSubscribe(session, user, 'video')) fixed += 1; }
          // Video sottoscritto ma mai partito (1.5.3): si ritenta
          // la riproduzione, come per l'audio — è il ramo del
          // «video a metà / segnaposto che resta» delle chiamate
          // uno-a-uno.
          else if (!state.video.playing) await playRemoteTrack(session, user, 'video', state.video);
        }
      }
      return { ok: true, fixed };
    },

    // Filtro video corrente (CSS) sugli elementi video di questa
    // sessione: si può cambiare anche a diretta in corso.
    setVideoFilter(css) {
      videoFilterCss = String(css || '');
      applyVideoFilter(videoElements.local);
      applyVideoFilter(videoElements.remote);
      // Se la traccia pubblicata è quella filtrata da canvas, il
      // cambio è immediato anche nel flusso degli spettatori.
      if (session?.filteredSource) session.filteredSource.setFilter(videoFilterCss);
      return true;
    },

    getVideoFilter() { return videoFilterCss; },

    // Modo reale del filtro nella sessione corrente: «flusso» se la
    // traccia pubblicata è il canvas filtrato (gli spettatori
    // ricevono il video filtrato), «anteprima» se il filtro è solo
    // sul rendering di questo dispositivo, null senza sessione o
    // senza filtro.
    getVideoFilterMode() {
      if (!session) return null;
      return session.filterMode || null;
    },

    // Applica il filtro AL FLUSSO PUBBLICATO (1.4.2): con sessione
    // da conduttore attiva, accende/spegne/cambia la traccia
    // filtrata da canvas ripubblicandola nel canale. Esito sempre
    // dichiarato: { applied, mode } con mode «flusso» (filtro nel
    // video degli spettatori), «anteprima» (resta solo locale) o
    // null (nessun filtro / nessuna sessione da conduttore).
    async applyStreamFilter(css) {
      const nextCss = String(css || '');
      videoFilterCss = nextCss;
      applyVideoFilter(videoElements.local);
      applyVideoFilter(videoElements.remote);
      if (!session || session.role !== 'host' || session.asGuest) {
        return { applied: false, mode: session ? 'anteprima' : null };
      }
      if (session.filteredSource) {
        if (nextCss) {
          session.filteredSource.setFilter(nextCss);
          session.filterMode = 'flusso';
          return { applied: true, mode: 'flusso' };
        }
        // Maschera attiva (1.6.0): il canvas resta vivo anche
        // senza filtro colore, altrimenti la maschera sparirebbe
        // insieme alla traccia filtrata.
        if (facePainter) {
          session.filteredSource.setFilter('');
          session.filterMode = 'flusso';
          return { applied: true, mode: 'flusso' };
        }
        const switched = await switchPublishedVideoTrack(false, '');
        return switched ? { applied: true, mode: null } : { applied: false, mode: 'flusso' };
      }
      if (!nextCss) { session.filterMode = null; return { applied: true, mode: null }; }
      const switched = await switchPublishedVideoTrack(true, nextCss);
      if (switched) return { applied: true, mode: 'flusso' };
      session.filterMode = 'anteprima';
      return { applied: false, mode: 'anteprima' };
    },

    // Maschere sul viso (1.6.0): l'accessorio si disegna nel
    // canvas della traccia filtrata, quindi DENTRO il flusso che
    // gli altri ricevono. Esiti dichiarati: «flusso» = attiva nel
    // video pubblicato; «in-attesa» = scelta salvata, si attiva
    // alla prossima sessione da conduttore; «non-supportato» =
    // questo dispositivo non offre il tracciamento del viso
    // (né FaceDetector né pico.js): restano i filtri colore;
    // «non-disponibile» = la traccia da canvas non è costruibile
    // su questo dispositivo.
    async setFaceEffect(effectId) {
      const effect = faceEffectById(effectId);
      if (effect.id === 'nessuno') {
        faceEffectId = 'nessuno';
        facePainter = null;
        try { session?.filteredSource?.setFaceOverlay(null); } catch { /* nessuna traccia filtrata */ }
        return { applied: true, mode: 'off' };
      }
      if (!isFaceTrackingSupported(globalThis)) return { applied: false, mode: 'non-supportato' };
      faceEffectId = effect.id;
      facePainter = buildFacePainter();
      if (!facePainter) return { applied: false, mode: 'non-supportato' };
      if (!session || session.role !== 'host' || session.asGuest) return { applied: false, mode: 'in-attesa' };
      if (session.filteredSource) {
        try { session.filteredSource.setFaceOverlay(facePainter); } catch { /* aggancio fallito */ return { applied: false, mode: 'non-disponibile' }; }
        session.filterMode = 'flusso';
        return { applied: true, mode: 'flusso' };
      }
      const switched = await switchPublishedVideoTrack(true, videoFilterCss);
      if (switched && session.filteredSource) {
        session.filterMode = 'flusso';
        return { applied: true, mode: 'flusso' };
      }
      return { applied: false, mode: 'non-disponibile' };
    },

    getFaceEffect() {
      return { id: faceEffectId, trackingSupported: isFaceTrackingSupported(globalThis) };
    },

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

    // Giro della fotocamera (rifatto in 1.5.3, videochiamate e
    // dirette): anteriore ↔ posteriore. La versione 1.5.1 (cambio
    // device sulla stessa traccia o ricreazione con facingMode)
    // sui test finti riusciva ma sul telefono vero di Ivan NON
    // cambiava fotocamera («No gira telecamera. Non fa.»). Ora:
    //  - le fotocamere si elencano con enumerateDevices (ripiego
    //    sdk.getCameras), che dà il deviceId ESATTO di ognuna;
    //  - il bersaglio è la fotocamera col verso opposto, decisa
    //    dalle etichette (front/back/anteriore/posteriore) e, a
    //    parità, dal deviceId diverso da quello della traccia
    //    corrente;
    //  - la traccia nuova nasce con createCameraVideoTrack({
    //    cameraId }) sul deviceId esatto (con la traccia filtrata
    //    attiva: sorgente canvas vincolata allo stesso deviceId)
    //    e sostituisce la pubblicata;
    //  - DOPO il cambio si verifica che la traccia attiva abbia
    //    deviceId o etichetta DIVERSI da prima: se sono identici
    //    il giro è dichiarato FALLITO ({ ok: false }), mai
    //    «Fotocamera posteriore attiva» a vuoto. Se l'identità
    //    non è leggibile né prima né dopo, l'esito è ok con
    //    via 'device-non-verificato' dichiarato nel risultato.
    // Esito sempre dichiarato: { ok, facing }.
    getCameraFacing() { return cameraFacing; },

    async switchCamera() {
      if (!session || session.role !== 'host' || !session.sdk) return { ok: false, facing: cameraFacing };
      const cameras = await listCameras();
      if (cameras.length < 2) return { ok: false, facing: cameraFacing };
      const before = currentCameraInfo();
      const wanted = cameraFacing === 'user' ? 'environment' : 'user';
      let target = cameras.find(c => cameraKindFromLabel(c.label) === wanted) || null;
      if (target && before.deviceId && target.deviceId === before.deviceId) target = null;
      if (!target) {
        target = cameras.find(c => (before.deviceId ? c.deviceId !== before.deviceId : (before.label ? c.label !== before.label : true))) || null;
      }
      if (!target) return { ok: false, facing: cameraFacing };

      // STRADA 1 (novità 1.7.1, punto 3): cambio di dispositivo
      // SULLA STESSA TRACCIA (setDevice dell'SDK Agora). È la
      // strada che sui telefoni veri funziona: non apre una
      // seconda fotocamera mentre la prima è ancora occupata
      // e non stacca/riattacca la pubblicazione. La 1.5.3
      // ricreava la traccia nuova PRIMA di chiudere la vecchia:
      // su molte WebView Android la seconda fotocamera non si
      // apre (o il sistema restituisce di nuovo quella
      // predefinita) e il giro falliva in silenzio anche con
      // deviceId esatto. Vale solo senza traccia filtrata: col
      // canvas di mezzo il dispositivo sta nella sorgente, non
      // nella traccia pubblicata.
      if (!session.filteredSource && session.localVideoTrack
        && typeof session.localVideoTrack.setDevice === 'function') {
        try {
          await session.localVideoTrack.setDevice(target.deviceId);
          const verdict = cameraSwitchVerdict(before, currentCameraInfo());
          if (verdict === 'cambiata') {
            cameraFacing = cameraKindFromLabel(target.label) || wanted;
            return { ok: true, facing: cameraFacing, via: 'setDevice' };
          }
          if (verdict === 'non-verificabile') {
            cameraFacing = cameraKindFromLabel(target.label) || wanted;
            return { ok: true, facing: cameraFacing, via: 'setDevice-non-verificato' };
          }
          // 'uguale': il cambio in posto non ha girato davvero
          // — si cade nella strada 2 senza dichiarare successo.
        } catch { /* setDevice rifiutato: strada 2 */ }
      }

      // STRADA 2 (1.7.1): ricreazione con RILASCIO ANTICIPATO.
      // Prima si spubblica e si CHIUDE la traccia vecchia
      // (la fotocamera si libera), POI nasce la traccia nuova
      // sul deviceId esatto e si pubblica. Se la creazione
      // fallisce, si rimette in onda una traccia sulla
      // fotocamera di prima: la chiamata non resta senza video.
      const current = session;
      const oldTrack = current.localVideoTrack;
      const oldFiltered = current.filteredSource;
      const oldDeviceId = before.deviceId || '';
      try { if (oldTrack) await current.client.unpublish([oldTrack]); } catch { /* non era pubblicata */ }
      try { oldFiltered?.stop?.(); } catch { /* già fermata */ }
      if (oldTrack) {
        try { oldTrack.stop?.(); } catch { /* già ferma */ }
        try { oldTrack.close?.(); } catch { /* già chiusa */ }
      }
      current.localVideoTrack = null;
      current.filteredSource = null;
      let newTrack = null;
      let newFiltered = null;
      try {
        if (oldFiltered) {
          newFiltered = await createFilteredVideoTrack(current.sdk, videoFilterCss, options, '', target.deviceId);
          if (!newFiltered) throw new Error('traccia-filtrata-non-costruita');
          newTrack = newFiltered.track;
        } else {
          // HD (1.5.3): encoderConfig insieme al cameraId
          // esatto; il ripiego toglie solo la HD, mai il
          // deviceId — il giro fotocamera non si rompe.
          newTrack = await createCameraTrackWithFallback(current.sdk, { cameraId: target.deviceId });
        }
      } catch { newTrack = null; newFiltered = null; }
      if (!newTrack) {
        // Ripristino: una traccia sulla fotocamera precedente,
        // così la sessione resta viva e il giro è dichiarato
        // fallito, mai un video nero spacciato per successo.
        try {
          let restored = null;
          let restoredFiltered = null;
          if (oldFiltered) {
            restoredFiltered = await createFilteredVideoTrack(current.sdk, videoFilterCss, options, '', oldDeviceId);
            restored = restoredFiltered?.track || null;
          }
          if (!restored) restored = await createCameraTrackWithFallback(current.sdk, oldDeviceId ? { cameraId: oldDeviceId } : {});
          if (restored) {
            await current.client.publish([restored]);
            current.localVideoTrack = restored;
            current.filteredSource = restoredFiltered;
            if (restoredFiltered && facePainter) { try { restoredFiltered.setFaceOverlay(facePainter); } catch { /* canvas senza aggancio */ } }
            if (videoElements.local) { try { restored.play(videoElements.local, { mirror: true }); applyVideoFilter(videoElements.local); } catch { /* anteprima non disponibile */ } }
          }
        } catch { /* ripristino fallito: la sessione resta senza video locale, l'esito è comunque fallito */ }
        return { ok: false, facing: cameraFacing };
      }
      try {
        await current.client.publish([newTrack]);
      } catch {
        try { newFiltered?.stop?.(); } catch { /* già fermata */ }
        try { newTrack.stop?.(); } catch { /* già ferma */ }
        try { newTrack.close?.(); } catch { /* già chiusa */ }
        return { ok: false, facing: cameraFacing };
      }
      current.localVideoTrack = newTrack;
      current.filteredSource = newFiltered;
      if (newFiltered) {
        current.filterMode = 'flusso';
        if (facePainter) { try { newFiltered.setFaceOverlay(facePainter); } catch { /* canvas senza aggancio: video normale */ } }
      }
      if (videoElements.local) {
        try { newTrack.play(videoElements.local, { mirror: true }); applyVideoFilter(videoElements.local); } catch { /* anteprima non disponibile */ }
      }
      const verdict = cameraSwitchVerdict(before, currentCameraInfo());
      if (verdict === 'uguale') return { ok: false, facing: cameraFacing };
      cameraFacing = cameraKindFromLabel(target.label) || wanted;
      return { ok: true, facing: cameraFacing, via: verdict === 'cambiata' ? 'device' : 'device-non-verificato' };
    },

    // Mostra (o rimostra) l'anteprima della telecamera del
    // conduttore nell'elemento dato, col filtro corrente applicato.
    // Fit «contain» e specchio (1.7.3): come il video remoto
    // (playRemoteTrack) l'anteprima si vede INTERA, senza il
    // ritaglio «cover» che ingigantiva il volto su schermi di
    // proporzioni diverse; lo specchio è solo sulla VISTA di sé
    // (come WhatsApp/Facebook), il flusso pubblicato resta
    // dritto per gli spettatori.
    playLocalPreview(element) {
      if (!session?.localVideoTrack || !element) return false;
      try {
        // «cover» (1.7.8, punto 8): l'anteprima del conduttore
        // riempie TUTTO il palco bordo a bordo. Col «contain» il
        // quadro restava piccolo con la parte nera ai lati —
        // «il quadro deve essere intero» (prova reale 1.7.7).
        session.localVideoTrack.play(element, { fit: 'cover', mirror: true });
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

    // Ospite in diretta (1.4.2): entra nello STESSO canale del
    // conduttore col ruolo broadcaster di Agora (pubblica
    // microfono e telecamera come lui) ma con la propria sessione:
    // quando esce (stop), esce solo lui e la diretta del conduttore
    // continua. L'uid è quello dell'ospite (joinOptions.uid).
    async joinAsGuest(diretta, joinOptions = {}) {
      return joinSession(diretta, { ...joinOptions, role: 'host', asGuest: true });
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

    // Filtro sul FLUSSO pubblicato (1.4.2): inoltrato al provider,
    // che ripubblica la traccia filtrata da canvas; l'esito
    // dichiarato ({ applied, mode }) arriva alla schermata.
    async applyStreamFilter(css) {
      return typeof provider.applyStreamFilter === 'function'
        ? provider.applyStreamFilter(css)
        : { applied: false, mode: null };
    },

    // Maschera sul viso (1.6.0): inoltrata al provider, stesso
    // canale dei filtri; l'esito dichiarato arriva alla schermata.
    async applyFaceEffect(effectId) {
      return typeof provider.setFaceEffect === 'function'
        ? provider.setFaceEffect(effectId)
        : { applied: false, mode: 'non-supportato' };
    },

    getFaceEffect() {
      return typeof provider.getFaceEffect === 'function' ? provider.getFaceEffect() : { id: 'nessuno', trackingSupported: false };
    },

    getVideoFilterMode() {
      return typeof provider.getVideoFilterMode === 'function' ? provider.getVideoFilterMode() : null;
    },

    // Il conduttore dichiara il filtro attivo sul documento della
    // diretta: gli spettatori lo leggono (e sanno che il video che
    // ricevono è già filtrato, senza riapplicarlo sul loro schermo).
    setLiveVideoFilter(liveId, hostId, filterId, mode) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (String(live.hostId) !== String(hostId || '')) return { ok: false, errors: ['Solo il conduttore può cambiare il filtro della diretta.'] };
      const preset = liveVideoFilter(filterId);
      return dataStore.update('lives', liveId, { videoFilterId: preset.id, videoFilterMode: mode === 'flusso' ? 'flusso' : (mode === 'anteprima' ? 'anteprima' : null) });
    },

    playLocalPreview(element) {
      return typeof provider.playLocalPreview === 'function' ? provider.playLocalPreview(element) : false;
    },

    async startLive(input, joinOptions = {}) {
      const errors = validateLive(input);
      if (errors.length) return { ok: false, errors };
      const visibility = LIVE_VISIBILITIES.includes(input.visibility) ? input.visibility : 'pubblica';
      const invitedIds = sanitizeLiveIdList(input.invitedIds);
      const inserted = dataStore.insert('lives', {
        title: liveTitleOrDefault(input),
        hostId: String(input.hostId || 'locale'),
        hostName: String(input.hostName).trim(),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        state: 'programmata',
        isSaleLive: input.isSaleLive === true,
        showcaseProductId: '',
        // Dirette private (1.4.2): visibilità e invitati viaggiano
        // sul documento; gli elenchi filtrano con liveVisibleTo.
        visibility,
        invitedIds,
        // Ospiti in diretta (1.4.2): inviti e ospiti in onda.
        guestInvites: [],
        guestIds: [],
        onAirGuestIds: [],
        // Match in diretta (1.4.8): null finché il conduttore non
        // sfida un ospite in onda; poi oggetto di sanitizeMatch.
        match: null,
        videoFilterId: 'nessuno',
        // Replay delle dirette (1.5.6): scelta del conduttore e
        // stato della registrazione cloud (li aggiorna solo il
        // servizio replay, src/replay.js).
        recordLive: input.recordLive === true,
        recordingStatus: input.recordLive === true ? 'in-attesa' : 'non-attiva',
        recordingResourceId: null,
        recordingSid: null,
        recordingUid: null,
        recordingUrl: null,
        recordingVideoId: null,
        recordingMomentId: null,
        recordingError: null,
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
      // Diretta PRIVATA: la notifica va SOLO agli invitati, mai a
      // tutti i seguaci (la diretta non deve trapelare).
      const followers = dataStore.query('follows', f => f.followedId === live.hostId);
      const recipients = live.visibility === 'privata'
        ? [...new Set(live.invitedIds || [])].map(userId => ({ followerId: userId }))
        : followers;
      for (const follow of recipients) {
        dataStore.insert('notifications', {
          userId: follow.followerId,
          type: 'collega-in-diretta',
          liveId: live.id,
          hostId: live.hostId,
          hostName: live.hostName,
          text: live.visibility === 'privata'
            ? `${live.hostName} ti ha invitato alla sua diretta privata: «${live.title}».`
            : `${live.hostName} è in diretta ora: «${live.title}».`,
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
      return { ok: true, errors: [], item: live, notificationsSent: recipients.length, streamMode: live.streamMode, streamFallback: stream.fallback || null, mediaIssues: stream.mediaIssues || [] };
    },

    async endLive(liveId) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      // Chiusura garantita (1.7.1, punto 4): il provider si
      // ferma SEMPRE, anche se il documento risulta già
      // concluso (doppio tocco su Termina, giro di pulizia):
      // prima un «non è in corso» faceva uscire senza toccare
      // la sessione e la fotocamera restava accesa. E se lo
      // stop lancia, il documento si chiude comunque: mai una
      // diretta data per finita con la camera ancora viva.
      let stopError = null;
      try { await provider.stop(live); } catch (error) { stopError = error; }
      if (live.state !== 'in-diretta') {
        // Il provider è stato fermato comunque (punto 4), ma
        // chiudere due volte resta un esito negativo, come da
        // contratto storico del servizio.
        return stopError
          ? { ok: false, errors: ['Chiusura del video non riuscita: riprova.'] }
          : { ok: false, errors: ['La diretta non è in corso.'], item: live, alreadyEnded: true };
      }
      const updated = dataStore.update('lives', liveId, { state: 'conclusa', endedAt: new Date().toISOString() });
      if (!updated.ok) return updated;
      return stopError
        ? { ok: false, errors: ['Diretta conclusa, ma la chiusura del video ha dato errore: controlla che la fotocamera sia spenta.'], item: updated.item }
        : { ok: true, errors: [], item: updated.item };
    },

    getLive(liveId) {
      return dataStore.getById('lives', liveId);
    },

    // Battito del conduttore (1.7.8, punto 1): specchio locale
    // del metodo cloud in src/firebase.js — riscrive «updatedAt»
    // sulla diretta in corso, solo per il conduttore, così il
    // filtro anti-residui degli elenchi (isLiveStale, 6 ore) non
    // nasconde mai una diretta lunga ma viva.
    async touchLive(liveId, hostId) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (String(live.hostId) !== String(hostId || '')) return { ok: false, errors: ['Solo il conduttore può tenere viva la sua diretta.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['La diretta non è in corso.'] };
      return dataStore.update('lives', liveId, { updatedAt: new Date().toISOString() });
    },

    // Lo SPETTATORE entra nel canale video come pubblico
    // (release 1.4.8 — buco trovato nella verifica dirette
    // TikTok): il provider Agora aveva già joinAsViewer (ruolo
    // audience, il video del conduttore si aggancia a
    // joinOptions.remoteElement), ma il SERVIZIO non lo esponeva
    // e la schermata non lo chiamava mai: chi guardava una
    // diretta vedeva il palco VUOTO, a meno di essere conduttore
    // o ospite in onda. Ora la visione è un ingresso vero; se il
    // provider ripiega (Agora non configurato, token mancante,
    // SDK non raggiungibile) l'esito dichiara il motivo
    // (streamFallback) e la schermata lo mostra, mai un palco
    // vuoto senza spiegazioni.
    async watchLive(liveId, user, joinOptions = {}) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['La diretta non è in corso.'] };
      if (String(live.hostId) === String(user?.id || '')) return { ok: false, errors: ['Sei il conduttore: il tuo video è già sul palco.'] };
      if (typeof provider.joinAsViewer !== 'function') return { ok: false, errors: ['Il servizio video non supporta la visione delle dirette.'] };
      const stream = await provider.joinAsViewer(live, { ...joinOptions, uid: user?.id, videoFit: 'cover' });
      if (stream?.fallback) {
        return { ok: false, errors: ['Il video della diretta non è partito su questo dispositivo.'], streamFallback: stream.fallback, streamMode: stream.mode || provider.name };
      }
      return { ok: true, errors: [], item: live, streamMode: stream?.mode || provider.name, role: 'spettatore' };
    },

    // Lo spettatore smette di guardare: chiude la SUA sessione di
    // visione (il provider lascia il canale); la diretta del
    // conduttore non viene toccata.
    async stopWatchingLive() {
      try { await provider.stop(); } catch { /* sessione già chiusa */ }
      return { ok: true, errors: [] };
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

    // Elenco dirette VISIBILI a un utente (1.4.2): le private
    // compaiono solo al conduttore e agli invitati. Le schermate
    // usano questa, non listLives, per non far trapelare le private.
    // Deduplicate per id (1.4.3): mai la stessa diretta due volte.
    listLivesFor(userId, stateFilter) {
      const items = dedupeById(dataStore.list('lives').filter(live => liveVisibleTo(live, userId) && !isLiveStale(live)));
      return stateFilter ? items.filter(live => live.state === stateFilter) : items;
    },

    // --- Ospiti in diretta (1.4.2) --------------------------------
    // Il conduttore invita uno spettatore a trasmettere con lui:
    // invito sul documento della diretta + notifica all'invitato.
    async inviteLiveGuest(liveId, host, guest) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['Gli ospiti si invitano solo durante la diretta.'] };
      if (String(live.hostId) !== String(host?.id || '')) return { ok: false, errors: ['Solo il conduttore può invitare ospiti.'] };
      const guestId = String(guest?.id || '');
      if (!guestId) return { ok: false, errors: ['Manca lo spettatore da invitare.'] };
      if (guestId === String(live.hostId)) return { ok: false, errors: ['Il conduttore è già in onda: non serve invitarlo.'] };
      const invites = Array.isArray(live.guestInvites) ? [...live.guestInvites] : [];
      const existing = invites.find(g => String(g.userId) === guestId);
      const now = new Date().toISOString();
      if (existing && (existing.status === 'invitato' || existing.status === 'accettato' || existing.status === 'in-onda')) {
        return { ok: true, errors: [], item: live, alreadyInvited: true };
      }
      const record = { userId: guestId, userName: String(guest?.name || ''), status: 'invitato', invitedAt: now, respondedAt: null };
      const next = existing ? invites.map(g => (String(g.userId) === guestId ? record : g)) : [...invites, record];
      const updated = dataStore.update('lives', liveId, { guestInvites: next, guestIds: [...new Set([...(live.guestIds || []), guestId])] });
      dataStore.insert('notifications', {
        userId: guestId,
        type: 'invito-ospite-diretta',
        liveId: live.id,
        hostId: live.hostId,
        hostName: live.hostName,
        text: `${live.hostName} ti invita a trasmettere con lui nella diretta «${live.title}».`,
        read: false
      });
      if (pushSender) {
        try {
          await pushSender({
            userId: guestId,
            title: 'Mani nel Mondo — invito in diretta',
            body: `${live.hostName} ti invita a trasmettere con lui: «${live.title}».`,
            data: { type: 'invito-ospite-diretta', liveId: live.id }
          });
        } catch { /* push mancata: la notifica in app resta */ }
      }
      return { ok: true, errors: [], item: updated.item };
    },

    // Lo SPETTATORE chiede di entrare in diretta (release 1.4.8,
    // stile TikTok): crea il suo record ospite con stato
    // «richiesta» sul documento della diretta e avvisa il
    // conduttore (notifica in app + push best-effort). Le regole
    // Firestore pubblicate permettono già a ogni iscritto di
    // aggiornare SOLO i campi ospiti (guestInvites, guestIds,
    // onAirGuestIds) dei documenti lives: nessuna modifica alle
    // regole. Il conduttore risponde con respondLiveGuestRequest:
    // accettata → stato «accettato» e lo spettatore va in onda
    // con joinLiveGuest, come un invitato.
    async requestLiveGuest(liveId, user) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['Puoi chiedere di entrare solo durante la diretta.'] };
      const userId = String(user?.id || '');
      if (!userId) return { ok: false, errors: ['Manca il tuo account per la richiesta.'] };
      if (userId === String(live.hostId)) return { ok: false, errors: ['Sei il conduttore di questa diretta: sei già in onda.'] };
      const invites = Array.isArray(live.guestInvites) ? [...live.guestInvites] : [];
      const existing = invites.find(g => String(g.userId) === userId);
      if (existing && ['invitato', 'accettato', 'in-onda', 'richiesta'].includes(existing.status)) {
        return { ok: true, errors: [], item: live, alreadyStatus: existing.status };
      }
      const now = new Date().toISOString();
      const record = { userId, userName: String(user?.name || ''), status: 'richiesta', invitedAt: now, requestedAt: now, respondedAt: null };
      const next = existing ? invites.map(g => (String(g.userId) === userId ? record : g)) : [...invites, record];
      const updated = dataStore.update('lives', liveId, { guestInvites: next, guestIds: [...new Set([...(live.guestIds || []), userId])] });
      dataStore.insert('notifications', {
        userId: live.hostId,
        type: 'richiesta-ospite-diretta',
        liveId: live.id,
        hostId: live.hostId,
        hostName: live.hostName,
        text: `${record.userName || 'Uno spettatore'} chiede di entrare in diretta con te in «${live.title}»: apri la diretta per accettare o rifiutare.`,
        read: false
      });
      if (pushSender) {
        try {
          await pushSender({
            userId: live.hostId,
            title: 'Mani nel Mondo — richiesta ospite',
            body: `${record.userName || 'Uno spettatore'} chiede di entrare nella tua diretta «${live.title}».`,
            data: { type: 'richiesta-ospite-diretta', liveId: live.id }
          });
        } catch { /* push mancata: la notifica in app resta */ }
      }
      return { ok: true, errors: [], item: updated.item };
    },

    // Il conduttore risponde a una RICHIESTA di uno spettatore:
    // accetta → lo spettatore diventa ospite «accettato» (può
    // andare in onda con joinLiveGuest) e riceve la notifica;
    // rifiuta → stato «rifiutato», la richiesta è chiusa (lo
    // spettatore può chiederla di nuovo più avanti).
    async respondLiveGuestRequest(liveId, hostId, userId, accept) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (String(live.hostId) !== String(hostId || '')) return { ok: false, errors: ['Solo il conduttore può rispondere alle richieste.'] };
      const invite = liveGuestInvite(live, userId);
      if (!invite) return { ok: false, errors: ['Nessuna richiesta da questo spettatore.'] };
      if (invite.status !== 'richiesta') return { ok: false, errors: ['Hai già risposto a questa richiesta.'] };
      const now = new Date().toISOString();
      const next = (live.guestInvites || []).map(g => String(g.userId) === String(userId)
        ? { ...g, status: accept ? 'accettato' : 'rifiutato', respondedAt: now }
        : g);
      const updated = dataStore.update('lives', liveId, { guestInvites: next });
      dataStore.insert('notifications', {
        userId: String(userId),
        type: 'risposta-richiesta-ospite',
        liveId: live.id,
        hostId: live.hostId,
        hostName: live.hostName,
        text: accept
          ? `${live.hostName} ha accettato la tua richiesta: apri la diretta «${live.title}» e tocca «Vai in onda come ospite».`
          : `${live.hostName} non ha accettato la tua richiesta di entrare in diretta in «${live.title}».`,
        read: false
      });
      if (pushSender) {
        try {
          await pushSender({
            userId: String(userId),
            title: 'Mani nel Mondo — richiesta ospite',
            body: accept
              ? `${live.hostName} ha accettato la tua richiesta: puoi entrare in diretta.`
              : `${live.hostName} non ha accettato la tua richiesta di entrare in diretta.`,
            data: { type: 'risposta-richiesta-ospite', liveId: live.id }
          });
        } catch { /* push mancata: la notifica in app resta */ }
      }
      return { ok: true, errors: [], item: updated.item };
    },

    // L'invitato accetta o rifiuta. Da «accettato» può andare in
    // onda con joinLiveGuest; da «rifiutato» l'invito è chiuso (il
    // conduttore può invitarlo di nuovo).
    respondLiveGuestInvite(liveId, userId, accept) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      const invite = liveGuestInvite(live, userId);
      if (!invite) return { ok: false, errors: ['Nessun invito per te in questa diretta.'] };
      if (invite.status !== 'invitato') return { ok: false, errors: ['Hai già risposto a questo invito.'] };
      const now = new Date().toISOString();
      const next = (live.guestInvites || []).map(g => String(g.userId) === String(userId)
        ? { ...g, status: accept ? 'accettato' : 'rifiutato', respondedAt: now }
        : g);
      return dataStore.update('lives', liveId, { guestInvites: next });
    },

    // L'ospite che ha accettato va in onda: il suo provider entra
    // nel canale Agora col ruolo broadcaster (sessione propria).
    async joinLiveGuest(liveId, user, joinOptions = {}) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['La diretta non è in corso.'] };
      const invite = liveGuestInvite(live, user?.id);
      if (!invite) return { ok: false, errors: ['Non sei stato invitato come ospite in questa diretta.'] };
      if (invite.status !== 'accettato' && invite.status !== 'uscito' && invite.status !== 'in-onda') {
        return { ok: false, errors: ['Prima accetta l’invito del conduttore.'] };
      }
      if (typeof provider.joinAsGuest !== 'function') return { ok: false, errors: ['Il servizio video non supporta gli ospiti in diretta.'] };
      const stream = await provider.joinAsGuest(live, { ...joinOptions, uid: user.id });
      if (stream?.fallback) return { ok: false, errors: ['Il video non è partito: riprova tra poco.'], streamFallback: stream.fallback };
      const next = (live.guestInvites || []).map(g => String(g.userId) === String(user.id) ? { ...g, status: 'in-onda' } : g);
      const onAir = [...new Set([...(live.onAirGuestIds || []), String(user.id)])];
      const updated = dataStore.update('lives', liveId, { guestInvites: next, onAirGuestIds: onAir });
      return { ok: true, errors: [], item: updated.item, streamMode: stream?.mode || provider.name, role: 'ospite' };
    },

    // L'ospite esce da solo: la SUA sessione video si chiude, la
    // diretta del conduttore RESTA in corso.
    async leaveLiveGuest(liveId, userId, leaveOptions = {}) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      const invite = liveGuestInvite(live, userId);
      if (!invite) return { ok: false, errors: ['Non sei ospite di questa diretta.'] };
      if (leaveOptions.leaveStream !== false) {
        try { await provider.stop(live); } catch { /* sessione già chiusa */ }
      }
      const next = (live.guestInvites || []).map(g => String(g.userId) === String(userId) ? { ...g, status: 'uscito' } : g);
      const onAir = (live.onAirGuestIds || []).filter(id => String(id) !== String(userId));
      const updated = dataStore.update('lives', liveId, { guestInvites: next, onAirGuestIds: onAir });
      return { ok: true, errors: [], item: updated.item };
    },

    // Il conduttore rimuove un ospite (invitato o in onda).
    removeLiveGuest(liveId, hostId, userId) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (String(live.hostId) !== String(hostId || '')) return { ok: false, errors: ['Solo il conduttore può rimuovere un ospite.'] };
      if (!liveGuestInvite(live, userId)) return { ok: false, errors: ['Ospite non trovato in questa diretta.'] };
      const next = (live.guestInvites || []).map(g => String(g.userId) === String(userId) ? { ...g, status: 'rimosso' } : g);
      const onAir = (live.onAirGuestIds || []).filter(id => String(id) !== String(userId));
      return dataStore.update('lives', liveId, { guestInvites: next, onAirGuestIds: onAir, guestIds: (live.guestIds || []).filter(id => String(id) !== String(userId)) });
    },

    listLiveGuests(liveId) {
      const live = dataStore.getById('lives', liveId);
      return live && Array.isArray(live.guestInvites) ? live.guestInvites : [];
    },

    // Dirette in corso dove l'utente ha un invito ospite in attesa:
    // la schermata le usa per mostrare l'invito da accett/rifiutare.
    liveGuestInvitesFor(userId) {
      return dataStore.query('lives', live => live.state === 'in-diretta'
        && (live.guestInvites || []).some(g => String(g.userId) === String(userId || '') && g.status === 'invitato'));
    },

    // Richieste ospite in attesa sulle dirette CONDOTTE
    // dall'utente (release 1.4.8): la schermata del conduttore le
    // elenca con Accetta/Rifiuta.
    liveGuestRequestsFor(hostId) {
      return dataStore.query('lives', live => live.state === 'in-diretta'
        && String(live.hostId) === String(hostId || '')
        && (live.guestInvites || []).some(g => g.status === 'richiesta'));
    },

    // --- Reazioni condivise (1.4.2) -------------------------------
    // La reazione è un evento nella collezione condivisa
    // «messages» (kind «reazione-diretta», testo = simbolo): tutti
    // i dispositivi la leggono e il contatore è la somma degli
    // eventi, uguale per conduttore e spettatori.
    addLiveReaction(liveId, input) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['Le reazioni sono aperte solo durante la diretta.'] };
      const kind = liveReactionKind(input?.kind);
      if (!kind) return { ok: false, errors: ['Reazione non valida.'] };
      return dataStore.insert('messages', {
        fromId: String(input?.fromId || 'locale'),
        authorName: String(input?.authorName || ''),
        text: kind.icon,
        reaction: kind.id,
        liveId,
        kind: 'reazione-diretta'
      });
    },

    listLiveReactions(liveId) {
      return dataStore.query('messages', message => message.liveId === liveId && message.kind === 'reazione-diretta')
        .slice()
        .reverse()
        .sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    },

    liveReactionCounts(liveId) {
      return liveReactionCounts(this.listLiveReactions(liveId));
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
      // Solo i commenti veri: sottotitoli e REAZIONI (1.4.2)
      // viaggiano nella stessa collezione con kind dedicati e NON
      // devono comparire tra i commenti.
      return dataStore.query('messages', message => message.liveId === liveId && message.kind === 'commento-diretta')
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
    },

    // --- Match in diretta (1.4.8) ---------------------------------
    // Il conduttore sfida un ospite IN ONDA (meccanismo ospiti):
    // il match dura MATCH_DURATION_SECONDS e vive sul documento
    // della diretta. I punti NON si scrivono sul documento: si
    // calcolano dagli eventi condivisi (regali della diretta +
    // like del match), così ogni dispositivo vede gli stessi
    // numeri in tempo reale e nessuno può gonfiare il proprio
    // punteggio scrivendolo da sé.

    startMatch(liveId, host, rival) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['Il match si avvia solo durante la diretta.'] };
      if (String(live.hostId) !== String(host?.id || '')) return { ok: false, errors: ['Solo il conduttore può avviare un match.'] };
      const rivalId = String(rival?.id || '');
      if (!rivalId) return { ok: false, errors: ['Manca il rivale del match.'] };
      if (rivalId === String(live.hostId)) return { ok: false, errors: ['Non puoi sfidare te stesso.'] };
      const current = sanitizeMatch(live.match);
      if (current && current.state === 'in-corso') return { ok: false, errors: ['C’è già un match in corso in questa diretta.'] };
      const invite = liveGuestInvite(live, rivalId);
      const onAir = (Array.isArray(live.onAirGuestIds) ? live.onAirGuestIds : []).map(String).includes(rivalId) || invite?.status === 'in-onda';
      if (!onAir) return { ok: false, errors: ['Il rivale deve essere in onda con te: prima deve entrare come ospite in diretta.'] };
      const now = new Date();
      const match = {
        hostId: String(live.hostId),
        hostName: String(live.hostName || ''),
        rivalId,
        rivalName: String(rival?.name || invite?.userName || ''),
        startedAt: now.toISOString(),
        endsAt: new Date(now.getTime() + MATCH_DURATION_SECONDS * 1000).toISOString(),
        state: 'in-corso',
        winnerId: null,
        finalScores: null,
        finishedAt: null
      };
      const updated = dataStore.update('lives', liveId, { match });
      if (!updated.ok) return updated;
      dataStore.insert('notifications', {
        userId: rivalId,
        type: 'match-diretta',
        liveId: live.id,
        hostId: live.hostId,
        hostName: live.hostName,
        text: `${live.hostName} ti ha sfidato in un match in diretta da ${MATCH_DURATION_SECONDS / 60} minuti: il pubblico decide con regali e like!`,
        read: false
      });
      return { ok: true, errors: [], item: updated.item, match };
    },

    // Like del match: evento condiviso (messages, kind
    // «like-match», targetId = parte sostenuta), 1 punto.
    sendMatchLike(liveId, input) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['I like del match sono aperti solo durante la diretta.'] };
      const match = sanitizeMatch(live.match);
      if (!match || match.state !== 'in-corso') return { ok: false, errors: ['Nessun match in corso in questa diretta.'] };
      if (Date.now() > Date.parse(match.endsAt)) return { ok: false, errors: ['Il match è finito: i like non contano più.'] };
      const targetId = String(input?.targetId || '');
      if (targetId !== match.hostId && targetId !== match.rivalId) return { ok: false, errors: ['Parte del match non valida.'] };
      const fromId = String(input?.fromId || '');
      if (!fromId) return { ok: false, errors: ['Manca il tuo account per il like.'] };
      if (fromId === targetId) return { ok: false, errors: ['Non puoi mettere like a te stesso nel match.'] };
      return dataStore.insert('messages', {
        fromId,
        authorName: String(input?.authorName || ''),
        text: '👍',
        liveId,
        kind: 'like-match',
        targetId
      });
    },

    listMatchLikes(liveId) {
      return dataStore.query('messages', message => message.liveId === liveId && message.kind === 'like-match');
    },

    // Classifica del match calcolata ORA dagli eventi condivisi:
    // punti, secondi rimasti, stato effettivo (un match scaduto
    // risulta «finito» con vincitore calcolato anche prima che il
    // conduttore lo chiuda con finishMatch).
    matchStandings(liveId) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      const match = sanitizeMatch(live.match);
      if (!match) return { ok: true, errors: [], match: null, standings: null, state: null, winnerId: null, remainingSeconds: 0, expired: false };
      const gifts = dataStore.query('gifts', g => String(g.liveId) === String(liveId));
      const likes = dataStore.query('messages', message => message.liveId === liveId && message.kind === 'like-match');
      const scores = (match.state === 'finito' && match.finalScores) ? match.finalScores : matchScoreFromEvents(match, gifts, likes);
      const nowMs = Date.now();
      const expired = match.state === 'in-corso' && nowMs > Date.parse(match.endsAt);
      const state = expired ? 'finito' : match.state;
      const winnerId = match.state === 'finito' ? match.winnerId : (expired ? matchWinnerId(match, scores) : null);
      const remainingSeconds = match.state === 'in-corso' ? Math.max(0, Math.ceil((Date.parse(match.endsAt) - nowMs) / 1000)) : 0;
      return {
        ok: true,
        errors: [],
        match,
        standings: {
          host: { userId: match.hostId, name: match.hostName, ...scores.host },
          rival: { userId: match.rivalId, name: match.rivalName, ...scores.rival }
        },
        state,
        winnerId,
        remainingSeconds,
        expired
      };
    },

    // Chiusura del match: allo scadere (chiunque lo chieda) o
    // prima, solo dal conduttore. Congela punteggi e vincitore
    // sul documento. Idempotente: un match già finito resta com'è.
    finishMatch(liveId, byUserId) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      const match = sanitizeMatch(live.match);
      if (!match) return { ok: false, errors: ['Nessun match in questa diretta.'] };
      if (match.state === 'finito') return { ok: true, errors: [], item: live, match, alreadyFinished: true };
      const expired = Date.now() >= Date.parse(match.endsAt);
      if (!expired && String(byUserId || '') !== String(live.hostId)) {
        return { ok: false, errors: ['Il match si chiude allo scadere del tempo, o prima solo dal conduttore.'] };
      }
      const gifts = dataStore.query('gifts', g => String(g.liveId) === String(liveId));
      const likes = dataStore.query('messages', message => message.liveId === liveId && message.kind === 'like-match');
      const scores = matchScoreFromEvents(match, gifts, likes);
      const finished = {
        ...match,
        state: 'finito',
        winnerId: matchWinnerId(match, scores),
        finalScores: scores,
        finishedAt: new Date().toISOString()
      };
      const updated = dataStore.update('lives', liveId, { match: finished });
      if (!updated.ok) return updated;
      return { ok: true, errors: [], item: updated.item, match: finished, winnerId: finished.winnerId };
    }
  };
}
