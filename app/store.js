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
  'gameResults', 'gifts', 'coinLedger',
  // Gruppi social (release 1.5.8): post delle bacheche dei
  // gruppi e loro commenti (i gruppi stanno nella collezione
  // «groups» condivisa con le Novità).
  'groupPosts', 'groupComments',
  // Sfide tra persone ai giochi (release 1.2.6): sfide asincrone
  // con sfidante, sfidato, gioco, mestiere e punteggi.
  'gameChallenges',
  // Video generati con AI (release 1.3.0): richieste degli utenti
  // con tipo, livello, durata, costo in monete e stato.
  'aiVideos',
  // Chat private e videochiamate (release 1.3.0): conversazioni a
  // due partecipanti (i messaggi vivono nella sottocollezione
  // conversations/{id}/messages, vedi CHAT_MESSAGES_PATTERN) e
  // chiamate uno-a-uno con stato e motivo di chiusura.
  'conversations', 'calls',
  // Mani nel Mondo Shop (blocco E, release 1.3.0): prodotti dei
  // commercianti e aste in diretta (le offerte vivono nella
  // sottocollezione liveAuctions/{id}/bids).
  'liveProducts', 'liveAuctions',
  // Pagamenti veloci Stripe Connect (blocco F): ordini Shop con
  // commissione piattaforma 6%, stato e scadenza di pagamento.
  'orders',
  // Like alle storie (release 1.4.9): un documento per storia e
  // persona (id «{storyId}__{uid}», campo fromId = chi mette like).
  // Commenti e reazioni ai momenti NON sono qui: vivono nelle
  // sottocollezioni dinamiche moments/{id}/comments e
  // moments/{id}/reactions (pattern sotto, come i messaggi chat).
  'storyLikes',
  // Premio video visti (release 1.5.4): visualizzazioni uniche
  // dei video pubblicati (videoViews, un documento per video e
  // spettatore, id «{videoId}__{uid}») e premio una tantum
  // accreditato (videoPrizes, un documento per utente, id = uid).
  'videoViews', 'videoPrizes',
  // Reazioni emoji ai messaggi di chat (1.5.5).
  'chatReactions',
  // Sticker personali della chat (release 1.7.1, punto 14):
  // un documento per sticker creato da una foto dell'utente
  // (proprietario ownerId, indirizzo del file ritagliato).
  'stickers',
  // Calendario personale (release 1.7.1, punto 19): un
  // documento per evento, solo del proprietario.
  'calendarEvents',
  // Collegamento Spotify pubblico (1.7.1, punto 20): solo
  // nome e id Spotify dell'utente; lo scrive il SERVER dopo
  // il login ufficiale (il refresh token non sta qui).
  'spotifyLinks'];

// I messaggi di una conversazione privata stanno nella
// sottocollezione Firestore conversations/{id}/messages: il nome
// della collezione è dinamico e gli adapter (locale e Firestore)
// lo riconoscono da questo schema.
export const CHAT_MESSAGES_PATTERN = /^conversations\/[^/]+\/messages$/;
export function isChatMessagesCollection(name) {
  return typeof name === 'string' && CHAT_MESSAGES_PATTERN.test(name);
}

export const AUCTION_BIDS_PATTERN = /^liveAuctions\/[^/]+\/bids$/;
export function isAuctionBidsCollection(name) {
  return typeof name === 'string' && AUCTION_BIDS_PATTERN.test(name);
}

// Commenti e reazioni ai momenti/post (release 1.4.9): vivono nelle
// sottocollezioni Firestore moments/{id}/comments e
// moments/{id}/reactions, nomi dinamici come i messaggi delle chat.
// Prima della 1.4.9 commenti e reazioni erano SOLO locali (stato sul
// dispositivo): gli altri telefoni non li vedevano mai.
export const MOMENT_COMMENTS_PATTERN = /^moments\/[^/]+\/comments$/;
export function isMomentCommentsCollection(name) {
  return typeof name === 'string' && MOMENT_COMMENTS_PATTERN.test(name);
}

export const MOMENT_REACTIONS_PATTERN = /^moments\/[^/]+\/reactions$/;
export function isMomentReactionsCollection(name) {
  return typeof name === 'string' && MOMENT_REACTIONS_PATTERN.test(name);
}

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

// --- Commenti, reazioni ai momenti e like alle storie (1.4.9) --------
// Tipi di reazione ai momenti: «like» è il «Mi emoziona» del feed,
// «complimenti» è la reazione tipica di Mani nel Mondo. Un documento
// per persona, momento e tipo (id «{tipo}__{uid}»): mettere e
// togliere la reazione è creare o cancellare il PROPRIO documento.
export const MOMENT_REACTION_KINDS = ['like', 'complimenti'];

