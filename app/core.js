export const normalize = value => String(value ?? '')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export function searchItems(items, query, fields) {
  const q = normalize(query);
  if (!q) return [...items];
  return items.filter(item => fields.some(field => normalize(item[field]).includes(q)));
}

// ---------------------------------------------------------------
// HASHTAG (release 1.3.2, richiesta di Ivan e Laura 2026-12-29).
// Le parole #tag in titoli e racconti vengono riconosciute alla
// creazione, salvate nel campo hashtags del contenuto e mostrate
// cliccabili nel feed: toccando un tag si vedono tutti i contenuti
// con quel tag, e la ricerca del feed trova anche per hashtag.
// Un hashtag è # seguito da lettere (anche accentate), cifre o _,
// da 2 a 40 caratteri: «#» da solo o seguito da punteggiatura non
// è un hashtag. I tag salvati sono normalizzati (minuscole, senza
// accenti) e senza duplicati.
// ---------------------------------------------------------------
export const HASHTAG_PATTERN = /#([\p{L}\p{N}_]{2,40})/gu;

export function extractHashtags(...texts) {
  const found = [];
  const seen = new Set();
  for (const text of texts) {
    for (const match of String(text ?? '').matchAll(HASHTAG_PATTERN)) {
      const tag = normalize(match[1]);
      if (tag && !seen.has(tag)) { seen.add(tag); found.push(tag); }
    }
  }
  return found;
}

// Tag di un contenuto: il campo hashtags salvato alla creazione;
// per i contenuti vecchi (senza campo) si estrae al volo da
// titolo e racconto, così nulla resta fuori dalla ricerca.
export function hashtagsOf(item) {
  if (Array.isArray(item?.hashtags) && item.hashtags.length) {
    return item.hashtags.map(t => normalize(t)).filter(Boolean);
  }
  return extractHashtags(item?.title, item?.story, item?.caption);
}

