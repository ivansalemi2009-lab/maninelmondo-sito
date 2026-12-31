// ------------------------------------------------------------------
// STICKER DELLA CHAT (release 1.7.1, punto 14 — funzione chiesta
// da Gaia e autorizzata da Ivan).
//
// Due famiglie:
//  - PACCHETTO BASE: sticker pronti (emoji grandi in stile
//    adesivo), viaggiano nel messaggio col solo campo
//    «stickerEmoji» — nessun file da caricare, funzionano
//    anche con rete lenta.
//  - STICKER PERSONALI: l'utente sceglie una SUA foto, la
//    ritaglia in quadrato (zoom e spostamento) e la salva:
//    il ritaglio sale sullo spazio esterno (Cloudinary) e il
//    documento «stickers» ne tiene l'indirizzo, così lo
//    sticker resta riutilizzabile in ogni conversazione.
//
//  - GIF PERSONALI (1.7.2, punto C): create dall'utente da un
//    video o una foto con il codificatore di src/gif-crea.js;
//    stanno nella stessa collezione «stickers» col campo
//    kind:'gif' e si elencano/inviano dal pannello GIF.
//
// La matematica del ritaglio è pura (computeStickerCrop): dato
// il lato della foto, lo zoom e lo spostamento in frazioni,
// restituisce il rettangolo sorgente quadrato da disegnare sul
// canvas di uscita (512×512). La schermata usa gli stessi
// numeri per l'anteprima e per il file salvato: ciò che vedi
// è ciò che parte.
// ------------------------------------------------------------------
import { validateSticker } from './store.js';

// Pacchetto base: id stabile, emoji e nome. L'emoji deve essere
// una singola emoji (isFreeEmojiKind nel validatore messaggi).
export const BASE_STICKER_PACK = [
  { id: 'base-ok', emoji: '👍', name: 'Pollice su' },
  { id: 'base-cuore', emoji: '❤️', name: 'Cuore' },
  { id: 'base-risata', emoji: '😂', name: 'Risata' },
  { id: 'base-amore', emoji: '😍', name: 'Innamorato' },
  { id: 'base-festa', emoji: '🎉', name: 'Festa' },
  { id: 'base-fuoco', emoji: '🔥', name: 'Fuoco' },
  { id: 'base-stella', emoji: '⭐', name: 'Stella' },
  { id: 'base-applauso', emoji: '👏', name: 'Applauso' },
  { id: 'base-forza', emoji: '💪', name: 'Forza' },
  { id: 'base-oksegno', emoji: '👌', name: 'Perfetto' },
  { id: 'base-pensiero', emoji: '🤔', name: 'Pensieroso' },
  { id: 'base-sonno', emoji: '😴', name: 'Sonno' },
  { id: 'base-arrabbiato', emoji: '😡', name: 'Arrabbiato' },
  { id: 'base-triste', emoji: '😢', name: 'Triste' },
  { id: 'base-bacio', emoji: '😘', name: 'Bacio' },
  { id: 'base-sole', emoji: '😎', name: 'Figo' }
];

export function baseStickerById(id) {
  return BASE_STICKER_PACK.find(s => s.id === String(id || '')) || null;
}

export function baseStickerByEmoji(emoji) {
  return BASE_STICKER_PACK.find(s => s.emoji === String(emoji || '')) || null;
}

// Lato del file sticker salvato: quadrato 512×512 (grande
// abbastanza per vedersi bene in chat, leggero da mandare).
export const STICKER_OUTPUT_SIZE = 512;

// Rettangolo sorgente del ritaglio quadrato. La foto viene
// coperta («cover») dal quadrato alla scala base; zoom >= 1
// ingrandisce (il quadrato sorgente si restringe); panX/panY
// in [-1, 1] spostano il centro del ritaglio dentro i margini
// possibili. Il risultato resta SEMPRE dentro la foto e
// quadrato: la schermata può fidarsi dei numeri.
export function computeStickerCrop(imageWidth, imageHeight, { zoom = 1, panX = 0, panY = 0 } = {}) {
  const w = Math.max(1, Number(imageWidth) || 0);
  const h = Math.max(1, Number(imageHeight) || 0);
  const z = Math.min(4, Math.max(1, Number(zoom) || 1));
  const base = Math.min(w, h);
  const side = base / z;
  const maxOffsetX = (w - side) / 2;
  const maxOffsetY = (h - side) / 2;
  const clampPan = v => Math.min(1, Math.max(-1, Number(v) || 0));
  const cx = w / 2 + clampPan(panX) * maxOffsetX;
  const cy = h / 2 + clampPan(panY) * maxOffsetY;
  const sx = Math.min(w - side, Math.max(0, cx - side / 2));
  const sy = Math.min(h - side, Math.max(0, cy - side / 2));
  return {
    sx: Math.round(sx * 100) / 100,
    sy: Math.round(sy * 100) / 100,
    side: Math.round(side * 100) / 100,
    outputSize: STICKER_OUTPUT_SIZE
  };
}