// Reazioni libere (1.5.5): oltre a like/complimenti, una reazione
// può essere QUALSIASI singola emoji scelta dal selettore
// completo (es. 🔥, ❤️, 👨‍🔧 ZWJ, 🇮🇹 bandiera, 1️⃣ keycap).
// Testo libero NON è una reazione: niente lettere, niente spazi,
// serve almeno un pittogramma (o una coppia di indicatori
// regionali, o una sequenza keycap).
const EMOJI_KIND_PATTERN = /^(?:\p{Regional_Indicator}{2}|[0-9#*]️?\u20E3|(?:\p{Extended_Pictographic}|️|‍|[\u{1F3FB}-\u{1F3FF}])+)$/u;

export function isFreeEmojiKind(kind) {
  const value = String(kind || '');
  if (!value || value.length > 16) return false;
  if (/\s/u.test(value)) return false;
  return EMOJI_KIND_PATTERN.test(value);
}

export function validateMomentComment(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.authorId ?? '').trim()) errors.push('Commento senza autore.');
  if (!String(data.authorName ?? '').trim()) errors.push('Commento senza nome dell’autore.');
  const text = String(data.text ?? '').trim();
  if (!text) errors.push('Scrivi il commento prima di inviarlo.');
  if (text.length > 500) errors.push('Commento troppo lungo: massimo 500 caratteri.');
  return errors;
}

export function validateMomentReaction(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.fromId ?? '').trim()) errors.push('Reazione senza autore.');
  // Tipi classici oppure una singola emoji libera (1.5.5).
  if (!MOMENT_REACTION_KINDS.includes(data.kind) && !isFreeEmojiKind(data.kind)) errors.push('Tipo di reazione non valido.');
  return errors;
}

// Reazione emoji a un MESSAGGIO di chat (1.5.5): un documento per
// messaggio e persona (id «{messageId}__{uid}»): la persona ha UNA
// reazione per messaggio; cambiarla aggiorna il doc, ritoccare la
// stessa la toglie (lo decide il servizio in src/chat.js). kind è
// sempre una singola emoji libera.
export function validateChatReaction(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.messageId ?? '').trim()) errors.push('Reazione senza messaggio.');
  if (!String(data.conversationId ?? '').trim()) errors.push('Reazione senza conversazione.');
  if (!String(data.fromId ?? '').trim()) errors.push('Reazione senza autore.');
  if (!isFreeEmojiKind(data.kind)) errors.push('Reazione non valida: serve una singola emoji.');
  return errors;
}

export function validateStoryLike(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.storyId ?? '').trim()) errors.push('Like senza storia.');
  if (!String(data.fromId ?? '').trim()) errors.push('Like senza autore.');
  // Like multipli (1.5.2): il documento porta «count», quanti
  // like ha dato quella persona a quella storia. Se presente
  // deve essere un intero tra 1 e 100; i documenti nati prima
  // della 1.5.2 non lo hanno e valgono 1 (assenza accettata).
  if (data.count !== undefined && data.count !== null) {
    if (!Number.isInteger(data.count) || data.count < 1 || data.count > 100) {
      errors.push('Conteggio like non valido: deve essere un intero tra 1 e 100.');
    }
  }
  return errors;
}

// Visualizzazione unica di un video pubblicato (release 1.5.4,
// Premio video): un documento per video e spettatore. L'autore
// del video non conta MAI come visualizzazione di se stesso.
export function validateVideoView(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.videoId ?? '').trim()) errors.push('Visualizzazione senza video.');
  if (!String(data.viewerId ?? '').trim()) errors.push('Visualizzazione senza spettatore.');
  if (!String(data.authorId ?? '').trim()) errors.push('Visualizzazione senza autore del video.');
  if (String(data.viewerId || '') && String(data.viewerId || '') === String(data.authorId || '')) {
    errors.push('L’autore non conta come visualizzazione del proprio video.');
  }
  return errors;
}

// Premio video visti (release 1.5.4): un solo documento per
// utente (id = uid), accredito una tantum di 250 monete a 100
// video qualificati. Importo e traguardo sono quelli decisi da
// Ivan: il validatore li fissa, un documento diverso è rifiutato.
export function validateVideoPrize(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.userId ?? '').trim()) errors.push('Premio senza utente.');
  if (!Number.isInteger(data.coins) || data.coins !== 250) errors.push('Importo del premio non valido: deve essere 250 monete.');
  if (data.qualifiedCount !== undefined && data.qualifiedCount !== null) {
    if (!Number.isInteger(data.qualifiedCount) || data.qualifiedCount < 100) {
      errors.push('Conteggio video qualificati non valido per il premio: minimo 100.');
    }
  }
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
export const GAME_RESULT_LIMITS = { 'indovina-mestiere': 5, 'quiz-lampo': 8, 'memoria-attrezzi': 6, 'vero-o-falso': 6, 'ordine-fasi': 5, 'attrezzo-giusto': 5, 'mestiere-attrezzo': 5, 'mestiere-quiz': 5, 'mestiere-sicurezza': 6, 'mestiere-fasi': 5, 'acchiappa-attrezzi': 30, 'riflessi-cantiere': 20, 'smista-velocita': 30, 'schiva-pericoli': 30, 'sequenza-attrezzi': 20, 'fasi-velocita': 30, 'pesca-attrezzi': 30, 'centra-bersaglio': 24, 'trova-intruso': 16, 'conta-attrezzi': 12, 'memoria-tempo': 12, 'percorso-sicuro': 30, 'ruota-attrezzi': 18, 'bilancia-carico': 20, 'abbina-mestiere': 10, 'completa-parola': 16, 'caccia-attrezzi': 30, 'impila-colli': 30, 'spunta-attrezzo': 30, 'memoria-flash': 20, 'coppie-attrezzo-uso': 12, 'e-del-mestiere': 12, 'fase-mancante': 12, 'sicurezza-lampo': 16 };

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

