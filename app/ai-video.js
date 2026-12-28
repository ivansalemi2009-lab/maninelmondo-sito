// ------------------------------------------------------------------
// SEZIONE «INTELLIGENZA ARTIFICIALE» — video generati con AI
// (release 1.3.0, specifica di Ivan del 2026-12-28 e proposta in
// ~/workspace/proactivity/video-ai-app/proposta-video-ai.md).
//
// Come funziona, in breve:
// - l'utente sceglie tipo (testo→video o foto→video), qualità e
//   scrive la descrizione; il costo in monete si vede PRIMA di
//   confermare;
// - i video si pagano SOLO con monete COMPRATE (pacchetti Google
//   Play): il bonus di benvenuto e le monete ricevute in regalo non
//   si possono spendere qui, perché la generazione costa soldi veri
//   al proprietario dell'app (regola della proposta, punto 3);
// - la generazione la fa il NOSTRO server (lo stesso dei token
//   Agora, esteso): la chiave fal.ai sta solo lì, mai nell'app.
//   Senza chiave sul server la sezione è in stato «in arrivo» e
//   NON addebita nulla (gate obbligatorio);
// - stati visibili: in coda, in generazione, pronto, fallito;
//   fallito = rimborso automatico delle monete;
// - a video pronto: anteprima, Scarica e Condividi (share sheet di
//   sistema) e l'etichetta «Creato con AI».
//
// Questo modulo è logica pura + servizio su archivio: collaudabile
// senza rete né chiave vera (fetch iniettabile).
// ------------------------------------------------------------------

// Livelli e durate (decisione di Ivan, 2026-12-28 ore 17:40: i
// video da 5–10 secondi sono troppo corti). Si vende da 10 o 20
// secondi; i modelli generano clip singole corte (Veo: 8 s fissi),
// quindi il video lungo nasce da 2 generazioni consecutive unite
// dal servizio (clips: 2). Il premium è a clip (750 monete a clip):
// l'offerta è 2 clip ≈ 16 secondi a 1.500 monete. L'utente sceglie
// PRIMA livello e durata, vede il costo totale e poi conferma.
export const AI_VIDEO_LEVELS = [
  { id: 'base', name: 'Video base', detail: 'Da una frase o da una foto, modello economico', durations: [{ seconds: 10, cost: 50, clips: 1 }, { seconds: 20, cost: 100, clips: 2 }] },
  { id: 'lite', name: 'Veo Lite', detail: 'Qualità migliore, con audio (Veo di Google)', durations: [{ seconds: 10, cost: 100, clips: 1 }, { seconds: 20, cost: 200, clips: 2 }] },
  { id: 'premium', name: 'Video premium', detail: 'Massima qualità (Veo): due clip unite, circa 16 secondi', durations: [{ seconds: 16, cost: 1500, clips: 2 }] }
];

export function aiLevelById(levelId) {
  return AI_VIDEO_LEVELS.find(t => t.id === String(levelId || '')) || null;
}

// Prezzo pieno di una combinazione livello+durata, o null se la
// combinazione non esiste: è il numero che l'utente vede prima di
// confermare e che viene addebitato, né più né meno.
export function aiPrice(levelId, seconds) {
  const level = aiLevelById(levelId);
  if (!level) return null;
  const duration = level.durations.find(d => d.seconds === Number(seconds));
  if (!duration) return null;
  return { level, seconds: duration.seconds, cost: duration.cost, clips: duration.clips };
}

export const AI_VIDEO_KINDS = [
  { id: 'testo', name: 'Testo → video', detail: 'Scrivi una frase e l’AI crea il video da zero' },
  { id: 'foto', name: 'Foto → video', detail: 'Parti da una tua foto e l’AI la anima' }
];

export function aiKindById(kindId) {
  return AI_VIDEO_KINDS.find(k => k.id === String(kindId || '')) || null;
}

