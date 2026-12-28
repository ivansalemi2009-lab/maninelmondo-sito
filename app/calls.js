// ------------------------------------------------------------------
// VIDEOCHIAMATE PRIVATE UNO-A-UNO (release 1.3.0, funzione
// aggiunta da Ivan). Il flusso vive nella collezione «calls»:
// chi chiama crea la chiamata (stato «chiamata»), chi riceve —
// con l'app aperta — vede la schermata di arrivo e può accettare
// (stato «in-corso»: entrambi entrano nel canale Agora dedicato)
// o rifiutare (stato «chiusa», motivo «rifiutata»). Senza risposta
// entro CALL_RING_TIMEOUT_MS la chiamata si chiude con motivo
// «nessuna-risposta»: mai attese mute. La chiusura normale è
// «terminata», l'annullo di chi chiama mentre suona «annullata».
// LIMITE DICHIARATO: senza notifiche push (decisione aperta) la
// chiamata suona solo se chi riceve ha l'app aperta.
// ------------------------------------------------------------------
import { CALL_END_REASONS, CALL_STATUSES } from './store.js';

export const CALL_RING_TIMEOUT_MS = 45000;

export function callChannelFor(callId) {
  return `call-${String(callId || '')}`;
}

export function callIsParticipant(call, userId) {
  return Boolean(call) && (String(call.callerId) === String(userId) || String(call.calleeId) === String(userId));
}

export function callOtherParty(call, userId) {
  if (!call) return null;
  if (String(call.callerId) === String(userId)) return { id: String(call.calleeId), name: String(call.calleeName || '') };
  if (String(call.calleeId) === String(userId)) return { id: String(call.callerId), name: String(call.callerName || '') };
  return null;
}

// Macchina a stati PURA: dato lo stato attuale e un'azione,
// restituisce il nuovo stato o gli errori. Le azioni: 'accetta'
// e 'rifiuta' (solo chi riceve, solo da «chiamata»), 'chiudi'
// (entrambi: da «in-corso» = terminata, da «chiamata» di chi
// chiama = annullata), 'scade' (solo da «chiamata» oltre il tempo
// di squillo = nessuna-risposta).
export function callTransition(call, action, actorId, nowMs = Date.now()) {
  if (!call) return { ok: false, errors: ['Chiamata non trovata.'] };
  if (!callIsParticipant(call, actorId)) return { ok: false, errors: ['Solo i due partecipanti possono gestire questa chiamata.'] };
  if (call.status === 'chiusa') return { ok: false, errors: ['La chiamata è già chiusa.'] };
  const isCaller = String(call.callerId) === String(actorId);
  if (action === 'accetta') {
    if (isCaller) return { ok: false, errors: ['Chi chiama non può accettare la propria chiamata.'] };
    if (call.status !== 'chiamata') return { ok: false, errors: ['La chiamata non sta più squillando.'] };
    return { ok: true, errors: [], patch: { status: 'in-corso', answeredAt: new Date(nowMs).toISOString() } };
  }
  if (action === 'rifiuta') {
    if (isCaller) return { ok: false, errors: ['Chi chiama non può rifiutare la propria chiamata: può annullarla.'] };
    if (call.status !== 'chiamata') return { ok: false, errors: ['La chiamata non sta più squillando.'] };
    return { ok: true, errors: [], patch: { status: 'chiusa', endReason: 'rifiutata', endedAt: new Date(nowMs).toISOString() } };
  }
  if (action === 'chiudi') {
    const endReason = call.status === 'in-corso' ? 'terminata' : (isCaller ? 'annullata' : 'rifiutata');
    return { ok: true, errors: [], patch: { status: 'chiusa', endReason, endedAt: new Date(nowMs).toISOString() } };
  }
  if (action === 'scade') {
    if (call.status !== 'chiamata') return { ok: false, errors: ['Solo una chiamata che squilla può scadere.'] };
    const started = Date.parse(call.createdAt || '') || 0;
    if (nowMs - started < CALL_RING_TIMEOUT_MS) return { ok: false, errors: ['La chiamata sta ancora squillando.'] };
    return { ok: true, errors: [], patch: { status: 'chiusa', endReason: 'nessuna-risposta', endedAt: new Date(nowMs).toISOString() } };
  }
  return { ok: false, errors: ['Azione sulla chiamata non riconosciuta.'] };
}

export function callEndReasonText(reason) {
  return {
    'rifiutata': 'Chiamata rifiutata.',
    'nessuna-risposta': 'Nessuna risposta.',
    'terminata': 'Chiamata terminata.',
    'annullata': 'Chiamata annullata.'
  }[reason] || 'Chiamata chiusa.';
}

let callSeq = 0;
function newCallId() {
  callSeq += 1;
  return `call-${Date.now().toString(36)}-${callSeq}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

export function createCallService(store) {
  if (!store) throw new Error('createCallService richiede un archivio dati.');

  async function applyTransition(id, action, actorId) {
    const call = await store.getById('calls', id);
    if (!call) return { ok: false, errors: ['Chiamata non trovata.'] };
    const transition = callTransition(call, action, actorId);
    if (!transition.ok) return transition;
    return store.update('calls', id, transition.patch);
  }

  return {
    // Crea la chiamata: canale dedicato derivato dall'id, stato
    // «chiamata». Rifiuta auto-chiamate e destinatari mancanti.
    async startCall(caller, callee) {
      const callerId = String(caller?.id || '');
      const calleeId = String(callee?.id || '');
      if (!callerId || !calleeId) return { ok: false, errors: ['Persona non valida per la videochiamata.'] };
      if (callerId === calleeId) return { ok: false, errors: ['Non puoi videochiamare te stesso.'] };
      const id = newCallId();
      const record = {
        id,
        callerId, callerName: String(caller?.name || ''),
        calleeId, calleeName: String(callee?.name || ''),
        channel: callChannelFor(id),
        status: 'chiamata',
        endReason: ''
      };
      const inserted = await store.insert('calls', record);
      if (!inserted.ok) return inserted;
      return { ok: true, errors: [], item: inserted.item };
    },

    async getCall(id) { return store.getById('calls', id); },

    async acceptCall(id, actorId) { return applyTransition(id, 'accetta', actorId); },
    async rejectCall(id, actorId) { return applyTransition(id, 'rifiuta', actorId); },
    async endCall(id, actorId) { return applyTransition(id, 'chiudi', actorId); },
    async expireCall(id, actorId) { return applyTransition(id, 'scade', actorId); },

    async listCallsFor(userId) {
      const all = await store.list('calls');
      return all
        .filter(call => callIsParticipant(call, userId))
        .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    },

    // La chiamata in arrivo più recente per questo utente.
    async incomingCallFor(userId) {
      const calls = await this.listCallsFor(userId);
      return calls.find(call => call.status === 'chiamata' && String(call.calleeId) === String(userId)) || null;
    }
  };
}