// Sfide tra persone ai giochi (release 1.2.6): collezione
// «gameChallenges» (distinta da «challenges», che è la funzione
// Novità «Sfida tra Nazioni»). Forma del record: sfidante e sfidato
// (id e nome), gioco, mestiere scelto, punteggio dello sfidante,
// punteggio dello sfidato (null finché non gioca) e stato
// ('in-attesa' | 'completata' | 'rifiutata' — il rifiuto è della
// release 1.5.0). Niente auto-sfide; punteggi interi entro il
// tetto del gioco.
export function validateGameChallenge(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'challengerId', 'Manca lo sfidante.', errors);
  novitaRequired(data, 'challengerName', 'Manca il nome dello sfidante.', errors);
  novitaRequired(data, 'opponentId', 'Manca la persona sfidata.', errors);
  novitaRequired(data, 'opponentName', 'Manca il nome della persona sfidata.', errors);
  if (data.challengerId && data.opponentId && String(data.challengerId) === String(data.opponentId)) {
    errors.push('Non puoi sfidare te stesso.');
  }
  // Partecipanti in forma elenco (correzione inviti del
  // 2026-12-28 sera): le sfide nuove li portano sempre, perché la
  // scoperta lato destinatario passa dalla query su
  // «participantIds». Se il campo c'è, deve essere esattamente
  // [sfidante, sfidato]; le sfide vecchie senza il campo restano
  // valide.
  if (data.participantIds !== undefined) {
    const ids = Array.isArray(data.participantIds) ? data.participantIds.map(String) : null;
    if (!ids || ids.length !== 2 || ids[0] !== String(data.challengerId || '') || ids[1] !== String(data.opponentId || '')) {
      errors.push('Elenco partecipanti della sfida non valido.');
    }
  }
  const limit = GAME_RESULT_LIMITS[String(data.game || '')];
  if (!limit) errors.push('Gioco della sfida non riconosciuto.');
  const challengerScore = Number(data.challengerScore);
  if (data.challengerScore === null || data.challengerScore === undefined || data.challengerScore === ''
    || !Number.isInteger(challengerScore) || challengerScore < 0 || (limit && challengerScore > limit)) {
    errors.push('Punteggio dello sfidante non valido.');
  }
  const status = String(data.status || '');
  if (!['in-attesa', 'completata', 'rifiutata'].includes(status)) errors.push('Stato della sfida non valido.');
  if (status === 'completata') {
    const opponentScore = Number(data.opponentScore);
    if (data.opponentScore === null || data.opponentScore === undefined || data.opponentScore === ''
      || !Number.isInteger(opponentScore) || opponentScore < 0 || (limit && opponentScore > limit)) {
      errors.push('Punteggio dello sfidato non valido.');
    }
  } else if (data.opponentScore !== null && data.opponentScore !== undefined) {
    // 'in-attesa' e 'rifiutata' (release 1.5.0): chi non ha
    // giocato — perché non ha ancora giocato o perché ha
    // rifiutato — non ha un punteggio.
    errors.push(status === 'rifiutata'
      ? 'La sfida rifiutata non può avere il punteggio dello sfidato.'
      : 'La sfida in attesa non può avere il punteggio dello sfidato.');
  }
  if (data.trade !== undefined && String(data.trade).length > 80) errors.push('Mestiere della sfida troppo lungo.');
  return errors;
}

// Video AI (release 1.3.0): la richiesta di generazione di un
// utente. Stati ammessi: 'in-coda', 'in-generazione', 'pronto',
// 'fallito'. Il costo deve essere uno dei prezzi ufficiali
// (livello × durata): 50/100 (base), 100/200 (Veo Lite),
// 1500 (premium, 2 clip). Durate vendute: 10, 20 e ~16 secondi.
export const AI_VIDEO_COSTS = [50, 100, 200, 1500];
export function validateAiVideo(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'userId', 'Manca l’utente del video AI.', errors);
  if (!['testo', 'foto'].includes(String(data.kind || ''))) errors.push('Tipo di video AI non valido: testo oppure foto.');
  if (!['base', 'lite', 'premium'].includes(String(data.tier || ''))) errors.push('Livello del video AI non valido.');
  if (![10, 16, 20].includes(Number(data.durationSeconds))) errors.push('Durata del video AI non valida: 10, 20 o circa 16 secondi.');
  if (!AI_VIDEO_COSTS.includes(Number(data.cost))) errors.push('Costo in monete del video AI non valido.');
  if (!['in-coda', 'in-generazione', 'pronto', 'fallito'].includes(String(data.status || ''))) errors.push('Stato del video AI non valido.');
  if (String(data.prompt ?? '').length > 500) errors.push('Descrizione del video AI troppo lunga.');
  if (data.status === 'pronto' && !String(data.videoUrl || '').trim()) errors.push('Video pronto senza indirizzo del file.');
  return errors;
}