// Saldo monete distinto per origine, dal registro (coinLedger):
// - total: tutte le monete (bonus + comprate + regali − spese);
// - purchasedNet: monete comprate meno quelle già spese per i
//   video AI (al netto dei rimborsi);
// - aiSpendable: quanto si può spendere ORA per i video AI: mai
//   più del netto comprato e mai più del saldo totale (se le
//   monete comprate sono già uscite in regali, non tornano).
export function computeCoinBalances(entries) {
  let total = 0;
  let purchasedNet = 0;
  for (const entry of entries || []) {
    const delta = Number(entry?.delta) || 0;
    total += delta;
    if (entry?.reason === 'acquisto') purchasedNet += delta;
    if (entry?.reason === 'ai-video') purchasedNet += delta;
    if (entry?.reason === 'ai-rimborso') purchasedNet += delta;
  }
  return {
    total,
    purchasedNet,
    aiSpendable: Math.max(0, Math.min(purchasedNet, total))
  };
}

// Indirizzo base del server Mani nel Mondo (token Agora + AI):
// stessa origine del generatore di token.
export const AI_SERVER_BASE = 'https://mani-token-server.onrender.com';

export function createAiVideoService(store, { serverBase = AI_SERVER_BASE, fetchFn } = {}) {
  if (!store) throw new Error('createAiVideoService richiede un archivio dati.');
  const doFetch = fetchFn || (typeof globalThis !== 'undefined' ? globalThis.fetch : null);
  const base = String(serverBase || '').replace(/\/+$/, '');

  async function ledgerOf(userId) {
    const all = await store.list('coinLedger');
    return all.filter(e => String(e.userId) === String(userId));
  }

  return {
    // Stato del servizio AI sul server: { available } è vero solo
    // se il server ha la chiave del fornitore. Qualunque errore di
    // rete o risposta strana = non disponibile (gate chiuso, mai
    // addebiti a scatola chiusa).
    async status() {
      if (!doFetch) return { available: false, reason: 'rete-non-disponibile' };
      try {
        const res = await doFetch(`${base}/ai/status`);
        if (!res || !res.ok) return { available: false, reason: 'server-non-pronto' };
        const data = await res.json();
        return { available: Boolean(data && data.available), reason: data?.available ? '' : 'chiave-mancante' };
      } catch {
        return { available: false, reason: 'server-non-raggiungibile' };
      }
    },

    async balances(userId) {
      return computeCoinBalances(await ledgerOf(userId));
    },

    async myVideos(userId) {
      const all = await store.list('aiVideos');
      return all.filter(v => String(v.userId) === String(userId));
    },

    // Crea la richiesta: controlla il saldo acquistato, addebita le
    // monete, registra la richiesta e la inoltra al server. Se il
    // server non accetta il lavoro, rimborso immediato e stato
    // «fallito»: l'utente non perde mai monete per un video mai
    // partito.
    async requestVideo(input) {
      const price = aiPrice(input?.tier, input?.durationSeconds);
      if (!price) return { ok: false, errors: ['Livello o durata del video non riconosciuti.'] };
      const tier = price.level;
      const kind = aiKindById(input?.kind);
      if (!kind) return { ok: false, errors: ['Scegli se partire da un testo o da una foto.'] };
      const prompt = String(input?.prompt || '').trim();
      if (prompt.length < 3) return { ok: false, errors: ['Scrivi la descrizione del video (almeno 3 caratteri).'] };
      if (prompt.length > 500) return { ok: false, errors: ['Descrizione troppo lunga: massimo 500 caratteri.'] };
      const userId = String(input?.userId || '');
      if (!userId) return { ok: false, errors: ['Devi accedere con il tuo account.'] };
      const imageUrl = String(input?.imageUrl || '').trim();
      if (kind.id === 'foto' && !imageUrl) return { ok: false, errors: ['Per il video da foto serve l’indirizzo della foto di partenza.'] };

      const gate = await this.status();
      if (!gate.available) {
        return { ok: false, errors: ['La creazione video AI è in arrivo: attivazione in corso. Nessuna moneta è stata addebitata.'], gated: true };
      }
      const balances = await this.balances(userId);
      if (balances.aiSpendable < price.cost) {
        return { ok: false, errors: [`Monete acquistate insufficienti: questo video costa ${price.cost} monete e ne hai ${balances.aiSpendable} acquistate disponibili. Il bonus di benvenuto e i regali non valgono per i video AI: servono monete comprate con i pacchetti.`] };
      }
      const inserted = await store.insert('aiVideos', {
        userId,
        userName: String(input?.userName || ''),
        kind: kind.id,
        tier: tier.id,
        durationSeconds: price.seconds,
        clips: price.clips,
        prompt,
        imageUrl,
        cost: price.cost,
        status: 'in-coda',
        videoUrl: '',
        clipUrls: [],
        providerJobId: '',
        refunded: false
      });
      if (!inserted.ok) return inserted;
      const video = inserted.item;
      const debit = await store.insert('coinLedger', { userId, delta: -price.cost, reason: 'ai-video', ref: video.id });
      if (!debit.ok) {
        await store.update('aiVideos', video.id, { status: 'fallito' });
        return { ok: false, errors: ['Addebito monete non riuscito: nessuna generazione avviata.'] };
      }
      try {
        const res = await doFetch(`${base}/ai/generate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ jobId: video.id, kind: kind.id, tier: tier.id, prompt, imageUrl, clips: price.clips, durationSeconds: price.seconds })
        });
        const data = res && res.ok ? await res.json() : null;
        if (!data || !data.providerJobId) throw new Error('server-rifiutato');
        const updated = await store.update('aiVideos', video.id, { status: 'in-generazione', providerJobId: String(data.providerJobId) });
        return { ok: true, errors: [], video: updated.item || { ...video, status: 'in-generazione', providerJobId: String(data.providerJobId) } };
      } catch {
        // Il lavoro non è partito: rimborso immediato e completo.
        await store.insert('coinLedger', { userId, delta: price.cost, reason: 'ai-rimborso', ref: video.id });
        const updated = await store.update('aiVideos', video.id, { status: 'fallito', refunded: true });
        return { ok: false, errors: ['Il server di generazione non ha accettato il lavoro: le monete ti sono state rimborsate.'], video: updated.item || video, refunded: true };
      }
    },

    // Aggiorna lo stato di un video dal server: pronto (con
    // indirizzo del video) o fallito (con rimborso automatico, una
    // sola volta).
    async refreshVideo(videoId) {
      const video = await store.getById('aiVideos', videoId);
      if (!video) return { ok: false, errors: ['Video non trovato.'] };
      if (video.status === 'pronto' || video.status === 'fallito') return { ok: true, errors: [], video };
      if (!doFetch || !video.providerJobId) return { ok: true, errors: [], video };
      let data = null;
      try {
        const res = await doFetch(`${base}/ai/jobs/${encodeURIComponent(video.providerJobId)}`);
        if (res && res.ok) data = await res.json();
      } catch { data = null; }
      if (!data || !data.status) return { ok: true, errors: [], video };
      if (data.status === 'pronto' && data.videoUrl) {
        const clipUrls = Array.isArray(data.clipUrls) ? data.clipUrls.map(String) : [String(data.videoUrl)];
        const updated = await store.update('aiVideos', video.id, { status: 'pronto', videoUrl: String(data.videoUrl), clipUrls });
        return { ok: true, errors: [], video: updated.item || video };
      }
      if (data.status === 'fallito') {
        if (!video.refunded) {
          await store.insert('coinLedger', { userId: video.userId, delta: Number(video.cost) || 0, reason: 'ai-rimborso', ref: video.id });
        }
        const updated = await store.update('aiVideos', video.id, { status: 'fallito', refunded: true });
        return { ok: true, errors: [], video: updated.item || video, refunded: true };
      }
      if (data.status === 'in-coda' || data.status === 'in-generazione') {
        if (data.status !== video.status) {
          const updated = await store.update('aiVideos', video.id, { status: data.status });
          return { ok: true, errors: [], video: updated.item || video };
        }
      }
      return { ok: true, errors: [], video };
    }
  };
}
