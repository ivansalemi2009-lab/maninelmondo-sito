// ADAPTER FIREBASE — innesto cloud della versione definitiva.
//
// Stato reale (2026-12-26): il progetto Firebase «mani-nel-mondo» esiste
// (piano Spark, account di Ivan). Authentication email/password ATTIVA,
// Firestore ATTIVO (eur3, produzione). Firebase Storage NON è attivo
// (su Spark richiede Blaze): foto e video vanno sullo spazio gratuito
// esterno preparato in src/media.js, non qui.
//
// Questo modulo mette gli adapter cloud DIETRO le stesse interfacce
// degli adapter locali:
// - createFirebaseAccountService: stessa interfaccia di src/account.js
//   (register/login/logout/currentUser/updateProfile/changePassword/
//   deleteAccount), con i profili salvati nella collezione «profiles»
//   di Firestore e le credenziali gestite da Firebase Auth.
// - createFirestoreDataStore: stessi nomi e stessi risultati di
//   src/store.js (insert/getById/list/query/update/remove/count/
//   clearAll, stesse collezioni e stessi validatori). Differenza
//   dichiarata: i metodi Firestore sono ASINCRONI (restituiscono
//   Promise), quelli locali sono sincroni.
// - createCloudMediaService / createCloudStoryService /
//   createCloudLiveService: versioni asincrone dei servizi di
//   src/media.js e src/live.js, costruite sull'adapter Firestore.
//   Stesse regole e stessi risultati dei servizi locali, ma ogni
//   metodo che tocca l'archivio restituisce una Promise. Le schermate
//   (src/app.js) attendono i servizi con await: con gli adapter
//   locali il comportamento resta identico, perché attendere un
//   valore già pronto non cambia il risultato.
//
// Attivazione: solo se la configurazione in src/firebase-config.js è
// compilata (isFirebaseConfigured). L'SDK Firebase (build «compat»
// ufficiale Google, versione in FIREBASE_SDK_VERSION) è INCLUSO
// nell'app: i file in src/vendor/ vengono caricati da index.html con
// tag script classici PRIMA del bundle, così nella WebView Android
// l'SDK è già presente all'avvio e non dipende dalla rete.
// loadFirebaseSdk resta come rete di sicurezza: se l'SDK locale
// manca, lo carica dagli script ufficiali Google (CDN gstatic).
// createBackendServices riprova l'inizializzazione più volte prima
// di dichiarare il cloud non raggiungibile: niente ripieghi
// silenziosi al primo intoppo.

import { FIREBASE_CONFIG, isFirebaseConfigured } from './firebase-config.js';
import { createAccountService, validateLogin, validateProfileUpdate, validateRegistration } from './account.js';
import { DATA_COLLECTIONS, createDataStore, isChatMessagesCollection, isKnownCollection, validateAiVideo, validateBadge, validateBeforeAfter, validateCall, validateChallenge, validateChatMessage, validateCoinEntry, validateColleagueSearch, validateConversation, validateFairEvent, validateFamilyStory, validateFollow, validateGameChallenge, validateGameResult, validateGift, validateGroup, validateJobPost, validateLesson, validateMarketItem, validateMentorOffer, validateMessage, validateNightPost, validateNotification, validatePhotoVote, validatePriceItem, validateQuestion, validateRadioPost, validateReferral, validateReview, validateShiftSwap, validateSosRequest, validateStory, validateStoryLike, validateVideoView, validateVideoPrize, validateChatReaction, validateMomentComment, validateMomentReaction, isMomentCommentsCollection, isMomentReactionsCollection, validateTrick, validateLiveProduct, validateLiveAuction, validateAuctionBid, isAuctionBidsCollection, validateOrder, validateSticker, validateCalendarEvent, validateSpotifyLink } from './store.js';
import { createCloudinaryMediaStorage, createMediaService, createStoryService, isExternalMediaConfigured, isStoryExpired, storyExpiresAt, validateStoryMedia, validateVideoFile, validateVideoRecord, VIDEO_STATES } from './media.js';
import { LIVE_VISIBILITIES, MATCH_DURATION_SECONDS, createAgoraStreamingProvider, createLiveService, createLocalStreamingProvider, isLiveStale, liveGuestInvite, liveReactionCounts, liveReactionKind, liveVideoFilter, liveVisibleTo, matchScoreFromEvents, matchWinnerId, sanitizeLiveIdList, sanitizeMatch, validateLive, liveTitleOrDefault, liveFallbackUserMessage } from './live.js';
import { dedupeById, extractHashtags } from './core.js';
import { normalizeMusicSelection } from './music.js';
import { createFirebasePhoneService } from './telefono.js';

export const FIREBASE_SDK_VERSION = '10.12.5';

export const FIREBASE_SDK_URLS = [
  `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-app-compat.js`,
  `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-auth-compat.js`,
  `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-firestore-compat.js`
];

function fbDefaultDocument() {
  try { return typeof document !== 'undefined' ? document : null; } catch { return null; }
}

function fbSdkPresent() {
  const sdk = globalThis.firebase;
  return sdk && typeof sdk.initializeApp === 'function' && typeof sdk.auth === 'function' && typeof sdk.firestore === 'function' ? sdk : null;
}

// Caricamento dell'SDK. La via normale è quella locale: index.html
// carica i file ufficiali da src/vendor/ prima del bundle e qui si
// trova l'SDK già pronto (globalThis.firebase). Se manca, si prova il
// caricamento pigro dagli script ufficiali Google (build «compat»).
// Restituisce null se non c'è un documento (ambiente test), se la
// rete manca o se lo script fallisce: mai un errore bloccante, chi
// chiama decide (createBackendServices riprova, poi dichiara il
// ripiego in modo visibile nelle schermate).
export function loadFirebaseSdk(doc = fbDefaultDocument()) {
  const present = fbSdkPresent();
  if (present) return Promise.resolve(present);
  if (!doc || typeof doc.createElement !== 'function') return Promise.resolve(null);
  let chain = Promise.resolve();
  for (const url of FIREBASE_SDK_URLS) {
    chain = chain.then(() => new Promise(resolve => {
      // Tetto di 10 secondi per script (1.7.0): il percorso CDN
      // è solo un ripiego (gli SDK veri sono nel pacchetto), ma
      // uno script appeso non deve tenere l'avvio — e il
      // ripristino della sessione — bloccato senza fine.
      let settled = false;
      const done = value => { if (!settled) { settled = true; resolve(value); } };
      const timer = setTimeout(() => done(false), 10000);
      if (timer && typeof timer.unref === 'function') timer.unref();
      const script = doc.createElement('script');
      script.src = url;
      script.async = false;
      script.onload = () => { clearTimeout(timer); done(true); };
      script.onerror = () => { clearTimeout(timer); done(false); };
      try { (doc.head || doc.documentElement).appendChild(script); }
      catch { clearTimeout(timer); done(false); }
    }));
  }
  return chain.then(() => fbSdkPresent()).catch(() => null);
}

// Inizializza app + Auth + Firestore. options.sdk e options.loadSdk
// sono i punti di innesto per i test (SDK finto, nessun accesso rete).
export const initFirebase = async (config = FIREBASE_CONFIG, options = {}) => {
  if (!isFirebaseConfigured(config)) return null;
  const sdk = options.sdk || await (options.loadSdk ? options.loadSdk() : loadFirebaseSdk());
  if (!sdk || typeof sdk.initializeApp !== 'function') return null;
  try {
    const app = Array.isArray(sdk.apps) && sdk.apps.length ? sdk.app() : sdk.initializeApp(config);
    const auth = sdk.auth();
    // Persistenza della sessione ESPLICITA (release 1.2.6, riscontro
    // di Ivan: «l'app non mi memorizza email e password»). Il default
    // dell'SDK web è già la persistenza locale, ma finché non era
    // scritta nel codice non c'era garanzia su ogni ambiente
    // (WebView Android compresa): qui si imposta LOCAL — la sessione
    // resta sul dispositivo tra una chiusura e l'altra dell'app,
    // finché l'utente non esce con «Esci». Le credenziali vere e
    // proprie (email/password) le propone il browser/gestore
    // password dopo un accesso riuscito, grazie ai campi
    // autocomplete dei moduli; l'app non le salva mai da sé.
    try {
      const persistence = sdk.auth?.Auth?.Persistence?.LOCAL;
      if (persistence && typeof auth.setPersistence === 'function') await auth.setPersistence(persistence);
    } catch { /* persistenza non impostabile: l'SDK usa il suo default */ }
    return { app, auth, db: sdk.firestore(), sdk };
  } catch { return null; }
};

const FB_AUTH_ERRORS = {
  'auth/email-already-in-use': 'Esiste già un account con questa email.',
  'auth/invalid-email': 'Email non valida: controlla il formato.',
  'auth/weak-password': 'Password troppo debole: scegline una più lunga.',
  'auth/user-not-found': 'Nessun account con questa email.',
  'auth/wrong-password': 'Password non corretta.',
  'auth/invalid-credential': 'Email o password non corretti.',
  'auth/too-many-requests': 'Troppi tentativi: riprova tra qualche minuto.',
  'auth/network-request-failed': 'Connessione assente: riprova quando sei online.',
  'auth/requires-recent-login': 'Per sicurezza, esci e rientra prima di questa operazione.'
};

