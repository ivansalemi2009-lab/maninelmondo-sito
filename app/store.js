// ARCHIVIO DATI UNICO — fondamenta Blocco 4 della versione definitiva.
//
// Un solo livello dati per le funzioni dell'app: profili, annunci di
// lavoro, mercatino, recensioni, messaggi, momenti, video, dirette.
// Interfaccia unica: insert / getById / list / query / update / remove /
// count per collezione. Adapter attivo: LOCALE (localStorage o memoria).
// Quando il progetto Firebase sarà creato, l'adapter Firestore avrà la
// stessa interfaccia e le funzioni non cambieranno.

export const DATA_STORAGE_KEY = 'mani-nel-mondo-data-v1';

export const DATA_COLLECTIONS = ['profiles', 'jobPosts', 'marketItems', 'reviews', 'messages', 'moments', 'videos', 'lives', 'follows', 'notifications', 'stories',
  // Collezioni delle funzioni «Novità» (i 30 servizi della sezione
  // Novità, vedi src/novita.js): domande ai mestieri, gruppi, turni,
  // SOS, listino, colleghi, maestri, notte, sfide, radio, lezioni,
  // storie di famiglia, fiera, prima/dopo, trucchi, badge, segnala-
  // zioni di passaparola e voti della foto del turno.
  'questions', 'groups', 'shiftSwaps', 'sosRequests', 'priceItems', 'colleagueSearches', 'mentorOffers', 'nightPosts', 'challenges', 'radioPosts', 'lessons', 'familyStories', 'fairEvents', 'beforeAfter', 'tricks', 'badges', 'referrals', 'photoVotes',
  // Completamento 2026-12-28: risultati dei mini-giochi dei Mestieri
  // (punti classifica), regali virtuali delle dirette e registro
  // monete del portafoglio interno.
  'gameResults', 'gifts', 'coinLedger'];

function dataRandomHex(bytes) {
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

function dataId(prefix, now = new Date()) {
  return `${prefix}-${now.getTime()}-${dataRandomHex(6)}`;
}

export function validateJobPost(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.title ?? '').trim()) errors.push('Inserisci il titolo dell’annuncio.');
  if (!String(data.occupation ?? '').trim()) errors.push('Indica il mestiere cercato o offerto.');
  if (!String(data.country ?? '').trim()) errors.push('Indica il Paese dell’annuncio.');
  if (String(data.title ?? '').length > 90) errors.push('Titolo troppo lungo: massimo 90 caratteri.');
  if (String(data.description ?? '').length > 600) errors.push('Descrizione troppo lunga: massimo 600 caratteri.');
  if (data.kind !== undefined && !['cerco', 'offro'].includes(data.kind)) errors.push('Tipo annuncio non valido: cerco oppure offro.');
  return errors;
}

export function validateMarketItem(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.title ?? '').trim()) errors.push('Inserisci il nome dell’attrezzo.');
  if (String(data.title ?? '').length > 90) errors.push('Titolo troppo lungo: massimo 90 caratteri.');
  if (String(data.description ?? '').length > 600) errors.push('Descrizione troppo lunga: massimo 600 caratteri.');
  if (data.priceCents !== undefined && (!Number.isFinite(Number(data.priceCents)) || Number(data.priceCents) < 0)) errors.push('Prezzo non valido.');
  if (data.status !== undefined && !['disponibile', 'riservato', 'venduto'].includes(data.status)) errors.push('Stato annuncio non valido.');
  return errors;
}

export function validateReview(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.targetProfileId ?? '').trim()) errors.push('Manca il profilo recensito.');
  const rating = Number(data.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) errors.push('Valutazione non valida: da 1 a 5 stelle.');
  if (String(data.text ?? '').length > 400) errors.push('Recensione troppo lunga: massimo 400 caratteri.');
  return errors;
}