let stickerSeq = 0;
function newStickerId() {
  stickerSeq += 1;
  return `sticker-${Date.now().toString(36)}-${stickerSeq}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

export function createStickerService(store) {
  if (!store) throw new Error('createStickerService richiede un archivio dati.');

  // Elenco grezzo dei documenti personali di un utente
  // (sticker E gif personali stanno nella stessa collezione
  // «stickers»: le GIF portano il campo kind:'gif').
  async function listMineRaw(ownerId) {
    // Query vincolata sul proprietario quando l'archivio la
    // offre (regole Firestore dimostrabili); altrove elenco
    // + filtro in memoria.
    const all = typeof store.listWhereEqual === 'function'
      ? await store.listWhereEqual('stickers', 'ownerId', String(ownerId || ''))
      : (await store.list('stickers')).filter(s => String(s.ownerId || '') === String(ownerId || ''));
    return all.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  }

  return {
    // I miei sticker personali, dal più recente (le GIF
    // personali NON sono sticker e restano fuori).
    async listMyStickers(ownerId) {
      return (await listMineRaw(ownerId)).filter(s => String(s.kind || 'sticker') !== 'gif');
    },

    // Le mie GIF personali (1.7.2, punto C), dalla più recente.
    async listMyGifs(ownerId) {
      return (await listMineRaw(ownerId)).filter(s => String(s.kind || '') === 'gif');
    },

    // Salva una GIF personale creata dall'utente (il file GIF
    // vero è già stato costruito e caricato dalla schermata):
    // stesso documento degli sticker, con kind:'gif' — le
    // regole della collezione coprono già proprietario e
    // indirizzo del file, nessuna regola nuova serve.
    async createPersonalGif(owner, uploaded) {
      const ownerId = String(owner?.id || '');
      if (!ownerId) return { ok: false, errors: ['Devi aver fatto l’accesso per salvare una GIF.'] };
      const record = {
        id: newStickerId(),
        ownerId,
        ownerName: String(owner?.name || ''),
        remoteUrl: String(uploaded?.remoteUrl || ''),
        remoteId: uploaded?.remoteId ? String(uploaded.remoteId) : null,
        kind: 'gif'
      };
      const errors = validateSticker(record);
      if (errors.length) return { ok: false, errors };
      return store.insert('stickers', record);
    },

    // Salva uno sticker personale: il file è già stato
    // caricato sullo spazio esterno dalla schermata; qui si
    // valida e si registra il documento.
    async createSticker(owner, uploaded) {
      const ownerId = String(owner?.id || '');
      if (!ownerId) return { ok: false, errors: ['Devi aver fatto l’accesso per salvare uno sticker.'] };
      const record = {
        id: newStickerId(),
        ownerId,
        ownerName: String(owner?.name || ''),
        remoteUrl: String(uploaded?.remoteUrl || ''),
        remoteId: uploaded?.remoteId ? String(uploaded.remoteId) : null
      };
      const errors = validateSticker(record);
      if (errors.length) return { ok: false, errors };
      return store.insert('stickers', record);
    },

    // Cancella uno sticker personale: solo il proprietario.
    async removeSticker(stickerId, ownerId) {
      const existing = await store.getById('stickers', String(stickerId || ''));
      if (!existing) return { ok: false, errors: ['Sticker non trovato.'] };
      if (String(existing.ownerId || '') !== String(ownerId || '')) {
        return { ok: false, errors: ['Puoi cancellare solo i tuoi sticker.'] };
      }
      return store.remove('stickers', existing.id);
    }
  };
}