// Chat private uno-a-uno (release 1.3.0): una conversazione ha
// ESATTAMENTE due partecipanti diversi; i nomi visualizzati sono
// una copia comoda per l'elenco. I contatori «non letti» sono una
// mappa {uid: numero} con valori interi non negativi.
export function validateConversation(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  const participants = Array.isArray(data.participants) ? data.participants.map(String) : [];
  if (participants.length !== 2 || participants.some(p => !p.trim())) {
    errors.push('La conversazione deve avere esattamente due partecipanti.');
  } else if (participants[0] === participants[1]) {
    errors.push('I due partecipanti devono essere persone diverse.');
  }
  if (String(data.lastMessageText ?? '').length > 300) errors.push('Anteprima dell’ultimo messaggio troppo lunga.');
  if (data.unreadCounts !== undefined) {
    const counts = data.unreadCounts && typeof data.unreadCounts === 'object' ? data.unreadCounts : null;
    if (!counts || Object.values(counts).some(v => !Number.isInteger(Number(v)) || Number(v) < 0 || Number(v) > 100000)) {
      errors.push('Contatori dei messaggi non letti non validi.');
    }
  }
  return errors;
}

// Messaggio di chat privata: testo (con tetto di lunghezza)
// oppure un media — foto, video o vocale — caricato sullo spazio
// esterno (URL del file) con testo di accompagnamento facoltativo
// (può essere vuoto: conta il media). Almeno uno dei due deve
// esserci: un messaggio senza testo e senza media è vuoto.
export const CHAT_MESSAGE_MAX = 1000;
// 'gif' aggiunta nella 1.4.8 (richiesta di Ivan: emoticon e
// tante GIF nei messaggi): la GIF è un tipo a sé, così in chat si
// rende sempre come immagine animata e nell'elenco conversazioni
// l'anteprima dice «GIF», non «Foto».
export const CHAT_MEDIA_TYPES = ['foto', 'video', 'audio', 'gif', 'sticker', 'condivisione'];
// Sticker del pacchetto base (release 1.7.1, punto 14): un
// messaggio sticker può viaggiare SENZA file, portando solo
// l'emoji del pacchetto base nel campo «stickerEmoji» (una
// singola emoji). Gli sticker personali invece portano
// mediaUrl (il file ritagliato sullo spazio esterno).
export function isValidStickerEmoji(value) {
  return isFreeEmojiKind(value);
}
export function validateChatMessage(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'senderId', 'Manca il mittente del messaggio.', errors);
  const text = String(data.text ?? '');
  if (text.length > CHAT_MESSAGE_MAX) errors.push(`Messaggio troppo lungo: massimo ${CHAT_MESSAGE_MAX} caratteri.`);
  const mediaUrl = String(data.mediaUrl ?? '');
  const mediaType = String(data.mediaType || '');
  // Sticker del pacchetto base: niente file, solo l'emoji.
  const baseSticker = mediaType === 'sticker' && !mediaUrl && isValidStickerEmoji(data.stickerEmoji);
  // Condivisione post/video (1.7.1, punto 18): il contenuto è
  // il RIFERIMENTO (sharedKind + sharedId); la copertina
  // (mediaUrl) è facoltativa e, se c'è, passa dai controlli
  // standard sugli indirizzi qui sotto.
  const isShare = mediaType === 'condivisione'
    && ['post', 'video'].includes(data.sharedKind)
    && typeof data.sharedId === 'string' && Boolean(data.sharedId.trim()) && data.sharedId.length <= 200;
  if (data.sharedTitle !== undefined && (typeof data.sharedTitle !== 'string' || data.sharedTitle.length > 200)) {
    errors.push('Titolo del contenuto condiviso non valido.');
  }
  if (mediaUrl) {
    if (!CHAT_MEDIA_TYPES.includes(mediaType)) {
      errors.push('Tipo di allegato del messaggio non valido.');
    }
    if (!/^https:\/\/\S+$/.test(mediaUrl) || mediaUrl.length > 1000) {
      errors.push('Indirizzo dell’allegato del messaggio non valido.');
    }
  } else if (baseSticker) {
    // Messaggio sticker del pacchetto base: valido senza testo.
  } else if (isShare) {
    // Messaggio di condivisione senza copertina: valido senza
    // testo, il riferimento basta.
  } else if (mediaType === 'sticker') {
    errors.push('Sticker non valido: manca il file o l’emoji del pacchetto.');
  } else if (mediaType === 'condivisione') {
    errors.push('Condivisione non valida: manca il riferimento al contenuto.');
  } else if (!text.trim()) {
    errors.push('Il messaggio è vuoto.');
  }
  // Conferme di lettura e di ascolto (release 1.7.1, punto 9):
  // elenchi di uid di chi ha letto / ascoltato; se presenti
  // devono essere elenchi di stringhe non vuote.
  for (const field of ['readBy', 'playedBy']) {
    if (data[field] === undefined) continue;
    const list = data[field];
    if (!Array.isArray(list) || list.some(v => typeof v !== 'string' || !v.trim() || v.length > 200)) {
      errors.push(`Elenco «${field}» del messaggio non valido.`);
    }
  }
  return errors;
}