export function filterByHashtag(items, tag) {
  const wanted = normalize(String(tag ?? '').replace(/^#/, ''));
  if (!wanted) return [...items];
  return items.filter(item => hashtagsOf(item).includes(wanted));
}

// ---------------------------------------------------------------
// DEDUPLICA PER ID (release 1.4.3, controllo A-Z del 2026-12-29):
// la stessa diretta o lo stesso profilo NON deve comparire più
// volte nelle liste (sul campo: la stessa diretta ripetuta 10
// volte in Home/Video, profili ripetuti in Persone/Mappa). Tiene
// la PRIMA occorrenza di ogni id e scarta le copie successive;
// gli elementi senza id restano tutti (non sono identificabili).
// ---------------------------------------------------------------
export function dedupeById(items) {
  const seen = new Set();
  const out = [];
  for (const item of Array.isArray(items) ? items : []) {
    const id = item && item.id !== undefined && item.id !== null ? String(item.id) : '';
    if (id) {
      if (seen.has(id)) continue;
      seen.add(id);
    }
    out.push(item);
  }
  return out;
}

// Campi dei profili usati dalla ricerca persone: È la logica della
// ricerca interna di Persone (renderCatalog) e dal 1.4.3 è anche
// quella della barra di ricerca di Esplora per TUTTE le schede.
export const PROFILE_SEARCH_FIELDS = ['name', 'occupation', 'country', 'city', 'scene', 'emotion'];
export const MOMENT_SEARCH_FIELDS = ['name', 'occupation', 'country', 'city', 'scene', 'emotion', 'title', 'story'];

// Filtro unico di Esplora (release 1.4.3): la barra di ricerca in
// alto filtra con la STESSA query e la STESSA logica le tre
// schede — Tutte (momenti + profili trovati), Persone (profili) e
// Mappa (profili). Prima la casella filtrava solo la griglia dei
// momenti: «magazziniere» dava zero risultati in «Tutte» pur
// essendoci profili con quel mestiere, e Persone/Mappa restavano
// non filtrate. Ritorna gli elenchi già deduplicati per id.
export function filterEsploraContent({ moments = [], profiles = [] } = {}, query = '') {
  return {
    moments: dedupeById(searchMoments(moments, query, MOMENT_SEARCH_FIELDS)),
    profiles: dedupeById(searchItems(profiles, query, PROFILE_SEARCH_FIELDS))
  };
}

// Riquadro «Non hai ancora un account su questo dispositivo»
// nell'area account del Profilo (release 1.4.3): si mostra SOLO
// nella demo locale dichiarata, dove l'account vive davvero sul
// dispositivo. Con il cloud attivo (o in connessione, o in errore
// di rete già spiegato dal banner) la sessione è quella cloud:
// mostrare l'invito a «creare un account su questo dispositivo»
// a chi è dentro con l'account cloud è falso e confonde (trovato
// dal controllo A-Z: riquadro visibile nel Profilo da loggati).
// Contenuto dell'avatar di un profilo (release 1.4.5): la FOTO se
// il profilo ne ha una (campo photoURL, salvato sul documento
// profilo e quindi visibile a tutti gli iscritti), altrimenti le
// INIZIALI del nome, come è sempre stato. Restituisce un dato:
// l'HTML lo compone chi chiama (app.js), così la regola «foto o
// iniziali» sta in un punto solo per Profilo, compositore, storie,
// post, Messaggi e ricerche.
export function avatarContent(profile) {
  const photoURL = String(profile?.photoURL || profile?.ownerPhotoURL || '').trim();
  if (photoURL) return { kind: 'photo', url: photoURL };
  const name = String(profile?.name || profile?.ownerName || '?').trim();
  const initials = name.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase() || '?';
  return { kind: 'initials', initials };
}

export function accountInviteVisible({ hasUser = false, backendMode = '' } = {}) {
  if (hasUser) return false;
  return backendMode === 'locale';
}

// ------------------------------------------------------------------
// PRESENZA ONLINE (correzione prova reale 1.4.7, 2026-12-29 sera:
// «non si vede neanche se qualcuno è online»). Ogni app aperta
// scrive sul PROPRIO documento profilo il campo lastSeenAt
// (accountService.touchPresence, battito ogni 30 secondi): le
// regole Firestore permettono a ciascuno di aggiornare solo il
// proprio profilo, quindi nessuna modifica alle regole. Qui la
// REGOLE di lettura: «In linea ora» se l'ultimo battito è recente
// (finestra PRESENCE_ONLINE_MS, più larga del battito: un giro
// saltato per rete non fa sembrare offline chi è dentro), altrimenti
// «Ultimo accesso …» con ora e giorno. Senza lastSeenAt (profili
// nati prima della 1.4.8 o profili di esempio) nessuna scritta:
// mai una presenza inventata.
// ------------------------------------------------------------------
export const PRESENCE_ONLINE_MS = 90 * 1000;

export function presenceInfo(profile, now = new Date()) {
  const raw = String(profile?.lastSeenAt || '');
  const seenMs = Date.parse(raw);
  if (!raw || !Number.isFinite(seenMs)) return { online: false, lastSeenAt: '', label: '' };
  const nowDate = now instanceof Date ? now : new Date(now);
  const nowMs = nowDate.getTime();
  if (!Number.isFinite(nowMs)) return { online: false, lastSeenAt: '', label: '' };
  if (seenMs <= nowMs + 30 * 1000 && nowMs - seenMs <= PRESENCE_ONLINE_MS) {
    return { online: true, lastSeenAt: raw, label: 'In linea ora' };
  }
  const seen = new Date(seenMs);
  const time = seen.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
  const startOfDay = d => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const dayDiff = Math.round((startOfDay(nowDate) - startOfDay(seen)) / (24 * 60 * 60 * 1000));
  const when = dayDiff <= 0
    ? `oggi alle ${time}`
    : dayDiff === 1
      ? `ieri alle ${time}`
      : `il ${seen.toLocaleDateString('it-IT')} alle ${time}`;
  return { online: false, lastSeenAt: raw, label: `Ultimo accesso ${when}` };
}

// Inserisce un testo (tipicamente un'emoji dal selettore interno)
// nella posizione del cursore di un campo di scrittura: ritorna il
// nuovo testo e la nuova posizione del cursore. Funzione pura: la
// usa il selettore emoticon della chat (release 1.4.8).
export function insertTextAtCursor(text, insert, selStart, selEnd) {
  const value = String(text ?? '');
  const piece = String(insert ?? '');
  const start = Number.isInteger(selStart) ? Math.min(Math.max(selStart, 0), value.length) : value.length;
  const end = Number.isInteger(selEnd) ? Math.min(Math.max(selEnd, start), value.length) : start;
  return { text: value.slice(0, start) + piece + value.slice(end), caret: start + piece.length };
}

// ------------------------------------------------------------------
// FOTO SFOGLIABILI (correzione prova reale 1.4.7: «le foto non si
// aprono e non si scorrono, tipo Facebook»). L'elenco foto di un
// contesto (feed, profilo, profilo di una persona) si ricava dai
// momenti con photoUrl: un momento = una foto, lo scorrimento
// passa da una foto alla successiva del contesto. Qui la regola
// pura: quali momenti danno una foto apribile e con che didascalia.
// ------------------------------------------------------------------
export function photoListFromMoments(moments) {
  return (Array.isArray(moments) ? moments : [])
    .filter(m => m && String(m.photoUrl || '').trim())
    .map(m => ({
      url: String(m.photoUrl).trim(),
      caption: String(m.title || m.story || '').trim(),
      ownerName: String(m.name || '').trim(),
      momentId: String(m.id || '')
    }));
}

export function clampPhotoIndex(index, length) {
  const n = Number(length) || 0;
  if (n <= 0) return -1;
  const i = Number.isInteger(index) ? index : 0;
  return Math.min(Math.max(i, 0), n - 1);
}

// La query di ricerca è un hashtag se inizia con # (o è un tag
// esatto di un contenuto): in quel caso il feed filtra per tag.
export function searchMoments(items, query, fields) {
  const q = String(query ?? '').trim();
  if (q.startsWith('#')) return filterByHashtag(items, q);
  const byText = searchItems(items, q, fields);
  if (!q) return byText;
  const byTag = filterByHashtag(items, q).filter(item => !byText.includes(item));
  return [...byText, ...byTag];
}

export function validateMoment(input) {
  const errors = [];
  if (!String(input.title ?? '').trim()) errors.push('Inserisci un titolo.');
  if (!String(input.occupation ?? '').trim()) errors.push('Scegli o scrivi il mestiere.');
  if (!String(input.country ?? '').trim() || !String(input.countryCode ?? '').trim()) errors.push('Scegli un Paese dall’elenco.');
  if (!input.rulesAccepted) errors.push('Conferma le regole di sicurezza.');
  if (String(input.name ?? '').length > 60) errors.push('Nome troppo lungo: massimo 60 caratteri.');
  if (String(input.occupation ?? '').length > 80) errors.push('Mestiere troppo lungo: massimo 80 caratteri.');
  if (String(input.city ?? '').length > 80) errors.push('Città o zona troppo lunga: massimo 80 caratteri.');
  if (String(input.title ?? '').length > 90) errors.push('Titolo troppo lungo: massimo 90 caratteri.');
  if (String(input.story ?? '').length > 500) errors.push('Racconto troppo lungo: massimo 500 caratteri.');
  return errors;
}

export function sanitizeState(value) {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const arrayOfObjects = items => Array.isArray(items) ? items.filter(item => item && typeof item === 'object' && !Array.isArray(item)) : [];
  const arrayOfStrings = items => Array.isArray(items) ? [...new Set(items.filter(item => typeof item === 'string' && item))] : [];
  const comments = {};
  if (source.comments && typeof source.comments === 'object' && !Array.isArray(source.comments)) {
    for (const [momentId, items] of Object.entries(source.comments)) {
      const clean = arrayOfObjects(items).filter(item => typeof item.text === 'string' && item.text.trim());
      if (clean.length) comments[momentId] = clean;
    }
  }
  const profile = source.profile && typeof source.profile === 'object' && !Array.isArray(source.profile) ? source.profile : {};
  return {
    moments: arrayOfObjects(source.moments).filter(item => typeof item.id === 'string' && item.id),
    reactedIds: arrayOfStrings(source.reactedIds),
    complimentiIds: arrayOfStrings(source.complimentiIds),
    comments,
    reports: arrayOfObjects(source.reports),
    blockedIds: arrayOfStrings(source.blockedIds),
    profile: Object.fromEntries(Object.entries(profile).filter(([, v]) => typeof v === 'string'))
  };
}

function uniqueId(prefix, now) {
  const random = globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2, 10);
  return `${prefix}-${now.getTime()}-${random}`;
}

export function createMoment(input, now = new Date()) {
  return {
    id: uniqueId('local', now),
    // Proprietario del momento: serve alla pubblicazione online
    // (le regole Firestore della collezione «moments» chiedono
    // ownerId == uid di chi crea) e a riconoscere i propri post
    // tra quelli letti dal cloud.
    ownerId: String(input.ownerId || ''),
    name: String(input.name || 'Io').trim(),
    occupation: String(input.occupation).trim(),
    country: String(input.country).trim(),
    countryCode: String(input.countryCode || '').trim(),
    city: String(input.city || '').trim(),
    scene: String(input.scene || 'Giornata di lavoro').trim(),
    emotion: String(input.emotion || 'Orgoglio').trim(),
    title: String(input.title).trim(),
    story: String(input.story || '').trim(),
    // Foto del momento (release 1.4.2): URL remoto del file caricato
    // sullo spazio esterno (Cloudinary); vuoto = momento senza foto.
    photoUrl: String(input.photoUrl || '').trim(),
    // Foto PROFILO dell'autore al momento della pubblicazione
    // (release 1.4.5): istantanea dell'avatar pubblico, così i post
    // mostrano la foto dell'autore senza altre letture; vuota =
    // avatar con le iniziali.
    ownerPhotoURL: String(input.ownerPhotoURL || '').trim(),
    hashtags: extractHashtags(input.title, input.story),
    reactions: 0,
    simulated: false,
    // Il momento NASCE locale (bozza su questo dispositivo): il
    // flusso di pubblicazione in app.js lo scrive anche nell'archivio
    // condiviso (Firestore col cloud attivo) e solo a pubblicazione
    // riuscita lo marca localOnly: false. Finché resta true, lo
    // vedo solo io su questo telefono.
    localOnly: true,
    createdAt: now.toISOString()
  };
}

export function toggleReaction(state, id) {
  const reacted = new Set(state.reactedIds ?? []);
  if (reacted.has(id)) reacted.delete(id); else reacted.add(id);
  return { ...state, reactedIds: [...reacted] };
}

// «Complimenti»: la reazione tipica di Mani nel Mondo, distinta dal
// semplice Mi piace/Mi emoziona: pulsante dedicato e conteggio proprio.
export function toggleComplimenti(state, id) {
  const given = new Set(state.complimentiIds ?? []);
  if (given.has(id)) given.delete(id); else given.add(id);
  return { ...state, complimentiIds: [...given] };
}

export function complimentiCount(moment, state) {
  const base = Number(moment?.complimenti || 0);
  return base + ((state?.complimentiIds ?? []).includes(moment?.id) ? 1 : 0);
}

export function addComment(state, momentId, text, now = new Date()) {
  const clean = String(text ?? '').trim();
  if (!clean) return state;
  const comments = { ...(state.comments ?? {}) };
  comments[momentId] = [...(comments[momentId] ?? []), {
    id: uniqueId('comment', now),
    text: clean.slice(0, 280),
    createdAt: now.toISOString(),
    localOnly: true
  }];
  return { ...state, comments };
}

export function reportContent(state, targetId, reason, now = new Date()) {
  const cleanReason = String(reason ?? '').trim();
  if (!targetId || !cleanReason) return state;
  return {
    ...state,
    reports: [...(state.reports ?? []), {
      id: uniqueId('report', now),
      targetId,
      reason: cleanReason.slice(0, 300),
      status: 'locale-da-inviare',
      createdAt: now.toISOString()
    }]
  };
}

export function blockProfile(state, profileId) {
  const blocked = new Set(state.blockedIds ?? []);
  if (profileId) blocked.add(profileId);
  return { ...state, blockedIds: [...blocked] };
}

export function visibleProfiles(profiles, state) {
  const blocked = new Set(state.blockedIds ?? []);
  return profiles.filter(profile => !blocked.has(profile.id));
}


export function deleteMoment(state, momentId) {
  const comments = { ...(state.comments ?? {}) };
  delete comments[momentId];
  return {
    ...state,
    moments: (state.moments ?? []).filter(moment => moment.id !== momentId),
    reactedIds: (state.reactedIds ?? []).filter(id => id !== momentId),
    complimentiIds: (state.complimentiIds ?? []).filter(id => id !== momentId),
    comments
  };
}

export function deleteComment(state, momentId, commentId) {
  const comments = { ...(state.comments ?? {}) };
  comments[momentId] = (comments[momentId] ?? []).filter(comment => comment.id !== commentId);
  if (!comments[momentId].length) delete comments[momentId];
  return { ...state, comments };
}


export function createNavigation(home = 'feed') {
  return [{ view: home, catalogMode: 'people', modal: null }];
}

export function pushNavigation(stack, entry) {
  const clean = {
    view: String(entry?.view || 'feed'),
    catalogMode: String(entry?.catalogMode || 'people'),
    modal: entry?.modal ? String(entry.modal) : null
  };
  const current = stack?.[stack.length - 1];
  if (current && current.view === clean.view && current.catalogMode === clean.catalogMode && current.modal === clean.modal) {
    return [...stack];
  }
  return [...(stack || createNavigation()), clean];
}

// Occhio mostra/nascondi password nei moduli di accesso e registrazione
// (richiesta di Ivan, release 1.2.5). Logica separata dal DOM, così è
// sotto test: riceve il campo password e il suo pulsante occhio e li
// aggiorna insieme — type password <-> text, aria-label e aria-pressed
// del pulsante. Ritorna true se la password ora è visibile.
export function togglePasswordVisibility(input, button) {
  if (!input) return false;
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  if (button) {
    if (typeof button.setAttribute === 'function') {
      button.setAttribute('aria-label', show ? 'Nascondi password' : 'Mostra password');
      button.setAttribute('aria-pressed', show ? 'true' : 'false');
    }
    if (button.classList && typeof button.classList.toggle === 'function') {
      button.classList.toggle('pw-visible', show);
    }
  }
  return show;
}

export function popNavigation(stack) {
  if (!Array.isArray(stack) || stack.length <= 1) {
    return { stack: createNavigation(stack?.[0]?.view || 'feed'), entry: stack?.[0] || { view: 'feed', catalogMode: 'people', modal: null }, handled: false };
  }
  const next = stack.slice(0, -1);
  return { stack: next, entry: next[next.length - 1], handled: true };
}
