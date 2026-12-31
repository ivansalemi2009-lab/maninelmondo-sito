// ALGORITMO DI RACCOMANDAZIONE v1 e VISUALIZZAZIONI VISIBILI
// (release 1.5.7, chiesti da Ivan il 2026-12-30: «le
// visualizzazioni sui video non si vedono» e «ci vuole
// l'algoritmo come TikTok»).
//
// VISUALIZZAZIONI: il conteggio è quello del Premio video
// (1.5.4) — documenti videoViews, uno per video e spettatore,
// autore escluso. NON esiste un secondo conteggio: qui sopra
// si costruisce solo (a) il formato compatto da mostrare e
// (b) il contatore aggregato «viewCount» sul documento del
// momento, aggiornato alla registrazione della visualizzazione
// (una scrittura sola, niente letture per elemento: rispetto
// della quota del piano Spark). Il numero mostrato è il
// maggiore tra aggregato e conteggio ricalcolato dai documenti
// caricati, così i video vecchi (senza aggregato) mostrano
// comunque il numero vero quando i documenti ci sono.
//
// ALGORITMO v1: funzioni PURE sui dati già caricati dall'app
// (momenti, reazioni, commenti, visualizzazioni, seguiti) —
// nessuna lettura extra per elemento. Segnali REALI usati:
// freschezza, like, commenti, complimenti, regali, mestiere e
// Paese dello spettatore, persone seguite, visualizzazioni.
// Segnali che NON esistono come dati e NON vengono inventati:
// il tempo di visione (l'app non lo misura) e le condivisioni
// (il pulsante Condividi apre la condivisione di sistema ma
// non registra nulla) — il punteggio non li usa, dichiarato
// anche nel report.
// I pesi stanno TUTTI in ALGO_CONFIG, in un punto solo.

// ----------------------------------------------------------------
// CONFIGURAZIONE DELL'ALGORITMO — i pesi si toccano solo qui.
// ----------------------------------------------------------------
export const ALGO_CONFIG = {
  // Freschezza: un contenuto appena pubblicato parte con
  // questi punti e il bonus si dimezza ogni «dimezzamentoOre».
  freschezzaMax: 30,
  dimezzamentoOre: 48,
  // Coinvolgimento: punti per ogni segnale (il totale del
  // coinvolgimento è tappato a «coinvolgimentoMax», così un
  // solo video virale non schiaccia tutto il resto per sempre).
  // Le condivisioni NON sono un segnale: il pulsante Condividi
  // non registra dati, quindi non le contiamo (onestà v1).
  pesoLike: 3,
  pesoCommento: 4,
  pesoComplimenti: 2,
  pesoRegalo: 6,
  coinvolgimentoMax: 60,
  // Affinità con lo spettatore.
  bonusAutoreSeguito: 25,
  bonusStessoMestiere: 10,
  bonusStessoPaese: 5,
  // QUOTA SCOPERTA (effetto TikTok: anche chi non è nessuno
  // può essere spinto): nel rullo «Per te» una posizione ogni
  // «scopertaOgniN» è riservata a un autore piccolo che sta
  // rendendo bene rispetto alle sue visualizzazioni.
  scopertaOgniN: 4,
  scopertaMaxSeguaci: 20,
  scopertaMinVisualizzazioni: 5,
  scopertaMinRendimento: 0.05,
  // Tendenza (Esplora): finestra delle visualizzazioni recenti.
  tendenzaFinestraOre: 48,
  tendenzaPesoRecenti: 2,
  tendenzaPesoTotali: 0.05,
  // Home: un post suggerito ogni «homeOgniN» post dei seguiti.
  homeOgniN: 3
};

// Formato compatto delle visualizzazioni, stile social:
// 999 → «999», 1234 → «1.234», 12000 → «12 mila»,
// 12500 → «12,5 mila», 1200000 → «1,2 mln», 2000000 → «2 mln».
export function formatViewCount(value) {
  const n = Math.max(0, Math.floor(Number(value) || 0));
  if (n < 1000) return String(n);
  if (n < 10000) return `${Math.floor(n / 1000)}.${String(n % 1000).padStart(3, '0')}`;
  const compact = (divisor, label) => {
    const v = n / divisor;
    const rounded = Math.round(v * 10) / 10;
    const text = Number.isInteger(rounded) ? String(rounded) : String(rounded).replace('.', ',');
    return `${text} ${label}`;
  };
  if (n < 1000000) return compact(1000, 'mila');
  return compact(1000000, 'mln');
}