// Sticker personali (release 1.7.1, punto 14): creati dalle
// foto dell'utente (ritaglio quadrato salvato sullo spazio
// esterno) e riusati in chat. Un documento per sticker:
// proprietario, indirizzo del file e suo identificativo remoto.
// Eventi del Calendario (1.7.1, punto 19): un documento per
// evento, solo del proprietario. Giorno «YYYY-MM-DD», orari
// «HH:MM» (fine non prima dell'inizio), promemoria facoltativo.
export function validateCalendarEvent(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (typeof data.ownerId !== 'string' || !data.ownerId.trim()) errors.push('Manca il proprietario dell’evento.');
  const title = String(data.title ?? '');
  if (!title.trim()) errors.push('Manca il titolo dell’evento.');
  if (title.length > 120) errors.push('Titolo dell’evento troppo lungo (massimo 120 caratteri).');
  if (data.kind !== undefined && !['evento', 'appuntamento', 'promemoria', 'turno'].includes(data.kind)) {
    errors.push('Tipo di evento non valido.');
  }
  const day = String(data.day ?? '');
  const dayMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
  if (!dayMatch) errors.push('Giorno dell’evento non valido.');
  else {
    const probe = new Date(Number(dayMatch[1]), Number(dayMatch[2]) - 1, Number(dayMatch[3]));
    if (probe.getFullYear() !== Number(dayMatch[1]) || probe.getMonth() !== Number(dayMatch[2]) - 1 || probe.getDate() !== Number(dayMatch[3])) {
      errors.push('Giorno dell’evento inesistente.');
    }
  }
  const timeOk = v => v === '' || v === undefined || /^([01]\d|2[0-3]):[0-5]\d$/.test(String(v));
  if (!timeOk(data.startTime)) errors.push('Ora di inizio non valida.');
  if (!timeOk(data.endTime)) errors.push('Ora di fine non valida.');
  if (timeOk(data.startTime) && timeOk(data.endTime) && data.startTime && data.endTime && String(data.endTime) < String(data.startTime)) {
    errors.push('L’ora di fine non può venire prima dell’inizio.');
  }
  if (data.notes !== undefined && String(data.notes).length > 1000) errors.push('Note dell’evento troppo lunghe (massimo 1000 caratteri).');
  for (const field of ['remindAt', 'notifiedAt']) {
    const v = data[field];
    if (v !== undefined && v !== '' && !Number.isFinite(Date.parse(String(v)))) errors.push(`Campo «${field}» dell’evento non valido.`);
  }
  return errors;
}

// Documento pubblico del collegamento Spotify (1.7.1, punto
// 20): SOLO campi pubblici (proprietario, id e nome Spotify).
// Il refresh token NON deve MAI stare in questa collezione:
// vive solo sul server (spotifySecrets, accesso negato ai
// client dalle regole Firestore).
export function validateSpotifyLink(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (typeof data.ownerId !== 'string' || !data.ownerId.trim()) errors.push('Manca il proprietario del collegamento Spotify.');
  if (typeof data.spotifyUserId !== 'string' || !data.spotifyUserId.trim() || data.spotifyUserId.length > 200) errors.push('Id Spotify del collegamento non valido.');
  if (data.displayName !== undefined && String(data.displayName).length > 200) errors.push('Nome Spotify del collegamento troppo lungo.');
  if (data.refreshToken !== undefined || data.accessToken !== undefined) errors.push('I token Spotify non vanno mai salvati nel documento pubblico.');
  return errors;
}

export function validateSticker(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'ownerId', 'Manca il proprietario dello sticker.', errors);
  const url = String(data.remoteUrl ?? '');
  if (!/^https:\/\/\S+$/.test(url) || url.length > 1000) errors.push('Indirizzo del file dello sticker non valido.');
  if (data.remoteId !== undefined && data.remoteId !== null && (typeof data.remoteId !== 'string' || data.remoteId.length > 300)) {
    errors.push('Identificativo remoto dello sticker non valido.');
  }
  return errors;
}