export function validateMessage(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.text ?? '').trim()) errors.push('Il messaggio è vuoto.');
  if (String(data.text ?? '').length > 1000) errors.push('Messaggio troppo lungo: massimo 1000 caratteri.');
  if (!String(data.fromId ?? '').trim()) errors.push('Manca il mittente del messaggio.');
  return errors;
}

export function validateFollow(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.followerId ?? '').trim()) errors.push('Manca chi segue.');
  if (!String(data.followedId ?? '').trim()) errors.push('Manca il collega da seguire.');
  if (String(data.followerId ?? '') && String(data.followerId) === String(data.followedId)) errors.push('Non puoi seguire te stesso.');
  return errors;
}

export function validateNotification(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.userId ?? '').trim()) errors.push('Manca il destinatario della notifica.');
  if (!String(data.type ?? '').trim()) errors.push('Manca il tipo di notifica.');
  if (!String(data.text ?? '').trim()) errors.push('Manca il testo della notifica.');
  if (String(data.text ?? '').length > 300) errors.push('Testo notifica troppo lungo: massimo 300 caratteri.');
  return errors;
}

export function validateStory(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.ownerName ?? '').trim()) errors.push('Manca l’autore della storia.');
  if (!['foto', 'video'].includes(data.mediaType)) errors.push('La storia deve essere una foto o un video.');
  if (data.mediaType === 'video' && Number.isFinite(Number(data.durationSec)) && Number(data.durationSec) > 120) errors.push('Video troppo lungo per una storia: massimo 120 secondi.');
  if (String(data.caption ?? '').length > 200) errors.push('Testo della storia troppo lungo: massimo 200 caratteri.');
  return errors;
}

// --- Validatori delle funzioni «Novità» --------------------------------

function novitaRequired(data, field, message, errors) {
  if (!String(data[field] ?? '').trim()) errors.push(message);
}
function novitaMax(data, field, max, label, errors) {
  if (String(data[field] ?? '').length > max) errors.push(`${label}: massimo ${max} caratteri.`);
}

export function validateQuestion(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'text', 'Scrivi la domanda.', errors);
  novitaRequired(data, 'occupation', 'Indica il mestiere a cui chiedere.', errors);
  novitaRequired(data, 'authorName', 'Manca l’autore della domanda.', errors);
  novitaMax(data, 'text', 500, 'Domanda troppo lunga', errors);
  return errors;
}

export function validateGroup(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'name', 'Inserisci il nome del gruppo.', errors);
  novitaRequired(data, 'occupation', 'Indica il mestiere del gruppo.', errors);
  novitaRequired(data, 'city', 'Indica la città o la zona del gruppo.', errors);
  novitaMax(data, 'name', 90, 'Nome troppo lungo', errors);
  return errors;
}

export function validateShiftSwap(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'occupation', 'Indica il mestiere.', errors);
  novitaRequired(data, 'offerText', 'Descrivi il turno che offri.', errors);
  novitaMax(data, 'offerText', 300, 'Testo troppo lungo', errors);
  novitaMax(data, 'wantText', 300, 'Testo troppo lungo', errors);
  return errors;
}

export function validateSosRequest(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'text', 'Descrivi l’emergenza.', errors);
  novitaRequired(data, 'city', 'Indica la città o la zona.', errors);
  novitaMax(data, 'text', 300, 'Testo troppo lungo', errors);
  if (data.state !== undefined && !['aperta', 'risolta'].includes(data.state)) errors.push('Stato SOS non valido.');
  return errors;
}

export function validatePriceItem(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'jobTitle', 'Indica il lavoro (es. sostituzione caldaia).', errors);
  novitaRequired(data, 'occupation', 'Indica il mestiere.', errors);
  novitaRequired(data, 'priceText', 'Indica il prezzo vero (es. 250 €).', errors);
  novitaMax(data, 'jobTitle', 90, 'Titolo troppo lungo', errors);
  novitaMax(data, 'priceText', 120, 'Prezzo troppo lungo', errors);
  return errors;
}

