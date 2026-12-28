import { COUNTRIES, EXAMPLE_PROFILES, OCCUPATIONS, SAFETY_RULES, TRADE_JOKES, VETRINA_CARRELLATA, VETRINA_VIDEOS, WORLD_MAP_LAND, WORLD_MAP_VIEWBOX, worldMapMarkers } from './data.js';
import { addComment, blockProfile, complimentiCount, createMoment, createNavigation, deleteComment, deleteMoment, normalize, popNavigation, pushNavigation, reportContent, sanitizeState, searchItems, toggleComplimenti, togglePasswordVisibility, toggleReaction, validateMoment, visibleProfiles } from './core.js';
import { ACCOUNT_STORAGE_KEY, createAccountService } from './account.js';
import { createDataStore } from './store.js';
import { createCloudinaryMediaStorage, createMediaService, createStoryService, isExternalMediaConfigured } from './media.js';
import { COIN_PACKS, GIFT_CATALOG, LIVE_VIDEO_FILTERS, createGiftService, createAgoraStreamingProvider, createLiveService, heartBurst, liveVideoFilter } from './live.js';
import { FIREBASE_CONFIG, isFirebaseConfigured } from './firebase-config.js';
import { createBackendServices } from './firebase.js';
import { ATTREZZI_BANK, ATTREZZO_QUIZ_BANK, FASI_BANK, GAME_DEFS, NOVITA_FEATURES, NOVITA_GROUPS, QUIZ_LAMPO_BANK, QUIZ_MESTIERI_BANK, SICUREZZA_BANK, createChoiceGame, createMemoryGame, createNovitaService, createOrderGame, createTimedQuiz, createTrueFalseGame, fetchWeather, gameDef, medalTier, novitaFeature } from './novita.js';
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
let reportTarget = null;
let videoObjectUrl = null;
let currentView = 'feed';
let navigationStack = createNavigation('feed');
let applyingHistory = false;

const $ = selector => document.querySelector(selector);
const escapeHtml = value => String(value ?? '').replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));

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
let liveService = createLiveService(localDataStore, createAgoraStreamingProvider());
let novitaService = createNovitaService(localDataStore);
let giftService = createGiftService(localDataStore);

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
function isCloudActive() { return backendMode === 'firebase'; }
function demoContentVisible() { return backendMode === 'locale'; }