// Videochiamate (release 1.3.0 uno-a-uno; videochiamate di
// gruppo aggiunte dopo, su richiesta di Ivan): due forme di
// record nella stessa collezione «calls».
// - «singolo» (o kind assente): chiamante e chiamato diversi,
//   canale dedicato, stato tra quelli previsti; da chiusa il
//   motivo è obbligatorio e tra quelli previsti. Le chiamate
//   nuove portano anche «participantIds» = [chiamante, chiamato]
//   (serve alla query di rilevamento in arrivo in cloud); i
//   record vecchi senza il campo restano validi.
// - «gruppo»: chi crea è il chiamante; i partecipanti sono in
//   «participantIds» (almeno 3 persone diverse, creatore incluso);
//   «calleeId» resta vuoto oppure è uno dei partecipanti (nelle
//   chiamate nate uno-a-uno e poi allargate); «joinedIds» (chi è
//   dentro in questo momento) e «declinedIds» (chi ha detto «non
//   ora») sono sottoinsiemi dei partecipanti.
export const CALL_STATUSES = ['chiamata', 'in-corso', 'chiusa'];
export const CALL_END_REASONS = ['rifiutata', 'nessuna-risposta', 'terminata', 'annullata'];
export const CALL_KINDS = ['singolo', 'gruppo'];
export function validateCall(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  const kind = String(data.kind || 'singolo');
  if (!CALL_KINDS.includes(kind)) errors.push('Tipo di chiamata non valido.');
  novitaRequired(data, 'callerId', 'Manca chi chiama.', errors);
  novitaRequired(data, 'channel', 'Manca il canale della chiamata.', errors);
  if (String(data.channel ?? '').length > 120) errors.push('Nome del canale troppo lungo.');
  const status = String(data.status || '');
  if (!CALL_STATUSES.includes(status)) errors.push('Stato della chiamata non valido.');
  if (status === 'chiusa' && !CALL_END_REASONS.includes(String(data.endReason || ''))) {
    errors.push('Motivo di chiusura della chiamata non valido.');
  }
  if (kind === 'gruppo') {
    const ids = Array.isArray(data.participantIds) ? data.participantIds.map(String) : [];
    if (ids.length < 3 || ids.some(p => !p.trim()) || new Set(ids).size !== ids.length) {
      errors.push('La videochiamata di gruppo deve avere almeno tre partecipanti diversi.');
    } else if (data.callerId && !ids.includes(String(data.callerId))) {
      errors.push('Chi crea la videochiamata di gruppo deve essere tra i partecipanti.');
    }
    if (data.calleeId && !ids.includes(String(data.calleeId))) {
      errors.push('Chi riceve la chiamata deve essere tra i partecipanti del gruppo.');
    }
    for (const field of ['joinedIds', 'declinedIds']) {
      if (data[field] === undefined) continue;
      const sub = Array.isArray(data[field]) ? data[field].map(String) : null;
      if (!sub || sub.some(p => !ids.includes(p))) {
        errors.push(`Elenco «${field}» della chiamata di gruppo non valido.`);
      }
    }
    return errors;
  }
  novitaRequired(data, 'calleeId', 'Manca chi riceve la chiamata.', errors);
  if (data.callerId && data.calleeId && String(data.callerId) === String(data.calleeId)) {
    errors.push('Non puoi videochiamare te stesso.');
  }
  // Partecipanti in forma elenco (correzione squillo del
  // 2026-12-28 sera): le chiamate nuove li portano sempre, perché
  // il rilevamento in arrivo in cloud passa dalla query su
  // «participantIds». I record vecchi senza il campo restano
  // validi (sono chiamate morte da tempo); se il campo c'è, deve
  // essere esattamente [chi chiama, chi riceve], nello stesso
  // ordine in cui lo scrive il servizio chiamate.
  if (data.participantIds !== undefined) {
    const ids = Array.isArray(data.participantIds) ? data.participantIds.map(String) : null;
    if (!ids || ids.length !== 2 || ids[0] !== String(data.callerId || '') || ids[1] !== String(data.calleeId || '')) {
      errors.push('Elenco partecipanti della chiamata non valido.');
    }
  }
  if (data.participantNames !== undefined
    && (typeof data.participantNames !== 'object' || data.participantNames === null || Array.isArray(data.participantNames))) {
    errors.push('Nomi dei partecipanti della chiamata non validi.');
  }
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
  const reasons = ['bonus-benvenuto', 'acquisto', 'regalo-inviato', 'regalo-ricevuto', 'ai-video', 'ai-rimborso', 'premio-video'];
  if (!reasons.includes(String(data.reason || ''))) errors.push('Motivo del movimento monete non valido.');
  return errors;
}

export const SHOP_LIMITS = { businessName: 120, productName: 80, productDescription: 300, priceCentsMax: 100000000, shippingCentsMax: 99999, photoUrl: 600 };
export const AUCTION_DURATIONS_SEC = [60, 120, 300];
export const AUCTION_MODES = ['fissa', 'prolungata'];
export const AUCTION_STATUSES = ['aperta', 'chiusa'];
export const AUCTION_OUTCOMES = ['venduta', 'riserva-non-raggiunta', 'nessuna-offerta'];

