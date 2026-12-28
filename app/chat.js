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
import { CHAT_MESSAGE_MAX } from './store.js';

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

let chatSeq = 0;
function chatMessageId() {
  chatSeq += 1;
  return `msg-${Date.now().toString(36)}-${chatSeq}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

export function createChatService(store) {
  if (!store) throw new Error('createChatService richiede un archivio dati.');

  async function getConversation(id) {
    return store.getById('conversations', id);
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
      const existing = await getConversation(id);
      if (existing) return { ok: true, errors: [], item: existing, created: false };
      const record = {
        id,
        participants: [meId, otherId],
        names: { [meId]: String(me?.name || ''), [otherId]: String(other?.name || '') },
        lastMessageText: '',
        lastMessageAt: '',
        unreadCounts: { [meId]: 0, [otherId]: 0 }
      };
      const inserted = await store.insert('conversations', record);
      if (!inserted.ok) return inserted;
      return { ok: true, errors: [], item: inserted.item, created: true };
    },

    async getConversation(id) { return getConversation(id); },

    async listConversationsFor(userId) {
      const all = await store.list('conversations');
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
      if (!conv) return { ok: false, errors: ['Conversazione non trovata.'] };
      const senderId = String(sender?.id || '');
      if (!Array.isArray(conv.participants) || !conv.participants.map(String).includes(senderId)) {
        return { ok: false, errors: ['Solo i due partecipanti possono scrivere in questa conversazione.'] };
      }
      const text = String(rawText ?? '').trim();
      if (!text) return { ok: false, errors: ['Il messaggio è vuoto.'] };
      if (text.length > CHAT_MESSAGE_MAX) return { ok: false, errors: [`Messaggio troppo lungo: massimo ${CHAT_MESSAGE_MAX} caratteri.`] };
      const inserted = await store.insert(chatMessagesCollection(conversationId), {
        id: chatMessageId(),
        senderId,
        senderName: String(sender?.name || ''),
        text
      });
      if (!inserted.ok) return inserted;
      const otherId = chatOtherParticipant(conv, senderId);
      const counts = { ...(conv.unreadCounts || {}) };
      counts[senderId] = 0;
      if (otherId) counts[otherId] = chatUnreadFor(conv, otherId) + 1;
      await store.update('conversations', conversationId, {
        lastMessageText: text.slice(0, 300),
        lastMessageAt: inserted.item.createdAt || new Date().toISOString(),
        unreadCounts: counts
      });
      return { ok: true, errors: [], item: inserted.item };
    },

    async markConversationRead(conversationId, userId) {
      const conv = await getConversation(conversationId);
      if (!conv) return { ok: false, errors: ['Conversazione non trovata.'] };
      if (!Array.isArray(conv.participants) || !conv.participants.map(String).includes(String(userId))) {
        return { ok: false, errors: ['Solo i due partecipanti possono aprire questa conversazione.'] };
      }
      if (chatUnreadFor(conv, userId) === 0) return { ok: true, errors: [], item: conv };
      const counts = { ...(conv.unreadCounts || {}), [userId]: 0 };
      return store.update('conversations', conversationId, { unreadCounts: counts });
    }
  };
}