export function validateColleagueSearch(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'lookingFor', 'Indica il nome del collega che cerchi.', errors);
  novitaMax(data, 'lookingFor', 90, 'Nome troppo lungo', errors);
  novitaMax(data, 'text', 300, 'Testo troppo lungo', errors);
  return errors;
}

export function validateMentorOffer(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!['maestro', 'apprendista'].includes(data.role)) errors.push('Ruolo non valido: maestro oppure apprendista.');
  novitaRequired(data, 'occupation', 'Indica il mestiere.', errors);
  novitaRequired(data, 'text', 'Racconta in breve chi sei e cosa cerchi.', errors);
  novitaMax(data, 'text', 400, 'Testo troppo lungo', errors);
  return errors;
}

export function validateNightPost(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'text', 'Scrivi il tuo messaggio della notte.', errors);
  novitaMax(data, 'text', 200, 'Testo troppo lungo', errors);
  return errors;
}

export function validateChallenge(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'title', 'Inserisci il titolo della sfida.', errors);
  novitaRequired(data, 'country', 'Indica la tua nazione.', errors);
  novitaMax(data, 'title', 90, 'Titolo troppo lungo', errors);
  novitaMax(data, 'text', 300, 'Testo troppo lungo', errors);
  return errors;
}

export function validateRadioPost(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'title', 'Inserisci il titolo della storia audio.', errors);
  novitaRequired(data, 'text', 'Scrivi la storia: verrà letta a voce dall’app.', errors);
  novitaMax(data, 'title', 90, 'Titolo troppo lungo', errors);
  novitaMax(data, 'text', 1000, 'Storia troppo lunga', errors);
  return errors;
}

export function validateLesson(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'title', 'Inserisci il titolo della lezione.', errors);
  novitaRequired(data, 'occupation', 'Indica il mestiere spiegato.', errors);
  novitaRequired(data, 'text', 'Scrivi la spiegazione.', errors);
  novitaMax(data, 'title', 90, 'Titolo troppo lungo', errors);
  novitaMax(data, 'text', 1000, 'Spiegazione troppo lunga', errors);
  return errors;
}

export function validateFamilyStory(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'title', 'Inserisci il titolo della storia.', errors);
  novitaRequired(data, 'text', 'Racconta la storia di famiglia.', errors);
  novitaMax(data, 'title', 90, 'Titolo troppo lungo', errors);
  novitaMax(data, 'text', 600, 'Storia troppo lunga', errors);
  return errors;
}

export function validateFairEvent(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'title', 'Inserisci il titolo dell’evento.', errors);
  novitaRequired(data, 'date', 'Indica la data dell’evento.', errors);
  novitaRequired(data, 'occupation', 'Indica il mestiere presentato.', errors);
  novitaMax(data, 'title', 90, 'Titolo troppo lungo', errors);
  novitaMax(data, 'text', 400, 'Testo troppo lungo', errors);
  return errors;
}

export function validateBeforeAfter(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'title', 'Inserisci il titolo del lavoro.', errors);
  novitaRequired(data, 'beforeText', 'Racconta com’era PRIMA.', errors);
  novitaRequired(data, 'afterText', 'Racconta com’è DOPO il tuo lavoro.', errors);
  novitaMax(data, 'title', 90, 'Titolo troppo lungo', errors);
  novitaMax(data, 'beforeText', 400, 'Testo troppo lungo', errors);
  novitaMax(data, 'afterText', 400, 'Testo troppo lungo', errors);
  return errors;
}

export function validateTrick(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'title', 'Inserisci il titolo del trucco.', errors);
  novitaRequired(data, 'occupation', 'Indica il mestiere.', errors);
  novitaRequired(data, 'text', 'Racconta il trucco in poche righe.', errors);
  novitaMax(data, 'title', 90, 'Titolo troppo lungo', errors);
  novitaMax(data, 'text', 300, 'Trucco troppo lungo', errors);
  return errors;
}