export function validateLiveProduct(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.ownerId ?? '').trim()) errors.push('Prodotto senza venditore.');
  if (!String(data.name ?? '').trim()) errors.push('Dai un nome al prodotto.');
  if (String(data.name ?? '').length > SHOP_LIMITS.productName) errors.push(`Nome prodotto troppo lungo: massimo ${SHOP_LIMITS.productName} caratteri.`);
  if (!Number.isInteger(data.priceCents) || data.priceCents <= 0 || data.priceCents > SHOP_LIMITS.priceCentsMax) errors.push('Prezzo del prodotto non valido (in centesimi, maggiore di zero).');
  if (!Number.isInteger(data.shippingCents) || data.shippingCents < 0 || data.shippingCents > SHOP_LIMITS.shippingCentsMax) errors.push('Spedizione non valida: da 0,00 € (gratuita) a 999,99 €.');
  if (String(data.description ?? '').length > SHOP_LIMITS.productDescription) errors.push(`Descrizione troppo lunga: massimo ${SHOP_LIMITS.productDescription} caratteri.`);
  if (data.photoUrl !== undefined && data.photoUrl !== '' && (typeof data.photoUrl !== 'string' || data.photoUrl.length > SHOP_LIMITS.photoUrl || !/^https:\/\//.test(data.photoUrl))) errors.push('Foto del prodotto non valida (serve un indirizzo https).');
  return errors;
}

export function validateLiveAuction(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.sellerId ?? '').trim()) errors.push('Asta senza venditore.');
  if (!String(data.liveId ?? '').trim()) errors.push('Asta senza diretta.');
  if (!String(data.productId ?? '').trim()) errors.push('Asta senza prodotto.');
  if (!String(data.productName ?? '').trim()) errors.push('Asta senza nome prodotto.');
  if (!Number.isInteger(data.startPriceCents) || data.startPriceCents <= 0) errors.push('Prezzo di partenza non valido.');
  if (!Number.isInteger(data.minRaiseCents) || data.minRaiseCents <= 0) errors.push('Rilancio minimo non valido.');
  if (!Number.isInteger(data.shippingCents) || data.shippingCents < 0 || data.shippingCents > SHOP_LIMITS.shippingCentsMax) errors.push('Spedizione asta non valida.');
  if (!AUCTION_DURATIONS_SEC.includes(data.durationSec)) errors.push('Durata asta non valida: 60, 120 o 300 secondi.');
  if (!AUCTION_MODES.includes(data.mode)) errors.push('Tipo di asta non valido: fissa o prolungata.');
  if (data.reserveCents !== undefined && data.reserveCents !== null && (!Number.isInteger(data.reserveCents) || data.reserveCents <= 0)) errors.push('Prezzo di riserva non valido.');
  if (data.status !== undefined && !AUCTION_STATUSES.includes(data.status)) errors.push('Stato asta non valido.');
  if (data.outcome !== undefined && data.outcome !== null && !AUCTION_OUTCOMES.includes(data.outcome)) errors.push('Esito asta non valido.');
  if (data.highestBidCents !== undefined && data.highestBidCents !== null && (!Number.isInteger(data.highestBidCents) || data.highestBidCents <= 0)) errors.push('Migliore offerta non valida.');
  return errors;
}

export const ORDER_STATUSES = ['in-attesa', 'pagato', 'scaduto', 'spedito'];

export function validateOrder(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.buyerId ?? '').trim()) errors.push('Ordine senza compratore.');
  if (!String(data.sellerId ?? '').trim()) errors.push('Ordine senza venditore.');
  if (!String(data.productName ?? '').trim()) errors.push('Ordine senza prodotto.');
  if (!Number.isInteger(data.priceCents) || data.priceCents <= 0) errors.push('Prezzo ordine non valido.');
  if (!Number.isInteger(data.shippingCents) || data.shippingCents < 0 || data.shippingCents > SHOP_LIMITS.shippingCentsMax) errors.push('Spedizione ordine non valida.');
  if (!Number.isInteger(data.feeCents) || data.feeCents < 0) errors.push('Commissione ordine non valida.');
  if (!Number.isInteger(data.netCents) || data.netCents < 0) errors.push('Netto venditore non valido.');
  if (data.status !== undefined && !ORDER_STATUSES.includes(data.status)) errors.push('Stato ordine non valido.');
  return errors;
}

export function validateAuctionBid(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.bidderId ?? '').trim()) errors.push('Offerta senza offerente.');
  if (!Number.isInteger(data.amountCents) || data.amountCents <= 0) errors.push('Importo offerta non valido.');
  return errors;
}

const DATA_VALIDATORS = { jobPosts: validateJobPost, marketItems: validateMarketItem, reviews: validateReview, messages: validateMessage, follows: validateFollow, notifications: validateNotification, stories: validateStory, storyLikes: validateStoryLike, videoViews: validateVideoView, videoPrizes: validateVideoPrize, chatReactions: validateChatReaction,
  questions: validateQuestion, groups: validateGroup, shiftSwaps: validateShiftSwap, sosRequests: validateSosRequest, priceItems: validatePriceItem, colleagueSearches: validateColleagueSearch, mentorOffers: validateMentorOffer, nightPosts: validateNightPost, challenges: validateChallenge, radioPosts: validateRadioPost, lessons: validateLesson, familyStories: validateFamilyStory, fairEvents: validateFairEvent, beforeAfter: validateBeforeAfter, tricks: validateTrick, badges: validateBadge, referrals: validateReferral, photoVotes: validatePhotoVote,
  gameResults: validateGameResult, gifts: validateGift, coinLedger: validateCoinEntry, gameChallenges: validateGameChallenge, aiVideos: validateAiVideo,
  conversations: validateConversation, calls: validateCall, liveProducts: validateLiveProduct, liveAuctions: validateLiveAuction, orders: validateOrder, stickers: validateSticker, calendarEvents: validateCalendarEvent, spotifyLinks: validateSpotifyLink };