function fbAuthError(error) {
  const code = error && typeof error.code === 'string' ? error.code : '';
  const errors = [FB_AUTH_ERRORS[code] || 'Operazione non riuscita: riprova.'];
  // Diagnosi onesta (richiesta dopo il blocco del 2026-12-28): il
  // messaggio amichevole resta il primo, ma il codice vero dell'errore
  // viene conservato e mostrato come dettaglio tecnico, così un
  // eventuale nuovo blocco si capisce subito invece di restare un
  // generico «Connessione assente».
  if (code) errors.push(`Dettaglio tecnico: ${code}`);
  return errors;
}

function fbPublicProfile(uid, data, authUser) {
  const source = data && typeof data === 'object' ? data : {};
  return {
    id: uid,
    email: source.email || authUser?.email || '',
    name: source.name || authUser?.displayName || '',
    occupation: source.occupation || '',
    country: source.country || '',
    bio: source.bio || '',
    sellerActive: source.sellerActive === true,
    sellerBusinessName: source.sellerBusinessName || '',
    sellerVat: source.sellerVat || '',
    sellerPlan: source.sellerPlan || '',
    stripeAccountId: source.stripeAccountId || '',
    stripeOnboarded: source.stripeOnboarded === true,
    pushToken: source.pushToken || '',
    photoURL: source.photoURL || authUser?.photoURL || '',
    // Presenza online (release 1.4.8): l'ultimo battito scritto
    // dall'app della persona (touchPresence); lo leggono gli altri
    // iscritti per mostrare «In linea ora» / «Ultimo accesso …».
    lastSeenAt: source.lastSeenAt || '',
    // Telefono (1.7.0): sul profilo vive SOLO l'hash del numero
    // (phoneHash), mai il numero in chiaro — vedi src/telefono.js.
    phoneHash: source.phoneHash || '',
    createdAt: source.createdAt || '',
    updatedAt: source.updatedAt || ''
  };
}

export function createFirebaseAccountService(auth, db) {
  if (!auth || !db) throw new Error('createFirebaseAccountService richiede Auth e Firestore.');
  let cachedProfile = null;
  const profiles = () => db.collection('profiles');
  const authUser = () => auth.currentUser || null;

  const loadProfile = async uid => {
    const snap = await profiles().doc(uid).get();
    return snap && snap.exists ? fbPublicProfile(uid, snap.data()) : null;
  };

  // Lettura del profilo PROTETTA (correzione del login «muto» del
  // 2026-12-28): nella WebView la get() di Firestore può restare
  // appesa senza risolvere né rifiutare; senza un limite di tempo
  // login() non restituiva mai e la schermata restava ferma, senza
  // errori e senza entrare. Qui la lettura ha un timeout: oltre il
  // limite, o in caso di errore di lettura, si prosegue con il
  // profilo ricavato dai dati Auth e l'accesso si conclude comunque.
  const PROFILE_READ_TIMEOUT_MS = 9000;
  const loadProfileSafe = async (uid, authUser) => {
    let timer = null;
    try {
      const profile = await Promise.race([
        loadProfile(uid),
        new Promise(resolve => {
          timer = setTimeout(() => resolve(null), PROFILE_READ_TIMEOUT_MS);
          if (timer && typeof timer.unref === 'function') timer.unref();
        })
      ]);
      const loaded = profile || fbPublicProfile(uid, null, authUser);
      // AUTO-RIPARAZIONE DELL'EMAIL (1.7.4 — prova reale del
      // 2026-12-31: Gaia non risultava «Cofondatrice» sul
      // telefono vero). Il riconoscimento della cofondatrice
      // (src/account.js) legge l'email DAL DOCUMENTO PROFILO:
      // un documento nato senza email (registrazione da
      // telefono di una versione precedente, che scriveva
      // email:'' in ensureProfile) non la contiene, e loadProfile
      // non incrociava il dato Auth — il distintivo non poteva
      // comparire per nessuno, né per Gaia stessa né per chi
      // guarda il suo profilo. Se il documento non ha email ma
      // l'account Auth ce l'ha, l'email vera è quella: la si usa
      // subito E la si riscrive nel documento (merge), così il
      // profilo si ripara da solo al primo accesso e gli ALTRI
      // utenti — che leggono solo il documento — vedono il
      // distintivo. Best-effort: un errore di scrittura non
      // blocca mai l'accesso.
      const authEmail = String(authUser?.email || '').trim().toLowerCase();
      if (loaded && authEmail && !String(loaded.email || '').trim()) {
        try { await profiles().doc(uid).set({ email: authEmail }, { merge: true }); } catch { /* riparazione rimandata al prossimo accesso */ }
        return { ...loaded, email: authEmail };
      }
      return loaded;
    } catch {
      return fbPublicProfile(uid, null, authUser);
    } finally {
      if (timer) clearTimeout(timer);
    }
  };

  const service = {
    async register(input) {
      const errors = validateRegistration(input);
      if (errors.length) return { ok: false, errors };
      try {
        const credential = await auth.createUserWithEmailAndPassword(String(input.email).trim(), String(input.password));
        const user = credential.user;
        const now = new Date().toISOString();
        const profile = {
          email: String(input.email).trim().toLowerCase(),
          name: String(input.name).trim(),
          occupation: String(input.occupation).trim(),
          country: String(input.country).trim(),
          bio: '',
          photoURL: '',
          createdAt: now,
          updatedAt: now
        };
        await profiles().doc(user.uid).set(profile);
        if (typeof user.updateProfile === 'function') await user.updateProfile({ displayName: profile.name });
        cachedProfile = fbPublicProfile(user.uid, profile, user);
        return { ok: true, errors: [], user: cachedProfile };
      } catch (error) { return { ok: false, errors: fbAuthError(error) }; }
    },

    async login(input) {
      const errors = validateLogin(input);
      if (errors.length) return { ok: false, errors };
      try {
        const credential = await auth.signInWithEmailAndPassword(String(input.email).trim(), String(input.password));
        const user = credential.user;
        cachedProfile = await loadProfileSafe(user.uid, user);
        return { ok: true, errors: [], user: cachedProfile };
      } catch (error) { return { ok: false, errors: fbAuthError(error) }; }
    },

    async logout() {
      try { await auth.signOut(); } catch { /* sessione già chiusa */ }
      cachedProfile = null;
      return { ok: true, errors: [] };
    },

    currentUser() {
      const user = authUser();
      if (!user) return null;
      if (cachedProfile && cachedProfile.id === user.uid) return cachedProfile;
      return fbPublicProfile(user.uid, null, user);
    },

    async updateProfile(patch) {
      const errors = validateProfileUpdate(patch);
      if (errors.length) return { ok: false, errors };
      const user = authUser();
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      const clean = {};
      for (const key of ['name', 'occupation', 'country', 'bio', 'sellerBusinessName', 'sellerVat', 'sellerPlan', 'stripeAccountId', 'pushToken', 'photoURL']) {
        if (patch[key] !== undefined) clean[key] = String(patch[key]).trim();
      }
      if (patch.sellerActive !== undefined) clean.sellerActive = patch.sellerActive === true;
      if (patch.stripeOnboarded !== undefined) clean.stripeOnboarded = patch.stripeOnboarded === true;
      // Auto-riparazione email anche al salvataggio (1.7.4,
      // stessa radice di loadProfileSafe): se il documento non
      // ha ancora l'email ma l'account Auth sì, la si scrive —
      // i riconoscimenti basati sull'email (cofondatrice)
      // leggono il documento, anche da altri telefoni.
      const authEmail = String(user.email || '').trim().toLowerCase();
      if (authEmail && !String(cachedProfile?.email || '').trim()) clean.email = authEmail;
      clean.updatedAt = new Date().toISOString();
      try {
        await profiles().doc(user.uid).set(clean, { merge: true });
        if (clean.name && typeof user.updateProfile === 'function') await user.updateProfile({ displayName: clean.name });
        cachedProfile = (await loadProfile(user.uid)) || fbPublicProfile(user.uid, { ...cachedProfile, ...clean }, user);
        return { ok: true, errors: [], user: cachedProfile };
      } catch (error) { return { ok: false, errors: fbAuthError(error) }; }
    },

    // Battito di presenza (release 1.4.8): scrive lastSeenAt sul
    // PROPRIO documento profilo. Le regole Firestore permettono a
    // ciascuno di aggiornare solo il proprio profilo: nessuna
    // modifica alle regole. Best-effort: un fallimento non deve
    // mai disturbare l'uso dell'app.
    async touchPresence() {
      const user = authUser();
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      const now = new Date().toISOString();
      try {
        await profiles().doc(user.uid).set({ lastSeenAt: now }, { merge: true });
        if (cachedProfile && cachedProfile.id === user.uid) cachedProfile = { ...cachedProfile, lastSeenAt: now };
        return { ok: true, errors: [] };
      } catch (error) { return { ok: false, errors: fbAuthError(error) }; }
    },

    async changePassword(input) {
      const user = authUser();
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      const next = String(input?.newPassword ?? '');
      if (next.length < 8) return { ok: false, errors: ['Password troppo corta: minimo 8 caratteri.'] };
      if (next.length > 128) return { ok: false, errors: ['Password troppo lunga: massimo 128 caratteri.'] };
      try {
        await user.updatePassword(next);
        return { ok: true, errors: [] };
      } catch (error) { return { ok: false, errors: fbAuthError(error) }; }
    },

    async deleteAccount() {
      const user = authUser();
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      try {
        await profiles().doc(user.uid).delete();
        await user.delete();
        cachedProfile = null;
        return { ok: true, errors: [] };
      } catch (error) { return { ok: false, errors: fbAuthError(error) }; }
    }
  };

  // Elenco pubblico dei profili (per la Mappa dei mestieri e le
  // funzioni «Novità»): legge la collezione «profiles» e restituisce
  // i profili pubblici, senza dati sensibili.
  service.listProfiles = async () => {
    const snap = await profiles().get();
    const out = [];
    if (snap && typeof snap.forEach === 'function') {
      snap.forEach(doc => out.push(fbPublicProfile(doc.id, typeof doc.data === 'function' ? doc.data() : {})));
    }
    return out;
  };

  // Ripristino della sessione al riavvio: Firebase Auth conserva la
  // sessione sul dispositivo ma la rende disponibile in modo
  // ASINCRONO (onAuthStateChanged). Senza questo aggancio,
  // currentUser() letto troppo presto restituisce null e il cancello
  // «solo iscritti» rimanda alla schermata di accesso anche chi è
  // già dentro. Qui si tiene aggiornato il profilo in cache e si
  // avvisano le schermate quando la sessione cambia o si ripristina.
  const sessionListeners = new Set();
  let sessionReadyResolve = null;
  const sessionReadyPromise = new Promise(resolve => { sessionReadyResolve = resolve; });
  const markSessionReady = () => {
    if (sessionReadyResolve) { sessionReadyResolve(); sessionReadyResolve = null; }
  };
  service.whenSessionReady = () => sessionReadyPromise;
  service.onSessionChange = listener => {
    if (typeof listener !== 'function') return () => {};
    sessionListeners.add(listener);
    return () => sessionListeners.delete(listener);
  };
  if (typeof auth.onAuthStateChanged === 'function') {
    try {
      auth.onAuthStateChanged(async user => {
        if (user) {
          // Stessa protezione del login: il ripristino sessione NON
          // deve restare appeso alla lettura del profilo; le
          // schermate vanno avvisate comunque (markSessionReady e
          // listener qui sotto girano solo quando questa attesa
          // si chiude).
          cachedProfile = await loadProfileSafe(user.uid, user);
        } else {
          cachedProfile = null;
        }
        markSessionReady();
        for (const listener of [...sessionListeners]) {
          try { listener(service.currentUser()); } catch { /* listener guasto: si ignora */ }
        }
      });
    } catch { markSessionReady(); }
  } else {
    markSessionReady();
  }
  return service;
}

