import { COUNTRIES, EXAMPLE_PROFILES, OCCUPATIONS, SAFETY_RULES, TRADE_JOKES, VETRINA_CARRELLATA, VETRINA_VIDEOS, WORLD_MAP_LAND, WORLD_MAP_VIEWBOX, clampMapView, panMapView, toggleWorldMapSelection, worldMapMarkers, worldMapZonePeople, zoomMapView } from './data.js';
import { MOMENT_SEARCH_FIELDS, PROFILE_SEARCH_FIELDS, accountInviteVisible, addComment, avatarContent, blockProfile, clampDragPosition, clampPhotoIndex, complimentiCount, createMoment, createNavigation, dedupeById, deleteComment, deleteMoment, extractHashtags, filterByHashtag, filterEsploraContent, hashtagsOf, insertTextAtCursor, normalize, photoListFromMoments, popNavigation, presenceInfo, pushNavigation, reportContent, sanitizeState, searchItems, searchMoments, toggleComplimenti, togglePasswordVisibility, toggleReaction, validateMoment, visibleProfiles } from './core.js';
import { MUSIC_TRACKS, attachMusicToVideo, musicCredits, musicTrackById, musicTracksByGroup } from './music.js';
import { callPushData, initPushListeners, pushTokensOf, registerPushToken, sendPushViaServer } from './push.js';
import { applyTheme, initialTheme, saveTheme } from './theme.js';
import { ACCOUNT_STORAGE_KEY, createAccountService, profileRoleLabel, validateRegistration } from './account.js';
import { createDataStore } from './store.js';
import { createSocialService, summarizeEmojiReactions, summarizeReactions, summarizeStoryLikes } from './social.js';
import { ALL_EMOJIS, EMOJI_CATEGORIES, loadEmojiRecents, pushEmojiRecent, searchEmojis } from './emoji.js';
import { createGifService } from './gif.js';
import { GIF_CONFIG, isGifConfigured } from './gif-config.js';
import { PREMIO_VIDEO_COINS, PREMIO_VIDEO_TARGET, createPremioVideoService } from './premio-video.js';
import { REPLAY_NOT_ACTIVE_MESSAGE, createReplayService, recordingStatusLabel } from './replay.js';
import { createViewCounterService, displayViewCount, followersByAuthor, orderHomeFeed, rankForYou, trendingList, uniqueViewCounts, viewCountLabel, formatViewCount } from './algoritmo.js';
import { canModerateGroup, createGroupService, groupRole, isGroupMember, searchGroups, visibleGroups } from './gruppi.js';
import { buildDuetFields, duetCreditLabel, duetsAllowedFor, isDuet, linkDuetVideos, pickDuetMimeType } from './duetti.js';
import { FACE_EFFECTS, createFaceDetector, createFaceOverlayPainter, createFaceTracker, faceEffectById, isFaceTrackingSupported } from './effetti-viso.js';
import { audioPlaybackUrl, chatMediaTypeForFile, cloudinaryPosterUrl, cloudinarySizedUrl, createCloudinaryMediaStorage, createMediaService, createStoryService, isExternalMediaConfigured, peakLevelFromSamples, recordingIsSilent, voiceFileNameForMime } from './media.js';
import { COIN_PACKS, GIFT_CATALOG, LIVE_REACTION_KINDS, LIVE_VIDEO_FILTERS, agoraMediaErrorReason, browserCaptureSupport, createGiftService, createAgoraStreamingProvider, createLiveService, heartBurst, liveFallbackUserMessage, liveReactionCounts, liveReactionIcon, liveVideoFilter, mediaPermissionsDeniedMessage, warmUpTokenServer } from './live.js';
import { FIREBASE_CONFIG, isFirebaseConfigured } from './firebase-config.js';
import { contactsPickerAvailable, maskPhoneNumber, normalizePhoneNumber, prepareContactsForLookup } from './telefono.js';
import { createBackendServices, probeBackendReachable } from './firebase.js';
import { ATTREZZI_BANK, ATTREZZO_QUIZ_BANK, FASI_BANK, GAME_DEFS, NOVITA_FEATURES, NOVITA_GROUPS, QUIZ_LAMPO_BANK, QUIZ_MESTIERI_BANK, SICUREZZA_BANK, createChoiceGame, createMemoryGame, createNovitaService, createOrderGame, createTimedQuiz, createTrueFalseGame, fetchWeather, gameChallengeOutcome, gameDef, medalTier, novitaFeature } from './novita.js';
import { ARCADE_DANGERS, aimStop, aimTick, arcadeMoveBasket, arcadeSecondsLeft, arcadeStep, balancePush, balanceSecondsLeft, balanceTick, conveyorTap, conveyorTick, countAnswer, countTick, createAimGame, createArcadeGame, createBalanceGame, createConveyorGame, createCountGame, createDodgeGame, createFlashGame, createGoNoGoGame, createHuntGame, createIntruderGame, createMatchGame, createMissingPhaseGame, createPairsGame, createPathGame, createPopGame, createReflexGame, createSafetyDashGame, createSequenceGame, createSortGame, createStackGame, createTimedMemoryGame, createWheelGame, createWordGame, dodgeStep, flashTap, flashTick, gngCurrent, gngTap, gngTick, huntSecondsLeft, huntTap, huntTick, intruderTap, intruderTick, matchAnswer, matchTick, missingPhaseAnswer, missingPhaseTick, pairsSelect, pairsTick, pathTap, pathTick, phasesSecondsLeft, phasesTap, phasesTick, popSecondsLeft, popTap, popTick, reflexTap, reflexTick, safetyDashAnswer, safetyDashTick, sequenceTap, sequenceToShow, sortChoose, sortSecondsLeft, sortTick, stackDrop, stackTick, timedMemoryClose, timedMemoryFlip, timedMemoryTick, wheelStop, wheelTick, wordAnswer, wordTick } from './arcade.js';
import { AI_SERVER_BASE, AI_VIDEO_KINDS, AI_VIDEO_LEVELS, aiLevelById, aiPrice, createAiVideoService } from './ai-video.js';
import { chatOtherParticipant, chatTotalUnread, chatUnreadFor, createChatService, summarizeMessageReactions, messageDayTimeLabel, messageReceiptFor } from './chat.js';
import { BASE_STICKER_PACK, createStickerService, computeStickerCrop } from './stickers.js';
import { encodeGif, quantizeRgbaToIndices, PERSONAL_GIF_WIDTH, PERSONAL_GIF_FRAMES, PERSONAL_GIF_DELAY_CS } from './gif-crea.js';
import {
  tilesForView, projectToScreen, panTileView, zoomTileView,
  clampZoom, MAP_DEFAULT_ZOOM, MAP_LAYERS, mapLayerById,
  createTileLoadWatch, retryTileUrl, loadTilesViaFetch, SATELLITE_FALLBACK_NOTICE
} from './mappa-tiles.js';
import { createAssistantService, ASSISTANT_UNAVAILABLE_TEXT } from './assistant.js';
import { createCalendarService, calendarMonthGrid, calendarDayKey, eventsOnDay, dueCalendarReminders, CALENDAR_EVENT_KINDS, calendarEventKind } from './calendario.js';
import { createSpotifyService, spotifyTrackToStoryMusic, isSpotifyStoryMusic, SPOTIFY_UNAVAILABLE_TEXT } from './spotify.js';
import { CALL_RING_TIMEOUT_MS, callEndReasonText, callIsGroup, callOtherParty, createCallService, createChromeAutoHide, groupCallJoined, groupCallMembers, groupCallName, groupGridLayout } from './calls.js';
import { AUCTION_DURATIONS_SEC, auctionCurrentPriceCents, auctionMinNextBidCents, auctionSummaryText, auctionTimeLeftMs, createShopService, formatEuroCents, isSellerProfile, shopTotalCents } from './shop.js';
import { canSellerAcceptPayments, createPaymentsService, orderIsExpired, orderTotalCents } from './payments.js';
import { TRADE_GAME_FAMILIES, tradeGameFamily, tradeGameProfile } from './giochi-mestieri.js';
import { TRANSLATION_LANGUAGES, findVoiceForLang, speechTagFor, translateBetweenLanguages, translationLanguage } from './translate.js';
import { UI_LANGUAGES, UI_STORAGE_KEY, applyUiStrings, resolveUiLanguage, translateUi, uiLanguageDirection } from './i18n.js';

const STORAGE_KEY = 'mani-nel-mondo-v1';
const defaultState = { moments: [], reactedIds: [], comments: {}, reports: [], blockedIds: [], profile: {} };
let state = loadState();

// Lingua dell'INTERFACCIA (src/i18n.js): parte dalla lingua del
// telefono (navigator.language), ripiego in italiano; la scelta a
// mano nella sezione «Io» viene salvata e vince sul dispositivo.
let uiLang = resolveUiLanguage({
  stored: (() => { try { return localStorage.getItem(UI_STORAGE_KEY); } catch { return null; } })(),
  navLanguage: typeof navigator !== 'undefined' ? navigator.language : ''
});
function t(key, params) { return translateUi(key, uiLang, params); }
function featureUiName(feature) {
  const key = `novita.f.${feature.key}`;
  const localized = translateUi(key, uiLang);
  return localized === key ? feature.name : localized;
}
function applyUiLanguage() {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = uiLang;
  document.documentElement.dir = uiLanguageDirection(uiLang);
  applyUiStrings(document, uiLang);
  const select = $('#ui-lang-select');
  if (select) {
    select.innerHTML = UI_LANGUAGES.map(entry => `<option value="${entry.code}">${escapeHtml(entry.name)}</option>`).join('');
    select.value = uiLang;
  }
}
let catalogMode = 'people';
let esploraTab = 'grid';
let reportTarget = null;
let videoObjectUrl = null;
let currentView = 'video';
// Apertura sullo scorrimento (1.7.9, direzione di Ivan del
// 2027-01-02: «come TikTok, che scorri»): l'app si apre sul
// flusso verticale dei Video, non su una pagina di menù. La
// Home (feed) resta sulla barra bassa, a un tocco.
let navigationStack = createNavigation('video');
let applyingHistory = false;

const $ = selector => document.querySelector(selector);
const escapeHtml = value => String(value ?? '').replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));

// ---------------------------------------------------------------
// DIAGNOSTICA DI AVVIO (release 1.4.4, blocco accesso 1.4.2/1.4.3).
// Lezione del guasto: nel pacchetto Android tutto il codice gira in
// un unico bundle; un errore sincrono durante la valutazione (fu
// «initialTheme is not defined»: theme.js mancava dal bundle) ha
// interrotto lo script PRIMA dei listener di accesso, lasciando la
// schermata disegnata ma morta — occhio fermo, «Accedi» che ricarica
// la pagina, nessun messaggio. Da qui, tre difese:
// 1) i listener di accesso/registrazione si registrano SUBITO, in
//    cima al boot, prima di backend e push (vedi blocco «ACCESSO»);
// 2) ogni passo di avvio non essenziale è avvolto in try/catch e un
//    suo fallimento NON può più fermare il resto;
// 3) gli errori di avvio si raccolgono qui e si MOSTRANO nel
//    riquadro «Diagnostica» della schermata di accesso, così il
//    problema si legge a voce invece di restare invisibile.
// Nel riquadro finiscono solo fase e messaggio tecnico: nessun dato
// personale, nessuna email, nessuna password.
// ---------------------------------------------------------------
const bootDiagnostics = [];
let bootWindowOpen = true;
function renderBootDiagnostics() {
  try {
    const box = typeof document !== 'undefined' ? document.querySelector('#boot-diagnostics') : null;
    if (!box) return;
    if (!bootDiagnostics.length) { box.hidden = true; box.textContent = ''; return; }
    box.hidden = false;
    box.textContent = 'Diagnostica: ' + bootDiagnostics.map(entry => `${entry.phase} — ${entry.message}`).join(' · ');
  } catch { /* il riquadro è un aiuto alla diagnosi, mai un nuovo guasto */ }
}
function reportBootError(phase, error) {
  const message = String((error && error.message) || error || 'errore sconosciuto').slice(0, 160);
  if (bootDiagnostics.length < 4 && !bootDiagnostics.some(entry => entry.phase === phase && entry.message === message)) {
    bootDiagnostics.push({ phase, message });
  }
  renderBootDiagnostics();
  try { console.error(`[boot] ${phase}:`, error); } catch { /* log facoltativo */ }
}
if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  // Errori sfuggiti ai try/catch durante la sola fase di avvio: dopo
  // la chiusura della finestra di boot (fine valutazione) gli errori
  // di uso normale non finiscono nel riquadro di accesso.
  window.addEventListener('error', event => {
    if (bootWindowOpen) reportBootError('avvio', (event && (event.error || event.message)) || 'errore');
  });
  window.addEventListener('unhandledrejection', event => {
    if (bootWindowOpen) reportBootError('avvio', event && event.reason);
  });
}

// Servizi della versione definitiva: account, archivio dati unico,
// video, storie e dirette. Si parte con gli adapter locali (sincroni);
// se il backend cloud si attiva, i riferimenti qui sotto vengono
// sostituiti con i servizi cloud (asincroni) appena sono pronti. Le
// schermate attendono sempre i servizi con await: con gli adapter
// locali il risultato non cambia, con Firestore le risposte arrivano
// dalla rete e vanno aspettate.
const localDataStore = createDataStore();
// Spazio foto/video esterno (Cloudinary, config in media.js): se è
// configurato, video e storie vengono caricati davvero fuori dal
// dispositivo; altrimenti i servizi dichiarano l'errore e i file
// restano locali.
const mediaStorageAdapter = (() => {
  try { return isExternalMediaConfigured() ? createCloudinaryMediaStorage() : null; }
  catch { return null; }
})();
let accountService = createAccountService();
// Telefono e contatti (1.7.0): servizio Phone Auth + scoperta
// contatti via hash; esiste solo con il cloud attivo (in locale
// è null e le schermate lo dichiarano).
let phoneService = null;
let mediaService = createMediaService(localDataStore, { storageAdapter: mediaStorageAdapter });
let storyService = createStoryService(localDataStore, { storageAdapter: mediaStorageAdapter });
// Interazioni sociali vere (1.4.9): commenti, reazioni ai momenti
// e like alle storie come scritture nell'archivio condiviso —
// segue lo stesso innesto degli altri servizi (locale all'avvio,
// cloud in bootBackend sullo stesso store dei momenti).
let socialService = createSocialService(localDataStore);
let liveService = createLiveService(localDataStore, createAgoraStreamingProvider(), { pushSender: maniPushSender });
let novitaService = createNovitaService(localDataStore, { pushSender: maniPushSender });
let giftService = createGiftService(localDataStore);
let premioVideoService = createPremioVideoService(localDataStore);
// Replay delle dirette (1.5.6): comanda la registrazione cloud
// sul token server e pubblica il replay sul profilo; segue lo
// stesso innesto degli altri servizi (store attivo del momento).
let replayService = createReplayService(localDataStore);
// Visualizzazioni e algoritmo (1.5.7): il contatore registra
// tramite il servizio Premio video (unico sistema di conteggio)
// e aggiorna l'aggregato «viewCount» sul momento.
let viewCounterService = createViewCounterService(localDataStore, premioVideoService);
// Gruppi (1.5.8): creazione, membri e ruoli, bacheche.
let groupService = createGroupService(localDataStore);
let aiVideoService = createAiVideoService(localDataStore);
let chatService = createChatService(localDataStore);
// Sticker personali (1.7.1, punto 14): servizio sullo stesso
// archivio della chat; si risincronizza col backend attivo
// insieme agli altri servizi quando il cloud si accende.
let stickerService = createStickerService(localDataStore);
let calendarService = createCalendarService(localDataStore);
// Assistente in app (1.7.1, punto 17): parla solo col token
// server del progetto; nessuna chiave qui dentro.
const assistantService = createAssistantService();
const spotifyService = createSpotifyService();
let callService = createCallService(localDataStore);
let shopService = null;
let paymentsService = null;
function rebuildLocalShopService() {
  shopService = createShopService(localDataStore, { accountService, chatService });
  paymentsService = createPaymentsService(localDataStore, { chatService });
}
rebuildLocalShopService();

// Innesto cloud (Firebase): progetto «mani-nel-mondo» con Auth e
// Firestore attivi e configurazione vera in firebase-config.js.
// L'SDK è incluso nell'app (file in vendor/, caricati da index.html
// prima del bundle), quindi l'innesto NON dipende più dal
// caricamento da rete nella WebView Android. createBackendServices
// ritenta l'avvio alcune volte; se il cloud non risponde, l'app lo
// DICHIARA con un avviso e un pulsante «Riprova connessione» invece
// di ripiegare in silenzio nella demo locale. I contenuti di
// esempio (profili/momenti demo) si vedono SOLO in modalità locale
// dichiarata (configurazione cloud assente), mai con account cloud.
// Stati: 'connecting' (avvio), 'firebase' (cloud attivo),
// 'error' (cloud non raggiunto: avviso visibile), 'locale' (demo).
let cloudBackend = null;
let backendMode = isFirebaseConfigured(FIREBASE_CONFIG) ? 'connecting' : 'locale';
// Codice vero dell'ultimo fallimento di avvio cloud (dalla prova di
// rete in createBackendServices): mostrato nel banner come dettaglio
// tecnico, così un blocco si capisce subito invece di restare un
// generico «Senza connessione» (lezione del blocco del 2026-12-28).
let backendErrorDetail = '';
// Esito dell'ultima PROVA di rete (release 1.4.3): è solo un
// indicatore per il badge. Dalla 1.4.3 la prova NON sceglie più i
// servizi: con la configurazione valida i servizi Firebase si
// usano anche se la singola fetch della prova fallisce nella
// WebView (era il blocco accesso della 1.4.2). Se la prova è
// fallita all'avvio, viene ritentata in background finché la rete
// non risponde, e il badge si riallinea da solo.
let backendProbeError = '';
let probeWatchTimer = null;
function isCloudActive() { return backendMode === 'firebase'; }
function demoContentVisible() { return backendMode === 'locale'; }

function startProbeWatch() {
  if (probeWatchTimer || !backendProbeError) return;
  let attempts = 0;
  probeWatchTimer = setInterval(async () => {
    attempts += 1;
    const probe = await probeBackendReachable(FIREBASE_CONFIG).catch(() => ({ ok: false, code: 'probe/errore' }));
    if (probe.ok) {
      backendProbeError = '';
      clearInterval(probeWatchTimer);
      probeWatchTimer = null;
    } else {
      backendProbeError = probe.code || 'probe/fallita';
    }
    updateBackendUi();
    if (attempts >= 6 && probeWatchTimer) {
      clearInterval(probeWatchTimer);
      probeWatchTimer = null;
    }
  }, 20000);
  if (probeWatchTimer && typeof probeWatchTimer.unref === 'function') probeWatchTimer.unref();
}

// Diagnostica onesta (release 1.4.9): «Cloud attivo» da solo non
// basta — nella prova 1.4.8 certificava solo l'avvio dell'SDK
// mentre la storia di Laura non entrava mai in Firestore. Da qui
// in poi la riga nel Menù dice anche CON QUALE SESSIONE si è
// dentro (email) e l'esito dell'ULTIMA SCRITTURA reale (storia,
// commento, reazione, like, momento): riuscita o fallita, col
// codice tecnico. Le scritture principali passano da
// noteWriteOutcome: un fallimento si vede, non si indovina.
let lastWriteOutcome = null;

function techErrorCode(error) {
  if (!error) return '';
  const code = String(error.code || '').trim();
  const message = String(error.message || error || '').trim();
  return (code && message && !message.includes(code)) ? `${code} — ${message}` : (message || code || 'errore sconosciuto');
}

function noteWriteOutcome(label, ok, error) {
  lastWriteOutcome = { label, ok: !!ok, detail: ok ? '' : techErrorCode(error), at: new Date() };
  updateBackendUi();
}

function updateBackendUi() {
  // Riga di diagnostica nel Menù, accanto alla versione (release
  // 1.4.6): stato del backend e versione della schermata, leggibili
  // a colpo d'occhio durante la prova su telefono vero — la
  // prossima volta si capisce subito se l'app gira in cloud o in
  // locale, senza andare a cercare il problema schermata per
  // schermata (lezione della prova 1.4.5 di Ivan).
  const diagnostics = document.querySelector('#backend-diagnostics');
  if (diagnostics) {
    const state = backendMode === 'firebase' ? 'Cloud attivo'
      : backendMode === 'connecting' ? 'Connessione al cloud in corso…'
      : backendMode === 'error' ? 'Modalità locale — cloud non raggiunto'
      : 'Modalità locale';
    let sessionText = 'nessuna sessione';
    try {
      const user = accountService.currentUser();
      if (user?.email) sessionText = user.email;
    } catch { /* servizio non pronto: resta «nessuna sessione» */ }
    const writeText = !lastWriteOutcome
      ? 'nessuna scrittura ancora in questa sessione'
      : `${lastWriteOutcome.label}: ${lastWriteOutcome.ok ? 'riuscita ✓' : `FALLITA ✗ ${lastWriteOutcome.detail}`} (${lastWriteOutcome.at.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })})`;
    diagnostics.textContent = `Stato: ${state} · Schermata 1.7.9 (cache v45) · Sessione: ${sessionText} · Ultima scrittura: ${writeText}`;
  }
  const badge = document.querySelector('#mode-badge');
  if (badge) {
    badge.textContent = backendMode === 'firebase' ? (backendProbeError ? 'Cloud attivo · rete da verificare' : 'Cloud attivo')
      : backendMode === 'connecting' ? 'Connessione…'
      : backendMode === 'error' ? 'Senza connessione' : 'Demo locale';
  }
  const banner = document.querySelector('#backend-banner');
  const bannerText = document.querySelector('#backend-banner-text');
  const retry = document.querySelector('#backend-retry');
  if (banner && bannerText && retry) {
    if (backendMode === 'connecting') {
      banner.hidden = false;
      bannerText.textContent = 'Connessione a Mani nel Mondo in corso…';
      retry.hidden = true;
    } else if (backendMode === 'error') {
      banner.hidden = false;
      bannerText.textContent = 'Connessione al cloud non riuscita. Controlla la connessione Internet del telefono e riprova: senza cloud non vedi i contenuti degli altri iscritti.'
        + (backendErrorDetail ? ` Dettaglio tecnico: ${backendErrorDetail}` : '');
      retry.hidden = false;
    } else {
      banner.hidden = true;
    }
  }
}

// ---------------------------------------------------------------
// NOTIFICHE PUSH (release 1.3.2): il mittente best-effort passato
// ai servizi dirette/novità. Cerca il token del destinatario tra i
// profili (campo pushToken, salvato alla registrazione del suo
// dispositivo) e chiede al token server di spedire la push FCM.
// Senza token o senza credenziale FCM sul server non succede nulla:
// la notifica in app esiste già.
// ---------------------------------------------------------------
async function maniPushSender({ userId, title, body, data }) {
  let profiles = [];
  try {
    profiles = typeof accountService.listProfiles === 'function' ? await accountService.listProfiles() : [];
  } catch { profiles = []; }
  const tokens = pushTokensOf((profiles || []).filter(p => p.id === userId));
  if (!tokens.length) return { sent: 0 };
  return sendPushViaServer({ tokens, title, body, data });
}

// Push di CHIAMATA (release 1.4.3): chi avvia una videochiamata
// avvisa i chiamati anche ad app chiusa, con lo stesso mittente
// best-effort delle altre push. Il payload (callPushData) è quello
// che il server inoltra a FCM e che pushTargetForData sa riportare
// alla schermata di arrivo quando l'utente tocca la notifica.
// Senza token del destinatario non succede nulla: resta lo squillo
// in app per chi ce l'ha aperta.
async function sendCallPush(call, recipientIds) {
  if (!call || !call.id) return;
  const data = callPushData(call);
  const title = data.kind === 'gruppo' ? 'Mani nel Mondo — videochiamata di gruppo' : 'Mani nel Mondo — videochiamata in arrivo';
  const body = data.kind === 'gruppo'
    ? `${call.callerName || 'Una persona'} ha avviato una videochiamata di gruppo: tocca per entrare.`
    : `${call.callerName || 'Una persona'} ti sta videochiamando: tocca per rispondere.`;
  for (const userId of [...new Set((recipientIds || []).map(String).filter(Boolean))]) {
    try { await maniPushSender({ userId, title, body, data }); } catch { /* push mancata: resta lo squillo in app */ }
  }
}

let pushRegistrationStarted = false;
let pushListenersStarted = false;

// Tocco su una push con l'app in background o chiusa (1.4.3): la
// destinazione la decide pushTargetForData dal campo data. Per le
// chiamate si va ai Messaggi e si forza subito il controllo delle
// chiamate in arrivo, così lo squillo vero (letto da Firestore)
// compare senza aspettare il giro di presenza.
async function initPushTapListeners() {
  if (pushListenersStarted) return;
  pushListenersStarted = true;
  const result = await initPushListeners({
    onAction: target => {
      if (!target) return;
      if (target.view === 'messages') {
        navigateTo({ view: 'messages', catalogMode, modal: null });
        checkIncomingCalls().catch(() => {});
      } else if (target.view === 'live') {
        navigateTo({ view: 'live', catalogMode, modal: null });
      } else if (target.view === 'novita') {
        navigateTo({ view: 'novita', catalogMode, modal: null });
      } else {
        navigateTo({ view: 'notifiche', catalogMode, modal: null });
      }
    },
    onForeground: target => {
      // Push arrivata con l'app aperta: per le chiamate il giro di
      // presenza mostra già lo squillo; qui si riallinea soltanto.
      if (target && target.view === 'messages') checkIncomingCalls().catch(() => {});
    }
  }).catch(() => ({ ok: false }));
  if (!result || !result.ok) pushListenersStarted = false;
}

async function initPushRegistration() {
  if (pushRegistrationStarted) return;
  let user = null;
  try { user = accountService.currentUser(); } catch { user = null; }
  if (!user) return;
  pushRegistrationStarted = true;
  initPushTapListeners().catch(() => {});
  const result = await registerPushToken({
    saveToken: token => accountService.updateProfile({ pushToken: token })
  }).catch(() => ({ ok: false }));
  if (!result || !result.ok) pushRegistrationStarted = false;
}

// — Sessione memorizzata (1.7.0) —
// La persistenza vera è di Firebase (LOCAL: la sessione resta
// sul telefono tra un'apertura e l'altra, impostata in
// src/firebase.js). Qui c'è solo il lato visibile: un segnalino
// «sessione salvata» acceso a ogni accesso/registrazione cloud
// riuscito e spento all'uscita. Se all'avvio il segnalino c'è,
// si mostra la schermata «Accesso in corso…» invece di far
// lampeggiare il modulo di accesso a chi è già dentro (difetto
// della prova reale 1.6.1: «ogni volta email e password»).
const SESSION_HINT_KEY = 'mani-cloud-session';
function sessionHintOn() {
  try { return localStorage.getItem(SESSION_HINT_KEY) === '1'; } catch { return false; }
}
function setSessionHint(on) {
  try {
    if (on) localStorage.setItem(SESSION_HINT_KEY, '1');
    else localStorage.removeItem(SESSION_HINT_KEY);
  } catch { /* memoria non disponibile: solo il lato visivo salta */ }
}
function hideSessionSplash() {
  const splash = document.getElementById('session-splash');
  if (splash) splash.hidden = true;
}
if (sessionHintOn()) {
  const splash = document.getElementById('session-splash');
  if (splash) splash.hidden = false;
}

async function bootBackend() {
  if (!isFirebaseConfigured(FIREBASE_CONFIG)) {
    backendMode = 'locale';
    updateBackendUi();
    return;
  }
  backendMode = 'connecting';
  backendErrorDetail = '';
  backendProbeError = '';
  updateBackendUi();
  let backend = null;
  // probe: true = la prova di rete vera si esegue e il suo esito
  // resta nel risultato, ma dal 1.4.3 è solo indicativa (badge e
  // ritentativi in background): i servizi Firebase si usano appena
  // l'SDK si inizializza, anche se la singola fetch della prova
  // fallisce nella WebView — mai più il ripiego silenzioso sugli
  // account locali con la configurazione valida (blocco 1.4.2).
  try { backend = await createBackendServices({ config: FIREBASE_CONFIG, probe: true, pushSender: maniPushSender }); }
  catch { backend = null; }
  cloudBackend = backend;
  if (backend && backend.mode === 'firebase') {
    backendMode = 'firebase';
    backendProbeError = backend.probeError || '';
    if (backendProbeError) startProbeWatch();
    accountService = backend.accountService;
    phoneService = backend.phoneService || null;
    mediaService = backend.mediaService;
    storyService = backend.storyService;
    momentStore = backend.dataStore;
    socialService = createSocialService(backend.dataStore);
    liveService = backend.liveService;
    novitaService = createNovitaService(backend.dataStore, { pushSender: maniPushSender });
    giftService = createGiftService(backend.dataStore);
    premioVideoService = createPremioVideoService(backend.dataStore);
    replayService = createReplayService(backend.dataStore);
    viewCounterService = createViewCounterService(backend.dataStore, premioVideoService);
    groupService = createGroupService(backend.dataStore);
    aiVideoService = createAiVideoService(backend.dataStore);
    chatService = createChatService(backend.dataStore);
    stickerService = createStickerService(backend.dataStore);
    calendarService = createCalendarService(backend.dataStore);
    callService = createCallService(backend.dataStore);
    shopService = createShopService(backend.dataStore, { accountService, chatService });
    paymentsService = createPaymentsService(backend.dataStore, { chatService });
    // Ripristino sessione: quando Firebase segnala il login (anche
    // quello recuperato al riavvio dell'app), la schermata si
    // aggiorna da sola invece di restare ferma sull'accesso.
    if (typeof accountService.onSessionChange === 'function') {
      accountService.onSessionChange(() => {
        renderAll();
        initPushRegistration();
        // Riga di stato con l'email AGGIORNATA (1.7.7 — prova
        // reale 1.7.6: entrando con un account nuovo, la riga
        // di stato mostrava ancora l'email della sessione
        // precedente). updateBackendUi legge currentUser() e
        // prima girava solo all'avvio e agli esiti di
        // scrittura: ora gira a OGNI cambio di sessione
        // (accesso, uscita, ripristino, cancellazione).
        updateBackendUi();
      });
    }
    // Prima del disegno finale si attende la PRIMA risoluzione
    // dell'autenticazione (sessione ripristinata o assente): così
    // la prima schermata stabile riflette già la sessione vera e
    // non mostra l'accesso a chi è già dentro. Un null transitorio
    // non forza mai un'uscita: qui si attende soltanto, e la
    // decisione resta quella dell'evento di sessione. Tetto di
    // attesa CORTO (1.7.0, da 12 a 4 secondi): con la sessione
    // salvata l'evento arriva in una frazione di secondo; i 12
    // secondi di prima, sommati all'attesa dell'SDK, davano
    // l'impressione che «l'app non memorizza l'accesso» (prova
    // reale 1.6.1). Oltre il tetto si disegna com'è, e l'evento
    // di sessione — quando arriva — aggiorna da solo.
    if (typeof accountService.whenSessionReady === 'function') {
      let timer = null;
      try {
        await Promise.race([
          accountService.whenSessionReady(),
          new Promise(resolve => {
            timer = setTimeout(resolve, 4000);
            if (timer && typeof timer.unref === 'function') timer.unref();
          })
        ]);
      } catch { /* attesa interrotta: si disegna com'è */ }
      finally { if (timer) clearTimeout(timer); }
    }
    initPushRegistration();
  } else {
    backendMode = 'error';
    backendErrorDetail = (backend && (backend.probeError || backend.fallback)) || '';
  }
  updateBackendUi();
  // Risveglio del generatore di token (1.7.7): il server su
  // Render si addormenta e la prima richiesta può impiegare
  // decine di secondi — quel costo finiva dentro l'avvio della
  // diretta («ci sta tanto prima che parte»). Si bussa a
  // /health SUBITO, senza aspettare l'esito: quando l'utente
  // vorrà partire in diretta, il server sarà già sveglio.
  warmUpTokenServer();
  // Momenti online: prima lettura dall'archivio attivo (cloud se
  // l'innesto è riuscito, locale altrimenti), poi il disegno.
  await refreshRemoteMoments();
  renderAll();
  hideSessionSplash();
}
// ---------------------------------------------------------------
// ACCESSO: listener di occhio, «Accedi» e «Crea account» registrati
// SUBITO, prima dell'avvio del backend cloud e delle push (release
// 1.4.4). Nel bundle Android un errore più sotto non deve mai più
// poter lasciare la schermata di accesso morta: questi listener
// stanno in cima al boot e i gestori usano solo funzioni e servizi
// già definiti a questo punto del file.
// ---------------------------------------------------------------
// Occhio mostra/nascondi password (accesso e registrazione): il pulsante
// è type="button", quindi non invia mai il modulo; tocca solo il type
// del campo password nel suo contenitore .pw-field.
document.querySelectorAll('[data-pw-toggle]').forEach(button => {
  button.addEventListener('click', () => {
    const input = button.closest('.pw-field')?.querySelector('input');
    togglePasswordVisibility(input, button);
    input?.focus();
  });
});

$('#go-register')?.addEventListener('click', () => navigateTo({ view: 'register', catalogMode, modal: null }));
$('#go-login')?.addEventListener('click', () => navigateTo({ view: 'login', catalogMode, modal: null }));

$('#login-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const label = button ? button.textContent : '';
  // Stato di attesa visibile e pulsante bloccato durante l'accesso:
  // mai più un tocco che «non dice niente» (blocco del 2026-12-28).
  if (button) { button.disabled = true; button.textContent = 'Accesso in corso…'; }
  $('#login-error').textContent = '';
  try {
    const data = Object.fromEntries(new FormData(form));
    const result = await accountService.login(data);
    $('#login-error').textContent = result.errors.join(' ');
    if (!result.ok) return;
    if (isCloudActive()) setSessionHint(true);
    form.reset();
    state.profile = { ...state.profile, name: result.user.name, occupation: result.user.occupation, country: result.user.country };
    saveState(); renderAll();
    // Atterraggio sullo scorrimento (1.7.9): dopo l'accesso si
    // entra dritti nei Video, come TikTok; il Profilo è a un
    // tocco sulla barra bassa.
    navigateTo({ view: 'video', catalogMode, modal: null });
    toast(`Bentornato, ${result.user.name}!`);
  } catch (error) {
    // Qualsiasi guasto imprevisto diventa un esito visibile, con il
    // dettaglio tecnico: la schermata non resta mai muta.
    $('#login-error').textContent = `Accesso non riuscito: riprova. Dettaglio tecnico: ${error?.message || error}`;
  } finally {
    if (button) { button.disabled = false; button.textContent = label; }
  }
});

$('#register-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const label = button ? button.textContent : '';
  if (button) { button.disabled = true; button.textContent = 'Registrazione in corso…'; }
  $('#register-error').textContent = '';
  try {
    const data = Object.fromEntries(new FormData(form));
    const country = COUNTRIES.find(c => normalize(c.name) === normalize(data.country));
    const result = await accountService.register({ ...data, country: country?.name || data.country });
    $('#register-error').textContent = result.errors.join(' ');
    if (!result.ok) return;
    if (isCloudActive()) setSessionHint(true);
    form.reset();
    state.profile = { ...state.profile, name: result.user.name, occupation: result.user.occupation, country: result.user.country };
    // Prima apertura dopo la registrazione: benvenuto guidato con
    // le 3 cose principali da provare (renderAll lo mostra).
    try { localStorage.setItem(WELCOME_KEY, '1'); } catch { /* archivio non disponibile */ }
    saveState(); renderAll();
    navigateTo({ view: 'profile', catalogMode, modal: null });
    toast(`Account creato: benvenuto, ${result.user.name}!`);
  } catch (error) {
    $('#register-error').textContent = `Registrazione non riuscita: riprova. Dettaglio tecnico: ${error?.message || error}`;
  } finally {
    if (button) { button.disabled = false; button.textContent = label; }
  }
});

// -------------------------------------------------------------------
// TELEFONO E CONTATTI (release 1.7.0) — accesso con numero di
// telefono + codice SMS (Firebase Phone Auth) e schermata
// «contatti già su Mani nel Mondo» con confronto SOLO via hash.
// La logica e le regole di privacy stanno in src/telefono.js:
// il numero non finisce mai su Firestore (solo il suo hash) e la
// rubrica non lascia mai il telefono (viaggiano solo gli hash).
// -------------------------------------------------------------------
const phoneUi = { registerSeed: null, linkSent: false };
const PHONE_CLOUD_NOTE = 'Questa funzione richiede il collegamento al cloud attivo: controlla la connessione e riprova quando lo stato nel Menù dice «Cloud attivo».';

$('#phone-login-form')?.addEventListener('submit', async event => {
  event.preventDefault();
  const errorEl = $('#phone-login-error');
  errorEl.textContent = '';
  if (!phoneService) { errorEl.textContent = PHONE_CLOUD_NOTE; return; }
  const phone = new FormData(event.currentTarget).get('phone');
  const button = event.currentTarget.querySelector('button[type="submit"]');
  if (button) button.disabled = true;
  try {
    const result = await phoneService.sendCodeForSignIn(phone, { containerId: 'recaptcha-container' });
    if (!result.ok) { errorEl.textContent = result.errors.join(' '); return; }
    $('#phone-login-form').hidden = true;
    $('#phone-login-code-form').hidden = false;
    toast('Codice SMS inviato: controlla i messaggi del telefono.');
  } finally { if (button) button.disabled = false; }
});

$('#phone-login-code-form')?.addEventListener('submit', async event => {
  event.preventDefault();
  const errorEl = $('#phone-login-code-error');
  errorEl.textContent = '';
  if (!phoneService) { errorEl.textContent = PHONE_CLOUD_NOTE; return; }
  const code = new FormData(event.currentTarget).get('code');
  const result = await phoneService.confirmSignIn(code);
  if (!result.ok) { errorEl.textContent = result.errors.join(' '); return; }
  setSessionHint(true);
  $('#phone-login-code-form').hidden = true;
  $('#phone-login-form').hidden = false;
  event.currentTarget.reset();
  renderAll();
  if (result.isNewUser) {
    toast('Account creato con il telefono: completa nome, mestiere e Paese nel tuo profilo.');
    navigateTo({ view: 'profile', catalogMode, modal: null });
  } else {
    toast('Accesso con il telefono riuscito: bentornato!');
    navigateTo({ view: 'video', catalogMode, modal: null });
  }
});

$('#phone-login-restart')?.addEventListener('click', () => {
  $('#phone-login-code-form').hidden = true;
  $('#phone-login-form').hidden = false;
});

$('#phone-register-form')?.addEventListener('submit', async event => {
  event.preventDefault();
  const errorEl = $('#phone-register-error');
  errorEl.textContent = '';
  if (!phoneService) { errorEl.textContent = PHONE_CLOUD_NOTE; return; }
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const seed = { name: data.name, occupation: data.occupation, country: data.country };
  const seedErrors = validateRegistration({ ...seed, email: 'telefono@mani-nel-mondo.it', password: 'Telefono!2026' });
  if (seedErrors.length) { errorEl.textContent = seedErrors.join(' '); return; }
  const country = COUNTRIES.find(c => normalize(c.name) === normalize(data.country));
  phoneUi.registerSeed = { ...seed, country: country?.name || data.country };
  const button = event.currentTarget.querySelector('button[type="submit"]');
  if (button) button.disabled = true;
  try {
    const result = await phoneService.sendCodeForSignIn(data.phone, { containerId: 'recaptcha-container-register' });
    if (!result.ok) { errorEl.textContent = result.errors.join(' '); return; }
    $('#phone-register-form').hidden = true;
    $('#phone-register-code-form').hidden = false;
    toast('Codice SMS inviato: controlla i messaggi del telefono.');
  } finally { if (button) button.disabled = false; }
});

$('#phone-register-code-form')?.addEventListener('submit', async event => {
  event.preventDefault();
  const errorEl = $('#phone-register-code-error');
  errorEl.textContent = '';
  if (!phoneService) { errorEl.textContent = PHONE_CLOUD_NOTE; return; }
  const code = new FormData(event.currentTarget).get('code');
  const result = await phoneService.confirmSignIn(code, phoneUi.registerSeed || {});
  if (!result.ok) { errorEl.textContent = result.errors.join(' '); return; }
  setSessionHint(true);
  phoneUi.registerSeed = null;
  $('#phone-register-code-form').hidden = true;
  $('#phone-register-form').hidden = false;
  event.currentTarget.reset();
  try { localStorage.setItem(WELCOME_KEY, '1'); } catch { /* archivio non disponibile */ }
  saveState(); renderAll();
  navigateTo({ view: 'profile', catalogMode, modal: null });
  toast(`Account creato con il telefono: benvenuto, ${result.user?.name || ''}!`);
});

$('#phone-register-restart')?.addEventListener('click', () => {
  $('#phone-register-code-form').hidden = true;
  $('#phone-register-form').hidden = false;
});

// Blocco «Il tuo numero di telefono» nella scheda account del
// Profilo: collega il numero all'account esistente (stesso
// account, un accesso in più: non si perde nulla) o lo scollega.
function renderAccountPhone() {
  const block = $('#account-phone-block');
  if (!block) return;
  if (block.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return;
  if (!phoneService) {
    block.innerHTML = `<h4>📱 Il tuo numero di telefono</h4>
      <p class="muted">Con il numero collegato puoi accedere anche con il codice SMS, senza password, e i tuoi contatti ti trovano subito. ${PHONE_CLOUD_NOTE}</p>`;
    return;
  }
  const linked = phoneService.currentPhone();
  if (linked) {
    block.innerHTML = `<h4>📱 Il tuo numero di telefono</h4>
      <p>Numero collegato: <strong>${escapeHtml(maskPhoneNumber(linked))}</strong><br>
      <span class="muted">Puoi accedere anche con il codice SMS. Sul profilo e nelle ricerche resta solo la forma cifrata del numero, mai il numero in chiaro.</span></p>
      <p class="error" data-phone-link-error role="alert"></p>
      <div class="actions"><button class="secondary" type="button" id="phone-unlink-btn">Scollega il numero</button></div>`;
    block.querySelector('#phone-unlink-btn')?.addEventListener('click', async () => {
      if (!confirm('Scollegare il numero di telefono dal tuo account? L’accesso con email resta come prima.')) return;
      const result = await phoneService.unlinkPhone();
      const errorEl = block.querySelector('[data-phone-link-error]');
      if (!result.ok) { if (errorEl) errorEl.textContent = result.errors.join(' '); return; }
      phoneUi.linkSent = false;
      renderAll();
      toast('Numero scollegato: resta l’accesso con email e password.');
    });
    return;
  }
  block.innerHTML = `<h4>📱 Collega il tuo numero di telefono</h4>
    <p class="muted">Un accesso in più per lo STESSO account: profilo, post e monete non cambiano. Ti arriva un SMS con un codice di conferma. Il numero resta in Firebase Authentication; sul profilo si salva solo la sua forma cifrata.</p>
    <form id="phone-link-form" class="form">
      <label>Numero di telefono <input name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+39 333 1234567" required></label>
      <p class="error" data-phone-link-error role="alert"></p>
      <button class="primary" type="submit">Invia il codice SMS</button>
    </form>
    <form id="phone-link-code-form" class="form" ${phoneUi.linkSent ? '' : 'hidden'}>
      <label>Codice ricevuto via SMS <input name="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="8" required></label>
      <p class="error" data-phone-link-code-error role="alert"></p>
      <button class="primary" type="submit">Conferma e collega il numero</button>
    </form>
    <div id="recaptcha-container-account"></div>`;
  if (phoneUi.linkSent) block.querySelector('#phone-link-form').hidden = true;
  block.querySelector('#phone-link-form')?.addEventListener('submit', async event => {
    event.preventDefault();
    const errorEl = block.querySelector('[data-phone-link-error]');
    errorEl.textContent = '';
    const phone = new FormData(event.currentTarget).get('phone');
    const result = await phoneService.sendCodeForLink(phone, { containerId: 'recaptcha-container-account' });
    if (!result.ok) { errorEl.textContent = result.errors.join(' '); return; }
    phoneUi.linkSent = true;
    renderAccountPhone();
    toast('Codice SMS inviato: controlla i messaggi del telefono.');
  });
  block.querySelector('#phone-link-code-form')?.addEventListener('submit', async event => {
    event.preventDefault();
    const errorEl = block.querySelector('[data-phone-link-code-error]');
    errorEl.textContent = '';
    const code = new FormData(event.currentTarget).get('code');
    const result = await phoneService.confirmLink(code);
    if (!result.ok) { errorEl.textContent = result.errors.join(' '); return; }
    phoneUi.linkSent = false;
    renderAll();
    toast('Numero collegato: ora puoi accedere anche con il codice SMS.');
  });
}

// --- Schermata Contatti: chi conosci è già su Mani nel Mondo? ---
const contactsUi = { busy: false, searched: false, matched: [], unmatched: [], error: '' };

async function runContactsLookup(prepared) {
  const me = accountService.currentUser();
  const hashes = prepared.map(c => c.hash);
  const found = await phoneService.findUsersByHashes(hashes);
  const uidByHash = new Map(found.map(f => [f.hash, f.uid]));
  let profiles = [];
  try { profiles = await accountService.listProfiles(); } catch { profiles = []; }
  const profileById = new Map(profiles.map(p => [String(p.id), p]));
  contactsUi.matched = [];
  contactsUi.unmatched = [];
  for (const contact of prepared) {
    const uid = uidByHash.get(contact.hash);
    const profile = uid ? profileById.get(String(uid)) : null;
    if (profile && String(profile.id) !== String(me?.id)) contactsUi.matched.push({ contact, profile });
    else if (!profile) contactsUi.unmatched.push(contact);
  }
  contactsUi.searched = true;
}

async function renderContacts() {
  const root = $('#contatti-root');
  if (!root || !isAuthenticated()) return;
  if (root.contains(document.activeElement) && ['TEXTAREA', 'INPUT'].includes(document.activeElement.tagName)) return;
  const picker = contactsPickerAvailable();
  root.innerHTML = `
    <div class="card">
      <p><strong>Trova chi conosci, in privato.</strong></p>
      <p class="muted">La tua rubrica resta sul telefono: i numeri vengono trasformati in codici cifrati (hash) qui sul dispositivo e solo quei codici vengono confrontati con gli iscritti. I numeri in chiaro non vengono mai inviati né salvati.</p>
      ${phoneService ? `
      <div class="actions">
        ${picker ? '<button class="primary" type="button" id="contacts-pick-btn">📇 Scegli i contatti dal telefono</button>' : ''}
      </div>
      <form id="contacts-manual-form" class="form">
        <label>${picker ? 'Oppure scrivi i numeri a mano' : 'Scrivi i numeri da controllare'} (uno per riga, col prefisso internazionale)
          <textarea name="numbers" rows="4" placeholder="+39 333 1234567&#10;+39 340 7654321"></textarea>
        </label>
        <p class="error" role="alert">${escapeHtml(contactsUi.error)}</p>
        <button class="primary" type="submit" ${contactsUi.busy ? 'disabled' : ''}>${contactsUi.busy ? 'Controllo in corso…' : 'Controlla chi è già iscritto'}</button>
      </form>` : `<p class="muted">${PHONE_CLOUD_NOTE}</p>`}
    </div>
    ${contactsUi.searched ? `
    <h3 class="strip-title">Già su Mani nel Mondo (${contactsUi.matched.length})</h3>
    ${contactsUi.matched.length ? `<div class="catalog">${contactsUi.matched.map(({ profile }) => `
      <div class="catalog-item with-avatar">
        <span class="list-avatar">${avatarInnerHtml(profile)}</span>
        <div class="list-avatar-text"><strong>${escapeHtml(profile.name)} · ${escapeHtml(profile.occupation || '')}</strong><span>${escapeHtml(profile.country || '')}</span>
        <div class="actions"><button class="primary" type="button" data-chat-open="${escapeHtml(profile.id)}" data-chat-name="${escapeHtml(profile.name)}">✉️ Scrivi</button>
        <button class="secondary" type="button" data-person-open="${escapeHtml(profile.id)}">👤 Vedi il profilo</button></div></div>
      </div>`).join('')}</div>` : '<p class="muted">Nessuno dei contatti controllati è ancora iscritto con il numero collegato.</p>'}
    <h3 class="strip-title">Da invitare (${contactsUi.unmatched.length})</h3>
    ${contactsUi.unmatched.length ? `<div class="catalog">${contactsUi.unmatched.map(contact => `
      <div class="catalog-item with-avatar">
        <span class="list-avatar">${escapeHtml(avatarInitials(contact.name))}</span>
        <div class="list-avatar-text"><strong>${escapeHtml(contact.name)}</strong><span>${escapeHtml(maskPhoneNumber(contact.phone))}</span>
        <div class="actions"><button class="secondary" type="button" data-contact-invite="${escapeHtml(contact.phone)}" data-contact-name="${escapeHtml(contact.name)}">📨 Invita su Mani nel Mondo</button></div></div>
      </div>`).join('')}</div>` : '<p class="muted">Tutti i contatti controllati sono già iscritti.</p>'}
    ` : ''}`;
  root.querySelector('#contacts-pick-btn')?.addEventListener('click', async () => {
    contactsUi.error = '';
    try {
      const picked = await navigator.contacts.select(['name', 'tel'], { multiple: true });
      const prepared = await prepareContactsForLookup(picked || []);
      if (!prepared.length) { contactsUi.error = 'Nessun numero valido tra i contatti scelti.'; renderContacts(); return; }
      contactsUi.busy = true; renderContacts();
      await runContactsLookup(prepared);
    } catch { contactsUi.error = 'Scelta dei contatti annullata o non riuscita.'; }
    contactsUi.busy = false;
    renderContacts();
  });
  root.querySelector('#contacts-manual-form')?.addEventListener('submit', async event => {
    event.preventDefault();
    contactsUi.error = '';
    const raw = String(new FormData(event.currentTarget).get('numbers') || '');
    const entries = raw.split(/[\n;]+/).map(line => line.trim()).filter(Boolean).map(line => {
      const parts = line.split(/[,\t]/).map(p => p.trim()).filter(Boolean);
      return parts.length > 1 ? { name: parts[0], tel: parts.slice(1).join(' ') } : { name: '', tel: parts[0] || '' };
    });
    const prepared = await prepareContactsForLookup(entries);
    if (!prepared.length) { contactsUi.error = 'Nessun numero valido: usa il formato internazionale, es. +39 333 1234567.'; renderContacts(); return; }
    contactsUi.busy = true; renderContacts();
    try { await runContactsLookup(prepared); }
    catch { contactsUi.error = 'Controllo non riuscito: riprova quando sei online.'; }
    contactsUi.busy = false;
    renderContacts();
  });
  root.querySelectorAll('[data-contact-invite]').forEach(btn => btn.addEventListener('click', async () => {
    const phone = btn.dataset.contactInvite;
    const text = 'Ciao! Ti invito su Mani nel Mondo, il social dei mestieri e delle persone: scaricalo e iscriviti, ci trovi anche me. https://maninelmondo.it';
    if (navigator.share) {
      try { await navigator.share({ title: 'Mani nel Mondo', text }); return; } catch { /* annullato: si passa all'SMS */ }
    }
    window.location.href = `sms:${phone}?&body=${encodeURIComponent(text)}`;
  }));
}

bootBackend().catch(error => reportBootError('avvio cloud', error));

// ------------------------------------------------------------------
// PONTE GOOGLE PLAY BILLING (release 1.3.0, solo app Android).
// Il plugin nativo Capacitor «ManiPlayBilling» (Java, libreria
// ufficiale Play Billing) viene adattato alla forma che il
// servizio monete si aspetta (src/live.js):
// globalThis.ManiPlayBilling.purchase(productId) deve risolvere
// { ok, purchaseToken }. Sul web il plugin non esiste: gli
// acquisti restano non disponibili, con il messaggio chiaro già
// previsto — Google Play vende solo dentro l'app Android.
// ------------------------------------------------------------------
function setupBillingBridge() {
  try {
    const native = globalThis.Capacitor?.Plugins?.ManiPlayBilling;
    if (!native || typeof native.purchase !== 'function') return false;
    globalThis.ManiPlayBilling = {
      purchase: productId => native.purchase({ productId }),
      finalize: purchaseToken => (typeof native.finalize === 'function'
        ? native.finalize({ purchaseToken })
        : Promise.resolve({ ok: false }))
    };
    return true;
  } catch { return false; }
}
setupBillingBridge();
let selectedVideoFile = null;
let selectedMomentPhotoFile = null;
// GIF scelta dal selettore con ricerca (1.5.5): per il post fa
// da media animato se non c'è una foto; per la storia fa da
// contenuto se non c'è un file scelto.
let momentGifPicked = null;
let storyGifPicked = null;
let momentPhotoObjectUrl = null;
let selectedStoryFile = null;
let selectedStoryDuration = null;
let activeStoryId = null;
const storyObjectUrls = new Map();

function currentAccountId() { return accountService.currentUser()?.id || 'locale'; }
function currentDisplayName() {
  const user = accountService.currentUser();
  return user?.name || state.profile?.name || 'Io';
}
function currentOccupation() {
  const user = accountService.currentUser();
  return user?.occupation || state.profile?.occupation || '';
}
function currentCountry() {
  const user = accountService.currentUser();
  return user?.country || state.profile?.country || '';
}

// Regola di prodotto (decisione di Ivan del 2026-12-26): ACCESSO SOLO
// CON ISCRIZIONE. Chi non è autenticato vede solo le schermate di
// accesso e registrazione; le pagine legali pubbliche (privacy.html e
// termini.html) sono file separati, fuori da questa navigazione. Feed,
// profili, video, storie e dirette si vedono solo dopo l'accesso, con
// l'adapter locale come con Firebase Auth: il controllo è unico e usa
// currentUser() del servizio account attivo.
const PUBLIC_VIEWS = new Set(['login', 'register']);
function isAuthenticated() { return Boolean(accountService.currentUser()); }
function gatedView(view) {
  return isAuthenticated() || PUBLIC_VIEWS.has(view) ? view : 'login';
}

function loadState() {
  try { return sanitizeState(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')); }
  catch { return sanitizeState(defaultState); }
}
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function toast(message) {
  const el = $('#toast'); el.textContent = message; el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2600);
}
// ---------------------------------------------------------------
// MOMENTI ONLINE (release 1.4.2, buco chiuso dal controllo A-Z):
// i post del feed NON vivono più solo nel localStorage di chi li
// scrive. Alla pubblicazione il momento viene scritto anche nella
// collezione «moments» dell'archivio dati unico: con il cloud
// attivo è Firestore, e gli altri iscritti lo leggono nel loro
// feed; la lettura avviene in refreshRemoteMoments(), che tiene
// una copia in memoria fusa da allMoments() con i momenti locali.
// L'archivio segue lo stesso innesto degli altri servizi: locale
// all'avvio, cloud appena il backend è attivo (vedi bootBackend).
// ---------------------------------------------------------------
let momentStore = localDataStore;
let remoteMoments = [];

async function refreshRemoteMoments() {
  try {
    const items = await momentStore.list('moments');
    remoteMoments = (Array.isArray(items) ? items : [])
      .filter(m => m && typeof m.id === 'string' && m.id)
      .map(m => ({ ...m, localOnly: false, simulated: false }));
  } catch { /* archivio non leggibile ora: restano i momenti locali */ }
  await refreshSocialData();
  return remoteMoments;
}

// ---------------------------------------------------------------
// DATI PER CONTATORI E ALGORITMO (release 1.5.7): documenti
// videoViews e follows caricati UNA volta per giro (al massimo
// ogni 60 secondi), MAI per singolo elemento: servono al
// contatore «👁 N visualizzazioni», al rullo «Per te», alla
// sezione «Di tendenza» di Esplora e all'ordine della Home.
// Se una lettura fallisce restano gli ultimi dati buoni.
// ---------------------------------------------------------------
let cachedVideoViews = [];
let cachedFollows = [];
let socialDataStamp = 0;
let cachedViewCountsMap = null;

async function refreshSocialData() {
  if (Date.now() - socialDataStamp < 60000) return;
  socialDataStamp = Date.now();
  try { cachedVideoViews = await momentStore.list('videoViews'); cachedViewCountsMap = null; } catch { /* restano i dati precedenti */ }
  try { cachedFollows = await momentStore.list('follows'); } catch { /* restano i dati precedenti */ }
}

function cachedViewCounts() {
  if (!cachedViewCountsMap) cachedViewCountsMap = uniqueViewCounts(cachedVideoViews);
  return cachedViewCountsMap;
}

// Contesto dello spettatore per l'algoritmo (src/algoritmo.js).
function algoContext() {
  const me = currentAccountId();
  return {
    myId: me,
    myOccupation: currentOccupation(),
    myCountry: currentCountry(),
    followingIds: new Set(cachedFollows.filter(f => String(f?.followerId || '') === String(me)).map(f => String(f.followedId || ''))),
    followersByAuthor: followersByAuthor(cachedFollows),
    now: Date.now()
  };
}

// Scheda di punteggio di un momento, dai conteggi veri già
// caricati (reazioni e commenti condivisi in socialCache).
// Regali per momento: non esiste un conteggio per post (i
// regali vivono nelle dirette), quindi il segnale resta 0 —
// l'algoritmo lo dichiara e non lo inventa.
function algoItemFor(moment) {
  const summary = summarizeReactions(socialCache.reactions.get(moment.id) || [], currentAccountId());
  const comments = (socialCache.comments.get(moment.id) || []).length + (state.comments[moment.id] || []).length;
  return {
    id: moment.id,
    ownerId: moment.ownerId,
    occupation: moment.occupation,
    country: moment.country,
    createdAt: moment.createdAt,
    likes: moment.simulated ? Number(moment.reactions || 0) : summary.like,
    comments,
    complimenti: moment.simulated ? complimentiCount(moment, state) : summary.complimenti,
    gifts: 0,
    views: displayViewCount(moment, cachedViewCounts())
  };
}

// Scrive il momento nell'archivio condiviso. Il documento porta lo
// stesso id della copia locale (gli adapter locale e Firestore lo
// rispettano) e ownerId = account corrente: le regole Firestore
// della collezione «moments» accettano la creazione solo così.
// Ritorna { ok } senza mai lanciare: chi chiama dichiara l'esito.
async function publishMomentOnline(moment) {
  const doc = { ...moment, ownerId: currentAccountId(), localOnly: false };
  try {
    const result = await momentStore.insert('moments', doc);
    if (result && result.ok === false) {
      noteWriteOutcome('Pubblicazione momento', false, (result.errors || []).join(' '));
      return { ok: false, errors: result.errors || ['Pubblicazione online non riuscita.'] };
    }
    noteWriteOutcome('Pubblicazione momento', true);
    return { ok: true, item: (result && result.item) || doc };
  } catch (error) {
    noteWriteOutcome('Pubblicazione momento', false, error);
    return { ok: false, errors: [String(error?.message || error)] };
  }
}

// ---------------------------------------------------------------
// REPLAY DELLE DIRETTE (release 1.5.6): giro di controllo dei
// replay «in elaborazione» del conduttore corrente. Quando il
// file della registrazione è pronto sul server, il servizio
// replay pubblica il momento video sul profilo: qui si
// aggiornano i momenti remoti, così il replay compare nel feed
// senza riavviare l'app. Un giro per diretta alla volta (niente
// doppioni), errori mai fatali per le altre schermate.
// ---------------------------------------------------------------
const replayRefreshInFlight = new Set();

async function refreshPendingReplays() {
  if (!isAuthenticated()) return;
  const me = currentAccountId();
  let concluded = [];
  // Per-utente (1.7.6): listLives leggeva l'intera collezione
  // «lives», che in cloud è negata dalle regole (lettura legata
  // ai campi del documento) — il giro moriva in silenzio e i
  // replay in elaborazione non si pubblicavano mai da soli.
  // listLivesFor(me) raccoglie le mie dirette (ramo hostId delle
  // query vincolate) e il filtro sotto resta quello di sempre.
  try { concluded = await liveService.listLivesFor(me, 'conclusa'); } catch { return; }
  const pending = (concluded || []).filter(l => l
    && String(l.hostId) === String(me)
    && l.recordLive === true
    && l.recordingStatus === 'in-elaborazione'
    && !l.recordingMomentId);
  for (const live of pending) {
    if (replayRefreshInFlight.has(live.id)) continue;
    replayRefreshInFlight.add(live.id);
    try {
      const result = await replayService.refreshReplay(live);
      if (result && result.published) {
        await refreshRemoteMoments();
        toast('↺ Il replay della tua diretta è pubblicato sul tuo profilo.');
      }
    } catch { /* il prossimo giro riprova */ }
    finally { replayRefreshInFlight.delete(live.id); }
  }
}

async function removeMomentOnline(moment) {  if (!moment || moment.localOnly) return;
  if (String(moment.ownerId || '') !== currentAccountId()) return;
  try { await momentStore.remove('moments', moment.id); } catch { /* resta solo la copia locale già tolta */ }
  remoteMoments = remoteMoments.filter(m => m.id !== moment.id);
}

// ---------------------------------------------------------------
// COMMENTI E REAZIONI VERI (release 1.4.9): cache in memoria di
// commenti e reazioni condivisi per momento, letti dalle
// sottocollezioni moments/{id}/comments e moments/{id}/reactions
// tramite socialService. Il feed e il rullo Video disegnano SOLO
// da qui per i momenti veri: niente più conteggi «di dispositivo»
// presentati come se fossero di tutti. I momenti di esempio della
// demo locale (simulated) restano sul percorso locale dichiarato.
// ---------------------------------------------------------------
const socialCache = { comments: new Map(), reactions: new Map() };

async function refreshMomentSocial(momentId) {
  try { socialCache.comments.set(momentId, await socialService.listComments(momentId)); }
  catch { /* lettura non riuscita: resta la copia precedente */ }
  try { socialCache.reactions.set(momentId, await socialService.listReactions(momentId)); }
  catch { /* lettura non riuscita: resta la copia precedente */ }
}

async function refreshSocialFor(momentIds) {
  const ids = [...new Set((momentIds || []).map(String).filter(Boolean))];
  await Promise.all(ids.map(id => refreshMomentSocial(id)));
}

// Reazione («like» = Mi piace, «complimenti») su un momento vero:
// scrittura condivisa con esito dichiarato. Sui momenti di
// esempio resta il comportamento locale della demo.
async function handleMomentReaction(momentId, kind) {
  const moment = allMoments().find(m => m.id === momentId);
  const label = kind === 'like' ? 'Reazione «Mi piace»' : kind === 'complimenti' ? 'Complimenti' : `Reazione ${kind}`;
  if (!moment || moment.simulated) {
    if (kind === 'like') { state = toggleReaction(state, momentId); }
    else {
      const wasGiven = (state.complimentiIds || []).includes(momentId);
      state = toggleComplimenti(state, momentId);
      toast(wasGiven ? 'Complimenti rimossi.' : '👏 Complimenti inviati!');
    }
    saveState(); renderFeed(); if (currentView === 'video') renderVideoFeed();
    return;
  }
  try {
    const result = await socialService.toggleReaction(momentId, { fromId: currentAccountId(), fromName: currentDisplayName(), kind });
    if (!result.ok) {
      noteWriteOutcome(label, false, (result.errors || []).join(' '));
      toast(`${label} non salvata: ${(result.errors || []).join(' ')}`);
      return;
    }
    noteWriteOutcome(label, true);
    if (kind === 'complimenti') toast(result.active ? '👏 Complimenti inviati!' : 'Complimenti rimossi.');
    await refreshMomentSocial(momentId);
  } catch (error) {
    noteWriteOutcome(label, false, error);
    toast(`${label} non salvata (${techErrorCode(error)}). Controlla la connessione e riprova.`);
  }
  renderFeed(); if (currentView === 'video') renderVideoFeed();
}

// Invio di un commento a un momento vero: scrittura condivisa.
// Se la scrittura fallisce il commento NON viene salvato in
// locale fingendo che sia pubblico: l'errore si legge, col
// codice tecnico, e resta nella diagnostica del Menù.
async function submitMomentComment(momentId, text) {
  const moment = allMoments().find(m => m.id === momentId);
  if (!moment || moment.simulated) {
    state = addComment(state, momentId, text);
    saveState(); renderFeed();
    toast('Commento salvato solo su questo dispositivo (contenuto di esempio della demo).');
    return;
  }
  try {
    const result = await socialService.addComment(momentId, {
      authorId: currentAccountId(),
      authorName: currentDisplayName(),
      authorPhotoURL: currentUserPhotoURL(),
      text
    });
    if (!result.ok) {
      noteWriteOutcome('Commento', false, (result.errors || []).join(' '));
      toast(`Commento non pubblicato: ${(result.errors || []).join(' ')}`);
      return;
    }
    noteWriteOutcome('Commento', true);
    await refreshMomentSocial(momentId);
    renderFeed();
    toast('Commento pubblicato: lo vedono tutti gli iscritti.');
  } catch (error) {
    noteWriteOutcome('Commento', false, error);
    toast(`Commento non pubblicato (${techErrorCode(error)}). Controlla la connessione e riprova.`);
  }
}

async function deleteCloudComment(momentId, commentId) {
  try {
    const result = await socialService.removeComment(momentId, commentId);
    if (!result.ok) {
      noteWriteOutcome('Cancellazione commento', false, (result.errors || []).join(' '));
      toast(`Commento non eliminato: ${(result.errors || []).join(' ')}`);
      return;
    }
    noteWriteOutcome('Cancellazione commento', true);
    await refreshMomentSocial(momentId);
    renderFeed();
    toast('Commento eliminato.');
  } catch (error) {
    noteWriteOutcome('Cancellazione commento', false, error);
    toast(`Commento non eliminato (${techErrorCode(error)}).`);
  }
}

// ---------------------------------------------------------------
// SELETTORE EMOJI COMPLETO + GIF CON RICERCA (release 1.5.5,
// richiesta di Ivan: «tantissime emozioni e tanti GIF, come
// WhatsApp e TikTok»). Un solo pannello (#emoji-picker in
// index.html) usato OVUNQUE si compone: chat, commenti a post e
// storie, didascalie, creazione post, creazione storia, chat
// delle dirette e reazioni libere a post e messaggi.
// Modalità: «insert» (inserisce nel campo di testo collegato),
// «reaction» (consegna l'emoji a onPick). La scheda GIF compare
// solo quando il chiamante sa cosa fare di una GIF (onGifPick):
// in chat invia il messaggio GIF, nelle storie e nei post la
// allega come media animato. Senza chiave del provider
// (src/gif-config.js) la scheda mostra «GIF in arrivo» e nessuna
// chiamata parte.
// ---------------------------------------------------------------
const gifService = createGifService({ config: GIF_CONFIG });
const emojiStorage = {
  getItem(key) { try { return window.localStorage.getItem(key); } catch { return null; } },
  setItem(key, value) { try { window.localStorage.setItem(key, value); } catch { /* storage non disponibile */ } }
};
let emojiPickerCtx = null;
let emojiPickerWired = false;
let emojiPickerCategory = 'recenti';
let gifTrendingCache = null;
let gifSearchTimer = null;

function emojiEntriesForCategory(categoryId) {
  if (categoryId === 'recenti') {
    const byEmoji = new Map(ALL_EMOJIS.map(e => [e.emoji, e]));
    return loadEmojiRecents(emojiStorage, currentAccountId())
      .map(emoji => byEmoji.get(emoji) || { emoji, name: emoji, category: 'recenti' });
  }
  const category = EMOJI_CATEGORIES.find(c => c.id === categoryId) || EMOJI_CATEGORIES[0];
  return category.emojis.map(([emoji, name]) => ({ emoji, name, category: category.id }));
}

function renderEmojiPickerGrid() {
  const picker = document.querySelector('#emoji-picker');
  if (!picker) return;
  const catsEl = picker.querySelector('[data-picker-cats]');
  const gridEl = picker.querySelector('[data-picker-grid]');
  const searchEl = picker.querySelector('[data-picker-search]');
  const query = String(searchEl?.value || '').trim();
  // Recenti vuoti ≠ pannello vuoto (1.7.6 — stesso difetto delle
  // reazioni in chat): chi non ha mai scelto un'emoji da questo
  // pannello trovava la categoria «Recenti» vuota con «Nessuna
  // emoji trovata», come se le emoji non esistessero. Senza una
  // ricerca attiva e con i recenti vuoti si ripiega sulla prima
  // categoria vera (cuori e gesti restano nelle loro schede,
  // sempre raggiungibili dalla riga delle categorie).
  if (!query && emojiPickerCategory === 'recenti' && emojiEntriesForCategory('recenti').length === 0) {
    emojiPickerCategory = EMOJI_CATEGORIES[0].id;
  }
  const cats = [{ id: 'recenti', name: 'Recenti', icon: '🕐' }, ...EMOJI_CATEGORIES];
  catsEl.innerHTML = cats.map(c => `<button type="button" class="emoji-cat${!query && emojiPickerCategory === c.id ? ' active' : ''}" data-picker-cat="${escapeHtml(c.id)}" title="${escapeHtml(c.name)}" aria-label="${escapeHtml(c.name)}">${c.icon}</button>`).join('');
  const entries = query ? searchEmojis(query) : emojiEntriesForCategory(emojiPickerCategory);
  gridEl.innerHTML = entries.length
    ? entries.map(e => `<button type="button" class="emoji-cell" data-picker-emoji="${escapeHtml(e.emoji)}" title="${escapeHtml(e.name)}" aria-label="${escapeHtml(e.name)}">${e.emoji}</button>`).join('')
    : '<p class="muted emoji-empty">Nessuna emoji trovata: prova con un\'altra parola.</p>';
}

async function renderGifPickerGrid(term = '') {
  const picker = document.querySelector('#emoji-picker');
  if (!picker) return;
  const noteEl = picker.querySelector('[data-gif-note]');
  const gridEl = picker.querySelector('[data-gif-grid]');
  if (!gridEl) return;
  // Le MIE GIF personali (1.7.2, punto C): create da me con
  // «Crea GIF», salvate accanto agli sticker personali. Si
  // vedono e si mandano anche se il servizio GIF esterno non
  // è collegato: sono file miei, non del fornitore. Il tocco
  // usa lo stesso aggancio delle GIF del fornitore
  // (data-gif-item + data-gif-url): parte come GIF animata.
  const mineEl = picker.querySelector('[data-gif-mine]');
  if (mineEl) {
    // Difensivo come per gli sticker (1.7.4): un servizio dei
    // contenuti personali guasto non deve uccidere la scheda
    // GIF del fornitore, che viene disegnata qui sotto.
    const mine = typeof stickerService?.listMyGifs === 'function'
      ? await stickerService.listMyGifs(currentAccountId()).catch(() => [])
      : [];
    if (emojiPickerCtx == null) return;
    mineEl.innerHTML = mine.length
      ? mine.map(g => `<button type="button" class="gif-cell" data-gif-item="mia-${escapeHtml(g.id)}" data-gif-url="${escapeHtml(g.remoteUrl)}" data-gif-title="La mia GIF"><img src="${escapeHtml(g.remoteUrl)}" alt="Una mia GIF personale"></button>`).join('')
      : '<p class="muted emoji-empty">Non hai ancora GIF tue: creane una da un video o una foto col pulsante qui sotto.</p>';
  }
  if (!isGifConfigured(GIF_CONFIG)) {
    // Senza chiave: la scheda lo dice e NON parte nessuna
    // chiamata (il servizio stesso rifiuta senza chiave).
    if (noteEl) noteEl.hidden = false;
    gridEl.innerHTML = '';
    return;
  }
  if (noteEl) noteEl.hidden = true;
  gridEl.innerHTML = '<p class="muted emoji-empty">Carico le GIF…</p>';
  let result;
  if (term) {
    result = await gifService.search(term);
  } else if (gifTrendingCache) {
    result = gifTrendingCache;
  } else {
    // Cache PERSISTENTE della tendenza (1.7.5 — riprova reale
    // del 2027-01-01, GIF e sticker «morti»): la chiave GIPHY
    // beta concede 100 chiamate all'ora CONDIVISE da tutti
    // gli utenti — una famiglia che prova e riprova le brucia
    // in fretta e poi la scheda resta vuota per tutti. La
    // tendenza riuscita ora si conserva anche sul dispositivo
    // (10 minuti): riaprire il selettore non richiama la rete,
    // e se il limite è già stato raggiunto si mostrano le GIF
    // di poco fa invece di una scheda morta.
    try {
      const saved = JSON.parse(emojiStorage.getItem('mani-gif-trending') || 'null');
      if (saved && saved.result && saved.result.ok && (Date.now() - Number(saved.at || 0)) < 10 * 60 * 1000) {
        gifTrendingCache = saved.result;
      }
    } catch { /* cache illeggibile: si va in rete */ }
    if (gifTrendingCache) {
      result = gifTrendingCache;
    } else {
      result = await gifService.trending();
      // La tendenza riuscita si tiene in cache per la sessione;
      // un esito negativo (rete o limite del provider) NO: alla
      // riapertura del selettore la scheda riprova davvero.
      if (result.ok) {
        gifTrendingCache = result;
        try { emojiStorage.setItem('mani-gif-trending', JSON.stringify({ at: Date.now(), result })); } catch { /* archiviazione piena: resta la cache di sessione */ }
      }
    }
  }
  if (emojiPickerCtx == null) return;
  // Esiti distinti (1.7.1, punto 13): limite del provider,
  // errore di rete/servizio e «nessun risultato» NON sono la
  // stessa cosa — prima ogni fallimento diventava «Nessuna
  // GIF trovata» e il guasto vero restava invisibile.
  if (!result.ok) {
    const message = result.rateLimited
      ? (result.errors?.[0] || 'Troppe richieste GIF in questo momento: riprova tra poco.')
      : (result.errors?.[0] || 'Le GIF non rispondono: controlla la connessione e riprova.');
    gridEl.innerHTML = `<p class="muted emoji-empty">${escapeHtml(message)}</p>`;
    return;
  }
  gridEl.innerHTML = result.items.length
    ? result.items.map(item => `<button type="button" class="gif-cell" data-gif-item="${escapeHtml(item.id)}" data-gif-url="${escapeHtml(item.url)}" data-gif-title="${escapeHtml(item.title)}"><img src="${escapeHtml(item.previewUrl)}" alt="${escapeHtml(item.title)}" loading="lazy"></button>`).join('')
    : '<p class="muted emoji-empty">Nessuna GIF trovata per questa ricerca.</p>';
}

// Scheda STICKER del selettore (1.7.1, punto 14): pacchetto
// base (emoji grandi pronte) + sticker personali dell'utente
// (creati dalle sue foto con l'editor). Il tocco consegna lo
// sticker a onStickerPick del chiamante (in chat: invio).
async function renderStickerPickerGrid() {
  const picker = document.querySelector('#emoji-picker');
  if (!picker) return;
  const baseEl = picker.querySelector('[data-sticker-grid]');
  const mineEl = picker.querySelector('[data-sticker-mine]');
  if (baseEl) {
    baseEl.innerHTML = BASE_STICKER_PACK.map(s => `<button type="button" class="sticker-cell" data-sticker-base="${escapeHtml(s.id)}" aria-label="Sticker ${escapeHtml(s.name)}">${s.emoji}</button>`).join('');
  }
  if (mineEl) {
    mineEl.innerHTML = '<p class="muted emoji-empty">Carico i tuoi sticker…</p>';
    // Il servizio dei contenuti personali si interroga in modo
    // difensivo (1.7.4): se non fosse disponibile, la sezione
    // personale resta vuota ma il pacchetto base qui sopra e il
    // resto del pannello devono vivere — mai un'intera scheda
    // morta per un pezzo solo guasto.
    const mine = typeof stickerService?.listMyStickers === 'function'
      ? await stickerService.listMyStickers(currentAccountId()).catch(() => [])
      : [];
    if (emojiPickerCtx == null) return;
    mineEl.innerHTML = mine.length
      ? mine.map(s => `<button type="button" class="sticker-cell" data-sticker-mine-item="${escapeHtml(s.id)}" data-sticker-url="${escapeHtml(s.remoteUrl)}" aria-label="Il tuo sticker"><img src="${escapeHtml(s.remoteUrl)}" alt="Sticker personale"></button>`).join('')
      : '<p class="muted emoji-empty">Non hai ancora sticker tuoi: creane uno da una foto col pulsante qui sotto.</p>';
  }
}

function setEmojiPickerTab(tab) {
  const picker = document.querySelector('#emoji-picker');
  if (!picker) return;
  picker.querySelectorAll('[data-picker-tab]').forEach(btn => btn.classList.toggle('active', btn.dataset.pickerTab === tab));
  picker.querySelectorAll('[data-picker-pane]').forEach(pane => { pane.hidden = pane.dataset.pickerPane !== tab; });
  if (tab === 'gif') renderGifPickerGrid(String(picker.querySelector('[data-gif-search]')?.value || '').trim());
  else if (tab === 'sticker') renderStickerPickerGrid();
  else renderEmojiPickerGrid();
}

function openEmojiPicker({ mode = 'insert', input = null, onPick = null, onGifPick = null, onStickerPick = null, initialTab = 'emoji' } = {}) {
  const picker = document.querySelector('#emoji-picker');
  // Mai un tocco morto (1.7.4 — prova reale del 2026-12-31:
  // emoticon, GIF, sticker, «Crea GIF» e «Crea sticker» davano
  // tutti l'impressione di non funzionare, senza nessun
  // avviso): se il pannello non è nella pagina (guscio e codice
  // di versioni diverse, caricamento incompleto), il pulsante
  // non resta muto — si dice cosa è successo e cosa fare.
  if (!picker) { toast('Il pannello di emoji, GIF e sticker non è caricato: ricarica l’app e riprova.'); return; }
  initEmojiPicker();
  emojiPickerCtx = { mode, input, onPick, onGifPick, onStickerPick };
  // La scheda GIF si vede solo dove una GIF si può usare;
  // quella Sticker solo dove uno sticker si può inviare.
  const gifTab = picker.querySelector('[data-picker-tab="gif"]');
  if (gifTab) gifTab.hidden = !onGifPick;
  const stickerTab = picker.querySelector('[data-picker-tab="sticker"]');
  if (stickerTab) stickerTab.hidden = !onStickerPick;
  picker.hidden = false;
  setEmojiPickerTab(initialTab === 'gif' && !onGifPick ? 'emoji' : initialTab === 'sticker' && !onStickerPick ? 'emoji' : initialTab);
}

// Apertura diretta sulla scheda Sticker dalla chat (1.7.1).
function openChatStickerPicker(root, me, conv, showChatError) {
  openEmojiPicker({
    mode: 'insert',
    initialTab: 'sticker',
    input: root.querySelector('#chat-form [name="text"]'),
    onStickerPick: async sticker => {
      const payload = sticker.url
        ? { mediaUrl: sticker.url, mediaType: 'sticker', text: '' }
        : { mediaType: 'sticker', stickerEmoji: sticker.emoji, text: '' };
      const result = await chatService.sendMediaMessage(conv.id, me, payload).catch(() => ({ ok: false, errors: ['Invio non riuscito: controlla la connessione e riprova.'] }));
      if (!result.ok) { showChatError(result.errors.join(' ')); return; }
      renderConversationThread(root, me);
    }
  });
}

function closeEmojiPicker() {
  const picker = document.querySelector('#emoji-picker');
  if (picker) picker.hidden = true;
  emojiPickerCtx = null;
}

function pickEmojiFromPicker(emoji) {
  if (!emojiPickerCtx) return;
  pushEmojiRecent(emojiStorage, currentAccountId(), emoji);
  if (emojiPickerCtx.mode === 'reaction') {
    const callback = emojiPickerCtx.onPick;
    closeEmojiPicker();
    if (callback) callback(emoji);
    return;
  }
  const input = emojiPickerCtx.input;
  if (input) {
    const next = insertTextAtCursor(input.value, emoji, input.selectionStart, input.selectionEnd);
    input.value = next.text;
    input.focus();
    try { input.setSelectionRange(next.caret, next.caret); } catch { /* campo senza selezione testuale */ }
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }
  renderEmojiPickerGrid();
}

function initEmojiPicker() {
  if (emojiPickerWired) return;
  const picker = document.querySelector('#emoji-picker');
  if (!picker) return;
  emojiPickerWired = true;
  picker.addEventListener('click', event => {
    if (event.target === picker) { closeEmojiPicker(); return; }
    const closeBtn = event.target.closest('[data-picker-close]');
    if (closeBtn) { closeEmojiPicker(); return; }
    const tabBtn = event.target.closest('[data-picker-tab]');
    if (tabBtn) { setEmojiPickerTab(tabBtn.dataset.pickerTab); return; }
    const catBtn = event.target.closest('[data-picker-cat]');
    if (catBtn) { emojiPickerCategory = catBtn.dataset.pickerCat; renderEmojiPickerGrid(); return; }
    const emojiBtn = event.target.closest('[data-picker-emoji]');
    if (emojiBtn) { pickEmojiFromPicker(emojiBtn.dataset.pickerEmoji); return; }
    const gifBtn = event.target.closest('[data-gif-item]');
    if (gifBtn && emojiPickerCtx?.onGifPick) {
      const callback = emojiPickerCtx.onGifPick;
      const item = { id: gifBtn.dataset.gifItem, url: gifBtn.dataset.gifUrl, title: gifBtn.dataset.gifTitle || 'GIF' };
      closeEmojiPicker();
      callback(item);
    }
    const stickerBaseBtn = event.target.closest('[data-sticker-base]');
    if (stickerBaseBtn && emojiPickerCtx?.onStickerPick) {
      const callback = emojiPickerCtx.onStickerPick;
      const packItem = BASE_STICKER_PACK.find(s => s.id === stickerBaseBtn.dataset.stickerBase);
      closeEmojiPicker();
      if (packItem) callback({ emoji: packItem.emoji });
      return;
    }
    const stickerMineBtn = event.target.closest('[data-sticker-mine-item]');
    if (stickerMineBtn && emojiPickerCtx?.onStickerPick) {
      const callback = emojiPickerCtx.onStickerPick;
      const url = stickerMineBtn.dataset.stickerUrl;
      closeEmojiPicker();
      if (url) callback({ url });
      return;
    }
    const stickerCreateBtn = event.target.closest('[data-sticker-create]');
    if (stickerCreateBtn) { openStickerEditor(); }
    const gifCreateBtn = event.target.closest('[data-gif-create]');
    if (gifCreateBtn) { closeEmojiPicker(); openGifEditor(); }
  });
  picker.querySelector('[data-picker-search]')?.addEventListener('input', () => renderEmojiPickerGrid());
  picker.querySelector('[data-gif-search]')?.addEventListener('input', event => {
    clearTimeout(gifSearchTimer);
    const term = String(event.target.value || '').trim();
    gifSearchTimer = setTimeout(() => renderGifPickerGrid(term), 350);
  });
}

// ---------------------------------------------------------------
// EDITOR STICKER DA FOTO (1.7.1, punto 14): foto scelta →
// ritaglio quadrato 512×512 (zoom col cursore, spostamento
// trascinando) → caricamento sullo spazio esterno → documento
// nella collezione «stickers» del proprietario. Il ritaglio è
// calcolato da computeStickerCrop (src/stickers.js): la stessa
// matematica coperta dai test.
// ---------------------------------------------------------------
const stickerEditorState = { image: null, zoom: 1, panX: 0, panY: 0, wired: false, drag: null };

function drawStickerCanvas() {
  const editor = document.querySelector('#sticker-editor');
  const canvas = editor?.querySelector('[data-sticker-canvas]');
  const img = stickerEditorState.image;
  if (!canvas || !img) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const crop = computeStickerCrop(img.naturalWidth || img.width, img.naturalHeight || img.height, stickerEditorState);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, crop.sx, crop.sy, crop.side, crop.side, 0, 0, canvas.width, canvas.height);
}

function openStickerEditor() {
  const editor = document.querySelector('#sticker-editor');
  // Mai silenzio (1.7.2, punto A): se l'editor non c'è nel DOM
  // (versione vecchia in cache, pagina parziale), l'app lo
  // DICHIARA invece di non fare niente al tocco.
  if (!editor) { toast('Editor degli sticker non disponibile in questa versione: ricarica l’app e riprova.'); return; }
  wireStickerEditor();
  editor.hidden = false;
}

function closeStickerEditor() {
  const editor = document.querySelector('#sticker-editor');
  if (editor) editor.hidden = true;
}

function wireStickerEditor() {
  if (stickerEditorState.wired) return;
  const editor = document.querySelector('#sticker-editor');
  if (!editor) return;
  const fileInput = editor.querySelector('[data-sticker-file]');
  // Scelta foto (1.7.2, punto A): NESSUN click() programmatico —
  // l'input sta dentro l'etichetta «Scegli una foto» e il tocco
  // cade diretto su di lui (vedi index.html). Se l'input manca,
  // si dichiara, non si tace.
  if (!fileInput) { toast('Scelta della foto non disponibile in questa versione: ricarica l’app e riprova.'); return; }
  stickerEditorState.wired = true;
  const cropBox = editor.querySelector('[data-sticker-crop-box]');
  const errorEl = editor.querySelector('[data-sticker-error]');
  const showError = message => { if (errorEl) { errorEl.textContent = message || ''; errorEl.hidden = !message; } };
  editor.querySelectorAll('[data-sticker-editor-close]').forEach(btn => btn.addEventListener('click', closeStickerEditor));
  fileInput?.addEventListener('change', () => {
    const file = fileInput.files && fileInput.files[0];
    fileInput.value = '';
    if (!file) return;
    if (!String(file.type || '').startsWith('image/')) { showError('Scegli una foto: il file scelto non è un’immagine.'); return; }
    showError('');
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      stickerEditorState.image = img;
      stickerEditorState.zoom = 1;
      stickerEditorState.panX = 0;
      stickerEditorState.panY = 0;
      const zoomInput = editor.querySelector('[data-sticker-zoom]');
      if (zoomInput) zoomInput.value = '1';
      if (cropBox) cropBox.hidden = false;
      drawStickerCanvas();
    };
    img.onerror = () => showError('Foto non leggibile: provane un’altra.');
    img.src = url;
  });
  editor.querySelector('[data-sticker-zoom]')?.addEventListener('input', event => {
    stickerEditorState.zoom = Number(event.target.value) || 1;
    drawStickerCanvas();
  });
  const canvas = editor.querySelector('[data-sticker-canvas]');
  canvas?.addEventListener('pointerdown', event => {
    stickerEditorState.drag = { x: event.clientX, y: event.clientY, panX: stickerEditorState.panX, panY: stickerEditorState.panY };
    canvas.setPointerCapture?.(event.pointerId);
  });
  canvas?.addEventListener('pointermove', event => {
    const drag = stickerEditorState.drag;
    if (!drag || !canvas.clientWidth) return;
    const scale = 2 / canvas.clientWidth;
    stickerEditorState.panX = Math.max(-1, Math.min(1, drag.panX + (event.clientX - drag.x) * scale));
    stickerEditorState.panY = Math.max(-1, Math.min(1, drag.panY + (event.clientY - drag.y) * scale));
    drawStickerCanvas();
  });
  canvas?.addEventListener('pointerup', () => { stickerEditorState.drag = null; });
  canvas?.addEventListener('pointercancel', () => { stickerEditorState.drag = null; });
  editor.querySelector('[data-sticker-save]')?.addEventListener('click', async () => {
    const me = accountService.currentUser();
    if (!me) { showError('Devi essere dentro il tuo account per salvare uno sticker.'); return; }
    if (!stickerEditorState.image) { showError('Scegli prima una foto.'); return; }
    if (!mediaStorageAdapter || typeof mediaStorageAdapter.upload !== 'function') {
      showError('Lo spazio per foto e video non è configurato: lo sticker non si può salvare da qui.');
      return;
    }
    showError('');
    drawStickerCanvas();
    const blob = await new Promise(resolve => { try { canvas.toBlob(resolve, 'image/png'); } catch { resolve(null); } });
    if (!blob) { showError('Non sono riuscito a preparare lo sticker: riprova con un’altra foto.'); return; }
    const file = new File([blob], `sticker-${Date.now()}.png`, { type: 'image/png' });
    const uploaded = await mediaStorageAdapter.upload(file, { folder: 'mani-nel-mondo/stickers' }).catch(() => null);
    if (!uploaded || !uploaded.ok) {
      showError((uploaded && uploaded.errors && uploaded.errors.join(' ')) || 'Caricamento non riuscito: controlla la connessione e riprova.');
      return;
    }
    const created = await stickerService.createSticker(
      { id: me.id, name: me.name || '' },
      { remoteUrl: uploaded.remoteUrl, remoteId: uploaded.remoteId || '' }
    ).catch(() => ({ ok: false, errors: ['Salvataggio non riuscito.'] }));
    if (!created.ok) { showError((created.errors || []).join(' ')); return; }
    closeStickerEditor();
    toast('Sticker salvato: lo trovi tra «I tuoi sticker» nel selettore della chat.');
    if (emojiPickerCtx) renderStickerPickerGrid();
  });
}

// ---------------------------------------------------------------
// EDITOR «CREA GIF» (1.7.2, punto C): file scelto (video breve
// o foto) → fotogrammi su canvas → file GIF89a vero costruito
// da src/gif-crea.js → caricamento sullo spazio esterno →
// documento kind:'gif' nella collezione «stickers» (stesso
// servizio degli sticker personali). Da un video: fino a
// PERSONAL_GIF_FRAMES fotogrammi campionati su tutta la durata
// (max ~6 secondi) → GIF animata. Da una foto: un fotogramma →
// GIF ferma, dichiarato nella schermata. Ogni errore è visibile
// nella riga errore dell'editor: mai un tocco muto.
// ---------------------------------------------------------------
const gifEditorState = { file: null, kind: '', url: '', wired: false, busy: false };

function openGifEditor() {
  const editor = document.querySelector('#gif-editor');
  if (!editor) { toast('Editor delle GIF non disponibile in questa versione: ricarica l’app e riprova.'); return; }
  wireGifEditor();
  editor.hidden = false;
}

function closeGifEditor() {
  const editor = document.querySelector('#gif-editor');
  if (editor) editor.hidden = true;
  if (gifEditorState.url) { try { URL.revokeObjectURL(gifEditorState.url); } catch { /* già revocato */ } }
  gifEditorState.file = null;
  gifEditorState.kind = '';
  gifEditorState.url = '';
}

function loadGifSourceImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('foto illeggibile'));
    img.src = url;
  });
}

function seekVideoTo(video, time) {
  return new Promise((resolve, reject) => {
    const onSeeked = () => { cleanup(); resolve(); };
    const onError = () => { cleanup(); reject(new Error('video illeggibile')); };
    const cleanup = () => { video.removeEventListener('seeked', onSeeked); video.removeEventListener('error', onError); };
    video.addEventListener('seeked', onSeeked);
    video.addEventListener('error', onError);
    try { video.currentTime = time; } catch { cleanup(); reject(new Error('video illeggibile')); }
  });
}

// Fotogrammi RGBA del file scelto, già alla larghezza della
// GIF personale. Foto: 1 fotogramma. Video: campionamento
// uniforme sulla durata (massimo ~6 secondi di video).
async function captureGifFrames(state) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('canvas non disponibile');
  if (state.kind === 'image') {
    const img = await loadGifSourceImage(state.url);
    const scale = Math.min(1, PERSONAL_GIF_WIDTH / Math.max(1, img.naturalWidth || img.width));
    canvas.width = Math.max(1, Math.round((img.naturalWidth || img.width) * scale));
    canvas.height = Math.max(1, Math.round((img.naturalHeight || img.height) * scale));
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return { width: canvas.width, height: canvas.height, frames: [quantizeRgbaToIndices(ctx.getImageData(0, 0, canvas.width, canvas.height).data, canvas.width, canvas.height)], delayCs: PERSONAL_GIF_DELAY_CS };
  }
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';
  video.src = state.url;
  await new Promise((resolve, reject) => {
    video.onloadedmetadata = () => resolve();
    video.onerror = () => reject(new Error('video illeggibile'));
  });
  const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
  if (!duration || !video.videoWidth || !video.videoHeight) throw new Error('video illeggibile');
  const span = Math.min(duration, 6);
  const scale = Math.min(1, PERSONAL_GIF_WIDTH / video.videoWidth);
  canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
  canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
  const frames = [];
  for (let i = 0; i < PERSONAL_GIF_FRAMES; i++) {
    const t = Math.min(duration - 0.05, (i + 0.5) * span / PERSONAL_GIF_FRAMES);
    await seekVideoTo(video, Math.max(0, t));
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    frames.push(quantizeRgbaToIndices(ctx.getImageData(0, 0, canvas.width, canvas.height).data, canvas.width, canvas.height));
  }
  const delayCs = Math.max(5, Math.round(span * 100 / PERSONAL_GIF_FRAMES));
  return { width: canvas.width, height: canvas.height, frames, delayCs };
}

function wireGifEditor() {
  if (gifEditorState.wired) return;
  const editor = document.querySelector('#gif-editor');
  if (!editor) return;
  const fileInput = editor.querySelector('[data-gif-file]');
  if (!fileInput) { toast('Scelta del file non disponibile in questa versione: ricarica l’app e riprova.'); return; }
  gifEditorState.wired = true;
  const previewBox = editor.querySelector('[data-gif-preview-box]');
  const previewImg = editor.querySelector('[data-gif-preview-img]');
  const previewVideo = editor.querySelector('[data-gif-preview-video]');
  const previewNote = editor.querySelector('[data-gif-preview-note]');
  const errorEl = editor.querySelector('[data-gif-error]');
  const showError = message => { if (errorEl) { errorEl.textContent = message || ''; errorEl.hidden = !message; } };
  editor.querySelectorAll('[data-gif-editor-close]').forEach(btn => btn.addEventListener('click', closeGifEditor));
  fileInput.addEventListener('change', () => {
    const file = fileInput.files && fileInput.files[0];
    fileInput.value = '';
    if (!file) return;
    const kind = String(file.type || '').startsWith('video/') ? 'video' : String(file.type || '').startsWith('image/') ? 'image' : '';
    if (!kind) { showError('Questo file non va bene: scegli un video breve o una foto.'); return; }
    showError('');
    if (gifEditorState.url) { try { URL.revokeObjectURL(gifEditorState.url); } catch { /* già revocato */ } }
    gifEditorState.file = file;
    gifEditorState.kind = kind;
    gifEditorState.url = URL.createObjectURL(file);
    if (previewImg) { previewImg.hidden = kind !== 'image'; if (kind === 'image') previewImg.src = gifEditorState.url; }
    if (previewVideo) { previewVideo.hidden = kind !== 'video'; if (kind === 'video') previewVideo.src = gifEditorState.url; else previewVideo.removeAttribute('src'); }
    if (previewNote) previewNote.textContent = kind === 'video'
      ? 'Da questo video nasce una GIF animata vera (fotogrammi campionati, massimo ~6 secondi).'
      : 'Da questa foto nasce una GIF ferma (un solo fotogramma).';
    if (previewBox) previewBox.hidden = false;
  });
  editor.querySelector('[data-gif-save]')?.addEventListener('click', async () => {
    if (gifEditorState.busy) return;
    const me = accountService.currentUser();
    if (!me) { showError('Devi essere dentro il tuo account per salvare una GIF.'); return; }
    if (!gifEditorState.file) { showError('Scegli prima un video o una foto.'); return; }
    if (!mediaStorageAdapter || typeof mediaStorageAdapter.upload !== 'function') {
      showError('Lo spazio per foto e video non è configurato: la GIF non si può salvare da qui.');
      return;
    }
    gifEditorState.busy = true;
    showError('');
    try {
      const captured = await captureGifFrames(gifEditorState);
      const bytes = encodeGif(captured);
      const file = new File([bytes], `gif-personale-${Date.now()}.gif`, { type: 'image/gif' });
      const uploaded = await mediaStorageAdapter.upload(file, { folder: 'mani-nel-mondo/gif' }).catch(() => null);
      if (!uploaded || !uploaded.ok) {
        showError((uploaded && uploaded.errors && uploaded.errors.join(' ')) || 'Caricamento non riuscito: controlla la connessione e riprova.');
        return;
      }
      const created = await stickerService.createPersonalGif(
        { id: me.id, name: me.name || '' },
        { remoteUrl: uploaded.remoteUrl, remoteId: uploaded.remoteId || '' }
      ).catch(() => ({ ok: false, errors: ['Salvataggio non riuscito.'] }));
      if (!created.ok) { showError((created.errors || []).join(' ')); return; }
      closeGifEditor();
      toast('GIF salvata: la trovi tra «Le tue GIF» nel pannello GIF e sticker della chat.');
    } catch {
      showError('Non sono riuscito a creare la GIF da questo file: prova con un video più breve o con un’altra foto.');
    } finally {
      gifEditorState.busy = false;
    }
  });
}

// Pulsanti «😊» generici nei moduli (commenti, storie, post,
// dirette): aprono il selettore in modalità inserimento sul
// campo di testo dello STESSO modulo.
function wireEmojiOpenButtons(root) {
  (root || document).querySelectorAll('[data-emoji-open]').forEach(btn => {
    if (btn.dataset.emojiWired) return;
    btn.dataset.emojiWired = '1';
    btn.addEventListener('click', () => {
      const form = btn.closest('form') || btn.parentElement;
      const input = form?.querySelector('textarea, input[name="comment"], input[name="text"], input[type="text"], input:not([type])');
      openEmojiPicker({ mode: 'insert', input: input || null });
    });
  });
}

function allMoments() {
  // I momenti dei profili di esempio esistono SOLO nella demo
  // locale dichiarata: con il cloud attivo (o in attesa di
  // connessione) il feed mostra solo contenuti veri.
  const examples = demoContentVisible()
    ? visibleProfiles(EXAMPLE_PROFILES, state).map(p => ({...p, title:p.story, localOnly:false}))
    : [];
  // Fusione per id: prima i momenti letti dall'archivio condiviso
  // (propri già pubblicati e post degli altri iscritti), poi le
  // copie locali non ancora pubblicate (bozze e pubblicazioni
  // fallite per rete assente), senza doppioni.
  const byId = new Map();
  for (const m of remoteMoments) byId.set(m.id, m);
  for (const m of state.moments) if (!byId.has(m.id)) byId.set(m.id, m);
  return [...byId.values(), ...examples]
    .sort((a,b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
}


function currentNavigationEntry() {
  return navigationStack[navigationStack.length - 1] || { view: 'video', catalogMode: 'people', esploraTab: 'grid', modal: null };
}

function updateBackButton() {
  const button = $('#back-button');
  if (!button) return;
  const canGoBack = navigationStack.length > 1 || $('#report-dialog')?.open;
  button.disabled = !canGoBack;
  button.setAttribute('aria-disabled', String(!canGoBack));
}

function applyNavigationEntry(entry) {
  // Ogni cambio schermata chiude il visualizzatore storie se è
  // aperto (1.5.1): l'overlay non deve restare sopra le altre
  // schermate («rimane sempre la storia aperta ovunque»).
  if (isStoryViewerOpen()) closeStory();
  // Cancello della regola «accesso solo con iscrizione»: da sloggati
  // ogni schermata di contenuti richiesta viene mostrata come
  // schermata di accesso, e la barra di navigazione resta nascosta
  // (classe auth-locked sul body, regola in styles.css).
  currentView = gatedView(entry.view || 'feed');
  document.body.classList.toggle('auth-locked', !isAuthenticated());
  // Nei Video a tutto schermo la barra bassa diventa scura e la
  // barra alta si nasconde: esperienza immersiva stile TikTok.
  document.body.classList.toggle('in-video', currentView === 'video');
  // Schermate principali (le cinque schede): la barra alta non
  // mostra «Indietro», come nella bozza approvata (1.7.0).
  document.body.classList.toggle('on-tab-view', ['feed', 'video', 'esplora', 'assistant', 'messages', 'profile'].includes(currentView));
  catalogMode = entry.catalogMode || 'people';
  if (entry.esploraTab) esploraTab = entry.esploraTab;
  document.querySelectorAll('.bottom-nav button').forEach(btn => btn.classList.toggle('selected', btn.dataset.view === currentView));
  document.querySelectorAll('.view').forEach(view => view.classList.toggle('active', view.id === `view-${currentView}`));
  document.querySelectorAll('[data-catalog]').forEach(btn => btn.classList.toggle('selected', btn.dataset.catalog === catalogMode));
  const dialog = $('#report-dialog');
  if (entry.modal === 'report' && !dialog.open) dialog.showModal();
  if (!entry.modal && dialog.open) dialog.close();
  if (currentView === 'esplora') { applyEsploraTab(); renderCatalog(); }
  if (currentView === 'video') renderVideoFeed();
  // Entrando nelle DIRETTE (1.7.7): la schermata si ridisegna
  // SUBITO (prima la lista si aggiornava solo all'avvio o dopo
  // certe azioni: una diretta appena partita non compariva a
  // chi entrava), il generatore di token si risveglia in
  // anticipo e un giro ogni 30 secondi tiene la lista fresca
  // per chi resta a guardare SENZA una diretta aperta. Fuori
  // dalla schermata il giro si ferma.
  if (currentView === 'live') { renderLive(); warmUpTokenServer(); startLivesRefresh(); }
  if (currentView !== 'live') stopLivesRefresh();
  if (currentView === 'messages') renderMessages();
  if (currentView === 'assistant') renderAssistant();
  if (currentView === 'calendario') renderCalendario();
  if (currentView === 'create') renderStorySpotifyMusic();
  if (currentView === 'contatti') renderContacts();
  if (currentView === 'mappa') renderMappaFull();
  if (currentView === 'person') renderPersonProfile();
  if (currentView === 'gruppo') renderGroupDetail();
  if (currentView === 'duetto') renderDuetStudio();
  if (currentView !== 'duetto') stopDuetStudio();
  if (currentView !== 'messages') stopMessagesPolling();
  if (currentView !== 'video') stopVideoFeedPlayback();
  // Fuori da Dirette e Video, ogni sessione di visione come
  // pubblico si chiude (1.4.8): niente canali Agora lasciati
  // aperti cambiando schermata.
  if (currentView !== 'live' && currentView !== 'video') stopLiveWatching();
  startPresenceLoops();
  updateBackButton();
  // Schermo fermo (1.7.1, punto 8): la finestra non scorre più;
  // si riporta in cima la zona contenuti.
  scrollContentTop();
}

// Riporta in cima la zona che scorre (main): con la struttura
// fissa la finestra resta ferma, è il contenuto a muoversi.
function scrollContentTop() {
  const main = document.querySelector('main');
  if (!main) return;
  if (typeof main.scrollTo === 'function') main.scrollTo({ top: 0, behavior: 'smooth' });
  else main.scrollTop = 0;
}

function navigateTo(entry, { replace = false } = {}) {
  const nextEntry = {
    view: entry.view || currentView,
    catalogMode: entry.catalogMode || catalogMode,
    esploraTab: entry.esploraTab || esploraTab,
    modal: entry.modal || null
  };
  if (replace) {
    navigationStack = [...navigationStack.slice(0, -1), nextEntry];
    history.replaceState({ maniNavigation: true, depth: navigationStack.length - 1, entry: nextEntry }, '', `#${nextEntry.view}`);
  } else {
    const before = navigationStack.length;
    navigationStack = pushNavigation(navigationStack, nextEntry);
    if (navigationStack.length > before) {
      history.pushState({ maniNavigation: true, depth: navigationStack.length - 1, entry: nextEntry }, '', `#${nextEntry.view}`);
    }
  }
  applyNavigationEntry(nextEntry);
}

function goBackInternal() {
  // Visualizzatore storie aperto: Indietro (anche quello di
  // sistema/Android) chiude PRIMA la storia (1.5.1) — prima la
  // navigazione cambiava schermata sotto l'overlay, che restava
  // visibile «ovunque».
  if (isStoryViewerOpen()) { closeStory(); return true; }
  const sheet = $('#create-sheet-wrap');
  if (sheet && !sheet.hidden) { closeCreateSheet(); return true; }
  const dialog = $('#report-dialog');
  if (dialog.open && currentNavigationEntry().modal !== 'report') {
    dialog.close();
    updateBackButton();
    return true;
  }
  if (navigationStack.length <= 1) return false;
  applyingHistory = true;
  history.back();
  return true;
}

window.__maniHandleAndroidBack = () => goBackInternal();

window.addEventListener('popstate', event => {
  const result = popNavigation(navigationStack);
  navigationStack = result.stack;
  const entry = event.state?.maniNavigation && event.state.entry ? event.state.entry : result.entry;
  // Keep the internal stack aligned with the browser/Android history entry.
  if (event.state?.maniNavigation && Number.isInteger(event.state.depth)) {
    navigationStack = navigationStack.slice(0, event.state.depth + 1);
    if (navigationStack.length === event.state.depth) navigationStack.push(entry);
    else navigationStack[event.state.depth] = entry;
  }
  applyingHistory = false;
  applyNavigationEntry(entry);
});

// Le chip statistiche nella scheda «Scopri» (renderStats) sono
// state tolte nella 1.5.1: la scheda della bozza approvata è il
// blocco gradiente col globo, senza statistiche. I conteggi di
// mestieri e Paesi restano nei cataloghi di Esplora.

// Tempo relativo come nella bozza approvata («2 h», «Ieri»):
// usato nella testata dei post, nelle righe chat e nelle
// notifiche (release 1.5.1). Senza data leggibile rende ''.
function relativeTimeLabel(iso) {
  const t = Date.parse(iso || '');
  if (!Number.isFinite(t)) return '';
  const diffMs = Date.now() - t;
  if (diffMs < 60 * 1000) return 'adesso';
  const min = Math.floor(diffMs / 60000);
  if (min < 60) return `${min} min fa`;
  const hours = Math.floor(min / 60);
  if (hours < 24) return `${hours} h fa`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'Ieri';
  if (days < 7) return `${days} g fa`;
  return new Date(t).toLocaleDateString('it-IT', { day: 'numeric', month: 'short' });
}

// Ora delle righe chat come nella bozza approvata (1.5.1):
// oggi l'orario, ieri «Ieri», nella settimana il giorno breve,
// oltre la data breve — fino alla 1.5.0 era sempre e solo HH:MM.
function chatTimeLabel(iso) {
  const t = Date.parse(iso || '');
  if (!Number.isFinite(t)) return '';
  const d = new Date(t);
  const startOfDay = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const days = Math.round((startOfDay(new Date()) - startOfDay(d)) / 86400000);
  if (days <= 0) return d.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
  if (days === 1) return 'Ieri';
  if (days < 7) return d.toLocaleDateString('it-IT', { weekday: 'short' }).replace(/\.$/, '');
  return d.toLocaleDateString('it-IT', { day: 'numeric', month: 'short' });
}

// Hashtag cliccabili nei testi del feed (release 1.3.2): il testo
// viene prima messo in sicurezza, poi i #tag diventano pulsanti.
let activeHashtag = '';
function hashtagHtml(text) {
  return escapeHtml(text).replace(/#([\p{L}\p{N}_]{2,40})/gu,
    (whole, tag) => `<button type="button" class="hashtag" data-hashtag="${escapeHtml(normalize(tag))}">#${escapeHtml(tag)}</button>`);
}

async function renderFeed() {
  // A ogni disegno del feed si rileggono i momenti dall'archivio
  // condiviso: i post degli altri iscritti (e i miei da altri
  // dispositivi) compaiono senza riavviare l'app.
  await refreshRemoteMoments();
  // Commenti e reazioni condivisi dei momenti visibili (1.4.9):
  // si leggono dalle sottocollezioni prima di disegnare, così i
  // conteggi e i commenti sotto ogni post sono quelli veri.
  await refreshSocialFor(allMoments().map(m => m.id));
  let moments = searchMoments(allMoments(), '', ['name','occupation','country','city','scene','emotion','title','story']);
  if (activeHashtag) moments = filterByHashtag(moments, activeHashtag);
  // Ordine Home (1.5.7, algoritmo in src/algoritmo.js): prima i
  // post delle persone seguite in ordine di pubblicazione, poi
  // i suggeriti intervallati e marcati «Suggerito per te».
  const homeOrder = orderHomeFeed(moments, algoContext());
  moments = homeOrder.ordered;
  const viewCountsMap = cachedViewCounts();
  // Foto del feed apribili e sfogliabili (release 1.4.8): l'elenco
  // è quello dei post VISIBILI in questo disegno del feed; il
  // visualizzatore scorre dentro questo elenco.
  const feedPhotos = photoListFromMoments(moments);
  const videos = await mediaService.listVideos();
  const hashtagBanner = activeHashtag
    ? `<div class="card hashtag-banner">Stai vedendo i contenuti con <strong>#${escapeHtml(activeHashtag)}</strong> (${moments.length}) <button type="button" class="secondary" data-hashtag-clear>Mostra tutto</button></div>`
    : '';
  // Scheda «Scopri Mani nel Mondo» (bozza approvata): sta IN
  // FONDO al feed, dopo i post — non più prima dei post come fino
  // alla 1.4.8. La Vetrina-globo resta la copertina del Profilo.
  // Forma della bozza approvata (1.5.1): blocco a tutto largo col
  // gradiente blu della Vetrina, globo centrato e testo bianco —
  // fino alla 1.5.0 era una scheda bianca orizzontale con chip e
  // pulsante, diversa dalla bozza. Il tocco apre il Profilo, dove
  // la Vetrina-globo fa da copertina (scelta di Ivan).
  const scopriCard = `<div class="card scopri-card" role="button" tabindex="0" data-goto-profile aria-label="Scopri Mani nel Mondo: apri il Profilo">
        <div class="scopri-globe" aria-hidden="true">🌍</div>
        <h3>Scopri Mani nel Mondo</h3>
        <p>Il globo con i video dei lavoratori di tutto il mondo: la vetrina che hai approvato con Laura.</p>
      </div>`;
  $('#feed').innerHTML = hashtagBanner + (moments.length ? moments.map(moment => {
    // Conteggi e commenti veri (1.4.9): per i momenti veri i
    // numeri vengono dai documenti condivisi (reazioni nella
    // sottocollezione del momento, commenti idem); i commenti
    // locali scritti prima della 1.4.9 restano visibili ma
    // DICHIARATI «solo su questo dispositivo». Per i momenti di
    // esempio della demo locale restano i conteggi locali.
    const summary = summarizeReactions(socialCache.reactions.get(moment.id) || [], currentAccountId());
    const emojiReactions = moment.simulated ? [] : summarizeEmojiReactions(socialCache.reactions.get(moment.id) || [], currentAccountId());
    const reacted = moment.simulated ? state.reactedIds.includes(moment.id) : summary.myLike;
    const count = moment.simulated ? Number(moment.reactions || 0) + (reacted ? 1 : 0) : summary.like;
    const complimenti = moment.simulated ? complimentiCount(moment, state) : summary.complimenti;
    const complimented = moment.simulated ? (state.complimentiIds || []).includes(moment.id) : summary.myComplimenti;
    const cloudComments = socialCache.comments.get(moment.id) || [];
    const localComments = state.comments[moment.id] || [];
    const commentsCount = cloudComments.length + localComments.length;
    const videoRecord = moment.videoId ? videos.find(v => v.id === moment.videoId) || null : null;
    const videoUrl = videoRecord ? mediaService.playbackUrl(videoRecord) : null;
    // Duetto (1.5.9): se il momento è un duetto, si cerca il
    // video originale per mostrarli affiancati e sincronizzati.
    const duetOriginalRecord = isDuet(moment) ? videos.find(v => v.id === moment.duetOfVideoId) || null : null;
    const duetOriginalUrl = duetOriginalRecord ? mediaService.playbackUrl(duetOriginalRecord) : null;
    // Scheda sociale come la bozza approvata da Ivan il 2026-12-29
    // (prototipo mani-redesign): testata con avatar, nome e
    // mestiere, riga con luogo ed emozione, testo, media a tutta
    // larghezza, barra azioni con i conteggi e commenti sotto.
    // Sostituisce il vecchio template «reel» rimasto dalla
    // pre-redesign (prova reale 1.4.6: per Ivan la Home sembrava
    // ancora «quella vecchia» — cornice nuova, post vecchi:
    // segnaposto enorme col ▶ gigante, pulsanti flottanti sul lato,
    // nome e testo ripetuti due volte, «Commenti locali»).
    // Tutti i ganci dati restano gli stessi (data-complimenti,
    // data-react, data-share, data-play, data-music-toggle,
    // data-report, data-block, data-delete-moment, data-hashtag,
    // form dei commenti): cambiano solo contenitori e classi.
    const titleText = String(moment.title || '').trim();
    const storyText = String(moment.story || '').trim();
    const postText = titleText && storyText && titleText !== storyText
      ? `<strong>${hashtagHtml(titleText)}</strong><br>${hashtagHtml(storyText)}`
      : hashtagHtml(storyText || titleText);
    const ownerKey = String(moment.ownerId || (moment.simulated ? moment.id : '') || '');
    const canOpenProfile = ownerKey && ownerKey !== currentAccountId();
    return `<article class="moment post">
      <div class="post-head">
        ${canOpenProfile
          ? `<button class="feed-avatar avatar-btn" type="button" data-person-open="${escapeHtml(ownerKey)}" aria-label="Apri il profilo di ${escapeHtml(moment.name)}">${avatarInnerHtml(moment)}</button>`
          : `<span class="feed-avatar">${avatarInnerHtml(moment)}</span>`}
        <div class="who">
          ${canOpenProfile
            ? `<button class="post-name-btn" type="button" data-person-open="${escapeHtml(ownerKey)}">${escapeHtml(moment.name)}</button>`
            : `<div class="name">${escapeHtml(moment.name)}</div>`}
          <div class="sub">${escapeHtml(moment.occupation)} · ${escapeHtml(moment.city || moment.country)}${relativeTimeLabel(moment.createdAt) ? ` · ${relativeTimeLabel(moment.createdAt)}` : ''} · 🌍</div>
        </div>
      </div>
      ${!activeHashtag && homeOrder.suggestedIds.has(moment.id) ? '<p class="suggested-tag">✨ Suggerito per te</p>' : ''}
      <p class="post-text">${postText}</p>
      ${hashtagsOf(moment).length ? `<p class="hashtag-row">${hashtagsOf(moment).map(tag => `<button type="button" class="hashtag" data-hashtag="${escapeHtml(tag)}">#${escapeHtml(tag)}</button>`).join(' ')}</p>` : ''}
      ${moment.liveReplay ? '<p class="replay-badge-row"><span class="replay-badge">↺ Replay della diretta</span></p>' : ''}
      ${isDuet(moment) ? `<p class="duet-credit">${escapeHtml(duetCreditLabel(moment))} <button type="button" class="linklike" data-duet-open-original="${escapeHtml(moment.duetOfMomentId)}">Guarda l’originale</button></p>` : ''}
      ${isDuet(moment) && videoUrl && duetOriginalUrl ? `<div class="duet-stage"><video controls playsinline preload="metadata" src="${escapeHtml(videoUrl)}" data-premio-moment="${escapeHtml(moment.id)}" data-duet-main></video><video playsinline preload="metadata" src="${escapeHtml(duetOriginalUrl)}" data-duet-original aria-label="Video originale del duetto"></video></div>` : ''}
      ${isDuet(moment) && videoUrl && !duetOriginalUrl ? '<p class="muted duet-missing">🎤 Duetto: il video originale non è più disponibile, resta solo la parte del duetto.</p>' : ''}
      <div class="post-media">
        ${isDuet(moment) && duetOriginalUrl
          ? ''
          : videoUrl
          ? `<video controls playsinline preload="metadata" src="${escapeHtml(videoUrl)}"${cloudinaryPosterUrl(videoUrl) ? ` poster="${escapeHtml(cloudinaryPosterUrl(videoUrl))}"` : ''} data-premio-moment="${escapeHtml(moment.id)}"${videoRecord?.musicTrackId ? ` data-music-track="${escapeHtml(videoRecord.musicTrackId)}" data-music-for="${escapeHtml(moment.id)}"` : ''}></video>${videoRecord?.remoteUrl ? '' : '<span class="simulated">Video locale</span>'}${videoRecord?.musicTrackId ? `<button type="button" class="music-toggle" data-music-toggle="${escapeHtml(moment.id)}">🎵 ${escapeHtml(videoRecord.musicTitle || 'Musica')} · attiva</button>` : ''}`
          : moment.photoUrl
          ? `<img class="moment-photo" src="${escapeHtml(cloudinarySizedUrl(moment.photoUrl, 900))}" alt="" loading="lazy" data-photo-open="${feedPhotos.findIndex(p => p.momentId === moment.id)}" role="button" tabindex="0" aria-label="Apri la foto a schermo intero">`
          : `<div class="video-sim">
        ${moment.simulated ? '<span class="simulated">Profilo e video simulati</span>' : moment.localOnly ? '<span class="simulated">Momento locale</span>' : '<span class="simulated">Senza foto/video</span>'}
        <button class="play" data-play="${escapeHtml(moment.id)}" aria-label="Anteprima momento">▶</button>
        <div><h3>${escapeHtml(moment.title || moment.story)}</h3><p>${escapeHtml(moment.scene)} · ${escapeHtml(moment.emotion)}</p></div>
      </div>`}
      </div>
      <div class="post-counts">
        <span>${count ? `👍 ${count}` : ''}${count && complimenti ? ' · ' : ''}${complimenti ? `👏 ${complimenti}` : ''}${!count && !complimenti ? 'Nessuna reazione ancora' : ''}</span>
        <span>${commentsCount} commenti${moment.videoId ? ` · ${viewCountLabel(displayViewCount(moment, viewCountsMap))}` : ''}</span>
      </div>
      <div class="post-actions">
        <button type="button" class="${reacted ? 'given' : ''}" data-react="${escapeHtml(moment.id)}">${reacted ? '❤️' : '🤍'} Mi piace</button>
        <button type="button" class="${complimented ? 'given' : ''}" data-complimenti="${escapeHtml(moment.id)}" aria-label="Fai i complimenti">👏 Complimenti</button>
        <button type="button" data-emoji-react="${escapeHtml(moment.id)}" aria-label="Reagisci con un'emoji a scelta">😊 Reagisci</button>
        <button type="button" data-comment-focus="${escapeHtml(moment.id)}">💬 Commenta</button>
        <button type="button" data-share="${escapeHtml(moment.id)}" aria-label="Condividi nei Messaggi">➤ Condividi</button>
        ${moment.videoId && String(moment.ownerId || '') !== currentAccountId() && duetsAllowedFor(moment) ? `<button type="button" data-duet="${escapeHtml(moment.id)}">🎤 Duetto</button>` : ''}
      </div>
      ${emojiReactions.length ? `<div class="emoji-chips" aria-label="Reazioni emoji">${emojiReactions.map(r => `<button type="button" class="emoji-chip${r.mine ? ' mine' : ''}" data-emoji-react-kind="${escapeHtml(moment.id)}" data-kind="${escapeHtml(r.kind)}" title="${escapeHtml(r.names.join(', '))}">${r.kind} ${r.count}</button>`).join('')}</div>` : ''}
      <div class="actions post-tools">
        <button data-report="${escapeHtml(moment.id)}">Segnala</button>
        ${moment.videoId && (moment.localOnly || String(moment.ownerId || '') === currentAccountId()) ? `<button type="button" data-duet-toggle="${escapeHtml(moment.id)}">${moment.allowDuets === false ? '🎤 Duetti vietati su questo video' : '🎤 Duetti consentiti su questo video'}</button>` : ''}
        ${moment.simulated ? `<button data-block="${escapeHtml(moment.id)}">Blocca profilo</button>` : (moment.localOnly || String(moment.ownerId || '') === currentAccountId()) ? `<button data-delete-moment="${escapeHtml(moment.id)}">Elimina momento</button>` : ''}
      </div>
      <div class="comments">
        <strong>Commenti</strong>
        ${cloudComments.map(c => `<p class="comment"><strong>${escapeHtml(c.authorName || 'Iscritto')}</strong> ${escapeHtml(c.text)}${String(c.authorId || '') === currentAccountId() ? ` <button type="button" data-delete-cloud-comment="${escapeHtml(c.id)}" data-moment-id="${escapeHtml(moment.id)}" aria-label="Elimina commento">Elimina</button>` : ''}</p>`).join('')}
        ${localComments.map(c => `<p class="comment">${escapeHtml(c.text)} <span class="muted">· solo su questo dispositivo</span> <button type="button" data-delete-comment="${escapeHtml(c.id)}" data-moment-id="${escapeHtml(moment.id)}" aria-label="Elimina commento">Elimina</button></p>`).join('')}
        ${!cloudComments.length && !localComments.length ? '<p class="muted">Nessun commento ancora.</p>' : ''}
        <form class="comment-form" data-comment-form="${escapeHtml(moment.id)}">
          <button class="secondary emoji-open-btn" type="button" data-emoji-open aria-label="Apri il selettore emoji">😊</button>
          <input name="comment" maxlength="500" placeholder="Scrivi un commento gentile" aria-label="Commento">
          <button class="secondary" type="submit">Invia</button>
        </form>
      </div>
    </article>`;
  }).join('') : '<div class="card">Nessun momento trovato. Prova un altro mestiere o Paese.</div>') + scopriCard;

  document.querySelectorAll('[data-hashtag]').forEach(btn => btn.addEventListener('click', () => {
    activeHashtag = btn.dataset.hashtag || '';
    renderFeed();
    document.querySelector('#feed')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  // Foto dei post: tocco (o Invio da tastiera) → visualizzatore
  // a schermo intero con scorrimento tra le foto del feed.
  document.querySelectorAll('#feed [data-photo-open]').forEach(img => {
    const open = () => openPhotoViewer(feedPhotos, Number(img.dataset.photoOpen));
    img.addEventListener('click', open);
    img.addEventListener('keydown', event => { if (event.key === 'Enter') open(); });
  });
  document.querySelectorAll('[data-hashtag-clear]').forEach(btn => btn.addEventListener('click', () => { activeHashtag = ''; renderFeed(); }));
  // Musica sotto i video del feed: traccia in loop sincronizzata
  // con play/pausa del video; il pulsante spegne solo la musica.
  document.querySelectorAll('#feed video[data-music-track]').forEach(video => {
    const audio = document.createElement('audio');
    const handle = attachMusicToVideo(video, audio, video.dataset.musicTrack);
    if (!handle) return;
    const btn = document.querySelector(`[data-music-toggle="${CSS.escape(video.dataset.musicFor || '')}"]`);
    btn?.addEventListener('click', () => {
      const muted = handle.toggleMusicMute();
      btn.textContent = `🎵 ${handle.track.title} · ${muted ? 'spenta' : 'attiva'}`;
    });
  });
  // Premio video (1.5.4): quando un video del feed parte, la
  // visualizzazione di chi guarda si registra (unica per persona
  // e video; l'autore non conta mai).
  document.querySelectorAll('#feed video[data-premio-moment]').forEach(video => {
    video.addEventListener('play', () => registerPremioView(video.dataset.premioMoment));
  });
  document.querySelectorAll('[data-play]').forEach(btn => btn.addEventListener('click', () => toast('Anteprima simulata: i video reali richiedono backend, storage e moderazione.')));
  document.querySelectorAll('[data-react]').forEach(btn => btn.addEventListener('click', () => { handleMomentReaction(btn.dataset.react, 'like'); }));
  document.querySelectorAll('[data-complimenti]').forEach(btn => btn.addEventListener('click', () => { handleMomentReaction(btn.dataset.complimenti, 'complimenti'); }));
  // Reazioni emoji libere (1.5.5): il pulsante apre il selettore
  // completo in modalità reazione; i chip esistenti ri-toccano
  // la stessa emoji (mettere/togliere, come le altre reazioni).
  document.querySelectorAll('[data-emoji-react]').forEach(btn => btn.addEventListener('click', () => {
    openEmojiPicker({ mode: 'reaction', onPick: emoji => handleMomentReaction(btn.dataset.emojiReact, emoji) });
  }));
  document.querySelectorAll('[data-emoji-react-kind]').forEach(btn => btn.addEventListener('click', () => {
    handleMomentReaction(btn.dataset.emojiReactKind, btn.dataset.kind);
  }));
  wireEmojiOpenButtons(document);
  document.querySelectorAll('[data-comment-focus]').forEach(btn => btn.addEventListener('click', () => {
    const form = document.querySelector(`[data-comment-form="${CSS.escape(btn.dataset.commentFocus || '')}"] input`);
    if (form) { form.focus(); form.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  }));
  document.querySelectorAll('#feed [data-goto-profile]').forEach(btn => btn.addEventListener('click', () => navigateTo({ view: 'profile', catalogMode, modal: null })));
  document.querySelectorAll('[data-share]').forEach(btn => btn.addEventListener('click', () => {
    // Condivisione nei Messaggi (1.7.1, punto 18): si sceglie
    // un amico e il post parte come messaggio con anteprima.
    openSharePicker(allMoments().find(m => m.id === btn.dataset.share));
  }));
  document.querySelectorAll('[data-block]').forEach(btn => btn.addEventListener('click', () => { state = blockProfile(state, btn.dataset.block); saveState(); renderAll(); toast('Profilo demo bloccato su questo dispositivo.'); }));
  document.querySelectorAll('[data-report]').forEach(btn => btn.addEventListener('click', () => { reportTarget = btn.dataset.report; navigateTo({ view: currentView, catalogMode, modal: 'report' }); }));
  document.querySelectorAll('[data-comment-form]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    const text = String(new FormData(form).get('comment') || '').trim();
    if (!text) { toast('Scrivi prima un commento.'); return; }
    // Commento VERO (1.4.9): scrittura condivisa con esito
    // dichiarato — il vecchio toast «Commento salvato
    // localmente» faceva credere che gli altri lo vedessero.
    submitMomentComment(form.dataset.commentForm, text);
  }));
  document.querySelectorAll('[data-delete-moment]').forEach(btn => btn.addEventListener('click', async () => {
    if (!confirm('Eliminare questo momento? Se è pubblicato online, sparisce anche dal feed degli altri iscritti.')) return;
    const target = allMoments().find(m => m.id === btn.dataset.deleteMoment);
    state = deleteMoment(state, btn.dataset.deleteMoment); saveState();
    // Se era pubblicato, si toglie anche dall'archivio condiviso:
    // altrimenti resterebbe nel feed degli altri per sempre.
    if (target) await removeMomentOnline(target);
    renderAll(); toast('Momento eliminato.');
  }));
  document.querySelectorAll('[data-delete-comment]').forEach(btn => btn.addEventListener('click', () => {
    state = deleteComment(state, btn.dataset.momentId, btn.dataset.deleteComment); saveState(); renderFeed(); toast('Commento eliminato.');
  }));
  document.querySelectorAll('[data-delete-cloud-comment]').forEach(btn => btn.addEventListener('click', () => {
    deleteCloudComment(btn.dataset.momentId, btn.dataset.deleteCloudComment);
  }));
  // Duetti (1.5.9): apertura dello studio, salto all'originale,
  // divieto/consenso sul singolo video e sincronia delle coppie
  // di video nelle schede duetto.
  document.querySelectorAll('[data-duet]').forEach(btn => btn.addEventListener('click', () => openDuetStudio(btn.dataset.duet)));
  document.querySelectorAll('[data-duet-open-original]').forEach(btn => btn.addEventListener('click', () => {
    const original = allMoments().find(m => m.id === btn.dataset.duetOpenOriginal);
    if (original && original.videoId) navigateTo({ view: 'video', catalogMode, modal: null });
    else toast('Il video originale non è più disponibile.');
  }));
  document.querySelectorAll('[data-duet-toggle]').forEach(btn => btn.addEventListener('click', async () => {
    const target = allMoments().find(m => m.id === btn.dataset.duetToggle);
    if (!target) return;
    const next = target.allowDuets === false;
    target.allowDuets = next;
    try { await momentStore.update('moments', target.id, { allowDuets: next }); } catch { /* resta il valore su questo dispositivo */ }
    saveState();
    renderFeed();
    toast(next ? '🎤 Duetti consentiti su questo video.' : '🎤 Duetti vietati su questo video.');
  }));
  document.querySelectorAll('.duet-stage').forEach(stage => {
    const main = stage.querySelector('[data-duet-main]');
    const original = stage.querySelector('[data-duet-original]');
    if (main && original) linkDuetVideos(main, original);
  });
}

async function renderCatalog() {
  const query = $('#people-search').value;
  let html = '';
  if (catalogMode === 'people') {
    // Persone vere: con il cloud attivo sono i profili degli
    // iscritti letti da Firestore; i profili «simulati» di esempio
    // compaiono SOLO nella demo locale dichiarata.
    let people;
    if (demoContentVisible()) {
      people = visibleProfiles(EXAMPLE_PROFILES, state);
    } else if (typeof accountService.listProfiles === 'function') {
      const blocked = new Set(state.blockedIds || []);
      try { people = (await accountService.listProfiles()).filter(p => !blocked.has(p.id)); }
      catch { people = []; }
    } else {
      people = [];
    }
    // Profili deduplicati per id (1.4.3) e cercati con i campi
    // condivisi PROFILE_SEARCH_FIELDS: è la stessa logica che dal
    // 1.4.3 usa anche la barra di ricerca di Esplora.
    people = searchItems(dedupeById(people), query, PROFILE_SEARCH_FIELDS);
    const simulated = demoContentVisible();
    const me = currentAccountId();
    const followStates = new Map();
    for (const p of people) followStates.set(p.id, await liveService.isFollowing(me, p.id));
    // Scheda persona come nella bozza approvata (1.4.9): carta
    // bianca con avatar, nome, «Mestiere · Città» e il pulsante
    // blu «Scrivi» a destra; Segui/Blocca/Videochiama restano
    // sotto, con gli stessi ganci di prima.
    html = people.map(p => `<div class="person-card">
      <span class="person-avatar">${avatarInnerHtml(p)}</span>
      <div class="person-main">
        <strong>${escapeHtml(p.name)}</strong>
        <span class="muted">${escapeHtml(p.occupation)}${p.city ? ` · ${escapeHtml(p.city)}` : ''}${p.country ? ` · ${escapeHtml(p.country)}` : ''}${simulated ? ' · profilo simulato' : ''}</span>
        ${p.story || p.bio ? `<p>${escapeHtml(p.story || p.bio || '')}</p>` : ''}
        <div class="actions">
          <button class="secondary" data-follow="${escapeHtml(p.id)}">${followStates.get(p.id) ? '✓ Seguito' : 'Segui'}</button>
          <button data-block="${escapeHtml(p.id)}">Blocca</button>
          ${p.id !== me ? `<button data-call-open="${escapeHtml(p.id)}" data-chat-name="${escapeHtml(p.name)}">📹 Videochiama</button>` : ''}
        </div>
      </div>
      ${p.id !== me ? `<button class="primary person-write" data-chat-open="${escapeHtml(p.id)}" data-chat-name="${escapeHtml(p.name)}">Scrivi</button>` : ''}
    </div>`).join('')
      || '<div class="card">Nessun iscritto trovato: le persone vere compaiono qui appena si registrano su Mani nel Mondo.</div>';
  } else if (catalogMode === 'occupations') {
    const occupations = searchItems(OCCUPATIONS, query, ['name','category']);
    html = occupations.map(o => `<div class="catalog-item"><strong>${escapeHtml(o.name)}</strong><span>${escapeHtml(o.category)}</span></div>`).join('')
      + '<div class="catalog-item"><strong>Altro mestiere</strong><span>Scrivi qualsiasi professione del mondo, anche nuova o locale.</span></div>';
  } else {
    const countries = searchItems(COUNTRIES, query, ['name','code']);
    html = countries.map(c => `<div class="catalog-item"><strong>${escapeHtml(c.name)}</strong><span>Codice ${escapeHtml(c.code)}</span></div>`).join('');
  }
  $('#catalog').innerHTML = html || '<div class="card">Nessun risultato.</div>';
  document.querySelectorAll('#catalog [data-block]').forEach(btn => btn.addEventListener('click', () => { state = blockProfile(state, btn.dataset.block); saveState(); renderAll(); }));
  document.querySelectorAll('#catalog [data-follow]').forEach(btn => btn.addEventListener('click', async () => {
    const me = currentAccountId();
    if (await liveService.isFollowing(me, btn.dataset.follow)) { await liveService.unfollowColleague(me, btn.dataset.follow); toast('Non segui più questo collega.'); }
    else { await liveService.followColleague(me, btn.dataset.follow); toast('Collega seguito: ti avviso quando va in diretta.'); }
    renderCatalog();
  }));
}

// ------------------------------------------------------------------
// GUSCIO SOCIAL (redesign 2026-12-29, prototipo approvato da Ivan:
// «deve sembrare un social come Facebook, TikTok e Instagram»).
// Qui vivono le schermate del nuovo modello: striscia dirette in
// Home, Video verticali a tutto schermo, Esplora (griglia, Persone,
// Mappa), testata del Profilo con la Vetrina-globo come copertina,
// griglia dei propri contenuti, foglio Crea dal «+» centrale e le
// aperture mirate del Menù «Tutte le funzioni» (vista Novità).
// Nessuna funzione esistente cambia motore: cambiano casa e
// aspetto, i servizi e i dati sono gli stessi della 1.3.2.
// ------------------------------------------------------------------
function avatarInitials(name) {
  return String(name || '?').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase() || '?';
}

// --- Foto profilo (release 1.4.5) -----------------------------------
// La regola «foto o iniziali» è avatarContent in core.js. Qui: il
// disegno dentro gli elementi-avatar della pagina e il contenuto
// HTML per gli elenchi composti da stringhe.
function avatarInnerHtml(profile) {
  const content = avatarContent(profile);
  return content.kind === 'photo'
    ? `<img class="avatar-img" src="${escapeHtml(cloudinarySizedUrl(content.url, 200))}" alt="" loading="lazy">`
    : escapeHtml(content.initials);
}
function paintAvatar(el, profile) {
  if (!el) return;
  const content = avatarContent(profile);
  if (content.kind === 'photo') el.innerHTML = `<img class="avatar-img" src="${escapeHtml(cloudinarySizedUrl(content.url, 200))}" alt="" loading="lazy">`;
  else el.textContent = content.initials;
}
function currentUserPhotoURL() {
  return accountService.currentUser()?.photoURL || '';
}

// Cambio foto: caricamento sullo spazio esterno con la stessa
// pipeline dei media in chat e delle foto dei momenti, poi l'URL
// si salva sul profilo (updateProfile: documento «profiles» col
// cloud attivo, quindi la foto la vedono tutti gli iscritti).
async function changeProfilePhoto(file) {
  const status = $('#profile-photo-status');
  const say = text => { if (status) status.textContent = text; };
  if (!file) return;
  if (!file.type || !file.type.startsWith('image/')) { say('Scegli un’immagine valida per la foto profilo.'); return; }
  if (!mediaStorageAdapter || typeof mediaStorageAdapter.upload !== 'function') {
    say('Caricamento foto non disponibile in questo momento: riprova dall’app connessa.');
    return;
  }
  say('Caricamento della foto in corso…');
  const uploaded = await mediaStorageAdapter.upload(file, { folder: 'mani-nel-mondo/profili' }).catch(() => null);
  if (!uploaded?.ok || !uploaded.remoteUrl) {
    say('Caricamento della foto non riuscito: controlla la connessione e riprova.');
    return;
  }
  const result = await accountService.updateProfile({ photoURL: uploaded.remoteUrl }).catch(() => ({ ok: false, errors: ['Salvataggio della foto non riuscito: riprova.'] }));
  if (!result.ok) { say(result.errors.join(' ')); return; }
  say('Foto profilo aggiornata: ora la vedono tutti gli iscritti.');
  paintAvatar($('#profile-avatar'), result.user);
  paintAvatar($('#composer-avatar'), result.user);
  toast('Foto profilo aggiornata.');
}

function myMoments() {
  const name = currentDisplayName();
  return allMoments().filter(m => !m.simulated && m.name === name);
}

// Pillola monete nella barra alta: saldo sempre visibile, come nei
// social veri; la campanella usa lo stesso conteggio delle
// notifiche non lette (aggiornato in renderNotifications).
async function updateTopbar() {
  const coins = $('#topbar-coins-value');
  if (coins) {
    if (!isAuthenticated()) { coins.textContent = '…'; return; }
    try { coins.textContent = String(await giftService.ensureWallet(currentAccountId())); }
    catch { coins.textContent = '…'; }
  }
  const avatar = $('#composer-avatar');
  if (avatar) {
    paintAvatar(avatar, accountService.currentUser() || { name: currentDisplayName() });
    // Bozza approvata: nel compositore l'avatar mostra UNA sola
    // iniziale (1.5.1); la foto, se c'è, resta intera.
    if (!avatar.querySelector('img')) avatar.textContent = (avatar.textContent || '?').slice(0, 1);
  }
  // Compositore personalizzato come nella bozza approvata
  // (1.4.9): «A cosa stai pensando, Ivan?» col nome di chi è
  // dentro — fino alla 1.4.8 era il testo generico per tutti.
  const composerOpen = $('#composer-open');
  if (composerOpen) {
    const firstName = String(currentDisplayName() || '').trim().split(/\s+/)[0];
    composerOpen.textContent = firstName ? `A cosa stai pensando, ${firstName}?` : 'A cosa stai pensando?';
  }
  // Scheda persona in cima al Menù (bozza approvata, 1.4.9).
  const menuAvatar = $('#menu-person-avatar');
  if (menuAvatar) paintAvatar(menuAvatar, accountService.currentUser() || { name: currentDisplayName() });
  const menuName = $('#menu-person-name');
  if (menuName && isAuthenticated()) menuName.textContent = currentDisplayName();
}

// Striscia «In diretta ora» in Home: le dirette in corso dal
// servizio dirette vero; il tocco porta alla vista Dirette, dove
// si guarda e si partecipa come prima.
async function renderLiveStrip() {
  const strip = $('#live-strip');
  const title = $('#live-strip-title');
  if (!strip || !title) return;
  let lives = [];
  // Deduplicate per id (1.4.3): mai la stessa diretta due volte.
  try { lives = dedupeById(await liveService.listLivesFor(currentAccountId(), 'in-diretta')); } catch { lives = []; }
  title.hidden = !lives.length;
  strip.innerHTML = lives.map(l => `
    <button class="live-card" type="button" data-live-open="${escapeHtml(l.id)}">
      <span class="live-card-thumb"><span class="live-badge">${l.saleLive ? 'ASTA' : 'LIVE'}</span><span class="live-card-title">${l.visibility === 'privata' ? '🔒 ' : ''}${escapeHtml(l.title || 'Diretta')}</span></span>
      <span class="live-card-meta"><strong>${escapeHtml(l.hostName || '')}</strong><br>${escapeHtml(l.occupation || '')}${l.country ? ` · ${escapeHtml(l.country)}` : ''}</span>
    </button>`).join('');
  strip.querySelectorAll('[data-live-open]').forEach(btn => btn.addEventListener('click', () => {
    navigateTo({ view: 'live', catalogMode, modal: null });
  }));
}

// --- Video verticali a tutto schermo (stile TikTok) ---------------
// Il flusso è costruito con gli stessi momenti e le stesse dirette
// del feed: prima le dirette in corso, poi i momenti con video,
// poi gli altri momenti. I pulsanti laterali riusano le azioni
// vere (complimenti, reazione, condivisione, hashtag, musica);
// i commenti portano al post nel feed, dove la discussione vive.
let videoObserver = null;
function stopVideoFeedPlayback() {
  if (videoObserver) { videoObserver.disconnect(); videoObserver = null; }
  document.querySelectorAll('#video-feed video').forEach(v => { try { v.pause(); } catch { /* video già fermo */ } });
  stopReelLive();
}

// ------------------------------------------------------------------
// DIRETTA DENTRO IL RULLO VIDEO (release 1.4.8, precisazione di
// Ivan del 2026-12-29 23:42): le dirette attive stanno nel rullo
// a scatto verticale (prima slide), e toccando «Entra e
// partecipa» la diretta si apre DENTRO la slide — video del
// conduttore (watchLive, ruolo audience), commenti che scorrono,
// reazioni, regali e richiesta ospite — senza uscire dal flusso
// Video. La schermata Dirette completa resta a un pulsante di
// distanza (da lì si va anche in onda come ospite).
// ------------------------------------------------------------------
const reelLiveState = { liveId: null, timer: null };

function stopReelLive() {
  if (reelLiveState.timer) { clearInterval(reelLiveState.timer); reelLiveState.timer = null; }
  if (reelLiveState.liveId) {
    reelLiveState.liveId = null;
    liveService.stopWatchingLive().catch(() => {});
  }
}

async function enterReelLive(slideEl, live) {
  if (!slideEl || !live) return;
  stopReelLive();
  const me = currentAccountId();
  reelLiveState.liveId = live.id;
  slideEl.classList.add('watching');
  slideEl.innerHTML = `
    <div class="reel-live-stage" data-reel-stage></div>
    <div class="live-hearts-layer" aria-hidden="true"></div>
    <div class="reel-live-ui">
      <div class="vname">@${escapeHtml(live.hostName || 'collega')}<span class="live-tag">LIVE</span></div>
      <p class="vtext">${escapeHtml(live.title || '')}</p>
      <div class="reel-comments" data-reel-comments><p class="muted-light">Caricamento dei commenti…</p></div>
      <form class="reel-comment-form" data-reel-comment-form>
        <button class="secondary emoji-open-btn" type="button" data-emoji-open aria-label="Apri il selettore emoji">😊</button>
        <input name="comment" maxlength="1000" placeholder="Scrivi un commento in diretta…" aria-label="Commento alla diretta">
        <button class="primary" type="submit">Invia</button>
      </form>
      <div class="reel-live-actions">
        ${LIVE_REACTION_KINDS.map(k => `<button type="button" data-reel-reaction="${k.id}">${k.icon} <span data-reel-count="${k.id}">0</span></button>`).join('')}
        <button type="button" data-reel-gift>🎁 Regalo</button>
        <button type="button" data-reel-guest>🙋 Ospite</button>
      </div>
      <div class="reel-gifts" data-reel-gifts hidden>
        ${GIFT_CATALOG.map(g => `<button class="gift-btn" type="button" data-reel-gift-send="${g.id}"><span class="gift-icon">${g.icon}</span><span>${escapeHtml(g.name)}</span><small>${g.coins} monete</small></button>`).join('')}
      </div>
      <p class="reel-guest-note" data-reel-guest-note></p>
      <div class="reel-live-actions">
        <button type="button" data-reel-full>📺 Schermata completa della diretta</button>
        <button type="button" data-reel-exit>✕ Esci dalla diretta</button>
      </div>
    </div>`;
  const stage = slideEl.querySelector('[data-reel-stage]');
  const watched = await liveService.watchLive(live.id, { id: me }, { remoteElement: stage }).catch(() => ({ ok: false, streamFallback: 'connessione-agora-non-riuscita' }));
  if (reelLiveState.liveId !== live.id) return; // uscito nel frattempo
  if (!watched.ok && stage) {
    stage.innerHTML = `<p class="live-stage-note">🔴 Diretta in corso: il video non si vede su questo dispositivo ora. Riprova tra poco.</p>`;
  }
  const paintReelLive = async () => {
    if (reelLiveState.liveId !== live.id) return;
    let current = null;
    try { current = await liveService.getLive(live.id); } catch { current = null; }
    if (!current || current.state !== 'in-diretta') {
      const box = slideEl.querySelector('[data-reel-comments]');
      if (box) box.innerHTML = '<p class="muted-light">La diretta è finita.</p>';
      stopReelLive();
      return;
    }
    try {
      const comments = await liveService.listLiveComments(live.id);
      const box = slideEl.querySelector('[data-reel-comments]');
      if (box) box.innerHTML = comments.length
        ? comments.slice(-6).map(c => `<p><strong>${escapeHtml(c.authorName || 'Collega')}:</strong> ${escapeHtml(c.text)}</p>`).join('')
        : '<p class="muted-light">Nessun commento ancora: scrivi tu il primo.</p>';
    } catch { /* giro saltato */ }
    try {
      const counts = liveReactionCounts(await liveService.listLiveReactions(live.id));
      slideEl.querySelectorAll('[data-reel-count]').forEach(el => { el.textContent = String(counts[el.dataset.reelCount] || 0); });
    } catch { /* giro saltato */ }
    const note = slideEl.querySelector('[data-reel-guest-note]');
    const guestBtn = slideEl.querySelector('[data-reel-guest]');
    const myGuest = (current.guestInvites || []).find(g => String(g.userId) === me);
    if (note && guestBtn) {
      if (!myGuest) { note.textContent = ''; guestBtn.disabled = false; guestBtn.textContent = '🙋 Ospite'; }
      else if (myGuest.status === 'richiesta') { note.textContent = '✋ Richiesta inviata: aspetti che il conduttore accetti.'; guestBtn.disabled = true; guestBtn.textContent = '✋ Richiesta inviata'; }
      else if (myGuest.status === 'invitato') { note.textContent = 'Il conduttore ti ha invitato: apri la schermata completa per accettare e andare in onda.'; guestBtn.disabled = true; }
      else if (myGuest.status === 'accettato') { note.textContent = '✅ Il conduttore ti ha accettato: apri la schermata completa e tocca «Vai in onda come ospite».'; guestBtn.disabled = true; }
      else if (myGuest.status === 'in-onda') { note.textContent = '🔴 Sei in onda come ospite.'; guestBtn.disabled = true; }
      else { note.textContent = ''; guestBtn.disabled = false; guestBtn.textContent = '🙋 Ospite'; }
    }
  };
  slideEl.querySelector('[data-reel-comment-form]').addEventListener('submit', async event => {
    event.preventDefault();
    const input = event.currentTarget.querySelector('[name="comment"]');
    const text = String(input?.value || '').trim();
    if (!text) return;
    const result = await liveService.addLiveComment(live.id, { fromId: me, authorName: currentDisplayName(), text });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    input.value = '';
    paintReelLive();
  });
  // Emoji complete anche nei commenti della diretta (1.5.5).
  wireEmojiOpenButtons(slideEl);
  slideEl.querySelectorAll('[data-reel-reaction]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await liveService.addLiveReaction(live.id, { fromId: me, authorName: currentDisplayName(), kind: btn.dataset.reelReaction });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    spawnLiveReactionSymbols(slideEl, liveReactionIcon(btn.dataset.reelReaction), 4);
    paintReelLive();
  }));
  const giftsBox = slideEl.querySelector('[data-reel-gifts]');
  slideEl.querySelector('[data-reel-gift]').addEventListener('click', () => { giftsBox.hidden = !giftsBox.hidden; });
  slideEl.querySelectorAll('[data-reel-gift-send]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await giftService.sendGift({ liveId: live.id, fromId: me, fromName: currentDisplayName(), toId: live.hostId, toName: live.hostName, giftId: btn.dataset.reelGiftSend });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast(`Regalo inviato: ${result.item.giftName} (${result.item.coins} monete).`);
    spawnLiveHearts(slideEl, 10);
  }));
  slideEl.querySelector('[data-reel-guest]').addEventListener('click', async () => {
    const result = await liveService.requestLiveGuest(live.id, { id: me, name: currentDisplayName() });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast('Richiesta inviata al conduttore: se accetta, dalla schermata completa potrai andare in onda.');
    paintReelLive();
  });
  slideEl.querySelector('[data-reel-full]').addEventListener('click', () => { stopReelLive(); navigateTo({ view: 'live', catalogMode, modal: null }); });
  slideEl.querySelector('[data-reel-exit]').addEventListener('click', () => { stopReelLive(); renderVideoFeed(); });
  paintReelLive();
  reelLiveState.timer = setInterval(() => { paintReelLive().catch(() => {}); }, 4000);
}

// Scheda attiva della schermata Video (1.7.7): «per-te» è il
// rullo classico (dirette in cima + video ordinati), «dirette»
// mostra SOLO le dirette in corso. Prima le due scritte erano
// <span> senza cablaggio (prova reale 1.7.6: tre tocchi su
// «Dirette» e non succedeva niente): ora sono pulsanti veri e
// questa è l'unica fonte dello stato.
let videoFeedTab = 'per-te';

async function renderVideoFeed() {
  const feed = $('#video-feed');
  if (!feed) return;
  // Un ridisegno del rullo chiude in modo pulito un'eventuale
  // visione diretta aperta dentro una slide (1.4.8).
  stopReelLive();
  // Le schede riflettono sempre lo stato vero.
  document.querySelectorAll('[data-video-tab]').forEach(btn => {
    const on = btn.dataset.videoTab === videoFeedTab;
    btn.classList.toggle('on', on);
    btn.setAttribute('aria-selected', String(on));
  });
  const scrollTop = feed.scrollTop;
  let videos = [];
  let lives = [];
  let livesError = false;
  try { videos = await mediaService.listVideos(); } catch { videos = []; }
  // Deduplicate per id (1.4.3): mai la stessa diretta due volte.
  // Errore di lettura TENUTO DISTINTO dall'elenco vuoto (1.7.8,
  // punto 1): prima un errore finiva in «lives = []» e la scheda
  // diceva «Nessuna diretta in corso» anche quando le dirette
  // c'erano ma non si erano caricate — lo spettatore non poteva
  // distinguerlo e non aveva modo di riprovare.
  try { lives = dedupeById(await liveService.listLivesFor(currentAccountId(), 'in-diretta')); } catch { lives = []; livesError = true; }
  if (videoFeedTab === 'dirette') {
    // Scheda DIRETTE: solo le dirette in corso, a tutto rullo.
    if (!lives.length && livesError) {
      feed.innerHTML = '<div class="card video-empty-card"><p class="muted">Le dirette non si sono caricate: può essere la connessione o il server che si sta svegliando.</p><button type="button" class="primary" data-live-retry>Riprova a caricare le dirette</button></div>';
      feed.querySelector('[data-live-retry]')?.addEventListener('click', () => { renderVideoFeed().catch(() => {}); });
      return;
    }
    if (!lives.length) {
      feed.innerHTML = '<p class="muted video-empty">Nessuna diretta in corso adesso: quando qualcuno parte in diretta, la trovi qui. Intanto guarda i «Video per te».</p>';
      return;
    }
    feed.innerHTML = lives.map(l => `<article class="vslide vslide-live">
        <div class="vscene"><div class="vscene-big">🔴 Diretta in corso</div><div class="vscene-small">${escapeHtml(l.title || '')}</div></div>
        <div class="vrail">
          <span class="live-pill" aria-hidden="true">● LIVE</span>
          <span class="vavatar">${escapeHtml(avatarInitials(l.hostName))}<span class="vavatar-plus" aria-hidden="true">+</span></span>
          <button type="button" data-live-enter="${escapeHtml(l.id)}" aria-label="Entra nella diretta"><span class="vrail-ico">▶</span><span class="vrail-label">Entra</span></button>
          <button type="button" data-live-open="${escapeHtml(l.id)}" aria-label="Schermata completa della diretta"><span class="vrail-ico">📺</span><span class="vrail-label">Completa</span></button>
        </div>
        <div class="vcaption">
          <div class="vname">@${escapeHtml(l.hostName || 'collega')}<span class="live-tag">LIVE</span>${l.saleLive ? '<span class="auction-tag">ASTA</span>' : ''}</div>
          <p class="vtext">${escapeHtml(l.title || '')}</p>
          <p class="vtext muted-light">${escapeHtml(l.occupation || '')}${l.country ? ` · ${escapeHtml(l.country)}` : ''} — tocca «Entra» per partecipare da qui: video, commenti, reazioni, regali e richiesta ospite, senza uscire dai Video.</p>
        </div>
      </article>`).join('');
    feed.scrollTop = 0;
    feed.querySelectorAll('[data-live-open]').forEach(btn => btn.addEventListener('click', () => navigateTo({ view: 'live', catalogMode, modal: null })));
    feed.querySelectorAll('[data-live-enter]').forEach(btn => btn.addEventListener('click', () => {
      const live = lives.find(l => l.id === btn.dataset.liveEnter);
      const slideEl = btn.closest('.vslide');
      if (live && slideEl) enterReelLive(slideEl, live);
    }));
    return;
  }
  const moments = allMoments();
  // Conteggi veri anche nel rullo (1.4.9): reazioni e commenti
  // condivisi, come nel feed Home.
  await refreshSocialFor(moments.map(m => m.id));
  const reelPhotos = photoListFromMoments(moments);
  // Rullo «Per te» (1.5.7, algoritmo in src/algoritmo.js): le
  // dirette in corso restano in cima; i momenti sono ordinati
  // per punteggio (freschezza + coinvolgimento + affinità) con
  // la quota scoperta per gli autori piccoli che rendono bene.
  const rankedReel = rankForYou(moments.map(m => algoItemFor(m)), algoContext());
  const momentsById = new Map(moments.map(m => [m.id, m]));
  const ordered = [
    ...lives.map(live => ({ kind: 'live', live })),
    ...rankedReel.ordered.map(item => ({ kind: 'moment', moment: momentsById.get(item.id) })).filter(slide => slide.moment)
  ];
  if (!ordered.length) {
    feed.innerHTML = '<p class="muted video-empty">Nessun video ancora: pubblica il primo dal pulsante + qui sotto.</p>';
    return;
  }
  feed.innerHTML = ordered.map(slide => {
    if (slide.kind === 'live') {
      const l = slide.live;
      return `<article class="vslide vslide-live">
        <div class="vscene"><div class="vscene-big">🔴 Diretta in corso</div><div class="vscene-small">${escapeHtml(l.title || '')}</div></div>
        <div class="vrail">
          <span class="live-pill" aria-hidden="true">● LIVE</span>
          <span class="vavatar">${escapeHtml(avatarInitials(l.hostName))}<span class="vavatar-plus" aria-hidden="true">+</span></span>
          <button type="button" data-live-enter="${escapeHtml(l.id)}" aria-label="Entra nella diretta"><span class="vrail-ico">▶</span><span class="vrail-label">Entra</span></button>
          <button type="button" data-live-open="${escapeHtml(l.id)}" aria-label="Schermata completa della diretta"><span class="vrail-ico">📺</span><span class="vrail-label">Completa</span></button>
        </div>
        <div class="vcaption">
          <div class="vname">@${escapeHtml(l.hostName || 'collega')}<span class="live-tag">LIVE</span>${l.saleLive ? '<span class="auction-tag">ASTA</span>' : ''}</div>
          <p class="vtext">${escapeHtml(l.title || '')}</p>
          <p class="vtext muted-light">${escapeHtml(l.occupation || '')}${l.country ? ` · ${escapeHtml(l.country)}` : ''} — tocca «Entra» per partecipare da qui: video, commenti, reazioni, regali e richiesta ospite, senza uscire dai Video.</p>
        </div>
      </article>`;
    }
    const moment = slide.moment;
    const summary = summarizeReactions(socialCache.reactions.get(moment.id) || [], currentAccountId());
    const emojiReactions = moment.simulated ? [] : summarizeEmojiReactions(socialCache.reactions.get(moment.id) || [], currentAccountId());
    const reacted = moment.simulated ? state.reactedIds.includes(moment.id) : summary.myLike;
    const count = moment.simulated ? Number(moment.reactions || 0) + (reacted ? 1 : 0) : summary.like;
    const complimenti = moment.simulated ? complimentiCount(moment, state) : summary.complimenti;
    const complimented = moment.simulated ? (state.complimentiIds || []).includes(moment.id) : summary.myComplimenti;
    const comments = [...(socialCache.comments.get(moment.id) || []), ...(state.comments[moment.id] || [])];
    const videoRecord = moment.videoId ? videos.find(v => v.id === moment.videoId) || null : null;
    const videoUrl = videoRecord ? mediaService.playbackUrl(videoRecord) : null;
    const track = videoRecord?.musicTrackId ? musicTrackById(videoRecord.musicTrackId) : null;
    // Duetto (1.5.9): originale a fianco, sincronizzato.
    const duetOriginalRecord = isDuet(moment) ? videos.find(v => v.id === moment.duetOfVideoId) || null : null;
    const duetOriginalUrl = duetOriginalRecord ? mediaService.playbackUrl(duetOriginalRecord) : null;
    return `<article class="vslide">
      ${isDuet(moment) && videoUrl && duetOriginalUrl
        ? `<div class="duet-stage reel-duet"><video playsinline loop preload="metadata" src="${escapeHtml(videoUrl)}" data-premio-moment="${escapeHtml(moment.id)}" data-duet-main></video><video playsinline loop preload="metadata" src="${escapeHtml(duetOriginalUrl)}" data-duet-original aria-label="Video originale del duetto"></video></div>`
        : videoUrl
        ? `<video playsinline loop preload="metadata" src="${escapeHtml(videoUrl)}"${cloudinaryPosterUrl(videoUrl) ? ` poster="${escapeHtml(cloudinaryPosterUrl(videoUrl))}"` : ''} data-premio-moment="${escapeHtml(moment.id)}"${track ? ` data-music-track="${escapeHtml(track.id)}" data-music-for="${escapeHtml(moment.id)}"` : ''}></video>`
        : moment.photoUrl
        ? `<img class="moment-photo" src="${escapeHtml(cloudinarySizedUrl(moment.photoUrl, 900))}" alt="" loading="lazy" data-photo-open="${reelPhotos.findIndex(p => p.momentId === moment.id)}" role="button" aria-label="Apri la foto a schermo intero">`
        : `<div class="vscene"><div class="vscene-big">${escapeHtml(moment.title || moment.story)}</div><div class="vscene-small">${escapeHtml(moment.scene || '')} · ${escapeHtml(moment.emotion || '')}</div></div>`}
      <div class="vrail">
        <span class="vavatar">${avatarInnerHtml(moment)}<span class="vavatar-plus" aria-hidden="true">+</span></span>
        <button type="button" data-react="${escapeHtml(moment.id)}" aria-label="Mi piace"><span class="vrail-ico">${reacted ? '❤️' : '🤍'}</span><strong>${count}</strong></button>
        <button type="button" data-video-comment="${escapeHtml(moment.id)}" aria-label="Commenti"><span class="vrail-ico">💬</span><strong>${comments.length}</strong></button>
        <button type="button" class="${complimented ? 'given' : ''}" data-complimenti="${escapeHtml(moment.id)}" aria-label="Complimenti"><span class="vrail-ico">👏</span><strong>${complimenti}</strong></button>
        <button type="button" data-emoji-react="${escapeHtml(moment.id)}" aria-label="Reagisci con un'emoji a scelta"><span class="vrail-ico">😊</span></button>
        <button type="button" data-share="${escapeHtml(moment.id)}" aria-label="Condividi nei Messaggi"><span class="vrail-ico">➤</span></button>
        ${moment.videoId && String(moment.ownerId || '') !== currentAccountId() && duetsAllowedFor(moment) ? `<button type="button" data-duet="${escapeHtml(moment.id)}" aria-label="Duetto"><span class="vrail-ico">🎤</span></button>` : ''}
        ${track ? `<button type="button" class="disc" data-music-toggle="${escapeHtml(moment.id)}" aria-label="Musica del video: ${escapeHtml(track.title)}">🎵</button>` : ''}
      </div>
      <div class="vcaption">
        <div class="vname">@${escapeHtml(moment.name || '')} · ${escapeHtml(moment.occupation || '')}</div>
        ${isDuet(moment) ? `<p class="vduet">${escapeHtml(duetCreditLabel(moment))}</p>` : ''}
        ${moment.videoId ? `<p class="vviews">${viewCountLabel(displayViewCount(moment, cachedViewCounts()))}</p>` : ''}
        <p class="vtext">${hashtagHtml(moment.story || moment.title || '')}</p>
        ${emojiReactions.length ? `<div class="emoji-chips on-video">${emojiReactions.map(r => `<button type="button" class="emoji-chip${r.mine ? ' mine' : ''}" data-emoji-react-kind="${escapeHtml(moment.id)}" data-kind="${escapeHtml(r.kind)}">${r.kind} ${r.count}</button>`).join('')}</div>` : ''}
        ${track ? `<div class="vmusic">🎵 ${escapeHtml(track.title)}${track.artist ? ` — ${escapeHtml(track.artist)}` : ''}</div>` : ''}
      </div>
    </article>`;
  }).join('');
  feed.scrollTop = scrollTop;
  // Azioni laterali: stesse funzioni del feed, legate qui perché
  // le slide nascono dopo il disegno del feed.
  feed.querySelectorAll('[data-live-open]').forEach(btn => btn.addEventListener('click', () => navigateTo({ view: 'live', catalogMode, modal: null })));
  // Diretta dentro il rullo (1.4.8): «Entra» apre la
  // partecipazione DENTRO la slide, senza uscire dai Video.
  feed.querySelectorAll('[data-live-enter]').forEach(btn => btn.addEventListener('click', () => {
    const live = lives.find(l => l.id === btn.dataset.liveEnter);
    const slideEl = btn.closest('.vslide');
    if (live && slideEl) enterReelLive(slideEl, live);
  }));
  feed.querySelectorAll('[data-complimenti]').forEach(btn => btn.addEventListener('click', () => {
    handleMomentReaction(btn.dataset.complimenti, 'complimenti');
  }));
  feed.querySelectorAll('[data-react]').forEach(btn => btn.addEventListener('click', () => {
    handleMomentReaction(btn.dataset.react, 'like');
  }));
  // Reazioni emoji libere nel rullo (1.5.5), come nel feed.
  feed.querySelectorAll('[data-emoji-react]').forEach(btn => btn.addEventListener('click', () => {
    openEmojiPicker({ mode: 'reaction', onPick: emoji => handleMomentReaction(btn.dataset.emojiReact, emoji) });
  }));
  feed.querySelectorAll('[data-emoji-react-kind]').forEach(btn => btn.addEventListener('click', () => {
    handleMomentReaction(btn.dataset.emojiReactKind, btn.dataset.kind);
  }));
  feed.querySelectorAll('[data-share]').forEach(btn => btn.addEventListener('click', () => {
    // Condivisione nei Messaggi (1.7.1, punto 18): anche dai
    // video si sceglie un amico e il contenuto parte in chat.
    openSharePicker(allMoments().find(m => m.id === btn.dataset.share));
  }));
  feed.querySelectorAll('[data-video-comment]').forEach(btn => btn.addEventListener('click', () => {
    navigateTo({ view: 'feed', catalogMode, modal: null });
    toast('I commenti sono sotto il post, nel feed Home.');
  }));
  feed.querySelectorAll('[data-photo-open]').forEach(img => img.addEventListener('click', () => {
    openPhotoViewer(reelPhotos, Number(img.dataset.photoOpen));
  }));
  feed.querySelectorAll('[data-hashtag]').forEach(btn => btn.addEventListener('click', () => {
    activeHashtag = btn.dataset.hashtag || '';
    navigateTo({ view: 'feed', catalogMode, modal: null });
    renderFeed();
  }));
  // Musica sotto i video, come nel feed: parte e si ferma col
  // video; il disco la spegne senza fermare il video.
  feed.querySelectorAll('video[data-music-track]').forEach(video => {
    const audio = document.createElement('audio');
    const handle = attachMusicToVideo(video, audio, video.dataset.musicTrack);
    if (!handle) return;
    const disc = feed.querySelector(`[data-music-toggle="${CSS.escape(video.dataset.musicFor || '')}"]`);
    disc?.addEventListener('click', () => {
      const muted = handle.toggleMusicMute();
      disc.classList.toggle('muted', muted);
    });
  });
  // Premio video (1.5.4): quando un video del rullo parte, la
  // Duetti (1.5.9): pulsante nel rullo e sincronia delle coppie
  // affiancate (il video della parte comanda, l'originale segue;
  // l'osservatore di visibilità avvia il primo video della
  // slide e il collegamento fa partire anche l'altro).
  feed.querySelectorAll('[data-duet]').forEach(btn => btn.addEventListener('click', () => openDuetStudio(btn.dataset.duet)));
  feed.querySelectorAll('.duet-stage').forEach(stage => {
    const main = stage.querySelector('[data-duet-main]');
    const original = stage.querySelector('[data-duet-original]');
    if (main && original) linkDuetVideos(main, original);
  });
  // visualizzazione di chi guarda si registra (unica per persona
  // e video; l'autore non conta mai).
  feed.querySelectorAll('video[data-premio-moment]').forEach(video => {
    video.addEventListener('play', () => registerPremioView(video.dataset.premioMoment));
  });
  // Riproduzione automatica della slide visibile, pausa delle
  // altre: il comportamento dei Video di TikTok.
  if (typeof IntersectionObserver === 'function') {
    if (videoObserver) videoObserver.disconnect();
    videoObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const video = entry.target.querySelector('video');
        if (!video) continue;
        if (entry.intersectionRatio >= 0.6) video.play?.().catch(() => {});
        else video.pause?.();
      }
    }, { root: feed, threshold: [0, 0.6, 1] });
    feed.querySelectorAll('.vslide').forEach(slideEl => videoObserver.observe(slideEl));
  }
}

// --- Esplora -------------------------------------------------------
const ESPLORA_GRADIENTS = [
  'linear-gradient(160deg,#123c69,#38bdf8)', 'linear-gradient(160deg,#7c2d12,#f59e0b)',
  'linear-gradient(160deg,#14532d,#22c55e)', 'linear-gradient(160deg,#6d28d9,#a78bfa)',
  'linear-gradient(160deg,#0e7490,#67e8f9)', 'linear-gradient(160deg,#9f1239,#fb7185)'
];
function esploraTile(moment, index, dataAttr) {
  // Titolo BREVE come nella bozza approvata (1.5.1): prime 4
  // parole — fino alla 1.5.0 la tile mostrava il testo intero del
  // momento, frasi lunghe che riempivano la tile.
  const fullTitle = String(moment.title || moment.story || '').trim();
  const shortTitle = fullTitle.split(/\s+/).slice(0, 4).join(' ') + (fullTitle.split(/\s+/).length > 4 ? '…' : '');
  return `<button class="etile" type="button" ${dataAttr}="${escapeHtml(moment.id)}" style="background:${ESPLORA_GRADIENTS[index % ESPLORA_GRADIENTS.length]}">
    <span class="etile-title">${escapeHtml(shortTitle)}</span>
    ${moment.videoId ? `<span class="etile-plays">▶ Video · 👁 ${formatViewCount(displayViewCount(moment, cachedViewCounts()))}</span>` : ''}
  </button>`;
}

// Query UNICA di Esplora (release 1.4.3): la barra di ricerca in
// alto (#esplora-search), la casella di Persone (#people-search) e
// quella della Mappa (#esplora-mappa-search) condividono lo stesso
// testo e lo stesso filtro (filterEsploraContent in core.js, con
// i campi della ricerca interna di Persone). Prima la casella in
// alto filtrava solo la griglia dei momenti: «magazziniere» dava
// zero risultati in «Tutte» pur essendoci i profili, e le schede
// Persone e Mappa non venivano filtrate affatto dalla barra.
let esploraQuery = '';
function syncEsploraQuery(value, sourceEl) {
  esploraQuery = String(value ?? '');
  for (const selector of ['#esplora-search', '#people-search', '#esplora-mappa-search']) {
    const el = document.querySelector(selector);
    if (el && el !== sourceEl && el.value !== esploraQuery) el.value = esploraQuery;
  }
  return esploraQuery;
}

async function renderEsploraGrid() {
  const grid = $('#esplora-grid');
  if (!grid) return;
  const query = syncEsploraQuery($('#esplora-search')?.value ?? esploraQuery, $('#esplora-search'));
  const profiles = query ? await novitaPeople().catch(() => []) : [];
  const filtered = filterEsploraContent({ moments: allMoments(), profiles }, query);
  // Sezione «Di tendenza» (1.5.7): i video che crescono più in
  // fretta nelle ultime 48 ore, dalle visualizzazioni vere
  // caricate (videoViews). Solo senza ricerca attiva: con una
  // ricerca la sezione sparisce e resta la griglia filtrata.
  const trendingBox = $('#esplora-trending');
  if (trendingBox) {
    if (query) {
      trendingBox.innerHTML = '';
      trendingBox.hidden = true;
    } else {
      await refreshSocialFor(filtered.moments.map(m => m.id)).catch(() => {});
      const videoMoments = filtered.moments.filter(m => m.videoId);
      const trending = trendingList(videoMoments.map(m => algoItemFor(m)), cachedVideoViews, Date.now(), 6);
      const trendingById = new Map(videoMoments.map(m => [m.id, m]));
      trendingBox.hidden = !trending.length;
      trendingBox.innerHTML = trending.length
        ? `<h3 class="trending-title">🔥 Di tendenza <span class="muted">— i video che crescono più in fretta nelle ultime 48 ore</span></h3><div class="esplora-grid trending-grid">${trending.map((entry, i) => trendingById.get(entry.item.id)).filter(Boolean).map((m, i) => esploraTile(m, i, 'data-esplora-open')).join('')}</div>`
        : '';
      trendingBox.querySelectorAll('[data-esplora-open]').forEach(btn => btn.addEventListener('click', () => {
        const moment = allMoments().find(m => m.id === btn.dataset.esploraOpen);
        navigateTo({ view: moment && moment.videoId ? 'video' : 'feed', catalogMode, modal: null });
      }));
    }
  }
  const tiles = filtered.moments.map((m, i) => esploraTile(m, i, 'data-esplora-open'));
  const peopleTiles = filtered.profiles.map((p, i) => `
    <button class="etile etile-profile" type="button" data-esplora-person="${escapeHtml(p.id)}" style="background:${ESPLORA_GRADIENTS[(filtered.moments.length + i) % ESPLORA_GRADIENTS.length]}">
      <span class="etile-title">${escapeHtml(p.name || '')}</span>
      <span class="etile-plays">👤 ${escapeHtml(p.occupation || 'Profilo')}</span>
    </button>`);
  grid.innerHTML = (tiles.length || peopleTiles.length)
    ? tiles.join('') + peopleTiles.join('')
    : '<div class="card">Nessun contenuto da esplorare per questa ricerca.</div>';
  grid.querySelectorAll('[data-esplora-open]').forEach(btn => btn.addEventListener('click', () => {
    const moment = allMoments().find(m => m.id === btn.dataset.esploraOpen);
    navigateTo({ view: moment && moment.videoId ? 'video' : 'feed', catalogMode, modal: null });
  }));
  grid.querySelectorAll('[data-esplora-person]').forEach(btn => btn.addEventListener('click', () => {
    catalogMode = 'people';
    applyEsploraTab('people');
    navigateTo({ view: 'esplora', catalogMode, modal: null });
  }));
}

// ---------------------------------------------------------------
// MAPPA A TASSELLI VERI (1.7.1, punto 15 — revisione di Gaia):
// niente più disegno schematico. Il palco è fatto di tasselli
// cartografici veri (vista SATELLITE predefinita, con passaggio
// alla mappa stradale) del fornitore senza chiave dichiarato in
// src/mappa-tiles.js; i segnaposto dei lavoratori stanno SOPRA
// i tasselli, ancorati alle coordinate geografiche: con zoom e
// trascinamento restano al loro posto (proiezione di Mercatore,
// stessa matematica coperta dai test in test/mappa-tiles).
// ---------------------------------------------------------------
function tileMapLayer(view) {
  // MAP_LAYERS è una MAPPA per id ({ satellite, strade }), non un
  // elenco: fino alla 1.7.5 qui si chiamava .find() su quell'oggetto
  // e in tileMapBarHtml .map() — TypeError a ogni disegno della
  // mappa, PRIMA di paintTileMap: nessun tassello veniva mai
  // chiesto e il palco restava il riquadro scuro vuoto, in silenzio
  // (la «mappa che non funziona» di tutte le prove reali, web e
  // app, mentre server tile e tasselli rispondevano benissimo).
  // Corretto nella 1.7.6: si usa mapLayerById, l'accesso per id
  // previsto da src/mappa-tiles.js.
  return mapLayerById(view.layer);
}

// Stato del caricamento tile (1.7.2 — mappa nera su iPhone):
// se il satellite è fallito una volta in questa sessione, le
// mappe partono sulle Strade finché l'utente non ritocca
// «Satellite» (i pulsanti di livello azzerano la bandierina:
// è un nuovo tentativo voluto, non un giro a vuoto).
let satelliteTilesFailed = false;
// Osservatori di caricamento PER PALCO (1.7.4): fino alla
// 1.7.3 l'osservatore era UNO solo per tutta l'app — disegnare
// la mappa di Esplora CANCELLAVA l'osservatore della mappa
// grande (e viceversa): il palco rimasto senza osservatore non
// ripiegava mai sulle Strade e restava scuro per sempre se le
// sue tile fallivano (una delle strade verso la «mappa nera»
// della prova reale del 2026-12-31). Ora ogni palco ha il suo.
const stageTileWatches = new WeakMap();

function paintTileMap(stageEl, view, markers, selectedKey, options = {}) {
  if (!stageEl) return;
  if (view.layer === 'satellite' && satelliteTilesFailed) view.layer = 'strade';
  const w = stageEl.clientWidth || 360;
  const h = stageEl.clientHeight || 300;
  const tiles = tilesForView(view, w, h, view.layer);
  const markersHtml = markers.map(m => {
    if (typeof m.lng !== 'number' || typeof m.lat !== 'number') return '';
    const p = projectToScreen(m.lng, m.lat, view, w, h);
    // projectToScreen restituisce { left, top } (contratto
    // provato in test/mappa-tiles.test.js). La 1.7.1 leggeva
    // p.x/p.y — sempre undefined: il filtro fuori-schermo non
    // scattava mai e i segnaposto uscivano con
    // «left:undefinedpx», cioè NON ancorati alle coordinate.
    // Corretto qui (1.7.2).
    if (p.left < -40 || p.top < -40 || p.left > w + 40 || p.top > h + 40) return '';
    return `<button type="button" class="map-pin${m.key === selectedKey ? ' selected' : ''}" data-marker-key="${escapeHtml(m.key)}" style="left:${p.left}px;top:${p.top}px" aria-label="${escapeHtml(m.label)}: ${escapeHtml(m.names.join(', '))}. Tocca per vedere chi c’è.">📍${m.count > 1 ? `<span class="map-pin-count">${m.count}</span>` : ''}</button>`;
  }).join('');
  // Concorrenza (1.7.2): se l'insieme di tile è identico
  // all'ultimo disegno (ricerca, selezione, ridisegni senza
  // spostamento), le immagini RESTANO quelle già caricate o in
  // caricamento e si aggiornano solo i segnaposto: niente più
  // raffica di richieste ripartite da zero a ogni ridisegno,
  // che su Safari iOS si annullavano a vicenda (mappa nera).
  const signature = `${view.layer}|${tiles.map(t => `${t.url}@${t.left},${t.top}`).join('|')}`;
  if (stageEl.dataset.tileSignature === signature) {
    stageEl.querySelectorAll('.map-pin').forEach(el => el.remove());
    stageEl.insertAdjacentHTML('beforeend', markersHtml);
    return;
  }
  stageEl.dataset.tileSignature = signature;
  // NIENTE loading="lazy" sulle tile (1.7.2): su Safari iOS le
  // immagini pigre posizionate nel palco restavano ferme e la
  // mappa si vedeva nera — stesso difetto delle GIF in chat.
  // Gli indirizzi sono https come la pagina: nessun blocco
  // misto; ogni tile ha gestione errore con UN secondo
  // tentativo, e l'osservatore dichiara il fallimento totale.
  stageEl.innerHTML = `
    ${tiles.map(tile => `<img class="map-tile" src="${tile.url}" alt="" style="left:${tile.left}px;top:${tile.top}px" decoding="async" draggable="false">`).join('')}
    ${markersHtml}`;
  stageTileWatches.get(stageEl)?.cancel();
  const layerAtPaint = view.layer;
  const watch = createTileLoadWatch({
    expected: tiles.length,
    onSettled: ({ ok }) => {
      if (stageTileWatches.get(stageEl) === watch) stageTileWatches.delete(stageEl);
      if (ok) return;
      // ULTIMA RISORSA PRIMA DEL FALLIMENTO (1.7.5 — riprova
      // reale del 2027-01-01: mappa nera su ENTRAMBI i telefoni
      // mentre gli stessi URL Esri rispondevano 200 fuori
      // dall'app): gli <img> non hanno caricato, ma i byte
      // possono arrivare via fetch() e mostrarsi come object
      // URL. Una sola prova per firma di tasselli; se anche
      // quella fallisce, si prosegue col fallimento dichiarato
      // qui sotto (ripiego Strade o avviso nel palco).
      if (stageEl.dataset.tileFetchTriedFor !== signature) {
        stageEl.dataset.tileFetchTriedFor = signature;
        repaintTilesViaFetch(stageEl, tiles).then(shown => {
          if (!shown) settleTileFailure();
        });
        return;
      }
      settleTileFailure();
    }
  });
  function settleTileFailure() {
      if (layerAtPaint !== 'satellite' || satelliteTilesFailed) {
        // FALLIMENTO TOTALE dichiarato (1.7.4): non è arrivato
        // nemmeno il livello Strade — il palco è scuro (#0b1c2c)
        // e senza questo blocco resterebbe uno schermo nero
        // MUTO, indistinguibile da «l'app è rotta» (prova reale
        // del 2026-12-31: «la mappa resta nera»). Il messaggio
        // sta DENTRO il palco, dove l'occhio sta guardando.
        if (stageEl.isConnected && !stageEl.querySelector('.map-tile-error')) {
          stageEl.insertAdjacentHTML('beforeend', '<div class="map-tile-error" role="alert">La mappa non si è caricata: controlla la connessione Internet e riprova.</div>');
        }
        if (typeof options.onLayerFailed === 'function') options.onLayerFailed();
        return;
      }
      // RIPEGO DICHIARATO: satellite non caricato → Strade da
      // sole + avviso visibile, mai più schermo nero in
      // silenzio (prova reale di Gaia, iPhone, web 1.7.1).
      satelliteTilesFailed = true;
      if (typeof esploraTileView === 'object' && esploraTileView) esploraTileView.layer = 'strade';
      if (typeof mappaTileView === 'object' && mappaTileView) mappaTileView.layer = 'strade';
      if (typeof options.onSatelliteFallback === 'function') options.onSatelliteFallback();
      else toast(SATELLITE_FALLBACK_NOTICE);
  }
  stageTileWatches.set(stageEl, watch);
  stageEl.querySelectorAll('img.map-tile').forEach(img => {
    img.addEventListener('load', () => watch.tileLoaded());
    img.addEventListener('error', () => {
      if (!img.dataset.tileRetried) {
        img.dataset.tileRetried = '1';
        img.src = retryTileUrl(img.getAttribute('src') || '');
      } else {
        watch.tileFailed();
      }
    });
  });
}

// Ridisegno dei tasselli via FETCH (1.7.5): scarica i byte con
// loadTilesViaFetch e li assegna agli <img> già nel palco come
// object URL. Ritorna true se almeno un tassello è stato
// mostrato. Gli object URL precedenti del palco si revocano:
// niente accumulo di memoria a ogni spostamento della mappa.
async function repaintTilesViaFetch(stageEl, tiles) {
  try {
    const outcome = await loadTilesViaFetch(tiles);
    if (!outcome.ok || !stageEl.isConnected) return false;
    const imgs = stageEl.querySelectorAll('img.map-tile');
    let painted = 0;
    outcome.results.forEach((result, index) => {
      if (result.objectUrl && imgs[index]) { imgs[index].src = result.objectUrl; painted += 1; }
    });
    if (Array.isArray(stageEl._tileObjectUrls)) {
      stageEl._tileObjectUrls.forEach(url => { try { URL.revokeObjectURL(url); } catch { /* già revocato */ } });
    }
    stageEl._tileObjectUrls = outcome.results.map(result => result.objectUrl).filter(Boolean);
    return painted > 0;
  } catch { return false; }
}

function wireTileMapGestures(stageEl, view, repaint) {
  if (!stageEl || stageEl.dataset.tileWired) return;
  stageEl.dataset.tileWired = '1';
  const pointers = new Map();
  let pinch = null;
  stageEl.addEventListener('pointerdown', event => {
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = { dist: Math.hypot(a.x - b.x, a.y - b.y), zoom: view.zoom };
    }
    stageEl.setPointerCapture?.(event.pointerId);
  });
  stageEl.addEventListener('pointermove', event => {
    if (!pointers.has(event.pointerId)) return;
    const prev = pointers.get(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pinch && pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist > 0 && pinch.dist > 0) {
        const rect = stageEl.getBoundingClientRect();
        const focus = { x: (a.x + b.x) / 2 - rect.left, y: (a.y + b.y) / 2 - rect.top };
        const target = clampZoom(pinch.zoom + Math.log2(dist / pinch.dist));
        Object.assign(view, zoomTileView(view, target - view.zoom, focus, stageEl.clientWidth || 360, stageEl.clientHeight || 300));
        repaint();
      }
      return;
    }
    if (pointers.size === 1) {
      const dx = event.clientX - prev.x;
      const dy = event.clientY - prev.y;
      if (dx || dy) { Object.assign(view, panTileView(view, dx, dy)); repaint(); }
    }
  });
  const endPointer = event => { pointers.delete(event.pointerId); if (pointers.size < 2) pinch = null; };
  stageEl.addEventListener('pointerup', endPointer);
  stageEl.addEventListener('pointercancel', endPointer);
  stageEl.addEventListener('wheel', event => {
    event.preventDefault();
    const rect = stageEl.getBoundingClientRect();
    const focus = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    Object.assign(view, zoomTileView(view, event.deltaY > 0 ? -0.6 : 0.6, focus, stageEl.clientWidth || 360, stageEl.clientHeight || 300));
    repaint();
  }, { passive: false });
}

function tileMapBarHtml(view) {
  const layer = tileMapLayer(view);
  return `<div class="tile-map-bar">
    <div class="segmented" role="group" aria-label="Tipo di mappa">
      ${Object.values(MAP_LAYERS).map(l => `<button type="button" data-map-layer="${l.id}" class="${view.layer === l.id ? 'selected' : ''}">${l.id === 'satellite' ? '🛰️ Satellite' : '🗺️ Strade'}</button>`).join('')}
    </div>
    <span class="tile-map-attrib">Tasselli: ${escapeHtml(layer.attribution)}</span>
  </div>`;
}

// Mappa dei Mestieri dentro Esplora: stessa mappa del mondo e
// stessi segnaposto della funzione nel Menù (dati e regole in
// src/data.js), con ricerca, dettaglio zona e «Scrivi» che apre
// la chat vera.
let esploraMappaSelectedKey = null;
let esploraTileView = { lng: 10, lat: 28, zoom: MAP_DEFAULT_ZOOM, layer: 'satellite' };
async function renderEsploraMappa() {
  const root = $('#esplora-mappa-root');
  if (!root) return;
  // Profili deduplicati per id (1.4.3): mai la stessa persona
  // due volte in elenco e nei segnaposto.
  const people = dedupeById(await novitaPeople());
  root.innerHTML = `
    <label class="search">Cerca per mestiere, città o Paese
      <input id="esplora-mappa-search" type="search" placeholder="Esempio: saldatore, Siracusa, Francia">
    </label>
    <div id="esplora-mappa-bar"></div>
    <div class="tile-map-stage mini" id="esplora-mappa-stage" role="img" aria-label="Mappa satellitare con i segnaposto dei lavoratori"></div>
    <p class="map-fallback-note" data-map-fallback-note role="alert" hidden></p>
    <p class="muted novita-world-note" id="esplora-mappa-note"></p>
    <button type="button" class="map-expand-btn" data-mappa-open>⛶ Apri la mappa a schermo intero</button>
    <div id="esplora-mappa-detail"></div>
    <div id="esplora-mappa-list"></div>`;
  const listEl = root.querySelector('#esplora-mappa-list');
  const detailEl = root.querySelector('#esplora-mappa-detail');
  const searchEl = root.querySelector('#esplora-mappa-search');
  const stageEl = root.querySelector('#esplora-mappa-stage');
  const barEl = root.querySelector('#esplora-mappa-bar');
  const noteEl = root.querySelector('#esplora-mappa-note');
  // La casella della mappa parte dalla query condivisa di
  // Esplora (1.4.3): ciò che è stato cercato nella barra in alto
  // o in Persone vale anche qui, con gli stessi campi.
  if (searchEl) searchEl.value = esploraQuery;
  const personCard = p => `<div class="catalog-item with-avatar"><button class="list-avatar avatar-btn" type="button" data-person-open="${escapeHtml(p.id)}" aria-label="Apri il profilo di ${escapeHtml(p.name)}">${avatarInnerHtml(p)}</button><div class="list-avatar-text"><strong>${escapeHtml(p.name)} · ${escapeHtml(p.occupation)}</strong><span>${escapeHtml([p.city, p.country].filter(Boolean).join(', '))}</span>${p.bio ? `<p>${escapeHtml(p.bio)}</p>` : ''}${p.id && p.id !== currentAccountId() ? `<div class="actions"><button class="primary" type="button" data-person-open="${escapeHtml(p.id)}">👤 Vedi il profilo</button><button class="secondary" type="button" data-chat-open="${escapeHtml(p.id)}" data-chat-name="${escapeHtml(p.name)}">✉️ Scrivi a ${escapeHtml(p.name)}</button></div>` : ''}</div></div>`;
  const draw = () => {
    const found = searchItems(people, searchEl.value || '', PROFILE_SEARCH_FIELDS);
    const markers = worldMapMarkers(found);
    if (esploraMappaSelectedKey && !markers.some(m => m.key === esploraMappaSelectedKey)) esploraMappaSelectedKey = null;
    if (barEl) {
      barEl.innerHTML = tileMapBarHtml(esploraTileView);
      barEl.querySelectorAll('[data-map-layer]').forEach(btn => btn.addEventListener('click', () => { if (btn.dataset.mapLayer === 'satellite') satelliteTilesFailed = false; esploraTileView.layer = btn.dataset.mapLayer; draw(); }));
    }
    paintTileMap(stageEl, esploraTileView, markers, esploraMappaSelectedKey, {
      onSatelliteFallback: () => {
        draw();
        const note = root.querySelector('[data-map-fallback-note]');
        if (note) { note.textContent = SATELLITE_FALLBACK_NOTICE; note.hidden = false; }
      },
      // Nemmeno le Strade sono arrivate (1.7.4): l'avviso sta
      // anche SOTTO il palco, oltre che dentro (paintTileMap).
      onLayerFailed: () => {
        const note = root.querySelector('[data-map-fallback-note]');
        if (note) { note.textContent = 'La mappa non si è caricata: controlla la connessione Internet e riprova.'; note.hidden = false; }
      }
    });
    stageEl?.querySelectorAll('.map-pin').forEach(pinEl => {
      pinEl.addEventListener('click', () => {
        esploraMappaSelectedKey = toggleWorldMapSelection(esploraMappaSelectedKey, pinEl.dataset.markerKey);
        draw();
      });
    });
    noteEl.textContent = markers.length
      ? `${found.length} lavoratori in ${markers.length} zone del mondo: tocca un segnaposto per vedere chi c’è.`
      : 'Nessun lavoratore da mostrare sulla mappa per questa ricerca.';
    const zonePeople = worldMapZonePeople(markers, esploraMappaSelectedKey);
    if (esploraMappaSelectedKey && zonePeople.length) {
      const zone = markers.find(m => m.key === esploraMappaSelectedKey);
      detailEl.innerHTML = `
        <div class="novita-map-detail">
          <div class="novita-map-detail-head">
            <strong>${escapeHtml(zone.place || zone.label)}</strong>
            <button class="secondary" type="button" data-esplora-mappa-close aria-label="Chiudi il dettaglio della zona">✕ Chiudi</button>
          </div>
          ${zonePeople.map(personCard).join('')}
        </div>`;
      detailEl.querySelector('[data-esplora-mappa-close]').addEventListener('click', () => { esploraMappaSelectedKey = null; draw(); });
    } else {
      detailEl.innerHTML = '';
    }
    listEl.innerHTML = found.length
      ? found.map(personCard).join('')
      : '<p class="muted">Nessun lavoratore trovato: prova con un altro mestiere o un’altra zona.</p>';
  };
  searchEl.addEventListener('input', () => { syncEsploraQuery(searchEl.value, searchEl); draw(); });
  wireTileMapGestures(stageEl, esploraTileView, draw);
  // Schermo intero: il pulsante dedicato apre la schermata
  // grande con zoom e spostamento (il tocco sullo sfondo ora
  // serve a TRASCINARE la mappa vera, non più ad allargarla).
  root.querySelector('[data-mappa-open]')?.addEventListener('click', () => navigateTo({ view: 'mappa', modal: null }));
  draw();
}

// Mappa A SCHERMO INTERO (1.7.0, difetto della prova reale
// 1.6.1: «la mappa dei lavoratori non si allarga»). Schermata
// dedicata: palco grande, zoom con pulsanti +/−, mondo intero,
// pizzico a due dita, rotella e trascinamento; i segnaposto si
// toccano come nella mappa piccola (stessa selezione condivisa)
// e sotto compaiono le persone della zona. «← Indietro» torna
// alla mappa piccola di Esplora.
let mappaTileView = { lng: 10, lat: 28, zoom: MAP_DEFAULT_ZOOM, layer: 'satellite' };
async function renderMappaFull() {
  const root = $('#mappa-full-root');
  if (!root) return;
  const people = dedupeById(await novitaPeople());
  root.innerHTML = `
    <div class="mappa-full-head">
      <button class="secondary" type="button" data-mappa-back>← Indietro</button>
      <label class="search">Cerca per mestiere, città o Paese
        <input id="mappa-full-search" type="search" placeholder="Esempio: saldatore, Siracusa, Francia">
      </label>
    </div>
    <div id="mappa-full-bar"></div>
    <div class="tile-map-stage full" id="mappa-full-stage" role="img" aria-label="Mappa satellitare grande con i segnaposto dei lavoratori"></div>
    <p class="map-fallback-note" data-map-fallback-note role="alert" hidden></p>
    <div class="tile-map-zoom">
      <button type="button" data-mappa-zoom="in" aria-label="Avvicina">+</button>
      <button type="button" data-mappa-zoom="out" aria-label="Allontana">−</button>
      <button type="button" data-mappa-zoom="reset" aria-label="Mostra tutto il mondo">🌍</button>
    </div>
    <p class="muted" id="mappa-full-note"></p>
    <div class="mappa-full-detail" id="mappa-full-detail"></div>
    <div id="mappa-full-list"></div>`;
  const stageEl = root.querySelector('#mappa-full-stage');
  const barEl = root.querySelector('#mappa-full-bar');
  const detailEl = root.querySelector('#mappa-full-detail');
  const listEl = root.querySelector('#mappa-full-list');
  const noteEl = root.querySelector('#mappa-full-note');
  const searchEl = root.querySelector('#mappa-full-search');
  if (searchEl) searchEl.value = esploraQuery;
  const personCard = p => `<div class="catalog-item with-avatar"><button class="list-avatar avatar-btn" type="button" data-person-open="${escapeHtml(p.id)}" aria-label="Apri il profilo di ${escapeHtml(p.name)}">${avatarInnerHtml(p)}</button><div class="list-avatar-text"><strong>${escapeHtml(p.name)} · ${escapeHtml(p.occupation)}</strong><span>${escapeHtml([p.city, p.country].filter(Boolean).join(', '))}</span>${p.bio ? `<p>${escapeHtml(p.bio)}</p>` : ''}${p.id && p.id !== currentAccountId() ? `<div class="actions"><button class="primary" type="button" data-person-open="${escapeHtml(p.id)}">👤 Vedi il profilo</button><button class="secondary" type="button" data-chat-open="${escapeHtml(p.id)}" data-chat-name="${escapeHtml(p.name)}">✉️ Scrivi a ${escapeHtml(p.name)}</button></div>` : ''}</div></div>`;
  const draw = () => {
    const found = searchItems(people, searchEl.value || '', PROFILE_SEARCH_FIELDS);
    const markers = worldMapMarkers(found);
    if (esploraMappaSelectedKey && !markers.some(m => m.key === esploraMappaSelectedKey)) esploraMappaSelectedKey = null;
    if (barEl) {
      barEl.innerHTML = tileMapBarHtml(mappaTileView);
      barEl.querySelectorAll('[data-map-layer]').forEach(btn => btn.addEventListener('click', () => { if (btn.dataset.mapLayer === 'satellite') satelliteTilesFailed = false; mappaTileView.layer = btn.dataset.mapLayer; draw(); }));
    }
    paintTileMap(stageEl, mappaTileView, markers, esploraMappaSelectedKey, {
      onSatelliteFallback: () => {
        draw();
        const note = root.querySelector('[data-map-fallback-note]');
        if (note) { note.textContent = SATELLITE_FALLBACK_NOTICE; note.hidden = false; }
      },
      onLayerFailed: () => {
        const note = root.querySelector('[data-map-fallback-note]');
        if (note) { note.textContent = 'La mappa non si è caricata: controlla la connessione Internet e riprova.'; note.hidden = false; }
      }
    });
    stageEl?.querySelectorAll('.map-pin').forEach(pinEl => {
      pinEl.addEventListener('click', () => {
        esploraMappaSelectedKey = toggleWorldMapSelection(esploraMappaSelectedKey, pinEl.dataset.markerKey);
        draw();
      });
    });
    noteEl.textContent = markers.length
      ? `${found.length} lavoratori in ${markers.length} zone del mondo: pizzica o usa + e − per avvicinare, trascina per spostarti, tocca un segnaposto per vedere chi c’è.`
      : 'Nessun lavoratore da mostrare sulla mappa per questa ricerca.';
    const zonePeople = worldMapZonePeople(markers, esploraMappaSelectedKey);
    if (esploraMappaSelectedKey && zonePeople.length) {
      const zone = markers.find(m => m.key === esploraMappaSelectedKey);
      detailEl.innerHTML = `
        <div class="novita-map-detail">
          <div class="novita-map-detail-head">
            <strong>${escapeHtml(zone.place || zone.label)}</strong>
            <button class="secondary" type="button" data-mappa-full-close aria-label="Chiudi il dettaglio della zona">✕ Chiudi</button>
          </div>
          ${zonePeople.map(personCard).join('')}
        </div>`;
      detailEl.querySelector('[data-mappa-full-close]').addEventListener('click', () => { esploraMappaSelectedKey = null; draw(); });
    } else {
      detailEl.innerHTML = '';
    }
    listEl.innerHTML = found.length
      ? found.map(personCard).join('')
      : '<p class="muted">Nessun lavoratore trovato: prova con un altro mestiere o un’altra zona.</p>';
  };
  root.querySelector('[data-mappa-back]')?.addEventListener('click', () => goBackInternal());
  searchEl.addEventListener('input', () => { syncEsploraQuery(searchEl.value, searchEl); draw(); });
  root.querySelectorAll('[data-mappa-zoom]').forEach(btn => btn.addEventListener('click', () => {
    const kind = btn.getAttribute('data-mappa-zoom');
    const w = stageEl.clientWidth || 360;
    const h = stageEl.clientHeight || 300;
    if (kind === 'reset') mappaTileView = { lng: 10, lat: 28, zoom: MAP_DEFAULT_ZOOM, layer: mappaTileView.layer };
    else Object.assign(mappaTileView, zoomTileView(mappaTileView, kind === 'in' ? 1 : -1, { x: w / 2, y: h / 2 }, w, h));
    draw();
  }));
  wireTileMapGestures(stageEl, mappaTileView, draw);
  draw();
}

function applyEsploraTab() {
  document.querySelectorAll('[data-esplora-tab]').forEach(btn => btn.classList.toggle('on', btn.dataset.esploraTab === esploraTab));
  const panes = { grid: $('#esplora-pane-grid'), people: $('#esplora-pane-people'), mappa: $('#esplora-pane-mappa'), gruppi: $('#esplora-pane-gruppi') };
  for (const [key, pane] of Object.entries(panes)) if (pane) pane.hidden = key !== esploraTab;
  if (esploraTab === 'grid') renderEsploraGrid().catch(() => {});
  if (esploraTab === 'people') renderCatalog();
  if (esploraTab === 'mappa') renderEsploraMappa();
  if (esploraTab === 'gruppi') renderGroups().catch(() => {});
}

// --- Profilo: testata social e griglia dei propri contenuti -------
async function renderProfileHeader() {
  const nameEl = $('#profile-display-name');
  if (!nameEl) return;
  const user = accountService.currentUser();
  const name = currentDisplayName();
  nameEl.textContent = name;
  // Distintivo di ruolo (1.7.2, decisione di Ivan del 2026-12-31):
  // «Cofondatrice» sotto il nome, SOLO sul profilo di Gaia Salemi
  // (riconosciuta dall'email di registrazione, vedi account.js);
  // per chiunque altro la riga resta nascosta.
  const roleEl = $('#profile-display-role');
  if (roleEl) {
    const roleLabel = profileRoleLabel(user);
    roleEl.textContent = roleLabel;
    roleEl.hidden = !roleLabel;
  }
  const avatar = $('#profile-avatar');
  if (avatar) paintAvatar(avatar, user || { name });
  const sub = $('#profile-display-sub');
  // Riga della bozza: «Mestiere · Città, Paese» (1.5.1: la città
  // mancava, c'erano solo mestiere e Paese).
  if (sub) sub.textContent = [currentOccupation(), [user?.city || state.profile?.city || '', currentCountry()].filter(Boolean).join(', ')].filter(Boolean).join(' · ');
  const bio = $('#profile-display-bio');
  if (bio) bio.textContent = user?.bio || state.profile?.bio || '';
  const posts = $('#profile-posts-count');
  if (posts) posts.textContent = String(myMoments().length);
  // Seguiti e seguaci (allineamento bozza, 1.4.8): la scheda
  // profilo del prototipo li mostra accanto ai Post; i dati sono
  // quelli veri dei «Segui» delle dirette (collezione follows).
  const followingEl = $('#profile-following-count');
  const followersEl = $('#profile-followers-count');
  if (followingEl || followersEl) {
    try {
      const me = currentAccountId();
      if (followingEl) followingEl.textContent = String((await liveService.listFollowing(me)).length);
      if (followersEl) followersEl.textContent = String((await liveService.listFollowers(me)).length);
    } catch { /* conteggi a zero: la scheda resta valida */ }
  }
  const coins = $('#profile-coins-count');
  if (coins) {
    try { coins.textContent = String(await giftService.ensureWallet(currentAccountId())); }
    catch { coins.textContent = '…'; }
  }
}

function renderProfileGrid() {
  const grid = $('#profile-grid');
  if (!grid) return;
  const mine = myMoments();
  // Foto APRIBILI (release 1.4.8, difetto 6): le piastrelle con
  // una foto vera mostrano la foto e al tocco aprono il
  // visualizzatore a schermo intero con lo scorrimento tra le
  // foto del profilo; le altre restano piastrelle che portano al
  // contenuto nel feed o nei Video.
  const myPhotos = photoListFromMoments(mine);
  grid.innerHTML = mine.length
    ? mine.map((m, i) => m.photoUrl
      ? `<button class="etile etile-photo" type="button" data-photo-open="${myPhotos.findIndex(p => p.momentId === m.id)}" aria-label="Apri la foto: ${escapeHtml(m.title || m.story || 'Foto')}"><img src="${escapeHtml(cloudinarySizedUrl(m.photoUrl, 600))}" alt="" loading="lazy"><span class="etile-title">${escapeHtml(m.title || m.story || '')}</span></button>`
      : esploraTile(m, i, 'data-profile-open')).join('')
    : '<div class="card">Ancora nessun contenuto tuo: pubblica il primo dal pulsante + qui sotto.</div>';
  grid.querySelectorAll('[data-profile-open]').forEach(btn => btn.addEventListener('click', () => {
    const moment = allMoments().find(m => m.id === btn.dataset.profileOpen);
    navigateTo({ view: moment && moment.videoId ? 'video' : 'feed', catalogMode, modal: null });
  }));
  grid.querySelectorAll('[data-photo-open]').forEach(btn => btn.addEventListener('click', () => {
    openPhotoViewer(myPhotos, Number(btn.dataset.photoOpen));
  }));
}

// ------------------------------------------------------------------
// GRUPPI (release 1.5.8): scoperta in Esplora (scheda Gruppi),
// creazione, pagina del gruppo con membri/ruoli e bacheca.
// La logica sta in src/gruppi.js (servizio sui dati condivisi);
// qui solo disegno e azioni.
// ------------------------------------------------------------------
const groupUi = { id: null };
let groupsQuery = '';
let groupProfileNames = new Map();

async function refreshGroupProfileNames() {
  try {
    const profiles = await accountService.listProfiles();
    groupProfileNames = new Map((profiles || []).map(p => [String(p.id), p.name || 'Iscritto']));
  } catch { /* restano gli ultimi nomi noti */ }
}

function groupMemberName(uid) {
  if (String(uid) === currentAccountId()) return currentDisplayName();
  return groupProfileNames.get(String(uid)) || 'Iscritto';
}

function groupCardHtml(group) {
  const me = currentAccountId();
  const member = isGroupMember(group, me);
  const count = Array.isArray(group.memberIds) ? group.memberIds.length : (Number(group.memberCount) || 0);
  return `<article class="card group-card">
    ${group.coverUrl ? `<img class="group-cover" src="${escapeHtml(group.coverUrl)}" alt="">` : ''}
    <h3>${escapeHtml(group.name || 'Gruppo')}</h3>
    <p class="muted">${group.visibility === 'privato' ? '🔒 Privato' : '🌍 Pubblico'} · ${escapeHtml(group.occupation || '')} · ${escapeHtml(group.city || '')} · 👥 ${count} ${count === 1 ? 'membro' : 'membri'}</p>
    ${group.description ? `<p>${escapeHtml(group.description)}</p>` : ''}
    <button type="button" class="primary" data-group-open="${escapeHtml(group.id)}">${member ? 'Apri il gruppo' : 'Guarda il gruppo'}</button>
  </article>`;
}

async function renderGroups() {
  const mineBox = $('#my-groups-list');
  const discoverBox = $('#discover-groups-list');
  if (!mineBox || !discoverBox) return;
  await refreshGroupProfileNames();
  const me = currentAccountId();
  let groups = [];
  try { groups = await groupService.listGroups(); } catch { groups = []; }
  const visible = searchGroups(visibleGroups(groups, me), groupsQuery);
  const mine = visible.filter(g => isGroupMember(g, me));
  const discover = visible.filter(g => !isGroupMember(g, me));
  mineBox.innerHTML = mine.length ? mine.map(groupCardHtml).join('') : '<div class="card">Non sei ancora in nessun gruppo: creane uno o entra in un gruppo qui sotto.</div>';
  discoverBox.innerHTML = discover.length ? discover.map(groupCardHtml).join('') : '<div class="card">Nessun altro gruppo da scoprire per questa ricerca.</div>';
  document.querySelectorAll('[data-group-open]').forEach(btn => btn.addEventListener('click', () => openGroup(btn.dataset.groupOpen)));
}

function openGroup(groupId) {
  const id = String(groupId || '');
  if (!id) return;
  groupUi.id = id;
  navigateTo({ view: 'gruppo', catalogMode, modal: null });
}

async function uploadGroupMedia(file, folder) {
  if (!file) return { ok: true, url: null };
  if (!mediaStorageAdapter) return { ok: false, error: 'Il caricamento dei file non è attivo su questo dispositivo: il contenuto esce senza allegato.' };
  try {
    const result = await mediaStorageAdapter.upload(file, { folder });
    if (result && result.ok && result.remoteUrl) return { ok: true, url: result.remoteUrl };
    return { ok: false, error: 'Caricamento non riuscito: il contenuto esce senza allegato.' };
  } catch { return { ok: false, error: 'Caricamento non riuscito: il contenuto esce senza allegato.' }; }
}

async function renderGroupDetail() {
  const root = $('#group-root');
  if (!root || !groupUi.id) return;
  await refreshGroupProfileNames();
  const me = currentAccountId();
  let group = null;
  try { group = await groupService.getGroup(groupUi.id); } catch { group = null; }
  if (!group) { root.innerHTML = '<div class="card">Gruppo non trovato (forse è stato eliminato).</div>'; return; }
  const member = isGroupMember(group, me);
  const role = groupRole(group, me);
  const canModerate = canModerateGroup(group, me);
  const members = Array.isArray(group.memberIds) ? group.memberIds.map(String) : [];
  // Bacheca: i privati la vedono solo i membri (il servizio
  // rifiuta comunque scritture dei non membri).
  let posts = [];
  let commentsByPost = new Map();
  if (group.visibility !== 'privato' || member) {
    try { posts = await groupService.listPosts(group.id); } catch { posts = []; }
    for (const post of posts) {
      try { commentsByPost.set(post.id, await groupService.listComments(post.id)); } catch { commentsByPost.set(post.id, []); }
    }
  }
  const roleLabel = r => r === 'creatore' ? '👑 Creatore' : r === 'admin' ? '⭐ Amministratore' : 'Membro';
  root.innerHTML = `
    ${group.coverUrl ? `<img class="group-cover-big" src="${escapeHtml(group.coverUrl)}" alt="">` : ''}
    <div class="card">
      <h3>${escapeHtml(group.name || 'Gruppo')}</h3>
      <p class="muted">${group.visibility === 'privato' ? '🔒 Gruppo privato' : '🌍 Gruppo pubblico'} · ${escapeHtml(group.occupation || '')} · ${escapeHtml(group.city || '')} · 👥 ${members.length} ${members.length === 1 ? 'membro' : 'membri'}${role ? ` · Tu: ${roleLabel(role)}` : ''}</p>
      ${group.description ? `<p>${escapeHtml(group.description)}</p>` : ''}
      <p class="muted">Creato da ${escapeHtml(group.creatorName || groupMemberName(group.creatorId))}</p>
      ${member
        ? (role === 'creatore'
          ? '<button type="button" class="danger" data-group-delete>🗑️ Elimina il gruppo</button>'
          : '<button type="button" class="secondary" data-group-leave>Esci dal gruppo</button>')
        : '<button type="button" class="primary" data-group-join>➕ Entra nel gruppo</button>'}
    </div>
    <div class="card">
      <h3>Membri</h3>
      ${members.length ? `<ul class="group-members">${members.map(uid => {
        const r = groupRole(group, uid);
        const isMe = String(uid) === String(me);
        return `<li><span>${escapeHtml(groupMemberName(uid))} <span class="muted">${roleLabel(r)}</span></span>
          ${!isMe && canModerate && r !== 'creatore' ? `<span class="group-member-actions">
            ${role === 'creatore' ? (r === 'admin'
              ? `<button type="button" class="secondary" data-group-unadmin="${escapeHtml(uid)}">Togli amministratore</button>`
              : `<button type="button" class="secondary" data-group-admin="${escapeHtml(uid)}">Rendi amministratore</button>`) : ''}
            <button type="button" class="secondary" data-group-remove="${escapeHtml(uid)}">Rimuovi</button>
          </span>` : ''}
        </li>`;
      }).join('')}</ul>` : '<p class="muted">Nessun membro.</p>'}
    </div>
    ${member ? `<form class="card" id="group-post-form">
      <h3>Scrivi nella bacheca</h3>
      <textarea name="text" rows="3" maxlength="2000" placeholder="Scrivi qualcosa per il gruppo…"></textarea>
      <label>Foto o video (facoltativi)
        <input type="file" name="media" accept="image/*,video/*">
      </label>
      <p class="error" id="group-post-error" role="alert"></p>
      <button type="submit" class="primary">Pubblica nel gruppo</button>
    </form>` : `<div class="card"><p>${group.visibility === 'privato' ? '🔒 La bacheca di un gruppo privato la vedono solo i membri.' : 'Entra nel gruppo per scrivere nella bacheca.'}</p></div>`}
    <div id="group-posts">
      ${posts.map(post => {
        const likedBy = Array.isArray(post.likedBy) ? post.likedBy.map(String) : [];
        const comments = commentsByPost.get(post.id) || [];
        const canDeletePost = String(post.ownerId) === String(me) || canModerate;
        return `<article class="card group-post">
          <p><strong>${escapeHtml(post.authorName || groupMemberName(post.ownerId))}</strong> <span class="muted">${relativeTimeLabel(post.createdAt) || ''}</span></p>
          ${post.text ? `<p>${escapeHtml(post.text)}</p>` : ''}
          ${post.photoUrl ? `<img class="moment-photo" src="${escapeHtml(cloudinarySizedUrl(post.photoUrl, 900))}" alt="" loading="lazy">` : ''}
          ${post.videoUrl ? `<video controls playsinline preload="metadata" src="${escapeHtml(post.videoUrl)}"></video>` : ''}
          <div class="post-actions">
            <button type="button" class="${likedBy.includes(String(me)) ? 'given' : ''}" data-group-like="${escapeHtml(post.id)}">${likedBy.includes(String(me)) ? '❤️' : '🤍'} Mi piace · ${likedBy.length}</button>
            ${canDeletePost ? `<button type="button" data-group-post-delete="${escapeHtml(post.id)}">Elimina post</button>` : ''}
          </div>
          <div class="comments">
            <strong>Commenti</strong>
            ${comments.map(c => `<p class="comment"><strong>${escapeHtml(c.authorName || groupMemberName(c.authorId))}</strong> ${escapeHtml(c.text)}${String(c.authorId) === String(me) || canModerate ? ` <button type="button" data-group-comment-delete="${escapeHtml(c.id)}" aria-label="Elimina commento">Elimina</button>` : ''}</p>`).join('') || '<p class="muted">Nessun commento ancora.</p>'}
            ${member ? `<form class="comment-form" data-group-comment-form="${escapeHtml(post.id)}">
              <input name="comment" maxlength="500" placeholder="Scrivi un commento" aria-label="Commento">
              <button class="secondary" type="submit">Invia</button>
            </form>` : ''}
          </div>
        </article>`;
      }).join('') || (member || group.visibility !== 'privato' ? '<div class="card">Nessun post ancora nella bacheca.</div>' : '')}
    </div>`;
  root.querySelector('[data-group-join]')?.addEventListener('click', async () => {
    const result = await groupService.joinGroup(group.id, me);
    if (!result.ok) toast(result.errors.join(' ')); else { toast(`Sei nel gruppo «${group.name}».`); renderGroupDetail(); }
  });
  root.querySelector('[data-group-leave]')?.addEventListener('click', async () => {
    const result = await groupService.leaveGroup(group.id, me);
    if (!result.ok) toast(result.errors.join(' ')); else { toast(`Sei uscito dal gruppo «${group.name}».`); renderGroupDetail(); }
  });
  root.querySelector('[data-group-delete]')?.addEventListener('click', async () => {
    const result = await groupService.deleteGroup(group.id, me);
    if (!result.ok) toast(result.errors.join(' '));
    else { toast('Gruppo eliminato.'); navigateTo({ view: 'esplora', catalogMode, esploraTab: 'gruppi', modal: null }); }
  });
  root.querySelectorAll('[data-group-remove]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await groupService.removeMember(group.id, btn.dataset.groupRemove, me);
    if (!result.ok) toast(result.errors.join(' ')); else renderGroupDetail();
  }));
  root.querySelectorAll('[data-group-admin]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await groupService.setAdmin(group.id, btn.dataset.groupAdmin, me, true);
    if (!result.ok) toast(result.errors.join(' ')); else renderGroupDetail();
  }));
  root.querySelectorAll('[data-group-unadmin]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await groupService.setAdmin(group.id, btn.dataset.groupUnadmin, me, false);
    if (!result.ok) toast(result.errors.join(' ')); else renderGroupDetail();
  }));
  root.querySelectorAll('[data-group-like]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await groupService.toggleLike(btn.dataset.groupLike, me);
    if (!result.ok) toast(result.errors.join(' ')); else renderGroupDetail();
  }));
  root.querySelectorAll('[data-group-post-delete]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await groupService.deletePost(btn.dataset.groupPostDelete, me);
    if (!result.ok) toast(result.errors.join(' ')); else renderGroupDetail();
  }));
  root.querySelectorAll('[data-group-comment-delete]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await groupService.deleteComment(btn.dataset.groupCommentDelete, me);
    if (!result.ok) toast(result.errors.join(' ')); else renderGroupDetail();
  }));
  root.querySelectorAll('[data-group-comment-form]').forEach(form => form.addEventListener('submit', async event => {
    event.preventDefault();
    const text = new FormData(form).get('comment');
    const result = await groupService.addComment(form.dataset.groupCommentForm, { authorId: me, authorName: currentDisplayName(), text });
    if (!result.ok) toast(result.errors.join(' ')); else renderGroupDetail();
  }));
  const postForm = root.querySelector('#group-post-form');
  postForm?.addEventListener('submit', async event => {
    event.preventDefault();
    const errorEl = root.querySelector('#group-post-error');
    const data = new FormData(postForm);
    const file = data.get('media');
    let photoUrl = null;
    let videoUrl = null;
    if (file && file.size) {
      const uploaded = await uploadGroupMedia(file, 'mani-nel-mondo/gruppi');
      if (!uploaded.ok) { if (errorEl) errorEl.textContent = uploaded.error; }
      else if (String(file.type || '').startsWith('video/')) videoUrl = uploaded.url;
      else photoUrl = uploaded.url;
    }
    const result = await groupService.createPost(group.id, {
      authorId: me, authorName: currentDisplayName(),
      text: data.get('text'), photoUrl, videoUrl
    });
    if (!result.ok) { if (errorEl) errorEl.textContent = result.errors.join(' '); return; }
    toast('Post pubblicato nel gruppo.');
    renderGroupDetail();
  });
}

$('#groups-search')?.addEventListener('input', event => {
  groupsQuery = event.target.value || '';
  renderGroups().catch(() => {});
});
$('#group-create-open')?.addEventListener('click', () => {
  const form = $('#group-create-form');
  if (form) form.hidden = !form.hidden;
});
$('#group-create-cancel')?.addEventListener('click', () => {
  const form = $('#group-create-form');
  if (form) form.hidden = true;
});
$('#group-create-form')?.addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.target;
  const errorEl = $('#group-create-error');
  const data = new FormData(form);
  const coverFile = data.get('cover');
  let coverUrl = null;
  if (coverFile && coverFile.size) {
    const uploaded = await uploadGroupMedia(coverFile, 'mani-nel-mondo/gruppi');
    if (!uploaded.ok) { if (errorEl) errorEl.textContent = uploaded.error; }
    else coverUrl = uploaded.url;
  }
  const result = await groupService.createGroup({
    name: data.get('name'),
    description: data.get('description'),
    occupation: data.get('occupation'),
    city: data.get('city'),
    visibility: data.get('visibility'),
    coverUrl,
    creatorId: currentAccountId(),
    creatorName: currentDisplayName()
  });
  if (!result.ok) { if (errorEl) errorEl.textContent = result.errors.join(' '); return; }
  form.reset();
  form.hidden = true;
  toast(`Gruppo «${result.item.name}» creato.`);
  openGroup(result.item.id);
});

// ------------------------------------------------------------------
// DUETTI (release 1.5.9): studio di registrazione con il video
// originale che scorre a fianco dell'anteprima fotocamera. La
// parte registrata si carica con lo stesso flusso dei video
// normali (registerVideo + uploadVideo) e il duetto si pubblica
// come momento con i campi duetOf* (src/duetti.js): nel lettore
// i due video restano separati e sincronizzati, nessun file
// unico unito — dichiarato anche nell'interfaccia.
// ------------------------------------------------------------------
const duetUi = { originalId: null, stream: null, recorder: null, chunks: [], blobUrl: null, recordedBlob: null, mimeType: '', recording: false, maskId: 'nessuno', maskPainter: null, maskTimer: null, maskStream: null, facing: 'user' };

function openDuetStudio(momentId) {
  const original = allMoments().find(m => m.id === momentId);
  if (!original || !original.videoId) { toast('Video originale non disponibile.'); return; }
  if (String(original.ownerId || '') === currentAccountId()) { toast('Non puoi fare un duetto con un tuo video.'); return; }
  if (!duetsAllowedFor(original)) { toast('🎤 L’autore ha vietato i duetti su questo video.'); return; }
  duetUi.originalId = original.id;
  navigateTo({ view: 'duetto', catalogMode, modal: null });
}

function stopDuetStudio() {
  try { if (duetUi.recorder && duetUi.recorder.state !== 'inactive') duetUi.recorder.stop(); } catch { /* già fermo */ }
  duetUi.recorder = null;
  duetUi.recording = false;
  if (duetUi.maskTimer !== null) { clearInterval(duetUi.maskTimer); duetUi.maskTimer = null; }
  if (duetUi.maskStream) { duetUi.maskStream.getTracks().forEach(track => { try { track.stop(); } catch { /* già chiusa */ } }); duetUi.maskStream = null; }
  duetUi.maskPainter = null;
  if (duetUi.stream) { duetUi.stream.getTracks().forEach(track => { try { track.stop(); } catch { /* traccia già chiusa */ } }); duetUi.stream = null; }
  if (duetUi.blobUrl) { URL.revokeObjectURL(duetUi.blobUrl); duetUi.blobUrl = null; }
  duetUi.recordedBlob = null;
  duetUi.chunks = [];
}

async function renderDuetStudio() {
  const root = $('#duet-root');
  if (!root || !duetUi.originalId) return;
  const original = allMoments().find(m => m.id === duetUi.originalId);
  if (!original) { root.innerHTML = '<div class="card">Video originale non trovato.</div>'; return; }
  let videos = [];
  try { videos = await mediaService.listVideos(); } catch { videos = []; }
  const record = videos.find(v => v.id === original.videoId) || null;
  const originalUrl = record ? mediaService.playbackUrl(record) : null;
  if (!originalUrl) { root.innerHTML = '<div class="card">Il video originale non è riproducibile su questo dispositivo.</div>'; return; }
  root.innerHTML = `
    <p class="view-guide">🎤 Stai facendo un duetto con <strong>@${escapeHtml(original.name || '')}</strong>. A sinistra scorre il video originale, a destra la tua fotocamera: premi «Registra» e fai la tua parte guardandolo. 🎧 Con le cuffie eviti l’eco del microfono.</p>
    <div class="duet-studio-stage">
      <figure>
        <video id="duet-original" playsinline loop controls src="${escapeHtml(originalUrl)}"></video>
        <figcaption>Originale di @${escapeHtml(original.name || '')}</figcaption>
      </figure>
      <figure>
        <video id="duet-camera" playsinline autoplay muted></video>
        <figcaption>La tua parte</figcaption>
      </figure>
    </div>
    <div class="card">
      <p class="error" id="duet-error" role="alert"></p>
      <div class="duet-masks" role="group" aria-label="Maschere sul viso per la registrazione">
        <strong>Maschera sul viso (facoltativa):</strong>
        ${FACE_EFFECTS.map(e => `<button type="button" class="chip${duetUi.maskId === e.id ? ' selected' : ''}" data-duet-mask="${e.id}" ${isFaceTrackingSupported() || e.id === 'nessuno' ? '' : 'disabled'}>${e.icon} ${escapeHtml(e.name)}</button>`).join('')}
        <p class="muted" id="duet-mask-note">${isFaceTrackingSupported() ? 'Se scegli una maschera, la registrazione passa dal disegno sul viso: l’accessorio resta dentro il video registrato.' : 'Tracciamento del viso non disponibile su questo dispositivo: le maschere non si possono applicare alla registrazione.'}</p>
      </div>
      <div class="duet-controls">
        <button type="button" class="primary" id="duet-record">● Registra</button>
        <button type="button" class="secondary" id="duet-stop" disabled>⏹ Ferma</button>
        <button type="button" class="secondary" id="duet-flip">🔄 Gira fotocamera</button>
        <button type="button" class="secondary" id="duet-cancel">Annulla</button>
      </div>
      <div id="duet-review" hidden>
        <h3>La tua registrazione</h3>
        <video id="duet-preview" controls playsinline></video>
        <div class="duet-controls">
          <button type="button" class="primary" id="duet-publish">Pubblica il duetto</button>
          <button type="button" class="secondary" id="duet-rerecord">Registra di nuovo</button>
        </div>
      </div>
      <p class="muted">Il duetto pubblicato mostra i due video affiancati e sincronizzati, con il credito «${escapeHtml(duetCreditLabel({ duetOfAuthorName: original.name }))}». I due video restano due file separati: se l’autore cancella l’originale, resta solo la tua parte.</p>
    </div>`;
  const errorEl = root.querySelector('#duet-error');
  const cameraEl = root.querySelector('#duet-camera');
  const originalEl = root.querySelector('#duet-original');
  originalEl?.play?.().catch(() => {});
  // Fotocamera + microfono per la parte del duetto.
  try {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') throw new Error('fotocamera non disponibile');
    duetUi.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: duetUi.facing }, audio: true });
    if (cameraEl) cameraEl.srcObject = duetUi.stream;
  } catch {
    if (errorEl) errorEl.textContent = 'Fotocamera o microfono non disponibili: controlla i permessi del browser e riprova.';
    const recordBtn = root.querySelector('#duet-record');
    if (recordBtn) recordBtn.disabled = true;
    return;
  }
  const recordBtn = root.querySelector('#duet-record');
  const stopBtn = root.querySelector('#duet-stop');
  // Giro fotocamera dello studio (1.7.1, estensione del punto
  // 3: il giro deve funzionare anche qui, dove si REGISTRA un
  // video). Stessa regola del provider Agora: prima si
  // RILASCIA la fotocamera attuale (tracce fermate), poi si
  // apre l'altra — mai due fotocamere insieme, che è ciò che
  // bloccava il giro sui telefoni veri. Se l'altra non si apre,
  // si torna a quella di prima e lo si dice. Durante la
  // registrazione il giro è spento.
  root.querySelector('#duet-flip')?.addEventListener('click', async () => {
    if (duetUi.recording) { toast('Ferma la registrazione per girare la fotocamera.'); return; }
    const target = duetUi.facing === 'user' ? 'environment' : 'user';
    const oldStream = duetUi.stream;
    if (oldStream) oldStream.getTracks().forEach(track => { try { track.stop(); } catch { /* già chiusa */ } });
    duetUi.stream = null;
    try {
      duetUi.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: target }, audio: true });
      duetUi.facing = target;
      if (cameraEl) cameraEl.srcObject = duetUi.stream;
      if (errorEl) errorEl.textContent = '';
    } catch {
      try {
        duetUi.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: duetUi.facing }, audio: true });
        if (cameraEl) cameraEl.srcObject = duetUi.stream;
      } catch { duetUi.stream = null; }
      if (errorEl) errorEl.textContent = 'Giro fotocamera non riuscito su questo dispositivo: si resta con la fotocamera di prima.';
    }
  });
  // Maschere (1.6.0): la scelta vale per la prossima
  // registrazione dello studio.
  root.querySelectorAll('[data-duet-mask]').forEach(chip => chip.addEventListener('click', () => {
    duetUi.maskId = chip.dataset.duetMask;
    root.querySelectorAll('[data-duet-mask]').forEach(c => c.classList.toggle('selected', c.dataset.duetMask === duetUi.maskId));
  }));
  recordBtn?.addEventListener('click', () => {
    if (!duetUi.stream) return;
    duetUi.chunks = [];
    duetUi.mimeType = pickDuetMimeType(t => { try { return MediaRecorder.isTypeSupported(t); } catch { return false; } });
    // Sorgente della registrazione: con una maschera scelta e
    // il tracciamento disponibile, il flusso passa da un canvas
    // che disegna fotocamera + accessorio sul viso (la maschera
    // resta DENTRO il video registrato); se il canvas non si
    // costruisce, si registra il flusso normale e la nota lo
    // dichiara.
    let recordStream = duetUi.stream;
    let maskActive = false;
    if (duetUi.maskId !== 'nessuno' && isFaceTrackingSupported() && cameraEl) {
      try {
        const detector = createFaceDetector(globalThis);
        if (detector) {
          const tracker = createFaceTracker({ detect: v => detector.detect(v) });
          const painter = createFaceOverlayPainter({ effectId: duetUi.maskId, tracker });
          const canvas = document.createElement('canvas');
          canvas.width = cameraEl.videoWidth || 640;
          canvas.height = cameraEl.videoHeight || 480;
          const mctx = canvas.getContext('2d');
          const drawMaskFrame = () => {
            try {
              mctx.drawImage(cameraEl, 0, 0, canvas.width, canvas.height);
              painter(mctx, cameraEl, canvas.width, canvas.height);
            } catch { /* fotogramma saltato */ }
          };
          drawMaskFrame();
          if (duetUi.maskTimer !== null) clearInterval(duetUi.maskTimer);
          duetUi.maskTimer = setInterval(drawMaskFrame, 33);
          const canvasStream = canvas.captureStream(30);
          recordStream = new MediaStream([...canvasStream.getVideoTracks(), ...duetUi.stream.getAudioTracks()]);
          duetUi.maskStream = canvasStream;
          maskActive = true;
        }
      } catch { recordStream = duetUi.stream; maskActive = false; }
    }
    const maskNote = root.querySelector('#duet-mask-note');
    if (maskNote && duetUi.maskId !== 'nessuno') {
      maskNote.textContent = maskActive
        ? 'Maschera attiva: si sta registrando dal disegno sul viso.'
        : 'Maschera non applicata a questa registrazione: si registra il video normale.';
    }
    try {
      duetUi.recorder = duetUi.mimeType ? new MediaRecorder(recordStream, { mimeType: duetUi.mimeType }) : new MediaRecorder(recordStream);
    } catch { if (errorEl) errorEl.textContent = 'Registrazione non supportata su questo dispositivo.'; return; }
    duetUi.recorder.addEventListener('dataavailable', event => { if (event.data && event.data.size) duetUi.chunks.push(event.data); });
    duetUi.recorder.addEventListener('stop', () => {
      duetUi.recording = false;
      // Giro maschera (1.6.0): si ferma con la registrazione.
      if (duetUi.maskTimer !== null) { clearInterval(duetUi.maskTimer); duetUi.maskTimer = null; }
      if (duetUi.maskStream) { duetUi.maskStream.getTracks().forEach(track => { try { track.stop(); } catch { /* già chiusa */ } }); duetUi.maskStream = null; }
      const type = duetUi.mimeType || duetUi.chunks[0]?.type || 'video/webm';
      duetUi.recordedBlob = new Blob(duetUi.chunks, { type });
      if (duetUi.blobUrl) URL.revokeObjectURL(duetUi.blobUrl);
      duetUi.blobUrl = URL.createObjectURL(duetUi.recordedBlob);
      const review = root.querySelector('#duet-review');
      const preview = root.querySelector('#duet-preview');
      if (review) review.hidden = false;
      if (preview) preview.src = duetUi.blobUrl;
      if (stopBtn) stopBtn.disabled = true;
      if (recordBtn) recordBtn.disabled = false;
    });
    // L'originale riparte dall'inizio insieme alla registrazione:
    // la parte nasce già in sincrono con l'originale.
    if (originalEl) { try { originalEl.currentTime = 0; } catch { /* seek negato: parte da dove si trova */ } originalEl.play?.().catch(() => {}); }
    duetUi.recorder.start(250);
    duetUi.recording = true;
    recordBtn.disabled = true;
    if (stopBtn) stopBtn.disabled = false;
  });
  stopBtn?.addEventListener('click', () => { try { duetUi.recorder?.stop(); } catch { /* già fermo */ } });
  root.querySelector('#duet-cancel')?.addEventListener('click', () => { stopDuetStudio(); goBackInternal(); });
  root.querySelector('#duet-rerecord')?.addEventListener('click', () => {
    const review = root.querySelector('#duet-review');
    if (review) review.hidden = true;
    duetUi.recordedBlob = null;
  });
  root.querySelector('#duet-publish')?.addEventListener('click', () => publishDuet(original));
}

async function publishDuet(original) {
  const errorEl = $('#duet-error');
  if (!duetUi.recordedBlob) { if (errorEl) errorEl.textContent = 'Registra prima la tua parte.'; return; }
  const me = currentAccountId();
  const name = currentDisplayName();
  const occupation = currentOccupation();
  const country = currentCountry();
  const title = `Duetto con ${original.name || 'un collega'}`;
  const file = new File([duetUi.recordedBlob], `duetto-${Date.now()}.webm`, { type: duetUi.recordedBlob.type || 'video/webm' });
  const moment = createMoment({
    name, occupation, country, title, story: title,
    ownerId: me, ownerPhotoURL: currentUserPhotoURL()
  });
  Object.assign(moment, buildDuetFields(original));
  moment.allowDuets = accountService.currentUser()?.allowDuetsDefault !== false;
  const registered = await mediaService.registerVideo(
    { title, ownerId: me, ownerName: name, occupation, country, hashtags: moment.hashtags },
    { type: file.type, size: file.size }
  ).catch(() => ({ ok: false }));
  if (!registered.ok) { if (errorEl) errorEl.textContent = 'Registrazione del video non riuscita: riprova.'; return; }
  await mediaService.attachLocalBlob(registered.item.id, duetUi.blobUrl).catch(() => {});
  moment.videoId = registered.item.id;
  const uploaded = await mediaService.uploadVideo(registered.item.id, file).catch(() => null);
  const published = await publishMomentOnline(moment);
  if (published.ok) {
    moment.localOnly = false;
    remoteMoments = [published.item, ...remoteMoments.filter(m => m.id !== moment.id)];
  }
  state.moments = [moment, ...state.moments];
  saveState();
  stopDuetStudio();
  navigateTo({ view: 'video', catalogMode, modal: null });
  toast(uploaded?.ok
    ? '🎤 Duetto pubblicato: lo trovi nei Video, affiancato all’originale.'
    : '🎤 Duetto salvato, ma il video non è salito online: per ora si vede solo su questo dispositivo.');
}

// Impostazione predefinita duetti nel Profilo (1.5.9): la
// casella riflette il profilo e salva con updateProfile.
try {
  const duetToggle = $('#duets-default-toggle');
  if (duetToggle) {
    duetToggle.checked = accountService.currentUser()?.allowDuetsDefault !== false;
    duetToggle.addEventListener('change', async () => {
      const result = await accountService.updateProfile({ allowDuetsDefault: duetToggle.checked }).catch(() => ({ ok: false }));
      toast(result && result.ok === false ? 'Impostazione duetti non salvata: riprova.' : (duetToggle.checked ? '🎤 Duetti consentiti sui tuoi video.' : '🎤 Duetti vietati sui tuoi video.'));
    });
  }
} catch { /* la scheda resta senza casella attiva: i divieti per singolo video funzionano comunque */ }

// ------------------------------------------------------------------
// PROFILO DI UN'ALTRA PERSONA (release 1.4.8, difetto 4 della
// prova reale 1.4.7: «Laura non può entrare nel mio profilo e io
// non nel suo»). Causa: la vista NON ESISTEVA — le schede persona
// avevano solo i pulsanti «Scrivi» e «Videochiama», toccare nome
// o avatar non faceva niente. Ora: vista «person» con copertina
// Vetrina, avatar, presenza online, pulsanti Scrivi/Videochiama/
// Segui, le storie attive della persona e i suoi post (foto
// apribili nel visualizzatore, come nel prototipo approvato).
// ------------------------------------------------------------------
const personUi = { id: null };

function openPersonProfile(personId) {
  const id = String(personId || '');
  if (!id) return;
  if (id === currentAccountId()) { navigateTo({ view: 'profile', catalogMode, modal: null }); return; }
  personUi.id = id;
  navigateTo({ view: 'person', catalogMode, modal: null });
}

async function resolvePersonProfile(personId) {
  const id = String(personId || '');
  if (!id) return null;
  if (typeof accountService.listProfiles === 'function') {
    try {
      const found = (await accountService.listProfiles()).find(p => String(p.id) === id);
      if (found) return found;
    } catch { /* si prova con le altre fonti */ }
  }
  const example = EXAMPLE_PROFILES.find(p => String(p.id) === id);
  if (example) return example;
  const moment = allMoments().find(m => String(m.ownerId || '') === id || String(m.id) === id);
  if (moment) {
    return { id, name: moment.name || 'Persona', occupation: moment.occupation || '', country: moment.country || '', city: moment.city || '', bio: '', photoURL: moment.ownerPhotoURL || '' };
  }
  return null;
}

function personMoments(personId) {
  const id = String(personId || '');
  return allMoments().filter(m => String(m.ownerId || '') === id || (m.simulated && String(m.id) === id));
}

async function renderPersonProfile() {
  const root = $('#person-root');
  if (!root || !personUi.id) return;
  const id = personUi.id;
  const profile = await resolvePersonProfile(id);
  if (!profile) {
    root.innerHTML = '<div class="card"><p>Profilo non disponibile.</p><p class="muted">La persona potrebbe non essere più iscritta, oppure la connessione è caduta mentre caricavo il profilo.</p></div>';
    return;
  }
  const me = currentAccountId();
  const moments = personMoments(id);
  const photos = photoListFromMoments(moments);
  const presence = presenceInfo(profile);
  // Distintivo di ruolo (1.7.2): «Cofondatrice» sotto il nome
  // anche sul profilo di Gaia visto dagli ALTRI iscritti; il
  // profilo arriva da listProfiles e porta l'email, quindi il
  // controllo in account.js lo riconosce. Altri profili: nulla.
  const roleLabel = profileRoleLabel(profile);
  let stories = [];
  try { stories = (await storyService.listActiveStories()).filter(s => String(s.ownerId) === id); } catch { stories = []; }
  stories = [...stories, ...simulatedStories().filter(s => String(s.ownerId) === id)];
  let following = false;
  try { following = await liveService.isFollowing(me, id); } catch { following = false; }
  root.innerHTML = `
    <div class="profile-cover person-cover"><div class="person-cover-globe" aria-hidden="true">🌍</div></div>
    <div class="card profile-head-card">
      <button type="button" class="profile-avatar person-avatar" data-profile-photo aria-label="Apri la foto profilo di ${escapeHtml(profile.name || '')}">${avatarInnerHtml(profile)}</button>
      <h3>${escapeHtml(profile.name || 'Persona')}</h3>
      ${roleLabel ? `<p class="profile-role">${escapeHtml(roleLabel)}</p>` : ''}
      <p class="muted">${escapeHtml([profile.occupation, profile.city, profile.country].filter(Boolean).join(' · '))}</p>
      ${presence.label ? `<p class="presence-label ${presence.online ? 'online' : ''}">${presence.online ? '🟢 ' : ''}${escapeHtml(presence.label)}</p>` : ''}
      ${profile.bio ? `<p>${escapeHtml(profile.bio)}</p>` : ''}
      <div class="profile-stats">
        <div><strong>${moments.length}</strong><span>Post</span></div>
        <div><strong>${photos.length}</strong><span>Foto</span></div>
      </div>
      <div class="actions profile-actions">
        <button class="primary" type="button" data-chat-open="${escapeHtml(id)}" data-chat-name="${escapeHtml(profile.name || 'Persona')}">✉️ Scrivi a ${escapeHtml(profile.name || 'questa persona')}</button>
        <button class="secondary" type="button" data-call-open="${escapeHtml(id)}" data-call-name="${escapeHtml(profile.name || 'Persona')}">📹 Videochiama</button>
        <button class="secondary" type="button" data-person-follow="${escapeHtml(id)}">${following ? 'Non seguire più' : '➕ Segui'}</button>
      </div>
    </div>
    ${stories.length ? `
    <h3 class="strip-title">Storie di ${escapeHtml(profile.name || 'questa persona')}</h3>
    <div class="stories person-stories">
      ${stories.map(s => `<button class="story-ring" type="button" data-person-story="${escapeHtml(s.id)}" aria-label="Storia di ${escapeHtml(s.ownerName || profile.name || '')}"><span class="story-avatar">${avatarInnerHtml(s)}</span><span class="story-name">${escapeHtml(s.ownerName || profile.name || '')}</span></button>`).join('')}
    </div>` : ''}
    <h3 class="strip-title">Post e foto di ${escapeHtml(profile.name || 'questa persona')}</h3>
    ${moments.length ? `
    <div class="esplora-grid">
      ${moments.map((m, i) => m.photoUrl
        ? `<button class="etile etile-photo" type="button" data-photo-open="${photos.findIndex(p => p.momentId === m.id)}" aria-label="Apri la foto: ${escapeHtml(m.title || m.story || 'Foto')}"><img src="${escapeHtml(cloudinarySizedUrl(m.photoUrl, 600))}" alt="" loading="lazy"><span class="etile-title">${escapeHtml(m.title || m.story || '')}</span></button>`
        : esploraTile(m, i, 'data-person-moment')).join('')}
    </div>
    <div class="feed person-posts">
      ${moments.map(m => `<article class="moment post"><p class="post-text">${hashtagHtml(m.title || m.story || '')}</p><p class="muted">${escapeHtml(m.scene || '')}${m.emotion ? ` · ${escapeHtml(m.emotion)}` : ''}${m.videoId ? ' · ▶ Video (lo trovi nei Video)' : ''}</p></article>`).join('')}
    </div>` : '<div class="card">Nessun post ancora da questa persona.</div>'}`;
  root.querySelectorAll('[data-person-story]').forEach(btn => btn.addEventListener('click', () => openStory(btn.dataset.personStory, stories)));
  root.querySelectorAll('[data-person-moment]').forEach(btn => btn.addEventListener('click', () => {
    const moment = moments.find(m => m.id === btn.dataset.personMoment);
    navigateTo({ view: moment && moment.videoId ? 'video' : 'feed', catalogMode, modal: null });
  }));
  root.querySelectorAll('[data-photo-open]').forEach(btn => btn.addEventListener('click', () => {
    openPhotoViewer(photos, Number(btn.dataset.photoOpen));
  }));
  // Foto profilo della persona a schermo intero (1.5.1): prima
  // l'avatar era uno span senza gesti — il tocco non faceva
  // niente. Senza foto impostata, il tocco non apre nulla.
  root.querySelector('[data-profile-photo]')?.addEventListener('click', () => {
    if (profile.photoURL) openPhotoViewer([{ url: profile.photoURL, ownerName: profile.name || '', caption: 'Foto profilo', momentId: '' }], 0);
  });
  root.querySelector('[data-person-follow]')?.addEventListener('click', async () => {
    try {
      if (await liveService.isFollowing(me, id)) { await liveService.unfollowColleague(me, id); toast('Non segui più questa persona.'); }
      else { await liveService.followColleague(me, id); toast('Persona seguita: ti avviso quando va in diretta.'); }
    } catch { toast('Operazione non riuscita: controlla la connessione e riprova.'); }
    renderPersonProfile();
  });
}

// ------------------------------------------------------------------
// VISUALIZZATORE FOTO (release 1.4.8, difetto 6 della prova reale
// 1.4.7): overlay a schermo intero con scorrimento tra le foto
// del contesto — frecce, tastiera (←/→/Esc) e scorrimento col
// dito. Un momento ha UNA foto: lo scorrimento passa alle foto
// degli altri post dello stesso contesto (feed, profilo,
// profilo di una persona), come lo scorrimento foto di Facebook.
// ------------------------------------------------------------------
const photoViewerState = { photos: [], index: -1, bound: false };

function openPhotoViewer(photos, index = 0) {
  const list = Array.isArray(photos) ? photos.filter(p => p && p.url) : [];
  if (!list.length) return;
  photoViewerState.photos = list;
  photoViewerState.index = clampPhotoIndex(index, list.length);
  bindPhotoViewer();
  const viewer = $('#photo-viewer');
  if (viewer) viewer.hidden = false;
  paintPhotoViewer();
}

function paintPhotoViewer() {
  const { photos, index } = photoViewerState;
  const photo = photos[index];
  if (!photo) return;
  const img = $('#photo-img');
  if (img) { img.src = photo.url; img.alt = photo.caption || 'Foto a schermo intero'; }
  const owner = $('#photo-owner');
  if (owner) owner.textContent = photo.ownerName || '';
  const caption = $('#photo-caption');
  if (caption) caption.textContent = photo.caption || '';
  const counter = $('#photo-counter');
  if (counter) counter.textContent = photos.length > 1 ? `${index + 1} di ${photos.length}` : '';
  const prev = $('#photo-prev');
  if (prev) prev.hidden = index <= 0;
  const next = $('#photo-next');
  if (next) next.hidden = index >= photos.length - 1;
}

function stepPhotoViewer(delta) {
  const next = clampPhotoIndex(photoViewerState.index + delta, photoViewerState.photos.length);
  if (next === photoViewerState.index || next < 0) return;
  photoViewerState.index = next;
  paintPhotoViewer();
}

function closePhotoViewer() {
  const viewer = $('#photo-viewer');
  if (viewer) viewer.hidden = true;
  photoViewerState.photos = [];
  photoViewerState.index = -1;
}

function bindPhotoViewer() {
  if (photoViewerState.bound) return;
  photoViewerState.bound = true;
  $('#photo-close')?.addEventListener('click', closePhotoViewer);
  $('#photo-prev')?.addEventListener('click', () => stepPhotoViewer(-1));
  $('#photo-next')?.addEventListener('click', () => stepPhotoViewer(1));
  document.addEventListener('keydown', event => {
    const viewer = $('#photo-viewer');
    if (!viewer || viewer.hidden) return;
    if (event.key === 'Escape') closePhotoViewer();
    if (event.key === 'ArrowLeft') stepPhotoViewer(-1);
    if (event.key === 'ArrowRight') stepPhotoViewer(1);
  });
  const viewer = $('#photo-viewer');
  if (viewer) {
    let touchX = null;
    viewer.addEventListener('touchstart', event => { touchX = event.changedTouches?.[0]?.clientX ?? null; }, { passive: true });
    viewer.addEventListener('touchend', event => {
      if (touchX === null) return;
      const endX = event.changedTouches?.[0]?.clientX ?? touchX;
      const delta = endX - touchX;
      touchX = null;
      if (Math.abs(delta) < 42) return;
      stepPhotoViewer(delta < 0 ? 1 : -1);
    }, { passive: true });
  }
}

// --- Foglio Crea e aperture mirate del Menù ------------------------
function openCreateSheet() {
  const wrap = $('#create-sheet-wrap');
  if (wrap) wrap.hidden = false;
}
function closeCreateSheet() {
  const wrap = $('#create-sheet-wrap');
  if (wrap) wrap.hidden = true;
}

// Apertura mirata di una funzione del Menù «Tutte le funzioni»:
// la vista Novità resta la casa delle 30 funzioni; qui si imposta
// quale pannello aprire e ci si naviga.
function openNovitaFeature(key) {
  novitaOpenKey = key;
  aiPanelOpen = false;
  navigateTo({ view: 'novita', catalogMode, modal: null });
  renderNovita();
}
function openAiPanel() {
  aiPanelOpen = true;
  novitaOpenKey = null;
  navigateTo({ view: 'novita', catalogMode, modal: null });
  renderNovita();
}

function renderProfile() {
  const form = $('#profile-form');
  for (const [key, value] of Object.entries(state.profile || {})) if (form.elements[key]) form.elements[key].value = value;
  $('#report-count').textContent = state.reports.length;
  $('#blocked-count').textContent = state.blockedIds.length;
  // Scheda Spotify del Profilo (1.7.1, punto 20).
  renderSpotifyCard();
}

// Premio video visti (1.5.4): registra la visualizzazione del
// video partito (feed o rullo Video). Solo per gli iscritti
// collegati e solo per i video veri pubblicati: i momenti
// simulati/locali non contano, e l'autore non conta mai come
// spettatore di sé stesso (lo garantisce anche il servizio).
// Un errore qui non deve mai rompere la visione del video.
// Dalla 1.5.7 la registrazione passa dal servizio contatore
// (src/algoritmo.js): stesso documento videoViews del Premio
// (unico sistema di conteggio) + aggiornamento dell'aggregato
// «viewCount» sul momento, quello mostrato come «👁 N
// visualizzazioni». La cache locale si aggiorna subito, così
// contatori e tendenza riflettono la visione senza rileggere.
async function registerPremioView(momentId) {
  try {
    if (!accountService.currentUser()) return;
    const moment = allMoments().find(m => m.id === momentId);
    if (!moment || moment.simulated || moment.localOnly) return;
    const authorId = String(moment.ownerId || '');
    const me = currentAccountId();
    if (!authorId || authorId === me) return;
    const result = await viewCounterService.registerView(moment, me);
    if (result && result.counted) {
      cachedVideoViews = [...cachedVideoViews, { id: `${moment.id}__${me}`, videoId: moment.id, viewerId: me, authorId, createdAt: new Date().toISOString() }];
      cachedViewCountsMap = null;
      if (typeof result.viewCount === 'number') moment.viewCount = result.viewCount;
    }
  } catch { /* la registrazione è un di più: la visione continua */ }
}

// Registro dei regali ricevuti nel profilo del creator e saldo del
// portafoglio monete (servizio regali in src/live.js).
async function renderProfileGifts() {
  const box = $('#profile-gifts');
  if (!box) return;
  const me = currentAccountId();
  const balanceEl = $('#profile-coin-balance');
  if (balanceEl) balanceEl.textContent = `${await giftService.ensureWallet(me)} monete`;
  const totals = await giftService.giftTotalsReceived(me);
  const received = await giftService.listGiftsReceived(me);
  // Guadagni del creator (1.4.8): saldo in euro dalle monete
  // ricevute in regalo, soglia di pagamento e stato ONESTO dei
  // pagamenti. Lo stato si legge dal SERVER (1.7.2, punto E:
  // /payments/status, stessa interrogazione dello Shop): fino
  // alla 1.7.1 il testo era scritto fisso «in attivazione» e
  // restava tale anche dopo l'attivazione vera dell'account.
  const earningsBox = $('#profile-earnings');
  if (earningsBox) {
    const paymentsStatus = await paymentsServerStatus().catch(() => null);
    const summary = await giftService.earningsSummary(me, paymentsStatus);
    const eur = value => `${value.toFixed(2).replace('.', ',')} €`;
    // Premio video visti (1.5.4): progresso ricalcolato dai dati
    // reali; a traguardo raggiunto (100 video con almeno 10
    // visualizzazioni uniche di altri) l'accredito una tantum di
    // 250 monete parte qui e il saldo mostrato si aggiorna.
    let premioHtml = '';
    try {
      const premio = await premioVideoService.checkAndClaim(me);
      if (premio.ok) {
        if (premio.justClaimed && balanceEl) {
          balanceEl.textContent = `${await giftService.balance(me)} monete`;
        }
        premioHtml = (premio.claimed || premio.justClaimed)
          ? `<p>🏆 <strong>Premio video:</strong> ottenuto — +${PREMIO_VIDEO_COINS} monete accreditate sul tuo saldo. 🎉</p>`
          : `<p>🎬 <strong>Premio video:</strong> ${premio.qualified}/${PREMIO_VIDEO_TARGET} video visti — premio ${PREMIO_VIDEO_COINS} monete <span class="muted">(un video conta come «visto» con almeno 10 visualizzazioni da persone diverse da te)</span></p>`;
      }
    } catch { premioHtml = ''; }
    earningsBox.innerHTML = `
      <p><strong>💶 Guadagni dai regali:</strong> ${eur(summary.earningsEur)} <span class="muted">(${summary.coinsReceived} monete ricevute · 1 moneta = 0,004 €)</span></p>
      <p class="muted">${summary.thresholdReached
        ? `Hai raggiunto la soglia di pagamento di ${eur(summary.thresholdEur)}.`
        : `Il pagamento parte da ${eur(summary.thresholdEur)}: te ne mancano ${eur(summary.remainingEur)}.`}
      ${summary.payoutActive
        ? 'Pagamenti attivi: l’account di Mani nel Mondo è attivo e verificato e i versamenti sono accesi. I tuoi guadagni restano registrati qui, moneta per moneta.'
        : 'Pagamenti in attivazione: per accendere i versamenti veri mancano ancora la verifica del documento e l’attivazione dei pagamenti dell’account. I tuoi guadagni restano registrati qui, moneta per moneta.'}</p>
      ${premioHtml}`;
  }
  // Pacchetti monete nel Profilo (1.7.9): pulsanti veri con la
  // stessa logica di acquisto della diretta — la riga «Compra
  // monete» ora porta a un acquisto possibile, non a una scheda
  // senza pulsanti.
  const packsBox = $('#profile-coin-packs');
  if (packsBox) {
    packsBox.innerHTML = COIN_PACKS.map(p => `<button class="secondary" type="button" data-coin-pack="${p.productId}">${p.coins} monete · ${p.priceLabel}</button>`).join('');
    wireCoinPackButtons($('#profile-gifts-card'), me, () => { renderProfileGifts().catch(() => {}); });
  }
  box.innerHTML = totals.length
    ? `<ul class="gift-registry">${totals.map(row => {
        const def = GIFT_CATALOG.find(g => g.id === row.giftId);
        return `<li>${def ? def.icon : '🎁'} <strong>${escapeHtml(row.name)}</strong> × ${row.count} — ${row.coins} monete ricevute</li>`;
      }).join('')}</ul>
       <p class="muted">Ultimi regali: ${received.slice(0, 5).map(g => `${escapeHtml(g.giftName || 'Regalo')} da ${escapeHtml(g.fromName || 'uno spettatore')}`).join(' · ')}</p>`
    : '<p class="muted">Ancora nessun regalo ricevuto: i regali arrivano durante le tue dirette, dagli spettatori.</p>';
}

// Vetrina della pagina iniziale: in testa l'OLOGRAMMA orbitale —
// il logo completo (mondo grande, mani sotto visibili) sospeso al
// centro, con l'anello a 360° dei video piccolini degli spot che
// gli gira attorno (davanti sotto, dietro sopra). Animazione in
// streaming da 12 s in ciclo continuo, senza audio; il file sta
// sullo spazio video del progetto (Cloudinary), NON nel pacchetto
// app. Sotto, le schede degli spot completi (30–45 s) in streaming
// da YouTube: il lettore si carica SOLO al tocco, così la home
// resta leggera; sotto ogni scheda resta il rimando a YouTube.
let vetrinaActiveId = null;
function renderVetrina() {
  const strip = document.querySelector('#vetrina-strip');
  if (!strip) return;
  strip.innerHTML = `
    <video class="vetrina-video" autoplay muted loop playsinline preload="auto"
      src="${VETRINA_CARRELLATA.url}" poster="https://i.ytimg.com/vi/${VETRINA_VIDEOS[0].youtubeId}/hqdefault.jpg"
      aria-label="Logo di Mani nel Mondo come ologramma, con i video delle funzioni in orbita attorno al mondo"></video>
    <div class="vetrina-row">` + VETRINA_VIDEOS.map(video => {
    const active = vetrinaActiveId === video.youtubeId;
    return `<div class="vetrina-card">
      ${active
        ? `<iframe class="vetrina-frame" src="https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0" title="${escapeHtml(video.title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
        : `<button class="vetrina-thumb" type="button" data-vetrina-play="${video.youtubeId}" aria-label="Guarda: ${escapeHtml(video.title)}">
            <img src="https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg" alt="Copertina del video: ${escapeHtml(video.title)}" loading="lazy">
            <span class="vetrina-play">▶</span>
            <span class="vetrina-duration">${video.seconds} s</span>
          </button>`}
      <p class="vetrina-title">${escapeHtml(video.title)}</p>
      <a class="vetrina-link" href="https://www.youtube.com/watch?v=${video.youtubeId}" target="_blank" rel="noopener">Guardalo su YouTube</a>
    </div>`;
  }).join('') + '</div>';
  const carrellata = strip.querySelector('.vetrina-video');
  if (carrellata) {
    // Se lo streaming della carrellata non parte (rete assente), la
    // si nasconde e restano le schede degli spot completi.
    carrellata.addEventListener('error', () => { carrellata.style.display = 'none'; }, { once: true });
    carrellata.play?.().catch(() => { /* autoplay bloccato: resta il primo fotogramma con i controlli del tocco */ });
  }
  strip.querySelectorAll('[data-vetrina-play]').forEach(btn => btn.addEventListener('click', () => {
    vetrinaActiveId = btn.dataset.vetrinaPlay;
    renderVetrina();
  }));
}

function simulatedStories() {
  // Storie di esempio dai profili simulati: dichiarate, con scadenza
  // sempre nelle prossime ore e visualizzazioni di esempio. SOLO
  // nella demo locale dichiarata: con il cloud attivo le storie
  // sono solo quelle vere degli iscritti.
  if (!demoContentVisible()) return [];
  return visibleProfiles(EXAMPLE_PROFILES, state).slice(0, 8).map((p, index) => ({
    id: `sim-story-${p.id}`,
    ownerId: p.id,
    ownerName: p.name,
    ownerPhotoURL: p.photoURL || '',
    occupation: p.occupation,
    mediaType: 'video',
    caption: p.story,
    simulated: true,
    views: Array.from({ length: (Number(p.reactions || 0) % 40) + index + 3 }, (_, i) => `sim-${i}`)
  }));
}

// Il visualizzatore delle storie vive FUORI dalla striscia
// (release 1.4.8): è un overlay a schermo intero appeso al body.
// Prima stava DENTRO l'innerHTML della striscia: una scheda nel
// flusso della pagina, piccola — il difetto 3 della prova reale
// 1.4.7 («clicco sulla storia, vedo la storia piccola»). Fuori
// dalla striscia, i ridisegni della striscia (anche il refresh
// automatico ogni 20 secondi) non lo distruggono più.
let storyViewerNode = null;
function storyViewerEl() {
  if (storyViewerNode) return storyViewerNode;
  const el = document.createElement('div');
  el.id = 'story-viewer';
  el.className = 'story-viewer';
  el.hidden = true;
  document.body.appendChild(el);
  // Chiusura per DELEGA, agganciata UNA sola volta (1.5.1):
  // sopravvive a ogni innerHTML del visualizzatore, così la X
  // e il tasto «← Indietro» (entrambi data-story-close)
  // chiudono sempre, anche dopo i ridisegni.
  el.addEventListener('click', event => {
    if (event.target.closest('[data-story-close]')) closeStory();
  });
  // Tasto Esc: chiude la storia, come nel visualizzatore foto.
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !el.hidden) closeStory();
  });
  storyViewerNode = el;
  return el;
}

function isStoryViewerOpen() {
  return Boolean(storyViewerNode && !storyViewerNode.hidden);
}

// Chiusura UNICA del visualizzatore storie (1.5.1 — difetto
// della prova reale 1.5.0: «premo la X ma rimane sempre la
// storia aperta ovunque»). Prima la chiusura metteva solo
// hidden=true: il video restava nel DOM e poteva continuare a
// sentirsi, l'overlay restava sopra le altre schermate perché
// la navigazione non lo chiudeva mai, e un'apertura asincrona
// ancora in volo poteva ridisegnarlo DOPO la chiusura. Ora:
// 1) si invalida ogni apertura in volo (storyOpenSeq);
// 2) si fermano timer di avanzamento e musica;
// 3) si mettono in pausa i media e si svuota il contenitore;
// 4) si nasconde e si riallinea la striscia.
let storyOpenSeq = 0;
let storyAdvanceTimer = null;
let storyMusicDetach = null;

function stopStoryPlayback() {
  if (storyAdvanceTimer) { clearTimeout(storyAdvanceTimer); storyAdvanceTimer = null; }
  if (storyMusicDetach) { try { storyMusicDetach(); } catch { /* già staccata */ } storyMusicDetach = null; }
  storyViewerNode?.querySelectorAll('video, audio').forEach(media => {
    try { media.pause(); } catch { /* già in pausa */ }
    try { media.removeAttribute('src'); media.load?.(); } catch { /* sorgente già tolta */ }
  });
}

function closeStory() {
  storyOpenSeq += 1;
  stopStoryPlayback();
  const viewer = storyViewerEl();
  viewer.innerHTML = '';
  activeStoryId = null;
  viewer.hidden = true;
  renderStories();
}

async function renderStories() {
  const strip = $('#stories-strip');
  if (!strip) return;
  // Lettura protetta (release 1.4.8, difetto 2 della prova reale
  // 1.4.7): prima un errore di lettura finiva inghiottito dal
  // renderAll e la striscia restava vuota SENZA spiegazioni —
  // Ivan non vedeva la storia di Laura e non c'era modo di
  // saperlo. Ora: errore → chip visibile «tocca per riprovare»;
  // e la striscia si rilegge da sola ogni 20 secondi (giro di
  // presenza), così la storia appena pubblicata da un'altra
  // persona compare senza cambiare schermata.
  let real = [];
  let loadError = false;
  try { real = (await storyService.listActiveStories()).map(s => ({ ...s, simulated: false })); }
  catch { loadError = true; }
  const stories = [...real, ...simulatedStories()]
    .slice()
    .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  // Un anello per PERSONA (bozza approvata): se una persona ha
  // più storie attive, l'anello apre la più recente e dentro il
  // visualizzatore si scorre tra tutte. Anello grigio se ho già
  // visto tutte le storie di quella persona.
  const me = currentAccountId();
  const byOwner = new Map();
  for (const s of stories) {
    const key = String(s.ownerId || s.ownerName || s.id);
    if (!byOwner.has(key)) byOwner.set(key, []);
    byOwner.get(key).push(s);
  }
  strip.innerHTML = `
    <button class="story-ring mine" data-story-new="1" aria-label="Crea la tua storia">
      <span class="story-ring-wrap mine-wrap"><span class="story-avatar">${avatarInnerHtml({ name: currentDisplayName(), photoURL: currentUserPhotoURL() })}</span><span class="story-plus" aria-hidden="true">+</span></span><span class="story-name">La tua storia</span>
    </button>
    ${loadError ? '<button class="stories-error" type="button" data-stories-retry="1">⚠️ Storie non caricate: tocca per riprovare</button>' : ''}
    ${backendMode !== 'firebase' ? '<span class="stories-local-note">Modalità locale: vedi solo le storie di questo dispositivo</span>' : ''}
    ${[...byOwner.values()].map(group => {
      const s = group[0];
      const seen = group.every(x => x.simulated || (Array.isArray(x.views) && x.views.map(String).includes(me)));
      return `
    <button class="story-ring ${activeStoryId === s.id ? 'active' : ''}" data-story-open="${escapeHtml(s.id)}" aria-label="Storia di ${escapeHtml(s.ownerName)}">
      <span class="story-ring-wrap${seen ? ' seen' : ''}"><span class="story-avatar">${avatarInnerHtml(s)}</span></span>
      <span class="story-name">${escapeHtml(s.ownerName)}</span>
    </button>`;
    }).join('')}`;
  strip.querySelector('[data-story-new]').addEventListener('click', () => navigateTo({ view: 'create', catalogMode, modal: null }));
  strip.querySelector('[data-stories-retry]')?.addEventListener('click', () => renderStories());
  strip.querySelectorAll('[data-story-open]').forEach(btn => btn.addEventListener('click', () => openStory(btn.dataset.storyOpen, stories)));
}

async function openStory(storyId, stories) {
  const story = stories.find(s => s.id === storyId);
  const viewer = storyViewerEl();
  if (!story || !viewer) return;
  // Apertura numerata (1.5.1): se l'utente chiude o passa a
  // un'altra storia mentre questa apertura è ancora in volo
  // (await su viste/like), l'apertura superata si ferma e NON
  // ridisegna il visualizzatore dopo la chiusura.
  const seq = ++storyOpenSeq;
  stopStoryPlayback();
  // I video del feed sotto l'overlay si fermano: prima
  // continuavano a scaricare e decodificare in concorrenza
  // col video della storia (blocchi durante la visione).
  stopVideoFeedPlayback();
  activeStoryId = storyId;
  let viewCount;
  let viewError = '';
  if (story.simulated) {
    viewCount = story.views.length;
  } else {
    // Visualizzazione registrata con protezione (1.4.9): prima
    // un errore qui restava un'eccezione non gestita; ora si
    // legge nel visualizzatore e nella diagnostica.
    try {
      const result = await storyService.viewStory(storyId, currentAccountId());
      if (result.ok) viewCount = result.viewCount;
      else { viewCount = storyService.storyViewCount(story); viewError = (result.errors || []).join(' '); }
    } catch (error) {
      viewCount = storyService.storyViewCount(story);
      viewError = techErrorCode(error);
    }
    if (viewError) noteWriteOutcome('Visualizzazione storia', false, viewError);
    // Conferma dal documento (1.7.1, punto 1): il conteggio
    // mostrato è quello RILETTO dal server dopo la scrittura,
    // non quello calcolato in memoria. Se la rilettura non
    // contiene la mia vista (e non sono l'autore), la vista
    // non è salvata: lo si dice nel visualizzatore invece di
    // mostrare un numero sperato — era il sintomo «le
    // visualizzazioni non si vedono» della prova reale 1.7.0.
    if (!viewError && isCloudActive() && typeof storyService.listActiveStories === 'function') {
      try {
        const fresh = (await storyService.listActiveStories()).find(s => s.id === storyId);
        if (fresh) {
          const me = currentAccountId();
          const freshViews = (Array.isArray(fresh.views) ? fresh.views : []).map(String);
          if (String(fresh.ownerId || '') !== me && !freshViews.includes(me)) {
            viewError = 'la visualizzazione non risulta salvata sul server';
            noteWriteOutcome('Visualizzazione storia', false, viewError);
          } else {
            viewCount = storyService.storyViewCount(fresh);
          }
        }
      } catch { /* conferma non riuscita: resta il conteggio restituito da viewStory */ }
    }
  }
  if (seq !== storyOpenSeq) return;
  // Like alla storia (1.4.9): lettura dalla collezione condivisa
  // storyLikes; il proprietario vede conteggio ed elenco di chi
  // ha messo like. Un errore di lettura si dichiara, non si
  // nasconde dietro un conteggio inventato.
  let storyLikes = [];
  let likesError = '';
  if (!story.simulated) {
    try { storyLikes = await socialService.listStoryLikes(storyId); }
    catch (error) { likesError = techErrorCode(error); }
  }
  if (seq !== storyOpenSeq) return;
  // Elenco di chi ha visto (1.7.0): solo per l'AUTORE — gli id
  // salvati sul documento della storia (scritti da viewStory
  // nel cloud) risolti nei nomi dei profili. Prima il conteggio
  // stava solo nella striscia in basso e l'elenco non esisteva:
  // Ivan guardando la storia di Laura non vedeva né l'uno né
  // l'altro (prova reale 1.6.1).
  let storyViewerNames = [];
  const isMineStory = !story.simulated && String(story.ownerId || '') === currentAccountId();
  if (isMineStory && typeof storyService.listStoryViewers === 'function') {
    try {
      const viewerIds = await storyService.listStoryViewers(storyId);
      if (viewerIds.length) {
        const profiles = await accountService.listProfiles().catch(() => []);
        const byId = new Map((profiles || []).map(p => [String(p.id), p]));
        storyViewerNames = viewerIds.map(id => byId.get(String(id))?.name || 'Iscritto');
      }
    } catch { /* l'elenco è un di più: il conteggio resta visibile */ }
  }
  if (seq !== storyOpenSeq) return;
  // Like multipli (1.5.2): il cuore mostra il TOTALE dei like
  // (somma dei count di tutti) e resta acceso se io ne ho dato
  // almeno uno; prima il conteggio era il numero di persone.
  const likesSummary = summarizeStoryLikes(storyLikes, currentAccountId());
  const likedByMe = likesSummary.myCount > 0;
  const url = story.simulated ? null : storyService.storyUrl(story);
  const expires = story.expiresAt ? new Date(story.expiresAt) : null;
  // Scorrimento tra le storie (release 1.4.8): frecce ‹ › dentro
  // il visualizzatore a schermo intero, come nelle storie di
  // Instagram/TikTok; la X chiude e si torna alla Home.
  const index = stories.findIndex(s => s.id === storyId);
  const prev = index > 0 ? stories[index - 1] : null;
  const next = index >= 0 && index < stories.length - 1 ? stories[index + 1] : null;
  const mine = !story.simulated && String(story.ownerId || '') === currentAccountId();
  viewer.hidden = false;
  viewer.innerHTML = `
    <button class="story-back" type="button" data-story-close="1">← Indietro</button>
    <button class="story-close" type="button" data-story-close="1" aria-label="Chiudi storia">✕</button>
    <div class="story-segs" aria-hidden="true">${stories.map((s, i) => `<span class="story-seg${i < index ? ' done' : ''}${i === index ? ' current' : ''}"></span>`).join('')}</div>
    <div class="story-author"><span class="avatar-chip" aria-hidden="true">${escapeHtml(avatarInitials(story.ownerName || ''))}</span><span>${escapeHtml(story.ownerName || '')}</span>${story.createdAt && relativeTimeLabel(story.createdAt) ? `<span class="story-author-time">${escapeHtml(relativeTimeLabel(story.createdAt))}</span>` : ''}</div>
    ${!story.simulated ? `<div class="story-views-row"><span class="story-views-chip" data-story-views>👁 ${viewCount} visualizzazioni</span>${isMineStory ? `<div class="story-viewers" data-story-viewers><p>Chi ha visto la tua storia:</p>${storyViewerNames.length ? `<ul>${storyViewerNames.map(n => `<li>${escapeHtml(n)}</li>`).join('')}</ul>` : '<p>Nessuno l’ha ancora vista.</p>'}</div>` : ''}</div>` : ''}
    ${prev ? `<button class="story-nav prev" type="button" data-story-nav="${escapeHtml(prev.id)}" aria-label="Storia precedente">‹</button>` : ''}
    ${next ? `<button class="story-nav next" type="button" data-story-nav="${escapeHtml(next.id)}" aria-label="Storia successiva">›</button>` : ''}
    <div class="story-media">
    ${url
      ? (story.mediaType === 'foto'
        ? `<img src="${escapeHtml(url)}" alt="Foto della storia di ${escapeHtml(story.ownerName)}">`
        : `<video controls autoplay playsinline preload="auto" src="${escapeHtml(url)}"></video>`)
      : `<div class="video-sim story-sim"><span class="simulated">${story.simulated ? 'Storia simulata' : 'Anteprima non disponibile in questa sessione'}</span><div><h3>${escapeHtml(story.caption || '')}</h3></div></div>`}
    </div>
    ${!story.simulated ? `<button class="story-like-fab ${likedByMe ? 'liked' : ''}" type="button" data-story-like="${escapeHtml(story.id)}" aria-label="Metti like alla storia">${likedByMe ? '❤️' : '🤍'} <strong data-story-like-count>${likesSummary.total}</strong> <span>Mi piace</span></button>` : ''}
    <div class="story-meta">
      <strong>${escapeHtml(story.ownerName)} · ${escapeHtml(story.occupation || '')}</strong>
      <span>👁 ${viewCount} visualizzazioni${expires ? ` · sparisce alle ${expires.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })} del ${expires.toLocaleDateString('it-IT')}` : ''}</span>
      ${story.caption ? `<p>${escapeHtml(story.caption)}</p>` : ''}
      ${viewError ? `<p class="error">Visualizzazione non registrata (${escapeHtml(viewError)}).</p>` : ''}
      ${!story.simulated && mine && storyLikes.length ? `<p class="story-likers" data-story-likers>Like di: ${likesSummary.likers.map(l => `${escapeHtml(l.fromName || 'Iscritto')} ×${l.count}`).join(', ')} (totale ${likesSummary.total})</p>` : ''}
      ${!story.simulated && likesError ? `<p class="error">Like non caricati (${escapeHtml(likesError)}).</p>` : ''}
      <div class="actions">
        ${!story.simulated && story.ownerId && !mine ? `<button class="secondary" type="button" data-story-profile="${escapeHtml(story.ownerId)}">Vedi il profilo di ${escapeHtml(story.ownerName)}</button>` : ''}
        ${mine ? `<button class="secondary" data-story-delete="${escapeHtml(story.id)}">Elimina storia</button>` : ''}
      </div>
    </div>`;
  // La chiusura (X e «← Indietro») è gestita dalla delega unica
  // in storyViewerEl: qui non si aggancia nessun altro listener.
  viewer.querySelectorAll('[data-story-nav]').forEach(btn => btn.addEventListener('click', () => openStory(btn.dataset.storyNav, stories)));
  viewer.querySelector('[data-story-profile]')?.addEventListener('click', () => { closeStory(); openPersonProfile(story.ownerId); });
  // Like multipli alle storie (correzione 1.7.0): il gestore
  // precedente DISABILITAVA il cuore per tutto il giro di rete
  // (salvataggio + rilettura completa dell'elenco) e su un
  // errore della sola rilettura diceva «Like non salvato» anche
  // se il like era salvato — sul telefono vero i tocchi
  // consecutivi venivano inghiottiti e la funzione sembrava
  // bloccata (prova reale 1.6.1). Ora: il cuore NON si disattiva
  // mai; ogni tocco alza SUBITO il totale a schermo (ottimistico)
  // e i salvataggi partono in fila, uno dopo l'altro; il conteggio
  // vero torna dalla risposta del salvataggio (result.count),
  // senza rileggere l'intera collezione a ogni tocco; se un
  // salvataggio fallisce davvero, si toglie l'incremento
  // ottimistico e lo si dice.
  const storyLikeState = { total: likesSummary.total, myCount: likesSummary.myCount, queue: Promise.resolve(), pending: 0 };
  // Un tocco = un like (1.7.1, punto 2): la stessa azione sta
  // sul cuore in basso E sul tocco diretto sul contenuto della
  // storia (foto: tocco singolo; video: doppio tocco, perché il
  // tocco singolo resta dei comandi del video), come i tap-tap
  // di TikTok. A ogni tocco parte anche un cuore visivo dal
  // punto toccato.
  const storyLikeBtn = viewer.querySelector('[data-story-like]');
  const spawnStoryTapHeart = (clientX, clientY) => {
    const mediaEl = viewer.querySelector('.story-media');
    if (!mediaEl || typeof clientX !== 'number') return;
    const rect = mediaEl.getBoundingClientRect();
    const heart = document.createElement('span');
    heart.className = 'story-tap-heart';
    heart.textContent = '❤️';
    heart.style.left = `${clientX - rect.left}px`;
    heart.style.top = `${clientY - rect.top}px`;
    mediaEl.appendChild(heart);
    setTimeout(() => heart.remove(), 950);
  };
  const applyStoryLikeTap = (btn, clientX, clientY) => {
    if (!btn) return;
    spawnStoryTapHeart(clientX, clientY);
    if (!isCloudActive()) { toast('Senza cloud attivo il like alla storia non si può salvare per gli altri iscritti.'); return; }
    if (storyLikeState.myCount + storyLikeState.pending >= 100) { toast('Hai dato il massimo di like a questa storia.'); return; }
    storyLikeState.pending += 1;
    storyLikeState.total += 1;
    storyLikeState.myCount += 1;
    const countEl = viewer.querySelector('[data-story-like-count]');
    if (countEl && activeStoryId === storyId) countEl.textContent = String(storyLikeState.total);
    btn.classList.add('liked');
    btn.firstChild.textContent = '❤️ ';
    btn.classList.remove('bump');
    void btn.offsetWidth;
    btn.classList.add('bump');
    storyLikeState.queue = storyLikeState.queue.then(async () => {
      try {
        const result = await socialService.addStoryLike(storyId, { fromId: currentAccountId(), fromName: currentDisplayName() });
        storyLikeState.pending -= 1;
        if (!result.ok) throw new Error((result.errors || []).join(' ') || 'salvataggio non riuscito');
        noteWriteOutcome('Like alla storia', true);
        if (typeof result.count === 'number') {
          // Riconciliazione: il mio conteggio vero dal servizio;
          // il totale si sposta della differenza.
          const drift = result.count - (storyLikeState.myCount - storyLikeState.pending);
          if (drift !== 0) {
            storyLikeState.total += drift;
            storyLikeState.myCount = result.count + storyLikeState.pending;
            const el = viewer.querySelector('[data-story-like-count]');
            if (el && activeStoryId === storyId) el.textContent = String(storyLikeState.total);
          }
        }
        if (result.maxed) toast('Hai dato il massimo di like a questa storia.');
      } catch (error) {
        storyLikeState.pending -= 1;
        storyLikeState.total -= 1;
        storyLikeState.myCount -= 1;
        const el = viewer.querySelector('[data-story-like-count]');
        if (el && activeStoryId === storyId) el.textContent = String(storyLikeState.total);
        if (activeStoryId === storyId) {
          btn.classList.toggle('liked', storyLikeState.myCount > 0);
          btn.firstChild.textContent = storyLikeState.myCount > 0 ? '❤️ ' : '🤍 ';
        }
        noteWriteOutcome('Like alla storia', false, error);
        toast('Like non salvato: controlla la connessione e riprova.');
      }
    });
  };
  storyLikeBtn?.addEventListener('click', event => applyStoryLikeTap(storyLikeBtn, event.clientX, event.clientY));
  // Tocco sul contenuto (1.7.1, punto 2): foto → ogni tocco è
  // un like col cuore che nasce sotto il dito; video → doppio
  // tocco (il singolo resta play/pausa dei comandi nativi).
  if (!story.simulated) {
    const mediaEl = viewer.querySelector('.story-media');
    if (mediaEl) {
      if (story.mediaType === 'foto') {
        mediaEl.addEventListener('click', event => applyStoryLikeTap(storyLikeBtn, event.clientX, event.clientY));
      } else {
        let lastTapAt = 0;
        mediaEl.addEventListener('click', event => {
          const nowTap = Date.now();
          if (nowTap - lastTapAt < 320) { lastTapAt = 0; applyStoryLikeTap(storyLikeBtn, event.clientX, event.clientY); }
          else lastTapAt = nowTap;
        });
      }
    }
  }
  viewer.querySelector('[data-story-delete]')?.addEventListener('click', async () => {
    // Cancellazione protetta (1.4.9): prima il risultato non si
    // guardava nemmeno; ora un fallimento si legge e la storia
    // NON viene data per eliminata.
    try {
      const removed = await storyService.removeStory(storyId);
      if (removed && removed.ok === false) {
        noteWriteOutcome('Cancellazione storia', false, (removed.errors || []).join(' '));
        toast(`Storia non eliminata: ${(removed.errors || []).join(' ')}`);
        return;
      }
      noteWriteOutcome('Cancellazione storia', true);
    } catch (error) {
      noteWriteOutcome('Cancellazione storia', false, error);
      toast(`Storia non eliminata (${techErrorCode(error)}).`);
      return;
    }
    closeStory();
    toast('Storia eliminata.');
  });
  // Musica della storia (1.5.1): se chi ha pubblicato ha
  // scelto un brano (musicTrackId sul documento), nel
  // visualizzatore la musica suona con la storia — agganciata
  // al video (parte e si ferma con lui) o in loop sulle foto.
  // Alla chiusura closeStory la stacca (stopStoryPlayback).
  if (!story.simulated && story.musicTrackId) {
    const track = musicTrackById(story.musicTrackId);
    const storyVideoEl = viewer.querySelector('.story-media video');
    if (track) {
      const audioEl = document.createElement('audio');
      audioEl.hidden = true;
      viewer.appendChild(audioEl);
      const handle = storyVideoEl ? attachMusicToVideo(storyVideoEl, audioEl, story.musicTrackId) : null;
      if (handle) storyMusicDetach = () => handle.detach();
      else {
        audioEl.src = track.src;
        audioEl.loop = true;
        audioEl.play?.()?.catch?.(() => { /* partenza automatica non concessa: la storia resta muta */ });
        storyMusicDetach = () => { try { audioEl.pause(); } catch { /* già in pausa */ } };
      }
    }
  }
  // Musica SPOTIFY della storia (1.7.1, estensione del punto
  // 20): il brano è un RIFERIMENTO Spotify — scheda con
  // copertina, titolo, artista e link «Ascolta su Spotify»;
  // suona solo l'anteprima ufficiale da 30 secondi, se Spotify
  // la offre (niente download, niente ascolto completo fuori
  // dalle regole Spotify: quello è nell'app Spotify, Premium).
  if (!story.simulated && isSpotifyStoryMusic(story) && !story.musicTrackId) {
    const card = document.createElement('div');
    card.className = 'story-spotify-card';
    card.innerHTML = `${story.musicCoverUrl ? `<img src="${escapeHtml(story.musicCoverUrl)}" alt="">` : '<span class="story-spotify-note">🎵</span>'}<span class="story-spotify-text"><strong>${escapeHtml(story.musicTitle || 'Brano Spotify')}</strong><small>${escapeHtml(story.musicArtist || '')}</small></span>${story.musicSpotifyUrl ? `<a class="story-spotify-link" href="${escapeHtml(story.musicSpotifyUrl)}" target="_blank" rel="noopener">Ascolta su Spotify</a>` : ''}`;
    viewer.appendChild(card);
    if (story.musicPreviewUrl) {
      const audioEl = document.createElement('audio');
      audioEl.hidden = true;
      audioEl.src = story.musicPreviewUrl;
      viewer.appendChild(audioEl);
      audioEl.play?.()?.catch?.(() => { /* anteprima non partita: la scheda resta */ });
      storyMusicDetach = () => { try { audioEl.pause(); } catch { /* già in pausa */ } };
    }
  }
  // Avanzamento automatico (1.5.1): prima una storia foto
  // restava ferma per sempre e un video finito restava
  // sull'ultimo fotogramma — l'effetto percepito da Ivan era
  // «le storie continuano e si bloccano sempre». Ora: video →
  // a fine video si passa alla successiva (o si chiude); foto
  // e storie simulate → dopo 5 secondi.
  const advanceStory = () => {
    if (seq !== storyOpenSeq) return;
    if (next) openStory(next.id, stories);
    else closeStory();
  };
  const storyVideoEl2 = viewer.querySelector('.story-media video');
  if (storyVideoEl2) storyVideoEl2.addEventListener('ended', advanceStory);
  else storyAdvanceTimer = setTimeout(advanceStory, 5000);
  renderStoriesSelection(storyId);
}

function renderStoriesSelection(storyId) {
  document.querySelectorAll('#stories-strip [data-story-open]').forEach(btn => btn.classList.toggle('active', btn.dataset.storyOpen === storyId));
}

function renderAccount() {
  const area = $('#account-area');
  if (!area) return;
  // Casella duetti (1.5.9): riflette l'impostazione salvata sul
  // profilo a ogni disegno della scheda account.
  const duetToggleEl = $('#duets-default-toggle');
  if (duetToggleEl) duetToggleEl.checked = accountService.currentUser()?.allowDuetsDefault !== false;
  if (area.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return;
  const user = accountService.currentUser();
  if (!user) {
    // Riquadro «nessun account su questo dispositivo» (1.4.3):
    // si mostra SOLO nella demo locale, dove l'account vive sul
    // dispositivo. Con il cloud attivo — o mentre la sessione
    // cloud si ripristina, o in errore di rete già spiegato dal
    // banner — l'invito sparisce: a chi è dentro con l'account
    // cloud non deve comparire (controllo A-Z: era visibile nel
    // Profilo anche da loggati).
    if (!accountInviteVisible({ hasUser: false, backendMode })) {
      area.innerHTML = backendMode === 'connecting'
        ? '<p class="muted">Connessione all’account in corso…</p>'
        : '';
      return;
    }
    area.innerHTML = `
      <p class="muted">${t('account.none')}</p>
      <div class="actions">
        <button class="primary" type="button" id="account-go-login">${t('login.submit')}</button>
        <button class="secondary" type="button" id="account-go-register">${t('register.submit')}</button>
      </div>`;
    $('#account-go-login').addEventListener('click', () => navigateTo({ view: 'login', catalogMode, modal: null }));
    $('#account-go-register').addEventListener('click', () => navigateTo({ view: 'register', catalogMode, modal: null }));
    return;
  }
  area.innerHTML = `
    <p><strong>${escapeHtml(user.name)}</strong> · ${escapeHtml(user.email)}<br>
    <span class="muted">${escapeHtml(user.occupation)} · ${escapeHtml(user.country)} · ${cloudBackend && cloudBackend.mode === 'firebase' ? t('account.cloud') : t('account.local')}</span></p>
    <form id="account-profile-form" class="form">
      <label>${t('profile.name')} <input name="name" maxlength="60" value="${escapeHtml(user.name)}"></label>
      <label>${t('form.occupation')} <input name="occupation" list="occupation-list" maxlength="80" value="${escapeHtml(user.occupation)}"></label>
      <label>${t('form.country')} <input name="country" list="country-list" value="${escapeHtml(user.country)}"></label>
      <label>${t('profile.bio')} <textarea name="bio" rows="3" maxlength="280">${escapeHtml(user.bio || '')}</textarea></label>
      <p id="account-error" class="error" role="alert"></p>
      <button class="primary" type="submit">${t('account.saveProfile')}</button>
      <button class="secondary" type="button" data-change-photo>📷 Cambia foto profilo</button>
    </form>
    <div id="account-phone-block"></div>
    <div class="actions">
      <button class="secondary" type="button" id="account-logout">${t('account.logout')}</button>
      <button class="danger-button" type="button" id="account-delete">${t('account.delete')}</button>
    </div>`;
  renderAccountPhone();
  $('#account-profile-form').addEventListener('submit', async event => {
    event.preventDefault();
    const patch = Object.fromEntries(new FormData(event.currentTarget));
    const result = await accountService.updateProfile(patch);
    $('#account-error').textContent = result.errors.join(' ');
    if (!result.ok) return;
    state.profile = { ...state.profile, name: result.user.name, occupation: result.user.occupation, country: result.user.country };
    saveState(); renderAll(); toast(t('account.saved'));
  });
  $('#account-logout').addEventListener('click', async () => { await accountService.logout(); setSessionHint(false); renderAll(); toast(t('account.loggedOut')); });
  $('#account-delete').addEventListener('click', async () => {
    const cloud = cloudBackend && cloudBackend.mode === 'firebase';
    if (!confirm(cloud ? 'Cancellare il tuo account cloud Mani nel Mondo? Non si può annullare.' : 'Cancellare il tuo account locale da questo dispositivo?')) return;
    await accountService.deleteAccount(); renderAll(); toast(cloud ? 'Account cloud cancellato.' : 'Account locale cancellato.');
  });
}

// Badge campanella nella barra alta: numero di notifiche non
// lette, aggiornato da qui e dal giro periodico dei badge
// (refreshShellBadges). A lettura avvenuta torna a zero e si
// nasconde: mai un numerino fermo a un conteggio vecchio.
async function updateNotificationsBadge() {
  const topBadge = $('#topbar-notifications-badge');
  if (!topBadge) return;
  if (!isAuthenticated()) { topBadge.hidden = true; return; }
  try {
    const unread = await liveService.unreadNotificationCount(currentAccountId());
    topBadge.hidden = unread === 0;
    topBadge.textContent = unread > 0 ? String(unread) : '';
  } catch { topBadge.hidden = true; }
}

// Aggiorna INSIEME i due badge della barra (campanella notifiche
// e voce Messaggi): li chiama il giro di presenza ogni 4 secondi,
// così i conteggi seguono gli aggiornamenti reali (Firestore col
// cloud attivo) senza dover cambiare schermata.
async function refreshShellBadges() {
  await updateNotificationsBadge();
  await updateMessagesBadge();
}

async function renderNotifications() {
  const list = $('#notifications-list');
  if (!list) return;
  const me = currentAccountId();
  // Lettura protetta (1.4.3): se il servizio notifiche lancia (es.
  // un intoppo del cloud), la schermata mostra comunque lo stato
  // vuoto con il suo testo — mai una card bianca senza parole,
  // come visto nel controllo A-Z con l'elenco vuoto.
  let notifications = [];
  let unread = 0;
  try { notifications = await liveService.listNotifications(me); } catch { notifications = []; }
  try { unread = await liveService.unreadNotificationCount(me); } catch { unread = 0; }
  // Il badge col numero sta sulla campanella in barra alta
  // (1.5.1): il secondo titolo col badge azzurro dentro la vista
  // Notifiche è stato tolto — nella bozza la vista ha un solo
  // titolo e le righe.
  const topBadge = $('#topbar-notifications-badge');
  if (topBadge) { topBadge.hidden = unread === 0; topBadge.textContent = unread > 0 ? String(unread) : ''; }
  // Righe stile bozza (allineamento 1.4.5): ogni notifica è una
  // scheda con icona tonda colorata per tipo, testo e ora; le non
  // lette hanno il fondo azzurrissimo del prototipo (#eaf3fd).
  // Mappa icone completa come nella bozza (1.5.1): anche la Foto
  // del Turno ha la sua icona verde; prima cadeva nel 🔔 generico.
  const notifIcon = type => type === 'collega-in-diretta' || String(type).includes('diretta') ? ['🔴', '#d21f3c']
    : String(type).includes('sfida') ? ['⚔️', '#7c3aed']
    : String(type).includes('regalo') || String(type).includes('gift') ? ['🎁', '#f59e0b']
    : String(type).includes('comment') ? ['💬', '#1d6f8e']
    : String(type).includes('foto') ? ['📸', '#1c7c43']
    : String(type).includes('reazione') || String(type).includes('like') || String(type).includes('complimenti') ? ['❤️', '#d21f3c']
    : String(type).includes('chiamata') ? ['📹', '#0e7490']
    : String(type).includes('match') ? ['🏆', '#b45309']
    : ['🔔', '#475569'];
  list.innerHTML = notifications.length ? `
    ${notifications.map(n => { const [icon, color] = notifIcon(n.type); return `<div class="notif ${n.read ? '' : 'unreadn'}"><span class="nicon" style="background:${color}">${icon}</span><div class="ntext">${escapeHtml(n.text)}<br><time>${relativeTimeLabel(n.createdAt) || new Date(n.createdAt).toLocaleString(uiLang === 'it' ? 'it-IT' : uiLang)}</time></div></div>`; }).join('')}
    ${unread ? `<button class="secondary" type="button" id="notifications-read-all">${t('notif.markAll')}</button>` : ''}`
    : `<p class="muted">${t('notif.empty')}</p>`;
  list.querySelector('#notifications-read-all')?.addEventListener('click', async () => { await liveService.markAllNotificationsRead(me); renderNotifications(); });
}

// ------------------------------------------------------------------
// Sottotitoli tradotti delle dirette (primo passo, 2026-12-28).
// Il conduttore attiva i sottotitoli: il riconoscimento vocale DEL
// SUO dispositivo (dove presente: Chrome/Android; nella WebView può
// mancare, e l'app lo dichiara) trascrive le frasi, che viaggiano
// nell'archivio come messaggi «sottotitolo-diretta». Ogni spettatore
// sceglie la propria lingua e vede l'ultimo sottotitolo tradotto dal
// servizio unico (src/translate.js): lui parla italiano, il collega
// giapponese legge in giapponese, e viceversa. La traduzione VOCALE
// simultanea (voce ridoppiata) NON c'è: è solo analizzata in
// docs/analisi-voce-simultanea-dirette.md (servizi a pagamento).
// ------------------------------------------------------------------
const liveCaptionState = {
  recognition: null,
  active: false,
  hostLang: 'it',
  viewerLang: 'it',
  timer: null,
  liveId: null,
  cache: new Map()
};

// Filtri video e reazioni della diretta (completamento 2026-12-28;
// reazioni condivise e filtro nel flusso dalla release 1.4.2):
// - il filtro scelto dal CONDUTTORE entra nel flusso pubblicato
//   (traccia da canvas filtrato del provider Agora): la schermata
//   dichiara il modo reale («flusso» o «anteprima») tornato da
//   applyStreamFilter; gli spettatori NON riapplicano il CSS se il
//   filtro è già nel flusso (videoFilterMode sul documento);
// - le reazioni viaggiano sul canale dati condiviso (servizio
//   dirette, collezione «messages»): conteggi uguali per tutti e
//   animazione volante anche per le reazioni degli altri, scoperte
//   dal giro di aggiornamento liveSocial. L'animazione usa il
//   simbolo del TIPO di reazione (1.4.6): prima volavano sempre
//   cuori, anche per l'applauso.
const liveFilterState = { id: 'nessuno', mode: null };
const liveSocialState = { liveId: null, timer: null, seenReactionIds: new Set(), counts: { totale: 0 }, lastTouchAt: 0 };
// Visione spettatore (1.4.8): quale diretta sto guardando come
// pubblico (sessione audience del provider). Serve a non
// rientrare nel canale a ogni ridisegno e a chiudere la sessione
// quando la diretta finisce o si cambia schermata.
const liveWatchState = { liveId: null };
// Dirette in chiusura (1.7.0): quando il conduttore tocca
// «Termina» o la ✕, la diretta sparisce SUBITO dalla schermata
// (la chiusura vera — fine sul servizio video e sul cloud —
// prosegue in sottofondo): prima si attendevano rete e server
// prima di ridisegnare, e il tasto sembrava morto (prova reale
// 1.6.1: «tocca per chiudere la diretta e non si chiude»).
const liveClosingIds = new Set();

function stopLiveWatching() {
  if (!liveWatchState.liveId) return;
  liveWatchState.liveId = null;
  liveService.stopWatchingLive().catch(() => {});
}

function applyLiveVideoFilter(panel, mine, isHost = false) {
  const preset = liveVideoFilter(liveFilterState.id);
  const stage = panel.querySelector('#live-video-stage');
  // Conduttore: CSS sulla propria anteprima + provider (che lo
  // mette anche nel flusso, se la traccia filtrata è attiva).
  // Spettatore: CSS locale SOLO se il filtro non è già nel flusso.
  const streamFiltered = mine?.videoFilterMode === 'flusso';
  if (stage) stage.style.filter = (isHost || !streamFiltered) ? (preset.css || '') : '';
  if (isHost) liveService.setVideoFilter(preset.css || '');
  const overlay = panel.querySelector('#live-stage-overlay');
  if (overlay) {
    const symbols = preset.overlay === 'cuori' ? '❤️' : preset.overlay === 'festa' ? '🎉' : '';
    overlay.innerHTML = symbols
      ? Array.from({ length: 12 }, (_, i) => `<span class="live-overlay-symbol" style="left:${(i * 83) % 96}%;animation-delay:${(i % 6) * 0.7}s">${symbols}</span>`).join('')
      : '';
  }
  panel.querySelectorAll('[data-live-filter]').forEach(chip => {
    chip.classList.toggle('selected', chip.dataset.liveFilter === liveFilterState.id);
  });
}

function updateLiveReactionCounts(panel) {
  if (!panel) return;
  for (const kind of LIVE_REACTION_KINDS) {
    const el = panel.querySelector(`[data-reaction-count="${kind.id}"]`);
    if (el) el.textContent = String(liveSocialState.counts[kind.id] || 0);
  }
  const total = panel.querySelector('#live-reaction-total');
  if (total) total.textContent = String(liveSocialState.counts.totale || 0);
}

function stopLiveSocialPolling() {
  if (liveSocialState.timer) { clearInterval(liveSocialState.timer); liveSocialState.timer = null; }
}

// Giro di aggiornamento sociale della diretta (ogni 4 secondi,
// come i sottotitoli): rilegge reazioni condivise e ospiti dal
// servizio e aggiorna SOLO i riquadri interessati, senza ridisegnare
// il pannello (che perderebbe commenti e video in corso).
async function refreshLiveSocial() {
  const panel = $('#live-panel');
  if (!panel || !liveSocialState.liveId) return;
  let live = null;
  try { live = await liveService.getLive(liveSocialState.liveId); } catch { live = null; }
  if (!live || live.state !== 'in-diretta') return;
  // Battito del conduttore (1.7.8, punto 1): se sono io il
  // conduttore, ogni ~2 minuti riscrivo «updatedAt» sul
  // documento della diretta (touchLive), così una diretta lunga
  // resta «fresca» per il filtro anti-residui degli elenchi
  // spettatore (isLiveStale scarta dopo 6 ore senza movimenti).
  if (String(live.hostId || '') === currentAccountId()
    && typeof liveService.touchLive === 'function'
    && Date.now() - (liveSocialState.lastTouchAt || 0) > 120000) {
    liveSocialState.lastTouchAt = Date.now();
    liveService.touchLive(live.id, currentAccountId()).catch(() => {});
  }
  try {
    const reactions = await liveService.listLiveReactions(live.id);
    const fresh = reactions.filter(r => !liveSocialState.seenReactionIds.has(r.id));
    for (const r of reactions) liveSocialState.seenReactionIds.add(r.id);
    liveSocialState.counts = liveReactionCounts(reactions);
    updateLiveReactionCounts(panel);
    if (fresh.length) {
      // Animazione per TIPO (1.4.6): le reazioni nuove degli altri
      // fanno volare il simbolo del loro tipo — gli applausi 👏,
      // le stelle ⭐, i fuochi 🔥, i cuori ❤️ — raggruppate per
      // tipo, non più cuori per tutto.
      const perKind = new Map();
      for (const r of fresh) perKind.set(r.reaction, (perKind.get(r.reaction) || 0) + 1);
      for (const [kindId, n] of perKind) {
        spawnLiveReactionSymbols(panel, liveReactionIcon(kindId), Math.min(10, n * 2));
      }
    }
  } catch { /* giro saltato: riprova al prossimo */ }
  // Commenti in diretta (release 1.4.8): prima la lista si
  // ridisegnava SOLO a un renderLive completo — i commenti degli
  // altri non comparivano finché non si rientrava nella
  // schermata, altro che «visibili a tutti». Ora il giro sociale
  // (ogni 4 secondi) aggiorna anche la lista commenti, senza
  // toccare la casella di scrittura (chi sta scrivendo non perde
  // il testo: la lista è un contenitore a parte).
  try {
    const comments = await liveService.listLiveComments(live.id);
    const list = panel.querySelector('#live-comments-list');
    if (list) {
      list.innerHTML = comments.length
        ? comments.map(c => `<p class="comment"><strong>${escapeHtml(c.authorName || 'Collega')}:</strong> ${escapeHtml(c.text)}</p>`).join('')
        : `<p class="muted">${t('live.noComments')}</p>`;
    }
    // Striscia commenti sopra la barra (1.7.0): gli ultimi tre,
    // aggiornati allo stesso giro — sullo schermo pulito si
    // vedono le persone e, in trasparenza, gli ultimi commenti.
    const overlay = panel.querySelector('#live-comments-overlay');
    if (overlay) {
      overlay.innerHTML = comments.slice(-3).map(c => `<p class="live-overlay-comment"><strong>${escapeHtml(c.authorName || 'Collega')}:</strong> ${escapeHtml(c.text)}</p>`).join('');
    }
  } catch { /* giro saltato: riprova al prossimo */ }
  renderLiveGuestsBox(panel, live);
  renderLiveMatchBox(panel, live).catch(() => {});
}

// Animazione volante delle reazioni: i simboli salgono sullo
// schermo della diretta. Il SIMBOLO lo decide il tipo di reazione
// (1.4.6, liveReactionIcon): prima questa funzione scriveva
// sempre '❤️' e toccando «Applauso» volavano cuori — i pulsanti e
// i contatori erano giusti, l'animazione no (prova reale di Ivan).
// La geometria della raffica resta quella di heartBurst.
function spawnLiveReactionSymbols(panel, symbol, count) {
  // Classe, non id: dalla 1.4.8 lo strato vive anche nella slide
  // diretta del rullo Video, non solo nella schermata Dirette.
  const layer = panel.querySelector('.live-hearts-layer');
  if (!layer) return;
  const icon = symbol || '❤️';
  for (const heart of heartBurst(count)) {
    const el = document.createElement('span');
    el.className = 'live-heart';
    el.textContent = icon;
    el.style.left = `${heart.left}%`;
    el.style.fontSize = `${heart.size}px`;
    el.style.animationDelay = `${heart.delay}ms`;
    el.style.animationDuration = `${heart.duration}ms`;
    layer.appendChild(el);
    setTimeout(() => el.remove(), heart.delay + heart.duration + 100);
  }
}

// Cuori volanti: restano per i REGALI (il cuore è il simbolo del
// regalo, non di una reazione) e come ripiego storico.
function spawnLiveHearts(panel, count) {
  spawnLiveReactionSymbols(panel, '❤️', count);
}

// Riquadro OSPITI della diretta (1.4.2): conduttore che invita,
// invitato che accetta/rifiuta e va in onda, ospite che esce senza
// chiudere la diretta, ospiti in onda visibili a tutti. Si
// ridisegna da solo a ogni giro sociale e dopo ogni azione.
function renderLiveGuestsBox(panel, live) {
  const box = panel?.querySelector('#live-guests-box');
  if (!box || !live) return;
  const me = currentAccountId();
  const isHost = String(live.hostId) === me;
  const guests = Array.isArray(live.guestInvites) ? live.guestInvites : [];
  const onAir = guests.filter(g => g.status === 'in-onda');
  const myInvite = guests.find(g => String(g.userId) === me) || null;
  const statusLabel = { invitato: 'invito in attesa', accettato: 'ha accettato', rifiutato: 'ha rifiutato', 'in-onda': '🔴 in onda', uscito: 'è uscito', rimosso: 'rimosso', richiesta: '✋ ha chiesto di entrare' };
  box.innerHTML = `
    <strong>🎙️ Ospiti in diretta</strong>
    ${live.visibility === 'privata' ? '<p class="muted">🔒 Diretta privata: la vedono solo il conduttore e gli invitati.</p>' : ''}
    ${onAir.length ? `<p>In onda anche: ${onAir.map(g => `<strong>${escapeHtml(g.userName || 'Ospite')}</strong>`).join(', ')}</p>` : '<p class="muted">Nessun ospite in onda: il conduttore può invitare uno spettatore a trasmettere con lui.</p>'}
    ${isHost ? `
      <form class="comment-form" id="live-guest-invite-form">
        <input name="guest" maxlength="120" placeholder="Nome o email dello spettatore da invitare a trasmettere" aria-label="Spettatore da invitare come ospite">
        <button class="secondary" type="submit">Invita come ospite</button>
      </form>
      ${guests.length ? `<div>${guests.map(g => `<p class="comment"><strong>${escapeHtml(g.userName || 'Spettatore')}</strong> — ${statusLabel[g.status] || g.status} ${g.status === 'richiesta' ? `<button class="primary" type="button" data-guest-request-respond="accept" data-user="${escapeHtml(g.userId)}">Accetta in diretta</button> <button class="secondary" type="button" data-guest-request-respond="refuse" data-user="${escapeHtml(g.userId)}">Rifiuta</button>` : ''} ${g.status === 'invitato' || g.status === 'accettato' || g.status === 'in-onda' ? `<button class="secondary" type="button" data-guest-remove="${escapeHtml(g.userId)}">Rimuovi</button>` : ''}</p>`).join('')}</div>` : ''}
    ` : ''}
    ${!isHost && (!myInvite || myInvite.status === 'rifiutato' || myInvite.status === 'rimosso') ? `
      <p class="comment">Vuoi trasmettere anche tu in questa diretta, come su TikTok? Chiedi al conduttore di entrare: se accetta, potrai andare in onda con telecamera e microfono.</p>
      <div class="actions"><button class="primary" type="button" data-guest-request>🙋 Chiedi di entrare in diretta</button></div>
    ` : ''}
    ${!isHost && myInvite?.status === 'richiesta' ? `
      <p class="comment">✋ Richiesta inviata: stai aspettando che <strong>${escapeHtml(live.hostName)}</strong> accetti. Appena accetta, qui compare il pulsante per andare in onda.</p>
    ` : ''}
    ${!isHost && myInvite?.status === 'invitato' ? `
      <p class="comment"><strong>${escapeHtml(live.hostName)}</strong> ti invita a trasmettere con lui in questa diretta.</p>
      <div class="actions">
        <button class="primary" type="button" data-guest-respond="accept">Accetta e preparati a trasmettere</button>
        <button class="secondary" type="button" data-guest-respond="refuse">Rifiuta</button>
      </div>
    ` : ''}
    ${!isHost && myInvite?.status === 'accettato' ? `
      <p class="comment">Hai accettato l’invito: quando sei pronto, vai in onda come ospite (telecamera e microfono si accendono).</p>
      <div class="actions"><button class="primary" type="button" data-guest-join>🔴 Vai in onda come ospite</button></div>
    ` : ''}
    ${!isHost && myInvite?.status === 'in-onda' ? `
      <p class="comment">Sei in onda come ospite: gli spettatori vedono anche te.</p>
      <div class="actions"><button class="secondary" type="button" data-guest-leave>Esci dalla diretta (resta aperta)</button></div>
    ` : ''}
    ${!isHost && myInvite?.status === 'uscito' ? `
      <p class="comment">Sei uscito dalla diretta come ospite: la diretta del conduttore è continuata.</p>
      <div class="actions"><button class="secondary" type="button" data-guest-join>Torna in onda come ospite</button></div>
    ` : ''}
    ${!isHost && myInvite?.status === 'rifiutato' ? '<p class="muted">Hai rifiutato l’invito a trasmettere in questa diretta.</p>' : ''}
  `;
  box.querySelector('#live-guest-invite-form')?.addEventListener('submit', async event => {
    event.preventDefault();
    const text = String(new FormData(event.currentTarget).get('guest') || '').trim();
    if (!text) return;
    const resolved = await resolveLiveInviteeIds(text);
    if (resolved.missing.length || !resolved.ids.length) { toast(`Spettatore non trovato tra gli iscritti: ${resolved.missing.join(', ') || text}.`); return; }
    let profiles = [];
    try { profiles = (await accountService.listProfiles()) || []; } catch { profiles = []; }
    const guestProfile = profiles.find(p => p.id === resolved.ids[0]);
    const result = await liveService.inviteLiveGuest(live.id, { id: me }, { id: resolved.ids[0], name: guestProfile?.name || text });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast(result.alreadyInvited ? 'Questo spettatore è già invitato.' : 'Invito inviato: lo spettatore lo vede nella diretta e nelle notifiche.');
    refreshLiveSocial();
  });
  box.querySelectorAll('[data-guest-remove]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await liveService.removeLiveGuest(live.id, me, btn.dataset.guestRemove);
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast('Ospite rimosso dalla diretta.');
    refreshLiveSocial();
  }));
  // Richiesta ospite dello spettatore (1.4.8): il pulsante c'è
  // solo per chi guarda e non è già invitato/ospite.
  box.querySelector('[data-guest-request]')?.addEventListener('click', async () => {
    const result = await liveService.requestLiveGuest(live.id, { id: me, name: currentDisplayName() });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast(result.alreadyStatus === 'richiesta'
      ? 'Hai già chiesto di entrare: il conduttore deve ancora rispondere.'
      : 'Richiesta inviata al conduttore: se accetta, potrai andare in onda come ospite.');
    refreshLiveSocial();
  });
  // Risposta del conduttore alle richieste (1.4.8).
  box.querySelectorAll('[data-guest-request-respond]').forEach(btn => btn.addEventListener('click', async () => {
    const accept = btn.dataset.guestRequestRespond === 'accept';
    const result = await liveService.respondLiveGuestRequest(live.id, me, btn.dataset.user, accept);
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast(accept ? 'Richiesta accettata: lo spettatore ora può andare in onda come ospite.' : 'Richiesta rifiutata.');
    refreshLiveSocial();
  }));
  box.querySelectorAll('[data-guest-respond]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await liveService.respondLiveGuestInvite(live.id, me, btn.dataset.guestRespond === 'accept');
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast(btn.dataset.guestRespond === 'accept' ? 'Invito accettato: quando sei pronto, vai in onda come ospite.' : 'Invito rifiutato.');
    refreshLiveSocial();
  }));
  box.querySelector('[data-guest-join]')?.addEventListener('click', async () => {
    const stage = panel.querySelector('#live-video-stage');
    const result = await liveService.joinLiveGuest(live.id, { id: me, name: currentDisplayName() }, { localElement: stage || undefined });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast('Sei in onda come ospite: gli spettatori vedono anche te.');
    renderLive();
  });
  box.querySelector('[data-guest-leave]')?.addEventListener('click', async () => {
    const result = await liveService.leaveLiveGuest(live.id, me);
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast('Sei uscito dalla diretta: la diretta del conduttore continua.');
    renderLive();
  });
}

// Riquadro MATCH della diretta (1.4.8, stile TikTok): il
// conduttore sfida un ospite in onda; per 5 minuti il pubblico
// sostiene una delle due parti con regali (punti = monete) e like
// del match (1 punto). Barra del punteggio e conto alla rovescia
// si aggiornano a ogni giro sociale (4 s) dagli eventi condivisi:
// gli stessi numeri su tutti i telefoni. Allo scadere il
// vincitore è dichiarato e messo in evidenza; il dispositivo del
// conduttore registra la chiusura sul documento.
const matchFinalizeTried = new Set();
async function renderLiveMatchBox(panel, live) {
  const box = panel?.querySelector('#live-match-box');
  if (!box || !live) return;
  const me = currentAccountId();
  const isHost = String(live.hostId) === me;
  let standings = null;
  try { standings = await liveService.matchStandings(live.id); } catch { standings = null; }
  const match = standings?.match || null;
  if (!match) {
    // Nessun match: il conduttore può sfidare un ospite in onda.
    const guests = Array.isArray(live.guestInvites) ? live.guestInvites : [];
    const onAir = guests.filter(g => g.status === 'in-onda');
    box.innerHTML = isHost && onAir.length
      ? `<strong>⚔️ Match in diretta</strong>
         <p class="muted">Sfida un ospite in onda: 5 minuti, il pubblico decide con regali e like, come su TikTok.</p>
         ${onAir.map(g => `<div class="actions"><button class="primary" type="button" data-match-start="${escapeHtml(g.userId)}">⚔️ Sfida ${escapeHtml(g.userName || 'l’ospite')} in un match</button></div>`).join('')}`
      : '';
    box.querySelectorAll('[data-match-start]').forEach(btn => btn.addEventListener('click', async () => {
      const guest = (live.guestInvites || []).find(g => String(g.userId) === String(btn.dataset.matchStart));
      const result = await liveService.startMatch(live.id, { id: me }, { id: btn.dataset.matchStart, name: guest?.userName || '' });
      if (!result.ok) { toast(result.errors.join(' ')); return; }
      toast('Match iniziato: 5 minuti, il pubblico decide con regali e like!');
      refreshLiveSocial();
    }));
    return;
  }
  const { host, rival } = standings.standings;
  const totalPoints = host.points + rival.points;
  const hostPct = totalPoints > 0 ? Math.round((host.points / totalPoints) * 100) : 50;
  const mm = String(Math.floor(standings.remainingSeconds / 60));
  const ss = String(standings.remainingSeconds % 60).padStart(2, '0');
  const finished = standings.state === 'finito';
  const winnerName = standings.winnerId === 'pari' ? null
    : standings.winnerId === host.userId ? host.name
    : standings.winnerId === rival.userId ? rival.name : null;
  // Il dispositivo del conduttore chiude il match scaduto sul
  // documento (una volta sola per match).
  if (standings.expired && isHost && !matchFinalizeTried.has(`${live.id}:${match.startedAt}`)) {
    matchFinalizeTried.add(`${live.id}:${match.startedAt}`);
    liveService.finishMatch(live.id, me).then(() => refreshLiveSocial()).catch(() => {});
  }
  const sideBlock = side => `
    <div class="match-side">
      <p><strong>${escapeHtml(side.name || 'Conduttore')}</strong> — <span class="match-points">${side.points} punti</span></p>
      <p class="muted">🎁 ${side.giftCoins} monete in regali · 👍 ${side.likes} like</p>
      ${finished ? '' : `
      <div class="actions">
        <button class="secondary" type="button" data-match-like="${escapeHtml(side.userId)}">👍 Sostieni con un like</button>
      </div>
      <div class="gift-grid match-gifts">${GIFT_CATALOG.map(g => `<button class="gift-btn" type="button" data-match-gift="${g.id}" data-match-gift-to="${escapeHtml(side.userId)}"><span class="gift-icon">${g.icon}</span><span>${escapeHtml(g.name)}</span><small>${g.coins} monete</small></button>`).join('')}</div>`}
    </div>`;
  box.innerHTML = `
    <strong>⚔️ Match in diretta</strong>
    ${finished
      ? `<p class="match-winner">${standings.winnerId === 'pari' ? '🤝 Match finito in parità!' : `🏆 Vince <strong>${escapeHtml(winnerName || '')}</strong>!`}</p>
         <p class="muted">Punteggio finale: ${escapeHtml(host.name || '')} ${host.points} — ${rival.points} ${escapeHtml(rival.name || '')}.</p>`
      : `<p class="muted">⏱️ Tempo rimasto: <strong>${mm}:${ss}</strong> — regali e like decidono chi vince.</p>`}
    <div class="match-bar" role="img" aria-label="Punteggio del match">
      <span class="match-bar-host" style="width:${hostPct}%"></span>
      <span class="match-bar-rival" style="width:${100 - hostPct}%"></span>
    </div>
    <div class="match-sides">${sideBlock(host)}${sideBlock(rival)}</div>
    ${!finished && isHost ? '<div class="actions"><button class="secondary" type="button" data-match-finish>Chiudi il match ora</button></div>' : ''}
  `;
  box.querySelectorAll('[data-match-like]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await liveService.sendMatchLike(live.id, { fromId: me, authorName: currentDisplayName(), targetId: btn.dataset.matchLike });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    spawnLiveReactionSymbols(panel, '👍', 4);
    refreshLiveSocial();
  }));
  box.querySelectorAll('[data-match-gift]').forEach(btn => btn.addEventListener('click', async () => {
    const side = btn.dataset.matchGiftTo === host.userId ? host : rival;
    const result = await giftService.sendGift({ liveId: live.id, fromId: me, fromName: currentDisplayName(), toId: side.userId, toName: side.name, giftId: btn.dataset.matchGift });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast(`Regalo per ${side.name}: ${result.item.giftName} (${result.item.coins} monete = ${result.item.coins} punti match).`);
    spawnLiveHearts(panel, 10);
    refreshLiveSocial();
  }));
  box.querySelector('[data-match-finish]')?.addEventListener('click', async () => {
    const result = await liveService.finishMatch(live.id, me);
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast('Match chiuso: il vincitore è dichiarato nel riquadro del match.');
    refreshLiveSocial();
  });
}

function stopLiveCaptionPolling() {
  if (liveCaptionState.timer) { clearInterval(liveCaptionState.timer); liveCaptionState.timer = null; }
}

function stopHostCaptions() {
  liveCaptionState.active = false;
  const recognition = liveCaptionState.recognition;
  liveCaptionState.recognition = null;
  if (recognition) { try { recognition.onend = null; recognition.stop(); } catch { /* già fermo */ } }
}

function startHostCaptions(live) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    toast('Sottotitoli automatici non disponibili: questo dispositivo non ha il riconoscimento vocale. La diretta continua senza sottotitoli.');
    return false;
  }
  stopHostCaptions();
  const recognition = new Recognition();
  recognition.lang = speechTagFor(liveCaptionState.hostLang);
  recognition.continuous = true;
  recognition.interimResults = false;
  recognition.onresult = async event => {
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const result = event.results[i];
      if (!result.isFinal) continue;
      const text = String(result[0]?.transcript || '').trim();
      if (!text) continue;
      try {
        await liveService.addLiveCaption(live.id, { fromId: currentAccountId(), authorName: currentDisplayName(), text, lang: liveCaptionState.hostLang });
      } catch { /* sottotitolo perso: la diretta continua */ }
    }
  };
  recognition.onerror = event => {
    if (event?.error === 'not-allowed' || event?.error === 'service-not-allowed') {
      liveCaptionState.active = false;
      toast('Microfono non autorizzato: sottotitoli automatici spenti.');
      renderLive();
    }
  };
  recognition.onend = () => {
    // Chrome ferma il riconoscimento dopo pause lunghe: se i
    // sottotitoli sono ancora accesi, riparte da solo.
    if (liveCaptionState.active && liveCaptionState.recognition === recognition) {
      try { recognition.start(); } catch { /* già in ascolto */ }
    }
  };
  liveCaptionState.recognition = recognition;
  liveCaptionState.active = true;
  try { recognition.start(); } catch { liveCaptionState.active = false; return false; }
  return true;
}

async function refreshLiveCaptions(live) {
  const box = document.querySelector('#live-captions-box');
  if (!box || liveCaptionState.liveId !== live.id) return;
  const captions = await liveService.listLiveCaptions(live.id);
  const latest = captions.slice(-2);
  if (!latest.length) {
    box.innerHTML = `<p class="muted">${t('live.captionsWaiting')}</p>`;
    return;
  }
  const viewerLang = liveCaptionState.viewerLang;
  const rows = [];
  for (const caption of latest) {
    const fromLang = caption.lang || 'it';
    let translated = caption.text;
    let note = '';
    if (translationLanguage(fromLang)?.code !== translationLanguage(viewerLang)?.code) {
      const cacheKey = `${caption.id}|${viewerLang}`;
      if (liveCaptionState.cache.has(cacheKey)) {
        translated = liveCaptionState.cache.get(cacheKey);
      } else {
        try {
          translated = await translateBetweenLanguages(caption.text, { from: fromLang, to: viewerLang });
          liveCaptionState.cache.set(cacheKey, translated);
        } catch (error) {
          note = ` (${error.message})`;
          translated = caption.text;
        }
      }
    }
    rows.push(`<p class="comment"><strong>${escapeHtml(translated)}</strong>${note ? `<span class="muted">${escapeHtml(note)}</span>` : ''}<br><span class="muted">${escapeHtml(caption.text)}</span></p>`);
  }
  box.innerHTML = rows.join('');
}

// Perché il video della diretta non è partito (motivi di ripiego
// dichiarati dal provider in src/live.js): messaggio SEMPLICE e
// unico, da src/live.js (1.7.0) — niente avvisi tecnici e niente
// «diretta creata senza video»: nel cloud la diretta non viene
// creata affatto se il video non parte.
function liveFallbackMessage(reason) {
  return liveFallbackUserMessage(reason);
}

// Giro di freschezza delle Dirette (1.7.7): ogni 30 secondi la
// schermata si ridisegna da sola, ma SOLO per chi sta guardando
// l'elenco senza una diretta aperta — ridisegnare sopra una
// diretta in corso (da conduttore o da spettatore) staccherebbe
// il video. Gli stati liveSocialState/liveCaptionState dicono
// se una diretta è aperta in questa schermata.
let livesRefreshTimer = null;
function startLivesRefresh() {
  stopLivesRefresh();
  livesRefreshTimer = setInterval(() => {
    if (currentView !== 'live') { stopLivesRefresh(); return; }
    if (liveSocialState.liveId || liveCaptionState.active) return;
    renderLive();
  }, 30000);
  if (livesRefreshTimer && typeof livesRefreshTimer.unref === 'function') livesRefreshTimer.unref();
}
function stopLivesRefresh() {
  if (livesRefreshTimer) { clearInterval(livesRefreshTimer); livesRefreshTimer = null; }
}

// Disegno della schermata Dirette con rete di sicurezza
// (1.7.7): prima un errore di lettura (es. una query negata
// dalle regole Firestore) uccideva la schermata in SILENZIO —
// pannello vuoto o fermo, nessuna spiegazione, e le dirette
// «non si vedevano». Ora un fallimento si dichiara nel pannello
// e la lista si riprova al giro successivo.
// Acquisto monete (1.7.9): UNA sola logica per i pulsanti dei
// pacchetti, usata dal foglio regali della diretta E dalla
// scheda Regali del Profilo. Prima i pacchetti esistevano solo
// dentro una diretta, e la riga «Compra monete» del Profilo
// portava a una scheda senza nessun pulsante di acquisto.
// Esito SEMPRE visibile nell'area avvisi del contenitore (non
// solo un toast che sparisce): oggi gli acquisti non sono
// attivi e il pulsante deve dirlo chiaro, senza accreditare
// nulla e senza errori silenziosi — riscontro di Ivan, 1.2.6.
function wireCoinPackButtons(scope, me, onCredited) {
  scope.querySelectorAll('[data-coin-pack]').forEach(btn => btn.addEventListener('click', async () => {
    const noteEl = scope.querySelector('[data-coin-pack-note]');
    const showPackNote = message => { if (noteEl) noteEl.textContent = message; toast(message); };
    try {
      const purchase = await giftService.purchaseCoins(btn.dataset.coinPack);
      if (!purchase.ok) { showPackNote(purchase.errors.join(' ')); return; }
      const credited = await giftService.creditPurchasedPack(me, purchase.pack.productId, purchase.purchaseToken);
      showPackNote(credited.ok ? `Monete accreditate: saldo ${credited.balance}.` : credited.errors.join(' '));
      if (credited.ok) {
        // Acquisto consumabile: si consuma il token SOLO dopo
        // l'accredito riuscito, così il pacchetto si può
        // ricomprare e un accredito fallito non brucia
        // l'acquisto.
        try { await globalThis.ManiPlayBilling?.finalize?.(purchase.purchaseToken); } catch { /* consumo rimandato al prossimo avvio */ }
        if (onCredited) onCredited();
      }
    } catch (error) {
      showPackNote(`Acquisto non riuscito: riprova. Dettaglio tecnico: ${error?.message || error}`);
    }
  }));
}

async function renderLive() {
  try {
    await renderLiveInner();
  } catch {
    const panel = $('#live-panel');
    if (panel && !liveSocialState.liveId) {
      panel.innerHTML = '<div class="card"><p class="muted">Le dirette non si sono caricate: controllo la connessione e riprovo da solo tra poco.</p></div>';
    }
  }
}

async function renderLiveInner() {
  const panel = $('#live-panel');
  if (!panel) return;
  // Mani nel Mondo Shop: l'opzione «Diretta di vendita» si vede
  // solo ai commercianti attivi; agli altri, la riga che spiega
  // come diventarlo.
  {
    const meProfile = isAuthenticated() && accountService.currentUser();
    const seller = !!meProfile && isSellerProfile(meProfile);
    const opt = $('#sale-live-option');
    const hint = $('#sale-live-hint');
    if (opt) opt.hidden = !seller;
    if (hint) hint.hidden = seller || !isAuthenticated();
  }
  // Replay delle dirette (1.5.6): l'interruttore «Registra
  // questa diretta» è acceso solo se il server sa registrare;
  // altrimenti è spento e la nota dichiara «Replay non attivo».
  {
    const toggle = $('#live-record-toggle');
    const hint = $('#live-record-hint');
    if (toggle && hint) {
      const status = await replayService.serverAvailable().catch(() => ({ available: false }));
      toggle.disabled = !status.available;
      if (!status.available) toggle.checked = false;
      hint.hidden = status.available;
    }
  }
  const me = currentAccountId();
  const followers = (await liveService.listFollowers(me)).length;
  // Solo le dirette VISIBILI a me (1.4.2): le private degli altri,
  // dove non sono invitato, qui non esistono nemmeno.
  const active = (await liveService.listLivesFor(me, 'in-diretta')).filter(l => !liveClosingIds.has(l.id));
  const mine = active.find(l => l.hostId === me) || active[0];
  if (!mine) {
    stopLiveShopPolling();
    stopLiveCaptionPolling();
    stopLiveSocialPolling();
    stopLiveWatching();
    if (liveCaptionState.active) stopHostCaptions();
    liveCaptionState.liveId = null;
    liveSocialState.liveId = null;
    panel.innerHTML = `<div class="card"><p class="muted">${t('live.none')} ${t('live.followers', { count: followers })}</p></div>`;
    return;
  }
  if (liveCaptionState.liveId !== mine.id) {
    stopLiveCaptionPolling();
    if (liveCaptionState.active) stopHostCaptions();
    liveCaptionState.liveId = mine.id;
    liveCaptionState.cache = new Map();
  }
  if (liveSocialState.liveId !== mine.id) {
    stopLiveSocialPolling();
    liveSocialState.liveId = mine.id;
    liveSocialState.seenReactionIds = new Set();
    liveSocialState.counts = { totale: 0 };
    liveFilterState.id = mine.videoFilterId || 'nessuno';
    liveFilterState.mode = mine.videoFilterMode || null;
    // Primo giro immediato: conteggi condivisi e ospiti veri, non
    // gli zeri del primo disegno.
    try {
      const reactions = await liveService.listLiveReactions(mine.id);
      for (const r of reactions) liveSocialState.seenReactionIds.add(r.id);
      liveSocialState.counts = liveReactionCounts(reactions);
    } catch { /* conteggi a zero finché il giro sociale non li legge */ }
  }
  const isHost = mine.hostId === me;
  const comments = await liveService.listLiveComments(mine.id);
  // Schermata della diretta A TUTTO SCHERMO (1.6.1, prova reale
  // 1.6.0 di Ivan: «le dirette il quadro è troppo piccolo,
  // dobbiamo farlo a sistema intero»): il video copre tutto lo
  // schermo bordo a bordo, titolo e chiusura stanno in alto SOPRA
  // il video e comandi/commenti/regali in basso, in un pannello
  // scorrevole sopra il video — come nei social veri. Prima era
  // una scheda della pagina con una striscia video 16/9.
  panel.innerHTML = `
    <div class="live-screen">
      <div class="live-stage-wrap">
        <div id="live-video-stage" class="live-video-stage"></div>
        <div id="live-stage-overlay" class="live-stage-overlay" aria-hidden="true"></div>
        <div id="live-hearts-layer" class="live-hearts-layer" aria-hidden="true"></div>
        <!-- Striscia alta e commenti recenti stanno DENTRO il
             palco (1.7.3): il palco è la zona del video nella
             colonna della schermata, così quando il pannello
             comandi si apre sotto, questi elementi restano sul
             video e non finiscono mai sopra la barra. -->
        <div class="live-topbar">
          <button type="button" id="live-back" class="live-close-btn" aria-label="Indietro">‹</button>
          <div class="live-topbar-main">
            <p><span class="live-badge">${mine.streamMode === 'agora' ? t('live.badge') : t('live.badgeSim')}</span></p>
            <h3>${escapeHtml(mine.title)}</h3>
            <p class="live-host-meta">${escapeHtml(mine.hostName)} · ${escapeHtml(mine.occupation)} · ${escapeHtml(mine.country)} · ${t('live.startedAt', { time: new Date(mine.startedAt).toLocaleTimeString(uiLang === 'it' ? 'it-IT' : uiLang) })}</p>
          </div>
          <button type="button" id="live-close" class="live-close-btn" aria-label="Esci dalla diretta">✕</button>
        </div>
        <div class="live-comments-overlay" id="live-comments-overlay" aria-hidden="true">
          ${comments.slice(-3).map(c => `<p class="live-overlay-comment"><strong>${escapeHtml(c.authorName || 'Collega')}:</strong> ${escapeHtml(c.text)}</p>`).join('')}
        </div>
      </div>
      <div class="live-bar">
        <form class="comment-form" id="live-comment-form">
          <button class="secondary emoji-open-btn" type="button" data-emoji-open aria-label="Apri il selettore emoji">😊</button>
          <input name="comment" maxlength="1000" placeholder="${t('live.commentPh')}" aria-label="Commento alla diretta">
          <button class="secondary" type="submit">${t('common.send')}</button>
        </form>
        <button type="button" class="live-bar-btn" data-live-sheet="live-sheet-gifts" aria-label="Regali e monete">🎁</button>
        <button type="button" class="live-bar-btn" data-live-sheet="live-sheet-filters" aria-label="Filtri e maschere">✨</button>
        <button type="button" class="live-bar-btn" data-live-sheet="live-sheet-social" aria-label="Ospiti, match, commenti e sottotitoli">👥</button>
        ${isHost ? `<button class="live-bar-end live-icon-btn" type="button" id="live-end" aria-label="${t('live.end')}" title="${t('live.end')}">⏹</button>` : ''}
      </div>
      <div class="live-sheet" id="live-sheet" hidden>
      <div class="live-ui">
      <div class="live-reactions">
        <strong>Reazioni di tutti, condivise in diretta:</strong>
        <div class="actions">
          ${LIVE_REACTION_KINDS.map(k => `<button class="secondary" type="button" data-live-reaction="${k.id}">${k.icon} ${escapeHtml(k.name)} <span data-reaction-count="${k.id}">${liveSocialState.counts[k.id] || 0}</span></button>`).join('')}
        </div>
        <span class="muted">Totale reazioni: <span id="live-reaction-total">${liveSocialState.counts.totale || 0}</span> — le vedono il conduttore e tutti gli spettatori: ogni tocco viaggia sul canale della diretta.</span>
      </div>
      <div class="live-filters" id="live-sheet-filters" role="group" aria-label="Filtri video della diretta">
        ${isHost ? `
        <div class="fx-bar" role="group" aria-label="Filtri e maschere: scorri in orizzontale e tocca l’effetto scelto">
          ${LIVE_VIDEO_FILTERS.map(f => `<button type="button" class="chip" data-live-filter="${f.id}">${escapeHtml(f.name)}</button>`).join('')}
          <span class="fx-bar-sep" aria-hidden="true">Maschere</span>
          ${FACE_EFFECTS.map(e => `<button type="button" class="chip" data-live-mask="${e.id}" ${isFaceTrackingSupported() || e.id === 'nessuno' ? '' : 'disabled'}>${e.icon} ${escapeHtml(e.name)}</button>`).join('')}
        </div>
        <p class="muted" id="live-filter-note">${liveFilterState.mode === 'flusso' ? 'Filtro attivo DENTRO il video che gli spettatori ricevono.' : 'Il filtro scelto entra nel video che gli spettatori ricevono (traccia filtrata); se il servizio video non la sostiene, resta sull’anteprima e viene dichiarato.'}</p>
        <p class="muted" id="live-mask-note">${isFaceTrackingSupported() ? 'La maschera si disegna sul tuo viso DENTRO il video che gli spettatori ricevono.' : 'Tracciamento del viso non disponibile su questo dispositivo: le maschere non si possono applicare, restano i filtri colore.'}</p>
        ` : `<p class="muted">Filtro del conduttore: <strong>${escapeHtml(liveVideoFilter(mine.videoFilterId || 'nessuno').name)}</strong>${mine.videoFilterMode === 'flusso' ? ' — è già dentro il video che stai guardando.' : ''}</p>`}
      </div>
      <div id="live-sheet-social">
      <div class="live-guests" id="live-guests-box"></div>
      <div class="live-match" id="live-match-box"></div>
      <div class="comments">
        <strong>${t('live.comments')}</strong>
        <div id="live-comments-list">
        ${comments.map(c => `<p class="comment"><strong>${escapeHtml(c.authorName || 'Collega')}:</strong> ${escapeHtml(c.text)}</p>`).join('') || `<p class="muted">${t('live.noComments')}</p>`}
        </div>
      </div>
      <div class="comments">
        <strong>${t('live.captions')}</strong>
        ${isHost ? `<label>${t('live.hostLang')} <select id="live-caption-host-lang">${novitaLangOptions(liveCaptionState.hostLang)}</select></label>
        <div class="actions"><button class="secondary" type="button" id="live-caption-toggle">${liveCaptionState.active ? t('live.captionOff') : t('live.captionOn')}</button></div>
        <p class="muted">${t('live.captionsHelp')}</p>` : ''}
        <label>${t('live.viewerLang')} <select id="live-caption-viewer-lang">${novitaLangOptions(liveCaptionState.viewerLang)}</select></label>
        <div id="live-captions-box"><p class="muted">${t('live.captionsWaiting')}</p></div>
      </div>
      </div>
      <div class="live-gifts" id="live-sheet-gifts">
        <strong>🎁 Regali ${isHost ? 'ricevuti' : `per ${escapeHtml(mine.hostName)}`}</strong>
        <p class="muted">Le tue monete: <span id="live-coin-balance">…</span></p>
        ${isHost
          ? '<p class="muted">I regali degli spettatori arrivano qui durante la diretta e restano nel registro dei regali del tuo profilo, con le monete accreditate sul tuo portafoglio.</p>'
          : `<div class="gift-grid">${GIFT_CATALOG.map(g => `<button class="gift-btn" type="button" data-gift-send="${g.id}"><span class="gift-icon">${g.icon}</span><span>${escapeHtml(g.name)}</span><small>${g.coins} monete</small></button>`).join('')}</div>`}
        <div id="live-gift-feed"></div>
        <details class="coin-packs">
          <summary>Compra monete con Google Play</summary>
          <div class="actions">${COIN_PACKS.map(p => `<button class="secondary" type="button" data-coin-pack="${p.productId}">${p.coins} monete · ${p.priceLabel}</button>`).join('')}</div>
          <p class="muted">Gli acquisti di monete non sono ancora attivi: saranno disponibili nell’app Android. Intanto i regali si mandano con le monete che hai già, bonus di benvenuto incluso.</p>
          <p class="coin-pack-note" id="coin-pack-note" data-coin-pack-note role="alert"></p>
        </details>
      </div>
      </div>
      </div>
    </div>`;
  panel.querySelector('#live-comment-form').addEventListener('submit', async event => {
    event.preventDefault();
    const text = String(new FormData(event.currentTarget).get('comment') || '').trim();
    if (!text) return;
    const result = await liveService.addLiveComment(mine.id, { fromId: me, authorName: currentDisplayName(), text });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    renderLive();
  });
  // Emoji complete anche nella chat della diretta (1.5.5).
  wireEmojiOpenButtons(panel);
  // Chiusura della schermata (1.7.0): per lo SPETTATORE la ✕
  // esce dalla visione (torna indietro). Per il CONDUTTORE la ✕
  // TERMINA la diretta, subito: prima faceva solo «indietro» e
  // la diretta restava in onda per sempre — la «diretta che non
  // si chiude» della prova reale 1.6.1.
  panel.querySelector('#live-close')?.addEventListener('click', () => {
    if (isHost) { panel.querySelector('#live-end')?.click(); return; }
    goBackInternal();
  });
  // Pannello nascosto della diretta (1.7.0): i tastini piccoli
  // della barra in basso (🎁 regali, ✨ filtri e maschere,
  // 👥 ospiti/match/commenti/sottotitoli) aprono il pannello
  // alla sua sezione; un secondo tocco sullo stesso tastino lo
  // richiude. All'avvio il pannello è CHIUSO: sullo schermo si
  // vedono solo le persone e la barra comandi.
  let liveSheetOpenTarget = null;
  panel.querySelectorAll('[data-live-sheet]').forEach(btn => btn.addEventListener('click', () => {
    const sheet = panel.querySelector('#live-sheet');
    if (!sheet) return;
    const targetId = btn.getAttribute('data-live-sheet');
    if (!sheet.hidden && liveSheetOpenTarget === targetId) {
      sheet.hidden = true;
      liveSheetOpenTarget = null;
      return;
    }
    sheet.hidden = false;
    liveSheetOpenTarget = targetId;
    const target = targetId ? panel.querySelector(`#${targetId}`) : null;
    if (target) target.scrollIntoView({ block: 'start' });
  }));
  // Freccia INDIETRO nella schermata della diretta (1.7.8,
  // punto 9 — prova reale 1.7.7 di Ivan: «non c'è una freccetta
  // che ti porta indietro quando io apro una qualcosa»). La ‹ in
  // alto a sinistra fa UN passo indietro vero: se un pannello
  // (regali, filtri, ospiti…) è aperto, lo richiude e si torna
  // alla diretta pulita; se non c'è niente di aperto, esce dalla
  // schermata come fa la ✕ per lo spettatore. Per il CONDUTTORE
  // la freccia NON termina mai la diretta: chiudere resta sulla
  // ✕ e sul tasto ⏹, dichiarati.
  panel.querySelector('#live-back')?.addEventListener('click', () => {
    const sheet = panel.querySelector('#live-sheet');
    if (sheet && !sheet.hidden) {
      sheet.hidden = true;
      liveSheetOpenTarget = null;
      return;
    }
    if (!isHost) goBackInternal();
  });
  // Riquadro video: anteprima della telecamera di chi trasmette
  // (conduttore o ospite in onda: il provider Agora la aggancia
  // qui) e filtro corrente applicato.
  const stageEl = panel.querySelector('#live-video-stage');
  const meOnAirAsGuest = (mine.guestInvites || []).some(g => String(g.userId) === me && g.status === 'in-onda');
  if (stageEl && (isHost || meOnAirAsGuest)) liveService.playLocalPreview(stageEl);
  // Spettatore (release 1.4.8): entra nel canale come pubblico e
  // il video del conduttore si aggancia al palco. Prima questo
  // ingresso NON veniva mai chiamato: lo spettatore vedeva il
  // palco vuoto. Un ingresso per diretta (liveWatchState): i
  // ridisegni per commenti/reazioni non rientrano nel canale.
  // Se il provider ripiega, il motivo compare sul palco.
  if (stageEl && !isHost && !meOnAirAsGuest) {
    if (liveWatchState.liveId !== mine.id) {
      stopLiveWatching();
      liveWatchState.liveId = mine.id;
      const watched = await liveService.watchLive(mine.id, { id: me }, { remoteElement: stageEl }).catch(() => ({ ok: false, streamFallback: 'connessione-agora-non-riuscita' }));
      if (!watched.ok) {
        liveWatchState.liveId = null;
        stageEl.innerHTML = `<p class="live-stage-note">🔴 ${escapeHtml(mine.hostName)} è in diretta, ma il video non si vede su questo dispositivo ora. Riprova tra poco.</p>`;
      }
    }
  } else if (liveWatchState.liveId === mine.id) {
    // Sono passato da spettatore a conduttore/ospite in onda su
    // questa stessa diretta: la sessione audience non serve più
    // (l'ingresso ospite chiude quella precedente da sé).
    liveWatchState.liveId = null;
  }
  applyLiveVideoFilter(panel, mine, isHost);
  // Mani nel Mondo Shop: vetrina, pannello venditore e aste.
  setupLiveShop(panel, mine, isHost);
  // Filtri (solo conduttore): la scelta entra nel FLUSSO pubblicato
  // tramite il provider (traccia da canvas filtrato) e il modo reale
  // viene dichiarato nella nota sotto i filtri e salvato sul
  // documento, così gli spettatori sanno com'è fatto il video.
  panel.querySelectorAll('[data-live-filter]').forEach(chip => chip.addEventListener('click', async () => {
    liveFilterState.id = chip.dataset.liveFilter;
    const preset = liveVideoFilter(liveFilterState.id);
    applyLiveVideoFilter(panel, mine, isHost);
    const applied = await liveService.applyStreamFilter(preset.css || '').catch(() => ({ applied: false, mode: 'anteprima' }));
    liveFilterState.mode = applied.mode || null;
    await liveService.setLiveVideoFilter(mine.id, me, preset.id, liveFilterState.mode).catch(() => null);
    const note = panel.querySelector('#live-filter-note');
    if (note) {
      note.textContent = liveFilterState.mode === 'flusso'
        ? `Filtro «${preset.name}» attivo DENTRO il video che gli spettatori ricevono.`
        : preset.id === 'nessuno'
          ? 'Nessun filtro attivo.'
          : `Filtro «${preset.name}» solo sull’anteprima di questo dispositivo: il servizio video non ha accettato la traccia filtrata, gli spettatori vedono il video normale.`;
    }
  }));
  // Maschere sul viso in diretta (1.6.0): stesso canale dei
  // filtri (provider Agora, canvas del flusso); l'esito reale
  // viene dichiarato nella nota sotto le maschere.
  panel.querySelectorAll('[data-live-mask]').forEach(chip => chip.addEventListener('click', async () => {
    const effect = faceEffectById(chip.dataset.liveMask);
    const applied = await liveService.applyFaceEffect(effect.id).catch(() => ({ applied: false, mode: 'non-disponibile' }));
    const note = panel.querySelector('#live-mask-note');
    if (note) {
      note.textContent = effect.id === 'nessuno'
        ? 'Maschera tolta.'
        : applied.mode === 'flusso'
          ? `Maschera «${effect.name}» attiva DENTRO il video che gli spettatori ricevono.`
          : applied.mode === 'non-supportato'
            ? 'Tracciamento del viso non disponibile su questo dispositivo: restano solo i filtri colore.'
            : applied.mode === 'in-attesa'
              ? `Maschera «${effect.name}» scelta: si attiva appena la diretta parte.`
              : `Maschera «${effect.name}» non attivabile su questo dispositivo.`;
    }
  }));
  // Tocco sul video = cuore che sale (1.7.1, punto 2 — parole
  // di Ivan: «cliccando più volte sullo schermo deve mettere
  // sempre mi piace consecutivi, come i tap tap su TikTok»).
  // Ogni tocco sul palco fa nascere un cuore NEL punto toccato
  // e accoda un evento «cuore» condiviso: il conteggio sale per
  // tutti. I salvataggi viaggiano in fila (mai paralleli) con
  // un tetto di coda, così i tap-tap veloci non si perdono e
  // non intasano la rete.
  const liveTapState = { queue: Promise.resolve(), pending: 0 };
  const stageWrap = panel.querySelector('.live-stage-wrap');
  stageWrap?.addEventListener('click', event => {
    // La striscia alta sta dentro il palco (1.7.3): i suoi
    // tocchi (chiusura ✕) NON sono tocchi sul video — niente
    // cuore né reazione per un tocco sui comandi.
    if (event.target?.closest?.('.live-topbar')) return;
    const layer = panel.querySelector('#live-hearts-layer');
    if (layer) {
      const rect = stageWrap.getBoundingClientRect();
      const heart = document.createElement('span');
      heart.className = 'live-heart tap';
      heart.textContent = '❤️';
      heart.style.left = `${((event.clientX - rect.left) / Math.max(1, rect.width)) * 100}%`;
      heart.style.top = `${((event.clientY - rect.top) / Math.max(1, rect.height)) * 100}%`;
      heart.style.fontSize = '34px';
      layer.appendChild(heart);
      setTimeout(() => heart.remove(), 1600);
    }
    if (liveTapState.pending >= 30) return;
    liveTapState.pending += 1;
    liveTapState.queue = liveTapState.queue.then(async () => {
      liveTapState.pending -= 1;
      const result = await liveService.addLiveReaction(mine.id, { fromId: me, authorName: currentDisplayName(), kind: 'cuore' }).catch(() => null);
      if (result && result.ok) refreshLiveSocial().catch(() => {});
    });
  });
  // Reazioni CONDIVISE (1.4.2): ogni tocco scrive un evento sul
  // canale dati della diretta; il contatore è la somma degli
  // eventi di tutti e si aggiorna per tutti (giro sociale).
  panel.querySelectorAll('[data-live-reaction]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await liveService.addLiveReaction(mine.id, { fromId: me, authorName: currentDisplayName(), kind: btn.dataset.liveReaction });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    // Vola il simbolo della reazione toccata (1.4.6): 👏 per
    // l'applauso, ⭐ per la stella, 🔥 per il fuoco, ❤️ per il cuore.
    spawnLiveReactionSymbols(panel, liveReactionIcon(btn.dataset.liveReaction), 6);
    refreshLiveSocial();
  }));
  renderLiveGuestsBox(panel, mine);
  renderLiveMatchBox(panel, mine).catch(() => {});
  if (!liveSocialState.timer) {
    liveSocialState.timer = setInterval(() => { refreshLiveSocial().catch(() => {}); }, 4000);
  }
  // Regali e monete: saldo, invio regali, registro della diretta.
  const refreshGiftUi = async () => {
    const balanceEl = panel.querySelector('#live-coin-balance');
    if (balanceEl) balanceEl.textContent = `${await giftService.ensureWallet(me)} monete`;
    const feedEl = panel.querySelector('#live-gift-feed');
    if (feedEl) {
      const gifts = (await giftService.listGiftsForLive(mine.id)).slice(0, 6);
      feedEl.innerHTML = gifts.length
        ? gifts.map(g => `<p class="comment">🎁 <strong>${escapeHtml(g.fromName || 'Uno spettatore')}</strong> ha regalato ${escapeHtml(g.giftName || 'un regalo')} (${g.coins} monete)</p>`).join('')
        : '<p class="muted">Ancora nessun regalo in questa diretta.</p>';
    }
  };
  refreshGiftUi().catch(() => {});
  panel.querySelectorAll('[data-gift-send]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await giftService.sendGift({ liveId: mine.id, fromId: me, fromName: currentDisplayName(), toId: mine.hostId, toName: mine.hostName, giftId: btn.dataset.giftSend });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast(`Regalo inviato: ${result.item.giftName} (${result.item.coins} monete).`);
    spawnLiveHearts(panel, 10);
    refreshGiftUi().catch(() => {});
  }));
  // Pacchetti monete: logica condivisa con il Profilo (1.7.9).
  wireCoinPackButtons(panel, me, () => { refreshGiftUi().catch(() => {}); });
  panel.querySelector('#live-end')?.addEventListener('click', () => {
    // Chiusura IMMEDIATA (1.7.0): al tocco la schermata della
    // diretta si chiude e la diretta sparisce dall'elenco —
    // senza aspettare rete e server (prima si attendevano la
    // fine sul servizio video, la scrittura sul cloud e lo stop
    // della registrazione PRIMA di ridisegnare: il tasto
    // sembrava morto). La chiusura vera prosegue in sottofondo;
    // a lavoro finito UN solo messaggio dice lo stato vero del
    // replay (mai due messaggi contrari insieme).
    stopHostCaptions();
    stopLiveCaptionPolling();
    stopLiveSocialPolling();
    liveClosingIds.add(mine.id);
    const wasRecording = mine.recordLive === true;
    renderLive();
    toast(t('live.ended'));
    (async () => {
      try { await liveService.endLive(mine.id); } catch { /* la chiusura lato interfaccia è già avvenuta */ }
      let replayNote = null;
      if (wasRecording) {
        const stopped = await replayService.endRecording(mine).catch(() => null);
        if (stopped && stopped.published) replayNote = 'Il replay della diretta è sul tuo profilo.';
        else if (stopped && stopped.stopped) replayNote = 'Il replay arriverà sul tuo profilo appena pronto.';
      }
      liveClosingIds.delete(mine.id);
      if (replayNote) toast(replayNote);
      renderAll().catch(() => {});
    })();
  });
  panel.querySelector('#live-caption-host-lang')?.addEventListener('change', event => {
    liveCaptionState.hostLang = event.target.value;
    if (liveCaptionState.active) { startHostCaptions(mine); }
  });
  panel.querySelector('#live-caption-toggle')?.addEventListener('click', () => {
    if (liveCaptionState.active) {
      stopHostCaptions();
      renderLive();
    } else if (startHostCaptions(mine)) {
      toast('Sottotitoli automatici accesi: parla, gli spettatori leggono nella loro lingua.');
      renderLive();
    } else {
      renderLive();
    }
  });
  panel.querySelector('#live-caption-viewer-lang')?.addEventListener('change', event => {
    liveCaptionState.viewerLang = event.target.value;
    refreshLiveCaptions(mine);
  });
  refreshLiveCaptions(mine);
  if (!liveCaptionState.timer) {
    liveCaptionState.timer = setInterval(() => { refreshLiveCaptions(mine).catch(() => {}); }, 4000);
  }
}

async function renderAll() {
  // Ogni schermata si aggiorna per conto suo: se una chiamata al
  // backend cloud fallisce (rete assente), le altre si aggiornano lo
  // stesso e l'app non si blocca.
  // Da sloggati non si rende NESSUN contenuto (regola «accesso solo
  // con iscrizione»): si aggiorna solo l'area account, che invita ad
  // accedere o a registrarsi.
  const steps = isAuthenticated()
    ? [renderStories, renderVetrina, renderFeed, renderLiveStrip, renderCatalog, renderProfile, renderProfileHeader, renderProfileGrid, renderProfileGifts, renderAccount, renderNotifications, renderLive, renderNovita, updateMessagesBadge, updateTopbar, renderShopSection, renderOrders, refreshPendingReplays]
    : [renderAccount];
  for (const step of steps) {
    try { await step(); } catch (error) { console.warn('Aggiornamento schermata non riuscito:', error); }
  }
  // Se la sessione è caduta (logout, cancellazione account o dati
  // locali) mentre la schermata visibile è una di contenuti, il
  // cancello la riporta da sola ad accesso/registrazione.
  if (!isAuthenticated() && !PUBLIC_VIEWS.has(currentView)) applyNavigationEntry(currentNavigationEntry());
  // E al contrario (correzione del 2026-12-28 sera, caso di
  // Laura): se la sessione si RIPRISTINA mentre la schermata
  // visibile è ancora quella di accesso/registrazione — succede
  // a ogni avvio a freddo, perché il primo disegno avviene col
  // servizio locale prima che Firebase abbia ripristinato la
  // sessione — il cancello va riaperto riapplicando la voce di
  // navigazione corrente. Senza questo passaggio l'utente era
  // dentro ma restava fermo sulla schermata di accesso, e solo
  // un nuovo accesso a mano (che naviga per conto suo) lo
  // sbloccava: l'app «non memorizzava la password» anche con la
  // persistenza locale corretta.
  else if (isAuthenticated() && PUBLIC_VIEWS.has(currentView)) applyNavigationEntry(currentNavigationEntry());
  maybeShowWelcome();
}

// ------------------------------------------------------------------
// MESSAGGI PRIVATI E VIDEOCHIAMATE (release 1.3.0, funzioni
// aggiunte da Ivan): chat uno-a-uno in tempo reale via Firestore
// (la conversazione aperta si ricarica da sola ogni pochi secondi)
// e videochiamate sullo stesso motore Agora delle dirette, con
// flusso di chiamata nella collezione «calls». La schermata di
// chiamata è A TUTTO SCHERMO (video remoto bordo a bordo, propria
// anteprima piccola in un angolo, pulsanti sopra il video) e
// esistono anche le VIDEOCHIAMATE DI GRUPPO: si avviano da
// Messaggi o da una conversazione, si allargano da una chiamata
// in corso («Aggiungi persone») e mostrano i partecipanti in
// griglia; ognuno entra/esce da solo e la chiamata finisce
// quando escono tutti. Guide e pulsanti dicono sempre l'azione
// per esteso; gli stati vuoti spiegano il primo passo. SQUILLO:
// con l'app aperta lo porta il giro di presenza; dalla 1.4.3 le
// chiamate partono anche come notifica push (sendCallPush), così
// suonano pure ad app chiusa dove il dispositivo è registrato.
// ------------------------------------------------------------------
const messagesUi = { openId: null, timer: null, unsubscribe: null, refreshNow: null };
// Invio OTTIMISTICO della chat (1.7.7 — audit prestazioni: «send
// is not optimistic»): il messaggio scritto compare SUBITO nella
// conversazione, con la dicitura «Invio…», mentre il salvataggio
// viaggia verso il server; alla conferma il messaggio vero (da
// elenco/ascolto) lo sostituisce, se l'invio fallisce la bolla
// sparisce e l'errore si legge nel modulo. Chiave: id della
// conversazione → bolle in attesa, in ordine di scrittura.
const optimisticChatMessages = new Map();
let optimisticChatSeq = 0;
const callUi = { callId: null, provider: null, muted: false, cameraOff: false, timer: null, joined: false, incomingId: null, mode: 'singolo', groupIncomingId: null, gridUids: new Set(), providerUnsubs: [], currentNames: {} };

// Comandi della schermata di chiamata a scomparsa (1.5.3): dopo
// ~3 secondi senza tocchi barra alta, riga filtri e barra dei
// pulsanti si nascondono (classe «chrome-hidden» sulla
// schermata); un tocco sullo schermo li fa riapparire.
// L'anteprima di sé resta sempre visibile.
const callChrome = createChromeAutoHide({
  onChange(visible) {
    const screen = $('#call-screen');
    if (screen) screen.classList.toggle('chrome-hidden', !visible);
  }
});
let presenceTimer = null;

function stopMessagesPolling() {
  if (messagesUi.timer) { clearInterval(messagesUi.timer); messagesUi.timer = null; }
  // Si stacca anche l'ascolto in tempo reale (1.7.5): un
  // ascoltatore dimenticato continuerebbe a ricevere i
  // messaggi di una conversazione chiusa.
  if (typeof messagesUi.unsubscribe === 'function') { try { messagesUi.unsubscribe(); } catch { /* già staccato */ } }
  messagesUi.unsubscribe = null;
  messagesUi.refreshNow = null;
}

async function updateMessagesBadge() {
  const badge = $('#messages-badge');
  if (!badge) return;
  if (!isAuthenticated()) { badge.hidden = true; return; }
  try {
    const me = novitaMe();
    const conversations = await chatService.listConversationsFor(me.id);
    const total = chatTotalUnread(conversations, me.id);
    badge.textContent = total > 0 ? String(total) : '';
    badge.hidden = total <= 0;
  } catch { badge.hidden = true; }
}

async function renderMessages() {
  const root = $('#messages-root');
  if (!root || !isAuthenticated()) return;
  const me = novitaMe();
  if (messagesUi.openId) return renderConversationThread(root, me);
  stopMessagesPolling();
  let conversations = [];
  try { conversations = await chatService.listConversationsFor(me.id); } catch { conversations = []; }
  // Foto profilo degli altri partecipanti (release 1.4.5): una
  // lettura dei profili pubblici; senza foto restano le iniziali.
  // Dalla 1.4.8 la stessa lettura porta anche la PRESENZA
  // (lastSeenAt): pallino verde e «In linea ora» / «Ultimo
  // accesso …» accanto al nome, come nella bozza approvata.
  const photoById = new Map();
  const presenceById = new Map();
  if (typeof accountService.listProfiles === 'function') {
    try { for (const p of await accountService.listProfiles()) { photoById.set(String(p.id), p.photoURL || ''); presenceById.set(String(p.id), presenceInfo(p)); } } catch { /* elenco senza foto */ }
  }
  const groupCard = `<div class="card group-call-card"><strong>👥 Videochiamata di gruppo</strong><p class="muted">Parla in video con più persone insieme, in una griglia.</p><div class="actions"><button class="primary" type="button" data-group-call-start>📹 Avvia una videochiamata di gruppo</button></div></div>`;
  if (!conversations.length) {
    root.innerHTML = '<div class="card"><strong>Nessuna conversazione ancora.</strong><p class="muted">Primo passo: vai su Esplora, scheda Persone, e tocca «Scrivi» vicino al nome di una persona.</p></div>' + groupCard;
    bindGroupCallStart(root, []);
    return;
  }
  // Righe conversazione come nella bozza approvata (1.4.9):
  // carta bianca toccabile per intero, avatar con presenza, nome
  // con l'ora a destra, ultimo messaggio sotto e badge dei non
  // letti — prima la lista si apriva con la scheda della chiamata
  // di gruppo e ogni riga aveva un grosso pulsante «Apri».
  root.innerHTML = `<div class="chat-list">${conversations.map(conv => {
    const otherId = chatOtherParticipant(conv, me.id);
    const otherName = (conv.names && conv.names[otherId]) || 'Persona';
    const unread = chatUnreadFor(conv, me.id);
    const presence = presenceById.get(String(otherId));
    const whenText = chatTimeLabel(conv.lastMessageAt);
    return `<button class="chat-row" type="button" data-conv-open="${escapeHtml(conv.id)}">
      <span class="list-avatar">${avatarInnerHtml({ name: otherName, photoURL: photoById.get(String(otherId)) || '' })}${presence?.online ? '<span class="presence-dot" aria-hidden="true"></span>' : ''}</span>
      <span class="chat-row-main">
        <span class="chat-row-top"><strong>${escapeHtml(otherName)}</strong><span class="chat-row-time">${escapeHtml(whenText)}</span></span>
        <span class="chat-row-sub">${escapeHtml(conv.lastMessageText || 'Nessun messaggio ancora')}</span>
        ${presence?.label ? `<span class="presence-label ${presence.online ? 'online' : ''}">${escapeHtml(presence.label)}</span>` : ''}
      </span>
      ${unread ? `<span class="nav-badge chat-unread">${unread}</span>` : ''}
    </button>`;
  }).join('')}</div>` + groupCard;
  root.querySelectorAll('[data-conv-open]').forEach(btn => btn.addEventListener('click', () => {
    messagesUi.openId = btn.dataset.convOpen;
    renderMessages();
  }));
  bindGroupCallStart(root, conversations);
}

// Persone distinte con cui ho una conversazione: sono le persone
// che posso invitare in una videochiamata di gruppo.
function peopleFromConversations(conversations, meId) {
  const people = new Map();
  for (const conv of conversations || []) {
    for (const pid of Array.isArray(conv.participants) ? conv.participants : []) {
      const id = String(pid);
      if (id === String(meId) || people.has(id)) continue;
      people.set(id, { id, name: (conv.names && conv.names[id]) || 'Persona' });
    }
  }
  return [...people.values()];
}

function bindGroupCallStart(root, conversations) {
  const btn = root.querySelector('[data-group-call-start]');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    const me = novitaMe();
    const unavailable = videoCallUnavailableReason();
    if (unavailable) { toast(unavailable); return; }
    const people = peopleFromConversations(conversations, me.id);
    const chosen = await pickPeople({
      title: 'Videochiamata di gruppo: chi inviti?',
      note: 'Scegli almeno due persone. Entreranno dalla loro app, se ce l’hanno aperta.',
      people, preselectedIds: [], minSelected: 2
    });
    if (!chosen) return;
    if (callUi.callId) { toast('Hai già una chiamata aperta: chiudila prima di iniziarne un’altra.'); return; }
    const result = await callService.startGroupCall(me, chosen, {}).catch(() => ({ ok: false, errors: ['Non sono riuscito ad avviare la videochiamata di gruppo: controlla la connessione e riprova.'] }));
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    openCallScreen(result.item, 'caller');
    sendCallPush(result.item, chosen.map(p => p.id));
  });
}

// Selettore persone condiviso (avvio gruppo e «aggiungi persone»
// a chiamata in corso): mostra le caselle, risolve con le persone
// scelte oppure null se si annulla. Mai un pannello muto: con
// l'elenco vuoto spiega il primo passo.
let peoplePickerResolve = null;
function pickPeople({ title, note, people, preselectedIds = [], minSelected = 1 }) {
  const overlay = $('#people-picker-overlay');
  if (!overlay) return Promise.resolve(null);
  if (peoplePickerResolve) peoplePickerResolve(null);
  const titleEl = $('#people-picker-title');
  if (titleEl) titleEl.textContent = title;
  const noteEl = $('#people-picker-note');
  if (noteEl) noteEl.textContent = note || '';
  const list = $('#people-picker-list');
  if (list) {
    list.innerHTML = people.length
      ? people.map(p => `<label><input type="checkbox" value="${escapeHtml(p.id)}" ${preselectedIds.map(String).includes(String(p.id)) ? 'checked' : ''}><span>${escapeHtml(p.name)}</span></label>`).join('')
      : '<p class="muted">Non hai ancora conversazioni con nessuno: prima vai su «Persone» e tocca «✉️ Scrivi» vicino a un nome, poi potrai invitare quella persona qui.</p>';
  }
  const confirmBtn = $('#people-picker-confirm');
  if (confirmBtn) {
    confirmBtn.textContent = minSelected > 1 ? `Conferma (almeno ${minSelected} persone)` : 'Conferma le persone scelte';
    confirmBtn.dataset.min = String(minSelected);
  }
  overlay.hidden = false;
  return new Promise(resolve => { peoplePickerResolve = resolve; });
}
function closePeoplePicker(value) {
  const overlay = $('#people-picker-overlay');
  if (overlay) overlay.hidden = true;
  const resolve = peoplePickerResolve;
  peoplePickerResolve = null;
  if (resolve) resolve(value);
}
function confirmPeoplePicker() {
  const list = $('#people-picker-list');
  if (!list) { closePeoplePicker(null); return; }
  const checked = [...list.querySelectorAll('input[type="checkbox"]:checked')];
  const min = Number($('#people-picker-confirm')?.dataset.min || 0);
  if (checked.length < min) { toast(`Scegli almeno ${min} persone per continuare.`); return; }
  const byId = new Map();
  list.querySelectorAll('label').forEach(label => {
    const input = label.querySelector('input[type="checkbox"]');
    const name = label.querySelector('span')?.textContent || 'Persona';
    if (input) byId.set(String(input.value), name);
  });
  closePeoplePicker(checked.map(input => ({ id: String(input.value), name: byId.get(String(input.value)) || 'Persona' })));
}

// Allegati della chat (foto, video, vocali — aggiunti il
// 2026-12-28 sera su richiesta di Ivan): il file viene caricato
// sullo stesso spazio esterno delle storie e dei video
// (Cloudinary, preset non firmato) e il messaggio porta solo
// l'indirizzo del file. La registrazione vocale usa il
// microfono del dispositivo (MediaRecorder): nessun file resta
// sul telefono, parte solo l'audio registrato quando si invia.
let chatAudio = { recorder: null, stream: null, chunks: [], timer: null, startedAt: 0 };
function stopChatAudioTracks() {
  if (chatAudio.timer) { clearInterval(chatAudio.timer); chatAudio.timer = null; }
  if (chatAudio.recorder && chatAudio.recorder.state !== 'inactive') {
    try { chatAudio.recorder.stop(); } catch { /* già fermo */ }
  }
  if (chatAudio.stream) {
    for (const track of chatAudio.stream.getTracks()) { try { track.stop(); } catch { /* traccia già chiusa */ } }
  }
  if (chatAudio.audioCtx) { try { chatAudio.audioCtx.close(); } catch { /* contesto già chiuso */ } }
  chatAudio = { recorder: null, stream: null, chunks: [], timer: null, startedAt: 0, peak: 0, analyser: null, audioCtx: null };
}

// Emoticon del pannello interno della chat (release 1.4.8): le
// più usate, inserite come testo nel messaggio. Nessun servizio
// esterno: sono caratteri Unicode, li mostra ogni telefono.
const CHAT_EMOJIS = ['😀', '😁', '😂', '🤣', '😊', '😍', '😘', '😎', '🤩', '😢', '😭', '😡', '👍', '👎', '👏', '🙏', '💪', '🔥', '⭐', '❤️', '💙', '💚', '🎉', '🎂', '🍕', '🍺', '☕', '⚽', '🚗', '🏠', '💼', '🔧', '🔨', '⚡', '✅', '❌', '❓', '💡', '📷', '🎵', '🌍', '🇮🇹', '👋', '🤝', '😴', '🤔', '😅', '🙂', '😉', '🥰'];

// Reazioni rapide sui messaggi (1.7.6 — difetto reale del
// 2027-01-01: «nei messaggi non mi può mettere nel cuore né mi
// piace»). Il meccanismo di reazione ESISTEVA già dalla 1.5.5
// (chatReactions, conteggi e sincronizzazione in tempo reale
// provati dai test), ma l'unica porta era il dischetto 😊 da
// 23px sotto la bolla, che apriva il selettore completo sulla
// categoria «Recenti»: vuota per chi non l'aveva mai usato, e
// mostrava «Nessuna emoji trovata» — cuore e pollice invisibili,
// sembravano non esistere. Ora il dischetto apre una STRISCIA
// RAPIDA con le reazioni che servono sempre (cuore e mi piace
// in testa), applicate con UN tocco tramite reactToMessage; il
// «＋» in fondo alla striscia apre il selettore completo per
// qualsiasi altra emoji.
const CHAT_QUICK_REACTIONS = ['❤️', '👍', '😂', '😮', '😢', '👏', '🔥'];

function chatMediaHtml(m) {
  if (!m) return '';
  // Sticker (1.7.1, punto 14): personali = immagine salvata;
  // del pacchetto base = emoji grande. Nessun mediaUrl serve
  // per quelli base.
  if (m.mediaType === 'sticker') {
    if (m.mediaUrl) return `<img class="chat-sticker-img" src="${escapeHtml(m.mediaUrl)}" alt="Sticker inviato in questa conversazione" loading="lazy">`;
    if (m.stickerEmoji) return `<span class="chat-sticker-emoji" aria-label="Sticker">${escapeHtml(m.stickerEmoji)}</span>`;
    return '';
  }
  // Condivisione (1.7.1, punto 18): anteprima del post o del
  // video condiviso; il tocco lo apre nell'app (post nella
  // Home, video nel flusso Video).
  if (m.mediaType === 'condivisione') {
    const kind = m.sharedKind === 'video' ? 'video' : 'post';
    const icon = kind === 'video' ? '🎬' : '🖼️';
    const title = m.sharedTitle || (kind === 'video' ? 'Video condiviso' : 'Post condiviso');
    return `<button type="button" class="chat-shared-card" data-shared-open="${escapeHtml(m.sharedId || '')}" data-shared-kind="${kind}">${m.mediaUrl ? `<img class="chat-shared-thumb" src="${escapeHtml(m.mediaUrl)}" alt="" loading="lazy">` : `<span class="chat-shared-icon" aria-hidden="true">${icon}</span>`}<span class="chat-shared-text"><strong>${kind === 'video' ? 'Video' : 'Post'} condiviso</strong><span>${escapeHtml(title)}</span><span class="chat-shared-open">Tocca per aprire</span></span></button>`;
  }
  if (!m.mediaUrl) return '';
  // Vocali: si riproducono dalla versione MP3 dello stesso file
  // (audioPlaybackUrl): il .webm registrato dal telefono, su
  // alcune WebView, si vedeva ma non si sentiva (prova reale
  // 1.4.6). Foto e video restano all'indirizzo originale.
  const url = escapeHtml(m.mediaType === 'audio' ? audioPlaybackUrl(m.mediaUrl) : m.mediaUrl);
  if (m.mediaType === 'foto') return `<img class="chat-media" src="${url}" alt="Foto inviata in questa conversazione" loading="lazy">`;
  // GIF animate (1.4.8): <img> semplice — il browser riproduce
  // l'animazione da solo; nessun player, nessuna conversione.
  // L'indirizzo è quello ANIMATO del fornitore (la catena di
  // mapGiphyItem non contiene mai le versioni *_still). SENZA
  // loading="lazy" (1.7.2, nota GIF di Gaia: «funzionano ma si
  // bloccano»): su Safari/iOS un'immagine GIF caricata in modo
  // pigro dentro la vista che scorre può restare ferma al primo
  // fotogramma — la GIF in chat si carica subito e si muove.
  if (m.mediaType === 'gif') return `<img class="chat-media chat-gif" src="${url}" alt="GIF animata inviata in questa conversazione">`;
  if (m.mediaType === 'video') return `<video class="chat-media" src="${url}" controls preload="metadata" playsinline></video>`;
  // Doppia sorgente (1.7.0): prima l'MP3 derivato (si sente
  // ovunque), poi il file ORIGINALE com'è stato caricato — se
  // una forma non parte su un telefono, il lettore prova
  // l'altra da solo. Prima c'era solo l'MP3 derivato: se la
  // derivazione non corrispondeva al file vero, il vocale
  // restava muto per chi lo riceveva.
  if (m.mediaType === 'audio') {
    const original = escapeHtml(m.mediaUrl);
    return url === original
      ? `<audio class="chat-audio" src="${url}" controls preload="metadata"></audio>`
      : `<audio class="chat-audio" controls preload="metadata"><source src="${url}" type="audio/mpeg"><source src="${original}"></audio>`;
  }
  return '';
}

// Aggiornamento IN LOCO delle spunte (1.7.2 — specifica
// spunte di Gaia): quando cambiano SOLO le letture (readBy) o
// gli ascolti (playedBy), le ✓ diventano ✓✓ nella bolla già a
// schermo, senza ridisegnare il filo. Prima il giro di
// controllo saltava TUTTO il giro se l'utente aveva il campo
// di scrittura a fuoco con del testo dentro: le spunte
// restavano a una finché non si riapriva la chat.
function refreshThreadTicksInPlace(root, freshMessages, otherId) {
  for (const m of freshMessages || []) {
    const anchor = root.querySelector(`[data-msg-react="${String(m.id)}"]`);
    const bubble = anchor?.closest('.chat-bubble');
    if (!bubble) continue;
    const receipt = messageReceiptFor(m, otherId);
    const ticksEl = bubble.querySelector('.chat-ticks');
    if (ticksEl) {
      const want = receipt.read ? '✓✓' : '✓';
      if (ticksEl.textContent !== want) ticksEl.textContent = want;
      ticksEl.classList.toggle('read', receipt.read);
    }
    if (receipt.played && !bubble.querySelector('.chat-played')) {
      const line = bubble.querySelector('.chat-meta-line');
      if (line) {
        const span = document.createElement('span');
        span.className = 'chat-played';
        span.textContent = '🎧 Ascoltato';
        line.insertBefore(span, ticksEl || null);
      }
    }
  }
}

async function renderConversationThread(root, me) {
  stopChatAudioTracks();
  const conv = await chatService.getConversation(messagesUi.openId).catch(() => null);
  if (!conv) { messagesUi.openId = null; return renderMessages(); }
  const otherId = chatOtherParticipant(conv, me.id);
  const otherName = (conv.names && conv.names[otherId]) || 'Persona';
  await chatService.markConversationRead(conv.id, me.id).catch(() => {});
  updateMessagesBadge();
  const serverMessages = await chatService.listMessages(conv.id).catch(() => []);
  // Le bolle ottimistiche in attesa si disegnano in coda, in
  // ordine di scrittura (1.7.7): sono già «mie» e si riconoscono
  // dal campo optimistic — niente reazioni né spunte finché il
  // server non conferma.
  const messages = [...serverMessages, ...(optimisticChatMessages.get(conv.id) || [])];
  // Reazioni emoji ai messaggi (1.5.5): chip sotto le bolle.
  const chatReactions = await chatService.listMessageReactions(conv.id).catch(() => []);
  // Testata stile bozza (allineamento 1.4.8): avatar con pallino
  // di presenza, nome e «In linea ora» / «Ultimo accesso …» sotto
  // il nome — nel prototipo approvato la presenza sta proprio qui,
  // nella testata della conversazione.
  let otherProfile = null;
  if (typeof accountService.listProfiles === 'function') {
    try { otherProfile = (await accountService.listProfiles()).find(p => String(p.id) === String(otherId)) || null; } catch { otherProfile = null; }
  }
  const otherPresence = presenceInfo(otherProfile || {});
  root.innerHTML = `
    <div class="card chat-thread">
      <div class="thread-head">
        <button class="secondary thread-icon-btn" type="button" data-conv-back aria-label="Torna a tutte le conversazioni" title="Torna a tutte le conversazioni">⬅</button>
        <span class="list-avatar">${avatarInnerHtml({ name: otherName, photoURL: otherProfile?.photoURL || '' })}${otherPresence.online ? '<span class="presence-dot" aria-hidden="true"></span>' : ''}</span>
        <div class="list-avatar-text">
          <strong>${escapeHtml(otherName)}</strong>
          ${otherPresence.label ? `<span class="presence-label ${otherPresence.online ? 'online' : ''}">${escapeHtml(otherPresence.label)}</span>` : ''}
        </div>
        <div class="thread-actions">
          <button class="secondary thread-icon-btn" type="button" data-call-start aria-label="Videochiama ${escapeHtml(otherName)}" title="Videochiama ${escapeHtml(otherName)}">📹</button>
          <button class="secondary thread-icon-btn" type="button" data-group-call-thread aria-label="Videochiamata di gruppo con ${escapeHtml(otherName)} e altri" title="Videochiamata di gruppo">👥</button>
        </div>
      </div>
      <div class="chat-messages" data-chat-messages>
        ${messages.length ? messages.map(m => {
          // Bolla ottimistica (1.7.7): si disegna subito, senza
          // azioni né spunte — «Invio…» finché il server conferma.
          if (m.optimistic) {
            return `<div class="chat-bubble mine optimistic"><p>${escapeHtml(m.text || '')}</p><div class="chat-meta"><span>${escapeHtml(messageDayTimeLabel(m.createdAt))}</span><span class="chat-sending">Invio…</span></div></div>`;
          }
          const msgReactions = summarizeMessageReactions(chatReactions, m.id, me.id);
          const mineMsg = String(m.senderId) === String(me.id);
          // Riga sotto OGNI messaggio (1.7.1, punti 9 e 16):
          // giorno · orario; per i miei messaggi le spunte
          // (✓ inviato, ✓✓ letto in blu) e, per i vocali,
          // «🎧 Ascoltato» quando l'altro lo ha riprodotto.
          const receipt = mineMsg ? messageReceiptFor(m, otherId) : { read: false, played: false };
          const metaHtml = `<div class="chat-meta"><span>${escapeHtml(messageDayTimeLabel(m.createdAt))}</span>${mineMsg ? `<span class="chat-ticks${receipt.read ? ' read' : ''}" aria-label="${receipt.read ? 'Letto' : 'Inviato'}">${receipt.read ? '✓✓' : '✓'}</span>${m.mediaType === 'audio' && receipt.played ? '<span class="chat-played">🎧 Ascoltato</span>' : ''}` : ''}</div>`;
          return `<div class="chat-bubble${mineMsg ? ' mine' : ''}${m.mediaType === 'sticker' ? ' sticker-bubble' : ''}">${chatMediaHtml(m)}${m.text ? `<p>${escapeHtml(m.text)}</p>` : ''}${mineMsg ? '' : `<span>${escapeHtml(m.senderName || '')}</span>`}${metaHtml}<div class="chat-bubble-actions"><button type="button" class="chat-react-btn" data-msg-react="${escapeHtml(m.id)}" aria-label="Reagisci a questo messaggio con un'emoji">😊</button><span class="chat-quick-reactions" data-quick-for="${escapeHtml(m.id)}" hidden>${CHAT_QUICK_REACTIONS.map(kind => `<button type="button" data-msg-quick="${escapeHtml(m.id)}" data-kind="${kind}" aria-label="Reazione ${kind}">${kind}</button>`).join('')}<button type="button" data-msg-react-all="${escapeHtml(m.id)}" aria-label="Tutte le emoji per reagire" title="Tutte le emoji">＋</button></span>${msgReactions.map(r => `<button type="button" class="emoji-chip${r.mine ? ' mine' : ''}" data-msg-react-kind="${escapeHtml(m.id)}" data-kind="${escapeHtml(r.kind)}">${r.kind} ${r.count}</button>`).join('')}</div></div>`;
        }).join('') : '<p class="muted">Nessun messaggio ancora: scrivi tu il primo messaggio qui sotto.</p>'}
      </div>
      <form id="chat-form" class="form chat-form">
        <div class="emoji-panel" data-chat-emoji-panel hidden>
          ${CHAT_EMOJIS.map(e => `<button type="button" class="emoji-btn" data-emoji="${e}" aria-label="Inserisci l'emoticon ${e}">${e}</button>`).join('')}
          <button type="button" class="emoji-all-btn" data-chat-emoji-all>😊 Tutte le emoji, le GIF e gli sticker</button>
        </div>
        <input type="file" accept="image/*,video/*" data-chat-file hidden>
        <div class="chat-recording" data-chat-recording hidden>
          <p class="muted">🔴 Sto registrando… <span data-chat-rec-time>0:00</span></p>
          <div class="actions">
            <button class="primary" type="button" data-chat-rec-send>⏹ Ferma e invia il vocale</button>
            <button class="secondary" type="button" data-chat-rec-cancel>✖ Annulla la registrazione</button>
          </div>
        </div>
        <p class="muted" data-chat-status hidden></p>
        <p class="error" data-chat-error role="alert" hidden></p>
        <div class="chat-composer">
          <div class="chat-bar">
            <button class="chat-bar-btn" type="button" data-chat-attach aria-label="Foto o video dalla galleria" title="Foto o video">📷</button>
            <button class="chat-bar-btn" type="button" data-chat-gifsticker aria-label="GIF e sticker" title="GIF e sticker"><span class="chat-gifsticker-icon" aria-hidden="true">🎞️<span class="chat-gifsticker-star">🌟</span></span></button>
            <button class="chat-bar-btn" type="button" data-chat-emoji aria-expanded="false" aria-label="Emoticon" title="Emoticon">😊</button>
            <input class="chat-input" name="text" type="text" maxlength="1000" autocomplete="off" placeholder="Scrivi messaggio…" aria-label="Scrivi un messaggio a ${escapeHtml(otherName)}">
            <button class="chat-bar-btn chat-mic-btn" type="button" data-chat-record aria-label="Registra un vocale" title="Registra un vocale">🎤</button>
            <button class="chat-bar-btn chat-send-btn" type="submit" data-chat-send aria-label="Invia il messaggio" title="Invia il messaggio" hidden>➤</button>
          </div>
        </div>
      </form>
    </div>`;
  root.querySelector('[data-conv-back]').addEventListener('click', () => { messagesUi.openId = null; stopMessagesPolling(); renderMessages(); });
  root.querySelector('[data-call-start]').addEventListener('click', () => startVideoCall({ id: otherId, name: otherName }));
  root.querySelector('[data-group-call-thread]')?.addEventListener('click', async () => {
    if (callUi.callId) { toast('Hai già una chiamata aperta: chiudila prima di iniziarne un’altra.'); return; }
    const unavailable = videoCallUnavailableReason();
    if (unavailable) { toast(unavailable); return; }
    const conversations = await chatService.listConversationsFor(me.id).catch(() => []);
    const people = peopleFromConversations(conversations, me.id);
    const chosen = await pickPeople({
      title: 'Videochiamata di gruppo: chi inviti?',
      note: `${otherName} è già selezionato: scegli almeno un’altra persona. Gli invitati entrano dalla loro app, se ce l’hanno aperta.`,
      people, preselectedIds: [otherId], minSelected: 2
    });
    if (!chosen) return;
    const result = await callService.startGroupCall(me, chosen, { conversationId: conv.id }).catch(() => ({ ok: false, errors: ['Non sono riuscito ad avviare la videochiamata di gruppo: controlla la connessione e riprova.'] }));
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    openCallScreen(result.item, 'caller');
    sendCallPush(result.item, chosen.map(p => p.id));
  });
  const form = root.querySelector('#chat-form');
  const errorEl = form.querySelector('[data-chat-error]');
  const statusEl = form.querySelector('[data-chat-status]');
  const showChatError = message => { errorEl.textContent = message; errorEl.hidden = !message; };
  const showChatStatus = message => { statusEl.textContent = message; statusEl.hidden = !message; };
  // Carica un file sullo spazio esterno e invia il messaggio con
  // l'allegato. Ogni fallimento diventa un messaggio visibile:
  // mai un tocco muto (regola fissata dopo i blocchi del 2026-12-28).
  const sendChatMedia = async (file, mediaType) => {
    if (!mediaStorageAdapter || typeof mediaStorageAdapter.upload !== 'function') {
      showChatError('Lo spazio per foto e video non è configurato: l’allegato non può partire da qui.');
      return;
    }
    showChatError('');
    showChatStatus(mediaType === 'audio' ? 'Invio del vocale in corso…' : 'Invio dell’allegato in corso…');
    const uploaded = await mediaStorageAdapter.upload(file, { folder: 'mani-nel-mondo/chat' }).catch(() => null);
    if (!uploaded || !uploaded.ok) {
      showChatStatus('');
      showChatError((uploaded && uploaded.errors && uploaded.errors.join(' ')) || 'Caricamento non riuscito: controlla la connessione e riprova.');
      return;
    }
    const caption = form.querySelector('[name="text"]').value;
    const result = await chatService.sendMediaMessage(conv.id, me, { mediaUrl: uploaded.remoteUrl, mediaType, text: caption }).catch(() => ({ ok: false, errors: ['Invio non riuscito: controlla la connessione e riprova.'] }));
    showChatStatus('');
    if (!result.ok) { showChatError(result.errors.join(' ')); return; }
    form.querySelector('[name="text"]').value = '';
    renderConversationThread(root, me);
  };
  const fileInput = form.querySelector('[data-chat-file]');
  // BARRA UNICA MEDIA (1.7.2, punto C — direttiva di Gaia,
  // approvata da Ivan): TUTTI i simboli media stanno DENTRO la
  // riga di scrittura, nessuno sopra: 📷 foto/video (solo
  // simbolo, apre subito la galleria), il simbolo unico
  // GIF+sticker (apre il pannello con GIF animate, Sticker,
  // «Crea GIF» e «Crea sticker»), 😊 emoji, 🎤 microfono che
  // diventa ➤ appena c'è testo. Il foglio media separato della
  // 1.7.1 (tre voci scritte a parole sopra la barra) è sparito:
  // i pannelli di scelta si aprono al tocco come fogli, ma i
  // simboli vivono solo nella barra.
  const attachBtn = form.querySelector('[data-chat-attach]');
  attachBtn.addEventListener('click', () => { showChatError(''); fileInput.accept = 'image/*,video/*'; fileInput.click(); });
  const sendGifFromPicker = async item => {
    const result = await chatService.sendMediaMessage(conv.id, me, { mediaUrl: item.url, mediaType: 'gif', text: '' }).catch(() => ({ ok: false, errors: ['Invio non riuscito: controlla la connessione e riprova.'] }));
    if (!result.ok) { showChatError(result.errors.join(' ')); return; }
    renderConversationThread(root, me);
  };
  const sendStickerFromPicker = async sticker => {
    const payload = sticker.url
      ? { mediaUrl: sticker.url, mediaType: 'sticker', text: '' }
      : { mediaType: 'sticker', stickerEmoji: sticker.emoji, text: '' };
    const result = await chatService.sendMediaMessage(conv.id, me, payload).catch(() => ({ ok: false, errors: ['Invio non riuscito: controlla la connessione e riprova.'] }));
    if (!result.ok) { showChatError(result.errors.join(' ')); return; }
    renderConversationThread(root, me);
  };
  const openMediaPicker = initialTab => openEmojiPicker({
    mode: 'insert',
    initialTab,
    input: form.querySelector('[name="text"]'),
    onGifPick: sendGifFromPicker,
    onStickerPick: sendStickerFromPicker
  });
  // Apertura del pannello media con rete di sicurezza (1.7.4):
  // qualsiasi errore nell'apertura diventa un avviso VISIBILE
  // nella chat, mai un pulsante che sembra morto (prova reale
  // del 2026-12-31: emoticon, GIF e sticker muti senza avvisi).
  const openPanelSafely = tab => {
    showChatError('');
    try {
      if (tab === 'gif') openMediaPicker('gif');
      else openMediaPicker('emoji');
    } catch { showChatError('Il pannello di emoji, GIF e sticker non si è aperto: ricarica l’app e riprova.'); }
  };
  form.querySelector('[data-chat-gifsticker]').addEventListener('click', () => openPanelSafely('gif'));
  // Microfono ⇄ freccetta (punto 10/11): si scambiano in base
  // al contenuto della casella, a ogni battuta e dopo gli
  // inserimenti da pannello emoji.
  const textInput = form.querySelector('[name="text"]');
  const micBtn = form.querySelector('[data-chat-record]');
  const sendBtn = form.querySelector('[data-chat-send]');
  const syncComposerButtons = () => {
    const hasText = Boolean(textInput.value.trim());
    sendBtn.hidden = !hasText;
    micBtn.hidden = hasText;
  };
  textInput.addEventListener('input', syncComposerButtons);
  syncComposerButtons();
  // Emoticon (release 1.4.8): pannello interno con le emoticon
  // più usate; il tocco inserisce l'emoji nel testo, alla
  // posizione del cursore. Le emoji da tastiera del telefono
  // funzionavano già (sono testo normale): questo pannello
  // serve a chi scrive da computer o non trova l'emoji.
  const emojiPanel = form.querySelector('[data-chat-emoji-panel]');
  const emojiBtn = form.querySelector('[data-chat-emoji]');
  emojiBtn.addEventListener('click', () => {
    emojiPanel.hidden = !emojiPanel.hidden;
    emojiBtn.setAttribute('aria-expanded', String(!emojiPanel.hidden));
  });
  emojiPanel.querySelectorAll('[data-emoji]').forEach(btn => btn.addEventListener('click', () => {
    const input = form.querySelector('[name="text"]');
    const next = insertTextAtCursor(input.value, btn.dataset.emoji, input.selectionStart, input.selectionEnd);
    input.value = next.text;
    input.focus();
    try { input.setSelectionRange(next.caret, next.caret); } catch { /* campo non focalizzabile ora */ }
    syncComposerButtons();
  }));
  // Selettore COMPLETO (1.5.5): dal pannello rapido si apre il
  // selettore grande con tutte le categorie, la ricerca, i
  // recenti e la scheda GIF con ricerca: la GIF scelta parte
  // come messaggio GIF animato (indirizzo del provider, tipo
  // 'gif': nella bolla si vede animata, come le GIF di galleria).
  form.querySelector('[data-chat-emoji-all]')?.addEventListener('click', () => {
    emojiPanel.hidden = true;
    openPanelSafely('emoji');
  });
  // Reazioni ai messaggi (1.5.5): il pulsante 😊 sulla bolla
  // apre il selettore in modalità reazione; i chip ri-toccano
  // la stessa emoji (mettere/togliere/cambiare lo fa il
  // servizio chat, una reazione per persona e messaggio).
  const reactToMessage = async (messageId, kind) => {
    const result = await chatService.toggleMessageReaction(conv.id, messageId, me, kind).catch(() => ({ ok: false, errors: ['Reazione non salvata.'] }));
    if (!result.ok) { showChatError(result.errors.join(' ')); return; }
    renderConversationThread(root, me);
  };
  // Il dischetto 😊 apre la STRISCIA RAPIDA della bolla (1.7.6):
  // cuore, mi piace e le altre reazioni frequenti si mettono
  // con un tocco solo; il «＋» della striscia apre il selettore
  // completo per qualsiasi altra emoji.
  root.querySelectorAll('[data-msg-react]').forEach(btn => btn.addEventListener('click', () => {
    const strip = root.querySelector(`[data-quick-for="${String(btn.dataset.msgReact)}"]`);
    root.querySelectorAll('.chat-quick-reactions').forEach(other => { if (other !== strip) other.hidden = true; });
    if (strip) strip.hidden = !strip.hidden;
  }));
  root.querySelectorAll('[data-msg-quick]').forEach(btn => btn.addEventListener('click', () => {
    reactToMessage(btn.dataset.msgQuick, btn.dataset.kind);
  }));
  root.querySelectorAll('[data-msg-react-all]').forEach(btn => btn.addEventListener('click', () => {
    openEmojiPicker({ mode: 'reaction', onPick: emoji => reactToMessage(btn.dataset.msgReactAll, emoji) });
  }));
  root.querySelectorAll('[data-msg-react-kind]').forEach(btn => btn.addEventListener('click', () => {
    reactToMessage(btn.dataset.msgReactKind, btn.dataset.kind);
  }));
  // Conferma di ASCOLTO dei vocali (1.7.1, estensione del
  // punto 9): quando ASCOLTO un vocale ricevuto, il mittente
  // deve vedere «🎧 Ascoltato». Il primo play su ogni vocale
  // segna playedBy (e readBy) sul messaggio; il mio filo si
  // aggiorna da solo, quello del mittente al suo prossimo
  // aggiornamento. Una volta per messaggio per sessione.
  root.querySelectorAll('.chat-bubble:not(.mine) audio').forEach(audioEl => {
    const bubble = audioEl.closest('.chat-bubble');
    const reactBtn = bubble?.querySelector('[data-msg-react]');
    const messageId = reactBtn?.dataset.msgReact;
    if (!messageId) return;
    audioEl.addEventListener('play', () => {
      chatService.markMessagePlayed(conv.id, messageId, me.id).catch(() => {});
    }, { once: true });
  });
  // Apertura di un contenuto condiviso (1.7.1, punto 18): il
  // post si apre nella Home (scheda del post), il video nel
  // flusso Video alla sua posizione.
  root.querySelectorAll('[data-shared-open]').forEach(card => card.addEventListener('click', () => {
    openSharedContent(card.dataset.sharedKind, card.dataset.sharedOpen);
  }));
  fileInput.addEventListener('change', () => {
    const file = fileInput.files && fileInput.files[0];
    fileInput.value = '';
    if (!file) return;
    const mediaType = chatMediaTypeForFile(file);
    if (!mediaType) { showChatError('Questo file non è una foto, un video né una GIF: scegli un’immagine, un video o una GIF dalla galleria.'); return; }
    sendChatMedia(file, mediaType);
  });
  // Registrazione vocale: un tocco avvia, poi «Ferma e invia»
  // oppure «Annulla». Tetto di 5 minuti, fermata automatica.
  const recBox = form.querySelector('[data-chat-recording]');
  const recTime = form.querySelector('[data-chat-rec-time]');
  const recordBtn = form.querySelector('[data-chat-record]');
  const fmtRecTime = ms => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;
  recordBtn.addEventListener('click', async () => {
    showChatError('');
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      // Messaggio ONESTO per ambiente (1.7.5 — riprova reale del
      // 2027-01-01: su Chrome per iPhone getUserMedia e
      // MediaRecorder NON esistono — WebView — e il vecchio
      // testo accusava «questo dispositivo», mandando a cercare
      // permessi inesistenti). Se manca la cattura, il rimedio
      // è cambiare superficie: Safari o app installata. Se
      // manca solo il registratore, le chiamate possono
      // partire ma i vocali registrati no: si dice anche
      // questo.
      const support = browserCaptureSupport();
      if (support === 'senza-cattura') {
        showChatError('I vocali non sono disponibili in questo browser: apri Mani nel Mondo in Safari (o nell’app installata) per registrare i messaggi vocali.');
      } else {
        showChatError('Questo browser non sa registrare i vocali: apri Mani nel Mondo in Safari (o nell’app installata) per registrare i messaggi vocali.');
      }
      return;
    }
    let stream = null;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch (micError) {
      // Motivo specifico (1.7.4 — prova reale del 2026-12-31: i
      // vocali «non funzionavano» e l'unico avviso possibile era
      // quello dei permessi, anche quando il microfono era
      // OCCUPATO da un'altra chiamata/app o assente): la stessa
      // classificazione delle chiamate distingue i casi e dice
      // il rimedio giusto per ciascuno.
      const reason = agoraMediaErrorReason(micError);
      if (reason === 'permessi-camera-microfono-negati') showChatError('Microfono non autorizzato: autorizzalo nelle Impostazioni del telefono per Mani nel Mondo, poi riprova.');
      else if (reason === 'dispositivo-media-occupato') showChatError('Microfono occupato da un’altra app o da un’altra chiamata su questo telefono: chiudila e riprova.');
      else if (reason === 'contesto-non-sicuro') showChatError('Il microfono si può usare solo dall’app installata o dal sito ufficiale con connessione sicura, non da dentro un’altra app.');
      else if (reason === 'camera-microfono-non-disponibili') showChatError('Nessun microfono disponibile su questo dispositivo per l’app: riprova oppure scrivi il messaggio.');
      else showChatError('Microfono non disponibile: controlla il permesso del microfono per l’app e riprova.');
      return;
    }
    // Formato del vocale: PRIMA l'mp4 (AAC), che si riproduce su
    // ogni telefono e browser; il webm/opus resta il ripiego dove
    // l'mp4 non è registrabile (prova reale 1.4.6: vocale webm
    // arrivato ma non sentito dal ricevente).
    const mime = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus'].find(t => { try { return MediaRecorder.isTypeSupported(t); } catch { return false; } }) || '';
    let recorder = null;
    try { recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream); }
    catch { for (const track of stream.getTracks()) track.stop(); showChatError('Registrazione non riuscita su questo dispositivo: riprova.'); return; }
    chatAudio = { recorder, stream, chunks: [], timer: null, startedAt: Date.now(), peak: 0, analyser: null, audioCtx: null };
    // Misura del SUONO mentre si registra (1.7.5 — riprova
    // reale del 2027-01-01: vocali arrivati ma MUTI): un
    // analizzatore campiona il picco della traccia; se alla
    // fermata il picco non ha mai superato il rumore digitale,
    // il microfono è arrivato muto e il vocale NON si invia —
    // si avvisa chi registra, invece di spedire silenzio.
    // Tutto difensivo: senza WebAudio la misura non parte e
    // la registrazione procede come prima.
    try {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (AudioCtor) {
        const ctx = new AudioCtor();
        const sourceNode = ctx.createMediaStreamSource(stream);
        const analyserNode = ctx.createAnalyser();
        analyserNode.fftSize = 512;
        sourceNode.connect(analyserNode);
        chatAudio.audioCtx = ctx;
        chatAudio.analyser = analyserNode;
      }
    } catch { chatAudio.analyser = null; chatAudio.audioCtx = null; }
    recorder.addEventListener('dataavailable', event => { if (event.data && event.data.size) chatAudio.chunks.push(event.data); });
    recorder.start();
    recBox.hidden = false;
    recordBtn.disabled = true;
    recTime.textContent = '0:00';
    chatAudio.timer = setInterval(() => {
      const elapsed = Date.now() - chatAudio.startedAt;
      recTime.textContent = fmtRecTime(elapsed);
      if (chatAudio.analyser) {
        try {
          const samples = new Float32Array(chatAudio.analyser.fftSize);
          chatAudio.analyser.getFloatTimeDomainData(samples);
          chatAudio.peak = Math.max(chatAudio.peak, peakLevelFromSamples(samples));
        } catch { /* misura saltata: non blocca la registrazione */ }
      }
      if (elapsed >= 5 * 60 * 1000) form.querySelector('[data-chat-rec-send]')?.click();
    }, 500);
  });
  form.querySelector('[data-chat-rec-cancel]').addEventListener('click', () => {
    stopChatAudioTracks();
    recBox.hidden = true;
    recordBtn.disabled = false;
  });
  form.querySelector('[data-chat-rec-send]').addEventListener('click', () => {
    const { recorder, chunks } = chatAudio;
    if (!recorder) return;
    if (chatAudio.timer) { clearInterval(chatAudio.timer); chatAudio.timer = null; }
    const type = recorder.mimeType || 'audio/webm';
    const elapsedMs = Date.now() - (chatAudio.startedAt || Date.now());
    // Vocale MUTO scartato (1.7.5): la misura del suono c'era e
    // il picco non ha mai superato il rumore digitale — il
    // microfono non ha catturato niente. Non si spedisce
    // silenzio: si ferma tutto e si avvisa chi ha registrato.
    const silentRecording = Boolean(chatAudio.analyser) && elapsedMs >= 500 && recordingIsSilent(chatAudio.peak);
    recorder.addEventListener('stop', () => {
      if (silentRecording) {
        stopChatAudioTracks();
        showChatError('Il microfono non ha registrato nessun suono: controlla che non sia coperto o in uso da un’altra app, poi riprova a registrare.');
        return;
      }
      // Nome dal formato VERO (1.7.0, voiceFileNameForMime):
      // prima tutto ciò che non era mp4/ogg diventava «.webm»
      // anche se il telefono aveva registrato AAC o 3GPP — il
      // file arrivava con l'estensione sbagliata e il ricevente
      // lo riproduceva muto.
      const { name } = voiceFileNameForMime(type);
      const blob = new Blob(chunks, { type });
      const file = new File([blob], name, { type });
      stopChatAudioTracks();
      // Guardia anti-vocale-vuoto (1.7.0): una registrazione
      // senza byte o troppo corta NON si invia come silenzio —
      // si dice chiaro che non è stata registrata.
      if (blob.size < 400 || elapsedMs < 500) {
        showChatError('Vocale non registrato: riprova e parla dopo aver toccato il microfono. Se resta muto, controlla il permesso del microfono per l’app.');
        return;
      }
      if (form.isConnected) sendChatMedia(file, 'audio');
    }, { once: true });
    try { recorder.stop(); } catch { stopChatAudioTracks(); }
    recBox.hidden = true;
    recordBtn.disabled = false;
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const input = form.querySelector('[name="text"]');
    const text = input.value;
    if (!String(text || '').trim()) {
      // Testo vuoto: decide il servizio, come prima (errore nel
      // modulo, nessuna bolla ottimistica).
      const empty = await chatService.sendMessage(conv.id, me, text);
      if (!empty.ok) showChatError(empty.errors.join(' '));
      return;
    }
    // INVIO OTTIMISTICO (1.7.7): la bolla compare subito con
    // «Invio…»; il campo si svuota e il filo si ridisegna senza
    // aspettare il server. Alla conferma la bolla in attesa si
    // ritira e il ridisegno mostra il messaggio vero; se l'invio
    // fallisce, la bolla si ritira, il testo torna nel campo e
    // l'errore si legge nel modulo — mai un invio muto.
    showChatError('');
    optimisticChatSeq += 1;
    const pending = {
      id: `pending-${Date.now()}-${optimisticChatSeq}`,
      conversationId: conv.id,
      senderId: me.id,
      senderName: me.name || '',
      text: String(text).trim(),
      createdAt: new Date().toISOString(),
      readBy: [me.id],
      playedBy: [],
      optimistic: true
    };
    const queue = optimisticChatMessages.get(conv.id) || [];
    queue.push(pending);
    optimisticChatMessages.set(conv.id, queue);
    input.value = '';
    renderConversationThread(root, me);
    const result = await chatService.sendMessage(conv.id, me, text).catch(() => ({ ok: false, errors: ['Invio non riuscito: controlla la connessione e riprova.'] }));
    const remaining = (optimisticChatMessages.get(conv.id) || []).filter(item => item.id !== pending.id);
    if (remaining.length) optimisticChatMessages.set(conv.id, remaining);
    else optimisticChatMessages.delete(conv.id);
    if (!result.ok) {
      // Fallimento: prima si ridisegna (la bolla in attesa
      // sparisce), POI errore e testo si rimostrano sugli
      // elementi nuovi — scriverli prima li cancellerebbe.
      if (messagesUi.openId === conv.id && root.isConnected) await renderConversationThread(root, me);
      const currentInput = root.querySelector('#chat-form [name="text"]');
      if (currentInput && !currentInput.value) currentInput.value = text;
      const currentError = root.querySelector('[data-chat-error]');
      if (currentError) { currentError.textContent = result.errors.join(' '); currentError.hidden = false; }
      return;
    }
    // Conferma arrivata: se il filo è ancora aperto su questa
    // conversazione, un ridisegno mostra il messaggio vero al
    // posto della bolla in attesa (l'ascolto in tempo reale lo
    // farebbe comunque al giro successivo).
    if (messagesUi.openId === conv.id && root.isConnected) renderConversationThread(root, me);
  });
  const scroller = root.querySelector('[data-chat-messages]');
  if (scroller) scroller.scrollTop = scroller.scrollHeight;
  stopMessagesPolling();
  // Firma dello stato visibile del filo (1.7.1, punti 9 e 16):
  // non solo il NUMERO di messaggi — anche reazioni, spunte di
  // lettura e conferme di ascolto cambiano ciò che si vede.
  // Prima il giro guardava solo il conteggio: le reazioni e le
  // spunte dell'altro arrivavano solo riaprendo la chat.
  const threadSignature = (list, reactions) => JSON.stringify([
    (list || []).map(m => [m.id, (m.readBy || []).length, (m.playedBy || []).length]),
    (reactions || []).map(r => [r.messageId, r.userId, r.kind])
  ]);
  let initialSignature = threadSignature(messages, chatReactions);
  // Applicazione di un elenco fresco al filo aperto — UNA sola
  // strada (1.7.5) per le tre sorgenti di aggiornamento: il
  // giro di controllo, l'ascolto in tempo reale e il ritorno
  // in primo piano. Le regole di non-disturbo sono le stesse
  // per tutte: niente ridisegno mentre si registra; spunte
  // aggiornate in loco quando cambia solo lo stato di
  // lettura; niente ridisegno sopra il testo che l'utente sta
  // scrivendo (il giro successivo lo mostrerà).
  const applyThreadRefresh = (fresh, freshReactions) => {
    if (!fresh) return;
    if (chatAudio.recorder) return; // registrazione in corso: non ridisegnare
    const freshSignature = threadSignature(fresh, freshReactions || []);
    if (freshSignature === initialSignature) return;
    // Cambiano SOLO letture/ascolti (stessi messaggi, stesse
    // reazioni)? Aggiorna le spunte IN LOCO — anche mentre
    // l'utente sta scrivendo: niente ridisegno, niente salti.
    const sameShape = JSON.stringify(fresh.map(m => m.id)) === JSON.stringify(messages.map(m => m.id))
      && JSON.stringify((freshReactions || []).map(r => [r.messageId, r.userId, r.kind])) === JSON.stringify(chatReactions.map(r => [r.messageId, r.userId, r.kind]));
    if (sameShape) {
      refreshThreadTicksInPlace(root, fresh, otherId);
      initialSignature = freshSignature;
      return;
    }
    const input = root.querySelector('#chat-form [name="text"]');
    if (input && document.activeElement === input && input.value) return; // non disturbare chi sta scrivendo
    renderConversationThread(root, me);
  };
  const pollThreadOnce = async () => {
    const [fresh, freshReactions] = await Promise.all([
      chatService.listMessages(conv.id).catch(() => null),
      chatService.listMessageReactions(conv.id).catch(() => null)
    ]);
    applyThreadRefresh(fresh, freshReactions);
  };
  messagesUi.refreshNow = pollThreadOnce;
  // ASCOLTO IN TEMPO REALE (1.7.5 — «i messaggi arrivano
  // tardi»): dove l'archivio lo offre (Firestore), ogni
  // messaggio nuovo arriva appena il server lo conferma,
  // senza aspettare il giro. Il giro di 5 secondi resta come
  // rete di sicurezza e per le reazioni.
  try {
    messagesUi.unsubscribe = chatService.subscribeMessages(conv.id, fresh => {
      chatService.listMessageReactions(conv.id).catch(() => []).then(freshReactions => applyThreadRefresh(fresh, freshReactions));
    }, () => { /* ascolto caduto: resta il giro di controllo */ }) || null;
  } catch { messagesUi.unsubscribe = null; }
  messagesUi.timer = setInterval(async () => {
    if (currentView !== 'messages' || !messagesUi.openId) { stopMessagesPolling(); return; }
    await pollThreadOnce();
  }, 5000);
}

// ---------------------------------------------------------------
// ASSISTENTE (1.7.1, punto 17): voce propria nella barra di
// navigazione in basso (posizione decisa da Ivan). Chat di
// aiuto: come si usa l'app, una mano a scrivere post e
// descrizioni, traduzioni brevi. Le risposte arrivano dal
// token server del progetto (src/assistant.js): nessuna chiave
// qui. Se il servizio non è attivo, la schermata mostra
// «Assistente in arrivo» e l'invio è spento — mai errori.
// ---------------------------------------------------------------
const assistantUi = { messages: [], status: null, sending: false };

async function renderAssistant() {
  const root = $('#assistant-root');
  if (!root) return;
  if (assistantUi.status === null) {
    assistantUi.status = await assistantService.status().catch(() => ({ available: false }));
  }
  const available = Boolean(assistantUi.status?.available);
  // Bozza preservata tra i ridisegni (1.7.2): la schermata si
  // ridisegna a ogni scambio; il testo che l'utente sta
  // scrivendo mentre arriva la risposta NON deve sparire.
  const draft = root.querySelector('[data-assistant-form] [name="text"]')?.value || '';
  const busy = assistantUi.sending;
  root.innerHTML = `
    <div class="card">
      <p class="muted">Ciao! Sono l’assistente di <strong>Mani nel Mondo</strong>. Posso spiegarti come si usa l’app, aiutarti a scrivere un post o una descrizione di lavoro e tradurre testi brevi. ${available ? '' : `<strong>${escapeHtml(ASSISTANT_UNAVAILABLE_TEXT)}</strong>: il servizio si sta accendendo, riprova più avanti.`}</p>
      <div class="assistant-messages" data-assistant-messages>
        ${assistantUi.messages.length
          ? assistantUi.messages.map(m => `<div class="assistant-msg ${m.role === 'user' ? 'mine' : 'theirs'}">${escapeHtml(m.text)}</div>`).join('')
          : '<p class="muted">Esempi: «Come pubblico un video?», «Aiutami a scrivere un post sul mio lavoro», «Traduci “cerco lavoro come saldatore” in francese».</p>'}
      </div>
      <form class="assistant-form" data-assistant-form>
        <input name="text" type="text" maxlength="1000" autocomplete="off" placeholder="${busy ? 'Attendi la risposta…' : 'Scrivi all’assistente…'}" aria-label="Scrivi all’assistente" value="${escapeHtml(draft)}" ${available && !busy ? '' : 'disabled'}>
        <button class="chat-bar-btn chat-send-btn" type="submit" aria-label="Invia all’assistente" ${available && !busy ? '' : 'disabled'}>➤</button>
      </form>
      <p class="error" data-assistant-error role="alert" hidden></p>
    </div>`;
  const form = root.querySelector('[data-assistant-form]');
  const errorEl = root.querySelector('[data-assistant-error]');
  const listEl = root.querySelector('[data-assistant-messages]');
  if (listEl) listEl.scrollTop = listEl.scrollHeight;
  form?.addEventListener('submit', async event => {
    event.preventDefault();
    if (assistantUi.sending) return;
    const input = form.querySelector('[name="text"]');
    const text = String(input?.value || '').trim();
    if (!text) return;
    const me = accountService.currentUser();
    assistantUi.sending = true;
    if (errorEl) { errorEl.hidden = true; errorEl.textContent = ''; }
    assistantUi.messages.push({ role: 'user', text });
    if (input) input.value = '';
    renderAssistant();
    // Cronologia: i turni PRIMA di questo messaggio, con i
    // ruoli come sono (user/model); gli avvisi locali (ruolo
    // «note») NON sono parole dell'assistente e il servizio li
    // esclude e normalizza l'alternanza (src/assistant.js).
    const history = assistantUi.messages.slice(0, -1).map(m => ({ role: m.role, text: m.text }));
    let result;
    try {
      result = await assistantService.ask({ userId: me?.id || '', message: text, history });
    } catch {
      result = { ok: false, available: false, errors: [] };
    } finally {
      // Lo stato «occupato» si sblocca SEMPRE (1.7.2): un
      // errore nel giro non deve lasciare la schermata morta.
      assistantUi.sending = false;
    }
    if (result.ok) {
      assistantUi.messages.push({ role: 'model', text: result.reply });
    } else if (result.available === false) {
      // Degrado MOMENTANEO (1.7.2 — correzione del blocco dopo
      // due messaggi): un singolo fallimento a monte NON
      // spegne più l'assistente per sempre. Prima la schermata
      // fissava «non disponibile» e disattivava il campo senza
      // più ricontrollare: da lì il blocco definitivo di Gaia.
      // Ora: avviso come NOTA (fuori dalla cronologia) e stato
      // da riverificare al prossimo disegno — se il servizio
      // risponde, si riparte subito.
      assistantUi.status = null;
      assistantUi.messages.push({ role: 'note', text: 'Il servizio non ha risposto a questo messaggio: controlla la connessione e riprova, la conversazione resta qui.' });
    } else if (result.errors?.length) {
      assistantUi.messages.push({ role: 'note', text: result.errors[0] });
    }
    renderAssistant();
  });
}

// ---------------------------------------------------------------
// CONDIVISIONE NEI MESSAGGI (1.7.1, punto 18 — stile
// Instagram): il «Condividi» di ogni post e di ogni video apre
// l'elenco degli amici (conversazioni + iscritti); la scelta
// invia il contenuto come MESSAGGIO con anteprima nella
// conversazione con quella persona. L'anteprima in chat si
// tocca e apre il contenuto nell'app (openSharedContent). La
// condivisione fuori dall'app (foglio del telefono) resta come
// ultima voce del selettore.
// ---------------------------------------------------------------
let sharePickerCtx = null;
let sharePickerWired = false;

function wireSharePicker() {
  if (sharePickerWired) return;
  const sheet = $('#share-picker');
  if (!sheet) return;
  sharePickerWired = true;
  sheet.querySelector('[data-share-close]')?.addEventListener('click', closeSharePicker);
  sheet.addEventListener('click', event => { if (event.target === sheet) closeSharePicker(); });
  sheet.querySelector('[data-share-external]')?.addEventListener('click', async () => {
    const moment = sharePickerCtx?.moment;
    const text = moment ? `${moment.name} · ${moment.occupation}: ${moment.title || moment.story} — Mani nel Mondo` : 'Mani nel Mondo';
    closeSharePicker();
    if (navigator.share) { try { await navigator.share({ title: 'Mani nel Mondo', text }); } catch { /* condivisione annullata */ } }
    else if (navigator.clipboard) { await navigator.clipboard.writeText(text).catch(() => {}); toast('Testo del momento copiato: incollalo dove vuoi.'); }
    else toast('Condivisione non disponibile su questo dispositivo.');
  });
  sheet.querySelector('[data-share-list]')?.addEventListener('click', event => {
    const btn = event.target.closest('[data-share-to]');
    if (btn) sendShareTo(btn.dataset.shareTo, btn.dataset.shareName || 'Persona');
  });
}

function closeSharePicker() {
  const sheet = $('#share-picker');
  if (sheet) sheet.hidden = true;
  sharePickerCtx = null;
}

async function openSharePicker(moment) {
  if (!moment) return;
  const me = accountService.currentUser();
  if (!me) { toast('Devi essere dentro il tuo account per condividere nei messaggi.'); return; }
  sharePickerCtx = { moment };
  wireSharePicker();
  const sheet = $('#share-picker');
  if (!sheet) return;
  sheet.hidden = false;
  const listEl = sheet.querySelector('[data-share-list]');
  if (listEl) listEl.innerHTML = '<p class="muted">Carico gli amici…</p>';
  const peopleById = new Map();
  const conversations = await chatService.listConversationsFor(me.id).catch(() => []);
  for (const conv of conversations || []) {
    const otherId = chatOtherParticipant(conv, me.id);
    if (otherId) peopleById.set(String(otherId), { id: otherId, name: (conv.names && conv.names[otherId]) || 'Persona' });
  }
  const profiles = await accountService.listProfiles().catch(() => []);
  for (const p of profiles || []) {
    if (String(p.id) !== String(me.id) && !peopleById.has(String(p.id))) {
      peopleById.set(String(p.id), { id: p.id, name: p.name || 'Persona' });
    }
  }
  if (!listEl) return;
  const people = [...peopleById.values()];
  listEl.innerHTML = people.length
    ? people.map(p => `<button type="button" class="share-person" data-share-to="${escapeHtml(p.id)}" data-share-name="${escapeHtml(p.name)}"><span class="list-avatar">${avatarInnerHtml({ name: p.name })}</span><span class="share-person-name">${escapeHtml(p.name)}</span><span class="share-send-label">Invia</span></button>`).join('')
    : '<p class="muted">Non hai ancora amici da raggiungere: esplora le persone e inizia una conversazione.</p>';
}

async function sendShareTo(personId, personName) {
  const ctx = sharePickerCtx;
  const me = accountService.currentUser();
  if (!ctx || !me) return;
  const opened = await chatService.openConversation(me, { id: personId, name: personName }).catch(() => null);
  if (!opened?.ok) { toast('Non sono riuscito ad aprire la conversazione: controlla la connessione e riprova.'); return; }
  const m = ctx.moment;
  const result = await chatService.sendSharedMessage(opened.item.id, me, {
    sharedKind: m.videoId ? 'video' : 'post',
    sharedId: m.id,
    sharedTitle: m.title || m.story || '',
    sharedThumb: m.photoUrl || ''
  }).catch(() => ({ ok: false, errors: ['Invio non riuscito: controlla la connessione e riprova.'] }));
  if (!result.ok) { toast(result.errors.join(' ')); return; }
  closeSharePicker();
  toast(`Inviato a ${personName} nei Messaggi.`);
}

// Apertura di un contenuto condiviso dalla chat (punto 18):
// il video si apre nel flusso Video alla sua slide; il post
// nella Home alla sua scheda (evidenziata un momento).
function openSharedContent(kind, sharedId) {
  const id = String(sharedId || '');
  if (!id) { toast('Contenuto condiviso non più disponibile.'); return; }
  const findAndShow = (selector) => {
    let tries = 0;
    const attempt = () => {
      const el = document.querySelector(selector);
      if (el) {
        const card = el.closest('article') || el;
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.add('shared-highlight');
        setTimeout(() => card.classList.remove('shared-highlight'), 2400);
        return;
      }
      tries += 1;
      if (tries < 8) setTimeout(attempt, 350);
      else toast('Contenuto condiviso non trovato: potrebbe essere stato eliminato.');
    };
    setTimeout(attempt, 120);
  };
  if (kind === 'video') {
    navigateTo({ view: 'video', catalogMode, modal: null });
    // Il video si cerca tra le slide per il suo identificativo
    // (l'attributo data-premio-moment è quello delle visioni).
    let tries = 0;
    const attemptVideo = () => {
      const el = [...document.querySelectorAll('[data-premio-moment]')].find(node => node.dataset.premioMoment === id);
      if (el) {
        const card = el.closest('article') || el;
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.add('shared-highlight');
        setTimeout(() => card.classList.remove('shared-highlight'), 2400);
        return;
      }
      tries += 1;
      if (tries < 8) setTimeout(attemptVideo, 350);
      else toast('Contenuto condiviso non trovato: potrebbe essere stato eliminato.');
    };
    setTimeout(attemptVideo, 120);
  } else {
    navigateTo({ view: 'feed', catalogMode, modal: null });
    findAndShow(`#feed [data-react="${CSS.escape(id)}"]`);
  }
}

async function openChatWithPerson(person) {
  // Mai un pulsante muto: qualsiasi errore imprevisto del servizio
  // diventa un avviso visibile (difetto 2026-12-28: «Scrivi a …»
  // dalla mappa e da Persone non faceva niente, senza messaggi).
  try {
    const me = novitaMe();
    const result = await chatService.openConversation(me, person);
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    messagesUi.openId = result.item.id;
    navigateTo({ view: 'messages' });
    renderMessages();
  } catch {
    toast('Non sono riuscito ad aprire la chat: controlla la connessione e riprova.');
  }
}

document.addEventListener('click', event => {
  // Profilo di una persona (release 1.4.8): ogni punto con
  // data-person-open (schede Persone, ricerche, testata dei post,
  // storie) apre la vista del suo profilo.
  const personBtn = event.target.closest('[data-person-open]');
  if (personBtn) { openPersonProfile(personBtn.dataset.personOpen); return; }
  const chatBtn = event.target.closest('[data-chat-open]');
  if (chatBtn) { openChatWithPerson({ id: chatBtn.dataset.chatOpen, name: chatBtn.dataset.chatName || 'Persona' }); return; }
  const callBtn = event.target.closest('[data-call-open]');
  if (callBtn) { startVideoCall({ id: callBtn.dataset.callOpen, name: callBtn.dataset.chatName || 'Persona' }); }
});

// --- Videochiamate -------------------------------------------------

function setCallStatus(text) { const el = $('#call-status'); if (el) el.textContent = text; }
function setCallNote(text) { const el = $('#call-note'); if (el) el.textContent = text || ''; }

// Guardia cloud delle videochiamate (release 1.4.6): senza il
// cloud attivo il record della chiamata nasce nell'archivio LOCALE
// e l'altra persona non lo riceve MAI — la chiamata «non funziona»
// senza spiegazioni, come nella prova di Ivan sulla 1.4.5. Ora
// l'avvio si ferma subito con il motivo detto chiaro, e la riga
// «Stato» nel Menù dice dove guardare. Restituisce '' se si può
// partire, altrimenti il messaggio da mostrare.
function videoCallUnavailableReason() {
  return isCloudActive() ? '' : 'Le videochiamate hanno bisogno del collegamento al cloud: senza, la chiamata resta solo su questo telefono e l’altra persona non la riceve. Controlla la connessione Internet e riprova — nel Menù, la riga «Stato» deve dire «Cloud attivo».';
}

async function startVideoCall(other) {
  try {
    const me = novitaMe();
    if (callUi.callId) { toast('Hai già una chiamata aperta: chiudila prima di iniziarne un’altra.'); return; }
    const unavailable = videoCallUnavailableReason();
    if (unavailable) { toast(unavailable); return; }
    const result = await callService.startCall(me, other);
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    openCallScreen(result.item, 'caller');
    sendCallPush(result.item, [result.item.calleeId]);
  } catch {
    toast('Non sono riuscito ad avviare la videochiamata: controlla la connessione e riprova.');
  }
}

function openCallScreen(call, role) {
  callUi.callId = call.id;
  callUi.joined = false;
  callUi.muted = false;
  callUi.cameraOff = false;
  const screen = $('#call-screen');
  if (screen) screen.hidden = false;
  // Scambio dei riquadri col tocco (1.7.5 — chiesto da Ivan
  // nella riprova del 2027-01-01): toccando la PROPRIA
  // anteprima piccola, il proprio video va a tutto schermo e
  // l'altra persona finisce nel riquadro piccolo; un secondo
  // tocco rimette tutto com'era. Solo nelle chiamate 1-a-1:
  // nel gruppo vale la griglia. Lo stato si azzera a ogni
  // chiamata nuova e il cablaggio si fa una volta sola.
  const stageEl = screen?.querySelector('.call-stage');
  const localEl = $('#call-local');
  if (stageEl) stageEl.classList.remove('call-swapped');
  // A ogni chiamata nuova il riquadro proprio torna nell'angolo
  // (1.7.7): la posizione trascinata vale per questa chiamata.
  if (localEl) { localEl.style.left = ''; localEl.style.top = ''; localEl.style.right = ''; localEl.style.bottom = ''; }
  if (localEl && stageEl && !localEl.dataset.swapWired) {
    localEl.dataset.swapWired = '1';
    localEl.title = 'Tocca per ingrandire il tuo video, trascina per spostarlo';
    localEl.addEventListener('click', () => {
      // Un trascinamento appena finito NON è un tocco: lo
      // scambio non deve scattare (1.7.7).
      if (localEl.dataset.dragged === '1') { delete localEl.dataset.dragged; return; }
      const grid = $('#call-grid');
      if (grid && !grid.hidden) return; // gruppo: vale la griglia
      stageEl.classList.toggle('call-swapped');
      // Tornando piccoli si riparte dall'angolo, non da una
      // posizione trascinata a tutto schermo.
      localEl.style.left = ''; localEl.style.top = ''; localEl.style.right = ''; localEl.style.bottom = '';
    });
    // Trascinamento del riquadro PROPRIO (1.7.7 — posizione
    // finale di Ivan: il video GRANDE dell'altra persona resta
    // FERMO, il riquadro piccolo con la propria immagine si
    // sposta col dito dove si vuole). Soglia di 8px: sotto è un
    // tocco (vale lo scambio qui sopra), sopra è trascinamento.
    // La posizione resta SEMPRE dentro il palco
    // (clampDragPosition). A palco scambiato il riquadro piccolo
    // mostra l'ALTRA persona: non si trascina.
    let dragState = null;
    localEl.addEventListener('pointerdown', event => {
      if (stageEl.classList.contains('call-swapped')) return;
      const stageRect = stageEl.getBoundingClientRect();
      const rect = localEl.getBoundingClientRect();
      dragState = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        offsetX: event.clientX - rect.left,
        offsetY: event.clientY - rect.top,
        stageRect,
        width: rect.width,
        height: rect.height,
        moved: false
      };
      try { localEl.setPointerCapture(event.pointerId); } catch { /* cattura non disponibile: il movimento si segue lo stesso finché resta sul riquadro */ }
    });
    localEl.addEventListener('pointermove', event => {
      if (!dragState || event.pointerId !== dragState.pointerId) return;
      const dx = event.clientX - dragState.startX;
      const dy = event.clientY - dragState.startY;
      if (!dragState.moved && Math.hypot(dx, dy) < 8) return;
      dragState.moved = true;
      const pos = clampDragPosition({
        x: event.clientX - dragState.stageRect.left - dragState.offsetX,
        y: event.clientY - dragState.stageRect.top - dragState.offsetY,
        stageWidth: dragState.stageRect.width,
        stageHeight: dragState.stageRect.height,
        width: dragState.width,
        height: dragState.height,
        margin: 8
      });
      localEl.style.left = `${pos.x}px`;
      localEl.style.top = `${pos.y}px`;
      localEl.style.right = 'auto';
      localEl.style.bottom = 'auto';
    });
    const endDrag = event => {
      if (!dragState || event.pointerId !== dragState.pointerId) return;
      if (dragState.moved) localEl.dataset.dragged = '1';
      dragState = null;
    };
    localEl.addEventListener('pointerup', endDrag);
    localEl.addEventListener('pointercancel', endDrag);
  }
  callChrome.start();
  // Barra solo simboli (1.7.1, punto 7): icone senza scritte,
  // stato spento segnalato dal fondo rosso (classe .off) e
  // dall'etichetta parlata (aria-label) per chi usa il
  // lettore di schermo.
  const muteBtn = $('#call-mute');
  if (muteBtn) { muteBtn.textContent = '🎤'; muteBtn.classList.remove('off'); muteBtn.setAttribute('aria-label', 'Spegni il microfono'); }
  const camBtn = $('#call-camera');
  if (camBtn) { camBtn.textContent = '📷'; camBtn.classList.remove('off'); camBtn.setAttribute('aria-label', 'Spegni la camera'); }
  const moreBar = $('#call-more-bar');
  if (moreBar) moreBar.hidden = true;
  const moreBtn = $('#call-more');
  if (moreBtn) moreBtn.setAttribute('aria-expanded', 'false');
  callFilterState.id = 'nessuno';
  renderCallFilters();
  // Effetti chiusi a ogni chiamata (1.7.0): si vedono solo le
  // persone e la barra comandi; il pannello si apre col tastino.
  const filtersBox = $('#call-filters');
  if (filtersBox) filtersBox.hidden = true;
  applyCallScreenMode(call);
  if (callIsGroup(call)) {
    setCallNote('Videochiamata di gruppo: puoi uscire quando vuoi, la chiamata resta aperta per gli altri e finisce quando escono tutti. Gli invitati ricevono la notifica push anche con l’app chiusa.');
  } else {
    const other = callOtherParty(call, novitaMe().id);
    setCallStatus(role === 'caller'
      ? `Chiamata a ${other?.name || 'la persona'}… in attesa di risposta.`
      : `In collegamento con ${other?.name || 'la persona'}…`);
    setCallNote('La chiamata suona subito se l’altra persona ha l’app aperta; se ce l’ha chiusa, la avvisa la notifica push.');
  }
  startCallPolling();
}

// Imposta la schermata in base al tipo di chiamata: uno-a-uno =
// video remoto a tutto schermo; gruppo = griglia dei partecipanti
// e pulsante «Esci» (uscire non chiude la chiamata agli altri).
// Si richiama anche quando una uno-a-uno diventa di gruppo.
function applyCallScreenMode(call) {
  const me = novitaMe();
  callUi.mode = callIsGroup(call) ? 'gruppo' : 'singolo';
  if (callIsGroup(call)) callUi.currentNames = call.participantNames || {};
  const isGroup = callUi.mode === 'gruppo';
  const remote = $('#call-remote');
  if (remote) remote.hidden = isGroup;
  const grid = $('#call-grid');
  if (grid) grid.hidden = !isGroup;
  const addBtn = $('#call-add');
  if (addBtn) addBtn.hidden = false;
  const endBtn = $('#call-end');
  // Cornetta unica (1.7.1, punto 7): l'icona resta 📞; il
  // significato completo sta nell'etichetta del pulsante.
  if (endBtn) endBtn.setAttribute('aria-label', isGroup ? 'Esci dalla videochiamata di gruppo' : 'Chiudi la chiamata');
  const title = $('#call-title');
  if (title) {
    if (isGroup) {
      const total = groupCallMembers(call).length;
      title.textContent = `Videochiamata di gruppo · ${total} persone invitate`;
    } else {
      const other = callOtherParty(call, me.id);
      title.textContent = `Videochiamata con ${other?.name || 'la persona'}`;
    }
  }
  if (isGroup) refreshGroupStatus(call);
}

// Testo di stato del gruppo: chi è dentro in questo momento.
// Dalla 1.4.9 dice anche lo STATO AUDIO per partecipante
// (collegato / in attesa): il difetto della prova 1.4.8 — Laura
// non sentiva Ivan e nessuno vedeva perché — non deve più essere
// un silenzio senza spiegazioni: se un ramo audio non è
// agganciato, qui si legge «in attesa» accanto al nome.
function refreshGroupStatus(call) {
  const me = novitaMe();
  const joined = groupCallJoined(call);
  const names = joined.map(id => groupCallName(call, id) || 'Persona');
  let audioText = '';
  try {
    const mediaState = callUi.provider?.getRemoteMediaState?.() || [];
    const parts = mediaState
      .filter(entry => entry.audio !== 'assente')
      .map(entry => `${groupCallName(call, entry.uid) || 'Persona'}: ${entry.audio === 'collegato' ? 'audio collegato 🔊' : 'audio in attesa ⚠️'}`);
    if (parts.length) audioText = ` Audio — ${parts.join(' · ')}.`;
  } catch { /* stato media non leggibile: resta il testo base */ }
  setCallStatus((joined.length <= 1
    ? 'Sei dentro: in attesa che gli altri entrino nella videochiamata di gruppo…'
    : `In videochiamata di gruppo: ${names.length} persone dentro (${names.join(', ')}).`) + audioText);
}

function startCallPolling() {
  stopCallPolling();
  callUi.timer = setInterval(pollCallState, 2000);
  pollCallState();
}
function stopCallPolling() {
  if (callUi.timer) { clearInterval(callUi.timer); callUi.timer = null; }
}

async function pollCallState() {
  if (!callUi.callId) { stopCallPolling(); return; }
  const me = novitaMe();
  const call = await callService.getCall(callUi.callId).catch(() => null);
  if (!call) return;
  if (callIsGroup(call) && callUi.mode !== 'gruppo') {
    // Una uno-a-uno è stata allargata a gruppo mentre ero dentro:
    // la schermata passa alla griglia e i video si spostano lì.
    applyCallScreenMode(call);
    if (callUi.joined) syncGridFromSession(call);
  }
  if (call.status === 'in-corso' && !callUi.joined) {
    callUi.joined = true;
    if (!callIsGroup(call)) setCallStatus('Risposta ricevuta: collegamento video in corso…');
    joinCallMedia(call);
  }
  if (callIsGroup(call) && call.status !== 'chiusa') refreshGroupStatus(call);
  // Riaggancio periodico dei flussi remoti (1.4.9): ogni ~10
  // secondi il provider ritenta le sottoscrizioni audio/video
  // non agganciate, invece di lasciare un partecipante muto per
  // tutta la chiamata dopo un solo subscribe fallito. Dalla
  // 1.5.3 vale anche per le chiamate UNO-A-UNO (prima era solo
  // gruppo): è il riaggancio che rimette in moto il video
  // remoto sottoscritto ma mai partito.
  if (callUi.joined && call.status !== 'chiusa') {
    callUi.mediaTick = (callUi.mediaTick || 0) + 1;
    if (callUi.mediaTick % 5 === 0 && typeof callUi.provider?.ensureRemoteMedia === 'function') {
      callUi.provider.ensureRemoteMedia().catch(() => { /* si ritenta al prossimo giro */ });
    }
  }
  if (call.status === 'chiamata' && String(call.callerId) === String(me.id)) {
    const started = Date.parse(call.createdAt || '') || Date.now();
    if (Date.now() - started >= CALL_RING_TIMEOUT_MS) {
      const expired = await callService.expireCall(call.id, me.id).catch(() => ({ ok: false }));
      if (expired.ok) {
        stopCallPolling();
        setCallStatus(callEndReasonText('nessuna-risposta'));
        setCallNote('La persona non ha risposto entro 45 secondi e la chiamata è chiusa. Puoi riprovare oppure scriverle un messaggio.');
      }
    }
  }
  if (call.status === 'chiusa') {
    stopCallPolling();
    await leaveCallMedia();
    setCallStatus(callEndReasonText(call.endReason));
    setCallNote('La chiamata è finita: tocca il pulsante qui sotto per tornare all’app.');
  }
}

async function joinCallMedia(call) {
  const me = novitaMe();
  try {
    if (!callUi.provider) {
      callUi.provider = createAgoraStreamingProvider();
      attachCallGridHandlers(callUi.provider);
    }
    const isGroup = callIsGroup(call);
    // Nel gruppo NON si passa l'elemento remoto singolo: ogni
    // persona va nella sua cella della griglia (gestori sotto).
    const result = await callUi.provider.start({ id: call.channel }, isGroup
      ? { uid: me.id, localElement: $('#call-local') }
      : { uid: me.id, localElement: $('#call-local'), remoteElement: $('#call-remote') });
    if (result && result.mode === 'agora') {
      if (isGroup) { refreshGroupStatus(call); syncGridFromSession(call); } else { setCallStatus('Siete in videochiamata: video e audio sono collegati.'); }
      setCallNote('');
      // Sessione partita a metà (1.7.4): un dispositivo solo è
      // guasto (occupato o assente) e la chiamata va avanti con
      // l'altro — la schermata lo dice in chiaro, così chi è in
      // chiamata sa perché non si vede o non si sente, invece di
      // un silenzio senza spiegazioni.
      const issues = Array.isArray(result.mediaIssues) ? result.mediaIssues : [];
      if (issues.includes('video') && issues.includes('audio')) {
        setCallStatus('Chiamata collegata senza il tuo audio e il tuo video.');
        setCallNote('Fotocamera e microfono non sono partiti su questo telefono: gli altri ti vedono in elenco ma non ti sentono e non ti vedono. Chiudi le altre app che usano fotocamera o microfono e riprova.');
      } else if (issues.includes('video')) {
        setCallStatus('Siete in chiamata: il tuo microfono è collegato, la fotocamera no.');
        setCallNote('La tua fotocamera non è partita (occupata da un’altra app o non disponibile): gli altri ti sentono ma non ti vedono. Chiudi le altre app che usano la fotocamera e riprova.');
      } else if (issues.includes('audio')) {
        setCallStatus('Siete in videochiamata: la tua fotocamera è collegata, il microfono no.');
        setCallNote('Il tuo microfono non è partito (occupato da un’altra app o non disponibile): gli altri ti vedono ma non ti sentono. Chiudi le altre app che usano il microfono e riprova.');
      }
    } else if (result?.fallback === 'permessi-camera-microfono-negati') {
      // Permessi negati (1.4.5): il rimedio è nelle Impostazioni del
      // telefono, non un «Motivo tecnico» da leggere a metà.
      setCallStatus('Chiamata aperta, ma il video non è partito.');
      setCallNote(mediaPermissionsDeniedMessage());
    } else if (result?.fallback === 'token-mancante') {
      // Token video non arrivato (1.4.6): il generatore su Render
      // può essere addormentato o la rete assente; detto in chiaro,
      // non col solo codice tecnico.
      setCallStatus('Chiamata aperta, ma il video non è partito.');
      setCallNote('Il server dei video non ha dato il permesso di collegamento: controlla la connessione Internet e riprova tra un minuto. Se continua, chiudi la chiamata e riprova.');
    } else if (result?.fallback === 'sdk-non-raggiungibile') {
      // Componente video non caricato (1.4.6): senza rete la
      // libreria Agora non arriva e il video non può partire.
      setCallStatus('Chiamata aperta, ma il video non è partito.');
      setCallNote('Il componente video non si è caricato: controlla la connessione Internet, chiudi la chiamata e riprova.');
    } else if (result?.fallback === 'camera-microfono-non-disponibili' || result?.fallback === 'dispositivo-media-occupato' || result?.fallback === 'contesto-non-sicuro') {
      // Motivi media specifici (1.7.4): dispositivi assenti,
      // dispositivi occupati da un'altra app/chiamata, ambiente
      // non sicuro. Fino alla 1.7.3 il primo di questi cadeva nel
      // ramo generico e la schermata mostrava «Motivo tecnico:
      // camera-microfono-non-disponibili» — un codice, non una
      // spiegazione (prova reale del 2026-12-31). Ora ogni motivo
      // ha la sua frase con il rimedio, da liveFallbackUserMessage.
      setCallStatus('Chiamata aperta, ma il video non è partito.');
      setCallNote(liveFallbackUserMessage(result.fallback));
    } else {
      setCallStatus('Chiamata aperta, ma il video non è partito in questo ambiente.');
      setCallNote(`Motivo tecnico: ${result?.fallback || 'video-non-disponibile'}. La chiamata risulta aperta: potete chiuderla con il pulsante qui sotto.`);
    }
  } catch {
    setCallStatus('Chiamata aperta, ma il video non è partito in questo ambiente.');
    setCallNote('Motivo tecnico: errore di collegamento video. La chiamata risulta aperta.');
  }
}

// --- Griglia della videochiamata di gruppo -----------------------
// Ogni persona remota ha la sua cella con il nome; la disposizione
// (colonne × righe) la decide groupGridLayout in calls.js.
function attachCallGridHandlers(provider) {
  callUi.providerUnsubs.push(provider.on('user-published', ({ user, mediaType }) => {
    if (callUi.mode !== 'gruppo' || mediaType !== 'video' || !user) return;
    const cell = ensureGridCell(user.uid);
    // Fit «contain» esplicito (1.7.3): senza opzioni il player
    // usa il ritaglio predefinito e il volto si ingigantisce
    // anche nelle celle della griglia di gruppo.
    if (cell && user.videoTrack) { try { user.videoTrack.play(cell, { fit: 'contain' }); } catch { /* cella non pronta */ } }
  }));
  callUi.providerUnsubs.push(provider.on('user-left', ({ user }) => {
    if (callUi.mode !== 'gruppo' || !user) return;
    removeGridCell(user.uid);
  }));
}

function gridNameFor(uid) {
  return groupCallName({ participantNames: callUi.currentNames || {} }, uid) || 'Persona';
}

function ensureGridCell(uid) {
  const grid = $('#call-grid');
  if (!grid || uid === undefined || uid === null) return null;
  const key = String(uid);
  let cell = grid.querySelector(`[data-grid-uid="${CSS.escape(key)}"]`);
  if (!cell) {
    cell = document.createElement('div');
    cell.className = 'call-grid-cell';
    cell.dataset.gridUid = key;
    const label = document.createElement('span');
    label.className = 'call-grid-name';
    label.textContent = gridNameFor(key);
    cell.appendChild(label);
    grid.appendChild(cell);
    callUi.gridUids.add(key);
    layoutGrid();
  }
  return cell;
}

function removeGridCell(uid) {
  const grid = $('#call-grid');
  if (!grid) return;
  const key = String(uid);
  grid.querySelector(`[data-grid-uid="${CSS.escape(key)}"]`)?.remove();
  callUi.gridUids.delete(key);
  layoutGrid();
}

function layoutGrid() {
  const grid = $('#call-grid');
  if (!grid) return;
  const { columns, rows } = groupGridLayout(Math.max(1, callUi.gridUids.size));
  grid.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;
  grid.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
}

function clearGrid() {
  const grid = $('#call-grid');
  if (grid) grid.innerHTML = '';
  callUi.gridUids = new Set();
}

// Dopo l'ingresso (o dopo che una uno-a-uno è diventata gruppo)
// allinea la griglia alle persone già nel canale Agora.
function syncGridFromSession(call) {
  if (call) callUi.currentNames = call.participantNames || {};
  const session = callUi.provider?.getSession?.();
  if (!session) return;
  for (const user of session.remoteUsers || []) {
    if (!user) continue;
    const cell = ensureGridCell(user.uid);
    if (cell && user.videoTrack) { try { user.videoTrack.play(cell, { fit: 'contain' }); } catch { /* già in riproduzione */ } }
  }
  // Riaggancio audio (1.4.9): se la sottoscrizione audio di un
  // partecipante era fallita all'ingresso (l'evento Agora non si
  // ripete), qui si ritenta — è il ramo che nella prova 1.4.8
  // lasciava Laura senza l'audio di Ivan per tutta la chiamata.
  if (typeof callUi.provider?.ensureRemoteMedia === 'function') {
    callUi.provider.ensureRemoteMedia()
      .then(() => { if (callUi.mode === 'gruppo' && call) refreshGroupStatus(call); })
      .catch(() => { /* il giro di controllo ritenta */ });
  }
}

async function leaveCallMedia() {
  for (const unsub of callUi.providerUnsubs) { try { unsub(); } catch { /* già tolto */ } }
  callUi.providerUnsubs = [];
  if (callUi.provider) {
    try { await callUi.provider.stop(); } catch { /* già uscito */ }
    callUi.provider = null;
  }
  clearGrid();
  callUi.joined = false;
}

async function closeCallScreen() {
  stopCallPolling();
  callChrome.stop();
  await leaveCallMedia();
  callUi.callId = null;
  callUi.mode = 'singolo';
  callUi.currentNames = {};
  const screen = $('#call-screen');
  if (screen) screen.hidden = true;
}

async function endCallFromScreen() {
  const me = novitaMe();
  if (callUi.callId) {
    const call = await callService.getCall(callUi.callId).catch(() => null);
    if (call && call.status !== 'chiusa') {
      if (callIsGroup(call)) {
        // Nel gruppo il pulsante è «Esci»: esco io soltanto, la
        // chiamata resta aperta per le altre persone.
        await callService.leaveGroupCall(callUi.callId, me.id).catch(() => {});
        await closeCallScreen();
        toast('Sei uscito dalla videochiamata di gruppo: per gli altri resta aperta.');
        return;
      }
      await callService.endCall(callUi.callId, me.id).catch(() => {});
    }
  }
  await closeCallScreen();
  toast('Chiamata chiusa.');
}

// «➕ Aggiungi persone» a chiamata in corso: su una uno-a-uno la
// trasforma in videochiamata di gruppo, su un gruppo lo allarga.
// Gli aggiunti vedono l'invito con l'app aperta.
async function addPeopleToCall() {
  const me = novitaMe();
  if (!callUi.callId) return;
  const call = await callService.getCall(callUi.callId).catch(() => null);
  if (!call || call.status === 'chiusa') { toast('La chiamata è già chiusa.'); return; }
  const alreadyIn = callIsGroup(call)
    ? groupCallMembers(call)
    : [String(call.callerId), String(call.calleeId)];
  const conversations = await chatService.listConversationsFor(me.id).catch(() => []);
  const people = peopleFromConversations(conversations, me.id).filter(p => !alreadyIn.includes(String(p.id)));
  const chosen = await pickPeople({
    title: 'Aggiungi persone alla chiamata',
    note: 'Le persone scelte vedranno l’invito a entrare, se hanno l’app aperta.',
    people, preselectedIds: [], minSelected: 1
  });
  if (!chosen) return;
  const result = await callService.addGroupMembers(call.id, me, chosen).catch(() => ({ ok: false, errors: ['Non sono riuscito ad aggiungere le persone: controlla la connessione e riprova.'] }));
  if (!result.ok) { toast(result.errors.join(' ')); return; }
  applyCallScreenMode(result.item);
  if (callUi.joined) syncGridFromSession(result.item);
  sendCallPush(result.item, chosen.map(p => p.id));
  toast(`Ho invitato ${chosen.map(p => p.name).join(', ')}: la chiamata ora è di gruppo.`);
}

async function toggleCallMute() {
  callUi.muted = !callUi.muted;
  if (callUi.provider) await callUi.provider.setLocalAudioEnabled(!callUi.muted);
  const btn = $('#call-mute');
  if (btn) {
    btn.textContent = callUi.muted ? '🔇' : '🎤';
    btn.classList.toggle('off', callUi.muted);
    btn.setAttribute('aria-label', callUi.muted ? 'Riattiva il microfono' : 'Spegni il microfono');
  }
}

async function toggleCallCamera() {
  callUi.cameraOff = !callUi.cameraOff;
  if (callUi.provider) await callUi.provider.setLocalVideoEnabled(!callUi.cameraOff);
  const btn = $('#call-camera');
  if (btn) {
    btn.textContent = '📷';
    btn.classList.toggle('off', callUi.cameraOff);
    btn.setAttribute('aria-label', callUi.cameraOff ? 'Accendi la camera' : 'Spegni la camera');
  }
}

// Giro della fotocamera in chiamata (1.5.1): anteriore ↔
// posteriore. Il lavoro vero è del provider Agora
// (switchCamera); qui si dichiara sempre l'esito sullo schermo.
async function switchCallCamera() {
  const provider = callUi.provider;
  if (!provider || typeof provider.switchCamera !== 'function') {
    setCallNote('Il giro della fotocamera non è disponibile in questa modalità di chiamata.');
    return;
  }
  setCallNote('Cambio fotocamera…');
  const result = await provider.switchCamera();
  if (result?.ok) {
    setCallNote(result.facing === 'environment' ? 'Fotocamera posteriore attiva.' : 'Fotocamera anteriore attiva.');
  } else {
    setCallNote('Non sono riuscito a girare la fotocamera su questo telefono.');
  }
}

// Filtri video in chiamata (1.5.1): gli stessi preset delle
// dirette (LIVE_VIDEO_FILTERS), applicati alla sessione di
// CHIAMATA tramite il suo provider — NON tramite liveService,
// che è il provider delle dirette. L'esito (filtro nel flusso o
// solo in anteprima) viene dichiarato nella nota di chiamata.
const callFilterState = { id: 'nessuno' };
const callMaskState = { id: 'nessuno' };

function renderCallFilters() {
  const box = $('#call-filters');
  if (!box) return;
  const trackingOk = isFaceTrackingSupported();
  box.innerHTML = `
    <div class="fx-bar" role="group" aria-label="Filtri e maschere: scorri in orizzontale e tocca l’effetto scelto">
      ${LIVE_VIDEO_FILTERS.map(f => `<button type="button" class="chip${callFilterState.id === f.id ? ' selected' : ''}" data-call-filter="${f.id}">${escapeHtml(f.name)}</button>`).join('')}
      <span class="fx-bar-sep" aria-hidden="true">Maschere</span>
      ${FACE_EFFECTS.map(e => `<button type="button" class="chip${callMaskState.id === e.id ? ' selected' : ''}" data-call-mask="${e.id}" ${trackingOk || e.id === 'nessuno' ? '' : 'disabled'}>${e.icon} ${escapeHtml(e.name)}</button>`).join('')}
    </div>
    ${trackingOk ? '' : '<p class="call-filters-note">Tracciamento del viso non disponibile su questo dispositivo: restano i filtri colore.</p>'}`;
  box.querySelectorAll('[data-call-filter]').forEach(btn => btn.addEventListener('click', () => applyCallFilter(btn.dataset.callFilter)));
  box.querySelectorAll('[data-call-mask]').forEach(btn => btn.addEventListener('click', () => applyCallMask(btn.dataset.callMask)));
}

// Maschere sul viso in chiamata (1.6.0): l'accessorio si disegna
// nel canvas del provider, DENTRO il flusso che l'altra persona
// riceve. Se il dispositivo non traccia il viso, i pulsanti sono
// disattivati e restano solo i filtri colore (dichiarato).
async function applyCallMask(effectId) {
  const effect = faceEffectById(effectId);
  callMaskState.id = effect.id;
  renderCallFilters();
  const provider = callUi.provider;
  if (!provider || typeof provider.setFaceEffect !== 'function') {
    if (effect.id !== 'nessuno') setCallNote('Le maschere non sono disponibili in questa modalità di chiamata.');
    return;
  }
  const result = await provider.setFaceEffect(effect.id).catch(() => ({ applied: false, mode: 'non-disponibile' }));
  if (effect.id === 'nessuno') { setCallNote('Maschera tolta.'); return; }
  if (result?.mode === 'flusso') setCallNote(`Maschera «${effect.name}» attiva: la vede anche l'altra persona.`);
  else if (result?.mode === 'non-supportato') setCallNote('Tracciamento del viso non disponibile su questo dispositivo: restano solo i filtri colore.');
  else if (result?.mode === 'in-attesa') setCallNote(`Maschera «${effect.name}» scelta: si attiva appena parte la videochiamata.`);
  else setCallNote(`Maschera «${effect.name}» non attivabile su questo dispositivo.`);
}

async function applyCallFilter(filterId) {
  const preset = LIVE_VIDEO_FILTERS.find(f => f.id === filterId) || LIVE_VIDEO_FILTERS[0];
  callFilterState.id = preset.id;
  renderCallFilters();
  const provider = callUi.provider;
  if (!provider || typeof provider.applyStreamFilter !== 'function') {
    setCallNote(preset.id === 'nessuno' ? '' : 'I filtri non sono disponibili in questa modalità di chiamata.');
    return;
  }
  const result = await provider.applyStreamFilter(preset.css || '');
  if (typeof provider.setVideoFilter === 'function') provider.setVideoFilter(preset.css || '');
  if (preset.id === 'nessuno') { setCallNote('Filtro tolto.'); return; }
  if (result?.mode === 'flusso') setCallNote(`Filtro «${preset.name}» attivo: lo vede anche l'altra persona.`);
  else if (result?.mode === 'anteprima') setCallNote(`Filtro «${preset.name}» attivo solo sulla tua anteprima.`);
  else setCallNote(`Filtro «${preset.name}» scelto.`);
}

// Presenza: ogni pochi secondi si controlla se qualcuno sta
// chiamando (la schermata di arrivo compare solo con l'app
// aperta: è il limite dichiarato delle notifiche push assenti).
let badgeTimer = null;

function startPresenceLoops() {
  if (presenceTimer || !isAuthenticated()) return;
  presenceTimer = setInterval(checkIncomingCalls, 4000);
  // Promemoria del Calendario (1.7.1, punto 19): controllo
  // in-app ogni ~30 secondi, solo con l'app aperta.
  if (!calendarReminderTimer) {
    calendarReminderTimer = setInterval(checkCalendarReminders, 30000);
    checkCalendarReminders();
  }
  checkIncomingCalls();
  // Badge non letti (notifiche e messaggi): il giro da 4
  // secondi rileggeva l'INTERA collezione notifications a ogni
  // passaggio — il più pesante dei giri permanenti. Dal
  // 1.5.1: ogni 25 secondi (i badge si riallineano comunque a
  // ogni apertura di vista e dopo ogni azione). Riduzione
  // letture Firestore: il 30/12/2026 la quota gratuita Spark
  // (50.000 letture/giorno) si è esaurita a 69.000.
  refreshShellBadges().catch(() => {});
  if (!badgeTimer) badgeTimer = setInterval(() => { refreshShellBadges().catch(() => {}); }, 25000);
  // Battito di presenza ONLINE (release 1.4.8, difetto 5 della
  // prova reale 1.4.7): l'app scrive lastSeenAt sul proprio
  // profilo, così gli altri vedono «In linea ora» in Messaggi e
  // nei profili. Dal 1.5.1 ogni 60 secondi invece di 30: la
  // finestra «in linea» è 90 secondi, il battito resta dentro
  // la finestra e le scritture si dimezzano. Best-effort: se il
  // servizio non lo offre o la rete cade, non succede nulla di
  // visibile.
  if (!presenceHeartbeatTimer) {
    const beat = () => { try { accountService.touchPresence?.()?.catch?.(() => {}); } catch { /* presenza best-effort */ } };
    beat();
    presenceHeartbeatTimer = setInterval(beat, 60000);
  }
  // Rilettura delle STORIE (release 1.4.8, difetto 2 della prova
  // reale 1.4.7): la striscia in Home si ridisegnava SOLO a un
  // renderAll completo; con l'app aperta ferma in Home, la storia
  // appena pubblicata da un'altra persona non compariva mai finché
  // non si cambiava schermata. Dal 1.5.1: ogni 60 secondi invece
  // di 20 (ogni giro legge l'intera collezione stories) e MAI
  // mentre il visualizzatore storie è aperto (il refresh in
  // visione concorreva coi blocchi della storia aperta).
  if (!storiesRefreshTimer) {
    storiesRefreshTimer = setInterval(() => {
      if (isAuthenticated() && currentView === 'feed' && !isStoryViewerOpen()) renderStories().catch(() => {});
    }, 60000);
  }
}

let presenceHeartbeatTimer = null;
let storiesRefreshTimer = null;

async function checkIncomingCalls() {
  if (!isAuthenticated()) return;
  const me = novitaMe();
  if (callUi.incomingId) {
    const current = await callService.getCall(callUi.incomingId).catch(() => null);
    if (!current || current.status !== 'chiamata') hideIncomingCall();
    return;
  }
  if (callUi.groupIncomingId) {
    const current = await callService.getCall(callUi.groupIncomingId).catch(() => null);
    if (!current || current.status === 'chiusa'
      || groupCallJoined(current).includes(String(me.id))
      || !current.participantIds?.map(String).includes(String(me.id))) hideGroupCallInvite();
    return;
  }
  if (callUi.callId) return;
  const incoming = await callService.incomingCallFor(me.id).catch(() => null);
  if (incoming) {
    const started = Date.parse(incoming.createdAt || '') || Date.now();
    if (Date.now() - started >= CALL_RING_TIMEOUT_MS) {
      await callService.expireCall(incoming.id, me.id).catch(() => {});
      return;
    }
    callUi.incomingId = incoming.id;
    const text = $('#incoming-call-text');
    if (text) text.textContent = `${incoming.callerName || 'Una persona'} ti sta videochiamando. Tocca «Accetta la videochiamata» per rispondere con video e audio, oppure «Rifiuta la videochiamata».`;
    const overlay = $('#incoming-call-overlay');
    if (overlay) overlay.hidden = false;
    startInAppRing();
    return;
  }
  // Invito a una videochiamata di gruppo già in corso: compare
  // solo con l'app aperta, come per le uno-a-uno.
  const groupIncoming = await callService.incomingGroupCallFor(me.id).catch(() => null);
  if (!groupIncoming) return;
  callUi.groupIncomingId = groupIncoming.id;
  const total = groupCallMembers(groupIncoming).length;
  const inside = groupCallJoined(groupIncoming).length;
  const text = $('#group-call-text');
  if (text) text.textContent = `${groupIncoming.callerName || 'Una persona'} ha avviato una videochiamata di gruppo con ${total} persone (${inside} già dentro). Tocca «Entra nella videochiamata di gruppo» per partecipare con video e audio, oppure «Non ora».`;
  const overlay = $('#group-call-overlay');
  if (overlay) overlay.hidden = false;
  startInAppRing();
}

// Squillo IN-APP (release 1.4.8, difetto 7 della prova reale
// 1.4.7): con l'app VIVA, quando compare l'overlay di chiamata
// in arrivo ora suona anche la suoneria — prima l'overlay era
// MUTO e lo «squillo» esisteva solo come attesa silenziosa. Il
// suono è lo stesso file del canale nativo (assets/
// chiamata_ringtone.wav, generato da tools/genera-suoneria.mjs)
// riprodotto in loop finché l'overlay è visibile; si ferma a
// risposta, rifiuto o scomparsa della chiamata. Best-effort: se
// il browser blocca l'audio senza interazione, resta l'overlay.
let inAppRingAudio = null;
let inAppRinging = false;
function startInAppRing() {
  if (inAppRinging) return;
  inAppRinging = true;
  try {
    if (!inAppRingAudio) {
      inAppRingAudio = new Audio('assets/chiamata_ringtone.wav');
      inAppRingAudio.loop = true;
    }
    inAppRingAudio.currentTime = 0;
    const played = inAppRingAudio.play();
    if (played && typeof played.catch === 'function') played.catch(() => {});
  } catch { /* audio non disponibile: l'overlay resta il segnale */ }
}
function stopInAppRing() {
  inAppRinging = false;
  try {
    if (inAppRingAudio) { inAppRingAudio.pause(); inAppRingAudio.currentTime = 0; }
  } catch { /* già fermo */ }
}

function hideGroupCallInvite() {
  callUi.groupIncomingId = null;
  stopInAppRing();
  const overlay = $('#group-call-overlay');
  if (overlay) overlay.hidden = true;
}

async function joinIncomingGroupCall() {
  const me = novitaMe();
  const id = callUi.groupIncomingId;
  hideGroupCallInvite();
  if (!id) return;
  const result = await callService.joinGroupCall(id, me.id);
  if (!result.ok) { toast(result.errors.join(' ')); return; }
  openCallScreen(result.item, 'member');
}

async function declineIncomingGroupCall() {
  const me = novitaMe();
  const id = callUi.groupIncomingId;
  hideGroupCallInvite();
  if (!id) return;
  const result = await callService.declineGroupCall(id, me.id);
  toast(result.ok ? 'Va bene: non ti ripropongo questa videochiamata di gruppo.' : result.errors.join(' '));
}

function hideIncomingCall() {
  callUi.incomingId = null;
  stopInAppRing();
  const overlay = $('#incoming-call-overlay');
  if (overlay) overlay.hidden = true;
}

async function acceptIncomingCall() {
  const me = novitaMe();
  const id = callUi.incomingId;
  hideIncomingCall();
  if (!id) return;
  const result = await callService.acceptCall(id, me.id);
  if (!result.ok) { toast(result.errors.join(' ')); return; }
  openCallScreen(result.item, 'callee');
}

async function rejectIncomingCall() {
  const me = novitaMe();
  const id = callUi.incomingId;
  hideIncomingCall();
  if (!id) return;
  const result = await callService.rejectCall(id, me.id);
  toast(result.ok ? 'Videochiamata rifiutata.' : result.errors.join(' '));
}

$('#incoming-call-accept')?.addEventListener('click', acceptIncomingCall);
$('#incoming-call-reject')?.addEventListener('click', rejectIncomingCall);
$('#group-call-join')?.addEventListener('click', joinIncomingGroupCall);
$('#group-call-decline')?.addEventListener('click', declineIncomingGroupCall);
$('#call-end')?.addEventListener('click', endCallFromScreen);
$('#call-mute')?.addEventListener('click', toggleCallMute);
$('#call-camera')?.addEventListener('click', toggleCallCamera);
$('#call-switch-camera')?.addEventListener('click', switchCallCamera);
// Riga comandi in più (1.7.1, punto 7): il pulsante ⋯ nella
// barra apre/chiude la riga con Effetti e Aggiungi persone —
// la barra principale resta solo simboli essenziali.
$('#call-more')?.addEventListener('click', () => {
  const bar = $('#call-more-bar');
  const btn = $('#call-more');
  if (!bar) return;
  bar.hidden = !bar.hidden;
  if (btn) btn.setAttribute('aria-expanded', String(!bar.hidden));
});
// Effetti in chiamata (1.7.0, stessa regola delle dirette):
// filtri e maschere sono NASCOSTI all'avvio — sullo schermo si
// vedono solo le persone che si parlano e la barra comandi; il
// tastino «✨ Effetti» nella barra apre e richiude il pannello.
$('#call-effects')?.addEventListener('click', () => {
  const box = $('#call-filters');
  if (box) box.hidden = !box.hidden;
});
$('#call-add')?.addEventListener('click', addPeopleToCall);
// Tocco sullo schermo di chiamata (1.5.3): i comandi a scomparsa
// riappaiono e il conto dei ~3 secondi riparte. Anche i tocchi
// sui pulsanti arrivano qui in risalita: ri-mostrano i comandi
// senza interferire col pulsante premuto.
$('#call-screen')?.addEventListener('pointerdown', () => callChrome.show(), { passive: true });
$('#call-screen')?.addEventListener('click', () => callChrome.show());
$('#people-picker-confirm')?.addEventListener('click', confirmPeoplePicker);
$('#people-picker-cancel')?.addEventListener('click', () => closePeoplePicker(null));

// ------------------------------------------------------------------
// BENVENUTO GUIDATO (release 1.2.6, principio di Ivan: «l'app deve
// aiutare da sola a capire cosa fare»). Alla prima apertura dopo
// la registrazione compare un riquadro con le 3 cose principali da
// provare; i pulsanti portano diritti alla sezione giusta. Si
// mostra una volta sola: chiuderlo o usarlo lo spegne per sempre
// su questo dispositivo.
// ------------------------------------------------------------------
const WELCOME_KEY = 'mani-welcome-pending';
function maybeShowWelcome() {
  const box = $('#welcome-box');
  if (!box) return;
  let pending = false;
  try { pending = localStorage.getItem(WELCOME_KEY) === '1'; } catch { pending = false; }
  box.hidden = !(pending && isAuthenticated());
}
function dismissWelcome() {
  try { localStorage.removeItem(WELCOME_KEY); } catch { /* archivio non disponibile */ }
  const box = $('#welcome-box');
  if (box) box.hidden = true;
}
$('#welcome-close')?.addEventListener('click', dismissWelcome);
document.querySelectorAll('[data-welcome-go]').forEach(btn => btn.addEventListener('click', () => {
  const target = btn.dataset.welcomeGo;
  dismissWelcome();
  if (target === 'live') {
    navigateTo({ view: 'live', catalogMode, modal: null });
    return;
  }
  if (target === 'map') {
    navigateTo({ view: 'esplora', catalogMode, esploraTab: 'mappa', modal: null });
    return;
  }
  openNovitaFeature('sfida-nazioni');
}));

// ------------------------------------------------------------------
// Sezione «Novità» — le 30 funzioni approvate da Ivan (descrittori in
// novita.js). Ogni funzione è un pannello che si apre dalla lista:
// i contenuti passano dal novitaService, che usa lo stesso archivio
// degli altri servizi (Firestore in cloud, locale in demo).
// ------------------------------------------------------------------
let novitaOpenKey = null;
let pausaJokeIndex = 0;
let pausaTimer = null;

function novitaMe() {
  return {
    id: currentAccountId(),
    name: currentDisplayName(),
    occupation: currentOccupation(),
    country: currentCountry()
  };
}

async function novitaPeople() {
  // Persone per Mappa, Recensioni e Passaparola: in cloud i profili
  // veri degli iscritti (Firestore); in demo locale gli esempi.
  if (demoContentVisible()) {
    return EXAMPLE_PROFILES.map(p => ({ id: p.id, name: p.name, occupation: p.occupation, country: p.country, city: p.city || '', bio: p.story || '' }));
  }
  if (typeof accountService.listProfiles === 'function') {
    try { return await accountService.listProfiles(); } catch { return []; }
  }
  return [];
}

// Legge un testo a voce nella lingua indicata (codice dell'elenco
// unico o etichetta BCP-47). Se il dispositivo NON ha una voce per
// quella lingua, non legge con la voce sbagliata: restituisce false
// e chi chiama lo dichiara, mostrando almeno il testo tradotto.
function speakText(text, lang) {
  try {
    const synth = window.speechSynthesis;
    if (!synth) { toast('Lettura a voce non disponibile su questo dispositivo.'); return false; }
    const entry = translationLanguage(lang);
    const tag = entry ? entry.speech : (lang || 'it-IT');
    const voices = typeof synth.getVoices === 'function' ? synth.getVoices() : [];
    const voice = entry ? findVoiceForLang(voices, entry.code) : null;
    if (entry && voices.length && !voice) return false;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = tag;
    if (voice) utterance.voice = voice;
    synth.speak(utterance);
    return true;
  } catch { toast('Lettura a voce non riuscita.'); return false; }
}

// Icone delle piastrelle del Menù (bozza approvata, 1.5.1):
// ogni funzione ha la sua pastiglia colorata 42px con l'icona,
// come nel prototipo — fino alla 1.5.0 le piastrelle avevano
// solo nome, chip e descrizione. Il colore è quello del gruppo.
const NOVITA_ICONS = {
  mappa: '🗺️', 'prima-dopo': '🔁', mercatino: '🧰', bacheca: '📌', badge: '🎖️',
  chiedi: '🙋', cv: '📄', fiera: '🎪', 'foto-turno': '📸', gruppi: '👥',
  impara: '🎓', 'lavoratore-mese': '🏅', listino: '💶', maestro: '🧑‍🏭', meteo: '🌦️',
  'muro-anni': '🏅', 'padre-figlio': '👨‍👧', passaparola: '📣', pausa: '☕', radio: '📻',
  recensioni: '⭐', 'scambio-turni': '🔄', 'sfida-nazioni': '🌍', sos: '🆘',
  'traduttore-cantiere': '🗣️', traduzione: '🌐', 'trova-collega': '🔎', trucco: '💡',
  'turno-notte': '🌙', viaggia: '🧳'
};
const NOVITA_GROUP_COLORS = { 1: '#123c69', 2: '#7c3aed', 3: '#0e7490', 4: '#b45309', 5: '#1c7c43' };

let aiPanelOpen = false;

async function renderNovita() {
  const root = document.querySelector('#novita-root');
  if (!root) return;
  const active = document.activeElement;
  if (active && root.contains(active) && ['INPUT', 'TEXTAREA', 'SELECT'].includes(active.tagName)) return;
  let html = `
    <div class="card novita-card">
      <button class="novita-head" type="button" data-ai-toggle>
        <strong>🤖 Intelligenza Artificiale — Crea i tuoi video</strong><span>${aiPanelOpen ? 'Chiudi' : 'Apri'}</span>
      </button>
      <p class="muted">Crea video con l’AI da una frase o da una foto e pagali con le monete comprate: scegli tipo, livello e durata, vedi il costo prima e confermi tu.</p>
      ${aiPanelOpen ? '<div class="novita-panel" data-ai-panel><p class="muted">Caricamento…</p></div>' : ''}
    </div>`;
  for (const group of NOVITA_GROUPS) {
    html += `<h3 class="novita-group">${escapeHtml(t('novita.g' + group.id))}</h3>`;
    for (const feature of NOVITA_FEATURES.filter(f => f.group === group.id)) {
      const open = novitaOpenKey === feature.key;
      html += `<div class="card novita-card">
        <button class="novita-head" type="button" data-novita-toggle="${feature.key}">
          <span class="novita-icon" style="background:${NOVITA_GROUP_COLORS[group.id] || '#475569'}" aria-hidden="true">${NOVITA_ICONS[feature.key] || '🧰'}</span>
          <strong>${escapeHtml(featureUiName(feature))}</strong><span>${open ? t('novita.close') : t('novita.open')}</span>
        </button>
        <p class="muted">${escapeHtml(feature.desc)}</p>
        ${open ? `<div class="novita-panel" id="novita-panel-${feature.key}"><p class="muted">Caricamento…</p></div>` : ''}
      </div>`;
    }
  }
  root.innerHTML = html;
  root.querySelector('[data-ai-toggle]')?.addEventListener('click', () => {
    aiPanelOpen = !aiPanelOpen;
    renderNovita();
  });
  if (aiPanelOpen) {
    const aiPanel = root.querySelector('[data-ai-panel]');
    if (aiPanel) {
      try { await renderAiPanel(aiPanel); } catch (error) { console.warn('Sezione AI non caricata:', error); }
    }
  }
  root.querySelectorAll('[data-novita-toggle]').forEach(btn => btn.addEventListener('click', () => {
    novitaOpenKey = novitaOpenKey === btn.dataset.novitaToggle ? null : btn.dataset.novitaToggle;
    renderNovita();
  }));
  if (novitaOpenKey) {
    const feature = novitaFeature(novitaOpenKey);
    if (feature) {
      try { await renderNovitaPanel(feature); }
      catch (error) {
        // Mai più il pannello fermo su «Caricamento…» in silenzio
        // (difetto Giochi e sfide della prova reale 1.4.9): il
        // fallimento si vede, col codice tecnico, e si può
        // riprovare da qui.
        console.warn('Novità non caricata:', error);
        const panel = root.querySelector(`#novita-panel-${feature.key}`);
        if (panel) {
          panel.innerHTML = `
            <p class="error" role="alert">Sezione non caricata: ${escapeHtml(techErrorCode(error))}</p>
            <div class="actions"><button class="secondary" type="button" data-novita-retry>Riprova</button></div>`;
          panel.querySelector('[data-novita-retry]')?.addEventListener('click', () => renderNovita());
        }
      }
    }
  }
}



// ------------------------------------------------------------------
// PAGAMENTI VELOCI STRIPE CONNECT (blocco F, release 1.3.0) —
// schermate. Gate: senza l'account Stripe di Mani nel Mondo attivo
// sul server, i pulsanti mostrano «Pagamenti in attivazione» e non
// si addebita nulla. Con il servizio attivo: il vincitore paga in
// pochi secondi nel foglio sicuro Stripe (i dati carta non
// toccano mai i nostri server), l'ordine diventa «pagato» SOLO
// dopo la rilettura dello stato dal server, e parte il riepilogo
// automatico in chat. Commissione 6% mostrata in chiaro.
// ------------------------------------------------------------------
let paymentsServerCache = { at: 0, status: null };

async function paymentsServerStatus() {
  if (paymentsServerCache.status && Date.now() - paymentsServerCache.at < 30000) return paymentsServerCache.status;
  let status = { available: false, mode: 'gate', publishableKey: '' };
  try {
    const response = await fetch(`${AI_SERVER_BASE}/payments/status`);
    if (response.ok) status = await response.json();
  } catch { /* server non raggiungibile: resta il gate */ }
  paymentsServerCache = { at: Date.now(), status };
  return status;
}

async function sellerProfileById(userId) {
  if (typeof accountService.listProfiles === 'function') {
    try {
      const people = await accountService.listProfiles();
      const found = people.find(p => String(p.id) === String(userId));
      if (found) return found;
    } catch { /* si ripiega sul profilo minimo */ }
  }
  const me = accountService.currentUser();
  if (me && String(me.id) === String(userId)) return me;
  return { id: userId, name: '', sellerActive: false, stripeOnboarded: false, stripeAccountId: '' };
}

async function payOrderFlow(order, noteEl, cardSlot) {
  const say = text => { if (noteEl) noteEl.textContent = text; };
  const status = await paymentsServerStatus();
  if (!status.available) {
    say('Pagamenti in attivazione: il pagamento in app si accende quando l’account Stripe di Mani nel Mondo è attivo. Per ora concorda pagamento e consegna in chat col venditore: nessun addebito è stato fatto.');
    return;
  }
  if (!status.publishableKey || typeof window.Stripe !== 'function') {
    say('Foglio di pagamento sicuro non disponibile su questo dispositivo: riprova dall’app o concorda il pagamento in chat.');
    return;
  }
  say('Preparo il pagamento sicuro…');
  let checkout;
  try {
    const response = await fetch(`${AI_SERVER_BASE}/payments/checkout`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId: order.id, productName: order.productName, totalCents: orderTotalCents(order), sellerAccountId: order.sellerStripeAccountId })
    });
    checkout = await response.json();
    if (!response.ok) throw new Error(checkout.error || 'Pagamento non avviato.');
  } catch (error) { say(`Pagamento non avviato: ${error.message}`); return; }
  const attached = await paymentsService.attachPaymentIntent(order.id, checkout.paymentIntentId);
  if (!attached.ok) { say(attached.errors.join(' ')); return; }
  const stripe = window.Stripe(status.publishableKey);
  const elements = stripe.elements();
  cardSlot.innerHTML = `
    <form data-pay-form class="form">
      <label>Carta di pagamento (foglio sicuro Stripe)<div data-pay-card class="stripe-card-slot"></div></label>
      <p class="error" data-pay-error role="alert"></p>
      <button class="primary" type="submit">Paga ora ${formatEuroCents(orderTotalCents(order))}</button>
    </form>`;
  const cardEl = elements.create('card');
  cardEl.mount(cardSlot.querySelector('[data-pay-card]'));
  cardSlot.querySelector('[data-pay-form]').addEventListener('submit', async event => {
    event.preventDefault();
    const errEl = cardSlot.querySelector('[data-pay-error]');
    say('Pagamento in corso…');
    const confirmed = await stripe.confirmCardPayment(checkout.clientSecret, { payment_method: { card: cardEl } });
    if (confirmed.error) { if (errEl) errEl.textContent = `Pagamento non riuscito: ${confirmed.error.message}`; say(''); return; }
    // Mai fidarsi del solo client: lo stato si rilegge dal server.
    let intentStatus = null;
    try {
      const response = await fetch(`${AI_SERVER_BASE}/payments/intent/${encodeURIComponent(checkout.paymentIntentId)}`);
      if (response.ok) intentStatus = await response.json();
    } catch { /* resta non confermato */ }
    const marked = await paymentsService.markPaid(order.id, checkout.paymentIntentId, intentStatus?.status || '');
    if (!marked.ok) { say(marked.errors.join(' ')); return; }
    await paymentsService.sendOrderSummaryIfNeeded(order.id, accountService.currentUser()).catch(() => {});
    toast('Pagamento riuscito: ordine pagato, riepilogo inviato in chat.');
    cardSlot.innerHTML = '';
    say('✅ Pagato. Il venditore prepara la spedizione: gli stati dell’ordine sono qui sotto e in chat.');
    renderAll();
  });
}

async function renderOrders() {
  const root = $('#orders-root');
  if (!root || !isAuthenticated()) return;
  const me = accountService.currentUser();
  if (!me) return;
  let html = '';
  // Collegamento Stripe del venditore (solo commercianti).
  if (isSellerProfile(me)) {
    const status = await paymentsServerStatus().catch(() => ({ available: false, mode: 'gate' }));
    if (!status.available) {
      html += `<div class="shop-stripe-card"><h4>💳 Pagamenti in app — Stripe</h4>
        <p><strong>Pagamenti in attivazione.</strong> Quando l’account Stripe di Mani nel Mondo sarà attivo, qui colleghi il tuo account Stripe (con il tuo IBAN) e i clienti potranno pagarti in app in pochi secondi. Intanto puoi fare vetrina e aste: pagamento e consegna si concordano in chat.</p></div>`;
    } else if (!canSellerAcceptPayments(me)) {
      html += `<div class="shop-stripe-card"><h4>💳 Pagamenti in app — Stripe</h4>
        <p>Collega il tuo account Stripe per ricevere i pagamenti in app: la registrazione guidata ti chiede anche l’IBAN. Commissione Mani nel Mondo: <strong>6%</strong> sul totale pagato (prodotto + spedizione), mostrata in chiaro in ogni riepilogo.</p>
        <div class="actions"><button class="primary" type="button" id="stripe-connect-btn">Collega il tuo account Stripe</button>
        <button class="secondary" type="button" id="stripe-verify-btn">Ho finito la registrazione: verifica lo stato</button></div>
        <p class="error" id="stripe-connect-error" role="alert"></p></div>`;
    } else {
      html += `<div class="shop-stripe-card"><h4>💳 Pagamenti in app — Stripe</h4>
        <p><strong>Pagamenti attivi</strong> sul tuo account Stripe collegato: i clienti pagano in app e ricevi il netto (totale − commissione 6%) sul tuo conto.</p></div>`;
    }
  }
  const orders = await paymentsService.listOrdersFor(me.id).catch(() => []);
  const fmtStatus = o => o.status === 'in-attesa' ? `⏳ In attesa di pagamento (scade ${new Date(o.expiresAt).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })})` : o.status === 'pagato' ? '✅ Pagato' : o.status === 'spedito' ? '📦 Spedito' : '⌛ Scaduto senza pagamento';
  html += `<h4>I tuoi ordini (${orders.length})</h4>` + (orders.length ? orders.map(o => {
    const mine = String(o.sellerId) === String(me.id);
    return `<div class="catalog-item"><strong>${escapeHtml(o.productName)}</strong>
      <span>${mine ? `Vendita a ${escapeHtml(o.buyerName || 'un compratore')}` : `Acquisto da ${escapeHtml(o.sellerName || 'un venditore')}`} · ${fmtStatus(o)}${o.secondChance ? ' · Second Chance' : ''}</span>
      <span>Prezzo ${formatEuroCents(o.priceCents)} + spedizione ${formatEuroCents(o.shippingCents)} = totale <strong>${formatEuroCents(orderTotalCents(o))}</strong>${mine ? ` · commissione 6%: ${formatEuroCents(o.feeCents)} · tuo netto: <strong>${formatEuroCents(o.netCents)}</strong>` : ''}</span>
      <div class="actions">
        ${!mine && o.status === 'in-attesa' ? `<button class="primary" type="button" data-order-pay="${escapeHtml(o.id)}">Paga ora ${formatEuroCents(orderTotalCents(o))}</button>` : ''}
        ${mine && o.status === 'pagato' ? `<button class="secondary" type="button" data-order-ship="${escapeHtml(o.id)}">Segna come spedito</button>` : ''}
        ${mine && o.status === 'scaduto' && o.auctionId ? `<button class="secondary" type="button" data-order-second="${escapeHtml(o.id)}">Offri al secondo offerente (Second Chance)</button>` : ''}
      </div>
      <p class="muted" data-order-note="${escapeHtml(o.id)}"></p><div data-order-card="${escapeHtml(o.id)}"></div>
    </div>`;
  }).join('') : '<p class="muted">Ancora nessun ordine: gli ordini nascono dalle aste vinte e dai «Compra ora» in vetrina durante le dirette di vendita.</p>');
  if (root.innerHTML !== html) root.innerHTML = html;

  const connectBtn = root.querySelector('#stripe-connect-btn');
  if (connectBtn) connectBtn.addEventListener('click', async () => {
    const errEl = root.querySelector('#stripe-connect-error');
    try {
      const response = await fetch(`${AI_SERVER_BASE}/payments/connect-link`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accountId: me.stripeAccountId || '', email: me.email || '' })
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Collegamento non riuscito.');
      await accountService.updateProfile({ stripeAccountId: payload.accountId });
      window.open(payload.url, '_blank');
      if (errEl) errEl.textContent = 'Registrazione Stripe aperta in una nuova pagina: completala e poi torna qui e tocca «Verifica lo stato».';
    } catch (error) { if (errEl) errEl.textContent = error.message; }
  });
  const verifyBtn = root.querySelector('#stripe-verify-btn');
  if (verifyBtn) verifyBtn.addEventListener('click', async () => {
    const errEl = root.querySelector('#stripe-connect-error');
    try {
      const fresh = accountService.currentUser();
      const response = await fetch(`${AI_SERVER_BASE}/payments/account/${encodeURIComponent(fresh.stripeAccountId || '')}`);
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Stato non disponibile.');
      if (payload.onboarded) {
        await accountService.updateProfile({ stripeOnboarded: true });
        toast('Pagamenti attivi: il tuo account Stripe è collegato.');
        renderAll();
      } else if (errEl) errEl.textContent = 'Registrazione Stripe non ancora completa: finisci tutti i passaggi (anche l’IBAN) e riprova.';
    } catch (error) { if (errEl) errEl.textContent = error.message; }
  });
  root.querySelectorAll('[data-order-pay]').forEach(btn => btn.addEventListener('click', async () => {
    const order = await paymentsService.getOrder(btn.dataset.orderPay);
    const noteEl = root.querySelector(`[data-order-note="${CSS.escape(btn.dataset.orderPay)}"]`);
    const cardSlot = root.querySelector(`[data-order-card="${CSS.escape(btn.dataset.orderPay)}"]`);
    if (orderIsExpired(order)) {
      await paymentsService.expireOrderIfNeeded(order.id);
      if (noteEl) noteEl.textContent = 'Ordine scaduto: i 15 minuti per pagare sono passati. Il venditore può offrirlo al secondo offerente.';
      renderAll();
      return;
    }
    payOrderFlow(order, noteEl, cardSlot);
  }));
  root.querySelectorAll('[data-order-ship]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await paymentsService.markShipped(btn.dataset.orderShip, accountService.currentUser());
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast('Ordine segnato come spedito.');
    renderAll();
  }));
  root.querySelectorAll('[data-order-second]').forEach(btn => btn.addEventListener('click', async () => {
    const order = await paymentsService.getOrder(btn.dataset.orderSecond);
    const auction = order ? await shopService.getAuction(order.auctionId) : null;
    if (!auction) { toast('Asta non trovata per la Second Chance.'); return; }
    const result = await paymentsService.offerSecondChance(auction, accountService.currentUser());
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast(`Second Chance offerta a ${result.item.buyerName || 'il secondo offerente'}: ha 15 minuti per pagare.`);
    renderAll();
  }));
}

// ------------------------------------------------------------------
// MANI NEL MONDO SHOP (blocco E, release 1.3.0) — schermate.
// Profilo commerciante (ragione sociale + partita IVA, piano di
// lancio gratuito), prodotti con spedizione a prezzo fisso,
// vetrina nelle dirette di vendita, aste in diretta (fisse o
// prolungate, con prezzo di riserva nascosto) e riepilogo
// automatico in chat a vendita conclusa. Nessun pagamento dentro
// l'app: pagamento e consegna si concordano in chat col venditore.
// ------------------------------------------------------------------
const shopUi = { timer: null, liveId: null };

function shopEuroToCents(value) {
  const n = Number(String(value ?? '').replace(',', '.'));
  if (!Number.isFinite(n) || n < 0) return null;
  return Math.round(n * 100);
}

async function renderShopSection() {
  const root = $('#shop-root');
  if (!root || !isAuthenticated()) return;
  const me = accountService.currentUser();
  if (!me) return;
  if (!isSellerProfile(me)) {
    root.innerHTML = `
      <p class="view-guide">👉 Qui vendi in diretta con Mani nel Mondo Shop: mostri i tuoi prodotti agli spettatori e puoi aprire aste in diretta. Primo passo: attiva il profilo commerciante qui sotto.</p>
      <p>Possono vendere solo i <strong>commercianti con partita IVA</strong>. Dichiarala qui: è solo un controllo di formato (11 cifre con cifra di controllo), nessuna verifica legale. L'offerta di lancio: <strong>prime 100 aziende gratis per 3 mesi</strong> (piano «lancio gratuito»); dopo il lancio l'uso delle dirette di vendita sarà a pagamento.</p>
      <form id="seller-activate-form" class="form">
        <label>Ragione sociale <input name="businessName" maxlength="120" required placeholder="Esempio: Ferramenta Rossi S.r.l."></label>
        <label>Partita IVA (11 cifre) <input name="vat" inputmode="numeric" maxlength="11" required placeholder="Esempio: 12345678903"></label>
        <p class="error" id="seller-error" role="alert"></p>
        <button class="primary" type="submit">Attiva Mani nel Mondo Shop</button>
      </form>`;
    root.querySelector('#seller-activate-form').addEventListener('submit', async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = Object.fromEntries(new FormData(form));
      const result = await shopService.activateSeller({ businessName: data.businessName, vat: data.vat });
      const errEl = root.querySelector('#seller-error');
      if (!result.ok) { if (errEl) errEl.textContent = result.errors.join(' '); return; }
      toast('Mani nel Mondo Shop attivo: ora puoi creare prodotti e fare dirette di vendita.');
      renderAll();
    });
    return;
  }
  const products = await shopService.listProductsFor(me.id).catch(() => []);
  root.innerHTML = `
    <p class="view-guide">👉 Sei un commerciante Mani nel Mondo Shop: crea le schede prodotto qui, poi avvia una «Diretta di vendita» dalla sezione Dirette e mettile in vetrina o all'asta.</p>
    <p><strong>${escapeHtml(me.sellerBusinessName)}</strong> · P.IVA ${escapeHtml(me.sellerVat)} · Piano: <strong>lancio gratuito</strong> (prime 100 aziende, 3 mesi gratis).</p>
    <h4>Crea un prodotto</h4>
    <form id="shop-product-form" class="form">
      <label>Nome del prodotto <input name="name" maxlength="80" required placeholder="Esempio: Trapano avvitatore 18V"></label>
      <div class="grid2">
        <label>Prezzo (€) <input name="price" inputmode="decimal" required placeholder="Esempio: 49,90"></label>
        <label>Spedizione (€) <input name="shipping" inputmode="decimal" value="0,00" required placeholder="0,00 = gratuita"></label>
      </div>
      <label>Foto del prodotto (facoltativa) <input name="photo" type="file" accept="image/*"></label>
      <label>Breve descrizione <textarea name="description" rows="2" maxlength="300" placeholder="Condizioni, misure, cosa include"></textarea></label>
      <p class="error" id="shop-product-error" role="alert"></p>
      <button class="primary" type="submit">Salva il prodotto</button>
    </form>
    <p class="muted">Prezzo e spedizione si vedono sempre insieme, in vetrina e nelle aste. Il pagamento si concorda col venditore in chat: in app non si paga.</p>
    <h4>I tuoi prodotti (${products.length})</h4>
    ${products.length ? products.map(p => `
      <div class="catalog-item">
        ${p.photoUrl ? `<img class="catalog-photo" src="${escapeHtml(p.photoUrl)}" alt="">` : ''}
        <strong>${escapeHtml(p.name)}</strong>
        <span>${formatEuroCents(p.priceCents)} + spedizione ${formatEuroCents(p.shippingCents)} = ${formatEuroCents(shopTotalCents(p.priceCents, p.shippingCents))}</span>
        ${p.description ? `<span>${escapeHtml(p.description)}</span>` : ''}
        <div class="actions"><button class="secondary" type="button" data-shop-product-delete="${escapeHtml(p.id)}">Elimina il prodotto</button></div>
      </div>`).join('') : '<p class="muted">Ancora nessun prodotto: creane uno col modulo qui sopra, poi avvia una diretta di vendita.</p>'}`;
  root.querySelector('#shop-product-form').addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const errEl = root.querySelector('#shop-product-error');
    const priceCents = shopEuroToCents(data.price);
    const shippingCents = shopEuroToCents(data.shipping);
    if (priceCents === null || priceCents <= 0) { if (errEl) errEl.textContent = 'Prezzo non valido: scrivi un importo maggiore di zero (es. 49,90).'; return; }
    if (shippingCents === null) { if (errEl) errEl.textContent = 'Spedizione non valida: scrivi 0,00 per la spedizione gratuita o un importo (massimo 999,99 €).'; return; }
    let photoUrl = '';
    const file = form.querySelector('[name="photo"]')?.files?.[0];
    if (file && mediaStorageAdapter) {
      const uploaded = await mediaStorageAdapter.upload(file, { folder: 'mani-nel-mondo/shop' }).catch(() => null);
      if (uploaded?.ok && uploaded.remoteUrl) photoUrl = uploaded.remoteUrl;
      else if (errEl) errEl.textContent = 'Foto non caricata (connessione o servizio foto): il prodotto viene salvato senza foto.';
    }
    const result = await shopService.createProduct(accountService.currentUser(), { name: data.name, priceCents, shippingCents, photoUrl, description: data.description });
    if (!result.ok) { if (errEl) errEl.textContent = result.errors.join(' '); return; }
    toast('Prodotto salvato: lo trovi nelle tue dirette di vendita.');
    renderAll();
  });
  root.querySelectorAll('[data-shop-product-delete]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await shopService.deleteProduct(accountService.currentUser(), btn.dataset.shopProductDelete);
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast('Prodotto eliminato.');
    renderAll();
  }));
}

function stopLiveShopPolling() {
  if (shopUi.timer) { clearInterval(shopUi.timer); shopUi.timer = null; }
  shopUi.liveId = null;
}

function setupLiveShop(panel, live, isHost) {
  const giftsDiv = panel.querySelector('.live-gifts');
  if (!giftsDiv) return;
  if (!panel.querySelector('#live-shop-root')) {
    const wrap = document.createElement('div');
    wrap.id = 'live-shop-root';
    giftsDiv.insertAdjacentElement('afterend', wrap);
  }
  if (shopUi.liveId !== live.id) {
    stopLiveShopPolling();
    shopUi.liveId = live.id;
    // Giro vetrina della diretta: ogni 10 secondi (1.5.1, era
    // 3) e con lettura del SINGOLO documento (vedi
    // refreshLiveShop): prima ogni giro rileggeva l'intera
    // collezione lives per ritrovare una sola diretta.
    shopUi.timer = setInterval(() => { refreshLiveShop(live.id).catch(() => {}); }, 10000);
  }
  refreshLiveShop(live.id).catch(() => {});
}

async function refreshLiveShop(liveId) {
  const panel = $('#live-panel');
  const wrap = panel ? panel.querySelector('#live-shop-root') : null;
  if (!wrap || !isAuthenticated()) return;
  const me = accountService.currentUser();
  if (!me) return;
  // Singolo documento invece dell'intera collezione (1.5.1):
  // getLive legge UN documento lives; la diretta si considera
  // attiva solo se è ancora «in-diretta».
  const liveDoc = await liveService.getLive(liveId).catch(() => null);
  const live = liveDoc && liveDoc.state === 'in-diretta' ? liveDoc : null;
  if (!live) { wrap.innerHTML = ''; return; }
  const isHost = String(live.hostId) === String(me.id);
  const hostSeller = isHost && isSellerProfile(me);
  let html = '';

  // Pannello del venditore: vetrina e aste sui propri prodotti.
  if (hostSeller && live.isSaleLive) {
    const products = await shopService.listProductsFor(me.id).catch(() => []);
    html += `<div class="card shop-host-panel"><strong>🛍️ Mani nel Mondo Shop — i tuoi prodotti in questa diretta</strong>
      ${products.length ? products.map(p => `
        <div class="catalog-item"><strong>${escapeHtml(p.name)}</strong><span>${formatEuroCents(p.priceCents)} + spedizione ${formatEuroCents(p.shippingCents)}</span>
          <div class="actions">
            <button class="secondary" type="button" data-shop-showcase="${escapeHtml(p.id)}">${live.showcaseProductId === p.id ? '✔ In vetrina ora' : 'Metti in vetrina'}</button>
            <button class="secondary" type="button" data-shop-auction-open="${escapeHtml(p.id)}">Metti all’asta</button>
          </div>
          <div data-shop-auction-form="${escapeHtml(p.id)}"></div>
        </div>`).join('') : '<p class="muted">Non hai ancora prodotti: creali dal tuo profilo, sezione «Mani nel Mondo Shop».</p>'}
      ${live.showcaseProductId ? '<div class="actions"><button class="secondary" type="button" data-shop-showcase="">Togli la vetrina</button></div>' : ''}
    </div>`;
  }

  // Vetrina: un prodotto in sovrimpressione per tutti.
  if (live.showcaseProductId) {
    const product = await shopService.getProduct(live.showcaseProductId).catch(() => null);
    if (product) {
      html += `<div class="card shop-showcase"><strong>🛍️ In vetrina — Mani nel Mondo Shop</strong>
        ${product.photoUrl ? `<img class="catalog-photo" src="${escapeHtml(product.photoUrl)}" alt="">` : ''}
        <p><strong>${escapeHtml(product.name)}</strong></p>
        <p>Prezzo: <strong>${formatEuroCents(product.priceCents)}</strong> · Spedizione: <strong>${formatEuroCents(product.shippingCents)}</strong> · Totale: <strong>${formatEuroCents(shopTotalCents(product.priceCents, product.shippingCents))}</strong></p>
        ${product.description ? `<p>${escapeHtml(product.description)}</p>` : ''}
        <p class="muted">Il pagamento si concorda col venditore in chat: in app non si paga.</p>
        ${!isHost ? `<div class="actions"><button class="primary" type="button" data-shop-buy="${escapeHtml(product.id)}">Compra ora — ${formatEuroCents(shopTotalCents(product.priceCents, product.shippingCents))}</button><button class="secondary" type="button" data-shop-contact="${escapeHtml(live.hostId)}">✉️ Contatta il venditore</button></div>
        <p class="muted" data-shop-buy-note></p><div data-shop-buy-card></div>` : ''}
      </div>`;
    }
  }

  // Asta in corso o appena chiusa su questa diretta.
  const auctions = await shopService.listAuctionsForLive(live.id).catch(() => []);
  const open = auctions.find(x => x.status === 'aperta');
  const lastClosed = auctions.filter(x => x.status === 'chiusa').sort((x, y) => String(y.endsAt).localeCompare(String(x.endsAt)))[0];
  const auction = open || lastClosed;
  if (auction) {
    if (auction.status === 'aperta' && auctionTimeLeftMs(auction) <= 0) {
      await shopService.closeAuctionIfExpired(auction.id).catch(() => {});
      return refreshLiveShop(liveId);
    }
    const current = auctionCurrentPriceCents(auction);
    const minNext = auctionMinNextBidCents(auction);
    const leftSec = Math.ceil(auctionTimeLeftMs(auction) / 1000);
    const isSeller = String(auction.sellerId) === String(me.id);
    if (auction.status === 'aperta') {
      html += `<div class="card shop-auction"><strong>🔨 Asta in diretta — Mani nel Mondo Shop</strong>
        ${auction.photoUrl ? `<img class="catalog-photo" src="${escapeHtml(auction.photoUrl)}" alt="">` : ''}
        <p><strong>${escapeHtml(auction.productName)}</strong></p>
        <p>Offerta attuale: <strong>${formatEuroCents(current)}</strong>${auction.highestBidderName ? ` di ${escapeHtml(auction.highestBidderName)}` : ' (prezzo di partenza)'} · Spedizione: <strong>${formatEuroCents(auction.shippingCents)}</strong> · Tempo rimasto: <strong>${leftSec} s</strong>${auction.mode === 'prolungata' ? ' · Asta prolungata: un rilancio negli ultimi 10 secondi fa ripartire il timer da 10 secondi' : ''}</p>
        ${isSeller ? '<p class="muted">Sei il venditore: non puoi rilanciare sulla tua asta. L’esito comparirà qui allo scadere.</p>' : `
        <p>Offerta + spedizione ${formatEuroCents(auction.shippingCents)}: rilancia almeno <strong>${formatEuroCents(minNext)}</strong>.</p>
        <div class="actions">
          <button class="secondary" type="button" data-shop-bid-quick="100">+1 €</button>
          <button class="secondary" type="button" data-shop-bid-quick="500">+5 €</button>
          <button class="secondary" type="button" data-shop-bid-quick="1000">+10 €</button>
        </div>
        <form class="form" data-shop-bid-form>
          <label>La tua offerta (€) <input name="amount" inputmode="decimal" required placeholder="Almeno ${formatEuroCents(minNext)}"></label>
          <p class="error" data-shop-bid-error role="alert"></p>
          <button class="primary" type="submit">Rilancia ora</button>
        </form>`}
      </div>`;
    } else {
      const outcomeHtml = auction.outcome === 'venduta'
        ? `<p><strong>🏆 Venduto a ${escapeHtml(auction.highestBidderName || 'uno spettatore')} per ${formatEuroCents(auction.highestBidCents)}</strong> + spedizione ${formatEuroCents(auction.shippingCents)} = totale <strong>${formatEuroCents(shopTotalCents(auction.highestBidCents, auction.shippingCents))}</strong>. Venditore e vincitore sono collegati in chat privata col riepilogo: pagamento e consegna si concordano lì, fuori dall’app.</p>`
        : auction.outcome === 'riserva-non-raggiunta'
          ? '<p><strong>Riserva non raggiunta:</strong> l’offerta più alta era sotto il prezzo minimo del venditore, quindi niente vendita.</p>'
          : '<p><strong>Nessuna offerta:</strong> l’asta si è chiusa senza rilanci.</p>';
      html += `<div class="card shop-auction"><strong>🔨 Asta conclusa — Mani nel Mondo Shop</strong><p><strong>${escapeHtml(auction.productName)}</strong></p>${outcomeHtml}${auction.outcome === 'venduta' ? '<div data-shop-order-area></div>' : ''}</div>`;
      if (auction.outcome === 'venduta') {
        shopService.sendAuctionSummaryIfNeeded(auction.id, me).catch(() => {});
      }
    }
  }

  if (wrap.innerHTML !== html) wrap.innerHTML = html;

  // Compra ora dalla vetrina: crea l'ordine e avvia il pagamento.
  const buyBtn = wrap.querySelector('[data-shop-buy]');
  if (buyBtn) buyBtn.addEventListener('click', async () => {
    const noteEl = wrap.querySelector('[data-shop-buy-note]');
    const cardSlot = wrap.querySelector('[data-shop-buy-card]');
    const product = await shopService.getProduct(buyBtn.dataset.shopBuy).catch(() => null);
    if (!product) { if (noteEl) noteEl.textContent = 'Prodotto non più disponibile.'; return; }
    const sellerProfile = await sellerProfileById(product.ownerId);
    const created = await paymentsService.createOrderFromProduct(product, me, sellerProfile);
    if (!created.ok) { if (noteEl) noteEl.textContent = created.errors.join(' '); return; }
    payOrderFlow(created.item, noteEl, cardSlot);
  });

  // Ordine dell'asta venduta: il vincitore vede «Paga ora» col
  // totale; il venditore segue lo stato e, se l'ordine scade,
  // può offrire la Second Chance.
  const orderArea = wrap.querySelector('[data-shop-order-area]');
  if (orderArea && auction && auction.outcome === 'venduta') {
    (async () => {
      const isWinner = String(auction.winnerId) === String(me.id);
      const isSeller = String(auction.sellerId) === String(me.id);
      if (!isWinner && !isSeller) { orderArea.innerHTML = ''; return; }
      let order = null;
      if (isWinner) {
        const sellerProfile = await sellerProfileById(auction.sellerId);
        const created = await paymentsService.createOrderFromAuction(auction, me, sellerProfile).catch(() => null);
        if (created && !created.ok) {
          orderArea.innerHTML = `<p class="muted">${escapeHtml(created.errors.join(' '))}</p>`;
          return;
        }
        order = created ? created.item : null;
      } else {
        const mine = await paymentsService.listOrdersFor(me.id).catch(() => []);
        order = mine.find(o => o.auctionId === auction.id && !o.secondChance) || null;
      }
      if (!order) { orderArea.innerHTML = '<p class="muted">Ordine in preparazione…</p>'; return; }
      if (orderIsExpired(order)) await paymentsService.expireOrderIfNeeded(order.id);
      const fresh = await paymentsService.getOrder(order.id).catch(() => order);
      const statusText = fresh.status === 'in-attesa' ? `⏳ Da pagare entro 15 minuti dalla fine dell’asta (totale ${formatEuroCents(orderTotalCents(fresh))})` : fresh.status === 'pagato' ? '✅ Ordine pagato: riepilogo in chat.' : fresh.status === 'spedito' ? '📦 Ordine spedito.' : '⌛ Ordine scaduto senza pagamento.';
      orderArea.innerHTML = `
        <p><strong>Ordine:</strong> ${statusText}</p>
        ${isWinner && fresh.status === 'in-attesa' ? `<div class="actions"><button class="primary" type="button" data-shop-order-pay>Paga ora ${formatEuroCents(orderTotalCents(fresh))}</button></div>` : ''}
        ${isSeller && fresh.status === 'scaduto' ? `<div class="actions"><button class="secondary" type="button" data-shop-order-second>Offri al secondo offerente (Second Chance)</button></div>` : ''}
        <p class="muted" data-shop-order-note></p><div data-shop-order-card></div>`;
      const payBtn = orderArea.querySelector('[data-shop-order-pay]');
      if (payBtn) payBtn.addEventListener('click', () => {
        payOrderFlow(fresh, orderArea.querySelector('[data-shop-order-note]'), orderArea.querySelector('[data-shop-order-card]'));
      });
      const secondBtn = orderArea.querySelector('[data-shop-order-second]');
      if (secondBtn) secondBtn.addEventListener('click', async () => {
        const result = await paymentsService.offerSecondChance(auction, accountService.currentUser());
        if (!result.ok) { toast(result.errors.join(' ')); return; }
        toast(`Second Chance offerta a ${result.item.buyerName || 'il secondo offerente'}: ha 15 minuti per pagare.`);
        refreshLiveShop(live.id).catch(() => {});
      });
    })().catch(() => {});
  }

  // Collegamenti del pannello venditore.
  wrap.querySelectorAll('[data-shop-showcase]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await shopService.setShowcase(me, live, btn.dataset.shopShowcase || '');
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast(btn.dataset.shopShowcase ? 'Prodotto in vetrina: gli spettatori lo vedono ora.' : 'Vetrina tolta.');
    refreshLiveShop(live.id).catch(() => {});
  }));
  wrap.querySelectorAll('[data-shop-auction-open]').forEach(btn => btn.addEventListener('click', () => {
    const slot = wrap.querySelector(`[data-shop-auction-form="${CSS.escape(btn.dataset.shopAuctionOpen)}"]`);
    if (!slot) return;
    slot.innerHTML = `
      <form class="form" data-shop-auction-form-el>
        <div class="grid2">
          <label>Prezzo di partenza (€) <input name="startPrice" inputmode="decimal" required placeholder="Esempio: 10,00"></label>
          <label>Rilancio minimo (€) <input name="minRaise" inputmode="decimal" value="1,00" required></label>
        </div>
        <div class="grid2">
          <label>Durata <select name="duration">${AUCTION_DURATIONS_SEC.map(d => `<option value="${d}">${d} secondi</option>`).join('')}</select></label>
          <label>Tipo <select name="mode"><option value="fissa">Asta fissa (scade secca)</option><option value="prolungata">Asta prolungata (rilancio negli ultimi 10 s → +10 s)</option></select></label>
        </div>
        <label>Prezzo di riserva (€, facoltativo e nascosto) <input name="reserve" inputmode="decimal" placeholder="Vuoto = nessuna riserva"></label>
        <p class="error" data-shop-auction-error role="alert"></p>
        <button class="primary" type="submit">Apri l’asta ora</button>
      </form>`;
    slot.querySelector('[data-shop-auction-form-el]').addEventListener('submit', async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = Object.fromEntries(new FormData(form));
      const errEl = form.querySelector('[data-shop-auction-error]');
      const product = await shopService.getProduct(btn.dataset.shopAuctionOpen).catch(() => null);
      const result = await shopService.startAuction(me, live, product, {
        startPriceCents: shopEuroToCents(data.startPrice),
        minRaiseCents: shopEuroToCents(data.minRaise),
        durationSec: Number(data.duration),
        mode: data.mode,
        reserveCents: data.reserve ? shopEuroToCents(data.reserve) : null
      });
      if (!result.ok) { if (errEl) errEl.textContent = result.errors.join(' '); return; }
      toast('Asta aperta: gli spettatori possono rilanciare.');
      refreshLiveShop(live.id).catch(() => {});
    });
  }));
  const contactBtn = wrap.querySelector('[data-shop-contact]');
  if (contactBtn) contactBtn.addEventListener('click', () => { openChatWithPerson(contactBtn.dataset.shopContact); });
  wrap.querySelectorAll('[data-shop-bid-quick]').forEach(btn => btn.addEventListener('click', async () => {
    if (!auction || auction.status !== 'aperta') return;
    const amount = auctionCurrentPriceCents(auction) + Number(btn.dataset.shopBidQuick || 0);
    const result = await shopService.placeBid(auction.id, me, amount);
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast(`Offerta registrata: ${formatEuroCents(amount)}.`);
    refreshLiveShop(live.id).catch(() => {});
  }));
  const bidForm = wrap.querySelector('[data-shop-bid-form]');
  if (bidForm && auction) bidForm.addEventListener('submit', async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const errEl = bidForm.querySelector('[data-shop-bid-error]');
    const amount = shopEuroToCents(data.amount);
    if (amount === null) { if (errEl) errEl.textContent = 'Scrivi un importo valido in euro (es. 25,00).'; return; }
    const result = await shopService.placeBid(auction.id, me, amount);
    if (!result.ok) { if (errEl) errEl.textContent = result.errors.join(' '); return; }
    toast(`Offerta registrata: ${formatEuroCents(amount)}.`);
    refreshLiveShop(live.id).catch(() => {});
  });
}

// ------------------------------------------------------------------
// SEZIONE «INTELLIGENZA ARTIFICIALE» — schermata (servizio in
// src/ai-video.js). Gate obbligatorio: senza la chiave del
// fornitore sul server, la sezione dice «In arrivo: attivazione in
// corso» e non mostra il modulo di spesa (nessun addebito
// possibile). Con il servizio attivo: scelta di tipo, livello e
// durata, costo totale visibile PRIMA della conferma, elenco dei
// miei video con stato; da pronto: anteprima, Scarica, Condividi
// ed etichetta «Creato con AI».
// ------------------------------------------------------------------
const AI_STATUS_LABELS = { 'in-coda': '⏳ In coda', 'in-generazione': '🎬 In generazione…', 'pronto': '✅ Pronto', 'fallito': '❌ Non riuscito (monete rimborsate)' };

async function renderAiPanel(panel) {
  const me = novitaMe();
  const [gate, balances, videos] = await Promise.all([
    aiVideoService.status().catch(() => ({ available: false })),
    aiVideoService.balances(me.id).catch(() => ({ total: 0, purchasedNet: 0, aiSpendable: 0 })),
    aiVideoService.myVideos(me.id).catch(() => [])
  ]);
  const videoRow = v => {
    const level = aiLevelById(v.tier);
    const clips = Array.isArray(v.clipUrls) && v.clipUrls.length ? v.clipUrls : (v.videoUrl ? [v.videoUrl] : []);
    return `<div class="catalog-item">
      <strong>🎬 ${escapeHtml(level?.name || v.tier)} · ${Number(v.durationSeconds) || ''} secondi · ${Number(v.cost) || 0} monete</strong>
      <span>${escapeHtml(v.prompt || '')}</span>
      <span>Stato: <strong>${AI_STATUS_LABELS[v.status] || escapeHtml(v.status)}</strong> · Etichetta: «Creato con AI»</span>
      ${v.status === 'pronto' && clips.length ? `
        ${clips.map((url, i) => `<video controls playsinline src="${escapeHtml(url)}" style="width:100%;border-radius:12px;margin-top:6px"></video>${clips.length > 1 ? `<span class="muted">Parte ${i + 1} di ${clips.length}: le parti si guardano in fila, è un unico video.</span>` : ''}`).join('')}
        <div class="actions">
          <a class="secondary" href="${escapeHtml(clips[0])}" download target="_blank" rel="noopener">⬇️ Scarica il video</a>
          <button class="secondary" type="button" data-ai-share="${escapeHtml(clips[0])}">📤 Condividi (WhatsApp, Instagram, Facebook…)</button>
        </div>` : ''}
      ${v.status === 'in-coda' || v.status === 'in-generazione' ? '<div class="actions"><button class="secondary" type="button" data-ai-refresh="' + escapeHtml(v.id) + '">🔄 Controlla se è pronto</button></div>' : ''}
    </div>`;
  };
  if (!gate.available) {
    panel.innerHTML = `
      <div class="card">
        <h4>🤖 Video con l’intelligenza artificiale</h4>
        <p><strong>In arrivo: attivazione in corso.</strong></p>
        <p class="muted">La creazione dei video AI si paga con le monete comprate e parte appena il servizio di generazione è attivo sul server di Mani nel Mondo. Finché vedi questo avviso non puoi spendere monete qui e non ti viene addebitato nulla.</p>
        <p class="muted">Quando sarà attivo potrai: scegliere testo→video o foto→video, il livello (base, Veo Lite, premium) e la durata (10 o 20 secondi), vedere il costo totale in monete e confermare tu. Se un video non riesce, le monete tornano indietro da sole.</p>
      </div>
      <h4>I miei video AI</h4>
      ${videos.length ? videos.map(videoRow).join('') : '<p class="muted">Nessun video AI ancora: compariranno qui appena il servizio è attivo e ne crei uno.</p>'}`;
  } else {
    const firstLevel = AI_VIDEO_LEVELS[0];
    panel.innerHTML = `
      <form class="form" data-ai-form>
        <p>Saldo monete: <strong>${balances.total}</strong> in tutto · <strong data-ai-spendable>${balances.aiSpendable}</strong> acquistate disponibili per i video AI (bonus e regali non valgono qui: la generazione costa soldi veri).</p>
        <label>Tipo di video
          <select data-ai-kind>
            ${AI_VIDEO_KINDS.map(k => `<option value="${k.id}">${escapeHtml(k.name)} — ${escapeHtml(k.detail)}</option>`).join('')}
          </select>
        </label>
        <label>Livello
          <select data-ai-level>
            ${AI_VIDEO_LEVELS.map(l => `<option value="${l.id}">${escapeHtml(l.name)} — ${escapeHtml(l.detail)}</option>`).join('')}
          </select>
        </label>
        <label>Durata
          <select data-ai-duration>
            ${firstLevel.durations.map(d => `<option value="${d.seconds}">${d.seconds} secondi — ${d.cost} monete</option>`).join('')}
          </select>
        </label>
        <label>Descrizione del video
          <textarea data-ai-prompt rows="3" maxlength="500" placeholder="Esempio: un saldatore che lavora su una nave al tramonto, vista dal drone"></textarea>
        </label>
        <label data-ai-image-row hidden>Indirizzo della foto di partenza (solo per Foto → video)
          <input data-ai-image type="url" placeholder="https://…">
        </label>
        <p>Costo totale: <strong data-ai-cost style="font-size:1.3rem">${firstLevel.durations[0].cost} monete</strong> — si paga solo quando tocchi «Crea il video». Se la generazione non riesce, le monete tornano indietro da sole.</p>
        <p class="error" data-ai-note role="alert"></p>
        <button class="primary arcade-big-btn" type="submit">🎬 Crea il video</button>
      </form>
      <h4>I miei video AI</h4>
      <div data-ai-list>
      ${videos.length ? videos.map(videoRow).join('') : '<p class="muted">Nessun video AI ancora: il primo lo crei col modulo qui sopra.</p>'}
      </div>`;
  }
  panel.querySelectorAll('[data-ai-share]').forEach(btn => btn.addEventListener('click', async () => {
    const url = btn.dataset.aiShare;
    try {
      if (navigator.share) { await navigator.share({ title: 'Il mio video AI — Mani nel Mondo', text: 'Creato con AI su Mani nel Mondo', url }); }
      else if (navigator.clipboard) { await navigator.clipboard.writeText(url); toast('Indirizzo del video copiato: incollalo dove vuoi condividerlo.'); }
      else toast('Condivisione non disponibile su questo dispositivo: usa «Scarica il video» e poi condividi il file.');
    } catch { /* condivisione annullata dall'utente */ }
  }));
  panel.querySelectorAll('[data-ai-refresh]').forEach(btn => btn.addEventListener('click', async () => {
    await aiVideoService.refreshVideo(btn.dataset.aiRefresh).catch(() => {});
    renderAiPanel(panel);
  }));
  const form = panel.querySelector('[data-ai-form]');
  if (!form) return;
  const kindSel = form.querySelector('[data-ai-kind]');
  const levelSel = form.querySelector('[data-ai-level]');
  const durationSel = form.querySelector('[data-ai-duration]');
  const costEl = form.querySelector('[data-ai-cost]');
  const imageRow = form.querySelector('[data-ai-image-row]');
  const syncForm = () => {
    const level = aiLevelById(levelSel.value) || AI_VIDEO_LEVELS[0];
    const current = durationSel.value;
    durationSel.innerHTML = level.durations.map(d => `<option value="${d.seconds}"${String(d.seconds) === String(current) ? ' selected' : ''}>${d.seconds} secondi — ${d.cost} monete</option>`).join('');
    const price = aiPrice(levelSel.value, durationSel.value);
    if (costEl && price) costEl.textContent = `${price.cost} monete`;
    if (imageRow) imageRow.hidden = kindSel.value !== 'foto';
  };
  kindSel.addEventListener('change', syncForm);
  levelSel.addEventListener('change', syncForm);
  durationSel.addEventListener('change', syncForm);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const note = form.querySelector('[data-ai-note]');
    if (note) note.textContent = '';
    const result = await aiVideoService.requestVideo({
      userId: me.id,
      userName: me.name,
      kind: kindSel.value,
      tier: levelSel.value,
      durationSeconds: Number(durationSel.value),
      prompt: form.querySelector('[data-ai-prompt]').value,
      imageUrl: form.querySelector('[data-ai-image]')?.value || ''
    }).catch(error => ({ ok: false, errors: [`Richiesta non riuscita: ${error?.message || error}`] }));
    if (!result.ok) {
      if (note) note.textContent = result.errors.join(' ');
      return;
    }
    toast('Video AI in lavorazione: lo trovi in «I miei video AI», qui sotto.');
    renderAiPanel(panel);
  });
}

async function renderNovitaPanel(feature) {
  const panel = document.querySelector(`#novita-panel-${feature.key}`);
  if (!panel) return;
  if (feature.type === 'crud') return renderNovitaCrud(feature, panel);
  if (feature.type === 'mappa') return renderNovitaMappa(feature, panel);
  if (feature.type === 'mese') return renderNovitaMese(feature, panel);
  if (feature.type === 'badge') return renderNovitaBadge(feature, panel);
  if (feature.type === 'recensioni') return renderNovitaRecensioni(feature, panel);
  if (feature.type === 'cv') return renderNovitaCv(feature, panel);
  if (feature.type === 'traduci') return renderNovitaTraduttore(feature, panel, false);
  if (feature.type === 'cantiere') return renderNovitaTraduttore(feature, panel, true);
  if (feature.type === 'foto') return renderNovitaFoto(feature, panel);
  if (feature.type === 'muro') return renderNovitaMuro(feature, panel);
  if (feature.type === 'passaparola') return renderNovitaPassaparola(feature, panel);
  if (feature.type === 'pausa') return renderNovitaPausa(feature, panel);
  if (feature.type === 'meteo') return renderNovitaMeteo(feature, panel);
}

function novitaFieldHtml(field) {
  const required = field.required ? ' required' : '';
  const max = field.max ? ` maxlength="${field.max}"` : '';
  const list = field.list ? ` list="${field.list}"` : '';
  if (field.type === 'select') {
    return `<label>${field.label} <select name="${field.name}"${required}>${field.options.map(o => `<option value="${o}">${o}</option>`).join('')}</select></label>`;
  }
  if (field.type === 'number') {
    return `<label>${field.label} <input name="${field.name}" type="number" min="0" step="0.01"></label>`;
  }
  if (field.area) {
    return `<label>${field.label} <textarea name="${field.name}" rows="3"${max}${required}></textarea></label>`;
  }
  return `<label>${field.label} <input name="${field.name}"${max}${required}${list}></label>`;
}

function novitaWithCounts(item) {
  return {
    ...item,
    memberCount: (item.memberIds || []).length,
    participantCount: (item.participantIds || []).length,
    candidateCount: (item.candidateIds || []).length,
    attendeeCount: (item.attendeeIds || []).length
  };
}

function novitaActionHtml(feature, action, item, me) {
  if (action.kind === 'toggle-array') {
    const active = (item[action.field] || []).includes(me.id);
    const label = active ? (action.labelOn || action.label) : action.label;
    return `<button class="secondary" type="button" data-novita-action data-kind="toggle-array" data-id="${escapeHtml(item.id)}" data-field="${action.field}">${label}</button>`;
  }
  if (action.kind === 'state') {
    const hidden = (action.hideWhen && item[action.hideWhen.field] === action.hideWhen.value)
      || (action.ownOnly && item.authorId !== me.id && item.ownerId !== me.id);
    if (hidden) return '';
    return `<button class="secondary" type="button" data-novita-action data-kind="state" data-id="${escapeHtml(item.id)}" data-field="${action.field}" data-value="${action.value}">${action.label}</button>`;
  }
  if (action.kind === 'respond') {
    return `<form class="comment-form" data-novita-respond="${escapeHtml(item.id)}"><input name="text" maxlength="${action.max || 300}" placeholder="${action.placeholder || 'Scrivi…'}" aria-label="${action.placeholder || 'Scrivi'}"><button type="submit">${action.label}</button></form>`;
  }
  if (action.kind === 'listen') {
    return `<button class="secondary" type="button" data-novita-action data-kind="listen" data-id="${escapeHtml(item.id)}">🔊 ${action.label}</button>`;
  }
  return '';
}

function novitaItemHtml(feature, item, me) {
  const display = novitaWithCounts(item);
  const titleText = feature.itemTitle ? escapeHtml(display[feature.itemTitle.field] || '') : escapeHtml(display.title || '');
  const badge = feature.itemBadge ? `<span class="badge">${escapeHtml(display[feature.itemBadge.field] || '')}</span>` : '';
  const author = display.authorName
    ? `<p class="muted">${escapeHtml(display.authorName)}${display.occupation && feature.key !== 'domande' ? ` · ${escapeHtml(display.occupation)}` : ''}</p>`
    : '';
  const lines = (feature.itemLines || [])
    .filter(line => display[line.field] !== undefined && display[line.field] !== '' && display[line.field] !== null)
    .map(line => `<p>${line.label ? `<strong>${line.label}:</strong> ` : ''}${escapeHtml(display[line.field])}</p>`)
    .join('');
  const subs = feature.subList
    ? `<div class="comments"><strong>${feature.subList.title}</strong>${((display[feature.subList.field] || []).map(entry => `<p class="comment"><strong>${escapeHtml(entry.authorName || 'Collega')}:</strong> ${escapeHtml(entry.text || '')}</p>`).join('')) || '<p class="muted">Ancora nessuna.</p>'}</div>`
    : '';
  const actions = (feature.actions || []).map(action => novitaActionHtml(feature, action, display, me)).join('');
  const mine = display.authorId === me.id || display.ownerId === me.id;
  const del = mine ? `<button class="secondary" type="button" data-novita-delete="${escapeHtml(display.id)}">Elimina</button>` : '';
  return `<article class="moment novita-item"><h4>${titleText} ${badge}</h4>${author}${lines}${subs}<div class="actions">${actions}${del}</div></article>`;
}

async function renderNovitaCrud(feature, panel) {
  const me = novitaMe();
  // Il pannello si disegna SUBITO, giochi compresi: prima la
  // lista della collezione veniva letta con await prima di
  // disegnare qualsiasi cosa, così un suo fallimento in cloud
  // uccideva l'intero pannello — giochi inclusi — lasciandolo su
  // «Caricamento…» (difetto «Giochi e sfide non funzionano» della
  // prova reale 1.4.9). Ora la lista carica per conto suo e un
  // suo errore si vede nella sua zona, senza toccare i giochi.
  panel.innerHTML = `
    ${feature.key === 'sfida-nazioni' ? '<div data-novita-games><p class="muted">Mini-giochi in caricamento…</p></div>' : ''}
    <form class="form novita-form" data-novita-form="${feature.key}">
      ${feature.fields.map(novitaFieldHtml).join('')}
      <p class="error" data-novita-error role="alert"></p>
      <button class="primary" type="submit">Pubblica</button>
    </form>
    <div class="novita-list" data-novita-list>
      <p class="muted">Contenuti in caricamento…</p>
    </div>
    ${feature.extraPanel === 'classifica-nazioni' ? '<div data-novita-nations><p class="muted">Classifica delle Nazioni in caricamento…</p></div>' : ''}`;

  if (feature.key === 'sfida-nazioni') {
    const gamesSlot = panel.querySelector('[data-novita-games]');
    if (gamesSlot) renderNovitaGames(gamesSlot);
  }

  if (feature.extraPanel === 'classifica-nazioni') {
    const slot = panel.querySelector('[data-novita-nations]');
    try {
      const nations = await novitaService.nationLeaderboard();
      if (slot) {
        slot.innerHTML = `<h4>Classifica delle Nazioni</h4>${nations.length
          ? `<ol class="novita-rank">${nations.map((n, i) => `<li><strong>${i + 1}. ${escapeHtml(n.country)}</strong> — ${n.points} punti (${n.challenges} sfide, ${n.participants} partecipanti)</li>`).join('')}</ol>`
          : '<p class="muted">Nessuna sfida ancora: la classifica nasce dalle sfide lanciate.</p>'}`;
      }
    } catch (error) {
      if (slot) slot.innerHTML = `<h4>Classifica delle Nazioni</h4><p class="error" role="alert">Classifica non caricata: ${escapeHtml(techErrorCode(error))}</p>`;
    }
  }

  const listBox = panel.querySelector('[data-novita-list]');
  let items = [];
  try {
    items = await novitaService.list(feature.collection);
    if (feature.filterField) {
      items = items.filter(item => (item[feature.filterField] === true) === (feature.filterValue === true));
    }
    if (listBox) {
      listBox.innerHTML = items.map(item => novitaItemHtml(feature, item, me)).join('') || '<p class="muted">Ancora niente qui: sii il primo a pubblicare.</p>';
    }
  } catch (error) {
    if (listBox) {
      listBox.innerHTML = `
        <p class="error" role="alert">Contenuti non caricati: ${escapeHtml(techErrorCode(error))}</p>
        <div class="actions"><button class="secondary" type="button" data-novita-list-retry>Riprova</button></div>`;
      listBox.querySelector('[data-novita-list-retry]')?.addEventListener('click', () => renderNovita());
    }
    items = [];
  }

  const form = panel.querySelector('[data-novita-form]');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const errorEl = form.querySelector('[data-novita-error]');
    errorEl.textContent = '';
    const raw = Object.fromEntries(new FormData(event.currentTarget));
    const record = { authorId: me.id, authorName: me.name, ownerId: me.id };
    for (const field of feature.fields) {
      if (field.name === 'priceEuro') continue;
      let value = raw[field.name];
      if (typeof value === 'string') value = value.trim();
      if (value !== '' && value !== undefined && value !== null) record[field.name] = value;
    }
    if (feature.collection === 'marketItems') {
      if (raw.priceEuro) {
        const euros = Number(String(raw.priceEuro).replace(',', '.'));
        if (Number.isFinite(euros) && euros >= 0) {
          record.priceCents = Math.round(euros * 100);
          record.priceText = `${euros.toFixed(2).replace('.', ',')} €`;
        }
      }
      record.status = 'disponibile';
    }
    if (feature.collection === 'sosRequests' && !record.state) record.state = 'aperta';
    if (feature.collection === 'groups') record.memberIds = [me.id];
    if (feature.collection === 'challenges') record.participantIds = [me.id];
    if (feature.collection === 'fairEvents') record.attendeeIds = [me.id];
    Object.assign(record, feature.fixed || {});
    const result = await novitaService.add(feature.collection, record);
    if (!result.ok) { errorEl.textContent = result.errors.join(' '); return; }
    toast(`Pubblicato in «${feature.short}».`);
    renderNovita();
  });

  panel.querySelectorAll('[data-novita-action]').forEach(btn => btn.addEventListener('click', async () => {
    const id = btn.dataset.id;
    if (btn.dataset.kind === 'toggle-array') {
      const result = await novitaService.toggleArrayEntry(feature.collection, id, btn.dataset.field, me.id);
      if (!result.ok) toast(result.errors.join(' '));
      renderNovita();
    } else if (btn.dataset.kind === 'state') {
      const result = await novitaService.update(feature.collection, id, { [btn.dataset.field]: btn.dataset.value });
      if (!result.ok) toast(result.errors.join(' '));
      renderNovita();
    } else if (btn.dataset.kind === 'listen') {
      const item = items.find(entry => entry.id === id);
      if (item) speakText(`${item.title || ''}. ${item.text || ''}`, 'it-IT');
    }
  }));

  panel.querySelectorAll('[data-novita-respond]').forEach(respondForm => respondForm.addEventListener('submit', async event => {
    event.preventDefault();
    const text = String(new FormData(event.currentTarget).get('text') || '').trim();
    if (!text) return;
    const result = await novitaService.appendEntry(feature.collection, respondForm.dataset.novitaRespond, feature.subList.field, {
      authorId: me.id, authorName: me.name, text
    });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast('Risposta pubblicata.');
    renderNovita();
  }));

  panel.querySelectorAll('[data-novita-delete]').forEach(btn => btn.addEventListener('click', async () => {
    if (!confirm('Eliminare questo contenuto?')) return;
    const result = await novitaService.remove(feature.collection, btn.dataset.novitaDelete);
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast('Contenuto eliminato.');
    renderNovita();
  }));
}

async function renderNovitaMappa(feature, panel) {
  const people = await novitaPeople();
  panel.innerHTML = `
    <label class="search">Cerca per mestiere, città o Paese
      <input id="novita-mappa-search" type="search" placeholder="Esempio: saldatore, Siracusa, Francia">
    </label>
    <div class="novita-world" id="novita-mappa-map">
      <svg class="novita-world-svg" viewBox="${WORLD_MAP_VIEWBOX}" role="img" aria-label="Mappa del mondo con i segnaposto dei lavoratori">
        ${WORLD_MAP_LAND.map(land => `<path class="novita-world-land" data-land="${land.name}" d="${land.d}"></path>`).join('')}
        <g id="novita-mappa-markers"></g>
      </svg>
      <p class="muted novita-world-note" id="novita-mappa-map-note"></p>
    </div>
    <div id="novita-mappa-detail"></div>
    <div id="novita-mappa-list"></div>`;
  const listEl = panel.querySelector('#novita-mappa-list');
  const detailEl = panel.querySelector('#novita-mappa-detail');
  const searchEl = panel.querySelector('#novita-mappa-search');
  const markersEl = panel.querySelector('#novita-mappa-markers');
  const mapNoteEl = panel.querySelector('#novita-mappa-map-note');
  // Zona selezionata col tocco su un segnaposto (1.2.6): finché è
  // aperta, sotto la mappa si vede il riquadro con le persone di
  // quella zona. focusKey rimette il fuoco sul segnaposto dopo il
  // ridisegno, per chi naviga da tastiera.
  let selectedKey = null;
  let focusKey = null;
  const personCard = p => `<div class="catalog-item with-avatar"><button class="list-avatar avatar-btn" type="button" data-person-open="${escapeHtml(p.id)}" aria-label="Apri il profilo di ${escapeHtml(p.name)}">${avatarInnerHtml(p)}</button><div class="list-avatar-text"><strong>${escapeHtml(p.name)} · ${escapeHtml(p.occupation)}</strong><span>${escapeHtml([p.city, p.country].filter(Boolean).join(', '))}</span>${p.bio ? `<p>${escapeHtml(p.bio)}</p>` : ''}${p.id && p.id !== currentAccountId() ? `<div class="actions"><button class="primary" type="button" data-person-open="${escapeHtml(p.id)}">👤 Vedi il profilo</button><button class="secondary" type="button" data-chat-open="${escapeHtml(p.id)}" data-chat-name="${escapeHtml(p.name)}">✉️ Scrivi a ${escapeHtml(p.name)}</button></div>` : ''}</div></div>`;
  const draw = () => {
    const q = (searchEl.value || '').toLowerCase();
    const found = people.filter(p => !q || [p.name, p.occupation, p.country, p.city].join(' ').toLowerCase().includes(q));
    // Segnaposto sulla mappa vera: seguono la stessa ricerca
    // dell'elenco (gruppi per città/Paese, con conteggio e nomi).
    const markers = worldMapMarkers(found);
    // Se la ricerca ha filtrato via la zona selezionata, il
    // dettaglio si chiude da solo.
    if (selectedKey && !markers.some(m => m.key === selectedKey)) selectedKey = null;
    markersEl.innerHTML = markers.map(m => `
      <g class="novita-map-marker${m.key === selectedKey ? ' novita-map-marker-selected' : ''}" data-marker-key="${m.key}" tabindex="0" role="button" aria-pressed="${m.key === selectedKey ? 'true' : 'false'}" aria-label="${escapeHtml(m.label)}: ${escapeHtml(m.names.join(', '))}. Tocca per vedere chi c’è.">
        <circle class="novita-map-marker-hit" cx="${m.x}" cy="${m.y}" r="22"></circle>
        <circle class="novita-map-marker-dot" cx="${m.x}" cy="${m.y}" r="${m.count > 1 ? 13 : 10}"></circle>
        <text x="${m.x}" y="${m.y + 4}" text-anchor="middle">${m.count}</text>
        <title>${escapeHtml(m.label)}: ${escapeHtml(m.names.join(', '))}</title>
      </g>`).join('');
    // Tocco/click e tastiera (Invio/Spazio) sui segnaposto: aprono e
    // chiudono il dettaglio della zona (prima c'era solo il tooltip
    // da mouse desktop e sul telefono il tocco non faceva niente).
    markersEl.querySelectorAll('.novita-map-marker').forEach(markerEl => {
      const toggle = () => {
        selectedKey = toggleWorldMapSelection(selectedKey, markerEl.dataset.markerKey);
        focusKey = markerEl.dataset.markerKey;
        draw();
      };
      markerEl.addEventListener('click', toggle);
      markerEl.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
          event.preventDefault();
          toggle();
        }
      });
    });
    mapNoteEl.textContent = markers.length
      ? `${found.length} lavoratori in ${markers.length} zone del mondo: tocca un segnaposto per vedere chi c’è.`
      : 'Nessun lavoratore da mostrare sulla mappa per questa ricerca.';
    const zonePeople = worldMapZonePeople(markers, selectedKey);
    if (selectedKey && zonePeople.length) {
      const zone = markers.find(m => m.key === selectedKey);
      detailEl.innerHTML = `
        <div class="novita-map-detail">
          <div class="novita-map-detail-head">
            <strong>${escapeHtml(zone.place || zone.label)}</strong>
            <button class="secondary" type="button" data-mappa-detail-close aria-label="Chiudi il dettaglio della zona">✕ Chiudi</button>
          </div>
          ${zonePeople.map(personCard).join('')}
        </div>`;
      detailEl.querySelector('[data-mappa-detail-close]').addEventListener('click', () => {
        selectedKey = null;
        draw();
      });
    } else {
      detailEl.innerHTML = '';
    }
    listEl.innerHTML = found.length
      ? found.map(personCard).join('')
      : '<p class="muted">Nessun lavoratore trovato: prova con un altro mestiere o un’altra zona.</p>';
    if (focusKey) {
      const toFocus = markersEl.querySelector(`[data-marker-key="${focusKey}"]`);
      focusKey = null;
      if (toFocus) toFocus.focus();
    }
  };
  searchEl.addEventListener('input', draw);
  draw();
}

// ------------------------------------------------------------------
// MINI-GIOCHI DEI MESTIERI — schermate (motori in src/novita.js).
// Ospitati in cima al pannello «Sfida tra Nazioni»: sei giochi veri,
// ognuno con la sua area di gioco; a fine partita i punti vengono
// registrati una sola volta (recordGameResult) e finiscono nella
// classifica «Lavoratore del mese» come le altre attività.
// Lo stato della partita vive fuori dal DOM: se il pannello si
// ridisegna, l'area di gioco si ricostruisce dal motore.
// ------------------------------------------------------------------
const novitaGameState = { gameId: null, engine: null, saved: false, timer: null, secondsLeft: 0, trade: null, profile: null, challengeId: null, challengeGame: null, arcadeUi: null };

// Icone dei 6 giochi generali e dei 4 giochi per mestiere (schede
// colorate della sezione giochi, requisito di qualità di Ivan:
// niente schermate di solo testo).
const GAME_ICONS = {
  'indovina-mestiere': '🕵️', 'quiz-lampo': '⚡', 'memoria-attrezzi': '🃏',
  'vero-o-falso': '🛡️', 'ordine-fasi': '🧩', 'attrezzo-giusto': '🧰',
  'mestiere-attrezzo': '🧰', 'mestiere-quiz': '❓', 'mestiere-sicurezza': '🛡️', 'mestiere-fasi': '🧩',
  'acchiappa-attrezzi': '🧺', 'riflessi-cantiere': '🎯', 'smista-velocita': '📦',
  'schiva-pericoli': '⛑️', 'sequenza-attrezzi': '🔢', 'fasi-velocita': '⏩',
  'pesca-attrezzi': '🎣', 'centra-bersaglio': '🏹', 'trova-intruso': '🔍',
  'conta-attrezzi': '🔢', 'memoria-tempo': '⏱️', 'percorso-sicuro': '🚧',
  'ruota-attrezzi': '🎡', 'bilancia-carico': '⚖️', 'abbina-mestiere': '🧑\u200d🔧',
  'completa-parola': '🔤', 'caccia-attrezzi': '🗺️', 'impila-colli': '🏗️',
  'spunta-attrezzo': '🐹', 'memoria-flash': '💡', 'coppie-attrezzo-uso': '🃏',
  'e-del-mestiere': '👆', 'fase-mancante': '🧩', 'sicurezza-lampo': '⚡'
};

// Icone per le carte attrezzo della Memoria: riconosciute dal nome
// dell'attrezzo, con ripiego generico.
const TOOL_ICONS = [
  ['saldatr', '🔥'], ['stetoscopio', '🩺'], ['matterello', '🍞'], ['chiave', '🔧'],
  ['forbic', '✂️'], ['pennell', '🖌️'], ['bilancia', '⚖️'], ['cacciavite', '🪛'],
  ['cazzuola', '🧱'], ['rastrello', '🌿'], ['martello', '🔨'], ['sega', '🪚']
];
function toolIcon(label) {
  const lower = String(label || '').toLowerCase();
  const hit = TOOL_ICONS.find(([key]) => lower.includes(key));
  return hit ? hit[1] : '🧰';
}

// Medaglia della schermata finale in base alla quota di punteggio.
function gameMedal(engine) {
  if (!engine || !engine.total) return '🎮';
  const ratio = engine.score / engine.total;
  if (ratio >= 0.99) return '🥇';
  if (ratio >= 0.7) return '🥈';
  if (ratio >= 0.4) return '🥉';
  return '🎮';
}

// Schermata finale condivisa: medaglia, punteggio in evidenza,
// barra completa e spazio per la nota di registrazione punti.
function gameResultHtml(def, engine) {
  return `
    <div class="game-result">
      <div class="game-result-medal">${gameMedal(engine)}</div>
      <p class="game-result-score">${engine.score} / ${engine.total}</p>
      <p class="game-result-label">punti a <strong>${escapeHtml(def.name)}</strong></p>
      <div class="game-progress"><span style="width:${engine.total ? Math.round((engine.score / engine.total) * 100) : 0}%"></span></div>
      <p data-game-result></p>
      <div class="actions"><button class="primary" type="button" data-game-restart>Rigioca</button></div>
    </div>`;
}

function stopGameTimer() {
  if (novitaGameState.timer) { clearInterval(novitaGameState.timer); novitaGameState.timer = null; }
}

async function finishNovitaGame(area, def) {
  if (novitaGameState.saved) return;
  novitaGameState.saved = true;
  stopGameTimer();
  const me = novitaMe();
  const engine = novitaGameState.engine;
  const note = area.querySelector('[data-game-result]');
  // Registrazione punti PROTETTA (release 1.5.0): in cloud un
  // rifiuto Firestore dell'archivio LANCIA un errore invece di
  // tornare {ok:false}; senza try/catch la funzione moriva qui e
  // la sfida accettata non si chiudeva MAI, anche se lo sfidato
  // aveva giocato — uno dei guasti «le sfide non funzionano»
  // della prova reale. Ora il fallimento si vede nella nota, col
  // codice tecnico, e la chiusura della sfida si tenta comunque.
  let result = null;
  let recordError = null;
  try {
    result = await novitaService.recordGameResult({ userId: me.id, userName: me.name, occupation: me.occupation, game: def.id, score: engine.score });
  } catch (error) { recordError = error; }
  if (recordError) {
    noteWriteOutcome('Registrazione punti partita', false, recordError);
    if (note) note.innerHTML = `<strong>Partita finita: ${engine.score} punti.</strong> Registrazione non riuscita: ${escapeHtml(techErrorCode(recordError))}`;
  } else if (note) {
    noteWriteOutcome('Registrazione punti partita', !!(result && result.ok), result && !result.ok ? (result.errors || []).join(' ') : undefined);
    note.innerHTML = result.ok
      ? `<strong>Partita finita: ${engine.score} punti registrati</strong> nella classifica «Lavoratore del mese».`
      : `<strong>Partita finita: ${engine.score} punti.</strong> Registrazione non riuscita: ${escapeHtml(result.errors.join(' '))}`;
  }
  // Sfida tra persone: se questa partita era una sfida accettata,
  // il punteggio la chiude e l'esito si vede subito qui e in lista.
  if (novitaGameState.challengeId && novitaGameState.challengeGame === def.id) {
    const challengeId = novitaGameState.challengeId;
    novitaGameState.challengeId = null;
    novitaGameState.challengeGame = null;
    try {
      const closed = await novitaService.completeGameChallenge(challengeId, { opponentId: me.id, opponentName: me.name, opponentScore: engine.score });
      noteWriteOutcome('Chiusura sfida', closed.ok, closed.ok ? undefined : (closed.errors || []).join(' '));
      if (closed.ok && note) {
        const outcome = gameChallengeOutcome(closed.item, me.id);
        const text = outcome === 'vinta' ? '🏆 Sfida chiusa: hai vinto tu!' : outcome === 'persa' ? 'Sfida chiusa: ha vinto l’altra persona.' : 'Sfida chiusa: pareggio.';
        note.innerHTML += `<br><strong>${text}</strong> L'esito resta in «Le tue sfide».`;
      } else if (!closed.ok && note) {
        note.innerHTML += `<br>Sfida non chiusa: ${escapeHtml(closed.errors.join(' '))}`;
      }
      const slot = area.closest('[data-novita-games]');
      if (slot) renderGameChallenges(slot);
    } catch (error) {
      // Mai più in silenzio: la chiusura fallita si vede, col
      // codice tecnico, e resta nella diagnostica del Menù.
      noteWriteOutcome('Chiusura sfida', false, error);
      if (note) note.innerHTML += `<br>Sfida non chiusa: ${escapeHtml(techErrorCode(error))}`;
    }
  }
}

function gameCardHtml(def, extra = '') {
  return `
      <div class="card game-card">
        <p class="game-card-head"><span class="game-card-icon" aria-hidden="true">${GAME_ICONS[def.id] || '🎮'}</span> <strong>${escapeHtml(def.name)}</strong></p>
        <p class="muted" data-game-guide>👉 ${escapeHtml(def.desc)}</p>
        <p class="muted">In palio fino a ${def.maxPoints} punti.</p>
        <div class="actions"><button class="primary" type="button" data-game-start="${def.id}">Gioca a ${escapeHtml(def.name)}</button>
        <button class="secondary" type="button" data-game-challenge="${def.id}">⚔️ Sfida un amico</button></div>
        <div class="game-challenge-box" id="game-challenge-${def.id}"></div>
        <div class="game-area" id="game-area-${def.id}"></div>
        ${extra}
      </div>`;
}

function renderNovitaGames(slot) {
  const me = novitaMe();
  if (!novitaGameState.trade) {
    novitaGameState.trade = OCCUPATIONS.some(o => o.name === me.occupation) ? me.occupation : OCCUPATIONS[0].name;
  }
  const family = tradeGameFamily(novitaGameState.trade);
  // Catalogo raggruppato per tipo, con conteggi: la struttura è
  // fatta per crescere (obiettivo di Ivan: 20–30 minigiochi veri)
  // aggiungendo schede in GAME_DEFS, senza rifare la pagina.
  const quizDefs = GAME_DEFS.filter(def => !def.perTrade && !def.arcade);
  const tradeDefs = GAME_DEFS.filter(def => def.perTrade);
  const arcadeDefs = GAME_DEFS.filter(def => def.arcade);
  slot.innerHTML = `
    <h4>🎮 Mini-giochi dei Mestieri</h4>
    <p class="muted" data-games-guide>👉 Qui giochi e fai punti per la classifica «Lavoratore del mese». Primo passo: scegli un gioco e tocca «Gioca». Con «⚔️ Sfida un amico» sfidi una persona vera: giochi tu, poi gioca lei, e si vede chi vince.</p>
    <div data-challenges-box><p class="muted">Le tue sfide in caricamento…</p></div>
    <h4>🧠 Quiz e giochi veloci (${quizDefs.length})</h4>
    ${quizDefs.map(def => gameCardHtml(def)).join('')}
    <h4>🏆 Giochi per mestiere (${tradeDefs.length})</h4>
    <p class="muted">Scegli un mestiere: giochi con i suoi attrezzi, le sue domande, la sua sicurezza e le sue fasi di lavoro. Ci sono giochi per tutti i ${OCCUPATIONS.length} mestieri dell’elenco.</p>
    <label class="game-trade-picker"><span>Mestiere</span>
      <select data-trade-select>
        ${OCCUPATIONS.map(o => `<option value="${escapeHtml(o.name)}"${o.name === novitaGameState.trade ? ' selected' : ''}>${escapeHtml(o.name)}</option>`).join('')}
      </select>
    </label>
    <div class="card game-card game-trade-card" style="--trade-color:${family.color}">
      <p class="game-card-head"><span class="game-card-icon" aria-hidden="true">${family.icon}</span> <strong>${escapeHtml(family.label)}</strong></p>
      <p class="muted">Stai giocando con i contenuti del mestiere: <strong>${escapeHtml(novitaGameState.trade)}</strong>.</p>
    </div>
    ${tradeDefs.map(def => gameCardHtml(def)).join('')}
    <h4>🕹️ Giochi arcade (${arcadeDefs.length})</h4>
    <p class="muted">Minigiochi veri da giocare col dito: usano gli attrezzi, le fasi e la sicurezza del mestiere scelto qui sopra. Ogni scheda spiega la regola in una riga.</p>
    ${arcadeDefs.map(def => gameCardHtml(def)).join('')}`;
  slot.querySelectorAll('[data-game-start]').forEach(btn => btn.addEventListener('click', () => startNovitaGame(btn.dataset.gameStart, slot)));
  slot.querySelectorAll('[data-game-challenge]').forEach(btn => btn.addEventListener('click', () => openGameChallengePicker(btn.dataset.gameChallenge, slot)));
  const select = slot.querySelector('[data-trade-select]');
  if (select) select.addEventListener('change', () => {
    novitaGameState.trade = select.value;
    const current = novitaGameState.gameId ? gameDef(novitaGameState.gameId) : null;
    if (current && (current.perTrade || current.arcade)) {
      stopGameTimer();
      novitaGameState.gameId = null;
      novitaGameState.engine = null;
      novitaGameState.profile = null;
      novitaGameState.saved = false;
      novitaGameState.arcadeUi = null;
    }
    renderNovitaGames(slot);
  });
  renderGameChallenges(slot);
  if (novitaGameState.gameId) {
    const area = slot.querySelector(`#game-area-${novitaGameState.gameId}`);
    if (area) paintNovitaGame(area);
  }
}

// ------------------------------------------------------------------
// SFIDE TRA PERSONE — schermate. La sfida nasce dalla scheda di un
// gioco: scelgo una persona tra i profili registrati e la sfida
// porta il mio miglior punteggio recente a quel gioco. Chi è
// sfidato la trova in «Le tue sfide», gioca la stessa partita
// (stesso gioco e stesso mestiere) e il suo punteggio la chiude:
// l'esito (vinta/persa/pari) si vede in entrambe le liste.
// ------------------------------------------------------------------
async function renderGameChallenges(slot) {
  const box = slot.querySelector('[data-challenges-box]');
  if (!box) return;
  const me = novitaMe();
  const defName = id => gameDef(id)?.name || id;
  // Caricamento PROTETTO (release 1.5.0): prima un errore della
  // query veniva inghiottito e l'elenco mostrava «Nessuna sfida
  // ancora… nessuno ti ha sfidato» anche quando le sfide C'ERANO
  // ma la lettura era fallita — le sfide ricevute sparivano in
  // silenzio. Ora il fallimento si vede, col codice tecnico, e
  // si può riprovare.
  let challenges = null;
  let loadError = null;
  try { challenges = await novitaService.gameChallengesFor(me.id); } catch (error) { loadError = error; }
  if (loadError) {
    box.innerHTML = `
      <h4>⚔️ Le tue sfide</h4>
      <p class="error" role="alert">Sfide non caricate: ${escapeHtml(techErrorCode(loadError))}</p>
      <div class="actions"><button class="secondary" type="button" data-challenges-retry>Riprova</button></div>`;
    box.querySelector('[data-challenges-retry]')?.addEventListener('click', () => renderGameChallenges(slot));
    return;
  }
  const rowHtml = c => {
    const mine = String(c.challengerId) === String(me.id);
    const outcome = gameChallengeOutcome(c, me.id);
    const outcomeText = outcome === 'vinta' ? '🏆 Hai vinto tu' : outcome === 'persa' ? 'Hai perso' : outcome === 'pari' ? 'Pareggio' : '';
    const stateText = c.status === 'completata'
      ? `Completata — tu ${mine ? c.challengerScore : c.opponentScore} · ${mine ? c.opponentName : c.challengerName} ${mine ? c.opponentScore : c.challengerScore} — <strong>${outcomeText}</strong>`
      : c.status === 'rifiutata'
        ? (mine ? `Rifiutata: ${escapeHtml(c.opponentName)} ha rifiutato questa sfida.` : 'Rifiutata da te.')
        : mine ? `In attesa: ${escapeHtml(c.opponentName)} deve ancora giocare.` : 'In attesa: tocca a te giocare!';
    return `<div class="catalog-item"><strong>${mine ? '⚔️ Hai sfidato' : '⚔️ Ti ha sfidato'} ${escapeHtml(mine ? c.opponentName : c.challengerName)}</strong><span>${escapeHtml(defName(c.game))}${c.trade ? ` · mestiere ${escapeHtml(c.trade)}` : ''} — ${stateText}</span>${!mine && c.status === 'in-attesa' ? `<div class="actions"><button class="primary" type="button" data-challenge-play="${escapeHtml(c.id)}">▶ Gioca questa sfida</button><button class="secondary" type="button" data-challenge-reject="${escapeHtml(c.id)}">Rifiuta</button></div>` : ''}</div>`;
  };
  box.innerHTML = `
    <h4>⚔️ Le tue sfide (${challenges.length})</h4>
    ${challenges.length
      ? challenges.map(rowHtml).join('')
      : '<p class="muted">Nessuna sfida ancora. Perché: nessuno ti ha sfidato e tu non hai sfidato nessuno. Primo passo: gioca una partita a un gioco qui sotto, poi tocca «⚔️ Sfida un amico» sulla sua scheda e scegli una persona.</p>'}`;
  box.querySelectorAll('[data-challenge-play]').forEach(btn => btn.addEventListener('click', () => {
    const challenge = challenges.find(c => c.id === btn.dataset.challengePlay);
    if (!challenge) return;
    if (challenge.trade) novitaGameState.trade = challenge.trade;
    novitaGameState.challengeId = challenge.id;
    novitaGameState.challengeGame = challenge.game;
    toast(`Sfida accettata: gioca a «${defName(challenge.game)}» — il tuo punteggio chiuderà la sfida.`);
    startNovitaGame(challenge.game, slot);
  }));
  box.querySelectorAll('[data-challenge-reject]').forEach(btn => btn.addEventListener('click', async () => {
    const challenge = challenges.find(c => c.id === btn.dataset.challengeReject);
    if (!challenge) return;
    btn.disabled = true;
    try {
      const result = await novitaService.rejectGameChallenge(challenge.id, { opponentId: me.id, opponentName: me.name });
      noteWriteOutcome('Rifiuto sfida', result.ok, result.ok ? undefined : (result.errors || []).join(' '));
      if (result.ok) {
        toast('Sfida rifiutata: lo sfidante lo vede in «Le tue sfide».');
      } else {
        toast(`Sfida non rifiutata: ${result.errors.join(' ')}`);
      }
    } catch (error) {
      noteWriteOutcome('Rifiuto sfida', false, error);
      toast(`Sfida non rifiutata (${techErrorCode(error)}). Controlla la connessione e riprova.`);
    }
    renderGameChallenges(slot);
  }));
}

async function openGameChallengePicker(gameId, slot) {
  const box = slot.querySelector(`[id="game-challenge-${gameId}"]`);
  if (!box) return;
  const def = gameDef(gameId);
  const me = novitaMe();
  box.innerHTML = '<p class="muted">Cerco le persone e il tuo punteggio…</p>';
  // Niente più fallimenti inghiottiti (release 1.5.0): prima un
  // errore di lettura diventava «ti serve prima un tuo
  // punteggio» o «nessun altro iscritto» anche quando persone e
  // punteggi c'erano ma la lettura era fallita. Ora l'errore si
  // vede, col codice tecnico.
  let people = null;
  let peopleError = null;
  try { people = await novitaPeople(); } catch (error) { peopleError = error; }
  if (peopleError) {
    box.innerHTML = `<p class="error" role="alert">Persone non caricate: ${escapeHtml(techErrorCode(peopleError))}</p>`;
    return;
  }
  let results = null;
  let resultsError = null;
  try { results = await novitaService.gameResultsFor(me.id); } catch (error) { resultsError = error; }
  if (resultsError) {
    box.innerHTML = `<p class="error" role="alert">I tuoi punteggi non sono stati caricati: ${escapeHtml(techErrorCode(resultsError))}</p>`;
    return;
  }
  const others = people.filter(p => String(p.id) !== String(me.id));
  const myResults = results.filter(r => r.game === gameId);
  // La sfida porta il MIGLIOR punteggio recente a quel gioco
  // (come promette il commento della sezione): prima si prendeva
  // l'ultimo elemento dell'elenco, che in ordine dal più recente
  // è il più VECCHIO, non il migliore.
  const myScore = myResults.length ? Math.max(...myResults.map(r => Number(r.score) || 0)) : null;
  if (myScore === null) {
    box.innerHTML = `<p class="muted">Per sfidare qualcuno a «${escapeHtml(def?.name || gameId)}» ti serve prima un tuo punteggio: tocca «Gioca» su questa scheda, finisci una partita e poi torna qui.</p>`;
    return;
  }
  if (!others.length) {
    box.innerHTML = '<p class="muted">Non c’è ancora nessun altro iscritto da sfidare: le persone compaiono qui appena si registrano su Mani nel Mondo.</p>';
    return;
  }
  box.innerHTML = `
    <p><strong>⚔️ Sfida a «${escapeHtml(def?.name || gameId)}»</strong> — il tuo punteggio: <strong>${myScore}</strong>${def?.perTrade || def?.arcade ? ` · mestiere: ${escapeHtml(novitaGameState.trade || me.occupation || '')}` : ''}</p>
    <label>Chi vuoi sfidare?
      <select data-challenge-person>
        ${others.map(p => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name || 'Lavoratore')}${p.occupation ? ` · ${escapeHtml(p.occupation)}` : ''}</option>`).join('')}
      </select>
    </label>
    <div class="actions"><button class="primary" type="button" data-challenge-send>Invia la sfida</button>
    <button class="secondary" type="button" data-challenge-cancel>Annulla</button></div>
    <p class="muted" data-challenge-note></p>`;
  box.querySelector('[data-challenge-cancel]').addEventListener('click', () => { box.innerHTML = ''; });
  box.querySelector('[data-challenge-send]').addEventListener('click', async () => {
    const select = box.querySelector('[data-challenge-person]');
    const person = others.find(p => String(p.id) === String(select?.value));
    if (!person) return;
    const note = box.querySelector('[data-challenge-note]');
    // Invio PROTETTO (release 1.5.0): prima un rifiuto Firestore
    // lanciato dall'archivio lasciava il pulsante morto, senza
    // nessun messaggio. Ora l'esito si vede sempre, col codice.
    try {
      const result = await novitaService.createGameChallenge({
        challengerId: me.id, challengerName: me.name,
        opponentId: person.id, opponentName: person.name || 'Lavoratore',
        game: gameId,
        trade: (def?.perTrade || def?.arcade) ? (novitaGameState.trade || me.occupation || '') : '',
        challengerScore: myScore
      });
      noteWriteOutcome('Invio sfida', result.ok, result.ok ? undefined : (result.errors || []).join(' '));
      if (result.ok) {
        box.innerHTML = `<p>✅ Sfida inviata a <strong>${escapeHtml(person.name || 'Lavoratore')}</strong>: la trova in «Le tue sfide» e può giocare quando vuole. L'esito comparirà qui appena avrà giocato.</p>`;
        renderGameChallenges(slot);
      } else if (note) {
        note.textContent = `Sfida non inviata: ${result.errors.join(' ')}`;
      }
    } catch (error) {
      noteWriteOutcome('Invio sfida', false, error);
      if (note) note.textContent = `Sfida non inviata: ${techErrorCode(error)}`;
    }
  });
}

// Contenuti arcade dalla famiglia del mestiere scelto: attrezzi
// giusti (della famiglia), attrezzi sbagliati (delle altre
// famiglie), lavori a fasi, coppie attrezzo–uso.
function arcadeContents() {
  const trade = novitaGameState.trade || novitaMe().occupation;
  const family = tradeGameFamily(trade);
  const goods = family.tools.map(t => t[0]);
  const wrongs = TRADE_GAME_FAMILIES.filter(f => f.id !== family.id).flatMap(f => f.tools.map(t => t[0])).filter(name => !goods.includes(name));
  return { trade, family, goods, wrongs };
}

function shuffledCopy(rng, arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}

// Costruisce il motore arcade giusto per il gioco, coi contenuti
// del mestiere scelto. I motori sono puri (src/arcade.js).
function createArcadeEngine(gameId, rng) {
  const { family, goods, wrongs } = arcadeContents();
  switch (gameId) {
    case 'acchiappa-attrezzi': return createArcadeGame({ goods, wrongs, rng });
    case 'riflessi-cantiere': return createReflexGame({ goods, wrongs, rng });
    case 'smista-velocita': return createSortGame({ goods, wrongs, rng });
    case 'schiva-pericoli': return createDodgeGame({ goods, rng });
    case 'sequenza-attrezzi': return createSequenceGame({ goods, rng });
    case 'fasi-velocita': return createPhasesGame({ jobs: family.jobs.map(([job, phases]) => ({ job, phases: [...phases] })), rng });
    case 'pesca-attrezzi': return createConveyorGame({ goods, wrongs, rng });
    case 'centra-bersaglio': return createAimGame({ goods, rng });
    case 'trova-intruso': return createIntruderGame({ goods, wrongs, rng });
    case 'conta-attrezzi': return createCountGame({ goods, wrongs, rng });
    case 'memoria-tempo': return createTimedMemoryGame({ goods, rng });
    case 'percorso-sicuro': return createPathGame({ rng });
    case 'ruota-attrezzi': return createWheelGame({ goods, wrongs, rng });
    case 'bilancia-carico': return createBalanceGame({ rng });
    case 'abbina-mestiere': {
      const items = [];
      const families = shuffledCopy(rng, TRADE_GAME_FAMILIES);
      for (const fam of families) {
        if (items.length >= 10) break;
        const tool = fam.tools[Math.floor(rng() * fam.tools.length)][0];
        const others = shuffledCopy(rng, TRADE_GAME_FAMILIES.filter(f => f.id !== fam.id)).slice(0, 2).map(f => f.label);
        const options = shuffledCopy(rng, [fam.label, ...others]);
        items.push({ prompt: tool, options, answerIndex: options.indexOf(fam.label) });
      }
      return createMatchGame({ items, rng });
    }
    case 'completa-parola': {
      const items = [];
      for (const tool of shuffledCopy(rng, goods.filter(name => name.length >= 6))) {
        if (items.length >= 8) break;
        const start = Math.max(1, Math.floor(tool.length / 2) - 1);
        const chunk = tool.slice(start, start + 2);
        const distractors = shuffledCopy(rng, goods.filter(name => name !== tool && name.length > start + 1).map(name => name.slice(start, start + 2)).filter(c => c && c !== chunk)).slice(0, 2);
        if (distractors.length < 2) continue;
        const options = shuffledCopy(rng, [chunk, ...distractors]);
        items.push({ prompt: `${tool.slice(0, start)}__${tool.slice(start + 2)}`, options, answerIndex: options.indexOf(chunk), full: tool });
      }
      return createWordGame({ items, rng });
    }
    case 'caccia-attrezzi': return createHuntGame({ goods, wrongs, rng });
    case 'impila-colli': return createStackGame({ rng });
    case 'spunta-attrezzo': return createPopGame({ goods, wrongs, rng });
    case 'memoria-flash': return createFlashGame({ goods, wrongs, rng });
    case 'coppie-attrezzo-uso': return createPairsGame({ pairs: family.tools.map(([tool, use]) => ({ tool, use })), rng });
    case 'e-del-mestiere': return createGoNoGoGame({ goods, wrongs, rng });
    case 'fase-mancante': {
      const items = [];
      const jobs = family.jobs.map(([job, phases]) => ({ job, phases: [...phases] }));
      let guard = 0;
      while (items.length < 6 && guard < 40) {
        guard += 1;
        const entry = jobs[Math.floor(rng() * jobs.length)];
        const missingIndex = 1 + Math.floor(rng() * (entry.phases.length - 1));
        const missing = entry.phases[missingIndex];
        const otherPhases = jobs.filter(j => j.job !== entry.job).flatMap(j => j.phases).filter(p => !entry.phases.includes(p));
        const distractors = shuffledCopy(rng, otherPhases).slice(0, 2);
        if (distractors.length < 2) continue;
        const options = shuffledCopy(rng, [missing, ...distractors]);
        const shown = entry.phases.map((p, i) => (i === missingIndex ? '_____' : p)).join(' → ');
        items.push({ prompt: `${entry.job}: ${shown}`, options, answerIndex: options.indexOf(missing) });
      }
      return createMissingPhaseGame({ items, rng });
    }
    case 'sicurezza-lampo': return createSafetyDashGame({ bank: family.safety.map(([statement, truth]) => ({ statement, truth })), rng });
    default: return null;
  }
}

function startNovitaGame(gameId, slot) {
  stopGameTimer();
  // Se la partita che parte non è quella della sfida accettata, la
  // sfida resta in attesa (non si chiude con un punteggio di un
  // altro gioco).
  if (novitaGameState.challengeId && novitaGameState.challengeGame !== gameId) {
    novitaGameState.challengeId = null;
    novitaGameState.challengeGame = null;
  }
  novitaGameState.arcadeUi = null;
  const rng = Math.random;
  let engine = null;
  if (gameId === 'indovina-mestiere') engine = createChoiceGame(QUIZ_MESTIERI_BANK, { rounds: 5, rng });
  else if (gameId === 'quiz-lampo') engine = createTimedQuiz(QUIZ_LAMPO_BANK, { rounds: 8, rng });
  else if (gameId === 'memoria-attrezzi') engine = createMemoryGame(ATTREZZI_BANK, { pairs: 6, rng });
  else if (gameId === 'vero-o-falso') engine = createTrueFalseGame(SICUREZZA_BANK, { rounds: 6, rng });
  else if (gameId === 'ordine-fasi') engine = createOrderGame(FASI_BANK[Math.floor(rng() * FASI_BANK.length)], { rng });
  else if (gameId === 'attrezzo-giusto') engine = createChoiceGame(ATTREZZO_QUIZ_BANK, { rounds: 5, rng });
  else if (gameDef(gameId)?.perTrade) {
    // Giochi per mestiere: banche costruite dalla famiglia del
    // mestiere scelto nella tendina (o del proprio mestiere).
    const profile = tradeGameProfile(novitaGameState.trade || novitaMe().occupation, rng);
    novitaGameState.profile = profile;
    if (gameId === 'mestiere-attrezzo') engine = createChoiceGame(profile.attrezzoBank, { rounds: 5, rng });
    else if (gameId === 'mestiere-quiz') engine = createChoiceGame(profile.quizBank, { rounds: 5, rng });
    else if (gameId === 'mestiere-sicurezza') engine = createTrueFalseGame(profile.sicurezzaBank, { rounds: 6, rng });
    else if (gameId === 'mestiere-fasi') engine = createOrderGame(profile.fasiEntry, { rng });
  }
  else if (gameDef(gameId)?.arcade) {
    engine = createArcadeEngine(gameId, rng);
  }
  if (!engine) return;
  novitaGameState.gameId = gameId;
  novitaGameState.engine = engine;
  novitaGameState.saved = false;
  slot.querySelectorAll('.game-area').forEach(el => { if (el.id !== `game-area-${gameId}`) el.innerHTML = ''; });
  const area = slot.querySelector(`#game-area-${gameId}`);
  if (area) paintNovitaGame(area);
}

function paintNovitaGame(area) {
  const def = gameDef(novitaGameState.gameId);
  const engine = novitaGameState.engine;
  if (!def || !engine || !area) return;
  if (def.arcade) return paintArcadeGame(area, def, engine);
  if (novitaGameState.gameId === 'memoria-attrezzi') return paintMemoryGame(area, def, engine);
  if (novitaGameState.gameId === 'ordine-fasi' || novitaGameState.gameId === 'mestiere-fasi') return paintOrderGame(area, def, engine);
  if (novitaGameState.gameId === 'vero-o-falso' || novitaGameState.gameId === 'mestiere-sicurezza') return paintTrueFalseGame(area, def, engine);
  return paintChoiceGame(area, def, engine);
}

function gameHeadHtml(def, engine, extra = '') {
  const tradeNote = def.perTrade && novitaGameState.trade ? ` · ${escapeHtml(novitaGameState.trade)}` : '';
  const done = Math.min(engine.index, engine.total);
  return `
    <p class="game-status"><strong>${escapeHtml(def.name)}</strong>${tradeNote} · Domanda ${Math.min(engine.index + 1, engine.total)} di ${engine.total} · <span class="game-score-chip">Punti: ${engine.score}</span>${extra}</p>
    <div class="game-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${engine.total}" aria-valuenow="${done}"><span style="width:${engine.total ? Math.round((done / engine.total) * 100) : 0}%"></span></div>`;
}

function paintChoiceGame(area, def, engine) {
  const isLampo = novitaGameState.gameId === 'quiz-lampo';
  if (engine.finished) {
    area.innerHTML = gameResultHtml(def, engine);
    area.querySelector('[data-game-restart]').addEventListener('click', () => startNovitaGame(def.id, area.closest('[data-novita-games]')));
    finishNovitaGame(area, def);
    return;
  }
  const item = engine.current();
  area.innerHTML = `
    ${gameHeadHtml(def, engine, isLampo ? ` · ⏱ <span data-game-seconds>${novitaGameState.secondsLeft || engine.perQuestionSeconds}</span> secondi` : '')}
    <p class="game-prompt">${escapeHtml(item.prompt || item.question || '')}</p>
    <div class="game-options">
      ${item.options.map((option, i) => `<button class="secondary" type="button" data-game-option="${i}">${escapeHtml(option)}</button>`).join('')}
    </div>
    <p class="muted" data-game-feedback></p>`;
  area.querySelectorAll('[data-game-option]').forEach(btn => btn.addEventListener('click', () => {
    const res = engine.answer(Number(btn.dataset.gameOption));
    btn.classList.add(res.correct ? 'game-answer-right' : 'game-answer-wrong');
    if (!res.correct) {
      const right = area.querySelector(`[data-game-option="${item.answerIndex}"]`);
      if (right) right.classList.add('game-answer-right');
    }
    area.querySelectorAll('[data-game-option]').forEach(b => { b.disabled = true; });
    const feedback = area.querySelector('[data-game-feedback]');
    if (feedback) {
      feedback.textContent = res.correct ? 'Giusto! ✅' : `Sbagliato: la risposta giusta era «${item.options[item.answerIndex]}».`;
      feedback.classList.add(res.correct ? 'game-feedback-right' : 'game-feedback-wrong');
    }
    stopGameTimer();
    setTimeout(() => paintNovitaGame(area), 900);
  }));
  if (isLampo) {
    stopGameTimer();
    novitaGameState.secondsLeft = engine.perQuestionSeconds;
    const secondsEl = area.querySelector('[data-game-seconds]');
    novitaGameState.timer = setInterval(() => {
      novitaGameState.secondsLeft -= 1;
      if (secondsEl) secondsEl.textContent = Math.max(0, novitaGameState.secondsLeft);
      if (novitaGameState.secondsLeft <= 0) {
        stopGameTimer();
        engine.timeout();
        paintNovitaGame(area);
      }
    }, 1000);
  }
}

function paintTrueFalseGame(area, def, engine) {
  if (engine.finished) {
    area.innerHTML = gameResultHtml(def, engine);
    area.querySelector('[data-game-restart]').addEventListener('click', () => startNovitaGame(def.id, area.closest('[data-novita-games]')));
    finishNovitaGame(area, def);
    return;
  }
  const item = engine.current();
  area.innerHTML = `
    ${gameHeadHtml(def, engine)}
    <p class="game-prompt">«${escapeHtml(item.statement)}»</p>
    <div class="game-options">
      <button class="secondary" type="button" data-game-tf="1">✅ Vero</button>
      <button class="secondary" type="button" data-game-tf="0">❌ Falso</button>
    </div>
    <p class="muted" data-game-feedback></p>`;
  area.querySelectorAll('[data-game-tf]').forEach(btn => btn.addEventListener('click', () => {
    const res = engine.answer(btn.dataset.gameTf === '1');
    btn.classList.add(res.correct ? 'game-answer-right' : 'game-answer-wrong');
    area.querySelectorAll('[data-game-tf]').forEach(b => { b.disabled = true; });
    const feedback = area.querySelector('[data-game-feedback]');
    if (feedback) {
      feedback.textContent = res.correct ? 'Giusto! ✅' : `Sbagliato: era ${item.truth ? 'VERO' : 'FALSO'}.`;
      feedback.classList.add(res.correct ? 'game-feedback-right' : 'game-feedback-wrong');
    }
    setTimeout(() => paintNovitaGame(area), 900);
  }));
}

function paintMemoryGame(area, def, engine) {
  if (engine.finished) {
    area.innerHTML = `<p class="game-memory-done">🎉 Tutte le coppie trovate in ${engine.moves} mosse!</p>` + gameResultHtml(def, engine);
    area.querySelector('[data-game-restart]').addEventListener('click', () => startNovitaGame(def.id, area.closest('[data-novita-games]')));
    finishNovitaGame(area, def);
    return;
  }
  area.innerHTML = `
    <p class="game-status"><strong>${escapeHtml(def.name)}</strong> · Coppie trovate: ${engine.found} di ${engine.total} · Mosse: ${engine.moves}</p>
    <div class="game-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${engine.total}" aria-valuenow="${engine.found}"><span style="width:${engine.total ? Math.round((engine.found / engine.total) * 100) : 0}%"></span></div>
    <div class="game-memory">
      ${engine.deck.map((card, i) => {
        const openCard = engine.isOpen(i);
        const matched = engine.isMatched(i);
        const label = card.kind === 'tool' ? `${toolIcon(card.label)} ${card.label}` : `👷 ${card.label}`;
        return `<button class="game-card-cell${matched ? ' matched' : ''}${openCard ? ' open' : ''}" type="button" data-game-flip="${i}" ${matched ? 'disabled' : ''}>${openCard || matched ? escapeHtml(label) : '🂠'}</button>`;
      }).join('')}
    </div>
    <p class="muted">Tocca due carte: se attrezzo e mestiere si abbinano, restano scoperte.</p>`;
  area.querySelectorAll('[data-game-flip]').forEach(btn => btn.addEventListener('click', () => {
    engine.flip(Number(btn.dataset.gameFlip));
    paintNovitaGame(area);
  }));
}

function paintOrderGame(area, def, engine) {
  if (engine.finished) {
    area.innerHTML = `<p class="game-order-done">Ordine completato: <strong>${engine.score} fasi su ${engine.total}</strong> nella posizione esatta.</p>` + gameResultHtml(def, engine);
    area.querySelector('[data-game-restart]').addEventListener('click', () => startNovitaGame(def.id, area.closest('[data-novita-games]')));
    finishNovitaGame(area, def);
    return;
  }
  const picked = engine.picked;
  const tradeNote = def.perTrade && novitaGameState.trade ? ` · ${escapeHtml(novitaGameState.trade)}` : '';
  area.innerHTML = `
    <p class="game-status"><strong>${escapeHtml(def.name)}</strong>${tradeNote} · Lavoro: ${escapeHtml(engine.job)}</p>
    <div class="game-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${engine.total}" aria-valuenow="${picked.length}"><span style="width:${Math.round((picked.length / engine.total) * 100)}%"></span></div>
    <p class="muted">Tocca le fasi nell’ordine giusto:</p>
    <ol class="game-order-picked">
      ${picked.map(phase => `<li>${escapeHtml(phase)}</li>`).join('') || '<li class="muted">Nessuna fase scelta ancora.</li>'}
    </ol>
    <div class="game-options">
      ${engine.shuffled.filter(phase => !picked.includes(phase)).map(phase => `<button class="secondary" type="button" data-game-phase="${escapeHtml(phase)}">${escapeHtml(phase)}</button>`).join('')}
    </div>`;
  area.querySelectorAll('[data-game-phase]').forEach(btn => btn.addEventListener('click', () => {
    engine.pick(btn.dataset.gamePhase);
    paintNovitaGame(area);
  }));
}

// ------------------------------------------------------------------
// GIOCHI ARCADE — schermate (motori puri in src/arcade.js).
// Struttura comune: riga di stato con chip punti (ed eventuali
// vite/tempo), area di gioco grande da toccare col dito, riscontri
// animati giusto/sbagliato e schermata finale condivisa
// (gameResultHtml + finishNovitaGame, punti una sola volta).
// L'orologio di gioco è un unico intervallo in novitaGameState:
// cambiare gioco o sezione lo ferma sempre (stopGameTimer).
// ------------------------------------------------------------------
function arcadeHearts(lives) {
  const n = Math.max(0, Math.min(3, lives));
  return '❤️'.repeat(n) + '🖤'.repeat(3 - n);
}

function arcadeTimeBarHtml(engine) {
  const total = engine.durationMs || 60000;
  const left = Math.max(0, total - (engine.elapsedMs || 0));
  return `<div class="game-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${left}"><span data-arcade-timebar style="width:${Math.round((left / total) * 100)}%"></span></div>`;
}

function arcadeHudHtml(def, engine, extra = '') {
  return `<p class="game-status"><strong>${escapeHtml(def.name)}</strong> · <span class="game-score-chip">Punti: ${engine.score}</span>${extra}</p>`;
}

function finishArcadePaint(area, def, engine) {
  stopGameTimer();
  area.innerHTML = gameResultHtml(def, engine);
  area.querySelector('[data-game-restart]').addEventListener('click', () => startNovitaGame(def.id, area.closest('[data-novita-games]')));
  finishNovitaGame(area, def);
}

// Intervallo guida delle schermate arcade: avanza il motore e
// ridisegna; si ferma da solo se la partita non è più quella
// corrente o se l'area è sparita dalla pagina.
function arcadeTicker(area, engine, step) {
  stopGameTimer();
  let last = performance.now();
  novitaGameState.timer = setInterval(() => {
    if (novitaGameState.engine !== engine || !area.isConnected) { stopGameTimer(); return; }
    const now = performance.now();
    const dt = Math.min(100, now - last);
    last = now;
    step(dt);
  }, 50);
}

function arcadeItemEmoji(item) {
  return item.kind === 'danger' ? item.label : toolIcon(item.label);
}

function paintArcadeGame(area, def, engine) {
  switch (def.id) {
    case 'acchiappa-attrezzi': return paintFallingGame(area, def, engine, { basket: '🧰', stepFn: arcadeStep, moveFn: arcadeMoveBasket, secondsFn: arcadeSecondsLeft });
    case 'schiva-pericoli': return paintFallingGame(area, def, engine, { basket: '👷', stepFn: dodgeStep, moveFn: arcadeMoveBasket, secondsFn: arcadeSecondsLeft });
    case 'pesca-attrezzi': return paintConveyorGame(area, def, engine);
    case 'riflessi-cantiere': return paintReflexGame(area, def, engine);
    case 'smista-velocita': return paintSortGame(area, def, engine);
    case 'sequenza-attrezzi': return paintSequenceGame(area, def, engine);
    case 'fasi-velocita': return paintPhasesSpeedGame(area, def, engine);
    case 'centra-bersaglio': return paintAimGame(area, def, engine);
    case 'trova-intruso': return paintIntruderGame(area, def, engine);
    case 'conta-attrezzi': return paintCountGame(area, def, engine);
    case 'memoria-tempo': return paintTimedMemoryGame(area, def, engine);
    case 'percorso-sicuro': return paintPathGame(area, def, engine);
    case 'ruota-attrezzi': return paintWheelGame(area, def, engine);
    case 'bilancia-carico': return paintBalanceGame(area, def, engine);
    case 'abbina-mestiere': return paintRoundChoiceGame(area, def, engine, { tickFn: matchTick, answerFn: matchAnswer, roundMs: 6000 });
    case 'completa-parola': return paintRoundChoiceGame(area, def, engine, { tickFn: wordTick, answerFn: wordAnswer, roundMs: 6000, promptPrefix: 'Completa: ' });
    case 'fase-mancante': return paintRoundChoiceGame(area, def, engine, { tickFn: missingPhaseTick, answerFn: missingPhaseAnswer, roundMs: 8000 });
    case 'caccia-attrezzi': return paintHuntGame(area, def, engine);
    case 'impila-colli': return paintStackGame(area, def, engine);
    case 'spunta-attrezzo': return paintPopGame(area, def, engine);
    case 'memoria-flash': return paintFlashGame(area, def, engine);
    case 'coppie-attrezzo-uso': return paintPairsGame(area, def, engine);
    case 'e-del-mestiere': return paintGoNoGoGame(area, def, engine);
    case 'sicurezza-lampo': return paintSafetyDashGame(area, def, engine);
    default: return undefined;
  }
}

// Schermata di partenza dei giochi continui: regole in una riga e
// pulsante grande; la partita parte solo col tocco su «Parti».
function arcadeStartHtml(def, ruleLine) {
  return `
    <p class="game-prompt">👉 ${escapeHtml(ruleLine)}</p>
    <div class="actions"><button class="primary arcade-big-btn" type="button" data-arcade-start>▶ Parti!</button></div>`;
}

// Giochi con caduta (Acchiappa gli attrezzi, Schiva i pericoli):
// area touch, oggetti che cadono, contenitore/lavoratore in basso
// mosso col dito o con le frecce.
function paintFallingGame(area, def, engine, { basket, stepFn, moveFn, secondsFn }) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  if (!novitaGameState.arcadeUi?.started) {
    area.innerHTML = arcadeHudHtml(def, engine) + arcadeStartHtml(def, def.desc);
    area.querySelector('[data-arcade-start]').addEventListener('click', () => {
      novitaGameState.arcadeUi = { started: true };
      paintArcadeGame(area, def, engine);
    });
    return;
  }
  area.innerHTML = `
    ${arcadeHudHtml(def, engine, ` · <span data-arcade-lives>${arcadeHearts(engine.lives)}</span> · ⏱ <span data-arcade-seconds>${secondsFn(engine)}</span> s`)}
    ${arcadeTimeBarHtml(engine)}
    <div class="arcade-stage" data-arcade-stage tabindex="0" role="application" aria-label="Area di gioco: muovi il contenitore col dito o con le frecce">
      <div class="arcade-items" data-arcade-items></div>
      <div class="arcade-basket" data-arcade-basket style="left:${engine.basketX}%">${basket}</div>
    </div>
    <p class="muted">Trascina il dito sull’area di gioco (o usa le frecce ◀ ▶) per muovere ${basket === '🧰' ? 'la cassetta' : 'il lavoratore'}.</p>`;
  const stage = area.querySelector('[data-arcade-stage]');
  const itemsLayer = area.querySelector('[data-arcade-items]');
  const basketEl = area.querySelector('[data-arcade-basket]');
  const moveFromEvent = event => {
    const rect = stage.getBoundingClientRect();
    if (!rect.width) return;
    const clientX = event.touches?.[0]?.clientX ?? event.clientX;
    if (typeof clientX !== 'number') return;
    moveFn(engine, ((clientX - rect.left) / rect.width) * 100);
    basketEl.style.left = `${engine.basketX}%`;
  };
  stage.addEventListener('pointermove', moveFromEvent);
  stage.addEventListener('pointerdown', moveFromEvent);
  stage.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      moveFn(engine, engine.basketX + (event.key === 'ArrowLeft' ? -7 : 7));
      basketEl.style.left = `${engine.basketX}%`;
    }
  });
  arcadeTicker(area, engine, dt => {
    const events = stepFn(engine, dt);
    itemsLayer.innerHTML = engine.items.map(item => `<span class="arcade-item" style="left:${item.x}%;top:${item.y}%">${arcadeItemEmoji(item)}</span>`).join('');
    basketEl.style.left = `${engine.basketX}%`;
    const livesEl = area.querySelector('[data-arcade-lives]');
    if (livesEl) livesEl.textContent = arcadeHearts(engine.lives);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = secondsFn(engine);
    const barEl = area.querySelector('[data-arcade-timebar]');
    if (barEl) barEl.style.width = `${Math.max(0, Math.round(((engine.durationMs - engine.elapsedMs) / engine.durationMs) * 100))}%`;
    const chip = area.querySelector('.game-score-chip');
    if (chip) chip.textContent = `Punti: ${engine.score}`;
    for (const ev of events) {
      stage.classList.remove('flash-good', 'flash-bad');
      void stage.offsetWidth;
      stage.classList.add(ev.type === 'good' ? 'flash-good' : 'flash-bad');
      if (ev.type === 'bad' && navigator.vibrate) navigator.vibrate(120);
    }
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

// Pesca l'attrezzo giusto: nastro scorrevole su 3 corsie, gli
// attrezzi si toccano al volo.
function paintConveyorGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  if (!novitaGameState.arcadeUi?.started) {
    area.innerHTML = arcadeHudHtml(def, engine) + arcadeStartHtml(def, def.desc);
    area.querySelector('[data-arcade-start]').addEventListener('click', () => {
      novitaGameState.arcadeUi = { started: true };
      paintArcadeGame(area, def, engine);
    });
    return;
  }
  area.innerHTML = `
    ${arcadeHudHtml(def, engine, ` · <span data-arcade-lives>${arcadeHearts(engine.lives)}</span> · ⏱ <span data-arcade-seconds>${arcadeSecondsLeft(engine)}</span> s`)}
    ${arcadeTimeBarHtml(engine)}
    <div class="arcade-stage arcade-conveyor" data-arcade-stage>
      <div class="arcade-items" data-arcade-items></div>
    </div>
    <p class="muted">Tocca gli attrezzi del mestiere mentre scorrono sul nastro.</p>`;
  const stage = area.querySelector('[data-arcade-stage]');
  const itemsLayer = area.querySelector('[data-arcade-items]');
  itemsLayer.addEventListener('click', event => {
    const el = event.target.closest('[data-conveyor-item]');
    if (!el) return;
    const res = conveyorTap(engine, Number(el.dataset.conveyorItem));
    stage.classList.remove('flash-good', 'flash-bad');
    void stage.offsetWidth;
    stage.classList.add(res.correct ? 'flash-good' : 'flash-bad');
    if (!res.correct && navigator.vibrate) navigator.vibrate(120);
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
  arcadeTicker(area, engine, dt => {
    conveyorTick(engine, dt);
    itemsLayer.innerHTML = engine.items.map(item => `<button class="arcade-item arcade-item-btn" type="button" data-conveyor-item="${item.id}" style="left:${item.x}%;top:${6 + item.lane * 30}%" aria-label="${escapeHtml(item.label)}">${arcadeItemEmoji(item)}<span class="arcade-item-label">${escapeHtml(item.label)}</span></button>`).join('');
    const livesEl = area.querySelector('[data-arcade-lives]');
    if (livesEl) livesEl.textContent = arcadeHearts(engine.lives);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = arcadeSecondsLeft(engine);
    const chip = area.querySelector('.game-score-chip');
    if (chip) chip.textContent = `Punti: ${engine.score}`;
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

// Sequenza degli attrezzi (stile Simon): la sequenza si illumina
// un attrezzo alla volta, poi il giocatore la ripete toccando i
// tasti grandi degli attrezzi.
function paintSequenceGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const ui = novitaGameState.arcadeUi = { phase: 'show', showIdx: 0, accMs: 0 };
  const render = () => {
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · Round ${engine.round} · Sequenza da ${engine.sequence.length}`)}
      <p class="game-prompt" data-seq-note>${ui.phase === 'show' ? '👀 Guarda la sequenza…' : '👆 Tocca gli attrezzi nello stesso ordine!'}</p>
      <div class="arcade-grid">
        ${engine.pads.map(label => `<button class="arcade-cell" type="button" data-seq-pad="${escapeHtml(label)}" ${ui.phase !== 'input' ? 'disabled' : ''}><span class="arcade-cell-icon">${toolIcon(label)}</span><span class="arcade-cell-label">${escapeHtml(label)}</span></button>`).join('')}
      </div>`;
    area.querySelectorAll('[data-seq-pad]').forEach(btn => btn.addEventListener('click', () => {
      if (ui.phase !== 'input') return;
      const res = sequenceTap(engine, btn.dataset.seqPad);
      btn.classList.add(res.correct ? 'game-answer-right' : 'game-answer-wrong');
      if (!res.correct) { if (navigator.vibrate) navigator.vibrate(150); setTimeout(() => finishArcadePaint(area, def, engine), 500); return; }
      if (res.roundComplete) {
        if (engine.finished) { setTimeout(() => finishArcadePaint(area, def, engine), 500); return; }
        ui.phase = 'show'; ui.showIdx = 0; ui.accMs = 0;
        setTimeout(render, 600);
      }
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    if (ui.phase !== 'show' || engine.finished) return;
    ui.accMs += dt;
    const seq = sequenceToShow(engine);
    const stepMs = 550;
    if (ui.accMs >= stepMs) {
      ui.accMs = 0;
      const pads = area.querySelectorAll('[data-seq-pad]');
      pads.forEach(p => p.classList.remove('arcade-cell-lit'));
      if (ui.showIdx < seq.length) {
        const label = seq[ui.showIdx];
        const pad = [...pads].find(p => p.dataset.seqPad === label);
        if (pad) pad.classList.add('arcade-cell-lit');
        ui.showIdx += 1;
      } else {
        ui.phase = 'input';
        render();
      }
    }
  });
}

// Fasi in velocità: le fasi del lavoro sparse come grandi
// pulsanti; si toccano nell'ordine giusto, contro il tempo.
function paintPhasesSpeedGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · ⏱ <span data-arcade-seconds>${phasesSecondsLeft(engine)}</span> s · Lavori completati: ${engine.jobsDone}`)}
      ${arcadeTimeBarHtml(engine)}
      <p class="game-prompt">Lavoro: <strong>${escapeHtml(engine.job)}</strong> — tocca le fasi in ordine (${engine.picked.length}/${engine.order.length})</p>
      <ol class="game-order-picked">${engine.picked.map(p => `<li>${escapeHtml(p)}</li>`).join('') || '<li class="muted">Nessuna fase ancora: tocca la prima fase del lavoro.</li>'}</ol>
      <div class="game-options">
        ${engine.shuffled.filter(p => !engine.picked.includes(p)).map(p => `<button class="secondary" type="button" data-phases-tap="${escapeHtml(p)}">${escapeHtml(p)}</button>`).join('')}
      </div>
      <p class="muted" data-game-feedback></p>`;
    area.querySelectorAll('[data-phases-tap]').forEach(btn => btn.addEventListener('click', () => {
      const res = phasesTap(engine, btn.dataset.phasesTap);
      const fb = area.querySelector('[data-game-feedback]');
      if (!res.correct) {
        btn.classList.add('game-answer-wrong');
        if (fb) { fb.textContent = `Fuori ordine: la prossima fase giusta è «${res.expected}». Penalità −3 secondi.`; fb.classList.add('game-feedback-wrong'); }
        if (navigator.vibrate) navigator.vibrate(100);
        return;
      }
      render();
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    phasesTick(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = phasesSecondsLeft(engine);
    const barEl = area.querySelector('[data-arcade-timebar]');
    if (barEl) barEl.style.width = `${Math.max(0, Math.round(((engine.durationMs - engine.elapsedMs) / engine.durationMs) * 100))}%`;
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

// Centra il bersaglio: indicatore che corre sulla barra, zona
// verde da centrare col pulsante FERMA.
function paintAimGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  area.innerHTML = `
    ${arcadeHudHtml(def, engine, ` · Manche ${Math.min(engine.index + 1, engine.total)} di ${engine.total}`)}
    <p class="game-prompt">Ferma l’indicatore nella zona verde: <strong>${escapeHtml(engine.target)}</strong> ${toolIcon(engine.target)}</p>
    <div class="arcade-aim">
      <div class="arcade-aim-zone" style="left:${engine.zoneCenter - engine.zoneHalf}%;width:${engine.zoneHalf * 2}%"></div>
      <div class="arcade-aim-marker" data-aim-marker style="left:${engine.pos}%"></div>
    </div>
    <div class="actions"><button class="primary arcade-big-btn" type="button" data-aim-stop>🎯 FERMA!</button></div>
    <p class="muted" data-game-feedback></p>`;
  const marker = area.querySelector('[data-aim-marker]');
  area.querySelector('[data-aim-stop]').addEventListener('click', () => {
    const res = aimStop(engine);
    const fb = area.querySelector('[data-game-feedback]');
    if (fb) {
      fb.textContent = res.points >= 3 ? 'Centro perfetto! 🎯 +3 punti' : res.points === 2 ? 'Zona verde! ✅ +2 punti' : res.points === 1 ? 'Vicino: +1 punto' : 'Troppo lontano: 0 punti.';
      fb.classList.add(res.points >= 2 ? 'game-feedback-right' : 'game-feedback-wrong');
    }
    stopGameTimer();
    setTimeout(() => { if (novitaGameState.engine === engine) paintArcadeGame(area, def, engine); }, 800);
  });
  arcadeTicker(area, engine, dt => {
    aimTick(engine, dt);
    if (marker) marker.style.left = `${engine.pos}%`;
  });
}

// Trova l'intruso: griglia di attrezzi con un intruso nascosto.
function paintIntruderGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · Manche ${Math.min(engine.index + 1, engine.total)} di ${engine.total} · ⏱ <span data-arcade-seconds>${Math.max(0, Math.ceil((8000 - engine.roundElapsedMs) / 1000))}</span> s`)}
      <p class="game-prompt">Uno di questi attrezzi <strong>non</strong> è del mestiere scelto: trovalo e toccalo!</p>
      <div class="arcade-grid">
        ${engine.cells.map((label, i) => `<button class="arcade-cell" type="button" data-intruder-cell="${i}"><span class="arcade-cell-icon">${toolIcon(label)}</span><span class="arcade-cell-label">${escapeHtml(label)}</span></button>`).join('')}
      </div>
      <p class="muted" data-game-feedback></p>`;
    area.querySelectorAll('[data-intruder-cell]').forEach(btn => btn.addEventListener('click', () => {
      const res = intruderTap(engine, Number(btn.dataset.intruderCell));
      if (res.correct) { btn.classList.add('game-answer-right'); setTimeout(render, 300); }
      else {
        btn.classList.add('game-answer-wrong');
        btn.disabled = true;
        const chip = area.querySelector('.game-score-chip');
        if (chip) chip.textContent = `Punti: ${engine.score}`;
        if (navigator.vibrate) navigator.vibrate(80);
      }
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    const before = engine.index;
    intruderTick(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = Math.max(0, Math.ceil((8000 - engine.roundElapsedMs) / 1000));
    if (engine.finished) finishArcadePaint(area, def, engine);
    else if (engine.index !== before) render();
  });
}

// Conta gli attrezzi: si mostrano 3 secondi, poi si risponde.
function paintCountGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    if (engine.phase === 'show') {
      area.innerHTML = `
        ${arcadeHudHtml(def, engine, ` · Manche ${Math.min(engine.index + 1, engine.total)} di ${engine.total}`)}
        <p class="game-prompt">Guarda bene e conta i <strong>${escapeHtml(engine.target)}</strong> ${toolIcon(engine.target)}…</p>
        <div class="arcade-count-board">
          ${engine.shown.map(label => `<span class="arcade-count-item">${toolIcon(label)}</span>`).join('')}
        </div>`;
    } else {
      area.innerHTML = `
        ${arcadeHudHtml(def, engine, ` · Manche ${Math.min(engine.index + 1, engine.total)} di ${engine.total}`)}
        <p class="game-prompt">Quanti <strong>${escapeHtml(engine.target)}</strong> ${toolIcon(engine.target)} hai visto?</p>
        <div class="game-options">
          ${engine.options.map(n => `<button class="secondary arcade-big-btn" type="button" data-count-answer="${n}">${n}</button>`).join('')}
        </div>
        <p class="muted" data-game-feedback></p>`;
      area.querySelectorAll('[data-count-answer]').forEach(btn => btn.addEventListener('click', () => {
        const res = countAnswer(engine, Number(btn.dataset.countAnswer));
        btn.classList.add(res.correct ? 'game-answer-right' : 'game-answer-wrong');
        setTimeout(render, 500);
      }));
    }
  };
  render();
  arcadeTicker(area, engine, dt => {
    const wasShow = engine.phase === 'show';
    countTick(engine, dt);
    if (engine.finished) finishArcadePaint(area, def, engine);
    else if (wasShow && engine.phase === 'ask') render();
  });
}

// Memoria a tempo: coppie uguali da scoprire entro 60 secondi.
function paintTimedMemoryGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · Coppie: ${engine.found} di ${engine.pairs} · Mosse: ${engine.moves} · ⏱ <span data-arcade-seconds>${Math.max(0, Math.ceil((engine.durationMs - engine.elapsedMs) / 1000))}</span> s`)}
      ${arcadeTimeBarHtml(engine)}
      <div class="game-memory">
        ${engine.deck.map((card, i) => {
          const open = card.matched || engine.open.includes(i);
          return `<button class="game-card-cell${card.matched ? ' matched' : ''}${open ? ' open' : ''}" type="button" data-tmemory-flip="${i}" ${card.matched ? 'disabled' : ''}>${open ? `${toolIcon(card.label)} ${escapeHtml(card.label)}` : '🂠'}</button>`;
        }).join('')}
      </div>
      <p class="muted">Tocca due carte: se sono lo stesso attrezzo, restano scoperte.</p>`;
    area.querySelectorAll('[data-tmemory-flip]').forEach(btn => btn.addEventListener('click', () => {
      const res = timedMemoryFlip(engine, Number(btn.dataset.tmemoryFlip));
      if (res.pendingClose) {
        render();
        setTimeout(() => { timedMemoryClose(engine); if (novitaGameState.engine === engine) render(); }, 900);
      } else render();
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    timedMemoryTick(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = Math.max(0, Math.ceil((engine.durationMs - engine.elapsedMs) / 1000));
    const barEl = area.querySelector('[data-arcade-timebar]');
    if (barEl) barEl.style.width = `${Math.max(0, Math.round(((engine.durationMs - engine.elapsedMs) / engine.durationMs) * 100))}%`;
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

// Percorso sicuro: griglia 4×5, si sale riga per riga.
function paintPathGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · <span data-arcade-lives>${arcadeHearts(engine.lives)}</span> · ⏱ <span data-arcade-seconds>${Math.max(0, Math.ceil((engine.durationMs - engine.elapsedMs) / 1000))}</span> s · Percorsi completati: ${engine.pathsDone}`)}
      ${arcadeTimeBarHtml(engine)}
      <p class="game-prompt">Sali fino in cima toccando solo caselle sicure: la riga attiva è quella evidenziata. 🏁 = arrivo</p>
      <div class="arcade-path">
        ${engine.dangers.map((rowDangers, r) => `
          <div class="arcade-path-row${r === engine.row ? ' active' : ''}">
            ${[0, 1, 2, 3].map(c => {
              const revealed = engine.revealed[r].has(c);
              const passed = r > engine.row;
              const label = revealed ? '⚠️' : passed ? '✅' : r === 0 && c === 3 ? '🏁' : '▫️';
              return `<button class="arcade-path-cell${revealed ? ' danger' : ''}${passed ? ' passed' : ''}" type="button" data-path-cell="${r}:${c}" ${r !== engine.row || revealed ? 'disabled' : ''}>${label}</button>`;
            }).join('')}
          </div>`).join('')}
      </div>
      <p class="muted" data-game-feedback></p>`;
    area.querySelectorAll('[data-path-cell]').forEach(btn => btn.addEventListener('click', () => {
      const [r, c] = btn.dataset.pathCell.split(':').map(Number);
      const res = pathTap(engine, r, c);
      if (!res.correct && res.danger && navigator.vibrate) navigator.vibrate(130);
      render();
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    pathTick(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = Math.max(0, Math.ceil((engine.durationMs - engine.elapsedMs) / 1000));
    const barEl = area.querySelector('[data-arcade-timebar]');
    if (barEl) barEl.style.width = `${Math.max(0, Math.round(((engine.durationMs - engine.elapsedMs) / engine.durationMs) * 100))}%`;
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

// Riflessi da cantiere: griglia 3×3, tocca l'attrezzo nominato.
function paintReflexGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · Manche ${Math.min(engine.index + 1, engine.total)} di ${engine.total} · ⏱ <span data-arcade-seconds>${Math.max(0, Math.ceil((5000 - engine.roundElapsedMs) / 1000))}</span> s`)}
      <p class="game-prompt">Tocca in fretta: <strong>${escapeHtml(engine.target)}</strong> ${toolIcon(engine.target)}</p>
      <div class="arcade-grid">
        ${engine.cells.map((label, i) => `<button class="arcade-cell" type="button" data-reflex-cell="${i}"><span class="arcade-cell-icon">${toolIcon(label)}</span><span class="arcade-cell-label">${escapeHtml(label)}</span></button>`).join('')}
      </div>
      <p class="muted" data-game-feedback></p>`;
    area.querySelectorAll('[data-reflex-cell]').forEach(btn => btn.addEventListener('click', () => {
      const res = reflexTap(engine, Number(btn.dataset.reflexCell));
      btn.classList.add(res.correct ? 'game-answer-right' : 'game-answer-wrong');
      setTimeout(render, res.correct ? 250 : 450);
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    const before = engine.index;
    reflexTick(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = Math.max(0, Math.ceil((5000 - engine.roundElapsedMs) / 1000));
    if (engine.finished) finishArcadePaint(area, def, engine);
    else if (engine.index !== before) render();
  });
}

// Ruota degli attrezzi: la luce gira sulle caselle, FERMA la
// ferma sull'attrezzo nominato.
function paintWheelGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  area.innerHTML = `
    ${arcadeHudHtml(def, engine, ` · Manche ${Math.min(engine.index + 1, engine.total)} di ${engine.total}`)}
    <p class="game-prompt">Ferma la ruota su: <strong>${escapeHtml(engine.target)}</strong> ${toolIcon(engine.target)}</p>
    <div class="arcade-grid arcade-wheel">
      ${engine.ring.map((label, i) => `<span class="arcade-cell${i === engine.highlight ? ' arcade-cell-lit' : ''}" data-wheel-cell="${i}"><span class="arcade-cell-icon">${toolIcon(label)}</span><span class="arcade-cell-label">${escapeHtml(label)}</span></span>`).join('')}
    </div>
    <div class="actions"><button class="primary arcade-big-btn" type="button" data-wheel-stop>🛑 FERMA LA RUOTA!</button></div>
    <p class="muted" data-game-feedback></p>`;
  area.querySelector('[data-wheel-stop]').addEventListener('click', () => {
    const res = wheelStop(engine);
    const fb = area.querySelector('[data-game-feedback]');
    if (fb) {
      fb.textContent = res.correct ? 'Fermata perfetta! 🎯 +3 punti' : `Era su «${engine.ring[engine.highlight]}»: niente punti.`;
      fb.classList.add(res.correct ? 'game-feedback-right' : 'game-feedback-wrong');
    }
    stopGameTimer();
    setTimeout(() => { if (novitaGameState.engine === engine) paintArcadeGame(area, def, engine); }, 800);
  });
  arcadeTicker(area, engine, dt => {
    wheelTick(engine, dt);
    area.querySelectorAll('[data-wheel-cell]').forEach((el, i) => el.classList.toggle('arcade-cell-lit', i === engine.highlight));
  });
}

// Bilancia il carico: indicatore da tenere nella zona verde.
function paintBalanceGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  area.innerHTML = `
    ${arcadeHudHtml(def, engine, ` · ⏱ <span data-arcade-seconds>${balanceSecondsLeft(engine)}</span> s`)}
    ${arcadeTimeBarHtml(engine)}
    <p class="game-prompt">Tieni l’indicatore nella <strong>zona verde</strong>: usa i pulsanti quando scivola fuori.</p>
    <div class="arcade-balance">
      <div class="arcade-balance-zone"></div>
      <div class="arcade-balance-needle" data-balance-needle style="left:50%"></div>
    </div>
    <div class="arcade-sort-btns">
      <button class="secondary arcade-big-btn" type="button" data-balance-left>◀ Sposta a sinistra</button>
      <button class="secondary arcade-big-btn" type="button" data-balance-right>Sposta a destra ▶</button>
    </div>`;
  const needle = area.querySelector('[data-balance-needle]');
  area.querySelector('[data-balance-left]').addEventListener('click', () => balancePush(engine, -1));
  area.querySelector('[data-balance-right]').addEventListener('click', () => balancePush(engine, 1));
  arcadeTicker(area, engine, dt => {
    balanceTick(engine, dt);
    if (needle) {
      needle.style.left = `${((engine.value + 60) / 120) * 100}%`;
      needle.classList.toggle('in-zone', Math.abs(engine.value) <= 15);
    }
    const chip = area.querySelector('.game-score-chip');
    if (chip) chip.textContent = `Punti: ${engine.score}`;
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = balanceSecondsLeft(engine);
    const barEl = area.querySelector('[data-arcade-timebar]');
    if (barEl) barEl.style.width = `${Math.max(0, Math.round(((engine.durationMs - engine.elapsedMs) / engine.durationMs) * 100))}%`;
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

// Manche a scelta con tempo (Abbina attrezzo e mestiere, Completa
// la parola, La fase mancante): prompt, opzioni grandi, orologio
// per manche che allo scadere passa avanti da solo.
function paintRoundChoiceGame(area, def, engine, { tickFn, answerFn, roundMs, promptPrefix = '' }) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    const item = engine.current();
    if (!item) return finishArcadePaint(area, def, engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · Manche ${Math.min(engine.index + 1, engine.total)} di ${engine.total} · ⏱ <span data-arcade-seconds>${Math.max(0, Math.ceil((roundMs - engine.roundElapsedMs) / 1000))}</span> s`)}
      <p class="game-prompt">${promptPrefix}${escapeHtml(item.prompt)}</p>
      <div class="game-options">
        ${item.options.map((option, i) => `<button class="secondary" type="button" data-round-option="${i}">${escapeHtml(option)}</button>`).join('')}
      </div>
      <p class="muted" data-game-feedback></p>`;
    area.querySelectorAll('[data-round-option]').forEach(btn => btn.addEventListener('click', () => {
      const res = answerFn(engine, Number(btn.dataset.roundOption));
      btn.classList.add(res.correct ? 'game-answer-right' : 'game-answer-wrong');
      if (!res.correct) {
        const right = area.querySelector(`[data-round-option="${item.answerIndex}"]`);
        if (right) right.classList.add('game-answer-right');
      }
      area.querySelectorAll('[data-round-option]').forEach(b => { b.disabled = true; });
      setTimeout(render, 650);
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    const before = engine.index;
    tickFn(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = Math.max(0, Math.ceil((roundMs - engine.roundElapsedMs) / 1000));
    if (engine.finished) finishArcadePaint(area, def, engine);
    else if (engine.index !== before) render();
  });
}

// Caccia agli attrezzi: oggetti sparsi nell'area, si toccano i
// richiesti.
function paintHuntGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · ⏱ <span data-arcade-seconds>${huntSecondsLeft(engine)}</span> s · Ondata ${engine.waves + 1}`)}
      ${arcadeTimeBarHtml(engine)}
      <p class="game-prompt">Trova e tocca: ${engine.targets.map(t => `<strong>${toolIcon(t)} ${escapeHtml(t)}</strong>`).join(' · ')}</p>
      <div class="arcade-stage arcade-hunt" data-arcade-stage>
        ${engine.items.map(item => `<button class="arcade-item arcade-item-btn${item.found ? ' found' : ''}" type="button" data-hunt-item="${item.id}" style="left:${item.x}%;top:${item.y}%" ${item.found ? 'disabled' : ''} aria-label="${escapeHtml(item.label)}">${toolIcon(item.label)}<span class="arcade-item-label">${escapeHtml(item.label)}</span></button>`).join('')}
      </div>
      <p class="muted" data-game-feedback></p>`;
    area.querySelectorAll('[data-hunt-item]').forEach(btn => btn.addEventListener('click', () => {
      const res = huntTap(engine, Number(btn.dataset.huntItem));
      if (!res.correct && navigator.vibrate) navigator.vibrate(80);
      render();
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    huntTick(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = huntSecondsLeft(engine);
    const barEl = area.querySelector('[data-arcade-timebar]');
    if (barEl) barEl.style.width = `${Math.max(0, Math.round(((engine.durationMs - engine.elapsedMs) / engine.durationMs) * 100))}%`;
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

// Impila i colli: il collo scorre sopra la pila, si lascia cadere
// col pulsante grande.
function paintStackGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  area.innerHTML = `
    ${arcadeHudHtml(def, engine, ` · <span data-arcade-lives>${arcadeHearts(engine.lives)}</span> · Lanci: ${engine.drops} di ${engine.maxDrops}`)}
    <p class="game-prompt">Quando il collo è sopra la pila, tocca «Lascia cadere»: più è allineato, più punti fai.</p>
    <div class="arcade-stack" data-arcade-stage>
      <div class="arcade-stack-moving" data-stack-moving style="left:${engine.x}%">📦</div>
      <div class="arcade-stack-base">
        ${engine.stack.map(x => `<span class="arcade-stack-block" style="left:${x}%">📦</span>`).join('')}
        ${engine.stack.length ? '' : `<span class="arcade-stack-block base" style="left:${engine.baseX}%">🟦</span>`}
      </div>
    </div>
    <div class="actions"><button class="primary arcade-big-btn" type="button" data-stack-drop>⬇️ Lascia cadere il collo</button></div>
    <p class="muted" data-game-feedback></p>`;
  const moving = area.querySelector('[data-stack-moving]');
  area.querySelector('[data-stack-drop]').addEventListener('click', () => {
    const res = stackDrop(engine);
    const fb = area.querySelector('[data-game-feedback]');
    if (fb) {
      fb.textContent = res.points >= 3 ? 'Allineamento perfetto! 🎯 +3 punti' : res.points === 2 ? 'Buono! ✅ +2 punti' : res.points === 1 ? 'Sufficiente: +1 punto' : 'Fuori pila! ❌ Una vita in meno.';
      fb.classList.add(res.points > 0 ? 'game-feedback-right' : 'game-feedback-wrong');
    }
    if (res.points === 0 && navigator.vibrate) navigator.vibrate(130);
    stopGameTimer();
    setTimeout(() => { if (novitaGameState.engine === engine) paintArcadeGame(area, def, engine); }, 700);
  });
  arcadeTicker(area, engine, dt => {
    stackTick(engine, dt);
    if (moving) moving.style.left = `${engine.x}%`;
  });
}

// Spunta l'attrezzo: caselle 3×3 dove gli attrezzi spuntano a
// sorpresa per meno di un secondo.
function paintPopGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  area.innerHTML = `
    ${arcadeHudHtml(def, engine, ` · <span data-arcade-lives>${arcadeHearts(engine.lives)}</span> · ⏱ <span data-arcade-seconds>${popSecondsLeft(engine)}</span> s`)}
    ${arcadeTimeBarHtml(engine)}
    <p class="game-prompt">Tocca in fretta gli attrezzi <strong>del mestiere scelto</strong> quando spuntano. Attento ai ⚠️!</p>
    <div class="arcade-grid" data-pop-grid>
      ${Array.from({ length: 9 }, (_, i) => `<button class="arcade-cell" type="button" data-pop-cell="${i}"><span class="arcade-cell-icon" data-pop-icon></span><span class="arcade-cell-label" data-pop-label></span></button>`).join('')}
    </div>`;
  const cells = [...area.querySelectorAll('[data-pop-cell]')];
  cells.forEach(btn => btn.addEventListener('click', () => {
    const res = popTap(engine, Number(btn.dataset.popCell));
    if (res.correct) btn.classList.add('game-answer-right');
    else if (!res.ignored) { btn.classList.add('game-answer-wrong'); if (navigator.vibrate) navigator.vibrate(100); }
  }));
  let lastSignature = '';
  arcadeTicker(area, engine, dt => {
    popTick(engine, dt);
    const signature = engine.current ? `${engine.current.cell}:${engine.current.label}` : 'none';
    if (signature !== lastSignature) {
      lastSignature = signature;
      cells.forEach((btn, i) => {
        const icon = btn.querySelector('[data-pop-icon]');
        const label = btn.querySelector('[data-pop-label]');
        const active = engine.current && engine.current.cell === i;
        if (icon) icon.textContent = active ? arcadeItemEmoji(engine.current) : '';
        if (label) label.textContent = active ? engine.current.label : '';
        btn.classList.toggle('arcade-cell-lit', Boolean(active));
      });
    }
    const chip = area.querySelector('.game-score-chip');
    if (chip) chip.textContent = `Punti: ${engine.score}`;
    const livesEl = area.querySelector('[data-arcade-lives]');
    if (livesEl) livesEl.textContent = arcadeHearts(engine.lives);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = popSecondsLeft(engine);
    const barEl = area.querySelector('[data-arcade-timebar]');
    if (barEl) barEl.style.width = `${Math.max(0, Math.round(((engine.durationMs - engine.elapsedMs) / engine.durationMs) * 100))}%`;
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

// Memoria flash: 4 attrezzi mostrati 3 secondi, poi da ritrovare.
function paintFlashGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    if (engine.phase === 'show') {
      area.innerHTML = `
        ${arcadeHudHtml(def, engine, ` · Manche ${Math.min(engine.index + 1, engine.rounds)} di ${engine.rounds}`)}
        <p class="game-prompt">Memorizza questi 4 attrezzi…</p>
        <div class="arcade-count-board">
          ${engine.shownSet.map(label => `<span class="arcade-count-item">${toolIcon(label)}</span>`).join('')}
        </div>`;
    } else {
      area.innerHTML = `
        ${arcadeHudHtml(def, engine, ` · Manche ${Math.min(engine.index + 1, engine.rounds)} di ${engine.rounds} · Ritrovati: ${engine.picked.length}/4`)}
        <p class="game-prompt">Quali erano i 4 attrezzi? Toccali tutti!</p>
        <div class="arcade-grid">
          ${engine.grid.map(label => `<button class="arcade-cell${engine.picked.includes(label) ? ' matched' : ''}" type="button" data-flash-cell="${escapeHtml(label)}" ${engine.picked.includes(label) ? 'disabled' : ''}><span class="arcade-cell-icon">${toolIcon(label)}</span><span class="arcade-cell-label">${escapeHtml(label)}</span></button>`).join('')}
        </div>
        <p class="muted" data-game-feedback></p>`;
      area.querySelectorAll('[data-flash-cell]').forEach(btn => btn.addEventListener('click', () => {
        const res = flashTap(engine, btn.dataset.flashCell);
        if (!res.correct && navigator.vibrate) navigator.vibrate(80);
        render();
      }));
    }
  };
  render();
  arcadeTicker(area, engine, dt => {
    const wasShow = engine.phase === 'show';
    flashTick(engine, dt);
    if (engine.finished) finishArcadePaint(area, def, engine);
    else if (wasShow && engine.phase === 'pick') render();
  });
}

// Coppie attrezzo–uso: carte scoperte da abbinare a coppie.
function paintPairsGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · Coppie: ${engine.found} di ${engine.pairsTotal} · ⏱ <span data-arcade-seconds>${Math.max(0, Math.ceil((engine.durationMs - engine.elapsedMs) / 1000))}</span> s`)}
      ${arcadeTimeBarHtml(engine)}
      <p class="game-prompt">Tocca un attrezzo e poi la carta col suo uso giusto.</p>
      <div class="arcade-pairs">
        ${engine.cards.map(card => `<button class="arcade-pair-card${card.matched ? ' matched' : ''}${engine.selected === card.id ? ' selected' : ''}" type="button" data-pair-card="${escapeHtml(card.id)}" ${card.matched ? 'disabled' : ''}>${card.kind === 'tool' ? `<span class="arcade-cell-icon">${toolIcon(card.label)}</span><span class="arcade-cell-label">${escapeHtml(card.label)}</span>` : `<span class="arcade-pair-use">${escapeHtml(card.label)}</span>`}</button>`).join('')}
      </div>
      <p class="muted" data-game-feedback></p>`;
    area.querySelectorAll('[data-pair-card]').forEach(btn => btn.addEventListener('click', () => {
      const res = pairsSelect(engine, btn.dataset.pairCard);
      if (res.match === false && navigator.vibrate) navigator.vibrate(80);
      render();
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    pairsTick(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = Math.max(0, Math.ceil((engine.durationMs - engine.elapsedMs) / 1000));
    const barEl = area.querySelector('[data-arcade-timebar]');
    if (barEl) barEl.style.width = `${Math.max(0, Math.round(((engine.durationMs - engine.elapsedMs) / engine.durationMs) * 100))}%`;
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

// È del mestiere? (vai/non vai): un attrezzo alla volta e un solo
// pulsante grande da toccare solo quando è quello giusto.
function paintGoNoGoGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    const item = gngCurrent(engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · <span data-arcade-lives>${arcadeHearts(engine.lives)}</span> · Presi: ${engine.taken}/${engine.total}`)}
      <div class="arcade-sort-item"><span class="arcade-sort-icon">${item ? toolIcon(item.label) : ''}</span><strong>${item ? escapeHtml(item.label) : ''}</strong></div>
      <p class="game-prompt">È un attrezzo del mestiere scelto (${escapeHtml(novitaGameState.trade || '')})? Tocca il pulsante <strong>solo se è lui</strong>: se è un estraneo, lascialo passare!</p>
      <div class="actions"><button class="primary arcade-big-btn" type="button" data-gng-tap>👆 È del mestiere!</button></div>
      <p class="muted" data-game-feedback></p>`;
    area.querySelector('[data-gng-tap]').addEventListener('click', () => {
      const res = gngTap(engine);
      if (!res.correct && navigator.vibrate) navigator.vibrate(110);
      render();
    });
  };
  render();
  arcadeTicker(area, engine, dt => {
    const before = engine.index;
    gngTick(engine, dt);
    if (engine.finished) finishArcadePaint(area, def, engine);
    else if (engine.index !== before) render();
  });
}

// Sicurezza lampo: frasi vero/falso con 4 secondi ciascuna.
function paintSafetyDashGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    const item = engine.current();
    if (!item) return finishArcadePaint(area, def, engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · Frase ${Math.min(engine.index + 1, engine.count)} di ${engine.count} · Serie: ${engine.streak} · ⏱ <span data-arcade-seconds>${Math.max(0, Math.ceil((4000 - engine.roundElapsedMs) / 1000))}</span> s`)}
      <p class="game-prompt">«${escapeHtml(item.statement)}»</p>
      <div class="game-options">
        <button class="secondary arcade-big-btn" type="button" data-safety-tf="1">✅ Vero</button>
        <button class="secondary arcade-big-btn" type="button" data-safety-tf="0">❌ Falso</button>
      </div>
      <p class="muted" data-game-feedback></p>`;
    area.querySelectorAll('[data-safety-tf]').forEach(btn => btn.addEventListener('click', () => {
      const res = safetyDashAnswer(engine, btn.dataset.safetyTf === '1');
      btn.classList.add(res.correct ? 'game-answer-right' : 'game-answer-wrong');
      setTimeout(render, 450);
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    const before = engine.index;
    safetyDashTick(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = Math.max(0, Math.ceil((4000 - engine.roundElapsedMs) / 1000));
    if (engine.finished) finishArcadePaint(area, def, engine);
    else if (engine.index !== before) render();
  });
}

// Smista in velocità: un attrezzo alla volta, due casse grandi.
function paintSortGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    const current = engine.current;
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · Errori: ${engine.errors}/3 · ⏱ <span data-arcade-seconds>${sortSecondsLeft(engine)}</span> s`)}
      ${arcadeTimeBarHtml(engine)}
      <div class="arcade-sort-item"><span class="arcade-sort-icon">${current ? toolIcon(current.label) : ''}</span><strong>${current ? escapeHtml(current.label) : ''}</strong></div>
      <p class="game-prompt">Questo attrezzo è del mestiere scelto (${escapeHtml(novitaGameState.trade || '')})?</p>
      <div class="arcade-sort-btns">
        <button class="primary arcade-big-btn" type="button" data-sort-yes>✅ Del mestiere</button>
        <button class="secondary arcade-big-btn" type="button" data-sort-no>❌ Non è del mestiere</button>
      </div>
      <p class="muted" data-game-feedback></p>`;
    const answer = claim => {
      const res = sortChoose(engine, claim);
      const fb = area.querySelector('[data-game-feedback]');
      if (fb) {
        fb.textContent = res.correct ? 'Giusto! ✅' : 'Sbagliato! ❌';
        fb.classList.add(res.correct ? 'game-feedback-right' : 'game-feedback-wrong');
      }
      if (!res.correct && navigator.vibrate) navigator.vibrate(100);
      setTimeout(render, 350);
    };
    area.querySelector('[data-sort-yes]').addEventListener('click', () => answer(true));
    area.querySelector('[data-sort-no]').addEventListener('click', () => answer(false));
  };
  render();
  arcadeTicker(area, engine, dt => {
    sortTick(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = sortSecondsLeft(engine);
    const barEl = area.querySelector('[data-arcade-timebar]');
    if (barEl) barEl.style.width = `${Math.max(0, Math.round(((engine.durationMs - engine.elapsedMs) / engine.durationMs) * 100))}%`;
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

async function renderNovitaMese(feature, panel) {
  const rows = await novitaService.workerLeaderboard();
  const people = await novitaPeople();
  const byId = new Map(people.map(p => [p.id, p]));
  panel.innerHTML = rows.length
    ? `<ol class="novita-rank">${rows.map((row, i) => {
        const person = byId.get(row.id);
        const name = row.name || person?.name || 'Lavoratore';
        const occupation = row.occupation || person?.occupation || '';
        return `<li><strong>${i + 1}. ${escapeHtml(name)}</strong>${occupation ? ` · ${escapeHtml(occupation)}` : ''} — <strong>${row.points} punti</strong><br><span class="muted">${row.answers} risposte utili · ${row.reviews} recensioni · ${row.sosHelps} aiuti SOS · ${row.beforeAfter} Prima e Dopo · ${row.challenges} sfide · ${row.games || 0} partite ai giochi</span></li>`;
      }).join('')}</ol>`
    : '<p class="muted">Ancora nessun punto: la classifica nasce dalle risposte utili, dalle recensioni, dagli aiuti SOS e dai lavori pubblicati.</p>';
}

async function renderNovitaBadge(feature, panel) {
  const me = novitaMe();
  const badges = await novitaService.list('badges');
  const mine = badges.find(b => b.userId === me.id);
  const myMedal = mine ? medalTier(mine.years) : null;
  panel.innerHTML = `
    ${mine
      ? `<p>Il tuo badge: <strong>✓ Mestiere verificato (dichiarato)</strong> — ${escapeHtml(mine.occupation)} · ${Number(mine.years) || 0} anni${myMedal ? ` · ${myMedal.label}` : ''}</p>`
      : `<form id="novita-badge-form" class="form">
          <label>Mestiere <input name="occupation" list="occupation-list" maxlength="80" required value="${escapeHtml(me.occupation)}"></label>
          <label>Anni di mestiere <input name="years" type="number" min="0" max="80" required></label>
          <label class="check"><input type="checkbox" name="declared" required> Dichiaro che questo è il mio mestiere vero e che lo faccio da questi anni.</label>
          <p class="error" id="novita-badge-error" role="alert"></p>
          <button class="primary" type="submit">Richiedi il badge</button>
        </form>`}
    <h4>Lavoratori verificati</h4>
    ${badges.length
      ? badges.map(b => `<div class="catalog-item"><strong>✓ ${escapeHtml(b.userName || '')} · ${escapeHtml(b.occupation)}</strong><span>${Number(b.years) || 0} anni${medalTier(b.years) ? ` · ${medalTier(b.years).label}` : ''}</span></div>`).join('')
      : '<p class="muted">Ancora nessun badge: sii il primo.</p>'}`;
  panel.querySelector('#novita-badge-form')?.addEventListener('submit', async event => {
    event.preventDefault();
    const errorEl = panel.querySelector('#novita-badge-error');
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const result = await novitaService.add('badges', {
      userId: me.id,
      userName: me.name,
      occupation: String(data.occupation || '').trim(),
      years: Number(data.years)
    });
    if (!result.ok) { errorEl.textContent = result.errors.join(' '); return; }
    toast('Badge registrato: mestiere verificato (dichiarato).');
    renderNovita();
  });
}

async function renderNovitaRecensioni(feature, panel) {
  const me = novitaMe();
  const people = await novitaPeople();
  const reviews = await novitaService.list('reviews');
  const byTarget = new Map();
  for (const review of reviews) {
    const list = byTarget.get(review.targetProfileId) || [];
    list.push(review);
    byTarget.set(review.targetProfileId, list);
  }
  const summary = [...byTarget.entries()].map(([id, list]) => {
    const person = people.find(p => p.id === id);
    const average = list.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / list.length;
    return {
      id,
      name: list[0].targetName || person?.name || 'Lavoratore',
      occupation: list[0].targetOccupation || person?.occupation || '',
      average,
      count: list.length,
      list
    };
  }).sort((a, b) => b.average - a.average);
  const candidates = people.filter(p => p.id !== me.id);
  panel.innerHTML = `
    <form id="novita-review-form" class="form">
      <label>Lavoratore <select name="target" required>${candidates.map(p => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} · ${escapeHtml(p.occupation)}</option>`).join('')}</select></label>
      <label>Stelle <select name="rating"><option value="5">★★★★★ (5)</option><option value="4">★★★★ (4)</option><option value="3">★★★ (3)</option><option value="2">★★ (2)</option><option value="1">★ (1)</option></select></label>
      <label>Recensione <textarea name="text" rows="3" maxlength="400"></textarea></label>
      <p class="error" id="novita-review-error" role="alert"></p>
      <button class="primary" type="submit">Pubblica recensione</button>
    </form>
    ${summary.length
      ? summary.map(s => `<div class="catalog-item"><strong>${escapeHtml(s.name)}</strong><span>${'★'.repeat(Math.round(s.average))} ${s.average.toFixed(1)} · ${s.count} recensioni</span>${s.list.map(r => `<p>«${escapeHtml(r.text || '')}» — ${escapeHtml(r.authorName || 'Cliente')}</p>`).join('')}</div>`).join('')
      : '<p class="muted">Ancora nessuna recensione.</p>'}`;
  panel.querySelector('#novita-review-form')?.addEventListener('submit', async event => {
    event.preventDefault();
    const errorEl = panel.querySelector('#novita-review-error');
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const target = people.find(p => p.id === data.target);
    if (!target) { errorEl.textContent = 'Scegli un lavoratore da recensire.'; return; }
    const result = await novitaService.add('reviews', {
      authorId: me.id,
      authorName: me.name,
      targetProfileId: target.id,
      targetName: target.name,
      targetOccupation: target.occupation || '',
      rating: Number(data.rating),
      text: String(data.text || '').trim()
    });
    if (!result.ok) { errorEl.textContent = result.errors.join(' '); return; }
    toast('Recensione pubblicata.');
    renderNovita();
  });
}

async function renderNovitaCv(feature, panel) {
  const me = novitaMe();
  const user = accountService.currentUser();
  const [badges, beforeAfter, reviews, questions] = await Promise.all([
    novitaService.list('badges'),
    novitaService.list('beforeAfter'),
    novitaService.list('reviews'),
    novitaService.list('questions')
  ]);
  const myBadge = badges.find(b => b.userId === me.id);
  const myWorks = beforeAfter.filter(item => item.authorId === me.id);
  const myReviews = reviews.filter(r => r.targetProfileId === me.id);
  const myAnswers = questions.reduce((n, q) => n + (q.answers || []).filter(a => a.authorId === me.id).length, 0);
  const average = myReviews.length ? (myReviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / myReviews.length).toFixed(1) : null;
  const medal = myBadge ? medalTier(myBadge.years) : null;
  panel.innerHTML = `<div class="card">
    <h4>${escapeHtml(user?.name || me.name)}</h4>
    <p>${escapeHtml(user?.occupation || '')} · ${escapeHtml(user?.country || '')}</p>
    ${user?.bio ? `<p>${escapeHtml(user.bio)}</p>` : ''}
    <p>${myBadge ? `✓ Mestiere verificato (dichiarato): ${escapeHtml(myBadge.occupation)} · ${Number(myBadge.years) || 0} anni` : 'Badge mestiere: non ancora richiesto (apri «Mestiere verificato»).'}</p>
    ${medal ? `<p>${medal.label}</p>` : ''}
    <p>Lavori Prima e Dopo pubblicati: <strong>${myWorks.length}</strong> · Risposte utili date: <strong>${myAnswers}</strong> · Recensioni ricevute: <strong>${myReviews.length}</strong>${average ? ` (media ${average} ★)` : ''}</p>
    <p class="muted">Le aziende iscritte che cercano il tuo mestiere possono vedere questo CV dalla sezione «Persone» e dai tuoi contenuti.</p>
    <div class="actions"><button class="secondary" type="button" id="novita-cv-share">Condividi il mio CV</button></div>
  </div>`;
  panel.querySelector('#novita-cv-share')?.addEventListener('click', async () => {
    const text = `CV Mani nel Mondo — ${user?.name || me.name}, ${user?.occupation || ''} (${user?.country || ''}). Badge: ${myBadge ? `verificato, ${Number(myBadge.years) || 0} anni` : 'non richiesto'}. Lavori pubblicati: ${myWorks.length}. Recensioni: ${myReviews.length}${average ? `, media ${average} su 5` : ''}.`;
    if (navigator.share) {
      try { await navigator.share({ title: 'CV Mani nel Mondo', text }); } catch { /* condivisione annullata */ }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(text).catch(() => {});
      toast('CV copiato: incollalo dove vuoi.');
    } else {
      toast('Condivisione non disponibile su questo dispositivo.');
    }
  });
}

// Traduttore unico per «Traduzione automatica dei post» (solo testo)
// e «Traduttore di Cantiere» (withVoice: dettatura + lettura a voce).
// Coppia di lingue LIBERA tra le 115 del servizio unico
// (src/translate.js), nei due sensi: pulsante di scambio per
// invertire al volo (la risposta del collega si traduce tornando
// indietro). La dettatura segue la lingua di partenza scelta; la
// lettura a voce usa la voce del dispositivo per la lingua di
// arrivo e, se il dispositivo non ce l'ha, lo dice e resta il testo.
function novitaLangOptions(selected) {
  return TRANSLATION_LANGUAGES.map(entry => `<option value="${entry.code}"${entry.code === selected ? ' selected' : ''}>${escapeHtml(entry.name)}</option>`).join('');
}

function renderNovitaTraduttore(feature, panel, withVoice) {
  let fromLang = 'it';
  let toLang = 'en';
  panel.innerHTML = `
    <form id="novita-translate-form" class="form">
      <label>${t('tr.from')} <select name="from">${novitaLangOptions(fromLang)}</select></label>
      <button class="secondary" type="button" id="novita-swap">${t('tr.swap')}</button>
      <label>${t('tr.to')} <select name="to">${novitaLangOptions(toLang)}</select></label>
      <label>${t('tr.text')} <textarea name="text" rows="3" maxlength="2000" required placeholder="${t('tr.textPh')}"></textarea></label>
      ${withVoice ? `<button class="secondary" type="button" id="novita-mic">${t('tr.dictate')}</button>` : ''}
      <p class="error" id="novita-translate-error" role="alert"></p>
      <button class="primary" type="submit">${t('tr.translate')}</button>
    </form>
    <p class="muted">${t('tr.note', { count: TRANSLATION_LANGUAGES.length })}</p>
    <div id="novita-translate-out"></div>`;
  const form = panel.querySelector('#novita-translate-form');
  const out = panel.querySelector('#novita-translate-out');
  const errorEl = panel.querySelector('#novita-translate-error');
  let lastTranslated = '';
  panel.querySelector('#novita-swap')?.addEventListener('click', () => {
    const swap = fromLang; fromLang = toLang; toLang = swap;
    form.elements.from.value = fromLang;
    form.elements.to.value = toLang;
    if (lastTranslated) form.elements.text.value = lastTranslated;
    out.innerHTML = '';
    errorEl.textContent = '';
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    fromLang = form.elements.from.value;
    toLang = form.elements.to.value;
    const text = String(form.elements.text.value || '');
    errorEl.textContent = '';
    out.innerHTML = `<p class="muted">${t('tr.working')}</p>`;
    try {
      const translated = await translateBetweenLanguages(text, { from: fromLang, to: toLang });
      lastTranslated = translated;
      const fromEntry = translationLanguage(fromLang);
      const toEntry = translationLanguage(toLang);
      out.innerHTML = `<div class="card"><p class="muted">${escapeHtml(fromEntry?.name || fromLang)} → ${escapeHtml(toEntry?.name || toLang)}</p><p>${escapeHtml(translated)}</p>${withVoice ? `<button class="secondary" type="button" id="novita-speak">${t('tr.speak')}</button><p class="muted" id="novita-voice-note"></p>` : ''}</div>`;
      if (withVoice) {
        out.querySelector('#novita-speak')?.addEventListener('click', () => {
          const spoken = speakText(translated, toLang);
          const note = out.querySelector('#novita-voice-note');
          if (!spoken && note) note.textContent = t('tr.voiceMissing', { lang: toEntry?.name || toLang });
        });
      }
    } catch (error) {
      out.innerHTML = '';
      errorEl.textContent = error.message;
    }
  });
  if (withVoice) {
    panel.querySelector('#novita-mic')?.addEventListener('click', () => {
      const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Recognition) { toast('Dettatura non supportata su questo dispositivo: scrivi il testo.'); return; }
      const recognition = new Recognition();
      recognition.lang = speechTagFor(form.elements.from.value);
      recognition.onresult = event => { form.elements.text.value = event.results[0][0].transcript; };
      recognition.onerror = () => toast('Dettatura non riuscita: scrivi il testo.');
      try { recognition.start(); } catch { toast('Dettatura non riuscita: scrivi il testo.'); }
    });
  }
}

async function renderNovitaFoto(feature, panel) {
  const me = novitaMe();
  const stories = (await storyService.listActiveStories()).filter(s => s.mediaType === 'foto');
  const counts = await novitaService.photoVoteCounts();
  const sorted = [...stories].sort((a, b) => (counts.get(b.id) || 0) - (counts.get(a.id) || 0));
  const winner = sorted.length && (counts.get(sorted[0].id) || 0) > 0 ? sorted[0] : null;
  panel.innerHTML = `
    ${winner ? `<p>🏆 In testa oggi: <strong>${escapeHtml(winner.ownerName)}</strong> con ${counts.get(winner.id)} voti.</p>` : ''}
    ${sorted.length
      ? sorted.map(s => {
          const url = storyService.storyUrl(s);
          return `<div class="catalog-item"><strong>${escapeHtml(s.ownerName)}</strong><span>${escapeHtml(s.caption || '')} · ${counts.get(s.id) || 0} voti</span>${url ? `<img class="foto-turno-img" src="${escapeHtml(url)}" alt="Foto del turno di ${escapeHtml(s.ownerName)}">` : ''}<div class="actions"><button class="secondary" type="button" data-foto-vote="${escapeHtml(s.id)}">Vota questa foto</button></div></div>`;
        }).join('')
      : '<p class="muted">Oggi nessuna foto del turno: pubblica una storia foto dalla sezione «Pubblica» e falla votare qui.</p>'}`;
  panel.querySelectorAll('[data-foto-vote]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await novitaService.votePhoto(btn.dataset.fotoVote, me.id);
    toast(result.alreadyVoted ? 'Hai già votato questa foto.' : 'Voto registrato!');
    renderNovita();
  }));
}

async function renderNovitaMuro(feature, panel) {
  const badges = await novitaService.list('badges');
  const rows = badges
    .map(b => ({ ...b, medal: medalTier(b.years) }))
    .filter(b => b.medal)
    .sort((a, b) => (Number(b.years) || 0) - (Number(a.years) || 0));
  panel.innerHTML = rows.length
    ? rows.map(b => `<div class="catalog-item"><strong>${b.medal.label}</strong><span>${escapeHtml(b.userName || '')} · ${escapeHtml(b.occupation)} · ${Number(b.years) || 0} anni di mestiere</span></div>`).join('')
    : '<p class="muted">Il muro è vuoto: le medaglie arrivano con i badge «Mestiere verificato» dai 10 anni di mestiere in su.</p>';
}

async function renderNovitaPassaparola(feature, panel) {
  const me = novitaMe();
  const people = await novitaPeople();
  const others = people.filter(p => p.id !== me.id);
  panel.innerHTML = others.length
    ? others.map(p => `<div class="catalog-item"><strong>${escapeHtml(p.name)} · ${escapeHtml(p.occupation)}</strong><span>${escapeHtml([p.city, p.country].filter(Boolean).join(', '))}</span><div class="actions"><button class="secondary" type="button" data-passaparola="${escapeHtml(p.id)}">Segnala a un amico</button></div></div>`).join('')
    : '<p class="muted">Ancora nessun lavoratore da segnalare.</p>';
  panel.querySelectorAll('[data-passaparola]').forEach(btn => btn.addEventListener('click', async () => {
    const person = people.find(p => p.id === btn.dataset.passaparola);
    if (!person) return;
    await novitaService.add('referrals', {
      fromId: me.id,
      fromName: me.name,
      workerId: person.id,
      workerName: person.name,
      workerOccupation: person.occupation || ''
    });
    const text = `Ti segnalo ${person.name}, ${person.occupation}${person.city ? ` a ${person.city}` : ''}: lo trovi su Mani nel Mondo, il social completo per tutti, con i mestieri in più.`;
    if (navigator.share) {
      try { await navigator.share({ title: 'Mani nel Mondo', text }); } catch { /* condivisione annullata */ }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(text).catch(() => {});
      toast('Testo copiato: incollalo all’amico.');
    } else {
      toast('Condivisione non disponibile su questo dispositivo.');
    }
  }));
}

function renderNovitaPausa(feature, panel) {
  panel.innerHTML = `
    <div class="card">
      <p id="novita-joke">${escapeHtml(TRADE_JOKES[pausaJokeIndex % TRADE_JOKES.length])}</p>
      <div class="actions"><button class="secondary" type="button" id="novita-joke-next">Un’altra battuta</button></div>
    </div>
    <div class="card">
      <h4>Due minuti di respiro</h4>
      <p class="muted">Inspira per 4 secondi, trattieni per 4, espira per 4. Ripeti finché il timer finisce.</p>
      <p id="novita-breath" class="novita-breath">2:00</p>
      <div class="actions">
        <button class="primary" type="button" id="novita-breath-start">Inizia la pausa</button>
        <button class="secondary" type="button" id="novita-breath-stop">Ferma</button>
      </div>
    </div>`;
  panel.querySelector('#novita-joke-next').addEventListener('click', () => {
    pausaJokeIndex += 1;
    renderNovita();
  });
  const breathEl = panel.querySelector('#novita-breath');
  panel.querySelector('#novita-breath-start').addEventListener('click', () => {
    if (pausaTimer) clearInterval(pausaTimer);
    let seconds = 120;
    breathEl.textContent = '2:00';
    pausaTimer = setInterval(() => {
      seconds -= 1;
      if (seconds < 0) seconds = 0;
      breathEl.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
      if (seconds <= 0) {
        clearInterval(pausaTimer);
        pausaTimer = null;
        toast('Pausa finita: buon lavoro!');
      }
    }, 1000);
  });
  panel.querySelector('#novita-breath-stop').addEventListener('click', () => {
    if (pausaTimer) { clearInterval(pausaTimer); pausaTimer = null; }
    breathEl.textContent = '2:00';
  });
}

function renderNovitaMeteo(feature, panel) {
  panel.innerHTML = `
    <form id="novita-meteo-form" class="form">
      <label>Città o zona di lavoro <input name="city" required placeholder="Esempio: Siracusa"></label>
      <p class="error" id="novita-meteo-error" role="alert"></p>
      <button class="primary" type="submit">Controlla il meteo</button>
    </form>
    <div id="novita-meteo-out"></div>`;
  panel.querySelector('#novita-meteo-form').addEventListener('submit', async event => {
    event.preventDefault();
    const city = String(new FormData(event.currentTarget).get('city') || '');
    const out = panel.querySelector('#novita-meteo-out');
    const errorEl = panel.querySelector('#novita-meteo-error');
    errorEl.textContent = '';
    out.innerHTML = '<p class="muted">Controllo il meteo…</p>';
    try {
      const result = await fetchWeather(city);
      out.innerHTML = `<h4>${escapeHtml(result.place.name)}${result.place.country ? `, ${escapeHtml(result.place.country)}` : ''}</h4>` + result.days.map(day => `
        <div class="catalog-item"><strong>${escapeHtml(day.date)}</strong><span>Min ${day.temperature_2m_min} °C · Max ${day.temperature_2m_max} °C · Pioggia ${day.precipitation_sum} mm · Vento max ${day.wind_speed_10m_max} km/h</span>
        ${day.alerts.length ? day.alerts.map(a => `<p>⚠️ ${escapeHtml(a)}</p>`).join('') : '<p>Nessuna allerta: giornata tranquilla per lavorare fuori.</p>'}</div>`).join('');
    } catch (error) {
      out.innerHTML = '';
      errorEl.textContent = error.message;
    }
  });
}

function fillDatalists() {
  $('#occupation-list').innerHTML = OCCUPATIONS.map(o => `<option value="${escapeHtml(o.name)}">${escapeHtml(o.category)}</option>`).join('');
  $('#country-list').innerHTML = COUNTRIES.map(c => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.code)}</option>`).join('');
  $('#safety-rules').innerHTML = SAFETY_RULES.map(rule => `<li>${escapeHtml(rule)}</li>`).join('');
}

document.querySelector('#backend-retry')?.addEventListener('click', () => { bootBackend(); });

document.querySelectorAll('.bottom-nav button').forEach(btn => btn.addEventListener('click', () => {
  if (!btn.dataset.view) return; // il «+» centrale apre il foglio Crea, non una vista
  if (btn.dataset.view === currentView && !$('#report-dialog').open) {
    scrollContentTop();
    return;
  }
  navigateTo({ view: btn.dataset.view, catalogMode, modal: null });
}));
$('#create-nav-button')?.addEventListener('click', openCreateSheet);
document.querySelectorAll('[data-catalog]').forEach(btn => btn.addEventListener('click', () => {
  if (btn.dataset.catalog === catalogMode) return;
  navigateTo({ view: 'esplora', catalogMode: btn.dataset.catalog, esploraTab: 'people', modal: null });
}));

// Barra alta: monete → Profilo, lente → Esplora, campanella →
// Notifiche. Compositore in Home e scorciatoie varie portano alle
// viste vere.
$('#topbar-coins')?.addEventListener('click', () => navigateTo({ view: 'profile', catalogMode, modal: null }));
// ------------------------------------------------------------------
// RICERCA GLOBALE nella barra alta (1.4.2, stile Facebook): la
// casella è SEMPRE visibile e cerca tra gli iscritti veri — con il
// cloud attivo i profili letti da Firestore — per nome, mestiere
// e posto (Paese e città), con la stessa ricerca di Esplora
// (searchItems, insensibile ad accenti e maiuscole). Toccando un
// risultato si apre Esplora Persone già filtrato su quella
// persona, con le sue azioni vere (Segui, Scrivi, Videochiama).
// ------------------------------------------------------------------
const globalSearchState = { timer: null, profiles: [], profilesAt: 0 };

async function globalSearchProfiles() {
  const now = Date.now();
  if (globalSearchState.profiles.length && now - globalSearchState.profilesAt < 30000) return globalSearchState.profiles;
  let people;
  if (demoContentVisible()) {
    people = dedupeById(visibleProfiles(EXAMPLE_PROFILES, state));
  } else if (typeof accountService.listProfiles === 'function') {
    const blocked = new Set(state.blockedIds || []);
    // Profili deduplicati per id (1.4.3): mai la stessa persona
    // due volte nei risultati della ricerca in alto.
    try { people = dedupeById((await accountService.listProfiles()).filter(p => !blocked.has(p.id))); }
    catch { people = []; }
  } else {
    people = [];
  }
  globalSearchState.profiles = people;
  globalSearchState.profilesAt = now;
  return people;
}

function closeGlobalSearchResults() {
  const box = $('#global-search-results');
  if (box) { box.hidden = true; box.innerHTML = ''; }
}

async function runGlobalSearch() {
  const input = $('#global-search');
  const box = $('#global-search-results');
  if (!input || !box) return;
  const query = input.value.trim();
  if (!query) { closeGlobalSearchResults(); return; }
  if (!isAuthenticated()) {
    box.innerHTML = '<p class="search-empty">Accedi o registrati per cercare le persone iscritte.</p>';
    box.hidden = false;
    return;
  }
  const people = await globalSearchProfiles();
  const found = searchItems(people, query, ['name', 'occupation', 'country', 'city']).slice(0, 8);
  box.innerHTML = found.length
    ? `<p class="search-head">Persone</p>` + found.map(p => `
      <button type="button" class="search-result" data-search-person="${escapeHtml(p.id)}" data-search-name="${escapeHtml(p.name)}">
        <span class="search-avatar" aria-hidden="true">${avatarInnerHtml(p)}</span>
        <span class="search-result-text"><strong>${escapeHtml(p.name)}</strong><span>${escapeHtml(p.occupation || '')}${p.city || p.country ? ` · ${escapeHtml([p.city, p.country].filter(Boolean).join(', '))}` : ''}</span></span>
      </button>`).join('')
    : `<p class="search-empty">Nessun iscritto trovato per «${escapeHtml(query)}»: prova con un nome, un mestiere o un posto.</p>`;
  box.hidden = false;
  box.querySelectorAll('[data-search-person]').forEach(btn => btn.addEventListener('click', () => {
    const name = btn.dataset.searchName || '';
    closeGlobalSearchResults();
    catalogMode = 'people';
    navigateTo({ view: 'esplora', catalogMode, modal: null });
    const peopleSearch = $('#people-search');
    if (peopleSearch) peopleSearch.value = name;
    renderCatalog();
  }));
}

{
  const input = $('#global-search');
  if (input) {
    input.addEventListener('input', () => {
      if (globalSearchState.timer) clearTimeout(globalSearchState.timer);
      globalSearchState.timer = setTimeout(() => { runGlobalSearch().catch(() => {}); }, 180);
    });
    input.addEventListener('focus', () => { if (input.value.trim()) runGlobalSearch().catch(() => {}); });
    input.addEventListener('keydown', event => { if (event.key === 'Escape') { closeGlobalSearchResults(); input.blur(); } });
    document.addEventListener('click', event => {
      if (!event.target.closest('.topbar-search')) closeGlobalSearchResults();
    });
  }
}

// ------------------------------------------------------------------
// TEMA CHIARO/SCURO (1.4.2): lo script inline in index.html ha già
// applicato il tema giusto al primo disegno (scelta salvata o
// impostazione di sistema); qui si allinea l'interruttore nel
// Profilo e si salva ogni cambio, ricordato tra le sessioni.
// ------------------------------------------------------------------
// Il tema è un passo NON essenziale dell'avvio: se fallisce (fu il
// punto esatto del blocco 1.4.2/1.4.3), l'errore va nel riquadro
// Diagnostica e il resto dell'app parte comunque (release 1.4.4).
try {
  const current = initialTheme({
    storage: window.localStorage,
    matchMediaFn: typeof window.matchMedia === 'function' ? (q => window.matchMedia(q)) : undefined,
    root: document.documentElement
  });
  const toggle = $('#theme-toggle');
  if (toggle) {
    toggle.checked = current === 'dark';
    toggle.addEventListener('change', () => {
      const next = toggle.checked ? 'dark' : 'light';
      applyTheme(document.documentElement, next);
      saveTheme(window.localStorage, next);
    });
  }
} catch (error) { reportBootError('tema', error); }
$('#topbar-notifications')?.addEventListener('click', () => navigateTo({ view: 'notifiche', catalogMode, modal: null }));
// Messaggi dalla barra alta (1.7.7): la voce è uscita dalla
// barra bassa (sei posti larghi, bozza approvata) e vive qui,
// col contatore dei non letti (#messages-badge, lo stesso id
// che updateMessagesBadge aggiorna).
$('#topbar-messages')?.addEventListener('click', () => navigateTo({ view: 'messages', catalogMode, modal: null }));
// Schede della schermata Video (1.7.7): «Dirette» e «Video per
// te» sono pulsanti veri — il tocco cambia scheda e ridisegna.
document.querySelectorAll('[data-video-tab]').forEach(btn => btn.addEventListener('click', () => {
  if (videoFeedTab === btn.dataset.videoTab) return;
  videoFeedTab = btn.dataset.videoTab;
  renderVideoFeed();
}));
// «Modifica con CapCut» (1.7.7, approvata da Ivan): apre l'app
// CapCut sul telefono con il suo schema (capcut://). Se dopo
// ~1,6 secondi la pagina è ancora visibile in primo piano,
// CapCut non si è aperto: quasi certamente non è installato —
// l'avviso lo dice chiaro e porta alla pagina dello store.
// Se invece l'app si è aperta, la pagina va in secondo piano
// (visibilitychange) e nessun avviso compare.
$('#capcut-btn')?.addEventListener('click', () => {
  const note = document.querySelector('[data-capcut-note]');
  if (note) { note.hidden = true; note.textContent = ''; }
  let opened = false;
  const onVisibility = () => { if (document.hidden) opened = true; };
  document.addEventListener('visibilitychange', onVisibility);
  try { window.location.href = 'capcut://'; } catch { /* schema non gestito: decide il controllo sotto */ }
  setTimeout(() => {
    document.removeEventListener('visibilitychange', onVisibility);
    if (opened || document.hidden) return;
    if (note) {
      note.innerHTML = 'CapCut non si è aperto: forse non è installato su questo telefono. Puoi scaricarlo gratis qui: <a href="https://play.google.com/store/apps/details?id=com.lemon.lvoverseas" target="_blank" rel="noopener">CapCut su Google Play</a>. Dopo aver modificato il video lì, torna qui e caricalo con «Video dal telefono».';
      note.hidden = false;
    }
  }, 1600);
});
// «Nuovo messaggio» nella testata Messaggi (bozza approvata,
// 1.5.1): porta a Esplora → Persone, dove si sceglie la persona
// e si tocca «Scrivi» per aprire la conversazione.
$('#messages-new-btn')?.addEventListener('click', () => navigateTo({ view: 'esplora', catalogMode: 'people', esploraTab: 'people', modal: null }));
$('#contacts-open-btn')?.addEventListener('click', () => navigateTo({ view: 'contatti', catalogMode, modal: null }));
document.querySelectorAll('[data-composer-go]').forEach(btn => btn.addEventListener('click', () => {
  navigateTo({ view: btn.dataset.composerGo === 'live' ? 'live' : 'create', catalogMode, modal: null });
}));
document.querySelectorAll('[data-goto-live]').forEach(btn => btn.addEventListener('click', () => navigateTo({ view: 'live', catalogMode, modal: null })));
document.querySelectorAll('[data-goto-profile]').forEach(btn => btn.addEventListener('click', () => navigateTo({ view: 'profile', catalogMode, modal: null })));

// Schede di Esplora e ricerca nella griglia.
document.querySelectorAll('[data-esplora-tab]').forEach(btn => btn.addEventListener('click', () => {
  if (btn.dataset.esploraTab === esploraTab) return;
  navigateTo({ view: 'esplora', catalogMode, esploraTab: btn.dataset.esploraTab, modal: null });
}));
$('#esplora-search')?.addEventListener('input', event => {
  // Barra di ricerca di Esplora (1.4.3): aggiorna la query
  // condivisa e rifiltra la scheda APERTA — Tutte, Persone o
  // Mappa — con la stessa logica per tutte e tre.
  syncEsploraQuery(event.target.value, event.target);
  if (esploraTab === 'grid') renderEsploraGrid().catch(() => {});
  else if (esploraTab === 'people') renderCatalog();
  else if (esploraTab === 'mappa') renderEsploraMappa().catch(() => {});
});

// Pre-compilazione del modulo Momento (semplificazione 1.7.9):
// nome, mestiere, Paese e città arrivano dal profilo/account.
// Mestiere e Paese sono due dei campi obbligatori della
// pubblicazione (validateMoment) e riscriverli a ogni post era
// il passaggio più lungo: ora chi pubblica scrive solo titolo e
// racconto e sceglie il media. Si riempiono SOLO i campi vuoti:
// ciò che la persona ha già scritto non si tocca mai.
function prefillMomentForm() {
  const form = $('#moment-form');
  if (!form) return;
  const user = accountService.currentUser();
  const setIfEmpty = (name, value) => {
    const el = form.elements[name];
    if (el && value && !String(el.value || '').trim()) el.value = value;
    return el;
  };
  setIfEmpty('name', user?.name || state.profile?.name || '');
  const occupation = user?.occupation || state.profile?.occupation || '';
  const occSelect = setIfEmpty('occupation', occupation);
  // Il mestiere del profilo può non stare nell'elenco a
  // tendina: in quel caso va nel campo libero «Altro mestiere»,
  // che alla pubblicazione vale come mestiere (ha la precedenza).
  if (occSelect && occupation && !occSelect.value) setIfEmpty('otherOccupation', occupation);
  setIfEmpty('country', user?.country || state.profile?.country || '');
  setIfEmpty('city', user?.city || state.profile?.city || '');
}

// Foglio Crea: ogni voce chiude il foglio e apre la funzione vera.
$('#create-sheet-close')?.addEventListener('click', closeCreateSheet);
$('#create-sheet-wrap')?.addEventListener('click', event => { if (event.target === event.currentTarget) closeCreateSheet(); });
document.querySelectorAll('[data-create-go]').forEach(btn => btn.addEventListener('click', () => {
  const target = btn.dataset.createGo;
  closeCreateSheet();
  if (target === 'live') { navigateTo({ view: 'live', catalogMode, modal: null }); return; }
  if (target === 'ai') { openAiPanel(); return; }
  if (target === 'sos') { openNovitaFeature('sos'); return; }
  navigateTo({ view: 'create', catalogMode, modal: null });
  prefillMomentForm();
  const form = target === 'story' ? $('#story-form') : $('#moment-form');
  if (form) setTimeout(() => form.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
}));

// Scorciatoie del Menù «Tutte le funzioni» (1.7.9: restano
// solo le piastrelle che aprono cose che vivono nel Menù o
// dietro di lui — Giochi e sfide, Video AI, Calendario, Crediti
// musicali. Le piastrelle-rimbalzo Gruppi/Shop/Ordini/
// Impostazioni sono state tolte: Gruppi sta in Esplora sulla
// barra bassa e Shop, ordini e impostazioni stanno già nella
// pagina Profilo da cui il Menù si apre).
document.querySelectorAll('[data-menu-go]').forEach(btn => btn.addEventListener('click', () => {
  const target = btn.dataset.menuGo;
  if (target === 'games') { openNovitaFeature('sfida-nazioni'); return; }
  if (target === 'ai') { openAiPanel(); return; }
  if (target === 'crediti') { renderMusicCredits(); navigateTo({ view: 'crediti', catalogMode, modal: null }); return; }
  if (target === 'calendario') { navigateTo({ view: 'calendario', catalogMode, modal: null }); return; }
}));

// Foto profilo (1.5.1): al tocco l'avatar APRE la foto a
// schermo intero nel visualizzatore esistente — prima apriva
// solo la scelta del file e la foto non si poteva guardare
// (difetto della prova reale 1.4.7, ancora presente sulla
// 1.5.0). Il cambio foto resta sul pulsante esplicito «Cambia
// foto» sotto l'avatar e sulla voce nella scheda account. Se
// non c'è ancora nessuna foto, il tocco apre la scelta file.
$('#profile-avatar-btn')?.addEventListener('click', () => {
  const url = currentUserPhotoURL();
  if (url) openPhotoViewer([{ url, ownerName: currentDisplayName(), caption: 'La tua foto profilo', momentId: '' }], 0);
  else $('#profile-photo-input')?.click();
});
$('#profile-photo-change-btn')?.addEventListener('click', () => $('#profile-photo-input')?.click());
document.addEventListener('click', event => {
  if (event.target.closest('[data-change-photo]')) $('#profile-photo-input')?.click();
});
$('#profile-photo-input')?.addEventListener('change', event => {
  const file = event.target.files?.[0];
  event.target.value = '';
  if (file) changeProfilePhoto(file);
});

// Pulsanti della testata del Profilo.
$('#profile-menu-btn')?.addEventListener('click', () => navigateTo({ view: 'novita', catalogMode, modal: null }));
$('#profile-cv-btn')?.addEventListener('click', () => openNovitaFeature('cv'));
$('#profile-coins-row')?.addEventListener('click', () => $('#profile-gifts-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
$('#profile-gifts-row')?.addEventListener('click', () => $('#profile-gifts-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
// Riga Shop (1.7.9): un tocco e sei alla sezione Shop del
// Profilo, senza scorrere tutta la pagina.
$('#profile-shop-row')?.addEventListener('click', () => $('#shop-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
// Riga «Muro degli Anni» (1.7.9): prima chiamava una funzione
// mai esistita — il tocco non faceva nulla. Ora apre il
// pannello vero della funzione nel Menù.
$('#profile-muro-row')?.addEventListener('click', () => openNovitaFeature('muro-anni'));
$('#profile-edit-btn')?.addEventListener('click', () => $('#account-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
$('#back-button').addEventListener('click', () => { goBackInternal(); });
$('#report-cancel').addEventListener('click', () => { goBackInternal(); });
$('#report-dialog').addEventListener('cancel', event => {
  event.preventDefault();
  goBackInternal();
});
$('#report-dialog').addEventListener('click', event => {
  if (event.target === event.currentTarget) goBackInternal();
});
// 1.4.9: il campo «Cerca nel feed» non esiste più in Home
// (bozza approvata): la ricerca vive in Esplora e nella barra
// alta. Il vecchio listener su #feed-search faceva fallire
// l'avvio dell'app (elemento null) — rimosso.
$('#people-search').addEventListener('input', event => {
  // La casella di Persone condivide la query di Esplora (1.4.3):
  // ciò che si cerca qui vale anche per Tutte e Mappa.
  syncEsploraQuery(event.target.value, event.target);
  renderCatalog();
});

$('#video-input').addEventListener('change', event => {
  const file = event.target.files?.[0];
  selectedVideoFile = file || null;
  const preview = $('#video-preview');
  if (videoObjectUrl) URL.revokeObjectURL(videoObjectUrl);
  videoObjectUrl = null;
  preview.removeAttribute('src'); preview.load();
  if (!file) { preview.hidden = true; return; }
  if (!file.type.startsWith('video/')) {
    event.target.value = ''; preview.hidden = true;
    toast('Scegli un file video valido.'); return;
  }
  if (file.size > 200 * 1024 * 1024) {
    event.target.value = ''; preview.hidden = true;
    toast('Video troppo grande per l’anteprima locale: massimo 200 MB.'); return;
  }
  videoObjectUrl = URL.createObjectURL(file);
  preview.src = videoObjectUrl;
  preview.hidden = false;
  syncPreviewMusic();
  toast('Video in anteprima: verrà caricato online quando pubblichi il momento.');
});

$('#moment-photo-input').addEventListener('change', event => {
  const file = event.target.files?.[0];
  selectedMomentPhotoFile = file || null;
  const preview = $('#moment-photo-preview');
  if (momentPhotoObjectUrl) URL.revokeObjectURL(momentPhotoObjectUrl);
  momentPhotoObjectUrl = null;
  preview.removeAttribute('src');
  if (!file) { preview.hidden = true; return; }
  if (!file.type.startsWith('image/')) {
    event.target.value = ''; selectedMomentPhotoFile = null; preview.hidden = true;
    toast('Scegli un file immagine valido.'); return;
  }
  momentPhotoObjectUrl = URL.createObjectURL(file);
  preview.src = momentPhotoObjectUrl;
  preview.hidden = false;
});

// ---------------------------------------------------------------
// MUSICA NEL MONTAGGIO/CREAZIONE (release 1.3.2): il selettore
// «Aggiungi musica» sta nel modulo del momento, accanto alla
// scelta del video. L'anteprima fa sentire il video CON la musica
// scelta; alla pubblicazione la scheda video salva musicTrackId e
// musicTitle e il player del feed riproduce video + musica.
// ---------------------------------------------------------------
let previewMusicHandle = null;
function syncPreviewMusic() {
  const select = $('#music-select');
  const preview = $('#video-preview');
  const audio = $('#music-preview');
  if (!select || !preview || !audio) return;
  if (previewMusicHandle) { previewMusicHandle.detach(); previewMusicHandle = null; }
  const trackId = select.value || '';
  const track = trackId ? musicTrackById(trackId) : null;
  if (track && !preview.hidden) {
    previewMusicHandle = attachMusicToVideo(preview, audio, trackId);
  } else if (track) {
    // ANTEPRIMA DIRETTA (release 1.4.6): fino alla 1.4.5 la musica
    // partiva SOLO agganciata all'anteprima video — chi sceglieva
    // un brano senza aver caricato un video non sentiva NIENTE e
    // l'app sembrava rotta (prova reale di Ivan). Ora il brano
    // scelto suona subito dall'elemento audio, da solo; quando c'è
    // un video in anteprima resta il comportamento di sempre
    // (musica agganciata al video, in loop con lui).
    try {
      if (!audio.dataset || audio.dataset.maniTrack !== track.id) {
        audio.src = track.src;
        if (audio.dataset) audio.dataset.maniTrack = track.id;
      }
      const played = typeof audio.play === 'function' ? audio.play() : null;
      if (played && typeof played.catch === 'function') played.catch(() => {});
    } catch { /* anteprima audio non disponibile: la scelta del brano resta valida */ }
  } else {
    try { audio.pause?.(); } catch { /* già fermo */ }
  }
  // Info del brano scelto: SOLO titolo e artista (release 1.4.5).
  // Attribuzioni e licenze NON stanno più qui: sono tutte insieme
  // nella pagina «Crediti musicali» (Menù → Crediti musicali), così
  // chi sceglie un brano vede un elenco pulito e gli obblighi di
  // licenza restano rispettati nella loro pagina.
  const creditEl = $('#music-selected-credit');
  if (creditEl) {
    creditEl.textContent = track ? `🎵 ${track.title} — ${track.artist}` : '';
  }
}
{
  const select = $('#music-select');
  if (select) {
    // Selettore raggruppato per atmosfera (optgroup): con 283 brani
    // l'elenco piatto sarebbe illeggibile; ogni gruppo è un'atmosfera
    // e ogni brano si può sentire in anteprima col video. Ogni voce
    // mostra anche l'artista (dal catalogo unito non c'è più un
    // solo autore).
    for (const { group, tracks } of musicTracksByGroup()) {
      const optgroup = document.createElement('optgroup');
      optgroup.label = group;
      for (const track of tracks) {
        const option = document.createElement('option');
        option.value = track.id;
        option.textContent = `🎵 ${track.title} — ${track.artist} · ${track.mood}`;
        optgroup.appendChild(option);
      }
      select.appendChild(optgroup);
    }
    select.addEventListener('change', syncPreviewMusic);
  }
  // Selettore musica della STORIA (1.5.1): stesso catalogo e
  // stessi gruppi del selettore dei post; l'anteprima suona il
  // brano da solo o agganciato all'anteprima video della storia.
  const storySelect = $('#story-music-select');
  if (storySelect) {
    for (const { group, tracks } of musicTracksByGroup()) {
      const optgroup = document.createElement('optgroup');
      optgroup.label = group;
      for (const track of tracks) {
        const option = document.createElement('option');
        option.value = track.id;
        option.textContent = `🎵 ${track.title} — ${track.artist} · ${track.mood}`;
        optgroup.appendChild(option);
      }
      storySelect.appendChild(optgroup);
    }
    storySelect.addEventListener('change', syncStoryPreviewMusic);
  }
  // Pagina «Crediti musicali»: le attribuzioni complete di tutto
  // il catalogo, una riga per brano, SOLO in quella pagina.
  renderMusicCredits();
}

let storyPreviewMusicHandle = null;
function syncStoryPreviewMusic() {
  const select = $('#story-music-select');
  const audio = $('#story-music-preview');
  if (!select || !audio) return;
  // Libreria dell'app e Spotify si escludono (1.7.1, punto 20):
  // se si sceglie un brano della libreria, la scelta Spotify
  // si annulla (il contrario avviene in setStorySpotifyMusic).
  if (select.value && storySpotifyMusic) setStorySpotifyMusic(null);
  if (storyPreviewMusicHandle) { storyPreviewMusicHandle.detach(); storyPreviewMusicHandle = null; }
  const trackId = select.value || '';
  const track = trackId ? musicTrackById(trackId) : null;
  const vid = $('#story-preview-video');
  if (track && vid && !vid.hidden) {
    storyPreviewMusicHandle = attachMusicToVideo(vid, audio, trackId);
  } else if (track) {
    try {
      audio.src = track.src;
      audio.loop = true;
      const played = typeof audio.play === 'function' ? audio.play() : null;
      if (played && typeof played.catch === 'function') played.catch(() => {});
    } catch { /* anteprima audio non disponibile: la scelta resta valida */ }
  } else {
    try { audio.pause?.(); } catch { /* già fermo */ }
  }
  const creditEl = $('#story-music-selected-credit');
  if (creditEl) creditEl.textContent = track ? `🎵 ${track.title} — ${track.artist}` : '';
}

// Riempie la pagina «Crediti musicali» con le attribuzioni del
// catalogo. Si chiama all'avvio E ogni volta che la pagina si apre
// dal Menù (release 1.4.6): sulla 1.4.5 la pagina restava VUOTA sul
// telefono di Ivan perché a riempirla era il codice nuovo, ma sul
// dispositivo girava ancora il bundle precedente servito dal
// service worker vecchio — pagina presente nel HTML nuovo, elenco
// mai scritto. Ora il riempimento è una funzione richiamabile
// all'apertura: anche se qualcosa all'avvio andasse storto, la
// pagina si compila quando la si guarda, e un suo errore finisce
// nella Diagnostica invece di lasciare la pagina bianca in silenzio.
// ---------------------------------------------------------------
// CALENDARIO (1.7.1, punto 19): schermata dal menù del Profilo.
// Mese con giorni toccabili; sotto, gli eventi del giorno scelto
// e il modulo per aggiungerne o modificarne uno (titolo, tipo,
// giorno, orari, note, promemoria). Gli eventi sono personali:
// li legge e li scrive solo il proprietario. L'avviso dei
// promemoria è IN-APP (giro di controllo con l'app aperta);
// a app chiusa servirebbe il canale push, da valutare a parte.
// ---------------------------------------------------------------
const calendarioUi = { year: null, month: null, selectedDay: '', editingId: '' };

function calendarRemindAtFor(day, startTime, offsetMinutes) {
  if (offsetMinutes === null || offsetMinutes === undefined) return '';
  const base = new Date(`${day}T${startTime || '09:00'}:00`);
  if (Number.isNaN(base.getTime())) return '';
  return new Date(base.getTime() - offsetMinutes * 60000).toISOString();
}

async function renderCalendario() {
  const root = $('#calendario-root');
  if (!root) return;
  const me = accountService.currentUser();
  if (!me) {
    root.innerHTML = '<div class="card"><p>Devi essere dentro il tuo account per usare il Calendario: i tuoi eventi sono personali.</p></div>';
    return;
  }
  const now = new Date();
  if (calendarioUi.year === null) {
    calendarioUi.year = now.getFullYear();
    calendarioUi.month = now.getMonth();
    calendarioUi.selectedDay = calendarDayKey(now);
  }
  const events = await calendarService.listMyEvents(me.id).catch(() => []);
  const cells = calendarMonthGrid(calendarioUi.year, calendarioUi.month, now);
  const monthLabel = new Date(calendarioUi.year, calendarioUi.month, 1).toLocaleDateString('it-IT', { month: 'long', year: 'numeric' });
  const countByDay = new Map();
  for (const e of events) countByDay.set(e.day, (countByDay.get(e.day) || 0) + 1);
  const dayEvents = eventsOnDay(events, calendarioUi.selectedDay);
  const editing = calendarioUi.editingId ? events.find(e => e.id === calendarioUi.editingId) : null;
  const selectedLabel = (() => {
    const d = new Date(`${calendarioUi.selectedDay}T12:00:00`);
    return Number.isNaN(d.getTime()) ? calendarioUi.selectedDay : d.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' });
  })();
  root.innerHTML = `
    <div class="card">
      <div class="cal-head">
        <button type="button" class="secondary" data-cal-prev aria-label="Mese precedente">‹</button>
        <strong class="cal-title">${escapeHtml(monthLabel)}</strong>
        <button type="button" class="secondary" data-cal-today>Oggi</button>
        <button type="button" class="secondary" data-cal-next aria-label="Mese successivo">›</button>
      </div>
      <div class="cal-grid" role="grid" aria-label="Giorni del mese">
        ${['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'].map(d => `<span class="cal-dow">${d}</span>`).join('')}
        ${cells.map(c => `<button type="button" class="cal-day${c.inMonth ? '' : ' out'}${c.today ? ' today' : ''}${c.dayKey === calendarioUi.selectedDay ? ' selected' : ''}" data-cal-day="${c.dayKey}">${c.day}${countByDay.get(c.dayKey) ? `<span class="cal-dots">${'<i></i>'.repeat(Math.min(3, countByDay.get(c.dayKey)))}</span>` : ''}</button>`).join('')}
      </div>
      <h3 class="cal-day-title">${escapeHtml(selectedLabel)}</h3>
      ${dayEvents.length ? dayEvents.map(e => `
        <div class="cal-event">
          <div class="cal-event-main">
            <strong>${escapeHtml(e.title)}</strong>
            <span class="cal-event-kind">${escapeHtml(calendarEventKind(e.kind).name)}${e.startTime ? ` · ${escapeHtml(e.startTime)}${e.endTime ? `–${escapeHtml(e.endTime)}` : ''}` : ''}${e.remindAt ? ' · ⏰ promemoria' : ''}</span>
            ${e.notes ? `<span class="muted">${escapeHtml(e.notes)}</span>` : ''}
          </div>
          <button type="button" class="secondary" data-cal-edit="${escapeHtml(e.id)}">Modifica</button>
          <button type="button" class="secondary" data-cal-delete="${escapeHtml(e.id)}">Elimina</button>
        </div>`).join('') : '<p class="muted">Nessun evento in questo giorno.</p>'}
      <form class="cal-form" data-cal-form>
        <h3>${editing ? 'Modifica evento' : 'Nuovo evento'}</h3>
        <label>Tipo
          <select name="kind">${CALENDAR_EVENT_KINDS.map(k => `<option value="${k.id}"${(editing?.kind || 'evento') === k.id ? ' selected' : ''}>${k.name}</option>`).join('')}</select>
        </label>
        <label>Titolo
          <input name="title" maxlength="120" required value="${escapeHtml(editing?.title || '')}" placeholder="Es. Turno in raffineria, Visita, Compleanno…">
        </label>
        <label>Giorno
          <input type="date" name="day" required value="${escapeHtml(editing?.day || calendarioUi.selectedDay)}">
        </label>
        <div class="cal-times">
          <label>Dalle <input type="time" name="startTime" value="${escapeHtml(editing?.startTime || '')}"></label>
          <label>Alle <input type="time" name="endTime" value="${escapeHtml(editing?.endTime || '')}"></label>
        </div>
        <label>Promemoria
          <select name="remind">
            <option value="">Nessun avviso</option>
            <option value="0">All’orario dell’evento</option>
            <option value="60">1 ora prima</option>
            <option value="1440">1 giorno prima</option>
          </select>
        </label>
        <label>Note
          <textarea name="notes" rows="2" maxlength="1000" placeholder="Dettagli (facoltativo)">${escapeHtml(editing?.notes || '')}</textarea>
        </label>
        <p class="error" data-cal-error role="alert"></p>
        <div class="actions">
          <button type="submit">${editing ? 'Salva modifiche' : 'Aggiungi evento'}</button>
          ${editing ? '<button type="button" class="secondary" data-cal-cancel>Annulla modifica</button>' : ''}
        </div>
        <p class="muted">L’avviso del promemoria arriva dentro l’app mentre è aperta. A app chiusa servirebbe il canale delle notifiche push: è una cosa a parte, non attiva qui.</p>
      </form>
    </div>`;
  const shiftMonth = delta => {
    const d = new Date(calendarioUi.year, calendarioUi.month + delta, 1);
    calendarioUi.year = d.getFullYear();
    calendarioUi.month = d.getMonth();
    renderCalendario();
  };
  root.querySelector('[data-cal-prev]')?.addEventListener('click', () => shiftMonth(-1));
  root.querySelector('[data-cal-next]')?.addEventListener('click', () => shiftMonth(1));
  root.querySelector('[data-cal-today]')?.addEventListener('click', () => {
    calendarioUi.year = now.getFullYear();
    calendarioUi.month = now.getMonth();
    calendarioUi.selectedDay = calendarDayKey(new Date());
    calendarioUi.editingId = '';
    renderCalendario();
  });
  root.querySelectorAll('[data-cal-day]').forEach(btn => btn.addEventListener('click', () => {
    calendarioUi.selectedDay = btn.dataset.calDay;
    const d = new Date(`${calendarioUi.selectedDay}T12:00:00`);
    if (!Number.isNaN(d.getTime())) { calendarioUi.year = d.getFullYear(); calendarioUi.month = d.getMonth(); }
    calendarioUi.editingId = '';
    renderCalendario();
  }));
  root.querySelectorAll('[data-cal-edit]').forEach(btn => btn.addEventListener('click', () => {
    calendarioUi.editingId = btn.dataset.calEdit;
    renderCalendario();
  }));
  root.querySelectorAll('[data-cal-delete]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await calendarService.removeEvent(btn.dataset.calDelete, me.id).catch(() => ({ ok: false, errors: ['Eliminazione non riuscita.'] }));
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    if (calendarioUi.editingId === btn.dataset.calDelete) calendarioUi.editingId = '';
    toast('Evento eliminato.');
    renderCalendario();
  }));
  root.querySelector('[data-cal-cancel]')?.addEventListener('click', () => { calendarioUi.editingId = ''; renderCalendario(); });
  root.querySelector('[data-cal-form]')?.addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const day = String(data.get('day') || '');
    const startTime = String(data.get('startTime') || '');
    const remindRaw = String(data.get('remind') || '');
    const input = {
      kind: String(data.get('kind') || 'evento'),
      title: String(data.get('title') || ''),
      day,
      startTime,
      endTime: String(data.get('endTime') || ''),
      notes: String(data.get('notes') || ''),
      remindAt: remindRaw === '' ? '' : calendarRemindAtFor(day, startTime, Number(remindRaw))
    };
    const result = editing
      ? await calendarService.updateEvent(editing.id, me.id, input).catch(() => ({ ok: false, errors: ['Salvataggio non riuscito.'] }))
      : await calendarService.createEvent(me, input).catch(() => ({ ok: false, errors: ['Salvataggio non riuscito.'] }));
    if (!result.ok) {
      const errEl = form.querySelector('[data-cal-error]');
      if (errEl) errEl.textContent = result.errors.join(' ');
      return;
    }
    calendarioUi.editingId = '';
    calendarioUi.selectedDay = day;
    const d = new Date(`${day}T12:00:00`);
    if (!Number.isNaN(d.getTime())) { calendarioUi.year = d.getFullYear(); calendarioUi.month = d.getMonth(); }
    toast(editing ? 'Evento aggiornato.' : 'Evento aggiunto al Calendario.');
    renderCalendario();
  });
}

// Giro promemoria del Calendario (punto 19): con l'app aperta,
// ogni ~30 secondi; l'avviso è una notifica in-app + un avviso
// a schermo, e l'evento viene segnato come avvisato (niente
// ripetizioni). A app chiusa NON parte nulla: per quello
// servirebbe il canale push esistente, da valutare a parte.
let calendarReminderTimer = null;
async function checkCalendarReminders() {
  const me = accountService.currentUser();
  if (!me) return;
  const events = await calendarService.listMyEvents(me.id).catch(() => []);
  const due = dueCalendarReminders(events, new Date());
  for (const ev of due) {
    await calendarService.markReminderNotified(ev.id, me.id).catch(() => null);
    await momentStore.insert('notifications', {
      userId: me.id,
      type: 'calendario-promemoria',
      text: `Promemoria dal Calendario: «${ev.title}» — ${ev.day}${ev.startTime ? ` alle ${ev.startTime}` : ''}.`,
      read: false
    }).catch(() => null);
    toast(`⏰ Promemoria: ${ev.title}`);
  }
  if (due.length) updateNotificationsBadge();
}

// ---------------------------------------------------------------
// SPOTIFY NEL PROFILO E NELLE STORIE (1.7.1, punto 20 +
// estensione musica storie). Il collegamento è per-utente e
// passa dal server (OAuth ufficiale): qui si legge solo il
// documento pubblico «spotifyLinks/{userId}» scritto dal
// server. Senza configurazione lato server la scheda mostra
// «Collegamento Spotify in arrivo» e il selettore musica
// delle storie resta solo con la libreria dell'app.
// ---------------------------------------------------------------
let storySpotifyMusic = null;

async function mySpotifyLink() {
  const me = accountService.currentUser();
  if (!me) return null;
  return momentStore.getById('spotifyLinks', me.id).catch(() => null);
}

async function renderSpotifyCard() {
  const root = $('#spotify-root');
  if (!root) return;
  const me = accountService.currentUser();
  if (!me) {
    root.innerHTML = '<p class="muted">Entra nel tuo account per collegare il tuo Spotify.</p>';
    return;
  }
  const status = await spotifyService.status().catch(() => ({ available: false }));
  if (!status.available) {
    root.innerHTML = `<p class="muted">${SPOTIFY_UNAVAILABLE_TEXT}: il collegamento si attiva dal server, senza errori e senza blocchi. Intanto la musica dell’app resta tutta disponibile.</p>`;
    return;
  }
  const link = await mySpotifyLink();
  if (!link) {
    root.innerHTML = `
      <p class="muted">Collega il TUO account Spotify: vedrai le tue playlist qui nel profilo e potrai usarne i brani nelle storie (anteprima ufficiale; ascolto completo su Spotify, con Premium).</p>
      <button type="button" data-spotify-connect>Collega Spotify</button>`;
    root.querySelector('[data-spotify-connect]')?.addEventListener('click', () => {
      const url = spotifyService.loginUrl(me.id);
      if (!url) { toast('Collegamento Spotify non disponibile al momento.'); return; }
      // Navigazione nella STESSA scheda (1.7.5 — riprova reale
      // del 2027-01-01, Spotify «non carica» su iPhone): prima
      // il login si apriva in una scheda NUOVA (window.open) e
      // il ritorno del server — che porta l'esito nell'indirizzo
      // — cadeva lì, mentre l'app restava muta nella scheda
      // vecchia; nelle superfici WebView/app installata la
      // scheda nuova può non aprirsi affatto. Ora il giro parte
      // e torna nella stessa scheda, e all'arrivo l'app legge
      // l'esito e lo dice (vedi la gestione del ritorno in
      // fondo a questo file).
      toast('Si apre il login ufficiale Spotify: accedi col TUO account Spotify, poi torni qui da solo.');
      window.location.assign(url);
    });
    return;
  }
  const playlists = await spotifyService.playlists(me.id).catch(() => []);
  root.innerHTML = `
    <p>✅ Collegato come <strong>${escapeHtml(link.displayName || 'utente Spotify')}</strong>.</p>
    ${playlists.length ? `<div class="spotify-playlists">${playlists.map(p => `
      <div class="spotify-playlist">
        ${p.coverUrl ? `<img src="${escapeHtml(p.coverUrl)}" alt="">` : '<span class="spotify-playlist-note">🎵</span>'}
        <span class="spotify-playlist-text"><strong>${escapeHtml(p.name)}</strong><small>${p.tracksTotal} brani</small></span>
        <button type="button" class="secondary" data-spotify-share="${escapeHtml(p.id)}" data-spotify-name="${escapeHtml(p.name)}" data-spotify-url="${escapeHtml(p.spotifyUrl)}">Condividi</button>
      </div>`).join('')}</div>` : '<p class="muted">Nessuna playlist leggibile al momento: controlla che il collegamento sia attivo.</p>'}
    <div class="actions"><button type="button" class="secondary" data-spotify-unlink>Scollega Spotify</button></div>
    <p class="muted">La riproduzione segue le regole Spotify: anteprime ufficiali e lettore Spotify; l’ascolto completo richiede Spotify Premium.</p>`;
  root.querySelectorAll('[data-spotify-share]').forEach(btn => btn.addEventListener('click', async () => {
    const text = `🎵 Playlist Spotify «${btn.dataset.spotifyName}» — ${btn.dataset.spotifyUrl} · condivisa da Mani nel Mondo`;
    if (navigator.share) { try { await navigator.share({ title: 'Playlist Spotify', text, url: btn.dataset.spotifyUrl }); } catch { /* annullato */ } }
    else if (navigator.clipboard) { await navigator.clipboard.writeText(text).catch(() => {}); toast('Link della playlist copiato: incollalo in un post o in una chat.'); }
    else toast('Condivisione non disponibile su questo dispositivo.');
  }));
  root.querySelector('[data-spotify-unlink]')?.addEventListener('click', async () => {
    const result = await spotifyService.unlink(me.id).catch(() => ({ ok: false }));
    if (!result.ok) { toast('Scollegamento non riuscito: controlla la connessione e riprova.'); return; }
    toast('Spotify scollegato dal tuo profilo.');
    renderSpotifyCard();
    renderStorySpotifyMusic();
  });
}

// Sezione Spotify nel selettore musica della STORIA: compare
// solo con Spotify collegato; scegliere un brano Spotify
// esclude la libreria dell'app e viceversa.
async function renderStorySpotifyMusic() {
  const box = $('#story-spotify-music');
  if (!box) return;
  const me = accountService.currentUser();
  const status = me ? await spotifyService.status().catch(() => ({ available: false })) : { available: false };
  const link = status.available ? await mySpotifyLink() : null;
  if (!link) { box.hidden = true; return; }
  box.hidden = false;
  const playlistSelect = $('#story-spotify-playlist');
  if (playlistSelect && !playlistSelect.dataset.loaded) {
    playlistSelect.dataset.loaded = '1';
    const playlists = await spotifyService.playlists(me.id).catch(() => []);
    for (const p of playlists) {
      const option = document.createElement('option');
      option.value = p.id;
      option.textContent = `🎵 ${p.name} (${p.tracksTotal})`;
      playlistSelect.appendChild(option);
    }
    playlistSelect.addEventListener('change', async () => {
      if (!playlistSelect.value) return;
      const tracks = await spotifyService.playlistTracks(me.id, playlistSelect.value).catch(() => []);
      paintStorySpotifyTracks(tracks);
    });
    $('#story-spotify-search-btn')?.addEventListener('click', async () => {
      const q = $('#story-spotify-query')?.value || '';
      if (!String(q).trim()) { toast('Scrivi il titolo o l’artista da cercare su Spotify.'); return; }
      const tracks = await spotifyService.search(me.id, q).catch(() => []);
      paintStorySpotifyTracks(tracks);
    });
    $('#story-spotify-remove')?.addEventListener('click', () => setStorySpotifyMusic(null));
  }
}

function paintStorySpotifyTracks(tracks) {
  const box = $('#story-spotify-tracks');
  if (!box) return;
  const list = Array.isArray(tracks) ? tracks : [];
  box.innerHTML = list.length ? list.map(tk => `
    <button type="button" class="spotify-track" data-spotify-track="${escapeHtml(tk.id)}">
      ${tk.coverUrl ? `<img src="${escapeHtml(tk.coverUrl)}" alt="">` : '<span class="spotify-playlist-note">🎵</span>'}
      <span class="spotify-playlist-text"><strong>${escapeHtml(tk.title)}</strong><small>${escapeHtml(tk.artist)}</small></span>
      <span class="share-send-label">Usa</span>
    </button>`).join('') : '<p class="muted">Nessun brano trovato.</p>';
  box.querySelectorAll('[data-spotify-track]').forEach(btn => btn.addEventListener('click', () => {
    const track = list.find(tk => tk.id === btn.dataset.spotifyTrack);
    if (track) setStorySpotifyMusic(track);
  }));
}

function setStorySpotifyMusic(track) {
  storySpotifyMusic = track ? spotifyTrackToStoryMusic(track) : null;
  const chosen = $('#story-spotify-chosen');
  if (chosen) {
    chosen.hidden = !storySpotifyMusic;
    const titleEl = chosen.querySelector('[data-story-spotify-title]');
    if (titleEl && storySpotifyMusic) titleEl.textContent = `${storySpotifyMusic.musicTitle} — ${storySpotifyMusic.musicArtist}`;
  }
  if (storySpotifyMusic) {
    const librarySelect = $('#story-music-select');
    if (librarySelect) librarySelect.value = '';
    const creditEl = $('#story-music-selected-credit');
    if (creditEl) creditEl.textContent = `🎵 Da Spotify: ${storySpotifyMusic.musicTitle} — ${storySpotifyMusic.musicArtist}`;
    syncStoryPreviewMusic();
    // Anteprima ufficiale (30 secondi) del brano Spotify scelto.
    const audio = $('#story-music-preview');
    if (audio && storySpotifyMusic.musicPreviewUrl) {
      try { audio.src = storySpotifyMusic.musicPreviewUrl; audio.loop = false; audio.play?.()?.catch?.(() => {}); } catch { /* anteprima non disponibile */ }
    }
    toast('Brano Spotify scelto per la storia (anteprima ufficiale; ascolto completo su Spotify).');
  }
}

function renderMusicCredits() {
  const creditsList = $('#music-credits-list');
  if (!creditsList) return;
  try {
    creditsList.innerHTML = musicCredits().map(line => `<p class="comment">${escapeHtml(line)}</p>`).join('');
  } catch (error) { reportBootError('crediti musicali', error); }
}

// Emoji e GIF nei moduli di creazione (1.5.5): il selettore
// completo si apre sul testo della storia e sul racconto del
// post; la GIF scelta resta in attesa (storyGifPicked /
// momentGifPicked) e i gestori di pubblicazione la usano come
// contenuto della storia o media del post.
document.querySelector('[data-story-emoji]')?.addEventListener('click', () => {
  openEmojiPicker({ mode: 'insert', input: document.querySelector('#story-form [name="caption"]') });
});
document.querySelector('[data-story-gif]')?.addEventListener('click', () => {
  openEmojiPicker({
    mode: 'insert',
    input: document.querySelector('#story-form [name="caption"]'),
    onGifPick: item => {
      storyGifPicked = item;
      const note = document.querySelector('[data-story-gif-note]');
      if (note) { note.hidden = false; note.querySelector('[data-story-gif-title]').textContent = item.title || 'GIF'; }
    }
  });
});
document.querySelector('[data-story-gif-remove]')?.addEventListener('click', () => {
  storyGifPicked = null;
  const note = document.querySelector('[data-story-gif-note]');
  if (note) note.hidden = true;
});
document.querySelector('[data-moment-emoji]')?.addEventListener('click', () => {
  openEmojiPicker({ mode: 'insert', input: document.querySelector('#moment-form [name="story"]') });
});
document.querySelector('[data-moment-gif]')?.addEventListener('click', () => {
  openEmojiPicker({
    mode: 'insert',
    input: document.querySelector('#moment-form [name="story"]'),
    onGifPick: item => {
      momentGifPicked = item;
      const note = document.querySelector('[data-moment-gif-note]');
      if (note) { note.hidden = false; note.querySelector('[data-moment-gif-title]').textContent = item.title || 'GIF'; }
    }
  });
});
document.querySelector('[data-moment-gif-remove]')?.addEventListener('click', () => {
  momentGifPicked = null;
  const note = document.querySelector('[data-moment-gif-note]');
  if (note) note.hidden = true;
});

$('#moment-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form));
  const occupation = String(data.otherOccupation || data.occupation || '').trim();
  const country = COUNTRIES.find(c => normalize(c.name) === normalize(data.country));
  const input = {...data, occupation, country: country?.name || data.country, countryCode: country?.code || '', rulesAccepted: data.rulesAccepted === 'on'};
  const errors = validateMoment(input);
  $('#form-error').textContent = errors.join(' ');
  if (errors.length) return;
  const notes = [];
  // Foto del momento (release 1.4.2): caricamento reale sullo spazio
  // esterno (Cloudinary), come le foto dei prodotti Shop e gli
  // allegati chat. Senza URL remoto la foto resterebbe su questo
  // telefono e gli altri non la vedrebbero: se il caricamento non
  // riesce, il momento esce senza foto e l'esito viene dichiarato.
  let photoUrl = '';
  if (selectedMomentPhotoFile) {
    const uploaded = mediaStorageAdapter
      ? await mediaStorageAdapter.upload(selectedMomentPhotoFile, { folder: 'mani-nel-mondo/momenti' }).catch(() => null)
      : null;
    if (uploaded?.ok && uploaded.remoteUrl) photoUrl = uploaded.remoteUrl;
    else notes.push('Foto non caricata online: il momento è uscito senza foto.');
  }
  // GIF allegata dal selettore con ricerca (1.5.5): senza una
  // foto scelta, la GIF fa da media del post — nel feed è un
  // <img>, quindi si vede ANIMATA come le GIF in chat.
  if (!photoUrl && momentGifPicked) {
    photoUrl = momentGifPicked.url;
    notes.push('GIF allegata al momento.');
  }
  const moment = createMoment({ ...input, ownerId: currentAccountId(), ownerPhotoURL: currentUserPhotoURL(), photoUrl });
  if (selectedVideoFile && videoObjectUrl) {
    const registered = await mediaService.registerVideo(
      { title: input.title, ownerId: currentAccountId(), ownerName: input.name, occupation, country: input.country, hashtags: moment.hashtags, musicTrackId: String(data.musicTrackId || '') },
      { type: selectedVideoFile.type, size: selectedVideoFile.size }
    );
    if (registered.ok) {
      await mediaService.attachLocalBlob(registered.item.id, videoObjectUrl);
      moment.videoId = registered.item.id;
      // Duetti (1.5.9): il video nasce con l'impostazione
      // predefinita del profilo (consentiti salvo divieto);
      // il singolo video si cambia dalla sua scheda nel feed.
      moment.allowDuets = accountService.currentUser()?.allowDuetsDefault !== false;
      videoObjectUrl = null; // l'URL passa al player del feed: non revocarlo
      // Caricamento REALE del file video (release 1.4.2, buco chiuso
      // dal controllo A-Z): senza uploadVideo la scheda restava con
      // remoteUrl null e il file solo su questo dispositivo; ora la
      // scheda nell'archivio condiviso porta l'URL remoto e il feed
      // degli altri iscritti riproduce il video vero.
      const uploaded = await mediaService.uploadVideo(registered.item.id, selectedVideoFile).catch(() => null);
      if (!uploaded?.ok) notes.push('Video non caricato online: per ora si vede solo su questo dispositivo.');
    }
  }
  selectedVideoFile = null;
  selectedMomentPhotoFile = null;
  if (momentPhotoObjectUrl) URL.revokeObjectURL(momentPhotoObjectUrl);
  momentPhotoObjectUrl = null;
  if (previewMusicHandle) { previewMusicHandle.detach(); previewMusicHandle = null; }
  // Anteprima diretta del brano (1.4.6): alla pubblicazione si
  // ferma, non resta a suonare sopra il feed.
  try { $('#music-preview')?.pause?.(); } catch { /* già fermo */ }
  // Pubblicazione online del post (release 1.4.2): la scheda va
  // anche nell'archivio condiviso — Firestore col cloud attivo —
  // così gli altri iscritti la vedono nel feed. A pubblicazione
  // riuscita la copia locale perde il marchio «solo locale».
  const published = await publishMomentOnline(moment);
  if (published.ok) {
    moment.localOnly = false;
    remoteMoments = [published.item, ...remoteMoments.filter(m => m.id !== moment.id)];
  } else {
    notes.push('Pubblicazione online non riuscita: il momento resta su questo dispositivo, riprova con la connessione.');
  }
  state.moments = [moment, ...state.moments];
  momentGifPicked = null;
  const momentGifNote = document.querySelector('[data-moment-gif-note]');
  if (momentGifNote) momentGifNote.hidden = true;
  saveState(); form.reset(); $('#video-preview').hidden = true; $('#moment-photo-preview').hidden = true; if (videoObjectUrl) URL.revokeObjectURL(videoObjectUrl); videoObjectUrl = null; renderAll();
  navigateTo({ view: 'feed', catalogMode, modal: null });
  toast(published.ok
    ? (notes.length ? `Momento pubblicato. ${notes.join(' ')}` : 'Momento pubblicato: lo vedono tutti gli iscritti.')
    : `Momento salvato su questo dispositivo. ${notes.join(' ')}`);
});

$('#profile-form').addEventListener('submit', event => {
  event.preventDefault();
  state.profile = Object.fromEntries(new FormData(event.currentTarget));
  saveState(); toast('Scheda salvata localmente.');
});
$('#unblock-all').addEventListener('click', () => { state.blockedIds = []; saveState(); renderAll(); toast('Profili demo sbloccati.'); });
$('#delete-local').addEventListener('click', async () => {
  if (!confirm('Cancellare tutti i dati locali di Mani nel Mondo su questo dispositivo?')) return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(ACCOUNT_STORAGE_KEY);
  // Cancella solo l'archivio LOCALE di questo dispositivo: i dati del
  // backend cloud non si toccano da questo pulsante.
  await localDataStore.clearAll();
  state = sanitizeState(defaultState);
  $('#moment-form').reset(); $('#profile-form').reset(); $('#people-search').value = '';
  const preview = $('#video-preview'); preview.hidden = true; preview.removeAttribute('src'); preview.load();
  if (videoObjectUrl) URL.revokeObjectURL(videoObjectUrl); videoObjectUrl = null;
  renderAll(); toast('Dati locali cancellati.');
});
$('#report-submit').addEventListener('click', event => {
  event.preventDefault();
  state = reportContent(state, reportTarget, $('#report-reason').value);
  saveState(); renderProfile(); goBackInternal();
  toast('Segnalazione salvata localmente. Nel lancio reale dovrà arrivare alla moderazione.');
});

// Dirette private (1.4.2): nomi o email scritti dal conduttore
// vengono risolti negli id dei profili iscritti; chi non si trova
// viene dichiarato nel modulo, mai ignorato in silenzio.
async function resolveLiveInviteeIds(text) {
  const wanted = String(text || '').split(',').map(s => s.trim()).filter(Boolean);
  if (!wanted.length) return { ids: [], missing: [] };
  let profiles = [];
  try { profiles = typeof accountService.listProfiles === 'function' ? await accountService.listProfiles() : []; } catch { profiles = []; }
  const ids = [];
  const missing = [];
  for (const name of wanted) {
    const needle = normalize(name);
    const found = (profiles || []).find(p => normalize(p.name || '') === needle || normalize(p.email || '') === needle);
    if (found) ids.push(found.id); else missing.push(name);
  }
  return { ids: [...new Set(ids)], missing };
}

$('#live-visibility')?.addEventListener('change', event => {
  const row = $('#live-invitees-row');
  if (row) row.hidden = event.target.value !== 'privata';
});

$('#live-form').addEventListener('submit', async event => {
  event.preventDefault();
  // Il modulo si cattura SUBITO: dopo un await, event.currentTarget
  // può essere nullo (succede su alcuni browser del telefono) e il
  // reset() lanciava un'eccezione a diretta già creata — la
  // schermata restava ferma e muta, senza renderLive né messaggi.
  // Ora ogni esito è visibile: errore nel riquadro del modulo,
  // avviso specifico se il video non parte, conferma se è in onda.
  const form = event.currentTarget;
  const errorEl = $('#live-error');
  errorEl.textContent = '';
  // Stato «avvio in corso» (1.7.0): prima il pulsante restava
  // attivo e senza riscontro per tutto il giro (permessi,
  // servizio video, cloud) — sembrava che «le dirette non le fa
  // mettere» e i doppi tocchi creavano dirette doppie. Ora il
  // pulsante si spegne, dice «Avvio in corso…» e un secondo
  // invio viene ignorato finché il primo non finisce.
  if (form.dataset.busy === '1') return;
  form.dataset.busy = '1';
  const submitBtn = form.querySelector('[type="submit"]');
  const submitLabel = submitBtn ? submitBtn.textContent : '';
  if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Avvio in corso…'; }
  try {
    const data = Object.fromEntries(new FormData(form));
    // Diretta privata: gli invitati si risolvono PRIMA di partire;
    // un nome non trovato ferma l'avvio e viene detto nel modulo.
    const visibility = data.visibility === 'privata' ? 'privata' : 'pubblica';
    let invitedIds = [];
    if (visibility === 'privata') {
      const resolved = await resolveLiveInviteeIds(data.privateInvitees);
      if (resolved.missing.length) {
        errorEl.textContent = `Invitati non trovati tra gli iscritti: ${resolved.missing.join(', ')}. Controlla nome o email e riprova.`;
        return;
      }
      if (!resolved.ids.length) {
        errorEl.textContent = 'Diretta privata senza invitati: scrivi almeno un nome o un’email di un iscritto.';
        return;
      }
      invitedIds = resolved.ids;
    }
    const result = await liveService.startLive({
      title: data.title,
      hostId: currentAccountId(),
      hostName: currentDisplayName(),
      occupation: currentOccupation(),
      country: currentCountry(),
      visibility,
      invitedIds,
      // Diretta di vendita Mani nel Mondo Shop: solo se il
      // commerciante attivo ha spuntato l'opzione nel modulo.
      isSaleLive: data.saleLive === 'on' && isSellerProfile(accountService.currentUser() || {}),
      // Replay delle dirette (1.5.6): scelta del conduttore nel
      // modulo; la registrazione la comanda il servizio replay
      // DOPO l'avvio riuscito, e il suo esito non blocca la
      // diretta (se il server non è configurato, viene detto).
      recordLive: data.recordLive === 'on'
    });
    if (!result.ok) { errorEl.textContent = result.errors.join(' '); return; }
    let replayNote = '';
    if (data.recordLive === 'on') {
      const rec = await replayService.beginRecording(result.item).catch(() => ({ started: false, reason: 'errore-server' }));
      if (rec.started) replayNote = ' Registrazione del replay attiva: a fine diretta il video resterà sul tuo profilo.';
      else if (rec.reason === 'non-configurato') replayNote = ` ${REPLAY_NOT_ACTIVE_MESSAGE}`;
      else replayNote = ' La registrazione del replay non è partita (problema del server): la diretta continua senza replay.';
    }
    form.reset();
    renderLive();
    if (result.streamMode === 'agora') {
      // Diretta in onda ma a metà (1.7.4): un dispositivo non è
      // partito (microfono occupato o fotocamera occupata) e la
      // diretta va avanti con l'altro — detto subito, non
      // scoperto dagli spettatori.
      const liveIssues = Array.isArray(result.mediaIssues) ? result.mediaIssues : [];
      if (liveIssues.includes('audio') && !liveIssues.includes('video')) {
        toast(`Diretta avviata: sei in onda, ma il microfono non è partito (occupato da un’altra app): gli spettatori ti vedono e non ti sentono.${replayNote}`);
      } else if (liveIssues.includes('video') && !liveIssues.includes('audio')) {
        toast(`Diretta avviata: sei in onda, ma la fotocamera non è partita (occupata da un’altra app): gli spettatori ti sentono e non ti vedono.${replayNote}`);
      } else {
        toast(`Diretta avviata: sei in onda.${replayNote}`);
      }
    } else if (result.streamFallback) {
      // Solo ambiente locale/demo: nel cloud l'avvio con ripiego
      // fallisce PRIMA (niente diretta simulata, 1.7.0) e il
      // messaggio arriva da result.errors qui sopra.
      errorEl.textContent = liveFallbackMessage(result.streamFallback);
      toast('Il video non è partito: leggi l’avviso nel modulo.');
    } else {
      toast(result.notificationsSent
        ? `Diretta avviata: notifica inviata a ${result.notificationsSent} seguaci.${replayNote}`
        : `Diretta avviata.${replayNote}`);
    }
  } catch (error) {
    errorEl.textContent = 'La diretta non è partita: controlla la connessione e riprova.';
  } finally {
    delete form.dataset.busy;
    if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = submitLabel; }
  }
});

$('#story-file').addEventListener('change', event => {
  const file = event.target.files?.[0] || null;
  selectedStoryFile = file;
  selectedStoryDuration = null;
  const img = $('#story-preview-img');
  const vid = $('#story-preview-video');
  img.hidden = true; vid.hidden = true;
  if (storyObjectUrls.has('pending')) URL.revokeObjectURL(storyObjectUrls.get('pending'));
  storyObjectUrls.delete('pending');
  if (!file) return;
  const url = URL.createObjectURL(file);
  storyObjectUrls.set('pending', url);
  if (file.type.startsWith('image/')) { img.src = url; img.hidden = false; }
  else if (file.type.startsWith('video/')) {
    vid.src = url; vid.hidden = false;
    vid.onloadedmetadata = () => { selectedStoryDuration = vid.duration; };
  }
  // Se un brano è già scelto, l'anteprima musica si riaggancia
  // al media appena caricato (1.5.1).
  syncStoryPreviewMusic();
});

$('#story-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  // Guardia anti-doppio-tocco (1.7.7 — prova reale 1.7.6: UNA
  // storia pubblicata diventava DUE storie, entrambe vuote).
  // Il modulo delle dirette ha la stessa guardia dalla 1.7.0
  // per lo stesso sintomo; qui mancava: un secondo tocco su
  // «Pubblica storia» mentre creazione e caricamento erano in
  // corso (lenti) creava un secondo documento storia. Ora il
  // secondo invio viene ignorato e il pulsante resta spento
  // finché la pubblicazione non è finita, in un senso o
  // nell'altro.
  if (form.dataset.busy === '1') return;
  form.dataset.busy = '1';
  const submitBtn = form.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;
  try {
    await publishStoryFromForm(form);
  } finally {
    delete form.dataset.busy;
    if (submitBtn) submitBtn.disabled = false;
  }
});

async function publishStoryFromForm(form) {
  const errorEl = $('#story-error');
  const showError = text => { if (errorEl) errorEl.textContent = text; };
  showError('');
  const data = Object.fromEntries(new FormData(form));
  // GIF dal selettore con ricerca (1.5.5): senza file scelto,
  // la GIF fa da contenuto della storia (media animato già
  // online, agganciato con attachRemoteUrl dopo la creazione).
  const gifStory = !selectedStoryFile && Boolean(storyGifPicked);
  if (!selectedStoryFile && !storyGifPicked) { showError('Scegli prima una foto, un video breve o una GIF dal selettore.'); return; }
  // Guardia cloud (1.5.1): senza il cloud attivo la storia
  // resterebbe SOLO su questo telefono e gli altri iscritti non
  // la vedrebbero mai — prima il modulo dichiarava «Storia
  // pubblicata» lo stesso, in silenzio. Ora ci si ferma con
  // l'avviso nel modulo, come per le videochiamate.
  if (!isCloudActive()) {
    noteWriteOutcome('Pubblicazione storia', false, 'cloud non attivo: pubblicazione bloccata');
    showError('Storia NON pubblicata: senza il cloud attivo resterebbe solo su questo telefono e gli altri iscritti non la vedrebbero. Controlla la connessione e riprova.');
    return;
  }
  const mediaType = gifStory ? 'foto' : selectedStoryFile.type.startsWith('image/') ? 'foto' : 'video';
  const file = selectedStoryFile;
  // Creazione del documento storia — MAI errori in silenzio
  // (release 1.4.9, difetto della prova reale 1.4.8: createStory
  // era chiamato senza try/catch e un rifiuto di Firestore, es.
  // permission-denied, moriva in silenzio: la storia non entrava
  // mai nella collezione condivisa e nessuno lo sapeva). Ora ogni
  // passaggio è protetto e l'errore si legge nel modulo, col
  // codice tecnico, e resta nella diagnostica del Menù.
  let result;
  try {
    result = await storyService.createStory(
      { ownerId: currentAccountId(), ownerName: currentDisplayName(), ownerPhotoURL: currentUserPhotoURL(), occupation: currentOccupation(), country: currentCountry(), mediaType, caption: data.caption, musicTrackId: String(data.musicTrackId || ''), ...(storySpotifyMusic || {}) },
      { type: gifStory ? 'image/gif' : file.type, size: gifStory ? 0 : file.size, durationSec: gifStory ? undefined : (selectedStoryDuration ?? undefined) }
    );
  } catch (error) {
    noteWriteOutcome('Pubblicazione storia', false, error);
    showError(`Storia NON pubblicata: il salvataggio nell’archivio condiviso non è riuscito (${techErrorCode(error)}). Gli altri iscritti non la vedranno. Controlla la connessione e riprova.`);
    return;
  }
  if (!result.ok) {
    noteWriteOutcome('Pubblicazione storia', false, (result.errors || []).join(' '));
    showError((result.errors || []).join(' '));
    return;
  }
  const storyId = result.item.id;
  // Anteprima locale di sessione: comoda per chi pubblica, ma se
  // fallisce non blocca nulla (la storia vera è il documento).
  const url = storyObjectUrls.get('pending');
  if (url) {
    try { await storyService.attachLocalBlob(storyId, url); storyObjectUrls.delete('pending'); }
    catch { /* anteprima di sessione non disponibile: la storia resta pubblicata */ }
  }
  // Caricamento REALE del file della storia (release 1.4.2, buco
  // chiuso dal controllo A-Z): senza uploadStory la scheda restava
  // con remoteUrl null e foto/video solo su questo dispositivo;
  // ora la scheda nell'archivio condiviso porta l'URL remoto e le
  // storie degli altri iscritti si vedono davvero. Anche qui
  // l'esito si dichiara: mai un fallimento nascosto in un catch.
  let uploadError = '';
  if (gifStory) {
    try {
      const attached = await storyService.attachRemoteUrl(storyId, storyGifPicked.url);
      if (attached && attached.ok === false) uploadError = (attached.errors || []).join(' ') || 'aggancio della GIF non riuscito';
    } catch (error) { uploadError = techErrorCode(error); }
  } else {
    try {
      const storyUploaded = await storyService.uploadStory(storyId, file);
      if (storyUploaded && storyUploaded.ok === false) uploadError = (storyUploaded.errors || []).join(' ') || 'caricamento non riuscito';
    } catch (error) { uploadError = techErrorCode(error); }
  }
  // NIENTE STORIE VUOTE (1.7.7): se il file (o la GIF) non si è
  // agganciato, il documento appena creato si CANCELLA e la
  // pubblicazione si dichiara fallita nel modulo. Prima la
  // storia restava pubblicata senza foto né video («storia
  // pubblicata, ma il file non è salito»): per chi la apriva
  // era una storia vuota, indistinguibile da un guasto. Ora:
  // o la storia è completa, o non esiste — si riprova da capo.
  if (uploadError) {
    noteWriteOutcome('Caricamento file storia', false, uploadError);
    try { await storyService.removeStory(storyId); } catch { /* il documento resta: la diagnostica ha già registrato il fallimento */ }
    showError(`Storia NON pubblicata: il file non è salito online (${uploadError}). La storia vuota è stata cancellata: controlla la connessione e riprova a pubblicarla.`);
    return;
  }
  // RILETTURA di verifica (1.4.9): «Storia pubblicata» si dice
  // SOLO se il documento appena creato si rilegge dall'archivio
  // condiviso. Se la rilettura fallisce, l'avviso resta nel
  // modulo (persistente) e NON si dichiara nessun successo.
  let saved = null;
  try { saved = await momentStore.getById('stories', storyId); } catch { saved = null; }
  if (!saved) {
    noteWriteOutcome('Pubblicazione storia', false, 'rilettura del documento non riuscita');
    showError('Storia NON confermata: il documento non si rilegge dall’archivio condiviso, quindi non risulta pubblicata. Controlla la connessione e riprova a pubblicarla.');
    return;
  }
  noteWriteOutcome('Pubblicazione storia', true);
  selectedStoryFile = null; selectedStoryDuration = null;
  storyGifPicked = null;
  const storyGifNote = document.querySelector('[data-story-gif-note]');
  if (storyGifNote) storyGifNote.hidden = true;
  form.reset();
  syncStoryPreviewMusic();
  $('#story-preview-img').hidden = true; $('#story-preview-video').hidden = true;
  renderAll();
  navigateTo({ view: 'feed', catalogMode, modal: null });
  toast('Storia pubblicata: sparirà tra 24 ore.');
}

$('#ui-lang-select')?.addEventListener('change', event => {
  uiLang = event.currentTarget.value;
  try { localStorage.setItem(UI_STORAGE_KEY, uiLang); } catch { /* scelta non salvata: vale per questa sessione */ }
  applyUiLanguage();
  renderAll();
});
// Disegno iniziale e navigazione: anche questi passi stanno in un
// try/catch (release 1.4.4). I listener di accesso sono già attivi
// da inizio boot: un guasto qui si legge nel riquadro Diagnostica,
// non lascia più l'app muta.
try {
  applyUiLanguage();
  fillDatalists();
  history.replaceState({ maniNavigation: true, depth: 0, entry: currentNavigationEntry() }, '', '#feed');
  renderAll();
  applyNavigationEntry(currentNavigationEntry());
} catch (error) { reportBootError('schermata iniziale', error); }
if ('serviceWorker' in navigator && globalThis.Capacitor) {
  // APP ANDROID (1.7.8, punto 2 — prova reale 1.7.7): dentro il
  // pacchetto il service worker NON si registra più, e quelli
  // lasciati dalle versioni precedenti vengono DISISCRITTI con
  // tutte le loro cache. I file dell'app stanno già nel
  // pacchetto installato: il worker non aggiunge niente, e le
  // sue cache hanno continuato a servire il codice VECCHIO
  // dopo gli aggiornamenti 1.7.5–1.7.7 (schermate vecchie, GIF
  // a strisce, pulsante CapCut invisibile pur essendo nel
  // codice, barra diversa dalla bozza approvata). Senza
  // worker, a ogni avvio gira ESATTAMENTE il codice del
  // pacchetto installato e l'aggiornamento arriva da solo,
  // senza svuotare cache a mano. Sul WEB il worker resta
  // (ramo sotto), con cache v44 e indirizzi dei file marchiati
  // con la versione (?v=44).
  navigator.serviceWorker.getRegistrations?.()
    .then(regs => Promise.all(regs.map(reg => reg.unregister().catch(() => {}))))
    .catch(() => {});
  if (window.caches?.keys) {
    caches.keys()
      .then(keys => Promise.all(keys.map(name => caches.delete(name).catch(() => {}))))
      .catch(() => {});
  }
} else if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  // Aggiornamenti dell'app: senza controlli attivi, una pagina già
  // aperta (o un telefono che riapre l'app dalla stessa scheda)
  // restava sulla versione vecchia a tempo indeterminato — Ivan il
  // 2026-12-28 vedeva ancora la 1.2.5 con la 1.3.0 già pubblicata.
  // Ora: controllo aggiornamenti all'avvio, ogni 30 minuti e ogni
  // volta che l'app torna in primo piano; quando una versione
  // nuova prende il controllo, la pagina si ricarica UNA volta
  // sola (segno in sessione, niente giri a vuoto) e mostra la
  // versione nuova senza che l'utente debba fare niente.
  const swHadController = !!navigator.serviceWorker.controller;
  let swReloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!swHadController || swReloading) return;
    try {
      if (sessionStorage.getItem('mani-sw-reloaded') === '1') return;
      sessionStorage.setItem('mani-sw-reloaded', '1');
    } catch { /* archiviazione non disponibile: si ricarica comunque una volta */ }
    swReloading = true;
    location.reload();
  });
  navigator.serviceWorker.register('sw.js').then(registration => {
    const checkUpdate = () => { registration.update().catch(() => {}); };
    checkUpdate();
    setInterval(checkUpdate, 30 * 60 * 1000);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') checkUpdate();
    });
  }).catch(() => {});
}
// Ritorno in primo piano (1.7.5): su iPhone i timer si fermano
// a scheda nascosta e i messaggi accumulati si vedevano solo
// alla riapertura o al giro successivo. Al ritorno si fa SUBITO
// un giro di controllo del filo aperto (l'ascolto in tempo
// reale, dove attivo, li ha già portati). Dalla 1.7.8 questo
// controllo sta FUORI dal ramo service worker: vale anche
// dentro l'app Android, dove il worker non si registra più.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && typeof messagesUi.refreshNow === 'function') {
    messagesUi.refreshNow().catch(() => {});
  }
});
// Esito del collegamento Spotify (1.7.5): il server, dopo il
// login ufficiale, rimanda all'app con «?spotify=linked» o
// «?spotify=error» nell'indirizzo — e fino alla 1.7.4 l'app
// NON lo leggeva MAI: successo o fallimento, la schermata
// restava muta e sembrava che «Spotify non caricasse». Ora
// l'esito si dice chiaro (in caso di errore, col motivo più
// probabile: nel browser deve essere aperto l'account Spotify
// GIUSTO, quello abilitato) e il parametro si toglie
// dall'indirizzo.
try {
  const bootParams = new URLSearchParams(window.location.search);
  const spotifyOutcome = bootParams.get('spotify');
  if (spotifyOutcome === 'linked') {
    toast('Spotify collegato: le tue playlist sono nel Profilo.');
  } else if (spotifyOutcome === 'error') {
    toast('Collegamento Spotify non riuscito: nel browser deve essere aperto il TUO account Spotify (quello abilitato). Se sei su iPhone, apri l’app in Safari e riprova dal Profilo.');
  }
  if (spotifyOutcome) {
    bootParams.delete('spotify');
    const cleanQuery = bootParams.toString();
    window.history.replaceState(null, '', window.location.pathname + (cleanQuery ? `?${cleanQuery}` : '') + window.location.hash);
  }
} catch { /* indirizzo non leggibile: nessun esito da mostrare */ }
// Fine della valutazione dello script: la finestra di avvio si
// chiude e il riquadro Diagnostica mostra ciò che ha raccolto
// (resta vuoto e nascosto se l'avvio è andato liscio).
bootWindowOpen = false;
renderBootDiagnostics();