// Validatore per nome di collezione, anche per i nomi dinamici
// delle sottocollezioni (messaggi delle conversazioni private).
export function dataValidatorFor(name) {
  if (DATA_VALIDATORS[name]) return DATA_VALIDATORS[name];
  if (isChatMessagesCollection(name)) return validateChatMessage;
  if (isAuctionBidsCollection(name)) return validateAuctionBid;
  if (isMomentCommentsCollection(name)) return validateMomentComment;
  if (isMomentReactionsCollection(name)) return validateMomentReaction;
  return null;
}
export function isKnownCollection(name) {
  return DATA_COLLECTIONS.includes(name) || isChatMessagesCollection(name) || isAuctionBidsCollection(name)
    || isMomentCommentsCollection(name) || isMomentReactionsCollection(name);
}

export function sanitizeDataStore(value) {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const clean = {};
  for (const name of DATA_COLLECTIONS) {
    const items = Array.isArray(source[name]) ? source[name] : [];
    clean[name] = items.filter(item => item && typeof item === 'object' && !Array.isArray(item) && typeof item.id === 'string' && item.id);
  }
  // Sottocollezioni dinamiche (messaggi delle chat private,
  // commenti e reazioni ai momenti): si conservano le chiavi
  // riconosciute dagli schemi dedicati.
  for (const name of Object.keys(source)) {
    if (isChatMessagesCollection(name) || isAuctionBidsCollection(name)
      || isMomentCommentsCollection(name) || isMomentReactionsCollection(name)) {
      const items = Array.isArray(source[name]) ? source[name] : [];
      clean[name] = items.filter(item => item && typeof item === 'object' && !Array.isArray(item) && typeof item.id === 'string' && item.id);
    }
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
  const checkCollection = name => { if (!isKnownCollection(name)) throw new Error(`Collezione sconosciuta: ${name}`); };
  const rows = (data, collection) => {
    if (!Array.isArray(data[collection])) data[collection] = [];
    return data[collection];
  };

  return {
    collections: [...DATA_COLLECTIONS],

    insert(collection, record) {
      checkCollection(collection);
      const validator = dataValidatorFor(collection);
      const errors = validator ? validator(record) : [];
      if (errors.length) return { ok: false, errors };
      const data = load();
      const now = new Date().toISOString();
      const item = { ...(record || {}), id: (record && typeof record.id === 'string' && record.id) || dataId(collection), createdAt: (record && record.createdAt) || now, updatedAt: now };
      rows(data, collection).unshift(item);
      save(data);
      return { ok: true, errors: [], item };
    },

    getById(collection, id) {
      checkCollection(collection);
      return (load()[collection] || []).find(item => item.id === id) || null;
    },

    list(collection) {
      checkCollection(collection);
      return [...(load()[collection] || [])];
    },

    query(collection, predicate) {
      checkCollection(collection);
      const items = load()[collection] || [];
      return typeof predicate === 'function' ? items.filter(predicate) : [...items];
    },

    // Elenco vincolato «campo uguale a valore» (1.7.1): per le
    // collezioni personali con regole «solo il proprietario»
    // (calendario, sticker) la query vincolata è la forma che
    // Firestore può dimostrare; in locale filtra in memoria,
    // come listWhereArrayContains per le conversazioni.
    listWhereEqual(collection, field, value) {
      checkCollection(collection);
      return (load()[collection] || []).filter(item => String(item[field] ?? '') === String(value ?? ''));
    },

    update(collection, id, patch) {
      checkCollection(collection);
      const data = load();
      const items = rows(data, collection);
      const index = items.findIndex(item => item.id === id);
      if (index < 0) return { ok: false, errors: ['Elemento non trovato.'] };
      const next = { ...items[index], ...(patch || {}), id, updatedAt: new Date().toISOString() };
      const validator = dataValidatorFor(collection);
      const errors = validator ? validator(next) : [];
      if (errors.length) return { ok: false, errors };
      items[index] = next;
      save(data);
      return { ok: true, errors: [], item: next };
    },

    remove(collection, id) {
      checkCollection(collection);
      const data = load();
      const before = (data[collection] || []).length;
      data[collection] = (data[collection] || []).filter(item => item.id !== id);
      if (data[collection].length === before) return { ok: false, errors: ['Elemento non trovato.'] };
      save(data);
      return { ok: true, errors: [] };
    },

    count(collection) {
      checkCollection(collection);
      return (load()[collection] || []).length;
    },

    clearAll() {
      backend.removeItem(DATA_STORAGE_KEY);
      return { ok: true, errors: [] };
    }
  };
}