export function validateBadge(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'occupation', 'Indica il mestiere da verificare.', errors);
  const years = Number(data.years);
  if (!Number.isInteger(years) || years < 0 || years > 80) errors.push('Anni di mestiere non validi: da 0 a 80.');
  return errors;
}

export function validateReferral(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'workerName', 'Manca il lavoratore segnalato.', errors);
  return errors;
}

export function validatePhotoVote(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'storyId', 'Manca la storia votata.', errors);
  novitaRequired(data, 'userId', 'Manca chi vota.', errors);
  return errors;
}

// Giochi dei Mestieri (sezione Sfide): i giochi ammessi e il tetto di
// punteggio per partita. I punti veri li calcola il servizio Novità
// (src/novita.js, GAME_DEFS): qui il validatore fa da seconda rete,
// così un punteggio gonfiato non entra nell'archivio.
export const GAME_RESULT_LIMITS = { 'indovina-mestiere': 5, 'quiz-lampo': 8, 'memoria-attrezzi': 6, 'vero-o-falso': 6, 'ordine-fasi': 5, 'attrezzo-giusto': 5, 'mestiere-attrezzo': 5, 'mestiere-quiz': 5, 'mestiere-sicurezza': 6, 'mestiere-fasi': 5 };

export function validateGameResult(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'userId', 'Manca chi ha giocato.', errors);
  novitaRequired(data, 'userName', 'Manca il nome di chi ha giocato.', errors);
  const limit = GAME_RESULT_LIMITS[String(data.game || '')];
  if (!limit) errors.push('Gioco non riconosciuto.');
  const score = Number(data.score);
  if (!Number.isInteger(score) || score < 0 || (limit && score > limit)) errors.push('Punteggio della partita non valido.');
  const points = Number(data.points);
  if (!Number.isInteger(points) || points < 0 || (limit && points > limit)) errors.push('Punti della partita non validi.');
  return errors;
}

// Regali virtuali nelle dirette: il catalogo dei regali (id e costo
// in monete) vive in src/live.js (GIFT_CATALOG); qui si valida la
// forma del record: chi manda, chi riceve, quale diretta, quale
// regalo e quante monete.
export function validateGift(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'fromId', 'Manca chi manda il regalo.', errors);
  novitaRequired(data, 'toId', 'Manca chi riceve il regalo.', errors);
  novitaRequired(data, 'liveId', 'Manca la diretta del regalo.', errors);
  novitaRequired(data, 'giftId', 'Manca il regalo scelto.', errors);
  if (data.fromId && data.toId && String(data.fromId) === String(data.toId)) errors.push('Non puoi mandare un regalo a te stesso.');
  const coins = Number(data.coins);
  if (!Number.isInteger(coins) || coins <= 0 || coins > 100000) errors.push('Costo in monete del regalo non valido.');
  return errors;
}

// Registro monete (portafoglio interno): ogni movimento è una riga
// con delta positivo (accredito) o negativo (addebito); il saldo è
// la somma delle righe dell'utente. Nessun movimento si cancella.
export function validateCoinEntry(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'userId', 'Manca il proprietario delle monete.', errors);
  const delta = Number(data.delta);
  if (!Number.isInteger(delta) || delta === 0 || Math.abs(delta) > 1000000) errors.push('Movimento monete non valido.');
  const reasons = ['bonus-benvenuto', 'acquisto', 'regalo-inviato', 'regalo-ricevuto'];
  if (!reasons.includes(String(data.reason || ''))) errors.push('Motivo del movimento monete non valido.');
  return errors;
}

