// PREMIO VIDEO VISTI (release 1.5.4, funzione decisa da Ivan il
// 2026-12-30): premia chi pubblica video che vengono guardati
// davvero.
//
// Regola, così come decisa:
// - un video pubblicato conta come «visto» quando raggiunge
//   almeno 10 visualizzazioni da utenti DIVERSI dall'autore
//   (una visualizzazione per utente per video; le
//   auto-visualizzazioni dell'autore non contano mai);
// - quando un utente raggiunge 100 video «visti», riceve UN
//   premio una tantum di 250 monete nel saldo monete esistente
//   (registro coinLedger, motivo «premio-video»: le monete si
//   regalano come le altre e, regalate, alimentano i guadagni
//   di chi le riceve — 250 monete = 1,00 € al cambio guadagni
//   di 0,004 €/moneta);
// - il premio si ottiene UNA sola volta per account.
//
// Dati (archivio condiviso, come le altre funzioni):
// - videoViews: un documento per video e spettatore, id
//   «{videoId}__{uid}», campi videoId/viewerId/authorId —
//   l'unicità è strutturale (id deterministico), come storyLikes;
// - videoPrizes: un documento per utente, id = uid — è l'ancora
//   di idempotenza dell'accredito: senza documento nuovo, niente
//   seconde 250 monete.
// Il contatore dei video qualificati si RICALCOLA ogni volta dai
// documenti reali (nessun contatore separato che possa divergere).

export const PREMIO_VIDEO_VIEWS_THRESHOLD = 10;
export const PREMIO_VIDEO_TARGET = 100;
export const PREMIO_VIDEO_COINS = 250;
export const PREMIO_VIDEO_NOTIFICATION_TEXT = 'Hai guadagnato il Premio video: +250 monete';

export function videoViewDocId(videoId, uid) {
  return `${videoId}__${uid}`;
}

// Video qualificati di un autore dai suoi documenti di
// visualizzazione: raggruppa per video, conta gli spettatori
// distinti (i documenti sono già unici per spettatore, ma il
// conteggio distinto protegge da documenti anomali), e conta i
// video che raggiungono la soglia. Funzione pura.
export function countQualifiedVideos(views, authorId) {
  const author = String(authorId || '');
  const byVideo = new Map();
  for (const view of Array.isArray(views) ? views : []) {
    if (!view || String(view.authorId || '') !== author) continue;
    const viewer = String(view.viewerId || '');
    if (!viewer || viewer === author) continue;
    if (!byVideo.has(view.videoId)) byVideo.set(view.videoId, new Set());
    byVideo.get(view.videoId).add(viewer);
  }
  let qualified = 0;
  for (const viewers of byVideo.values()) {
    if (viewers.size >= PREMIO_VIDEO_VIEWS_THRESHOLD) qualified += 1;
  }
  return qualified;
}

// Dettaglio per video (spettatori unici), per schermate e prove.
export function videoViewCounts(views, authorId) {
  const author = String(authorId || '');
  const byVideo = new Map();
  for (const view of Array.isArray(views) ? views : []) {
    if (!view || String(view.authorId || '') !== author) continue;
    const viewer = String(view.viewerId || '');
    if (!viewer || viewer === author) continue;
    if (!byVideo.has(view.videoId)) byVideo.set(view.videoId, new Set());
    byVideo.get(view.videoId).add(viewer);
  }
  return [...byVideo.entries()].map(([videoId, viewers]) => ({
    videoId,
    uniqueViews: viewers.size,
    qualified: viewers.size >= PREMIO_VIDEO_VIEWS_THRESHOLD
  })).sort((a, b) => b.uniqueViews - a.uniqueViews);
}

