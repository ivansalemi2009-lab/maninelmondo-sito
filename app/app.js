import { COUNTRIES, EXAMPLE_PROFILES, OCCUPATIONS, SAFETY_RULES, TRADE_JOKES, VETRINA_CARRELLATA, VETRINA_VIDEOS, WORLD_MAP_LAND, WORLD_MAP_VIEWBOX, toggleWorldMapSelection, worldMapMarkers, worldMapZonePeople } from './data.js';
import { MOMENT_SEARCH_FIELDS, PROFILE_SEARCH_FIELDS, accountInviteVisible, addComment, avatarContent, blockProfile, complimentiCount, createMoment, createNavigation, dedupeById, deleteComment, deleteMoment, extractHashtags, filterByHashtag, filterEsploraContent, hashtagsOf, normalize, popNavigation, pushNavigation, reportContent, sanitizeState, searchItems, searchMoments, toggleComplimenti, togglePasswordVisibility, toggleReaction, validateMoment, visibleProfiles } from './core.js';
import { MUSIC_TRACKS, attachMusicToVideo, musicCredits, musicTrackById, musicTracksByGroup } from './music.js';
import { callPushData, initPushListeners, pushTokensOf, registerPushToken, sendPushViaServer } from './push.js';
import { applyTheme, initialTheme, saveTheme } from './theme.js';
import { ACCOUNT_STORAGE_KEY, createAccountService } from './account.js';
import { createDataStore } from './store.js';
import { createCloudinaryMediaStorage, createMediaService, createStoryService, isExternalMediaConfigured } from './media.js';
import { COIN_PACKS, GIFT_CATALOG, LIVE_REACTION_KINDS, LIVE_VIDEO_FILTERS, createGiftService, createAgoraStreamingProvider, createLiveService, heartBurst, liveReactionCounts, liveVideoFilter, mediaPermissionsDeniedMessage } from './live.js';
import { FIREBASE_CONFIG, isFirebaseConfigured } from './firebase-config.js';
import { createBackendServices, probeBackendReachable } from './firebase.js';
import { ATTREZZI_BANK, ATTREZZO_QUIZ_BANK, FASI_BANK, GAME_DEFS, NOVITA_FEATURES, NOVITA_GROUPS, QUIZ_LAMPO_BANK, QUIZ_MESTIERI_BANK, SICUREZZA_BANK, createChoiceGame, createMemoryGame, createNovitaService, createOrderGame, createTimedQuiz, createTrueFalseGame, fetchWeather, gameChallengeOutcome, gameDef, medalTier, novitaFeature } from './novita.js';
import { ARCADE_DANGERS, aimStop, aimTick, arcadeMoveBasket, arcadeSecondsLeft, arcadeStep, balancePush, balanceSecondsLeft, balanceTick, conveyorTap, conveyorTick, countAnswer, countTick, createAimGame, createArcadeGame, createBalanceGame, createConveyorGame, createCountGame, createDodgeGame, createFlashGame, createGoNoGoGame, createHuntGame, createIntruderGame, createMatchGame, createMissingPhaseGame, createPairsGame, createPathGame, createPopGame, createReflexGame, createSafetyDashGame, createSequenceGame, createSortGame, createStackGame, createTimedMemoryGame, createWheelGame, createWordGame, dodgeStep, flashTap, flashTick, gngCurrent, gngTap, gngTick, huntSecondsLeft, huntTap, huntTick, intruderTap, intruderTick, matchAnswer, matchTick, missingPhaseAnswer, missingPhaseTick, pairsSelect, pairsTick, pathTap, pathTick, phasesSecondsLeft, phasesTap, phasesTick, popSecondsLeft, popTap, popTick, reflexTap, reflexTick, safetyDashAnswer, safetyDashTick, sequenceTap, sequenceToShow, sortChoose, sortSecondsLeft, sortTick, stackDrop, stackTick, timedMemoryClose, timedMemoryFlip, timedMemoryTick, wheelStop, wheelTick, wordAnswer, wordTick } from './arcade.js';
import { AI_SERVER_BASE, AI_VIDEO_KINDS, AI_VIDEO_LEVELS, aiLevelById, aiPrice, createAiVideoService } from './ai-video.js';
import { chatOtherParticipant, chatTotalUnread, chatUnreadFor, createChatService } from './chat.js';
import { CALL_RING_TIMEOUT_MS, callEndReasonText, callIsGroup, callOtherParty, createCallService, groupCallJoined, groupCallMembers, groupCallName, groupGridLayout } from './calls.js';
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
let currentView = 'feed';
let navigationStack = createNavigation('feed');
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
let mediaService = createMediaService(localDataStore, { storageAdapter: mediaStorageAdapter });
let storyService = createStoryService(localDataStore, { storageAdapter: mediaStorageAdapter });
let liveService = createLiveService(localDataStore, createAgoraStreamingProvider(), { pushSender: maniPushSender });
let novitaService = createNovitaService(localDataStore, { pushSender: maniPushSender });
let giftService = createGiftService(localDataStore);
let aiVideoService = createAiVideoService(localDataStore);
let chatService = createChatService(localDataStore);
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