const DATA_VALIDATORS = { jobPosts: validateJobPost, marketItems: validateMarketItem, reviews: validateReview, messages: validateMessage, follows: validateFollow, notifications: validateNotification, stories: validateStory,
  questions: validateQuestion, groups: validateGroup, shiftSwaps: validateShiftSwap, sosRequests: validateSosRequest, priceItems: validatePriceItem, colleagueSearches: validateColleagueSearch, mentorOffers: validateMentorOffer, nightPosts: validateNightPost, challenges: validateChallenge, radioPosts: validateRadioPost, lessons: validateLesson, familyStories: validateFamilyStory, fairEvents: validateFairEvent, beforeAfter: validateBeforeAfter, tricks: validateTrick, badges: validateBadge, referrals: validateReferral, photoVotes: validatePhotoVote,
  gameResults: validateGameResult, gifts: validateGift, coinLedger: validateCoinEntry };

export function sanitizeDataStore(value) {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const clean = {};
  for (const name of DATA_COLLECTIONS) {
    const items = Array.isArray(source[name]) ? source[name] : [];
    clean[name] = items.filter(item => item && typeof item === 'object' && !Array.isArray(item) && typeof item.id === 'string' && item.id);
  }
  return clean;
}

export function createDataStore(storage) {
  const backend = storage || (() => {
    try { if (globalThis.localStorage) return globalThis.localStorage; } catch { /* senza localStorage */ }
    const map = new Map();
    return { getItem: k => (map.has(k) ? map.get(k) : null), setItem: (k, v) => { map.set(k, String(v)); }, removeItem: k => { map.delete(k); } };
  })();
  const load = () => {
    try { return sanitizeDataStore(JSON.parse(backend.getItem(DATA_STORAGE_KEY) || '{}')); }
    catch { return sanitizeDataStore({}); }
  };
  const save = data => backend.setItem(DATA_STORAGE_KEY, JSON.stringify(data));
  const checkCollection = name => { if (!DATA_COLLECTIONS.includes(name)) throw new Error(`Collezione sconosciuta: ${name}`); };

  return {
    collections: [...DATA_COLLECTIONS],

    insert(collection, record) {
      checkCollection(collection);
      const validator = DATA_VALIDATORS[collection];
      const errors = validator ? validator(record) : [];
      if (errors.length) return { ok: false, errors };
      const data = load();
      const now = new Date().toISOString();
      const item = { ...(record || {}), id: (record && typeof record.id === 'string' && record.id) || dataId(collection), createdAt: (record && record.createdAt) || now, updatedAt: now };
      data[collection].unshift(item);
      save(data);
      return { ok: true, errors: [], item };
    },

    getById(collection, id) {
      checkCollection(collection);
      return load()[collection].find(item => item.id === id) || null;
    },

    list(collection) {
      checkCollection(collection);
      return [...load()[collection]];
    },

    query(collection, predicate) {
      checkCollection(collection);
      const items = load()[collection];
      return typeof predicate === 'function' ? items.filter(predicate) : [...items];
    },

    update(collection, id, patch) {
      checkCollection(collection);
      const data = load();
      const index = data[collection].findIndex(item => item.id === id);
      if (index < 0) return { ok: false, errors: ['Elemento non trovato.'] };
      const next = { ...data[collection][index], ...(patch || {}), id, updatedAt: new Date().toISOString() };
      const validator = DATA_VALIDATORS[collection];
      const errors = validator ? validator(next) : [];
      if (errors.length) return { ok: false, errors };
      data[collection][index] = next;
      save(data);
      return { ok: true, errors: [], item: next };
    },

    remove(collection, id) {
      checkCollection(collection);
      const data = load();
      const before = data[collection].length;
      data[collection] = data[collection].filter(item => item.id !== id);
      if (data[collection].length === before) return { ok: false, errors: ['Elemento non trovato.'] };
      save(data);
      return { ok: true, errors: [] };
    },

    count(collection) {
      checkCollection(collection);
      return load()[collection].length;
    },

    clearAll() {
      backend.removeItem(DATA_STORAGE_KEY);
      return { ok: true, errors: [] };
    }
  };
}