const FIRESTORE_VALIDATORS = {
  jobPosts: validateJobPost,
  marketItems: validateMarketItem,
  reviews: validateReview,
  messages: validateMessage,
  follows: validateFollow,
  notifications: validateNotification,
  stories: validateStory,
  storyLikes: validateStoryLike,
  videoViews: validateVideoView,
  videoPrizes: validateVideoPrize,
  chatReactions: validateChatReaction,
  stickers: validateSticker,
  calendarEvents: validateCalendarEvent,
  spotifyLinks: validateSpotifyLink,
  questions: validateQuestion,
  groups: validateGroup,
  shiftSwaps: validateShiftSwap,
  sosRequests: validateSosRequest,
  priceItems: validatePriceItem,
  colleagueSearches: validateColleagueSearch,
  mentorOffers: validateMentorOffer,
  nightPosts: validateNightPost,
  challenges: validateChallenge,
  radioPosts: validateRadioPost,
  lessons: validateLesson,
  familyStories: validateFamilyStory,
  fairEvents: validateFairEvent,
  beforeAfter: validateBeforeAfter,
  tricks: validateTrick,
  badges: validateBadge,
  referrals: validateReferral,
  photoVotes: validatePhotoVote,
  gameResults: validateGameResult,
  gifts: validateGift,
  coinLedger: validateCoinEntry,
  gameChallenges: validateGameChallenge,
  aiVideos: validateAiVideo,
  conversations: validateConversation,
  calls: validateCall,
  liveProducts: validateLiveProduct,
  liveAuctions: validateLiveAuction,
  orders: validateOrder
};

// Validatore per nome di collezione, anche per i nomi dinamici
// delle sottocollezioni (messaggi delle conversazioni private).
function firestoreValidatorFor(name) {
  if (FIRESTORE_VALIDATORS[name]) return FIRESTORE_VALIDATORS[name];
  if (isChatMessagesCollection(name)) return validateChatMessage;
  if (isAuctionBidsCollection(name)) return validateAuctionBid;
  if (isMomentCommentsCollection(name)) return validateMomentComment;
  if (isMomentReactionsCollection(name)) return validateMomentReaction;
  return null;
}