export function createPremioVideoService(store) {
  if (!store) throw new Error('createPremioVideoService richiede l’archivio dati (store).');

  // Registra la visualizzazione di un video da parte di uno
  // spettatore. Idempotente: la stessa persona sullo stesso
  // video conta una volta sola, per costruzione del documento.
  // L'autore non si registra mai (anti-frode base, doppio
  // controllo col validatore e con le regole Firestore).
  async function registerView({ videoId, viewerId, authorId } = {}) {
    const video = String(videoId || '');
    const viewer = String(viewerId || '');
    const author = String(authorId || '');
    if (!video || !viewer || !author) return { ok: false, errors: ['Visualizzazione incompleta: manca video, spettatore o autore.'] };
    if (viewer === author) return { ok: true, errors: [], counted: false, reason: 'autore' };
    const id = videoViewDocId(video, viewer);
    const existing = await store.getById('videoViews', id);
    if (existing) return { ok: true, errors: [], counted: false, already: true };
    const inserted = await store.insert('videoViews', { id, videoId: video, viewerId: viewer, authorId: author });
    if (!inserted.ok) {
      // Gara tra due registrazioni insieme: se il documento ora
      // esiste, la visualizzazione è comunque registrata una
      // volta sola.
      const raced = await store.getById('videoViews', id);
      if (raced) return { ok: true, errors: [], counted: false, already: true };
      return { ok: false, errors: inserted.errors || ['Visualizzazione non registrata.'] };
    }
    return { ok: true, errors: [], counted: true };
  }

  async function listViewsForAuthor(authorId) {
    const all = await store.list('videoViews');
    return all.filter(v => String(v?.authorId || '') === String(authorId || ''));
  }

  async function qualifiedCount(authorId) {
    return countQualifiedVideos(await listViewsForAuthor(authorId), authorId);
  }

  async function getPrize(userId) {
    return store.getById('videoPrizes', String(userId || ''));
  }

  // Stato del premio per l'utente: progresso ricalcolato dai
  // dati reali e se il premio è già stato accreditato.
  async function progress(userId) {
    const qualified = await qualifiedCount(userId);
    const prize = await getPrize(userId);
    return {
      qualified,
      target: PREMIO_VIDEO_TARGET,
      coins: PREMIO_VIDEO_COINS,
      viewsThreshold: PREMIO_VIDEO_VIEWS_THRESHOLD,
      claimed: Boolean(prize),
      reached: qualified >= PREMIO_VIDEO_TARGET
    };
  }

  // Controlla il traguardo e, se è raggiunto e il premio non è
  // mai stato dato, lo accredita UNA volta sola: documento
  // premio (ancora di idempotenza), movimento nel registro
  // monete e notifica in app. Ritorna lo stato dopo il controllo.
  async function checkAndClaim(userId) {
    const uid = String(userId || '');
    if (!uid) return { ok: false, errors: ['Utente non riconosciuto.'] };
    const state = await progress(uid);
    if (state.claimed) return { ok: true, errors: [], ...state, justClaimed: false };
    if (!state.reached) return { ok: true, errors: [], ...state, justClaimed: false };
    const inserted = await store.insert('videoPrizes', {
      id: uid,
      userId: uid,
      coins: PREMIO_VIDEO_COINS,
      qualifiedCount: state.qualified
    });
    if (!inserted.ok) {
      // Se il documento premio esiste già (accredito partito da
      // un'altra schermata nello stesso momento), non si
      // accredita una seconda volta.
      const raced = await getPrize(uid);
      if (raced) return { ok: true, errors: [], ...(await progress(uid)), justClaimed: false };
      return { ok: false, errors: inserted.errors || ['Premio non accreditato.'] };
    }
    await store.insert('coinLedger', { userId: uid, delta: PREMIO_VIDEO_COINS, reason: 'premio-video', ref: uid });
    await store.insert('notifications', {
      userId: uid,
      type: 'premio-video',
      text: PREMIO_VIDEO_NOTIFICATION_TEXT,
      read: false
    });
    return { ok: true, errors: [], ...(await progress(uid)), justClaimed: true };
  }

  return { registerView, listViewsForAuthor, qualifiedCount, getPrize, progress, checkAndClaim };
}
