// ------------------------------------------------------------------
// CHAT PRIVATE UNO-A-UNO (release 1.3.0, funzione aggiunta da Ivan).
// Conversazioni tra due utenti registrati: collezione
// «conversations» (partecipanti, anteprima ultimo messaggio,
// contatori non letti) e messaggi nella sottocollezione
// conversations/{id}/messages. L'id della conversazione è
// deterministico (i due uid ordinati): la stessa coppia non può
// creare due conversazioni diverse. Solo i due partecipanti
// possono leggere e scrivere (regole Firestore dedicate).
// ------------------------------------------------------------------
import { CHAT_MEDIA_TYPES, CHAT_MESSAGE_MAX, isFreeEmojiKind, isValidStickerEmoji } from './store.js';

export function chatConversationIdFor(userA, userB) {
  return [String(userA || ''), String(userB || '')].sort().join('__');
}

export function chatMessagesCollection(conversationId) {
  return `conversations/${conversationId}/messages`;
}

export function chatOtherParticipant(conversation, userId) {
  const participants = Array.isArray(conversation?.participants) ? conversation.participants : [];
  return participants.find(p => String(p) !== String(userId)) || '';
}

export function chatUnreadFor(conversation, userId) {
  const counts = conversation?.unreadCounts && typeof conversation.unreadCounts === 'object' ? conversation.unreadCounts : {};
  const value = Number(counts[userId]);
  return Number.isInteger(value) && value > 0 ? value : 0;
}

export function chatTotalUnread(conversations, userId) {
  return (conversations || []).reduce((sum, conv) => sum + chatUnreadFor(conv, userId), 0);
}

// Riepilogo delle reazioni di UN messaggio di chat (1.5.5): per
// ogni emoji, conteggio e se è la mia. Puro, per i test e la
// schermata (chip sotto la bolla).
export function summarizeMessageReactions(reactions, messageId, myId) {
  const byKind = new Map();
  for (const reaction of reactions || []) {
    if (String(reaction?.messageId || '') !== String(messageId || '')) continue;
    const kind = String(reaction.kind || '');
    if (!isFreeEmojiKind(kind)) continue;
    const entry = byKind.get(kind) || { kind, count: 0, mine: false };
    entry.count += 1;
    if (String(reaction.fromId || '') === String(myId || '')) entry.mine = true;
    byKind.set(kind, entry);
  }
  return [...byKind.values()].sort((a, b) => b.count - a.count);
}