function updateBackendUi() {
  const badge = document.querySelector('#mode-badge');
  if (badge) {
    badge.textContent = backendMode === 'firebase' ? 'Cloud attivo'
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

async function bootBackend() {
  if (!isFirebaseConfigured(FIREBASE_CONFIG)) {
    backendMode = 'locale';
    updateBackendUi();
    return;
  }
  backendMode = 'connecting';
  backendErrorDetail = '';
  updateBackendUi();
  let backend = null;
  // probe: true = «Cloud attivo» SOLO dopo che una chiamata vera a
  // Firestore è riuscita, non basta l'inizializzazione dell'SDK
  // (regola fissata dopo il blocco registrazioni del 2026-12-28).
  try { backend = await createBackendServices({ config: FIREBASE_CONFIG, probe: true }); }
  catch { backend = null; }
  cloudBackend = backend;
  if (backend && backend.mode === 'firebase') {
    backendMode = 'firebase';
    accountService = backend.accountService;
    mediaService = backend.mediaService;
    storyService = backend.storyService;
    liveService = backend.liveService;
    novitaService = createNovitaService(backend.dataStore);
    giftService = createGiftService(backend.dataStore);
    // Ripristino sessione: quando Firebase segnala il login (anche
    // quello recuperato al riavvio dell'app), la schermata si
    // aggiorna da sola invece di restare ferma sull'accesso.
    if (typeof accountService.onSessionChange === 'function') {
      accountService.onSessionChange(() => { renderAll(); });
    }
  } else {
    backendMode = 'error';
    backendErrorDetail = (backend && (backend.probeError || backend.fallback)) || '';
  }
  updateBackendUi();
  renderAll();
}
bootBackend();
let selectedVideoFile = null;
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
function allMoments() {
  // I momenti dei profili di esempio esistono SOLO nella demo
  // locale dichiarata: con il cloud attivo (o in attesa di
  // connessione) il feed mostra solo contenuti veri.
  const examples = demoContentVisible()
    ? visibleProfiles(EXAMPLE_PROFILES, state).map(p => ({...p, title:p.story, localOnly:false}))
    : [];
  return [...state.moments, ...examples]
    .sort((a,b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
}


function currentNavigationEntry() {
  return navigationStack[navigationStack.length - 1] || { view: 'feed', catalogMode: 'people', modal: null };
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
  catalogMode = entry.catalogMode || 'people';
  document.querySelectorAll('.bottom-nav button').forEach(btn => btn.classList.toggle('selected', btn.dataset.view === currentView));
  document.querySelectorAll('.view').forEach(view => view.classList.toggle('active', view.id === `view-${currentView}`));
  document.querySelectorAll('[data-catalog]').forEach(btn => btn.classList.toggle('selected', btn.dataset.catalog === catalogMode));
  const dialog = $('#report-dialog');
  if (entry.modal === 'report' && !dialog.open) dialog.showModal();
  if (!entry.modal && dialog.open) dialog.close();
  if (currentView === 'people') renderCatalog();
  updateBackButton();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function navigateTo(entry, { replace = false } = {}) {
  const nextEntry = {
    view: entry.view || currentView,
    catalogMode: entry.catalogMode || catalogMode,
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

async function renderFeed() {
  const query = $('#feed-search').value;
  const moments = searchItems(allMoments(), query, ['name','occupation','country','city','scene','emotion','title','story']);
  const videos = await mediaService.listVideos();
  $('#feed').innerHTML = moments.length ? moments.map(moment => {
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
          ? `<video controls playsinline preload="metadata" src="${escapeHtml(videoUrl)}"></video><span class="simulated">Video locale</span>`
          : `<div class="video-sim">
        ${moment.simulated ? '<span class="simulated">Profilo e video simulati</span>' : '<span class="simulated">Momento locale</span>'}
        <button class="play" data-play="${escapeHtml(moment.id)}" aria-label="Anteprima momento">▶</button>
        <div><h3>${escapeHtml(moment.title || moment.story)}</h3><p>${escapeHtml(moment.scene)} · ${escapeHtml(moment.emotion)}</p></div>
      </div>`}
        <div class="reel-caption">
          <strong>${escapeHtml(moment.name)} · ${escapeHtml(moment.occupation)}</strong>
          <p>${escapeHtml(moment.title || moment.story)}</p>
        </div>
        <div class="reel-rail">
          <button class="rail-complimenti ${complimented ? 'given' : ''}" data-complimenti="${escapeHtml(moment.id)}" aria-label="Fai i complimenti">👏<span>Complimenti</span><strong>${complimenti}</strong></button>
          <button data-react="${escapeHtml(moment.id)}">${reacted ? '❤️' : '🤍'}<span>Mi emoziona</span><strong>${count}</strong></button>
          <button data-share="${escapeHtml(moment.id)}">↗️<span>Condividi</span></button>
        </div>
      </div>
      <h3>${escapeHtml(moment.name)} · ${escapeHtml(moment.occupation)}</h3>
      <p>${escapeHtml(moment.story)}</p>
      <div class="meta"><span>${escapeHtml(moment.country)}</span>${moment.city ? `<span>${escapeHtml(moment.city)}</span>` : ''}<span>${escapeHtml(moment.emotion)}</span></div>
      <div class="actions">
        <button data-report="${escapeHtml(moment.id)}">Segnala</button>
        ${moment.simulated ? `<button data-block="${escapeHtml(moment.id)}">Blocca profilo</button>` : `<button data-delete-moment="${escapeHtml(moment.id)}">Elimina momento</button>`}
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
  }).join('') : '<div class="card">Nessun momento trovato. Prova un altro mestiere o Paese.</div>';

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
  document.querySelectorAll('[data-delete-moment]').forEach(btn => btn.addEventListener('click', () => {
    if (!confirm('Eliminare questo momento locale?')) return;
    state = deleteMoment(state, btn.dataset.deleteMoment); saveState(); renderAll(); toast('Momento locale eliminato.');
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
    people = searchItems(people, query, ['name','occupation','country','city','scene','emotion']);
    const simulated = demoContentVisible();
    const me = currentAccountId();
    const followStates = new Map();
    for (const p of people) followStates.set(p.id, await liveService.isFollowing(me, p.id));
    html = people.map(p => `<div class="catalog-item"><strong>${escapeHtml(p.name)} · ${escapeHtml(p.occupation)}</strong><span>${[escapeHtml(p.city || ''), escapeHtml(p.country || '')].filter(Boolean).join(', ')}${simulated ? ' · profilo simulato' : ''}</span><p>${escapeHtml(p.story || p.bio || '')}</p><button data-follow="${escapeHtml(p.id)}">${followStates.get(p.id) ? '✓ Seguito · ricevi le notifiche dirette' : 'Segui · avvisami quando va in diretta'}</button> <button data-block="${escapeHtml(p.id)}">Blocca</button></div>`).join('')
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
      <span class="story-avatar">${escapeHtml(initials(s.ownerName))}</span>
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

async function renderNotifications() {
  const list = $('#notifications-list');
  if (!list) return;
  const me = currentAccountId();
  const notifications = await liveService.listNotifications(me);
  const unread = await liveService.unreadNotificationCount(me);
  const badge = $('#notification-badge');
  if (badge) { badge.hidden = unread === 0; badge.textContent = t('notif.new', { count: unread }); }
  list.innerHTML = notifications.length ? `
    ${notifications.map(n => `<p class="comment ${n.read ? '' : 'unread'}">${n.type === 'collega-in-diretta' ? '🔴 ' : ''}${escapeHtml(n.text)} <span class="muted">${new Date(n.createdAt).toLocaleString(uiLang === 'it' ? 'it-IT' : uiLang)}</span></p>`).join('')}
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

// Filtri video e reazioni della diretta (completamento 2026-12-28):
// il filtro scelto (preset in src/live.js) si applica al riquadro
// video su questo schermo; le reazioni sono cuori animati con
// conteggio di sessione, solo animazione e conteggio locale.
const liveFilterState = { id: 'nessuno' };
const liveReactionsState = { liveId: null, count: 0 };

function applyLiveVideoFilter(panel, mine) {
  const preset = liveVideoFilter(liveFilterState.id);
  const stage = panel.querySelector('#live-video-stage');
  if (stage) stage.style.filter = preset.css || '';
  liveService.setVideoFilter(preset.css || '');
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

async function renderLive() {
  const panel = $('#live-panel');
  if (!panel) return;
  const me = currentAccountId();
  const followers = (await liveService.listFollowers(me)).length;
  const active = await liveService.listLives('in-diretta');
  const mine = active.find(l => l.hostId === me) || active[0];
  if (!mine) {
    stopLiveCaptionPolling();
    if (liveCaptionState.active) stopHostCaptions();
    liveCaptionState.liveId = null;
    panel.innerHTML = `<div class="card"><p class="muted">${t('live.none')} ${t('live.followers', { count: followers })}</p></div>`;
    return;
  }
  if (liveCaptionState.liveId !== mine.id) {
    stopLiveCaptionPolling();
    if (liveCaptionState.active) stopHostCaptions();
    liveCaptionState.liveId = mine.id;
    liveCaptionState.cache = new Map();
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
        ${LIVE_VIDEO_FILTERS.map(f => `<button type="button" class="chip" data-live-filter="${f.id}">${escapeHtml(f.name)}</button>`).join('')}
        <p class="muted">Il filtro si applica subito al video su questo schermo (anteprima di chi trasmette e riproduzione di chi guarda da questo dispositivo).</p>
      </div>
      <div class="live-reactions">
        <button class="secondary" type="button" id="live-like">❤️ Mi piace</button>
        <span id="live-like-count">${liveReactionsState.liveId === mine.id ? liveReactionsState.count : 0} ❤️</span>
        <span class="muted">Tocca più volte: ogni tocco è una raffica di cuori.</span>
      </div>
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
          <p class="muted">Gli acquisti passano da Google Play Billing: scheda di pagamento, prezzo finale e ricevuta sono quelli di Google Play.</p>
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
      <div class="actions"><button class="danger-button" type="button" id="live-end">${t('live.end')}</button></div>
    </div>`;
  panel.querySelector('#live-comment-form').addEventListener('submit', async event => {
    event.preventDefault();
    const text = String(new FormData(event.currentTarget).get('comment') || '').trim();
    if (!text) return;
    const result = await liveService.addLiveComment(mine.id, { fromId: me, authorName: currentDisplayName(), text });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    renderLive();
  });
  // Riquadro video: anteprima della telecamera del conduttore (il
  // provider Agora la aggancia qui) e filtro corrente applicato.
  const stageEl = panel.querySelector('#live-video-stage');
  if (stageEl && isHost) liveService.playLocalPreview(stageEl);
  applyLiveVideoFilter(panel, mine);
  panel.querySelectorAll('[data-live-filter]').forEach(chip => chip.addEventListener('click', () => {
    liveFilterState.id = chip.dataset.liveFilter;
    applyLiveVideoFilter(panel, mine);
  }));
  // Reazioni: ogni tocco alza il conteggio e lancia una raffica.
  if (liveReactionsState.liveId !== mine.id) { liveReactionsState.liveId = mine.id; liveReactionsState.count = 0; const c = panel.querySelector('#live-like-count'); if (c) c.textContent = '0 ❤️'; }
  panel.querySelector('#live-like').addEventListener('click', () => {
    liveReactionsState.count += 1;
    const countEl = panel.querySelector('#live-like-count');
    if (countEl) countEl.textContent = `${liveReactionsState.count} ❤️`;
    spawnLiveHearts(panel, 6);
  });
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
    const purchase = await giftService.purchaseCoins(btn.dataset.coinPack);
    if (!purchase.ok) { toast(purchase.errors.join(' ')); return; }
    const credited = await giftService.creditPurchasedPack(me, purchase.pack.productId, purchase.purchaseToken);
    toast(credited.ok ? `Monete accreditate: saldo ${credited.balance}.` : credited.errors.join(' '));
    refreshGiftUi().catch(() => {});
  }));
  panel.querySelector('#live-end').addEventListener('click', async () => {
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
    ? [renderStats, renderStories, renderVetrina, renderFeed, renderCatalog, renderProfile, renderProfileGifts, renderAccount, renderNotifications, renderLive, renderNovita]
    : [renderAccount];
  for (const step of steps) {
    try { await step(); } catch (error) { console.warn('Aggiornamento schermata non riuscito:', error); }
  }
  // Se la sessione è caduta (logout, cancellazione account o dati
  // locali) mentre la schermata visibile è una di contenuti, il
  // cancello la riporta da sola ad accesso/registrazione.
  if (!isAuthenticated() && !PUBLIC_VIEWS.has(currentView)) applyNavigationEntry(currentNavigationEntry());
}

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

async function renderNovita() {
  const root = document.querySelector('#novita-root');
  if (!root) return;
  const active = document.activeElement;
  if (active && root.contains(active) && ['INPUT', 'TEXTAREA', 'SELECT'].includes(active.tagName)) return;
  let html = '';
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
    <div id="novita-mappa-list"></div>`;
  const listEl = panel.querySelector('#novita-mappa-list');
  const searchEl = panel.querySelector('#novita-mappa-search');
  const markersEl = panel.querySelector('#novita-mappa-markers');
  const mapNoteEl = panel.querySelector('#novita-mappa-map-note');
  const draw = () => {
    const q = (searchEl.value || '').toLowerCase();
    const found = people.filter(p => !q || [p.name, p.occupation, p.country, p.city].join(' ').toLowerCase().includes(q));
    // Segnaposto sulla mappa vera: seguono la stessa ricerca
    // dell'elenco (gruppi per città/Paese, con conteggio e nomi).
    const markers = worldMapMarkers(found);
    markersEl.innerHTML = markers.map(m => `
      <g class="novita-map-marker">
        <circle cx="${m.x}" cy="${m.y}" r="${m.count > 1 ? 13 : 10}"></circle>
        <text x="${m.x}" y="${m.y + 4}" text-anchor="middle">${m.count}</text>
        <title>${escapeHtml(m.label)}: ${escapeHtml(m.names.join(', '))}</title>
      </g>`).join('');
    mapNoteEl.textContent = markers.length
      ? `${found.length} lavoratori in ${markers.length} zone del mondo: tocca un segnaposto per vedere chi c’è.`
      : 'Nessun lavoratore da mostrare sulla mappa per questa ricerca.';
    listEl.innerHTML = found.length
      ? found.map(p => `<div class="catalog-item"><strong>${escapeHtml(p.name)} · ${escapeHtml(p.occupation)}</strong><span>${escapeHtml([p.city, p.country].filter(Boolean).join(', '))}</span>${p.bio ? `<p>${escapeHtml(p.bio)}</p>` : ''}</div>`).join('')
      : '<p class="muted">Nessun lavoratore trovato: prova con un altro mestiere o un’altra zona.</p>';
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
const novitaGameState = { gameId: null, engine: null, saved: false, timer: null, secondsLeft: 0, trade: null, profile: null };

// Icone dei 6 giochi generali e dei 4 giochi per mestiere (schede
// colorate della sezione giochi, requisito di qualità di Ivan:
// niente schermate di solo testo).
const GAME_ICONS = {
  'indovina-mestiere': '🕵️', 'quiz-lampo': '⚡', 'memoria-attrezzi': '🃏',
  'vero-o-falso': '🛡️', 'ordine-fasi': '🧩', 'attrezzo-giusto': '🧰',
  'mestiere-attrezzo': '🧰', 'mestiere-quiz': '❓', 'mestiere-sicurezza': '🛡️', 'mestiere-fasi': '🧩'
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
}

function gameCardHtml(def, extra = '') {
  return `
      <div class="card game-card">
        <p class="game-card-head"><span class="game-card-icon" aria-hidden="true">${GAME_ICONS[def.id] || '🎮'}</span> <strong>${escapeHtml(def.name)}</strong></p>
        <p class="muted">${escapeHtml(def.desc)}</p>
        <p class="muted">In palio fino a ${def.maxPoints} punti.</p>
        <div class="actions"><button class="primary" type="button" data-game-start="${def.id}">Gioca</button></div>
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
  const generalDefs = GAME_DEFS.filter(def => !def.perTrade);
  const tradeDefs = GAME_DEFS.filter(def => def.perTrade);
  slot.innerHTML = `
    <h4>🎮 Mini-giochi dei Mestieri</h4>
    <p class="muted">Sei giochi veloci dei mestieri: ogni partita dà punti per la classifica «Lavoratore del mese».</p>
    ${generalDefs.map(def => gameCardHtml(def)).join('')}
    <h4>🏆 Giochi per mestiere</h4>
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
    ${tradeDefs.map(def => gameCardHtml(def)).join('')}`;
  slot.querySelectorAll('[data-game-start]').forEach(btn => btn.addEventListener('click', () => startNovitaGame(btn.dataset.gameStart, slot)));
  const select = slot.querySelector('[data-trade-select]');
  if (select) select.addEventListener('change', () => {
    novitaGameState.trade = select.value;
    if (novitaGameState.gameId && gameDef(novitaGameState.gameId)?.perTrade) {
      stopGameTimer();
      novitaGameState.gameId = null;
      novitaGameState.engine = null;
      novitaGameState.profile = null;
      novitaGameState.saved = false;
    }
    renderNovitaGames(slot);
  });
  if (novitaGameState.gameId) {
    const area = slot.querySelector(`#game-area-${novitaGameState.gameId}`);
    if (area) paintNovitaGame(area);
  }
}

function startNovitaGame(gameId, slot) {
  stopGameTimer();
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
  if (btn.dataset.view === currentView && !$('#report-dialog').open) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  navigateTo({ view: btn.dataset.view, catalogMode, modal: null });
}));
document.querySelectorAll('[data-catalog]').forEach(btn => btn.addEventListener('click', () => {
  if (btn.dataset.catalog === catalogMode) return;
  navigateTo({ view: 'people', catalogMode: btn.dataset.catalog, modal: null });
}));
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
$('#people-search').addEventListener('input', renderCatalog);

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
  toast('Video in anteprima locale: non è stato caricato online.');
});

$('#moment-form').addEventListener('submit', async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const occupation = String(data.otherOccupation || data.occupation || '').trim();
  const country = COUNTRIES.find(c => normalize(c.name) === normalize(data.country));
  const input = {...data, occupation, country: country?.name || data.country, countryCode: country?.code || '', rulesAccepted: data.rulesAccepted === 'on'};
  const errors = validateMoment(input);
  $('#form-error').textContent = errors.join(' ');
  if (errors.length) return;
  const moment = createMoment(input);
  if (selectedVideoFile && videoObjectUrl) {
    const registered = await mediaService.registerVideo(
      { title: input.title, ownerId: currentAccountId(), ownerName: input.name, occupation, country: input.country },
      { type: selectedVideoFile.type, size: selectedVideoFile.size }
    );
    if (registered.ok) {
      await mediaService.attachLocalBlob(registered.item.id, videoObjectUrl);
      moment.videoId = registered.item.id;
      videoObjectUrl = null; // l'URL passa al player del feed: non revocarlo
    }
  }
  selectedVideoFile = null;
  state.moments = [moment, ...state.moments];
  saveState(); event.currentTarget.reset(); $('#video-preview').hidden = true; if (videoObjectUrl) URL.revokeObjectURL(videoObjectUrl); videoObjectUrl = null; renderAll();
  navigateTo({ view: 'feed', catalogMode, modal: null });
  toast('Momento salvato localmente. Non è ancora pubblicato online.');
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
    saveState(); renderAll();
    navigateTo({ view: 'profile', catalogMode, modal: null });
    toast(`Account creato: benvenuto, ${result.user.name}!`);
  } catch (error) {
    $('#register-error').textContent = `Registrazione non riuscita: riprova. Dettaglio tecnico: ${error?.message || error}`;
  } finally {
    if (button) { button.disabled = false; button.textContent = label; }
  }
});

$('#live-form').addEventListener('submit', async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const result = await liveService.startLive({
    title: data.title,
    hostId: currentAccountId(),
    hostName: currentDisplayName(),
    occupation: currentOccupation(),
    country: currentCountry()
  });
  $('#live-error').textContent = result.errors.join(' ');
  if (!result.ok) return;
  event.currentTarget.reset();
  renderLive();
  toast(result.notificationsSent
    ? `Diretta avviata (simulata): notifica inviata a ${result.notificationsSent} seguaci.`
    : 'Diretta avviata (simulata). Nessun seguace da avvisare su questo dispositivo.');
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
    { ownerId: currentAccountId(), ownerName: currentDisplayName(), occupation: currentOccupation(), country: currentCountry(), mediaType, caption: data.caption },
    { type: selectedStoryFile.type, size: selectedStoryFile.size, durationSec: selectedStoryDuration ?? undefined }
  );
  $('#story-error').textContent = result.errors.join(' ');
  if (!result.ok) return;
  const url = storyObjectUrls.get('pending');
  if (url) { await storyService.attachLocalBlob(result.item.id, url); storyObjectUrls.delete('pending'); }
  selectedStoryFile = null; selectedStoryDuration = null;
  event.currentTarget.reset();
  $('#story-preview-img').hidden = true; $('#story-preview-video').hidden = true;
  renderAll();
  navigateTo({ view: 'feed', catalogMode, modal: null });
  toast('Storia pubblicata: sparirà tra 24 ore.');
});

$('#ui-lang-select')?.addEventListener('change', event => {
  uiLang = event.currentTarget.value;
  try { localStorage.setItem(UI_STORAGE_KEY, uiLang); } catch { /* scelta non salvata: vale per questa sessione */ }
  applyUiLanguage();
  renderAll();
});
applyUiLanguage();
fillDatalists();
history.replaceState({ maniNavigation: true, depth: 0, entry: currentNavigationEntry() }, '', '#feed');
renderAll();
applyNavigationEntry(currentNavigationEntry());
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