function updateBackendUi() {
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
    mediaService = backend.mediaService;
    storyService = backend.storyService;
    momentStore = backend.dataStore;
    liveService = backend.liveService;
    novitaService = createNovitaService(backend.dataStore, { pushSender: maniPushSender });
    giftService = createGiftService(backend.dataStore);
    aiVideoService = createAiVideoService(backend.dataStore);
    chatService = createChatService(backend.dataStore);
    callService = createCallService(backend.dataStore);
    shopService = createShopService(backend.dataStore, { accountService, chatService });
    paymentsService = createPaymentsService(backend.dataStore, { chatService });
    // Ripristino sessione: quando Firebase segnala il login (anche
    // quello recuperato al riavvio dell'app), la schermata si
    // aggiorna da sola invece di restare ferma sull'accesso.
    if (typeof accountService.onSessionChange === 'function') {
      accountService.onSessionChange(() => { renderAll(); initPushRegistration(); });
    }
    // Prima del disegno finale si attende la PRIMA risoluzione
    // dell'autenticazione (sessione ripristinata o assente): così
    // la prima schermata stabile riflette già la sessione vera e
    // non mostra l'accesso a chi è già dentro. Un null transitorio
    // non forza mai un'uscita: qui si attende soltanto, e la
    // decisione resta quella dell'evento di sessione. Tetto di
    // attesa per non restare appesi se l'SDK non risponde: oltre
    // il tetto si disegna com'è, e l'evento di sessione — quando
    // arriva — aggiorna da solo (vedi renderAll).
    if (typeof accountService.whenSessionReady === 'function') {
      let timer = null;
      try {
        await Promise.race([
          accountService.whenSessionReady(),
          new Promise(resolve => {
            timer = setTimeout(resolve, 12000);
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
  // Momenti online: prima lettura dall'archivio attivo (cloud se
  // l'innesto è riuscito, locale altrimenti), poi il disegno.
  await refreshRemoteMoments();
  renderAll();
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
    form.reset();
    state.profile = { ...state.profile, name: result.user.name, occupation: result.user.occupation, country: result.user.country };
    saveState(); renderAll();
    navigateTo({ view: 'profile', catalogMode, modal: null });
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
  return remoteMoments;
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
    if (result && result.ok === false) return { ok: false, errors: result.errors || ['Pubblicazione online non riuscita.'] };
    return { ok: true, item: (result && result.item) || doc };
  } catch (error) {
    return { ok: false, errors: [String(error?.message || error)] };
  }
}

async function removeMomentOnline(moment) {
  if (!moment || moment.localOnly) return;
  if (String(moment.ownerId || '') !== currentAccountId()) return;
  try { await momentStore.remove('moments', moment.id); } catch { /* resta solo la copia locale già tolta */ }
  remoteMoments = remoteMoments.filter(m => m.id !== moment.id);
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
  return navigationStack[navigationStack.length - 1] || { view: 'feed', catalogMode: 'people', esploraTab: 'grid', modal: null };
}

function updateBackButton() {
  const button = $('#back-button');
  if (!button) return;
  const canGoBack = navigationStack.length > 1 || $('#report-dialog')?.open;
  button.disabled = !canGoBack;
  button.setAttribute('aria-disabled', String(!canGoBack));
}

function applyNavigationEntry(entry) {
  // Cancello della regola «accesso solo con iscrizione»: da sloggati
  // ogni schermata di contenuti richiesta viene mostrata come
  // schermata di accesso, e la barra di navigazione resta nascosta
  // (classe auth-locked sul body, regola in styles.css).
  currentView = gatedView(entry.view || 'feed');
  document.body.classList.toggle('auth-locked', !isAuthenticated());
  // Nei Video a tutto schermo la barra bassa diventa scura e la
  // barra alta si nasconde: esperienza immersiva stile TikTok.
  document.body.classList.toggle('in-video', currentView === 'video');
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
  if (currentView === 'messages') renderMessages();
  if (currentView !== 'messages') stopMessagesPolling();
  if (currentView !== 'video') stopVideoFeedPlayback();
  startPresenceLoops();
  updateBackButton();
  window.scrollTo({ top: 0, behavior: 'smooth' });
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

function renderStats() {
  $('#stats').innerHTML = [
    `${OCCUPATIONS.length} mestieri in catalogo`,
    `${COUNTRIES.length} Paesi e territori`,
    'Altro mestiere sempre possibile',
    'Video reali solo dopo backend e moderazione'
  ].map(x => `<span>${escapeHtml(x)}</span>`).join('');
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
  const query = $('#feed-search').value;
  let moments = searchMoments(allMoments(), query, ['name','occupation','country','city','scene','emotion','title','story']);
  if (activeHashtag) moments = filterByHashtag(moments, activeHashtag);
  const videos = await mediaService.listVideos();
  const hashtagBanner = activeHashtag
    ? `<div class="card hashtag-banner">Stai vedendo i contenuti con <strong>#${escapeHtml(activeHashtag)}</strong> (${moments.length}) <button type="button" class="secondary" data-hashtag-clear>Mostra tutto</button></div>`
    : '';
  $('#feed').innerHTML = hashtagBanner + (moments.length ? moments.map(moment => {
    const reacted = state.reactedIds.includes(moment.id);
    const count = Number(moment.reactions || 0) + (reacted ? 1 : 0);
    const complimenti = complimentiCount(moment, state);
    const complimented = (state.complimentiIds || []).includes(moment.id);
    const comments = state.comments[moment.id] || [];
    const videoRecord = moment.videoId ? videos.find(v => v.id === moment.videoId) || null : null;
    const videoUrl = videoRecord ? mediaService.playbackUrl(videoRecord) : null;
    return `<article class="moment reel">
      <div class="reel-media">
        ${videoUrl
          ? `<video controls playsinline preload="metadata" src="${escapeHtml(videoUrl)}"${videoRecord?.musicTrackId ? ` data-music-track="${escapeHtml(videoRecord.musicTrackId)}" data-music-for="${escapeHtml(moment.id)}"` : ''}></video>${videoRecord?.remoteUrl ? '' : '<span class="simulated">Video locale</span>'}${videoRecord?.musicTrackId ? `<button type="button" class="music-toggle" data-music-toggle="${escapeHtml(moment.id)}">🎵 ${escapeHtml(videoRecord.musicTitle || 'Musica')} · attiva</button>` : ''}`
          : moment.photoUrl
          ? `<img class="moment-photo" src="${escapeHtml(moment.photoUrl)}" alt="">`
          : `<div class="video-sim">
        ${moment.simulated ? '<span class="simulated">Profilo e video simulati</span>' : '<span class="simulated">Momento locale</span>'}
        <button class="play" data-play="${escapeHtml(moment.id)}" aria-label="Anteprima momento">▶</button>
        <div><h3>${escapeHtml(moment.title || moment.story)}</h3><p>${escapeHtml(moment.scene)} · ${escapeHtml(moment.emotion)}</p></div>
      </div>`}
        <div class="reel-caption">
          <span class="feed-avatar">${avatarInnerHtml(moment)}</span>
          <span class="reel-caption-text"><strong>${escapeHtml(moment.name)} · ${escapeHtml(moment.occupation)}</strong>
          <p>${hashtagHtml(moment.title || moment.story)}</p></span>
        </div>
        <div class="reel-rail">
          <button class="rail-complimenti ${complimented ? 'given' : ''}" data-complimenti="${escapeHtml(moment.id)}" aria-label="Fai i complimenti">👏<span>Complimenti</span><strong>${complimenti}</strong></button>
          <button data-react="${escapeHtml(moment.id)}">${reacted ? '❤️' : '🤍'}<span>Mi emoziona</span><strong>${count}</strong></button>
          <button data-share="${escapeHtml(moment.id)}">↗️<span>Condividi</span></button>
        </div>
      </div>
      <h3>${escapeHtml(moment.name)} · ${escapeHtml(moment.occupation)}</h3>
      <p>${hashtagHtml(moment.story)}</p>
      ${hashtagsOf(moment).length ? `<p class="hashtag-row">${hashtagsOf(moment).map(tag => `<button type="button" class="hashtag" data-hashtag="${escapeHtml(tag)}">#${escapeHtml(tag)}</button>`).join(' ')}</p>` : ''}
      <div class="meta"><span>${escapeHtml(moment.country)}</span>${moment.city ? `<span>${escapeHtml(moment.city)}</span>` : ''}<span>${escapeHtml(moment.emotion)}</span></div>
      <div class="actions">
        <button data-report="${escapeHtml(moment.id)}">Segnala</button>
        ${moment.simulated ? `<button data-block="${escapeHtml(moment.id)}">Blocca profilo</button>` : (moment.localOnly || String(moment.ownerId || '') === currentAccountId()) ? `<button data-delete-moment="${escapeHtml(moment.id)}">Elimina momento</button>` : ''}
      </div>
      <div class="comments">
        <strong>Commenti locali</strong>
        ${comments.map(c => `<p class="comment">${escapeHtml(c.text)} <button type="button" data-delete-comment="${escapeHtml(c.id)}" data-moment-id="${escapeHtml(moment.id)}" aria-label="Elimina commento">Elimina</button></p>`).join('') || '<p class="muted">Nessun commento locale.</p>'}
        <form class="comment-form" data-comment-form="${escapeHtml(moment.id)}">
          <input name="comment" maxlength="280" placeholder="Scrivi un commento gentile" aria-label="Commento">
          <button class="secondary" type="submit">Invia</button>
        </form>
      </div>
    </article>`;
  }).join('') : '<div class="card">Nessun momento trovato. Prova un altro mestiere o Paese.</div>');

  document.querySelectorAll('[data-hashtag]').forEach(btn => btn.addEventListener('click', () => {
    activeHashtag = btn.dataset.hashtag || '';
    renderFeed();
    document.querySelector('#feed')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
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
  document.querySelectorAll('[data-play]').forEach(btn => btn.addEventListener('click', () => toast('Anteprima simulata: i video reali richiedono backend, storage e moderazione.')));
  document.querySelectorAll('[data-react]').forEach(btn => btn.addEventListener('click', () => { state = toggleReaction(state, btn.dataset.react); saveState(); renderFeed(); }));
  document.querySelectorAll('[data-complimenti]').forEach(btn => btn.addEventListener('click', () => {
    const wasGiven = (state.complimentiIds || []).includes(btn.dataset.complimenti);
    state = toggleComplimenti(state, btn.dataset.complimenti); saveState(); renderFeed();
    toast(wasGiven ? 'Complimenti rimossi.' : '👏 Complimenti inviati!');
  }));
  document.querySelectorAll('[data-share]').forEach(btn => btn.addEventListener('click', async () => {
    const moment = allMoments().find(m => m.id === btn.dataset.share);
    const text = moment ? `${moment.name} · ${moment.occupation}: ${moment.title || moment.story} — Mani nel Mondo` : 'Mani nel Mondo';
    if (navigator.share) { try { await navigator.share({ title: 'Mani nel Mondo', text }); } catch { /* condivisione annullata */ } }
    else if (navigator.clipboard) { await navigator.clipboard.writeText(text).catch(() => {}); toast('Testo del momento copiato: incollalo dove vuoi.'); }
    else toast('Condivisione non disponibile su questo dispositivo.');
  }));
  document.querySelectorAll('[data-block]').forEach(btn => btn.addEventListener('click', () => { state = blockProfile(state, btn.dataset.block); saveState(); renderAll(); toast('Profilo demo bloccato su questo dispositivo.'); }));
  document.querySelectorAll('[data-report]').forEach(btn => btn.addEventListener('click', () => { reportTarget = btn.dataset.report; navigateTo({ view: currentView, catalogMode, modal: 'report' }); }));
  document.querySelectorAll('[data-comment-form]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    const text = String(new FormData(form).get('comment') || '').trim();
    if (!text) { toast('Scrivi prima un commento.'); return; }
    state = addComment(state, form.dataset.commentForm, text);
    saveState(); renderFeed(); toast('Commento salvato localmente.');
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
    html = people.map(p => `<div class="catalog-item"><strong>${escapeHtml(p.name)} · ${escapeHtml(p.occupation)}</strong><span>${[escapeHtml(p.city || ''), escapeHtml(p.country || '')].filter(Boolean).join(', ')}${simulated ? ' · profilo simulato' : ''}</span><p>${escapeHtml(p.story || p.bio || '')}</p><button data-follow="${escapeHtml(p.id)}">${followStates.get(p.id) ? '✓ Seguito · ricevi le notifiche dirette' : 'Segui · avvisami quando va in diretta'}</button> <button data-block="${escapeHtml(p.id)}">Blocca</button>${p.id !== me ? ` <button data-chat-open="${escapeHtml(p.id)}" data-chat-name="${escapeHtml(p.name)}">✉️ Scrivi</button> <button data-call-open="${escapeHtml(p.id)}" data-chat-name="${escapeHtml(p.name)}">📹 Videochiama</button>` : ''}</div>`).join('')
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
    ? `<img class="avatar-img" src="${escapeHtml(content.url)}" alt="">`
    : escapeHtml(content.initials);
}
function paintAvatar(el, profile) {
  if (!el) return;
  const content = avatarContent(profile);
  if (content.kind === 'photo') el.innerHTML = `<img class="avatar-img" src="${escapeHtml(content.url)}" alt="">`;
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
  if (avatar) paintAvatar(avatar, accountService.currentUser() || { name: currentDisplayName() });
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
}

async function renderVideoFeed() {
  const feed = $('#video-feed');
  if (!feed) return;
  const scrollTop = feed.scrollTop;
  let videos = [];
  let lives = [];
  try { videos = await mediaService.listVideos(); } catch { videos = []; }
  // Deduplicate per id (1.4.3): mai la stessa diretta due volte.
  try { lives = dedupeById(await liveService.listLivesFor(currentAccountId(), 'in-diretta')); } catch { lives = []; }
  const moments = allMoments();
  const withVideo = moments.filter(m => m.videoId);
  const withoutVideo = moments.filter(m => !m.videoId);
  const ordered = [
    ...lives.map(live => ({ kind: 'live', live })),
    ...withVideo.map(moment => ({ kind: 'moment', moment })),
    ...withoutVideo.map(moment => ({ kind: 'moment', moment }))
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
          <span class="vavatar">${escapeHtml(avatarInitials(l.hostName))}</span>
          <button type="button" data-live-open="${escapeHtml(l.id)}">👁<span>Guarda</span></button>
          <button type="button" data-live-open="${escapeHtml(l.id)}">🎁<span>Regalo</span></button>
        </div>
        <div class="vcaption">
          <div class="vname">@${escapeHtml(l.hostName || 'collega')}<span class="live-tag">LIVE</span>${l.saleLive ? '<span class="auction-tag">ASTA</span>' : ''}</div>
          <p class="vtext">${escapeHtml(l.title || '')}</p>
          <p class="vtext muted-light">${escapeHtml(l.occupation || '')}${l.country ? ` · ${escapeHtml(l.country)}` : ''} — tocca «Guarda» per entrare nella diretta: commenti, filtri e regali sono lì.</p>
        </div>
      </article>`;
    }
    const moment = slide.moment;
    const reacted = state.reactedIds.includes(moment.id);
    const count = Number(moment.reactions || 0) + (reacted ? 1 : 0);
    const complimenti = complimentiCount(moment, state);
    const complimented = (state.complimentiIds || []).includes(moment.id);
    const comments = state.comments[moment.id] || [];
    const videoRecord = moment.videoId ? videos.find(v => v.id === moment.videoId) || null : null;
    const videoUrl = videoRecord ? mediaService.playbackUrl(videoRecord) : null;
    const track = videoRecord?.musicTrackId ? musicTrackById(videoRecord.musicTrackId) : null;
    return `<article class="vslide">
      ${videoUrl
        ? `<video playsinline loop preload="metadata" src="${escapeHtml(videoUrl)}"${track ? ` data-music-track="${escapeHtml(track.id)}" data-music-for="${escapeHtml(moment.id)}"` : ''}></video>`
        : moment.photoUrl
        ? `<img class="moment-photo" src="${escapeHtml(moment.photoUrl)}" alt="">`
        : `<div class="vscene"><div class="vscene-big">${escapeHtml(moment.title || moment.story)}</div><div class="vscene-small">${escapeHtml(moment.scene || '')} · ${escapeHtml(moment.emotion || '')}</div></div>`}
      <div class="vrail">
        <span class="vavatar">${avatarInnerHtml(moment)}</span>
        <button type="button" class="${complimented ? 'given' : ''}" data-complimenti="${escapeHtml(moment.id)}">👏<span>Complimenti</span><strong>${complimenti}</strong></button>
        <button type="button" data-react="${escapeHtml(moment.id)}">${reacted ? '❤️' : '🤍'}<span>Mi piace</span><strong>${count}</strong></button>
        <button type="button" data-video-comment="${escapeHtml(moment.id)}">💬<span>Commenti</span><strong>${comments.length}</strong></button>
        <button type="button" data-share="${escapeHtml(moment.id)}">↗<span>Condividi</span></button>
        ${track ? `<button type="button" class="disc" data-music-toggle="${escapeHtml(moment.id)}" aria-label="Musica del video: ${escapeHtml(track.title)}">🎵</button>` : ''}
      </div>
      <div class="vcaption">
        <div class="vname">@${escapeHtml(moment.name || '')} · ${escapeHtml(moment.occupation || '')}</div>
        <p class="vtext">${hashtagHtml(moment.title || moment.story)}</p>
        ${track ? `<div class="vmusic">🎵 ${escapeHtml(track.title)}</div>` : ''}
      </div>
    </article>`;
  }).join('');
  feed.scrollTop = scrollTop;
  // Azioni laterali: stesse funzioni del feed, legate qui perché
  // le slide nascono dopo il disegno del feed.
  feed.querySelectorAll('[data-live-open]').forEach(btn => btn.addEventListener('click', () => navigateTo({ view: 'live', catalogMode, modal: null })));
  feed.querySelectorAll('[data-complimenti]').forEach(btn => btn.addEventListener('click', () => {
    const wasGiven = (state.complimentiIds || []).includes(btn.dataset.complimenti);
    state = toggleComplimenti(state, btn.dataset.complimenti); saveState();
    renderVideoFeed(); renderFeed();
    toast(wasGiven ? 'Complimenti rimossi.' : '👏 Complimenti inviati!');
  }));
  feed.querySelectorAll('[data-react]').forEach(btn => btn.addEventListener('click', () => {
    state = toggleReaction(state, btn.dataset.react); saveState();
    renderVideoFeed(); renderFeed();
  }));
  feed.querySelectorAll('[data-share]').forEach(btn => btn.addEventListener('click', async () => {
    const moment = allMoments().find(m => m.id === btn.dataset.share);
    const text = moment ? `${moment.name} · ${moment.occupation}: ${moment.title || moment.story} — Mani nel Mondo` : 'Mani nel Mondo';
    if (navigator.share) { try { await navigator.share({ title: 'Mani nel Mondo', text }); } catch { /* condivisione annullata */ } }
    else if (navigator.clipboard) { await navigator.clipboard.writeText(text).catch(() => {}); toast('Testo del momento copiato: incollalo dove vuoi.'); }
    else toast('Condivisione non disponibile su questo dispositivo.');
  }));
  feed.querySelectorAll('[data-video-comment]').forEach(btn => btn.addEventListener('click', () => {
    navigateTo({ view: 'feed', catalogMode, modal: null });
    toast('I commenti sono sotto il post, nel feed Home.');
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
  return `<button class="etile" type="button" ${dataAttr}="${escapeHtml(moment.id)}" style="background:${ESPLORA_GRADIENTS[index % ESPLORA_GRADIENTS.length]}">
    <span class="etile-title">${escapeHtml(moment.title || moment.story || '')}</span>
    ${moment.videoId ? '<span class="etile-plays">▶ Video</span>' : ''}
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

// Mappa dei Mestieri dentro Esplora: stessa mappa del mondo e
// stessi segnaposto della funzione nel Menù (dati e regole in
// src/data.js), con ricerca, dettaglio zona e «Scrivi» che apre
// la chat vera.
let esploraMappaSelectedKey = null;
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
    <div class="novita-world" id="esplora-mappa-map">
      <svg class="novita-world-svg" viewBox="${WORLD_MAP_VIEWBOX}" role="img" aria-label="Mappa del mondo con i segnaposto dei lavoratori">
        ${WORLD_MAP_LAND.map(land => `<path class="novita-world-land" data-land="${land.name}" d="${land.d}"></path>`).join('')}
        <g id="esplora-mappa-markers"></g>
      </svg>
      <p class="muted novita-world-note" id="esplora-mappa-note"></p>
    </div>
    <div id="esplora-mappa-detail"></div>
    <div id="esplora-mappa-list"></div>`;
  const listEl = root.querySelector('#esplora-mappa-list');
  const detailEl = root.querySelector('#esplora-mappa-detail');
  const searchEl = root.querySelector('#esplora-mappa-search');
  const markersEl = root.querySelector('#esplora-mappa-markers');
  const noteEl = root.querySelector('#esplora-mappa-note');
  // La casella della mappa parte dalla query condivisa di
  // Esplora (1.4.3): ciò che è stato cercato nella barra in alto
  // o in Persone vale anche qui, con gli stessi campi.
  if (searchEl) searchEl.value = esploraQuery;
  let focusKey = null;
  const personCard = p => `<div class="catalog-item with-avatar"><span class="list-avatar">${avatarInnerHtml(p)}</span><div class="list-avatar-text"><strong>${escapeHtml(p.name)} · ${escapeHtml(p.occupation)}</strong><span>${escapeHtml([p.city, p.country].filter(Boolean).join(', '))}</span>${p.bio ? `<p>${escapeHtml(p.bio)}</p>` : ''}${p.id && p.id !== currentAccountId() ? `<div class="actions"><button class="secondary" type="button" data-chat-open="${escapeHtml(p.id)}" data-chat-name="${escapeHtml(p.name)}">✉️ Scrivi a ${escapeHtml(p.name)}</button></div>` : ''}</div></div>`;
  const draw = () => {
    const found = searchItems(people, searchEl.value || '', PROFILE_SEARCH_FIELDS);
    const markers = worldMapMarkers(found);
    if (esploraMappaSelectedKey && !markers.some(m => m.key === esploraMappaSelectedKey)) esploraMappaSelectedKey = null;
    markersEl.innerHTML = markers.map(m => `
      <g class="novita-map-marker${m.key === esploraMappaSelectedKey ? ' novita-map-marker-selected' : ''}" data-marker-key="${m.key}" tabindex="0" role="button" aria-pressed="${m.key === esploraMappaSelectedKey ? 'true' : 'false'}" aria-label="${escapeHtml(m.label)}: ${escapeHtml(m.names.join(', '))}. Tocca per vedere chi c’è.">
        <circle class="novita-map-marker-hit" cx="${m.x}" cy="${m.y}" r="22"></circle>
        <circle class="novita-map-marker-dot" cx="${m.x}" cy="${m.y}" r="${m.count > 1 ? 13 : 10}"></circle>
        <text x="${m.x}" y="${m.y + 4}" text-anchor="middle">${m.count}</text>
        <title>${escapeHtml(m.label)}: ${escapeHtml(m.names.join(', '))}</title>
      </g>`).join('');
    markersEl.querySelectorAll('.novita-map-marker').forEach(markerEl => {
      const toggle = () => {
        esploraMappaSelectedKey = toggleWorldMapSelection(esploraMappaSelectedKey, markerEl.dataset.markerKey);
        focusKey = markerEl.dataset.markerKey;
        draw();
      };
      markerEl.addEventListener('click', toggle);
      markerEl.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') { event.preventDefault(); toggle(); }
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
    if (focusKey) {
      const toFocus = markersEl.querySelector(`[data-marker-key="${focusKey}"]`);
      focusKey = null;
      if (toFocus) toFocus.focus();
    }
  };
  searchEl.addEventListener('input', () => { syncEsploraQuery(searchEl.value, searchEl); draw(); });
  draw();
}

function applyEsploraTab() {
  document.querySelectorAll('[data-esplora-tab]').forEach(btn => btn.classList.toggle('on', btn.dataset.esploraTab === esploraTab));
  const panes = { grid: $('#esplora-pane-grid'), people: $('#esplora-pane-people'), mappa: $('#esplora-pane-mappa') };
  for (const [key, pane] of Object.entries(panes)) if (pane) pane.hidden = key !== esploraTab;
  if (esploraTab === 'grid') renderEsploraGrid().catch(() => {});
  if (esploraTab === 'people') renderCatalog();
  if (esploraTab === 'mappa') renderEsploraMappa();
}

// --- Profilo: testata social e griglia dei propri contenuti -------
async function renderProfileHeader() {
  const nameEl = $('#profile-display-name');
  if (!nameEl) return;
  const user = accountService.currentUser();
  const name = currentDisplayName();
  nameEl.textContent = name;
  const avatar = $('#profile-avatar');
  if (avatar) paintAvatar(avatar, user || { name });
  const sub = $('#profile-display-sub');
  if (sub) sub.textContent = [currentOccupation(), currentCountry()].filter(Boolean).join(' · ');
  const bio = $('#profile-display-bio');
  if (bio) bio.textContent = user?.bio || state.profile?.bio || '';
  const posts = $('#profile-posts-count');
  if (posts) posts.textContent = String(myMoments().length);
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
  grid.innerHTML = mine.length
    ? mine.map((m, i) => esploraTile(m, i, 'data-profile-open')).join('')
    : '<div class="card">Ancora nessun contenuto tuo: pubblica il primo dal pulsante + qui sotto.</div>';
  grid.querySelectorAll('[data-profile-open]').forEach(btn => btn.addEventListener('click', () => {
    const moment = allMoments().find(m => m.id === btn.dataset.profileOpen);
    navigateTo({ view: moment && moment.videoId ? 'video' : 'feed', catalogMode, modal: null });
  }));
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

async function renderStories() {
  const strip = $('#stories-strip');
  if (!strip) return;
  const mine = (await storyService.listActiveStories()).map(s => ({ ...s, simulated: false }));
  const stories = [...mine, ...simulatedStories()];
  const initials = name => String(name || '?').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
  strip.innerHTML = `
    <button class="story-ring mine" data-story-new="1" aria-label="Crea la tua storia">
      <span class="story-avatar add">＋</span><span class="story-name">La tua storia</span>
    </button>
    ${stories.map(s => `
    <button class="story-ring ${activeStoryId === s.id ? 'active' : ''}" data-story-open="${escapeHtml(s.id)}" aria-label="Storia di ${escapeHtml(s.ownerName)}">
      <span class="story-avatar">${avatarInnerHtml(s)}</span>
      <span class="story-name">${escapeHtml(s.ownerName)}${s.simulated ? ' · sim.' : ''}</span>
    </button>`).join('')}
    <div id="story-viewer" class="story-viewer" hidden></div>`;
  strip.querySelector('[data-story-new]').addEventListener('click', () => navigateTo({ view: 'create', catalogMode, modal: null }));
  strip.querySelectorAll('[data-story-open]').forEach(btn => btn.addEventListener('click', () => openStory(btn.dataset.storyOpen, [...mine, ...simulatedStories()])));
}

async function openStory(storyId, stories) {
  const story = stories.find(s => s.id === storyId);
  const viewer = $('#story-viewer');
  if (!story || !viewer) return;
  activeStoryId = storyId;
  let viewCount;
  if (story.simulated) {
    viewCount = story.views.length;
  } else {
    const result = await storyService.viewStory(storyId, currentAccountId());
    viewCount = result.ok ? result.viewCount : storyService.storyViewCount(story);
  }
  const url = story.simulated ? null : storyService.storyUrl(story);
  const expires = story.expiresAt ? new Date(story.expiresAt) : null;
  viewer.hidden = false;
  viewer.innerHTML = `
    ${url
      ? (story.mediaType === 'foto'
        ? `<img src="${escapeHtml(url)}" alt="Foto della storia di ${escapeHtml(story.ownerName)}">`
        : `<video controls autoplay playsinline src="${escapeHtml(url)}"></video>`)
      : `<div class="video-sim story-sim"><span class="simulated">${story.simulated ? 'Storia simulata' : 'Anteprima non disponibile in questa sessione'}</span><div><h3>${escapeHtml(story.caption || '')}</h3></div></div>`}
    <div class="story-meta">
      <strong>${escapeHtml(story.ownerName)} · ${escapeHtml(story.occupation || '')}</strong>
      <span>👁 ${viewCount} visualizzazioni${expires ? ` · sparisce alle ${expires.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })} del ${expires.toLocaleDateString('it-IT')}` : ''}</span>
      ${story.caption ? `<p>${escapeHtml(story.caption)}</p>` : ''}
      <button class="secondary" data-story-close="1">Chiudi storia</button>
      ${story.simulated ? '' : `<button class="secondary" data-story-delete="${escapeHtml(story.id)}">Elimina storia</button>`}
    </div>`;
  viewer.querySelector('[data-story-close]').addEventListener('click', () => { activeStoryId = null; renderStories(); });
  viewer.querySelector('[data-story-delete]')?.addEventListener('click', async () => {
    await storyService.removeStory(storyId); activeStoryId = null; renderStories(); toast('Storia eliminata.');
  });
  renderStoriesSelection(storyId);
}

function renderStoriesSelection(storyId) {
  document.querySelectorAll('#stories-strip [data-story-open]').forEach(btn => btn.classList.toggle('active', btn.dataset.storyOpen === storyId));
}

function renderAccount() {
  const area = $('#account-area');
  if (!area) return;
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
    <div class="actions">
      <button class="secondary" type="button" id="account-logout">${t('account.logout')}</button>
      <button class="danger-button" type="button" id="account-delete">${t('account.delete')}</button>
    </div>`;
  $('#account-profile-form').addEventListener('submit', async event => {
    event.preventDefault();
    const patch = Object.fromEntries(new FormData(event.currentTarget));
    const result = await accountService.updateProfile(patch);
    $('#account-error').textContent = result.errors.join(' ');
    if (!result.ok) return;
    state.profile = { ...state.profile, name: result.user.name, occupation: result.user.occupation, country: result.user.country };
    saveState(); renderAll(); toast(t('account.saved'));
  });
  $('#account-logout').addEventListener('click', async () => { await accountService.logout(); renderAll(); toast(t('account.loggedOut')); });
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
  const badge = $('#notification-badge');
  if (badge) { badge.hidden = unread === 0; badge.textContent = t('notif.new', { count: unread }); }
  const topBadge = $('#topbar-notifications-badge');
  if (topBadge) { topBadge.hidden = unread === 0; topBadge.textContent = unread > 0 ? String(unread) : ''; }
  // Righe stile bozza (allineamento 1.4.5): ogni notifica è una
  // scheda con icona tonda colorata per tipo, testo e ora; le non
  // lette hanno il fondo azzurrissimo del prototipo (#eaf3fd).
  const notifIcon = type => type === 'collega-in-diretta' || String(type).includes('diretta') ? ['🔴', '#d21f3c']
    : String(type).includes('sfida') ? ['⚔️', '#7c3aed']
    : String(type).includes('regalo') || String(type).includes('gift') ? ['🎁', '#f59e0b']
    : String(type).includes('comment') ? ['💬', '#1d6f8e']
    : ['🔔', '#475569'];
  list.innerHTML = notifications.length ? `
    ${notifications.map(n => { const [icon, color] = notifIcon(n.type); return `<div class="notif ${n.read ? '' : 'unreadn'}"><span class="nicon" style="background:${color}">${icon}</span><div class="ntext">${escapeHtml(n.text)}<br><time>${new Date(n.createdAt).toLocaleString(uiLang === 'it' ? 'it-IT' : uiLang)}</time></div></div>`; }).join('')}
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
//   cuori animati anche per le reazioni degli altri, scoperti dal
//   giro di aggiornamento liveSocial.
const liveFilterState = { id: 'nessuno', mode: null };
const liveSocialState = { liveId: null, timer: null, seenReactionIds: new Set(), counts: { totale: 0 } };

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
  try {
    const reactions = await liveService.listLiveReactions(live.id);
    const fresh = reactions.filter(r => !liveSocialState.seenReactionIds.has(r.id));
    for (const r of reactions) liveSocialState.seenReactionIds.add(r.id);
    liveSocialState.counts = liveReactionCounts(reactions);
    updateLiveReactionCounts(panel);
    if (fresh.length) spawnLiveHearts(panel, Math.min(10, fresh.length * 2));
  } catch { /* giro saltato: riprova al prossimo */ }
  renderLiveGuestsBox(panel, live);
}

function spawnLiveHearts(panel, count) {
  const layer = panel.querySelector('#live-hearts-layer');
  if (!layer) return;
  for (const heart of heartBurst(count)) {
    const el = document.createElement('span');
    el.className = 'live-heart';
    el.textContent = '❤️';
    el.style.left = `${heart.left}%`;
    el.style.fontSize = `${heart.size}px`;
    el.style.animationDelay = `${heart.delay}ms`;
    el.style.animationDuration = `${heart.duration}ms`;
    layer.appendChild(el);
    setTimeout(() => el.remove(), heart.delay + heart.duration + 100);
  }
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
  const statusLabel = { invitato: 'invito in attesa', accettato: 'ha accettato', rifiutato: 'ha rifiutato', 'in-onda': '🔴 in onda', uscito: 'è uscito', rimosso: 'rimosso' };
  box.innerHTML = `
    <strong>🎙️ Ospiti in diretta</strong>
    ${live.visibility === 'privata' ? '<p class="muted">🔒 Diretta privata: la vedono solo il conduttore e gli invitati.</p>' : ''}
    ${onAir.length ? `<p>In onda anche: ${onAir.map(g => `<strong>${escapeHtml(g.userName || 'Ospite')}</strong>`).join(', ')}</p>` : '<p class="muted">Nessun ospite in onda: il conduttore può invitare uno spettatore a trasmettere con lui.</p>'}
    ${isHost ? `
      <form class="comment-form" id="live-guest-invite-form">
        <input name="guest" maxlength="120" placeholder="Nome o email dello spettatore da invitare a trasmettere" aria-label="Spettatore da invitare come ospite">
        <button class="secondary" type="submit">Invita come ospite</button>
      </form>
      ${guests.length ? `<div>${guests.map(g => `<p class="comment"><strong>${escapeHtml(g.userName || 'Spettatore')}</strong> — ${statusLabel[g.status] || g.status} ${g.status === 'invitato' || g.status === 'accettato' || g.status === 'in-onda' ? `<button class="secondary" type="button" data-guest-remove="${escapeHtml(g.userId)}">Rimuovi</button>` : ''}</p>`).join('')}</div>` : ''}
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
// dichiarati dal provider in src/live.js): ogni motivo diventa un
// avviso visibile e specifico per l'utente — mai un fallimento
// muto (riscontro di Ivan sulla web da telefono, 1.2.6).
function liveFallbackMessage(reason) {
  switch (reason) {
    case 'permessi-camera-microfono-negati':
      return 'Il video non è partito: telecamera o microfono non autorizzati. Autorizza telecamera e microfono per questo sito nelle impostazioni del browser, poi riprova. La diretta è stata creata, ma senza video.';
    case 'camera-microfono-non-disponibili':
      return 'Il video non è partito: questo browser non dà accesso a telecamera e microfono (la pagina va aperta dal browser del telefono, in HTTPS). La diretta è stata creata, ma senza video.';
    case 'token-mancante':
      return 'Il video non è partito: il generatore di accesso al servizio video non ha risposto. La diretta è stata creata, ma senza video: riprova tra qualche minuto.';
    case 'sdk-non-raggiungibile':
      return 'Il video non è partito: il servizio video non è raggiungibile, controlla la connessione. La diretta è stata creata, ma senza video.';
    case 'agora-non-configurato':
      return 'Il video non è partito: il servizio video non è configurato. La diretta è stata creata, ma senza video.';
    default:
      return 'Il video non è partito: la connessione al servizio video non è riuscita. La diretta è stata creata, ma senza video: riprova.';
  }
}

async function renderLive() {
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
  const me = currentAccountId();
  const followers = (await liveService.listFollowers(me)).length;
  // Solo le dirette VISIBILI a me (1.4.2): le private degli altri,
  // dove non sono invitato, qui non esistono nemmeno.
  const active = await liveService.listLivesFor(me, 'in-diretta');
  const mine = active.find(l => l.hostId === me) || active[0];
  if (!mine) {
    stopLiveShopPolling();
    stopLiveCaptionPolling();
    stopLiveSocialPolling();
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
  panel.innerHTML = `
    <div class="card">
      <p><span class="live-badge">${mine.streamMode === 'agora' ? t('live.badge') : t('live.badgeSim')}</span></p>
      <h3>${escapeHtml(mine.title)}</h3>
      <p class="muted">${escapeHtml(mine.hostName)} · ${escapeHtml(mine.occupation)} · ${escapeHtml(mine.country)} · ${t('live.startedAt', { time: new Date(mine.startedAt).toLocaleTimeString(uiLang === 'it' ? 'it-IT' : uiLang) })}</p>
      <div class="live-stage-wrap">
        <div id="live-video-stage" class="live-video-stage"></div>
        <div id="live-stage-overlay" class="live-stage-overlay" aria-hidden="true"></div>
        <div id="live-hearts-layer" class="live-hearts-layer" aria-hidden="true"></div>
      </div>
      <div class="live-filters" role="group" aria-label="Filtri video della diretta">
        <strong>Filtri video:</strong>
        ${isHost ? `
        ${LIVE_VIDEO_FILTERS.map(f => `<button type="button" class="chip" data-live-filter="${f.id}">${escapeHtml(f.name)}</button>`).join('')}
        <p class="muted" id="live-filter-note">${liveFilterState.mode === 'flusso' ? 'Filtro attivo DENTRO il video che gli spettatori ricevono.' : 'Il filtro scelto entra nel video che gli spettatori ricevono (traccia filtrata); se il servizio video non la sostiene, resta sull’anteprima e viene dichiarato.'}</p>
        ` : `<p class="muted">Filtro del conduttore: <strong>${escapeHtml(liveVideoFilter(mine.videoFilterId || 'nessuno').name)}</strong>${mine.videoFilterMode === 'flusso' ? ' — è già dentro il video che stai guardando.' : ''}</p>`}
      </div>
      <div class="live-reactions">
        <strong>Reazioni di tutti, condivise in diretta:</strong>
        <div class="actions">
          ${LIVE_REACTION_KINDS.map(k => `<button class="secondary" type="button" data-live-reaction="${k.id}">${k.icon} ${escapeHtml(k.name)} <span data-reaction-count="${k.id}">${liveSocialState.counts[k.id] || 0}</span></button>`).join('')}
        </div>
        <span class="muted">Totale reazioni: <span id="live-reaction-total">${liveSocialState.counts.totale || 0}</span> — le vedono il conduttore e tutti gli spettatori: ogni tocco viaggia sul canale della diretta.</span>
      </div>
      <div class="live-guests" id="live-guests-box"></div>
      <div class="live-gifts">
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
          <p class="coin-pack-note" id="coin-pack-note" role="alert"></p>
        </details>
      </div>
      <div class="comments">
        <strong>${t('live.comments')}</strong>
        ${comments.map(c => `<p class="comment"><strong>${escapeHtml(c.authorName || 'Collega')}:</strong> ${escapeHtml(c.text)}</p>`).join('') || `<p class="muted">${t('live.noComments')}</p>`}
        <form class="comment-form" id="live-comment-form">
          <input name="comment" maxlength="1000" placeholder="${t('live.commentPh')}" aria-label="Commento alla diretta">
          <button class="secondary" type="submit">${t('common.send')}</button>
        </form>
      </div>
      <div class="comments">
        <strong>${t('live.captions')}</strong>
        ${isHost ? `<label>${t('live.hostLang')} <select id="live-caption-host-lang">${novitaLangOptions(liveCaptionState.hostLang)}</select></label>
        <div class="actions"><button class="secondary" type="button" id="live-caption-toggle">${liveCaptionState.active ? t('live.captionOff') : t('live.captionOn')}</button></div>
        <p class="muted">${t('live.captionsHelp')}</p>` : ''}
        <label>${t('live.viewerLang')} <select id="live-caption-viewer-lang">${novitaLangOptions(liveCaptionState.viewerLang)}</select></label>
        <div id="live-captions-box"><p class="muted">${t('live.captionsWaiting')}</p></div>
      </div>
      ${isHost ? `<div class="actions"><button class="danger-button" type="button" id="live-end">${t('live.end')}</button></div>` : ''}
    </div>`;
  panel.querySelector('#live-comment-form').addEventListener('submit', async event => {
    event.preventDefault();
    const text = String(new FormData(event.currentTarget).get('comment') || '').trim();
    if (!text) return;
    const result = await liveService.addLiveComment(mine.id, { fromId: me, authorName: currentDisplayName(), text });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    renderLive();
  });
  // Riquadro video: anteprima della telecamera di chi trasmette
  // (conduttore o ospite in onda: il provider Agora la aggancia
  // qui) e filtro corrente applicato.
  const stageEl = panel.querySelector('#live-video-stage');
  const meOnAirAsGuest = (mine.guestInvites || []).some(g => String(g.userId) === me && g.status === 'in-onda');
  if (stageEl && (isHost || meOnAirAsGuest)) liveService.playLocalPreview(stageEl);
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
  // Reazioni CONDIVISE (1.4.2): ogni tocco scrive un evento sul
  // canale dati della diretta; il contatore è la somma degli
  // eventi di tutti e si aggiorna per tutti (giro sociale).
  panel.querySelectorAll('[data-live-reaction]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await liveService.addLiveReaction(mine.id, { fromId: me, authorName: currentDisplayName(), kind: btn.dataset.liveReaction });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    spawnLiveHearts(panel, 6);
    refreshLiveSocial();
  }));
  renderLiveGuestsBox(panel, mine);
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
  panel.querySelectorAll('[data-coin-pack]').forEach(btn => btn.addEventListener('click', async () => {
    // Esito SEMPRE visibile nel riquadro dei pacchetti (non solo un
    // toast che sparisce): oggi gli acquisti non sono attivi e il
    // pulsante deve dirlo chiaro, senza accreditare nulla e senza
    // errori silenziosi — riscontro di Ivan, 1.2.6.
    const noteEl = panel.querySelector('#coin-pack-note');
    const showPackNote = message => { if (noteEl) noteEl.textContent = message; toast(message); };
    try {
      const purchase = await giftService.purchaseCoins(btn.dataset.coinPack);
      if (!purchase.ok) { showPackNote(purchase.errors.join(' ')); return; }
      const credited = await giftService.creditPurchasedPack(me, purchase.pack.productId, purchase.purchaseToken);
      showPackNote(credited.ok ? `Monete accreditate: saldo ${credited.balance}.` : credited.errors.join(' '));
      if (credited.ok) {
        // Acquisto consumabile: si consuma il token SOLO dopo
        // l'accredito riuscito, così il pacchetto si può ricomprare
        // e un accredito fallito non brucia l'acquisto.
        try { await globalThis.ManiPlayBilling?.finalize?.(purchase.purchaseToken); } catch { /* consumo rimandato al prossimo avvio */ }
        refreshGiftUi().catch(() => {});
      }
    } catch (error) {
      showPackNote(`Acquisto non riuscito: riprova. Dettaglio tecnico: ${error?.message || error}`);
    }
  }));
  panel.querySelector('#live-end')?.addEventListener('click', async () => {
    stopHostCaptions();
    stopLiveCaptionPolling();
    await liveService.endLive(mine.id);
    renderLive(); toast(t('live.ended'));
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
    ? [renderStats, renderStories, renderVetrina, renderFeed, renderLiveStrip, renderCatalog, renderProfile, renderProfileHeader, renderProfileGrid, renderProfileGifts, renderAccount, renderNotifications, renderLive, renderNovita, updateMessagesBadge, updateTopbar, renderShopSection, renderOrders]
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
const messagesUi = { openId: null, timer: null };
const callUi = { callId: null, provider: null, muted: false, cameraOff: false, timer: null, joined: false, incomingId: null, mode: 'singolo', groupIncomingId: null, gridUids: new Set(), providerUnsubs: [], currentNames: {} };
let presenceTimer = null;

function stopMessagesPolling() {
  if (messagesUi.timer) { clearInterval(messagesUi.timer); messagesUi.timer = null; }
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
  const photoById = new Map();
  if (typeof accountService.listProfiles === 'function') {
    try { for (const p of await accountService.listProfiles()) photoById.set(String(p.id), p.photoURL || ''); } catch { /* elenco senza foto */ }
  }
  const groupCard = `<div class="card"><strong>👥 Videochiamata di gruppo</strong><p class="muted">Parla in video con più persone insieme, in una griglia: scegli almeno due persone dalle tue conversazioni. Ognuno può entrare e uscire quando vuole; la chiamata finisce quando escono tutti. Gli invitati ricevono la notifica push anche con l'app chiusa; con l'app aperta vedono subito l'invito qui.</p><div class="actions"><button class="primary" type="button" data-group-call-start>📹 Avvia una videochiamata di gruppo</button></div></div>`;
  if (!conversations.length) {
    root.innerHTML = groupCard + '<div class="card"><strong>Nessuna conversazione ancora.</strong><p class="muted">Primo passo: vai su «Persone» o sulla mappa dei mestieri e tocca «✉️ Scrivi» vicino al nome di una persona.</p></div>';
    bindGroupCallStart(root, []);
    return;
  }
  root.innerHTML = groupCard + `<div class="catalog-list">${conversations.map(conv => {
    const otherId = chatOtherParticipant(conv, me.id);
    const otherName = (conv.names && conv.names[otherId]) || 'Persona';
    const unread = chatUnreadFor(conv, me.id);
    return `<div class="catalog-item with-avatar"><span class="list-avatar">${avatarInnerHtml({ name: otherName, photoURL: photoById.get(String(otherId)) || '' })}</span><div class="list-avatar-text"><strong>${escapeHtml(otherName)}</strong><span>${escapeHtml(conv.lastMessageText || 'Nessun messaggio ancora')}</span>${unread ? `<span class="nav-badge">${unread} non lett${unread === 1 ? 'o' : 'i'}</span>` : ''}<div class="actions"><button class="primary" type="button" data-conv-open="${escapeHtml(conv.id)}">Apri la conversazione con ${escapeHtml(otherName)}</button></div></div></div>`;
  }).join('')}</div>`;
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
  chatAudio = { recorder: null, stream: null, chunks: [], timer: null, startedAt: 0 };
}

function chatMediaHtml(m) {
  if (!m || !m.mediaUrl) return '';
  const url = escapeHtml(m.mediaUrl);
  if (m.mediaType === 'foto') return `<img class="chat-media" src="${url}" alt="Foto inviata in questa conversazione" loading="lazy">`;
  if (m.mediaType === 'video') return `<video class="chat-media" src="${url}" controls preload="metadata" playsinline></video>`;
  if (m.mediaType === 'audio') return `<audio class="chat-audio" src="${url}" controls preload="metadata"></audio>`;
  return '';
}

async function renderConversationThread(root, me) {
  stopChatAudioTracks();
  const conv = await chatService.getConversation(messagesUi.openId).catch(() => null);
  if (!conv) { messagesUi.openId = null; return renderMessages(); }
  const otherId = chatOtherParticipant(conv, me.id);
  const otherName = (conv.names && conv.names[otherId]) || 'Persona';
  await chatService.markConversationRead(conv.id, me.id).catch(() => {});
  updateMessagesBadge();
  const messages = await chatService.listMessages(conv.id).catch(() => []);
  root.innerHTML = `
    <div class="card chat-thread">
      <div class="actions">
        <button class="secondary" type="button" data-conv-back>⬅ Torna a tutte le conversazioni</button>
        <button class="primary" type="button" data-call-start>📹 Videochiama ${escapeHtml(otherName)}</button>
        <button class="secondary" type="button" data-group-call-thread>👥 Videochiamata di gruppo con ${escapeHtml(otherName)} e altri</button>
      </div>
      <h3>Conversazione con ${escapeHtml(otherName)}</h3>
      <div class="chat-messages" data-chat-messages>
        ${messages.length ? messages.map(m => `<div class="chat-bubble${String(m.senderId) === String(me.id) ? ' mine' : ''}">${chatMediaHtml(m)}${m.text ? `<p>${escapeHtml(m.text)}</p>` : ''}<span>${escapeHtml(m.senderName || '')}</span></div>`).join('') : '<p class="muted">Nessun messaggio ancora: scrivi tu il primo messaggio qui sotto.</p>'}
      </div>
      <form id="chat-form" class="form">
        <label><span>Scrivi un messaggio a ${escapeHtml(otherName)}</span>
          <input name="text" type="text" maxlength="1000" autocomplete="off" placeholder="Scrivi qui il messaggio…">
        </label>
        <div class="actions">
          <button class="secondary" type="button" data-chat-attach>📷 Allega foto o video</button>
          <button class="secondary" type="button" data-chat-record>🎤 Registra un vocale</button>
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
        <button class="primary arcade-big-btn" type="submit">Invia il messaggio</button>
      </form>
    </div>`;
  root.querySelector('[data-conv-back]').addEventListener('click', () => { messagesUi.openId = null; stopMessagesPolling(); renderMessages(); });
  root.querySelector('[data-call-start]').addEventListener('click', () => startVideoCall({ id: otherId, name: otherName }));
  root.querySelector('[data-group-call-thread]')?.addEventListener('click', async () => {
    if (callUi.callId) { toast('Hai già una chiamata aperta: chiudila prima di iniziarne un’altra.'); return; }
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
  form.querySelector('[data-chat-attach]').addEventListener('click', () => { showChatError(''); fileInput.click(); });
  fileInput.addEventListener('change', () => {
    const file = fileInput.files && fileInput.files[0];
    fileInput.value = '';
    if (!file) return;
    const mediaType = file.type.startsWith('video/') ? 'video' : (file.type.startsWith('image/') ? 'foto' : '');
    if (!mediaType) { showChatError('Questo file non è una foto né un video: scegli un’immagine o un video dalla galleria.'); return; }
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
      showChatError('Questo dispositivo non può registrare vocali dall’app: usa la scrittura oppure allega un file.');
      return;
    }
    let stream = null;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch { showChatError('Microfono non disponibile: controlla il permesso del microfono per l’app e riprova.'); return; }
    const mime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'].find(t => { try { return MediaRecorder.isTypeSupported(t); } catch { return false; } }) || '';
    let recorder = null;
    try { recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream); }
    catch { for (const track of stream.getTracks()) track.stop(); showChatError('Registrazione non riuscita su questo dispositivo: riprova.'); return; }
    chatAudio = { recorder, stream, chunks: [], timer: null, startedAt: Date.now() };
    recorder.addEventListener('dataavailable', event => { if (event.data && event.data.size) chatAudio.chunks.push(event.data); });
    recorder.start();
    recBox.hidden = false;
    recordBtn.disabled = true;
    recTime.textContent = '0:00';
    chatAudio.timer = setInterval(() => {
      const elapsed = Date.now() - chatAudio.startedAt;
      recTime.textContent = fmtRecTime(elapsed);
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
    recorder.addEventListener('stop', () => {
      const ext = type.includes('mp4') ? 'm4a' : (type.includes('ogg') ? 'ogg' : 'webm');
      const file = new File([new Blob(chunks, { type })], `vocale-${Date.now()}.${ext}`, { type });
      stopChatAudioTracks();
      if (form.isConnected) sendChatMedia(file, 'audio');
    }, { once: true });
    try { recorder.stop(); } catch { stopChatAudioTracks(); }
    recBox.hidden = true;
    recordBtn.disabled = false;
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const input = form.querySelector('[name="text"]');
    const result = await chatService.sendMessage(conv.id, me, input.value);
    if (!result.ok) {
      showChatError(result.errors.join(' '));
      return;
    }
    input.value = '';
    renderConversationThread(root, me);
  });
  const scroller = root.querySelector('[data-chat-messages]');
  if (scroller) scroller.scrollTop = scroller.scrollHeight;
  stopMessagesPolling();
  messagesUi.timer = setInterval(async () => {
    if (currentView !== 'messages' || !messagesUi.openId) { stopMessagesPolling(); return; }
    if (chatAudio.recorder) return; // registrazione in corso: non ridisegnare
    const input = root.querySelector('#chat-form [name="text"]');
    if (input && document.activeElement === input && input.value) return; // non disturbare chi sta scrivendo
    const fresh = await chatService.listMessages(conv.id).catch(() => null);
    if (fresh && fresh.length !== messages.length) renderConversationThread(root, me);
  }, 3000);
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
  const chatBtn = event.target.closest('[data-chat-open]');
  if (chatBtn) { openChatWithPerson({ id: chatBtn.dataset.chatOpen, name: chatBtn.dataset.chatName || 'Persona' }); return; }
  const callBtn = event.target.closest('[data-call-open]');
  if (callBtn) { startVideoCall({ id: callBtn.dataset.callOpen, name: callBtn.dataset.chatName || 'Persona' }); }
});

// --- Videochiamate -------------------------------------------------

function setCallStatus(text) { const el = $('#call-status'); if (el) el.textContent = text; }
function setCallNote(text) { const el = $('#call-note'); if (el) el.textContent = text || ''; }

async function startVideoCall(other) {
  try {
    const me = novitaMe();
    if (callUi.callId) { toast('Hai già una chiamata aperta: chiudila prima di iniziarne un’altra.'); return; }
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
  const muteBtn = $('#call-mute');
  if (muteBtn) muteBtn.textContent = '🔇 Spegni il microfono';
  const camBtn = $('#call-camera');
  if (camBtn) camBtn.textContent = '📷 Spegni la camera';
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
  if (endBtn) endBtn.textContent = isGroup ? '🚪 Esci dalla videochiamata di gruppo' : '📞 Chiudi la chiamata';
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
function refreshGroupStatus(call) {
  const me = novitaMe();
  const joined = groupCallJoined(call);
  const names = joined.map(id => groupCallName(call, id) || 'Persona');
  setCallStatus(joined.length <= 1
    ? 'Sei dentro: in attesa che gli altri entrino nella videochiamata di gruppo…'
    : `In videochiamata di gruppo: ${names.length} persone dentro (${names.join(', ')}).`);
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
    } else if (result?.fallback === 'permessi-camera-microfono-negati') {
      // Permessi negati (1.4.5): il rimedio è nelle Impostazioni del
      // telefono, non un «Motivo tecnico» da leggere a metà.
      setCallStatus('Chiamata aperta, ma il video non è partito.');
      setCallNote(mediaPermissionsDeniedMessage());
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
    if (cell && user.videoTrack) { try { user.videoTrack.play(cell); } catch { /* cella non pronta */ } }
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
    if (cell && user.videoTrack) { try { user.videoTrack.play(cell); } catch { /* già in riproduzione */ } }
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
  if (btn) btn.textContent = callUi.muted ? '🔊 Riattiva il microfono' : '🔇 Spegni il microfono';
}

async function toggleCallCamera() {
  callUi.cameraOff = !callUi.cameraOff;
  if (callUi.provider) await callUi.provider.setLocalVideoEnabled(!callUi.cameraOff);
  const btn = $('#call-camera');
  if (btn) btn.textContent = callUi.cameraOff ? '📷 Accendi la camera' : '📷 Spegni la camera';
}

// Presenza: ogni pochi secondi si controlla se qualcuno sta
// chiamando (la schermata di arrivo compare solo con l'app
// aperta: è il limite dichiarato delle notifiche push assenti).
let badgeTimer = null;

function startPresenceLoops() {
  if (presenceTimer || !isAuthenticated()) return;
  presenceTimer = setInterval(checkIncomingCalls, 4000);
  checkIncomingCalls();
  // Badge non letti (notifiche e messaggi): stesso giro di
  // aggiornamento della presenza — ogni 4 secondi i conteggi si
  // riallineano ai dati veri, e a lettura avvenuta si azzerano.
  refreshShellBadges().catch(() => {});
  if (!badgeTimer) badgeTimer = setInterval(() => { refreshShellBadges().catch(() => {}); }, 4000);
}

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
}

function hideGroupCallInvite() {
  callUi.groupIncomingId = null;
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
$('#call-add')?.addEventListener('click', addPeopleToCall);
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
      catch (error) { console.warn('Novità non caricata:', error); }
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
    shopUi.timer = setInterval(() => { refreshLiveShop(live.id).catch(() => {}); }, 3000);
  }
  refreshLiveShop(live.id).catch(() => {});
}

async function refreshLiveShop(liveId) {
  const panel = $('#live-panel');
  const wrap = panel ? panel.querySelector('#live-shop-root') : null;
  if (!wrap || !isAuthenticated()) return;
  const me = accountService.currentUser();
  if (!me) return;
  const lives = await liveService.listLivesFor(me.id, 'in-diretta').catch(() => []);
  const live = lives.find(l => l.id === liveId);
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
  let items = await novitaService.list(feature.collection);
  if (feature.filterField) {
    items = items.filter(item => (item[feature.filterField] === true) === (feature.filterValue === true));
  }
  panel.innerHTML = `
    ${feature.key === 'sfida-nazioni' ? '<div data-novita-games><p class="muted">Mini-giochi in caricamento…</p></div>' : ''}
    <form class="form novita-form" data-novita-form="${feature.key}">
      ${feature.fields.map(novitaFieldHtml).join('')}
      <p class="error" data-novita-error role="alert"></p>
      <button class="primary" type="submit">Pubblica</button>
    </form>
    <div class="novita-list">
      ${items.map(item => novitaItemHtml(feature, item, me)).join('') || '<p class="muted">Ancora niente qui: sii il primo a pubblicare.</p>'}
    </div>
    ${feature.extraPanel === 'classifica-nazioni' ? '<div data-novita-nations><p class="muted">Classifica delle Nazioni in caricamento…</p></div>' : ''}`;

  if (feature.key === 'sfida-nazioni') {
    const gamesSlot = panel.querySelector('[data-novita-games]');
    if (gamesSlot) renderNovitaGames(gamesSlot);
  }

  if (feature.extraPanel === 'classifica-nazioni') {
    const nations = await novitaService.nationLeaderboard();
    const slot = panel.querySelector('[data-novita-nations]');
    if (slot) {
      slot.innerHTML = `<h4>Classifica delle Nazioni</h4>${nations.length
        ? `<ol class="novita-rank">${nations.map((n, i) => `<li><strong>${i + 1}. ${escapeHtml(n.country)}</strong> — ${n.points} punti (${n.challenges} sfide, ${n.participants} partecipanti)</li>`).join('')}</ol>`
        : '<p class="muted">Nessuna sfida ancora: la classifica nasce dalle sfide lanciate.</p>'}`;
    }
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
  const personCard = p => `<div class="catalog-item with-avatar"><span class="list-avatar">${avatarInnerHtml(p)}</span><div class="list-avatar-text"><strong>${escapeHtml(p.name)} · ${escapeHtml(p.occupation)}</strong><span>${escapeHtml([p.city, p.country].filter(Boolean).join(', '))}</span>${p.bio ? `<p>${escapeHtml(p.bio)}</p>` : ''}${p.id && p.id !== currentAccountId() ? `<div class="actions"><button class="secondary" type="button" data-chat-open="${escapeHtml(p.id)}" data-chat-name="${escapeHtml(p.name)}">✉️ Scrivi a ${escapeHtml(p.name)}</button></div>` : ''}</div></div>`;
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
  const result = await novitaService.recordGameResult({ userId: me.id, userName: me.name, occupation: me.occupation, game: def.id, score: engine.score });
  const note = area.querySelector('[data-game-result]');
  if (note) {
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
      const closed = await novitaService.completeGameChallenge(challengeId, { opponentId: me.id, opponentScore: engine.score });
      if (closed.ok && note) {
        const outcome = gameChallengeOutcome(closed.item, me.id);
        const text = outcome === 'vinta' ? '🏆 Sfida chiusa: hai vinto tu!' : outcome === 'persa' ? 'Sfida chiusa: ha vinto l’altra persona.' : 'Sfida chiusa: pareggio.';
        note.innerHTML += `<br><strong>${text}</strong> L'esito resta in «Le tue sfide».`;
      } else if (!closed.ok && note) {
        note.innerHTML += `<br>Sfida non chiusa: ${escapeHtml(closed.errors.join(' '))}`;
      }
      const slot = area.closest('[data-novita-games]');
      if (slot) renderGameChallenges(slot);
    } catch { /* la partita resta registrata anche se la sfida non si chiude */ }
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
  let challenges = [];
  try { challenges = await novitaService.gameChallengesFor(me.id); } catch { challenges = []; }
  const defName = id => gameDef(id)?.name || id;
  const rowHtml = c => {
    const mine = String(c.challengerId) === String(me.id);
    const outcome = gameChallengeOutcome(c, me.id);
    const outcomeText = outcome === 'vinta' ? '🏆 Hai vinto tu' : outcome === 'persa' ? 'Hai perso' : outcome === 'pari' ? 'Pareggio' : '';
    const stateText = c.status === 'completata'
      ? `Completata — tu ${mine ? c.challengerScore : c.opponentScore} · ${mine ? c.opponentName : c.challengerName} ${mine ? c.opponentScore : c.challengerScore} — <strong>${outcomeText}</strong>`
      : mine ? `In attesa: ${escapeHtml(c.opponentName)} deve ancora giocare.` : 'In attesa: tocca a te giocare!';
    return `<div class="catalog-item"><strong>${mine ? '⚔️ Hai sfidato' : '⚔️ Ti ha sfidato'} ${escapeHtml(mine ? c.opponentName : c.challengerName)}</strong><span>${escapeHtml(defName(c.game))}${c.trade ? ` · mestiere ${escapeHtml(c.trade)}` : ''} — ${stateText}</span>${!mine && c.status === 'in-attesa' ? `<div class="actions"><button class="primary" type="button" data-challenge-play="${escapeHtml(c.id)}">▶ Gioca questa sfida</button></div>` : ''}</div>`;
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
}

async function openGameChallengePicker(gameId, slot) {
  const box = slot.querySelector(`[id="game-challenge-${gameId}"]`);
  if (!box) return;
  const def = gameDef(gameId);
  const me = novitaMe();
  box.innerHTML = '<p class="muted">Cerco le persone e il tuo punteggio…</p>';
  const [people, results] = await Promise.all([
    novitaPeople().catch(() => []),
    novitaService.gameResultsFor(me.id).catch(() => [])
  ]);
  const others = people.filter(p => String(p.id) !== String(me.id));
  const myResults = results.filter(r => r.game === gameId);
  const myScore = myResults.length ? Number(myResults[myResults.length - 1].score) || 0 : null;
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
    const result = await novitaService.createGameChallenge({
      challengerId: me.id, challengerName: me.name,
      opponentId: person.id, opponentName: person.name || 'Lavoratore',
      game: gameId,
      trade: (def?.perTrade || def?.arcade) ? (novitaGameState.trade || me.occupation || '') : '',
      challengerScore: myScore
    });
    const note = box.querySelector('[data-challenge-note]');
    if (result.ok) {
      box.innerHTML = `<p>✅ Sfida inviata a <strong>${escapeHtml(person.name || 'Lavoratore')}</strong>: la trova in «Le tue sfide» e può giocare quando vuole. L'esito comparirà qui appena avrà giocato.</p>`;
      renderGameChallenges(slot);
    } else if (note) {
      note.textContent = `Sfida non inviata: ${result.errors.join(' ')}`;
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
  const form = target === 'story' ? $('#story-form') : $('#moment-form');
  if (form) setTimeout(() => form.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
}));

// Scorciatoie del Menù «Tutte le funzioni».
document.querySelectorAll('[data-menu-go]').forEach(btn => btn.addEventListener('click', () => {
  const target = btn.dataset.menuGo;
  if (target === 'games') { openNovitaFeature('sfida-nazioni'); return; }
  if (target === 'ai') { openAiPanel(); return; }
  if (target === 'crediti') { navigateTo({ view: 'crediti', catalogMode, modal: null }); return; }
  navigateTo({ view: 'profile', catalogMode, modal: null });
  const anchor = target === 'shop' ? $('#shop-card') : target === 'orders' ? $('#orders-root') : $('#account-card');
  if (anchor) setTimeout(() => anchor.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
}));

// Foto profilo: l'avatar nella testata e la voce «Cambia foto
// profilo» nella scheda account aprono la scelta del file
// (galleria o fotocamera: capture non forzato).
$('#profile-avatar-btn')?.addEventListener('click', () => $('#profile-photo-input')?.click());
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
$('#feed-search').addEventListener('input', renderFeed);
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
  if (trackId && !preview.hidden) previewMusicHandle = attachMusicToVideo(preview, audio, trackId);
  // Info del brano scelto: SOLO titolo e artista (release 1.4.5).
  // Attribuzioni e licenze NON stanno più qui: sono tutte insieme
  // nella pagina «Crediti musicali» (Menù → Crediti musicali), così
  // chi sceglie un brano vede un elenco pulito e gli obblighi di
  // licenza restano rispettati nella loro pagina.
  const creditEl = $('#music-selected-credit');
  if (creditEl) {
    const track = trackId ? musicTrackById(trackId) : null;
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
  // Pagina «Crediti musicali»: le attribuzioni complete di tutto
  // il catalogo, una riga per brano, SOLO in quella pagina.
  const creditsList = $('#music-credits-list');
  if (creditsList) creditsList.innerHTML = musicCredits().map(line => `<p class="comment">${escapeHtml(line)}</p>`).join('');
}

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
  const moment = createMoment({ ...input, ownerId: currentAccountId(), ownerPhotoURL: currentUserPhotoURL(), photoUrl });
  if (selectedVideoFile && videoObjectUrl) {
    const registered = await mediaService.registerVideo(
      { title: input.title, ownerId: currentAccountId(), ownerName: input.name, occupation, country: input.country, hashtags: moment.hashtags, musicTrackId: String(data.musicTrackId || '') },
      { type: selectedVideoFile.type, size: selectedVideoFile.size }
    );
    if (registered.ok) {
      await mediaService.attachLocalBlob(registered.item.id, videoObjectUrl);
      moment.videoId = registered.item.id;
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
  $('#moment-form').reset(); $('#profile-form').reset(); $('#feed-search').value = ''; $('#people-search').value = '';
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
      isSaleLive: data.saleLive === 'on' && isSellerProfile(accountService.currentUser() || {})
    });
    if (!result.ok) { errorEl.textContent = result.errors.join(' '); return; }
    form.reset();
    renderLive();
    if (result.streamMode === 'agora') {
      toast('Diretta avviata: sei in onda.');
    } else if (result.streamFallback) {
      errorEl.textContent = liveFallbackMessage(result.streamFallback);
      toast('Diretta creata, ma il video non è partito: leggi l’avviso nel modulo.');
    } else {
      toast(result.notificationsSent
        ? `Diretta avviata: notifica inviata a ${result.notificationsSent} seguaci.`
        : 'Diretta avviata.');
    }
  } catch (error) {
    errorEl.textContent = `La diretta non è partita: riprova. Dettaglio tecnico: ${error?.message || error}`;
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
});

$('#story-form').addEventListener('submit', async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  if (!selectedStoryFile) { $('#story-error').textContent = 'Scegli prima una foto o un video breve.'; return; }
  const mediaType = selectedStoryFile.type.startsWith('image/') ? 'foto' : 'video';
  const result = await storyService.createStory(
    { ownerId: currentAccountId(), ownerName: currentDisplayName(), ownerPhotoURL: currentUserPhotoURL(), occupation: currentOccupation(), country: currentCountry(), mediaType, caption: data.caption },
    { type: selectedStoryFile.type, size: selectedStoryFile.size, durationSec: selectedStoryDuration ?? undefined }
  );
  $('#story-error').textContent = result.errors.join(' ');
  if (!result.ok) return;
  const url = storyObjectUrls.get('pending');
  if (url) { await storyService.attachLocalBlob(result.item.id, url); storyObjectUrls.delete('pending'); }
  // Caricamento REALE del file della storia (release 1.4.2, buco
  // chiuso dal controllo A-Z): senza uploadStory la scheda restava
  // con remoteUrl null e foto/video solo su questo dispositivo;
  // ora la scheda nell'archivio condiviso porta l'URL remoto e le
  // storie degli altri iscritti si vedono davvero.
  const storyUploaded = await storyService.uploadStory(result.item.id, selectedStoryFile).catch(() => null);
  selectedStoryFile = null; selectedStoryDuration = null;
  event.currentTarget.reset();
  $('#story-preview-img').hidden = true; $('#story-preview-video').hidden = true;
  renderAll();
  navigateTo({ view: 'feed', catalogMode, modal: null });
  toast(storyUploaded?.ok
    ? 'Storia pubblicata: sparirà tra 24 ore.'
    : 'Storia salvata su questo dispositivo: caricamento online non riuscito, gli altri iscritti non la vedranno.');
});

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
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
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
// Fine della valutazione dello script: la finestra di avvio si
// chiude e il riquadro Diagnostica mostra ciò che ha raccolto
// (resta vuoto e nascosto se l'avvio è andato liscio).
bootWindowOpen = false;
renderBootDiagnostics();