let chatSeq = 0;
function chatMessageId() {
  chatSeq += 1;
  return `msg-${Date.now().toString(36)}-${chatSeq}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

// Giorno e orario di un messaggio (release 1.7.1, punto 9 —
// richiesta di Ivan e Gaia: sotto OGNI messaggio, vocali
// compresi): «Oggi · 14:32», «Ieri · 14:32», «12 nov · 14:32»
// nello stesso anno, «12/11/2025 · 14:32» negli anni passati.
// Funzione pura: `now` iniettabile per le prove.
const CHAT_MONTHS_IT = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
export function messageDayTimeLabel(iso, now = new Date()) {
  const d = new Date(iso || '');
  if (!Number.isFinite(d.getTime())) return '';
  const ref = new Date(now);
  const time = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  const sameDay = d.getFullYear() === ref.getFullYear() && d.getMonth() === ref.getMonth() && d.getDate() === ref.getDate();
  if (sameDay) return `Oggi · ${time}`;
  const yesterday = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() - 1);
  if (d.getFullYear() === yesterday.getFullYear() && d.getMonth() === yesterday.getMonth() && d.getDate() === yesterday.getDate()) {
    return `Ieri · ${time}`;
  }
  if (d.getFullYear() === ref.getFullYear()) return `${d.getDate()} ${CHAT_MONTHS_IT[d.getMonth()]} · ${time}`;
  return `${d.getDate()}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()} · ${time}`;
}

// Stato di consegna di un messaggio MIO verso l'altra persona
// (release 1.7.1, punto 9 stile WhatsApp): «letto» se l'altro
// è in readBy; per i VOCALI anche «ascoltato» se è in playedBy
// (l'indicatore cambia quando il destinatario riproduce
// l'audio — estensione chiesta da Gaia). Puro, per i test.
export function messageReceiptFor(message, otherId) {
  const other = String(otherId || '');
  const readBy = Array.isArray(message?.readBy) ? message.readBy.map(String) : [];
  const playedBy = Array.isArray(message?.playedBy) ? message.playedBy.map(String) : [];
  return {
    read: Boolean(other) && readBy.includes(other),
    played: Boolean(other) && playedBy.includes(other)
  };
}

export function createChatService(store) {
  if (!store) throw new Error('createChatService richiede un archivio dati.');

  async function getConversation(id) {
    return store.getById('conversations', id);
  }

  // Invio condiviso (testo e media): inserisce il messaggio e
  // aggiorna anteprima e non-letti della conversazione (il
  // destinatario +1, il mittente a zero). «preview» è il testo
  // breve mostrato nell'elenco conversazioni.
  async function appendMessage(conv, sender, fields, preview) {
    const inserted = await store.insert(chatMessagesCollection(conv.id), {
      id: chatMessageId(),
      senderId: String(sender?.id || ''),
      senderName: String(sender?.name || ''),
      ...fields
    });
    if (!inserted.ok) return inserted;
    const otherId = chatOtherParticipant(conv, String(sender?.id || ''));
    const counts = { ...(conv.unreadCounts || {}) };
    counts[String(sender?.id || '')] = 0;
    if (otherId) counts[otherId] = chatUnreadFor(conv, otherId) + 1;
    await store.update('conversations', conv.id, {
      lastMessageText: String(preview || '').slice(0, 300),
      lastMessageAt: inserted.item.createdAt || new Date().toISOString(),
      unreadCounts: counts
    });
    return { ok: true, errors: [], item: inserted.item };
  }

  function participantError(conv, senderId) {
    if (!conv) return 'Conversazione non trovata.';
    if (!Array.isArray(conv.participants) || !conv.participants.map(String).includes(senderId)) {
      return 'Solo i due partecipanti possono scrivere in questa conversazione.';
    }
    return '';
  }

  // Segna come LETTI i singoli messaggi dell'altra persona
  // (release 1.7.1, punto 9): scrive readBy/readAt su ogni
  // messaggio non mio che non mi ha ancora tra i lettori —
  // è il dato dietro le spunte del mittente. Ritorna quanti
  // messaggi sono stati segnati in questo giro.
  // Condivisione di un post o di un video (1.7.1, punto 18,
  // stile Instagram): il contenuto viaggia come messaggio con
  // anteprima (titolo ed eventuale copertina) e riferimento
  // all'originale; il tocco sull'anteprima lo apre nell'app.
  // sharedKind: 'post' | 'video'; sharedId: id del momento.
  async function sendSharedMessage(conversationId, sender, { sharedKind, sharedId, sharedTitle = '', sharedThumb = '' } = {}) {
    const conv = await getConversation(conversationId);
    const notAllowed = participantError(conv, String(sender?.id || ''));
    if (notAllowed) return { ok: false, errors: [notAllowed] };
    const kind = sharedKind === 'video' ? 'video' : 'post';
    const target = String(sharedId || '').trim();
    if (!target) return { ok: false, errors: ['Contenuto da condividere non valido.'] };
    const thumb = String(sharedThumb || '').trim();
    if (thumb && !/^https:\/\/\S+$/.test(thumb)) return { ok: false, errors: ['Anteprima del contenuto condiviso non valida.'] };
    return appendMessage(conv, sender, {
      text: '',
      mediaType: 'condivisione',
      sharedKind: kind,
      sharedId: target,
      sharedTitle: String(sharedTitle || '').slice(0, 200),
      ...(thumb ? { mediaUrl: thumb } : {})
    }, kind === 'video' ? '🎬 Video condiviso' : '🖼️ Post condiviso');
  }

  async function markMessagesSeenImpl(conversationId, userId) {
    const conv = await getConversation(conversationId);
    if (!conv) return { ok: false, errors: ['Conversazione non trovata.'], marked: 0 };
    if (!Array.isArray(conv.participants) || !conv.participants.map(String).includes(String(userId))) {
      return { ok: false, errors: ['Solo i due partecipanti possono aprire questa conversazione.'], marked: 0 };
    }
    const me = String(userId);
    const messages = await store.list(chatMessagesCollection(conversationId));
    let marked = 0;
    for (const message of messages) {
      if (String(message.senderId || '') === me) continue;
      const readBy = Array.isArray(message.readBy) ? message.readBy.map(String) : [];
      if (readBy.includes(me)) continue;
      // Niente .catch() sul risultato: l'archivio locale è
      // sincrono (update ritorna un oggetto, non una promessa)
      // e il .catch() esploderebbe proprio lì — le spunte
      // morivano in silenzio sull'archivio locale (trovato dai
      // test della 1.7.1). try/catch + await vale per entrambi.
      let result = null;
      try {
        result = await store.update(chatMessagesCollection(conversationId), message.id, {
          readBy: [...readBy, me],
          readAt: new Date().toISOString()
        });
      } catch { result = { ok: false }; }
      if (result && result.ok) marked += 1;
    }
    return { ok: true, errors: [], marked };
  }

  return {
    // Apre (o crea) la conversazione tra due persone. Rifiuta
    // l'auto-conversazione e i dati mancanti.
    async openConversation(me, other) {
      const meId = String(me?.id || '');
      const otherId = String(other?.id || '');
      if (!meId || !otherId) return { ok: false, errors: ['Persona non valida per la chat.'] };
      if (meId === otherId) return { ok: false, errors: ['Non puoi scrivere a te stesso.'] };
      const id = chatConversationIdFor(meId, otherId);
      // Lettura difensiva: con le regole Firestore pubblicate, la
      // lettura di una conversazione ANCORA INESISTENTE viene negata
      // (la regola di lettura guarda i partecipanti del documento e
      // su un documento che non c'è il controllo fallisce), quindi
      // getById solleva «Missing or insufficient permissions» invece
      // di restituire null. Un errore di lettura qui vuol dire solo
      // «non risulta una conversazione»: si passa alla creazione,
      // che è la regola a decidere se è lecita (creatore tra i due
      // partecipanti). Prima questo errore risaliva senza rete fino
      // alla schermata e il pulsante «Scrivi a …» moriva in silenzio
      // (difetto segnalato da Ivan il 2026-12-28 sulla 1.3.0).
      let existing = null;
      try { existing = await getConversation(id); } catch { existing = null; }
      if (existing) return { ok: true, errors: [], item: existing, created: false };
      const record = {
        id,
        participants: [meId, otherId],
        names: { [meId]: String(me?.name || ''), [otherId]: String(other?.name || '') },
        lastMessageText: '',
        lastMessageAt: '',
        unreadCounts: { [meId]: 0, [otherId]: 0 }
      };
      let inserted;
      try {
        inserted = await store.insert('conversations', record);
      } catch {
        return { ok: false, errors: ['Non sono riuscito ad aprire la chat: controlla la connessione e riprova.'] };
      }
      if (!inserted.ok) return inserted;
      return { ok: true, errors: [], item: inserted.item, created: true };
    },

    async getConversation(id) { return getConversation(id); },

    async listConversationsFor(userId) {
      // In cloud la lista libera di «conversations» è negata dalle
      // regole (leggono solo i partecipanti): se l'archivio offre la
      // query vincolata per partecipante si usa quella, altrimenti
      // (archivio locale) si elenca e si filtra in memoria.
      const all = typeof store.listWhereArrayContains === 'function'
        ? await store.listWhereArrayContains('conversations', 'participants', String(userId))
        : await store.list('conversations');
      return all
        .filter(conv => Array.isArray(conv.participants) && conv.participants.map(String).includes(String(userId)))
        .sort((a, b) => String(b.lastMessageAt || b.createdAt || '').localeCompare(String(a.lastMessageAt || a.createdAt || '')));
    },

    async listMessages(conversationId) {
      const items = await store.list(chatMessagesCollection(conversationId));
      return items.sort((a, b) => String(a.createdAt || '').localeCompare(String(b.createdAt || '')));
    },

    // Invia un messaggio: solo un partecipante, testo non vuoto e
    // entro il tetto. Aggiorna anteprima e non-letti della
    // conversazione (il destinatario +1, il mittente a zero).
    async sendMessage(conversationId, sender, rawText) {
      const conv = await getConversation(conversationId);
      const notAllowed = participantError(conv, String(sender?.id || ''));
      if (notAllowed) return { ok: false, errors: [notAllowed] };
      const text = String(rawText ?? '').trim();
      if (!text) return { ok: false, errors: ['Il messaggio è vuoto.'] };
      if (text.length > CHAT_MESSAGE_MAX) return { ok: false, errors: [`Messaggio troppo lungo: massimo ${CHAT_MESSAGE_MAX} caratteri.`] };
      return appendMessage(conv, sender, { text }, text);
    },

    // Invia un messaggio con allegato (foto, video o vocale): il
    // file è già stato caricato sullo spazio esterno dall'app e
    // qui arriva il suo indirizzo. Il testo di accompagnamento è
    // facoltativo; nell'elenco conversazioni l'anteprima nomina
    // l'allegato quando manca il testo.
    async sendMediaMessage(conversationId, sender, media) {
      const conv = await getConversation(conversationId);
      const notAllowed = participantError(conv, String(sender?.id || ''));
      if (notAllowed) return { ok: false, errors: [notAllowed] };
      const mediaUrl = String(media?.mediaUrl ?? '').trim();
      const mediaType = String(media?.mediaType ?? '');
      if (!CHAT_MEDIA_TYPES.includes(mediaType)) {
        return { ok: false, errors: ['Allegato non valido: deve essere una foto, un video o un vocale.'] };
      }
      // Sticker del pacchetto base (1.7.1, punto 14): viaggia
      // senza file, con la sola emoji nel campo stickerEmoji.
      if (mediaType === 'sticker' && !mediaUrl) {
        const stickerEmoji = String(media?.stickerEmoji ?? '').trim();
        if (!isValidStickerEmoji(stickerEmoji)) {
          return { ok: false, errors: ['Sticker non valido: scegli uno sticker del pacchetto o uno dei tuoi.'] };
        }
        return appendMessage(conv, sender, { text: '', mediaType, stickerEmoji }, `${stickerEmoji} Sticker`);
      }
      if (!mediaUrl || !/^https:\/\/\S+$/.test(mediaUrl)) {
        return { ok: false, errors: ['Allegato non valido: manca l’indirizzo del file caricato.'] };
      }
      const text = String(media?.text ?? '').trim();
      if (text.length > CHAT_MESSAGE_MAX) return { ok: false, errors: [`Didascalia troppo lunga: massimo ${CHAT_MESSAGE_MAX} caratteri.`] };
      const labels = { foto: '📷 Foto', video: '🎥 Video', audio: '🎤 Messaggio vocale', gif: '🎞️ GIF animata', sticker: 'Sticker' };
      return appendMessage(conv, sender, { text, mediaUrl, mediaType }, text || labels[mediaType]);
    },

    // Condivisione post/video nei messaggi (1.7.1, punto 18):
    // vedi sendSharedMessage sopra.
    async sendSharedMessage(conversationId, sender, shared) {
      return sendSharedMessage(conversationId, sender, shared);
    },

    // Reazioni emoji ai messaggi (1.5.5): un documento per
    // messaggio e persona nella collezione «chatReactions» (id
    // «{messageId}__{uid}»). Toccare un'emoji la mette; ritoccare
    // la stessa la toglie; toccarne un'altra la sostituisce.
    async toggleMessageReaction(conversationId, messageId, user, kind) {
      const conv = await getConversation(conversationId);
      const notAllowed = participantError(conv, String(user?.id || ''));
      if (notAllowed) return { ok: false, errors: [notAllowed] };
      if (!isFreeEmojiKind(kind)) return { ok: false, errors: ['Reazione non valida: serve una singola emoji.'] };
      const id = `${String(messageId || '')}__${String(user?.id || '')}`;
      const existing = await store.getById('chatReactions', id);
      if (existing && String(existing.kind) === String(kind)) {
        const removed = await store.remove('chatReactions', id);
        if (!removed.ok) return { ok: false, errors: removed.errors || ['Reazione non rimossa.'] };
        return { ok: true, errors: [], active: false, kind };
      }
      if (existing) {
        const updated = await store.update('chatReactions', id, { kind });
        if (!updated.ok) return { ok: false, errors: updated.errors || ['Reazione non salvata.'] };
        return { ok: true, errors: [], active: true, kind };
      }
      const inserted = await store.insert('chatReactions', {
        id,
        messageId: String(messageId || ''),
        conversationId: String(conversationId || ''),
        fromId: String(user?.id || ''),
        fromName: String(user?.name || ''),
        kind
      });
      if (!inserted.ok) return { ok: false, errors: inserted.errors || ['Reazione non salvata.'] };
      return { ok: true, errors: [], active: true, kind };
    },

    async listMessageReactions(conversationId) {
      const all = await store.list('chatReactions');
      return all.filter(r => String(r.conversationId || '') === String(conversationId || ''));
    },

    // Vedi markMessagesSeenImpl sopra (punto 9, release 1.7.1).
    async markMessagesSeen(conversationId, userId) {
      return markMessagesSeenImpl(conversationId, userId);
    },

    // Segna un VOCALE come ASCOLTATO da chi lo ha ricevuto
    // (release 1.7.1, estensione del punto 9 chiesta da Gaia):
    // quando il destinatario riproduce l'audio, il mittente
    // vede la conferma di ascolto. Vale solo per i messaggi
    // audio e solo per chi NON li ha mandati; l'ascolto segna
    // anche la lettura.
    async markMessagePlayed(conversationId, messageId, userId) {
      const conv = await getConversation(conversationId);
      if (!conv) return { ok: false, errors: ['Conversazione non trovata.'] };
      if (!Array.isArray(conv.participants) || !conv.participants.map(String).includes(String(userId))) {
        return { ok: false, errors: ['Solo i due partecipanti possono aprire questa conversazione.'] };
      }
      const message = await store.getById(chatMessagesCollection(conversationId), String(messageId || ''));
      if (!message) return { ok: false, errors: ['Messaggio non trovato.'] };
      if (String(message.mediaType || '') !== 'audio') return { ok: false, errors: ['Solo i messaggi vocali hanno la conferma di ascolto.'] };
      const me = String(userId);
      if (String(message.senderId || '') === me) return { ok: false, errors: ['Non puoi segnare come ascoltato un vocale tuo.'] };
      const playedBy = Array.isArray(message.playedBy) ? message.playedBy.map(String) : [];
      const readBy = Array.isArray(message.readBy) ? message.readBy.map(String) : [];
      if (playedBy.includes(me) && readBy.includes(me)) return { ok: true, errors: [], item: message, already: true };
      const patch = {};
      if (!playedBy.includes(me)) { patch.playedBy = [...playedBy, me]; patch.playedAt = new Date().toISOString(); }
      if (!readBy.includes(me)) { patch.readBy = [...readBy, me]; patch.readAt = patch.readAt || new Date().toISOString(); }
      const updated = await store.update(chatMessagesCollection(conversationId), message.id, patch);
      if (!updated.ok) return updated;
      return { ok: true, errors: [], item: updated.item };
    },

    async markConversationRead(conversationId, userId) {
      const conv = await getConversation(conversationId);
      if (!conv) return { ok: false, errors: ['Conversazione non trovata.'] };
      if (!Array.isArray(conv.participants) || !conv.participants.map(String).includes(String(userId))) {
        return { ok: false, errors: ['Solo i due partecipanti possono aprire questa conversazione.'] };
      }
      // Spunte per-messaggio (1.7.1): aprire la conversazione
      // segna letti anche i singoli messaggi, non solo il
      // contatore — altrimenti le spunte del mittente non
      // cambierebbero mai. Un fallimento qui non blocca il
      // contatore (si ritenta alla prossima apertura).
      await markMessagesSeenImpl(conversationId, userId).catch(() => null);
      if (chatUnreadFor(conv, userId) === 0) return { ok: true, errors: [], item: conv };
      const counts = { ...(conv.unreadCounts || {}), [userId]: 0 };
      return store.update('conversations', conversationId, { unreadCounts: counts });
    }
  };
}