function fbRandomHex(bytes) {
  const size = bytes || 6;
  const cryptoObj = globalThis.crypto;
  if (cryptoObj?.getRandomValues) {
    const data = new Uint8Array(size);
    cryptoObj.getRandomValues(data);
    return [...data].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  let out = '';
  for (let i = 0; i < size * 2; i++) out += Math.floor(Math.random() * 16).toString(16);
  return out;
}

export function createFirestoreDataStore(db) {
  if (!db) throw new Error('createFirestoreDataStore richiede Firestore.');
  const checkCollection = name => { if (!isKnownCollection(name)) throw new Error(`Collezione sconosciuta: ${name}`); };
  const coll = name => db.collection(name);
  const docToItem = doc => ({ ...(typeof doc.data === 'function' ? doc.data() : {}), id: doc.id });

  const snapToItems = snap => {
    const items = [];
    if (snap && typeof snap.forEach === 'function') snap.forEach(doc => items.push(docToItem(doc)));
    // Stesso ordine dell'adapter locale: dai più recenti ai più vecchi.
    return items.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  };

  const listInternal = async collection => {
    checkCollection(collection);
    return snapToItems(await coll(collection).get());
  };

  return {
    collections: [...DATA_COLLECTIONS],

    async insert(collection, record) {
      checkCollection(collection);
      const validator = firestoreValidatorFor(collection);
      const errors = validator ? validator(record) : [];
      if (errors.length) return { ok: false, errors };
      const now = new Date().toISOString();
      const item = { ...(record || {}), id: (record && typeof record.id === 'string' && record.id) || `${collection}-${Date.now()}-${fbRandomHex(6)}`, createdAt: (record && record.createdAt) || now, updatedAt: now };
      await coll(collection).doc(item.id).set(item);
      return { ok: true, errors: [], item };
    },

    async getById(collection, id) {
      checkCollection(collection);
      const snap = await coll(collection).doc(id).get();
      return snap && snap.exists ? docToItem(snap) : null;
    },

    async list(collection) {
      return listInternal(collection);
    },

    // Ascolto IN TEMPO REALE di una collezione (1.7.5 — riprova
    // reale del 2027-01-01: «i messaggi arrivano tardi»). Fino
    // alla 1.7.4 la chat leggeva SOLO a giro di orologio (ogni
    // 5 secondi, e il giro saltava mentre si scriveva): i
    // messaggi dell'altro arrivavano con secondi di ritardo —
    // e su iPhone, coi timer sospesi a scheda in secondo
    // piano, solo alla riapertura. onSnapshot consegna invece
    // ogni scrittura appena il server la conferma. Ritorna la
    // funzione di distacco, o null se l'ambiente non offre
    // l'ascolto (chi chiama ripiega sul giro di controllo).
    subscribe(collection, onItems, onError, options = {}) {
      checkCollection(collection);
      let ref = coll(collection);
      if (!ref || typeof ref.onSnapshot !== 'function') return null;
      // Finestra di lettura (1.7.7): il chiamante può chiedere
      // solo gli ultimi N documenti ordinati per un campo (la
      // chat lo usa per non scaricare l'intera storia della
      // conversazione a ogni apertura e a ogni messaggio nuovo).
      // Senza opzioni il comportamento resta quello storico:
      // ascolto della collezione intera.
      const limit = Number(options?.limit) || 0;
      if (limit > 0 && options?.orderBy && typeof ref.orderBy === 'function') {
        ref = ref.orderBy(String(options.orderBy), options.direction === 'desc' ? 'desc' : 'asc').limit(limit);
      }
      try {
        const detach = ref.onSnapshot(
          snap => { try { onItems(snapToItems(snap)); } catch { /* il consumatore non deve rompere l'ascolto */ } },
          error => { if (typeof onError === 'function') { try { onError(error); } catch { /* idem */ } } }
        );
        return typeof detach === 'function' ? detach : null;
      } catch {
        return null;
      }
    },

    // Elenco vincolato «il campo elenco contiene il valore»: per le
    // collezioni le cui regole di lettura dipendono dal documento
    // (conversations: solo i partecipanti), Firestore nega sia la
    // lista libera sia — se la regola fa anche il controllo di tipo
    // «is list» — le query non dimostrabili; la query array-contains
    // sul campo partecipanti è la forma che le regole possono
    // verificare. L'adapter locale non ne ha bisogno (filtra in
    // memoria): chi chiama la usa solo se l'archivio la offre.
    async listWhereArrayContains(collection, field, value) {
      checkCollection(collection);
      const snap = await coll(collection).where(field, 'array-contains', value).get();
      return snapToItems(snap);
    },

    // Elenco vincolato «campo uguale a valore» (1.7.1): forma
    // dimostrabile per le regole «solo il proprietario»
    // (calendarEvents, stickers): senza il vincolo where la
    // lettura a elenco verrebbe negata dalle regole.
    async listWhereEqual(collection, field, value) {
      checkCollection(collection);
      const snap = await coll(collection).where(field, '==', value).get();
      return snapToItems(snap);
    },

    async query(collection, predicate) {
      const items = await listInternal(collection);
      return typeof predicate === 'function' ? items.filter(predicate) : items;
    },

    async update(collection, id, patch) {
      checkCollection(collection);
      const snap = await coll(collection).doc(id).get();
      if (!snap || !snap.exists) return { ok: false, errors: ['Elemento non trovato.'] };
      const next = { ...docToItem(snap), ...(patch || {}), id, updatedAt: new Date().toISOString() };
      const validator = firestoreValidatorFor(collection);
      const errors = validator ? validator(next) : [];
      if (errors.length) return { ok: false, errors };
      await coll(collection).doc(id).set(next);
      return { ok: true, errors: [], item: next };
    },

    async remove(collection, id) {
      checkCollection(collection);
      const snap = await coll(collection).doc(id).get();
      if (!snap || !snap.exists) return { ok: false, errors: ['Elemento non trovato.'] };
      await coll(collection).doc(id).delete();
      return { ok: true, errors: [] };
    },

    async count(collection) {
      const items = await listInternal(collection);
      return items.length;
    },

    async clearAll() {
      for (const collection of DATA_COLLECTIONS) {
        const items = await listInternal(collection);
        for (const item of items) await coll(collection).doc(item.id).delete();
      }
      return { ok: true, errors: [] };
    }
  };
}

// SERVIZI CLOUD ASINCRONI — versioni Firestore dei servizi media,
// storie e dirette. I servizi locali (src/media.js, src/live.js)
// chiamano l'archivio in modo sincrono e restano i predefiniti con
// l'adapter locale; questi hanno le stesse regole e gli stessi
// risultati, ma attendono l'archivio asincrono riga per riga. Le
// schermate li usano con await, esattamente come usano quelli locali.

export function createCloudMediaService(store, options = {}) {
  if (!store) throw new Error('createCloudMediaService richiede l’archivio dati cloud (Firestore).');
  const sessionUrls = new Map();
  const mediaStorage = options.storageAdapter || null;

  return {
    async registerVideo(input, fileMeta) {
      const music = normalizeMusicSelection(input?.musicTrackId);
      const errors = [...validateVideoRecord(input), ...validateVideoFile(fileMeta || {}), ...(music.ok ? [] : music.errors)];
      if (errors.length) return { ok: false, errors };
      const record = {
        title: String(input.title).trim(),
        ownerId: String(input.ownerId || 'locale'),
        ownerName: String(input.ownerName || ''),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        hashtags: Array.isArray(input.hashtags) ? input.hashtags.map(t => String(t)).filter(Boolean) : extractHashtags(input.title),
        musicTrackId: music.musicTrackId,
        musicTitle: music.musicTitle,
        mimeType: String(fileMeta?.type || ''),
        sizeBytes: Number(fileMeta?.size || 0),
        durationSec: Number.isFinite(Number(fileMeta?.durationSec)) ? Number(fileMeta.durationSec) : null,
        state: 'locale',
        storage: 'dispositivo',
        remoteUrl: null
      };
      const result = await store.insert('videos', record);
      if (!result.ok) return result;
      return { ok: true, errors: [], item: result.item };
    },

    async attachLocalBlob(videoId, objectUrl) {
      if (!videoId || !objectUrl) return { ok: false, errors: ['Video o anteprima mancanti.'] };
      if (!(await store.getById('videos', videoId))) return { ok: false, errors: ['Scheda video non trovata.'] };
      sessionUrls.set(videoId, String(objectUrl));
      return { ok: true, errors: [] };
    },

    async uploadVideo(videoId, file) {
      const video = await store.getById('videos', videoId);
      if (!video) return { ok: false, errors: ['Scheda video non trovata.'] };
      if (!mediaStorage) return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato: il video resta sul dispositivo.'] };
      const result = await mediaStorage.upload(file, { folder: 'mani-nel-mondo/video' });
      if (!result.ok) return result;
      return store.update('videos', videoId, { storage: mediaStorage.name, remoteUrl: result.remoteUrl, remoteId: result.publicId || null, state: 'in-revisione' });
    },

    playbackUrl(video) {
      if (!video) return null;
      if (video.remoteUrl) return video.remoteUrl;
      return sessionUrls.get(video.id) || null;
    },

    async listVideos(filter) {
      const items = await store.list('videos');
      return typeof filter === 'function' ? items.filter(filter) : items;
    },

    async setVideoState(videoId, state) {
      if (!VIDEO_STATES.includes(state)) return { ok: false, errors: ['Stato video non valido.'] };
      return store.update('videos', videoId, { state });
    },

    async removeVideo(videoId) {
      sessionUrls.delete(videoId);
      return store.remove('videos', videoId);
    }
  };
}

export function createCloudStoryService(store, options = {}) {
  if (!store) throw new Error('createCloudStoryService richiede l’archivio dati cloud (Firestore).');
  const sessionUrls = new Map();
  const mediaStorage = options.storageAdapter || null;

  return {
    async createStory(input, fileMeta) {
      const mediaType = input?.mediaType;
      const errors = [...validateStoryMedia(mediaType, fileMeta || {})];
      if (!String(input?.ownerName ?? '').trim()) errors.push('Manca l’autore della storia.');
      if (String(input?.caption ?? '').length > 200) errors.push('Testo della storia troppo lungo: massimo 200 caratteri.');
      // Musica della storia (1.5.1): come in locale e come nei
      // video, la scelta si salva sul documento condiviso.
      const music = normalizeMusicSelection(input?.musicTrackId);
      errors.push(...music.errors);
      if (errors.length) return { ok: false, errors };
      const now = new Date();
      return store.insert('stories', {
        ownerId: String(input.ownerId || 'locale'),
        ownerName: String(input.ownerName).trim(),
        ownerPhotoURL: String(input.ownerPhotoURL || ''),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        mediaType,
        mimeType: String(fileMeta?.type || ''),
        sizeBytes: Number(fileMeta?.size || 0),
        durationSec: Number.isFinite(Number(fileMeta?.durationSec)) ? Number(fileMeta.durationSec) : null,
        caption: String(input.caption || '').trim(),
        musicTrackId: music.musicTrackId,
        musicTitle: music.musicTitle,
        storage: 'dispositivo',
        remoteUrl: null,
        views: [],
        createdAt: now.toISOString(),
        expiresAt: storyExpiresAt(now)
      });
    },

    async attachLocalBlob(storyId, objectUrl) {
      if (!storyId || !objectUrl) return { ok: false, errors: ['Storia o anteprima mancanti.'] };
      if (!(await store.getById('stories', storyId))) return { ok: false, errors: ['Storia non trovata.'] };
      sessionUrls.set(storyId, String(objectUrl));
      return { ok: true, errors: [] };
    },

    async uploadStory(storyId, file) {
      const story = await store.getById('stories', storyId);
      if (!story) return { ok: false, errors: ['Storia non trovata.'] };
      if (!mediaStorage) return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato: la storia resta sul dispositivo.'] };
      const result = await mediaStorage.upload(file, { folder: 'mani-nel-mondo/storie' });
      if (!result.ok) return result;
      return store.update('stories', storyId, { storage: mediaStorage.name, remoteUrl: result.remoteUrl, remoteId: result.publicId || null });
    },

    storyUrl(story) {
      if (!story) return null;
      if (story.remoteUrl) return story.remoteUrl;
      return sessionUrls.get(story.id) || null;
    },

    async listActiveStories(now = new Date()) {
      const items = await store.list('stories');
      return items.filter(story => !isStoryExpired(story, now));
    },

    async listExpiredStories(now = new Date()) {
      const items = await store.list('stories');
      return items.filter(story => isStoryExpired(story, now));
    },

    async viewStory(storyId, viewerId) {
      const story = await store.getById('stories', storyId);
      if (!story) return { ok: false, errors: ['Storia non trovata.'] };
      if (isStoryExpired(story)) return { ok: false, errors: ['Questa storia è scaduta.'] };
      const viewer = String(viewerId || 'anonimo');
      const views = Array.isArray(story.views) ? story.views : [];
      // L'autore NON conta come spettatore di sé stesso (1.7.0):
      // il conteggio che vede è quello delle altre persone, e
      // l'elenco «chi ha visto» torna esatto. Prima aprendo la
      // propria storia ci si aggiungeva da soli alle viste.
      if (viewer === String(story.ownerId || '')) return { ok: true, errors: [], item: story, viewCount: views.length };
      if (views.includes(viewer)) return { ok: true, errors: [], item: story, viewCount: views.length };
      let updated = await store.update('stories', storyId, { views: [...views, viewer] });
      if (!updated.ok) {
        // Secondo tentativo con rilettura (1.7.1, punto 1): la
        // scrittura delle viste è un aggiornamento dell'intero
        // documento fatto da un ALTRO utente; se il primo giro
        // fallisce (documento cambiato nel frattempo, rete),
        // si rilegge e si riprova una volta sola prima di
        // dichiarare il fallimento — e alla fine si RILEGGE il
        // documento: il conteggio restituito è quello davvero
        // salvato sul server, non quello sperato.
        const fresh = await store.getById('stories', storyId).catch(() => null);
        const freshViews = Array.isArray(fresh?.views) ? fresh.views : [];
        if (fresh && !freshViews.includes(viewer)) {
          updated = await store.update('stories', storyId, { views: [...freshViews, viewer] });
        }
      }
      if (!updated.ok) return { ok: false, errors: updated.errors || ['Visualizzazione non registrata.'] };
      const saved = await store.getById('stories', storyId).catch(() => null);
      const savedViews = Array.isArray(saved?.views) ? saved.views : null;
      if (savedViews && !savedViews.includes(viewer)) {
        return { ok: false, errors: ['Visualizzazione non registrata sul server.'] };
      }
      return { ok: true, errors: [], item: saved || updated.item, viewCount: savedViews ? savedViews.length : views.length + 1 };
    },

    storyViewCount(story) {
      return Array.isArray(story?.views) ? story.views.length : 0;
    },

    // Elenco degli spettatori (1.7.0): gli id salvati sul
    // documento della storia nel cloud — la schermata li mostra
    // SOLO all'autore, con i nomi dei profili. È la lettura
    // vera del dato scritto da viewStory, non un conteggio
    // locale.
    async listStoryViewers(storyId) {
      const story = await store.getById('stories', storyId);
      if (!story) return [];
      const views = Array.isArray(story.views) ? story.views : [];
      return [...new Set(views.map(v => String(v || '')).filter(Boolean))];
    },

    async removeStory(storyId) {
      sessionUrls.delete(storyId);
      return store.remove('stories', storyId);
    }
  };
}

export function createCloudLiveService(store, streamingProvider = createLocalStreamingProvider(), options = {}) {
  if (!store) throw new Error('createCloudLiveService richiede l’archivio dati cloud (Firestore).');
  const provider = streamingProvider || createLocalStreamingProvider();
  // Push best-effort (release 1.3.2): come nel servizio locale.
  const pushSender = typeof options.pushSender === 'function' ? options.pushSender : null;

  // Raccolta delle dirette VISIBILI a un utente tramite query
  // VINCOLATE (1.7.6 — difetto reale del 2027-01-01: «le dirette
  // mie gli altri non la vedono»). La regola di lettura della
  // collezione «lives» (firestore.rules, blocco /lives) dipende
  // dai campi del documento (visibility, hostId, invitedIds,
  // guestIds): come già documentato per «conversations» in
  // questo stesso file (listWhereArrayContains) e in
  // src/chat.js, la LISTA LIBERA non è dimostrabile e Firestore
  // la NEGA per intero (permission-denied). listLivesFor usava
  // store.list('lives'): sollevava sempre, e le schermate —
  // che catturano l'errore in silenzio (renderLiveStrip,
  // renderVideoFeed) — mostravano ZERO dirette a tutti gli
  // spettatori; il conduttore vedeva la propria perché la sua
  // schermata legge il SINGOLO documento (getLive), che la
  // regola permette. Qui si uniscono le quattro query che la
  // regola sa dimostrare, una per ramo: pubbliche per
  // visibility, proprie per hostId, da invitato per
  // invitedIds, da ospite in onda per guestIds. I filtri
  // liveVisibleTo/isLiveStale restano applicati sopra, come
  // rete di sicurezza. Se l'archivio non offre le query
  // vincolate (adapter locale), si elenca e si filtra in
  // memoria, come fanno chat, calendario e sticker.
  async function collectLivesFor(userId) {
    const me = String(userId || '');
    if (typeof store.listWhereEqual === 'function' && typeof store.listWhereArrayContains === 'function') {
      // Rami INDIPENDENTI (1.7.7 — prova reale 1.7.6: Laura, già
      // aggiornata alla 1.7.6, NON vedeva la diretta pubblica di
      // Ivan). Con Promise.all bastava che UN ramo venisse negato
      // dalle regole Firestore pubblicate (o cadesse per rete)
      // perché l'intera raccolta morisse: listLivesFor lanciava,
      // le schermate catturavano in silenzio e lo spettatore
      // vedeva ZERO dirette — anche quelle pubbliche, il cui ramo
      // da solo sarebbe bastato. Ora ogni ramo si risolve da sé:
      // un ramo negato degrada (quel tipo di dirette non si
      // vede), non azzera mai le pubbliche.
      const settled = await Promise.all([
        store.listWhereEqual('lives', 'visibility', 'pubblica').catch(() => []),
        me ? store.listWhereEqual('lives', 'hostId', me).catch(() => []) : [],
        me ? store.listWhereArrayContains('lives', 'invitedIds', me).catch(() => []) : [],
        me ? store.listWhereArrayContains('lives', 'guestIds', me).catch(() => []) : []
      ]);
      return settled.flat();
    }
    return store.list('lives');
  }

  return {
    providerName: provider.name,

    // Filtri video e anteprima locale del conduttore: inoltrati al
    // provider di streaming, come nel servizio locale (live.js).
    // Senza questi due passaggi la schermata della diretta in cloud
    // si rompeva a metà disegno («playLocalPreview is not a
    // function»): anteprima nera e pulsanti sotto il riquadro video
    // — filtri, cuori, regali, sottotitoli, negozio e perfino
    // «Termina diretta» — mai collegati (difetto segnalato da Ivan
    // il 2026-12-28: «la diretta non me la fa fare»).
    setVideoFilter(css) {
      return typeof provider.setVideoFilter === 'function' ? provider.setVideoFilter(css) : false;
    },

    playLocalPreview(element) {
      return typeof provider.playLocalPreview === 'function' ? provider.playLocalPreview(element) : false;
    },

    // Filtro sul FLUSSO pubblicato e suo modo reale (1.4.2): come
    // nel servizio locale, inoltrati al provider Agora.
    async applyStreamFilter(css) {
      return typeof provider.applyStreamFilter === 'function'
        ? provider.applyStreamFilter(css)
        : { applied: false, mode: null };
    },

    // Maschera sul viso (1.6.0): come nel servizio locale,
    // inoltrata al provider Agora.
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

    async setLiveVideoFilter(liveId, hostId, filterId, mode) {
      const live = await store.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (String(live.hostId) !== String(hostId || '')) return { ok: false, errors: ['Solo il conduttore può cambiare il filtro della diretta.'] };
      const preset = liveVideoFilter(filterId);
      return store.update('lives', liveId, { videoFilterId: preset.id, videoFilterMode: mode === 'flusso' ? 'flusso' : (mode === 'anteprima' ? 'anteprima' : null) });
    },

    async startLive(input, joinOptions = {}) {
      const errors = validateLive(input);
      if (errors.length) return { ok: false, errors };
      const visibility = LIVE_VISIBILITIES.includes(input.visibility) ? input.visibility : 'pubblica';
      const invitedIds = sanitizeLiveIdList(input.invitedIds);
      const inserted = await store.insert('lives', {
        title: liveTitleOrDefault(input),
        hostId: String(input.hostId || 'locale'),
        hostName: String(input.hostName).trim(),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        state: 'programmata',
        isSaleLive: input.isSaleLive === true,
        showcaseProductId: '',
        visibility,
        invitedIds,
        guestInvites: [],
        guestIds: [],
        onAirGuestIds: [],
        // Match in diretta (1.4.8): come nel servizio locale.
        match: null,
        videoFilterId: 'nessuno',
        // Replay delle dirette (1.5.6): come nel servizio locale.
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
      // Avvio del video protetto (1.7.0): un'eccezione del
      // provider (SDK, rete, permessi) NON deve lasciare una
      // diretta «programmata» appesa e un errore generico: si
      // tratta come un ripiego dichiarato e si decide sotto.
      let stream = null;
      try {
        stream = await provider.start(inserted.item, joinOptions);
      } catch {
        stream = { mode: provider.name, streamId: null, playbackUrl: null, fallback: 'connessione-agora-non-riuscita' };
      }
      // NIENTE DIRETTA SIMULATA NELL'APP VERA (1.7.0, ordine di
      // Ivan dalla prova reale 1.6.1: «nell'app vera non deve
      // esistere nessuna diretta simulata; se il video non parte,
      // messaggio semplice e niente finta diretta» — e la finta
      // diretta restava «in onda» senza chiudersi). Nel cloud,
      // se il video vero non è partito (ripiego del provider:
      // token, SDK, permessi, connessione), il documento appena
      // creato si rimuove e l'avvio fallisce con UN messaggio
      // semplice: nessuna diretta fantasma nell'elenco. La
      // modalità simulata resta solo nell'ambiente locale/demo,
      // dove è dichiarata e non tocca gli iscritti veri.
      if (stream.fallback) {
        await store.remove('lives', inserted.item.id).catch(() => null);
        return { ok: false, errors: [liveFallbackUserMessage(stream.fallback)], streamFallback: stream.fallback };
      }
      const updated = await store.update('lives', inserted.item.id, {
        state: 'in-diretta',
        streamId: stream.streamId ?? null,
        playbackUrl: stream.playbackUrl ?? null,
        streamMode: stream.mode || provider.name,
        startedAt: new Date().toISOString()
      });
      const live = updated.item || inserted.item;
      const followers = await store.query('follows', f => f.followedId === live.hostId);
      // Diretta PRIVATA (1.4.2): notifiche solo agli invitati.
      const recipients = live.visibility === 'privata'
        ? [...new Set(live.invitedIds || [])].map(userId => ({ followerId: userId }))
        : followers;
      for (const follow of recipients) {
        await store.insert('notifications', {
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
      // streamMode e streamFallback devono arrivare alla schermata
      // anche in cloud, come nel servizio locale: senza, il modulo
      // non può dire «sei in onda» né spiegare perché il video non
      // è partito (permessi negati, token mancante…) e il fallimento
      // del video restava muto — garanzia «mai muto» della 1.2.6.
      return { ok: true, errors: [], item: live, notificationsSent: recipients.length, streamMode: live.streamMode, streamFallback: stream.fallback || null };
    },

    async endLive(liveId) {
      const live = await store.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      // Chiusura garantita (1.7.1, punto 4): come nel servizio
      // locale — il provider si ferma SEMPRE (anche a documento
      // già concluso) e il documento si chiude comunque se lo
      // stop lancia: mai una diretta «finita» con la fotocamera
      // ancora accesa.
      let stopError = null;
      try { await provider.stop(live); } catch (error) { stopError = error; }
      if (live.state !== 'in-diretta') {
        return stopError
          ? { ok: false, errors: ['Chiusura del video non riuscita: riprova.'] }
          : { ok: false, errors: ['La diretta non è in corso.'], item: live, alreadyEnded: true };
      }
      const updated = await store.update('lives', liveId, { state: 'conclusa', endedAt: new Date().toISOString() });
      if (!updated.ok) return updated;
      return stopError
        ? { ok: false, errors: ['Diretta conclusa, ma la chiusura del video ha dato errore: controlla che la fotocamera sia spenta.'], item: updated.item }
        : { ok: true, errors: [], item: updated.item };
    },

    // Visione dello SPETTATORE (1.7.8 — CAUSA VERA del punto 1
    // della prova reale 1.7.7: «Laura non vede la diretta di
    // Ivan»). Questo metodo esisteva SOLO nel servizio locale
    // (src/live.js): nel servizio cloud NON è mai stato scritto.
    // La schermata Dirette e il rullo Video chiamano
    // liveService.watchLive(...) — in cloud la chiamata lanciava
    // «TypeError: watchLive is not a function» DENTRO
    // renderLiveInner, la guardia di renderLive lo ingoiava e lo
    // spettatore restava davanti al palco nero, senza video e
    // senza nemmeno la nota di errore (e tutto il resto della
    // schermata — giro sociale, regali, reazioni — non veniva
    // mai collegato). Le dirette si ELENCavano (listLivesFor è
    // sempre esistito e le regole Firestore pubblicate le
    // lasciano leggere: verifica sul backend vero il 2027-01-02),
    // ma GUARDARLE era impossibile. Ora il metodo c'è, specchio
    // di quello locale: il provider entra nel canale come
    // pubblico (ruolo audience) e aggancia il video del
    // conduttore al palco; videoFit «cover» = quadro intero a
    // tutto schermo (punto 8: prima «contain», quadro piccolo
    // con la parte nera).
    async watchLive(liveId, user, joinOptions = {}) {
      const live = await store.getById('lives', liveId);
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

    // Lo spettatore smette di guardare (1.7.8): mancava anche
    // questo nel cloud — stopLiveWatching nell'app lo chiama a
    // ogni uscita dalla diretta e la chiamata lanciava, rompendo
    // il giro di pulizia. Chiude la sessione di visione; la
    // diretta del conduttore non viene toccata.
    async stopWatchingLive() {
      try { await provider.stop(); } catch { /* sessione già chiusa */ }
      return { ok: true, errors: [] };
    },

    // Battito del conduttore (1.7.8, punto 1 — rete di
    // sicurezza): mentre la diretta è in onda, l'app del
    // conduttore riscrive «updatedAt» sul documento ogni ~2
    // minuti. Senza, una diretta lunga rischiava di cadere nel
    // filtro anti-residui (isLiveStale, 6 ore) degli elenchi
    // spettatore pur essendo viva. Solo il conduttore può
    // toccare il suo documento: gli altri ricevono un rifiuto
    // pulito e la schermata lo ignora.
    async touchLive(liveId, hostId) {
      const live = await store.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (String(live.hostId) !== String(hostId || '')) return { ok: false, errors: ['Solo il conduttore può tenere viva la sua diretta.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['La diretta non è in corso.'] };
      return store.update('lives', liveId, { updatedAt: new Date().toISOString() });
    },

    async getLive(liveId) {
      return store.getById('lives', liveId);
    },

    async followColleague(followerId, followedId) {
      const existing = await store.query('follows', f => f.followerId === followerId && f.followedId === followedId);
      if (existing.length) return { ok: true, errors: [], item: existing[0], alreadyFollowing: true };
      return store.insert('follows', { followerId: String(followerId || ''), followedId: String(followedId || '') });
    },

    async unfollowColleague(followerId, followedId) {
      const existing = await store.query('follows', f => f.followerId === followerId && f.followedId === followedId);
      if (!existing.length) return { ok: false, errors: ['Non segui questo collega.'] };
      return store.remove('follows', existing[0].id);
    },

    async isFollowing(followerId, followedId) {
      const existing = await store.query('follows', f => f.followerId === followerId && f.followedId === followedId);
      return existing.length > 0;
    },

    async listFollowers(userId) {
      return store.query('follows', f => f.followedId === userId);
    },

    async listFollowing(userId) {
      return store.query('follows', f => f.followerId === userId);
    },

    async listNotifications(userId) {
      return store.query('notifications', n => n.userId === userId);
    },

    async unreadNotificationCount(userId) {
      const unread = await store.query('notifications', n => n.userId === userId && !n.read);
      return unread.length;
    },

    async markNotificationRead(notificationId) {
      return store.update('notifications', notificationId, { read: true });
    },

    async markAllNotificationsRead(userId) {
      const unread = await store.query('notifications', n => n.userId === userId && !n.read);
      for (const notification of unread) await store.update('notifications', notification.id, { read: true });
      return { ok: true, errors: [], count: unread.length };
    },

    async listLives(stateFilter) {
      const items = await store.list('lives');
      return stateFilter ? items.filter(live => live.state === stateFilter) : items;
    },

    // Dirette visibili all'utente (1.4.2): le private solo a
    // conduttore e invitati — come nel servizio locale.
    // Deduplicate per id (1.4.3): la stessa diretta non deve
    // comparire più volte nelle liste di Home e Video.
    async listLivesFor(userId, stateFilter) {
      // Guardia di stantio (1.5.1): le dirette «in-diretta» senza
      // aggiornamenti da oltre 6 ore (es. dirette di test mai
      // chiuse) non compaiono più nelle liste di nessuno.
      // Raccolta da query vincolate (1.7.6): vedi collectLivesFor
      // sopra — la lista libera di «lives» è negata dalle regole.
      const items = dedupeById((await collectLivesFor(userId)).filter(live => liveVisibleTo(live, userId) && !isLiveStale(live)));
      return stateFilter ? items.filter(live => live.state === stateFilter) : items;
    },

    // --- Ospiti in diretta (1.4.2): specchio cloud del servizio
    // locale in live.js, con archivio asincrono. ---
    async inviteLiveGuest(liveId, host, guest) {
      const live = await store.getById('lives', liveId);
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
      const updated = await store.update('lives', liveId, { guestInvites: next, guestIds: [...new Set([...(live.guestIds || []), guestId])] });
      await store.insert('notifications', {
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

    async respondLiveGuestInvite(liveId, userId, accept) {
      const live = await store.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      const invite = liveGuestInvite(live, userId);
      if (!invite) return { ok: false, errors: ['Nessun invito per te in questa diretta.'] };
      if (invite.status !== 'invitato') return { ok: false, errors: ['Hai già risposto a questo invito.'] };
      const now = new Date().toISOString();
      const next = (live.guestInvites || []).map(g => String(g.userId) === String(userId)
        ? { ...g, status: accept ? 'accettato' : 'rifiutato', respondedAt: now }
        : g);
      return store.update('lives', liveId, { guestInvites: next });
    },

    // Lo SPETTATORE chiede di entrare in diretta (1.7.8):
    // esisteva solo nel servizio locale; nel cloud mancava e il
    // pulsante «🙋 Ospite» del rullo lanciava. Specchio della
    // versione locale (src/live.js): record ospite con stato
    // «richiesta» sul documento della diretta + notifica al
    // conduttore. Le regole Firestore pubblicate permettono già
    // a ogni iscritto di aggiornare i campi ospiti dei lives.
    async requestLiveGuest(liveId, user) {
      const live = await store.getById('lives', liveId);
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
      const updated = await store.update('lives', liveId, { guestInvites: next, guestIds: [...new Set([...(live.guestIds || []), userId])] });
      await store.insert('notifications', {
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

    // Il conduttore risponde a una RICHIESTA ospite (1.7.8):
    // anche questo esisteva solo in locale. Accettata → stato
    // «accettato» (lo spettatore va in onda con joinLiveGuest) e
    // notifica allo spettatore; rifiutata → stato «rifiutato».
    async respondLiveGuestRequest(liveId, hostId, userId, accept) {
      const live = await store.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (String(live.hostId) !== String(hostId || '')) return { ok: false, errors: ['Solo il conduttore può rispondere alle richieste.'] };
      const invite = liveGuestInvite(live, userId);
      if (!invite) return { ok: false, errors: ['Nessuna richiesta da questo spettatore.'] };
      if (invite.status !== 'richiesta') return { ok: false, errors: ['Hai già risposto a questa richiesta.'] };
      const now = new Date().toISOString();
      const next = (live.guestInvites || []).map(g => String(g.userId) === String(userId)
        ? { ...g, status: accept ? 'accettato' : 'rifiutato', respondedAt: now }
        : g);
      const updated = await store.update('lives', liveId, { guestInvites: next });
      await store.insert('notifications', {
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

    async joinLiveGuest(liveId, user, joinOptions = {}) {
      const live = await store.getById('lives', liveId);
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
      const updated = await store.update('lives', liveId, { guestInvites: next, onAirGuestIds: onAir });
      return { ok: true, errors: [], item: updated.item, streamMode: stream?.mode || provider.name, role: 'ospite' };
    },

    async leaveLiveGuest(liveId, userId, leaveOptions = {}) {
      const live = await store.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      const invite = liveGuestInvite(live, userId);
      if (!invite) return { ok: false, errors: ['Non sei ospite di questa diretta.'] };
      if (leaveOptions.leaveStream !== false) {
        try { await provider.stop(live); } catch { /* sessione già chiusa */ }
      }
      const next = (live.guestInvites || []).map(g => String(g.userId) === String(userId) ? { ...g, status: 'uscito' } : g);
      const onAir = (live.onAirGuestIds || []).filter(id => String(id) !== String(userId));
      const updated = await store.update('lives', liveId, { guestInvites: next, onAirGuestIds: onAir });
      return { ok: true, errors: [], item: updated.item };
    },

    async removeLiveGuest(liveId, hostId, userId) {
      const live = await store.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (String(live.hostId) !== String(hostId || '')) return { ok: false, errors: ['Solo il conduttore può rimuovere un ospite.'] };
      if (!liveGuestInvite(live, userId)) return { ok: false, errors: ['Ospite non trovato in questa diretta.'] };
      const next = (live.guestInvites || []).map(g => String(g.userId) === String(userId) ? { ...g, status: 'rimosso' } : g);
      const onAir = (live.onAirGuestIds || []).filter(id => String(id) !== String(userId));
      return store.update('lives', liveId, { guestInvites: next, onAirGuestIds: onAir, guestIds: (live.guestIds || []).filter(id => String(id) !== String(userId)) });
    },

    async listLiveGuests(liveId) {
      const live = await store.getById('lives', liveId);
      return live && Array.isArray(live.guestInvites) ? live.guestInvites : [];
    },

    async liveGuestInvitesFor(userId) {
      return store.query('lives', live => live.state === 'in-diretta'
        && (live.guestInvites || []).some(g => String(g.userId) === String(userId || '') && g.status === 'invitato'));
    },

    // --- Reazioni condivise (1.4.2): eventi nella collezione
    // «messages» condivisa, kind «reazione-diretta». ---
    async addLiveReaction(liveId, input) {
      const live = await store.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['Le reazioni sono aperte solo durante la diretta.'] };
      const kind = liveReactionKind(input?.kind);
      if (!kind) return { ok: false, errors: ['Reazione non valida.'] };
      return store.insert('messages', {
        fromId: String(input?.fromId || 'locale'),
        authorName: String(input?.authorName || ''),
        text: kind.icon,
        reaction: kind.id,
        liveId,
        kind: 'reazione-diretta'
      });
    },

    // Lettura sociale di UNA diretta (1.7.7): prima ogni giro
    // (ogni 4 secondi, per ogni spettatore) scaricava l'INTERA
    // collezione «messages» di TUTTE le dirette mai fatte e
    // filtrava in memoria — il meccanismo che il 2026-12-30 ha
    // esaurito la quota di letture. Ora la lettura è vincolata
    // al liveId (i documenti portano liveId e kind): si leggono
    // solo i messaggi di QUESTA diretta e si filtra per kind.
    // Senza query vincolate (adapter locale) resta il filtro in
    // memoria, che in locale non costa letture remote.
    async listLiveMessagesByKind(liveId, kind) {
      const all = typeof store.listWhereEqual === 'function'
        ? await store.listWhereEqual('messages', 'liveId', liveId)
        : await store.query('messages', message => message.liveId === liveId);
      return (all || []).filter(message => message.kind === kind);
    },

    async listLiveReactions(liveId) {
      const items = await this.listLiveMessagesByKind(liveId, 'reazione-diretta');
      return items
        .slice()
        .reverse()
        .sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    },

    async liveReactionCounts(liveId) {
      return liveReactionCounts(await this.listLiveReactions(liveId));
    },

    async addLiveComment(liveId, input) {
      const live = await store.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['I commenti sono aperti solo durante la diretta.'] };
      return store.insert('messages', {
        fromId: String(input?.fromId || 'locale'),
        authorName: String(input?.authorName || ''),
        text: String(input?.text || ''),
        liveId,
        kind: 'commento-diretta'
      });
    },

    async listLiveComments(liveId) {
      // Solo commenti veri: sottotitoli e reazioni (1.4.2) hanno
      // kind dedicati nella stessa collezione e restano fuori.
      const items = await this.listLiveMessagesByKind(liveId, 'commento-diretta');
      return items
        .slice()
        .reverse()
        .sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    },

    // Sottotitoli della diretta (vedi src/live.js): stessa collezione
    // «messages» dei commenti, kind «sottotitolo-diretta», pubblica
    // solo il conduttore; le regole Firestore esistenti coprono già
    // la collezione (creazione a proprio nome, lettura da iscritti).
    async addLiveCaption(liveId, input) {
      const live = await store.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['I sottotitoli sono aperti solo durante la diretta.'] };
      if (String(input?.fromId || '') !== String(live.hostId)) return { ok: false, errors: ['Solo il conduttore può pubblicare i sottotitoli.'] };
      return store.insert('messages', {
        fromId: String(input?.fromId || 'locale'),
        authorName: String(input?.authorName || ''),
        text: String(input?.text || ''),
        lang: String(input?.lang || 'it'),
        liveId,
        kind: 'sottotitolo-diretta'
      });
    },

    async listLiveCaptions(liveId) {
      const items = await this.listLiveMessagesByKind(liveId, 'sottotitolo-diretta');
      return items
        .slice()
        .reverse()
        .sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    },

    // --- Match in diretta (1.4.8) — specchio cloud del servizio
    // locale in src/live.js: stessa logica pura (sanitizeMatch,
    // matchScoreFromEvents, matchWinnerId), archivio Firestore.
    // Il campo match lo scrive il conduttore proprietario del
    // documento lives: le regole pubblicate lo permettono già.
    async startMatch(liveId, host, rival) {
      const live = await store.getById('lives', liveId);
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
      const updated = await store.update('lives', liveId, { match });
      if (!updated.ok) return updated;
      await store.insert('notifications', {
        userId: rivalId,
        type: 'match-diretta',
        liveId: live.id,
        hostId: live.hostId,
        hostName: live.hostName,
        text: `${live.hostName} ti ha sfidato in un match in diretta da ${MATCH_DURATION_SECONDS / 60} minuti: il pubblico decide con regali e like!`,
        read: false
      });
      if (pushSender) {
        try {
          await pushSender({
            userId: rivalId,
            title: 'Mani nel Mondo — match in diretta',
            body: `${live.hostName} ti ha sfidato in un match in diretta!`,
            data: { type: 'match-diretta', liveId: live.id }
          });
        } catch { /* push mancata: la notifica in app resta */ }
      }
      return { ok: true, errors: [], item: updated.item, match };
    },

    async sendMatchLike(liveId, input) {
      const live = await store.getById('lives', liveId);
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
      return store.insert('messages', {
        fromId,
        authorName: String(input?.authorName || ''),
        text: '👍',
        liveId,
        kind: 'like-match',
        targetId
      });
    },

    async listMatchLikes(liveId) {
      return store.query('messages', message => message.liveId === liveId && message.kind === 'like-match');
    },

    async matchStandings(liveId) {
      const live = await store.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      const match = sanitizeMatch(live.match);
      if (!match) return { ok: true, errors: [], match: null, standings: null, state: null, winnerId: null, remainingSeconds: 0, expired: false };
      const gifts = await store.query('gifts', g => String(g.liveId) === String(liveId));
      const likes = await store.query('messages', message => message.liveId === liveId && message.kind === 'like-match');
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

    async finishMatch(liveId, byUserId) {
      const live = await store.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      const match = sanitizeMatch(live.match);
      if (!match) return { ok: false, errors: ['Nessun match in questa diretta.'] };
      if (match.state === 'finito') return { ok: true, errors: [], item: live, match, alreadyFinished: true };
      const expired = Date.now() >= Date.parse(match.endsAt);
      if (!expired && String(byUserId || '') !== String(live.hostId)) {
        return { ok: false, errors: ['Il match si chiude allo scadere del tempo, o prima solo dal conduttore.'] };
      }
      const gifts = await store.query('gifts', g => String(g.liveId) === String(liveId));
      const likes = await store.query('messages', message => message.liveId === liveId && message.kind === 'like-match');
      const scores = matchScoreFromEvents(match, gifts, likes);
      const finished = {
        ...match,
        state: 'finito',
        winnerId: matchWinnerId(match, scores),
        finalScores: scores,
        finishedAt: new Date().toISOString()
      };
      const updated = await store.update('lives', liveId, { match: finished });
      if (!updated.ok) return updated;
      return { ok: true, errors: [], item: updated.item, match: finished, winnerId: finished.winnerId };
    }
  };
}

// Adapter dello spazio foto/video esterno (Cloudinary, config in
// src/media.js): con la configurazione compilata i video e le storie
// vengono caricati davvero fuori dal dispositivo; senza, i servizi
// media dichiarano l'errore e i file restano locali.
function cloudMediaStorageAdapter() {
  try { return isExternalMediaConfigured() ? createCloudinaryMediaStorage() : null; }
  catch { return null; }
}

// Prova VERA di raggiungibilità del cloud (regola fissata dopo il
// blocco del 2026-12-28: mai più «Cloud attivo» sulla fiducia).
// L'inizializzazione dell'SDK NON basta: nelle build 1.1.1/1.2.0
// l'SDK si inizializzava ma Android negava ogni chiamata di rete
// (permesso INTERNET assente dal manifest) e l'app dichiarava il
// cloud attivo mentre registrazione e accesso fallivano. Questa
// prova fa una chiamata HTTP reale all'endpoint REST di Firestore
// del progetto: QUALUNQUE risposta HTTP (anche 403 PERMISSION_DENIED
// da sloggati, che è la risposta attesa senza login) prova che rete
// e backend rispondono; se la richiesta non parte o non arriva
// (rete bloccata, timeout), la prova fallisce e restituisce il
// codice/nome vero dell'errore, da mostrare all'utente come
// dettaglio tecnico invece di un generico «Senza connessione».
// Dal 1.4.3 la prova è solo un INDICATORE (badge e diagnostica):
// il suo fallimento non sceglie più i servizi — vedi
// createBackendServices qui sotto.
export const probeBackendReachable = async (config, options = {}) => {
  const doFetch = typeof options.fetchImpl === 'function'
    ? options.fetchImpl
    : (typeof fetch === 'function' ? fetch : null);
  if (!doFetch) return { ok: false, code: 'probe/fetch-non-disponibile' };
  const projectId = config && typeof config.projectId === 'string' ? config.projectId : '';
  if (!projectId) return { ok: false, code: 'probe/config-senza-progetto' };
  const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/profiles?pageSize=1`;
  const timeoutMs = Math.max(0, Number(options.probeTimeoutMs ?? 10000) || 0);
  let timer = null;
  try {
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    if (controller && timeoutMs > 0) timer = setTimeout(() => controller.abort(), timeoutMs);
    const response = await doFetch(url, { method: 'GET', signal: controller ? controller.signal : undefined });
    return { ok: true, status: response && typeof response.status === 'number' ? response.status : 0 };
  } catch (error) {
    const name = error && typeof error.name === 'string' && error.name ? error.name : 'fetch-failed';
    return { ok: false, code: name === 'AbortError' ? 'probe/timeout' : `probe/${name}` };
  } finally {
    if (timer) clearTimeout(timer);
  }
};

// Selettore del backend: con la configurazione compilata prepara gli
// adapter Firebase; in ogni altro caso (segnaposto, SDK non caricato)
// restituisce gli adapter locali. È il punto unico da cui le
// schermate prendono i servizi: account, archivio dati, media,
// storie e dirette, locali sincroni oppure cloud asincroni.
// Con la configurazione compilata l'inizializzazione viene RITENTATA
// (options.retries, predefinito 3 tentativi con attesa crescente,
// options.sleep iniettabile dai test): un intoppo passeggero al primo
// avvio — WebView fredda, rete che si sta collegando — non deve più
// condannare l'app alla modalità locale in silenzio. Se l'SDK non si
// inizializza proprio in nessun tentativo, il risultato dichiara il
// ripiego nel campo «fallback» e le schermate lo mostrano con
// l'avviso di riprova.
// PROVA DI RETE (options.probe === true, lo passa l'app vera in
// src/app.js) — SEMANTICA 1.4.3: la prova è solo INDICATIVA. Fino
// alla 1.4.2 un suo fallimento faceva ricadere TUTTI i servizi in
// locale anche con SDK inizializzato e configurazione valida: nella
// WebView Capacitor la singola fetch REST può fallire (origine
// diversa, rete lenta all'avvio) mentre Auth e Firestore via SDK
// funzionano — ed era impossibile entrare con l'account cloud
// (blocco accesso di Ivan e Laura sulla 1.4.2). Ora: se l'SDK si
// inizializza, i servizi sono quelli Firebase SEMPRE; l'esito della
// prova viaggia nel risultato («probeOk» e, se fallita,
// «probeError» col codice vero) e serve solo al badge e ai
// ritentativi in background dell'app, mai più a scegliere i servizi.
export const createBackendServices = async (options = {}) => {
  const config = options.config || FIREBASE_CONFIG;
  const storageAdapter = cloudMediaStorageAdapter();
  const local = () => {
    const localStore = createDataStore(options.storage);
    return {
      mode: 'locale',
      accountService: createAccountService(options.storage),
      // Telefono/contatti (1.7.0): solo cloud — in locale il
      // servizio è null e le schermate lo dichiarano.
      phoneService: null,
      dataStore: localStore,
      mediaService: createMediaService(localStore, { storageAdapter }),
      storyService: createStoryService(localStore, { storageAdapter }),
      liveService: createLiveService(localStore, createAgoraStreamingProvider())
    };
  };
  if (!isFirebaseConfigured(config)) return local();
  const maxAttempts = Math.max(1, Math.floor(Number(options.retries ?? 3)) || 1);
  const retryDelayMs = Math.max(0, Number(options.retryDelayMs ?? 900) || 0);
  const sleep = typeof options.sleep === 'function'
    ? options.sleep
    : (ms => new Promise(resolve => setTimeout(resolve, ms)));
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const backend = await initFirebase(config, options);
    if (backend) {
      const cloudStore = createFirestoreDataStore(backend.db);
      const services = {
        mode: 'firebase',
        attempts: attempt,
        accountService: createFirebaseAccountService(backend.auth, backend.db),
        // Telefono e contatti (1.7.0): Phone Auth + indice hash.
        // ensureProfile crea il profilo di chi si registra col
        // telefono (stessa forma della registrazione email);
        // loadProfile legge il profilo pubblico per uid.
        phoneService: createFirebasePhoneService({
          auth: backend.auth,
          db: backend.db,
          sdk: backend.sdk,
          loadProfile: async uid => {
            const snap = await backend.db.collection('profiles').doc(uid).get();
            return snap && snap.exists ? fbPublicProfile(uid, snap.data()) : null;
          },
          ensureProfile: async (uid, seed = {}) => {
            const now = new Date().toISOString();
            const profile = {
              email: '',
              name: String(seed.name || '').trim(),
              occupation: String(seed.occupation || '').trim(),
              country: String(seed.country || '').trim(),
              bio: '',
              photoURL: '',
              createdAt: now,
              updatedAt: now
            };
            await backend.db.collection('profiles').doc(uid).set(profile);
            const user = backend.auth.currentUser;
            if (user && typeof user.updateProfile === 'function' && profile.name) {
              try { await user.updateProfile({ displayName: profile.name }); } catch { /* nome solo sul profilo */ }
            }
            return fbPublicProfile(uid, profile, user);
          }
        }),
        dataStore: cloudStore,
        mediaService: createCloudMediaService(cloudStore, { storageAdapter }),
        storyService: createCloudStoryService(cloudStore, { storageAdapter }),
        liveService: createCloudLiveService(cloudStore, createAgoraStreamingProvider(), { pushSender: options.pushSender })
      };
      if (options.probe === true) {
        // Prova indicativa (1.4.3): si esegue una volta sola, NON
        // consuma tentativi e NON cambia i servizi scelti. Il suo
        // esito resta nel risultato per badge e diagnostica.
        const probe = await probeBackendReachable(config, options);
        services.probeOk = probe.ok;
        if (!probe.ok) services.probeError = probe.code;
      }
      return services;
    }
    if (attempt < maxAttempts && retryDelayMs > 0) await sleep(retryDelayMs * attempt);
  }
  return { ...local(), fallback: 'firebase-non-raggiungibile', attempts: maxAttempts };
};