// Riga da mostrare sotto un video: «👁 1.234 visualizzazioni»
// («👁 1 visualizzazione» al singolare).
export function viewCountLabel(value) {
  const n = Math.max(0, Math.floor(Number(value) || 0));
  return `👁 ${formatViewCount(n)} ${n === 1 ? 'visualizzazione' : 'visualizzazioni'}`;
}

// Tempo in millisecondi da qualsiasi formato usato dagli
// archivi (numero, stringa ISO, Timestamp Firestore-like).
export function toMs(value) {
  if (value == null) return 0;
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string') {
    const parsed = Date.parse(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  if (typeof value === 'object') {
    if (typeof value.toMillis === 'function') { try { return value.toMillis(); } catch { return 0; } }
    if (typeof value.seconds === 'number') return value.seconds * 1000;
  }
  return 0;
}

// Spettatori unici per video dai documenti videoViews (stessa
// regola del Premio video: un documento per spettatore, autore
// escluso — i documenti dell'autore non dovrebbero esistere,
// ma il conteggio li scarta comunque). Ritorna una Map
// videoId → numero di spettatori unici.
export function uniqueViewCounts(views) {
  const byVideo = new Map();
  for (const view of Array.isArray(views) ? views : []) {
    if (!view) continue;
    const videoId = String(view.videoId || '');
    const viewer = String(view.viewerId || '');
    if (!videoId || !viewer) continue;
    if (viewer === String(view.authorId || '')) continue;
    if (!byVideo.has(videoId)) byVideo.set(videoId, new Set());
    byVideo.get(videoId).add(viewer);
  }
  const counts = new Map();
  for (const [videoId, viewers] of byVideo) counts.set(videoId, viewers.size);
  return counts;
}

// Visualizzazioni da mostrare per un momento: il maggiore tra
// il contatore aggregato sul documento e il conteggio
// ricalcolato dai documenti caricati (0 se non si sa nulla).
export function displayViewCount(moment, counts) {
  const aggregated = Math.max(0, Math.floor(Number(moment?.viewCount) || 0));
  const computed = counts && typeof counts.get === 'function' ? (counts.get(String(moment?.id || '')) || 0) : 0;
  return Math.max(aggregated, computed);
}

// Seguaci per autore dai documenti follows caricati:
// Map followedId → numero di seguaci.
export function followersByAuthor(follows) {
  const map = new Map();
  for (const follow of Array.isArray(follows) ? follows : []) {
    const followed = String(follow?.followedId || '');
    if (!followed) continue;
    map.set(followed, (map.get(followed) || 0) + 1);
  }
  return map;
}

// Coinvolgimento pesato di un contenuto (conteggi veri:
// like, commenti, complimenti, regali).
export function engagementPoints(item, config = ALGO_CONFIG) {
  const c = item || {};
  const raw = (Number(c.likes) || 0) * config.pesoLike
    + (Number(c.comments) || 0) * config.pesoCommento
    + (Number(c.complimenti) || 0) * config.pesoComplimenti
    + (Number(c.gifts) || 0) * config.pesoRegalo;
  return Math.min(config.coinvolgimentoMax, raw);
}

// Rendimento di un contenuto: coinvolgimento (non tappato)
// rispetto alle visualizzazioni — la misura della quota
// scoperta (un video piccolo che piace molto rende alto).
export function engagementRate(item, config = ALGO_CONFIG) {
  const views = Number(item?.views) || 0;
  if (views <= 0) return 0;
  const c = item || {};
  const raw = (Number(c.likes) || 0) * config.pesoLike
    + (Number(c.comments) || 0) * config.pesoCommento
    + (Number(c.complimenti) || 0) * config.pesoComplimenti
    + (Number(c.gifts) || 0) * config.pesoRegalo;
  return raw / views;
}

// Punteggio «Per te» di un contenuto per uno spettatore.
// ctx: { myId, myOccupation, myCountry, followingIds:Set,
//        followersByAuthor:Map, now:ms }
export function scoreForYou(item, ctx, config = ALGO_CONFIG) {
  const now = Number(ctx?.now) || Date.now();
  const ageHours = Math.max(0, (now - toMs(item?.createdAt)) / 3600000);
  const freshness = config.freschezzaMax * Math.pow(0.5, ageHours / config.dimezzamentoOre);
  let score = freshness + engagementPoints(item, config);
  const author = String(item?.ownerId || '');
  if (author && ctx?.followingIds && ctx.followingIds.has(author)) score += config.bonusAutoreSeguito;
  if (item?.occupation && ctx?.myOccupation && String(item.occupation).trim().toLowerCase() === String(ctx.myOccupation).trim().toLowerCase()) score += config.bonusStessoMestiere;
  if (item?.country && ctx?.myCountry && String(item.country).trim().toLowerCase() === String(ctx.myCountry).trim().toLowerCase()) score += config.bonusStessoPaese;
  return score;
}

// Un contenuto è «da scoperta» se: autore NON seguito dallo
// spettatore e diverso dallo spettatore, autore piccolo
// (seguaci ≤ soglia), visualizzazioni almeno minime e
// rendimento sopra la soglia.
export function isDiscoveryCandidate(item, ctx, config = ALGO_CONFIG) {
  const author = String(item?.ownerId || '');
  if (!author || author === String(ctx?.myId || '')) return false;
  if (ctx?.followingIds && ctx.followingIds.has(author)) return false;
  const followers = ctx?.followersByAuthor && typeof ctx.followersByAuthor.get === 'function'
    ? (ctx.followersByAuthor.get(author) || 0) : 0;
  if (followers > config.scopertaMaxSeguaci) return false;
  if ((Number(item?.views) || 0) < config.scopertaMinVisualizzazioni) return false;
  return engagementRate(item, config) >= config.scopertaMinRendimento;
}

// Rullo «Per te»: ordina per punteggio e riserva una
// posizione ogni «scopertaOgniN» ai contenuti da scoperta
// (ordinati per rendimento). Ritorna { ordered, discoveryIds }.
export function rankForYou(items, ctx, config = ALGO_CONFIG) {
  const list = Array.isArray(items) ? [...items] : [];
  const scored = list
    .map(item => ({ item, score: scoreForYou(item, ctx, config) }))
    .sort((a, b) => (b.score - a.score) || (toMs(b.item?.createdAt) - toMs(a.item?.createdAt)));
  const discovery = scored
    .filter(entry => isDiscoveryCandidate(entry.item, ctx, config))
    .sort((a, b) => engagementRate(b.item, config) - engagementRate(a.item, config))
    .map(entry => entry.item);
  const discoveryIds = new Set(discovery.map(item => String(item?.id || '')));
  const ordered = [];
  const placed = new Set();
  let di = 0;
  for (const entry of scored) {
    const item = entry.item;
    const id = String(item?.id || '');
    if (placed.has(id)) continue;
    if ((ordered.length + 1) % config.scopertaOgniN === 0) {
      while (di < discovery.length && placed.has(String(discovery[di]?.id || ''))) di += 1;
      if (di < discovery.length) {
        const picked = discovery[di];
        di += 1;
        ordered.push(picked);
        placed.add(String(picked?.id || ''));
        if (String(picked?.id || '') === id) continue;
      }
    }
    ordered.push(item);
    placed.add(id);
  }
  return { ordered, discoveryIds };
}

// Tendenza (Esplora): velocità di crescita delle
// visualizzazioni nella finestra recente, dai timestamp dei
// documenti videoViews caricati. Ritorna al massimo «limit»
// voci { item, recentViews, totalViews, trendScore }, solo
// contenuti con almeno una visualizzazione recente.
export function trendingList(items, views, now, limit = 10, config = ALGO_CONFIG) {
  const nowMs = Number(now) || Date.now();
  const windowStart = nowMs - config.tendenzaFinestraOre * 3600000;
  const recent = new Map();
  const totals = new Map();
  for (const view of Array.isArray(views) ? views : []) {
    if (!view) continue;
    const videoId = String(view.videoId || '');
    const viewer = String(view.viewerId || '');
    if (!videoId || !viewer || viewer === String(view.authorId || '')) continue;
    totals.set(videoId, (totals.get(videoId) || 0) + 1);
    if (toMs(view.createdAt) >= windowStart) recent.set(videoId, (recent.get(videoId) || 0) + 1);
  }
  return (Array.isArray(items) ? items : [])
    .map(item => {
      const recentViews = recent.get(String(item?.id || '')) || 0;
      const totalViews = Math.max(totals.get(String(item?.id || '')) || 0, Number(item?.viewCount) || 0);
      return {
        item,
        recentViews,
        totalViews,
        trendScore: recentViews * config.tendenzaPesoRecenti + totalViews * config.tendenzaPesoTotali
      };
    })
    .filter(entry => entry.recentViews > 0)
    .sort((a, b) => (b.trendScore - a.trendScore) || (b.totalViews - a.totalViews))
    .slice(0, Math.max(0, limit));
}

// Home: prima i post delle persone seguite (e i propri), in
// ordine di pubblicazione; poi i suggeriti dall'algoritmo,
// intervallati uno ogni «homeOgniN» e marcati in suggestedIds
// (la schermata mostra «Suggerito per te»).
export function orderHomeFeed(posts, ctx, config = ALGO_CONFIG) {
  const list = Array.isArray(posts) ? [...posts] : [];
  const myId = String(ctx?.myId || '');
  const isFollowed = post => {
    const author = String(post?.ownerId || '');
    return author === myId || Boolean(ctx?.followingIds && ctx.followingIds.has(author));
  };
  const followed = list.filter(isFollowed)
    .sort((a, b) => toMs(b?.createdAt) - toMs(a?.createdAt));
  const suggested = list.filter(post => !isFollowed(post))
    .map(post => ({ post, score: scoreForYou(post, ctx, config) }))
    .sort((a, b) => (b.score - a.score) || (toMs(b.post?.createdAt) - toMs(a.post?.createdAt)))
    .map(entry => entry.post);
  const suggestedIds = new Set(suggested.map(post => String(post?.id || '')));
  const ordered = [];
  let si = 0;
  followed.forEach((post, index) => {
    ordered.push(post);
    if ((index + 1) % config.homeOgniN === 0 && si < suggested.length) {
      ordered.push(suggested[si]);
      si += 1;
    }
  });
  while (si < suggested.length) { ordered.push(suggested[si]); si += 1; }
  return { ordered, suggestedIds };
}

// Servizio contatore: registra la visualizzazione tramite il
// servizio Premio video esistente (UNICO sistema di conteggio)
// e, solo se la visualizzazione è stata contata davvero,
// aggiorna il contatore aggregato «viewCount» sul documento
// del momento (una lettura + una scrittura, mai per elemento
// in fase di disegno). Se la scrittura dell'aggregato viene
// rifiutata (regole Firestore da pubblicare), la
// visualizzazione resta registrata nei documenti videoViews e
// il numero mostrato si ricalcola da lì: nessun errore visibile.
export function createViewCounterService(store, premioService) {
  if (!store) throw new Error('createViewCounterService richiede l’archivio dati (store).');
  if (!premioService || typeof premioService.registerView !== 'function') {
    throw new Error('createViewCounterService richiede il servizio Premio video (registerView).');
  }

  async function registerView(moment, viewerId) {
    const authorId = String(moment?.ownerId || '');
    const result = await premioService.registerView({ videoId: String(moment?.id || ''), viewerId: String(viewerId || ''), authorId });
    if (!result || !result.ok || !result.counted) return { ...(result || { ok: false }), counterUpdated: false };
    try {
      const fresh = await store.getById('moments', String(moment.id));
      if (!fresh) return { ...result, counterUpdated: false };
      const next = Math.max(0, Math.floor(Number(fresh.viewCount) || 0)) + 1;
      const updated = await store.update('moments', String(moment.id), { viewCount: next });
      return { ...result, counterUpdated: Boolean(updated && updated.ok !== false), viewCount: next };
    } catch {
      return { ...result, counterUpdated: false };
    }
  }

  async function listAllViews() {
    return store.list('videoViews');
  }

  return { registerView, listAllViews };
}
