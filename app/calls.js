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
// SQUILLO: con l'app aperta lo porta il giro di presenza (il
// record «calls» viene letto in tempo reale); dalla 1.4.3, con le
// notifiche push attive (src/push.js), chi chiama manda anche la
// push FCM al chiamato, così la chiamata si annuncia pure ad app
// chiusa e il tocco sulla notifica apre l'app sullo squillo.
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

// ------------------------------------------------------------------
// VIDEOCHIAMATE DI GRUPPO (aggiunte su richiesta di Ivan il
// 2026-12-28, sopra la stessa infrastruttura: collezione «calls»,
// canale Agora per chiamata, token server). Un record con
// kind «gruppo» ha: «participantIds» (tutti i membri del
// gruppo/conversazione invitati), «participantNames» (id → nome),
// «joinedIds» (chi è dentro ORA), «declinedIds» (chi ha detto
// «non ora»: non gli si ripropone, ma può entrare dopo).
// La chiamata nasce «in-corso» con dentro chi l'ha creata; ogni
// membro può entrare e uscire da solo — la chiamata resta aperta
// per gli altri e si chiude («chiusa», motivo «terminata») solo
// quando esce anche l'ultima persona presente, oppure quando chi
// l'ha creata la chiude per tutti («chiudi»). Le chiamate
// uno-a-uno NON passano di qui: la loro macchina a stati sopra
// resta quella di sempre.
// ------------------------------------------------------------------
export function callIsGroup(call) {
  return Boolean(call) && String(call.kind || '') === 'gruppo';
}

export function groupCallMembers(call) {
  return Array.isArray(call?.participantIds) ? call.participantIds.map(String) : [];
}

export function groupCallJoined(call) {
  return Array.isArray(call?.joinedIds) ? call.joinedIds.map(String) : [];
}

export function groupCallDeclined(call) {
  return Array.isArray(call?.declinedIds) ? call.declinedIds.map(String) : [];
}

export function groupCallIsMember(call, userId) {
  return callIsGroup(call) && groupCallMembers(call).includes(String(userId));
}

export function groupCallName(call, userId) {
  const names = call?.participantNames && typeof call.participantNames === 'object' ? call.participantNames : {};
  return String(names[userId] || '');
}

// Macchina a stati PURA delle chiamate di gruppo. Azioni:
// 'entra' (un membro entra: finisce in joinedIds e non più tra
// chi ha declinato), 'esci' (chi è dentro esce: se era l'ultimo,
// la chiamata si chiude «terminata»), 'rifiuta' (un membro non
// ancora dentro dice «non ora»: finisce in declinedIds, la
// chiamata NON si chiude), 'chiudi' (solo chi l'ha creata: chiude
// per tutti).
export function groupCallTransition(call, action, actorId, nowMs = Date.now()) {
  if (!call) return { ok: false, errors: ['Chiamata non trovata.'] };
  if (!callIsGroup(call)) return { ok: false, errors: ['Questa non è una videochiamata di gruppo.'] };
  if (!groupCallIsMember(call, actorId)) return { ok: false, errors: ['Solo le persone del gruppo possono entrare in questa chiamata.'] };
  if (call.status === 'chiusa') return { ok: false, errors: ['La chiamata di gruppo è già chiusa.'] };
  const me = String(actorId);
  const joined = groupCallJoined(call);
  const declined = groupCallDeclined(call);
  if (action === 'entra') {
    if (joined.includes(me)) return { ok: false, errors: ['Sei già dentro questa chiamata.'] };
    return {
      ok: true, errors: [],
      patch: {
        joinedIds: [...joined, me],
        declinedIds: declined.filter(id => id !== me)
      }
    };
  }
  if (action === 'esci') {
    if (!joined.includes(me)) return { ok: false, errors: ['Non sei dentro questa chiamata.'] };
    const restano = joined.filter(id => id !== me);
    if (!restano.length) {
      return { ok: true, errors: [], patch: { joinedIds: [], status: 'chiusa', endReason: 'terminata', endedAt: new Date(nowMs).toISOString() } };
    }
    return { ok: true, errors: [], patch: { joinedIds: restano } };
  }
  if (action === 'rifiuta') {
    if (joined.includes(me)) return { ok: false, errors: ['Sei già dentro: per uscire usa «Esci».'] };
    if (declined.includes(me)) return { ok: true, errors: [], patch: {} };
    return { ok: true, errors: [], patch: { declinedIds: [...declined, me] } };
  }
  if (action === 'chiudi') {
    if (String(call.callerId) !== me) return { ok: false, errors: ['Solo chi ha avviato la chiamata di gruppo può chiuderla per tutti.'] };
    return { ok: true, errors: [], patch: { status: 'chiusa', endReason: 'terminata', endedAt: new Date(nowMs).toISOString() } };
  }
  return { ok: false, errors: ['Azione sulla chiamata di gruppo non riconosciuta.'] };
}

// Disposizione della griglia video in base a quanti video remoti
// si vedono: poche persone grandi, tante in griglia fitta.
export function groupGridLayout(remoteCount) {
  const n = Math.max(1, Math.floor(Number(remoteCount) || 0));
  if (n === 1) return { columns: 1, rows: 1 };
  if (n === 2) return { columns: 1, rows: 2 };
  if (n <= 4) return { columns: 2, rows: 2 };
  if (n <= 6) return { columns: 2, rows: 3 };
  return { columns: 3, rows: Math.ceil(n / 3) };
}

// Comandi della schermata di chiamata a scomparsa (1.5.3):
// durante la chiamata barra alta, riga filtri e barra dei
// pulsanti si nascondono da soli dopo ~3 secondi senza tocchi,
// così il video resta pulito a tutto schermo; un tocco sullo
// schermo li fa riapparire e il conto riparte. L'anteprima di sé
// NON è tra gli elementi nascosti: resta sempre visibile.
// Helper puro e provabile: timer iniettabili, onChange riceve
// true (comandi visibili) / false (comandi nascosti).
export const CALL_CHROME_HIDE_DELAY_MS = 3000;

export function createChromeAutoHide({ delayMs = CALL_CHROME_HIDE_DELAY_MS, setTimeoutImpl, clearTimeoutImpl, onChange } = {}) {
  const schedule = typeof setTimeoutImpl === 'function' ? setTimeoutImpl : (fn, ms) => setTimeout(fn, ms);
  const cancel = typeof clearTimeoutImpl === 'function' ? clearTimeoutImpl : id => clearTimeout(id);
  const notify = typeof onChange === 'function' ? onChange : () => {};
  let timer = null;
  let visible = true;
  let running = false;
  function setVisible(next) {
    if (visible === next) return;
    visible = next;
    notify(visible);
  }
  function arm() {
    if (timer !== null) { cancel(timer); timer = null; }
    if (!running) return;
    timer = schedule(() => { timer = null; setVisible(false); }, delayMs);
    if (timer && typeof timer.unref === 'function') timer.unref();
  }
  return {
    // Apertura della schermata: comandi visibili e conto partito.
    start() { running = true; setVisible(true); arm(); },
    // Tocco sullo schermo: i comandi tornano e il conto riparte.
    show() { if (!running) return; setVisible(true); arm(); },
    // Chiusura della schermata: timer fermo, comandi di nuovo
    // visibili per la prossima apertura.
    stop() {
      running = false;
      if (timer !== null) { cancel(timer); timer = null; }
      setVisible(true);
    },
    isVisible() { return visible; }
  };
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

  async function applyGroupTransition(id, action, actorId) {
    const call = await store.getById('calls', id);
    if (!call) return { ok: false, errors: ['Chiamata non trovata.'] };
    const transition = groupCallTransition(call, action, actorId);
    if (!transition.ok) return transition;
    if (!Object.keys(transition.patch).length) return { ok: true, errors: [], item: call };
    return store.update('calls', id, transition.patch);
  }

  // Elenco delle chiamate (gruppo e uno-a-uno) di un utente: in
  // cloud la lista libera di «calls» è negata dalle regole
  // (leggono solo i partecipanti), quindi se l'archivio offre la
  // query vincolata per partecipante si usa quella — è la forma
  // che le regole Firestore sanno verificare — altrimenti
  // (archivio locale) si elenca e si filtra in memoria.
  async function listCallRecords(userId) {
    return typeof store.listWhereArrayContains === 'function'
      ? store.listWhereArrayContains('calls', 'participantIds', String(userId))
      : store.list('calls');
  }

  async function listGroupCallRecords(userId) {
    const all = await listCallRecords(userId);
    return all.filter(call => groupCallIsMember(call, userId));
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
        // Partecipanti in forma elenco ANCHE per le uno-a-uno
        // (correzione del 2026-12-28 sera): il rilevamento delle
        // chiamate in arrivo in cloud può usare SOLO la query
        // «participantIds contiene il mio uid» — la lista libera
        // di «calls» è negata dalle regole e lo squillo non
        // arrivava mai. Con questo campo la uno-a-uno usa lo
        // stesso percorso già provato per gruppi e conversazioni,
        // e la conversione in gruppo a chiamata in corso resta
        // coerente (i partecipanti ci sono già).
        participantIds: [callerId, calleeId],
        participantNames: { [callerId]: String(caller?.name || ''), [calleeId]: String(callee?.name || '') },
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
      const all = await listCallRecords(userId);
      return all
        .filter(call => callIsParticipant(call, userId) || groupCallIsMember(call, userId))
        .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    },

    // La chiamata in arrivo più recente per questo utente.
    async incomingCallFor(userId) {
      const calls = await this.listCallsFor(userId);
      return calls.find(call => call.status === 'chiamata' && String(call.calleeId) === String(userId)) || null;
    },

    // --- Videochiamate di gruppo --------------------------------
    // Crea una chiamata di gruppo: chi la avvia è dentro da
    // subito (stato «in-corso»), gli altri membri la vedono come
    // invito finché è aperta. Servono almeno altre due persone
    // (tre in totale, chi avvia incluso): con una sola è la
    // videochiamata uno-a-uno di sempre.
    async startGroupCall(starter, members, anchor = {}) {
      const starterId = String(starter?.id || '');
      if (!starterId) return { ok: false, errors: ['Persona non valida per la videochiamata di gruppo.'] };
      const chosen = [];
      const seen = new Set([starterId]);
      for (const member of Array.isArray(members) ? members : []) {
        const id = String(member?.id || '');
        if (!id || seen.has(id)) continue;
        seen.add(id);
        chosen.push({ id, name: String(member?.name || '') });
      }
      if (chosen.length < 2) {
        return { ok: false, errors: ['Per una videochiamata di gruppo scegli almeno due persone: con una sola è la videochiamata uno-a-uno.'] };
      }
      const id = newCallId();
      const participantNames = { [starterId]: String(starter?.name || '') };
      for (const member of chosen) participantNames[member.id] = member.name;
      const record = {
        id,
        kind: 'gruppo',
        callerId: starterId, callerName: String(starter?.name || ''),
        calleeId: '', calleeName: '',
        conversationId: String(anchor?.conversationId || ''),
        groupName: String(anchor?.groupName || ''),
        participantIds: [starterId, ...chosen.map(m => m.id)],
        participantNames,
        joinedIds: [starterId],
        declinedIds: [],
        channel: callChannelFor(id),
        status: 'in-corso',
        endReason: ''
      };
      const inserted = await store.insert('calls', record);
      if (!inserted.ok) return inserted;
      return { ok: true, errors: [], item: inserted.item };
    },

    async joinGroupCall(id, actorId) { return applyGroupTransition(id, 'entra', actorId); },
    async leaveGroupCall(id, actorId) { return applyGroupTransition(id, 'esci', actorId); },
    async declineGroupCall(id, actorId) { return applyGroupTransition(id, 'rifiuta', actorId); },
    async closeGroupCall(id, actorId) { return applyGroupTransition(id, 'chiudi', actorId); },

    // Aggiunge persone a una chiamata: se è una uno-a-uno in
    // corso la TRASFORMA in chiamata di gruppo (i due restano
    // dentro, i nuovi sono invitati); se è già di gruppo allarga
    // i partecipanti. Solo chi è nella chiamata può aggiungere.
    async addGroupMembers(id, actor, newMembers) {
      const call = await store.getById('calls', id);
      if (!call) return { ok: false, errors: ['Chiamata non trovata.'] };
      const actorId = String(actor?.id || '');
      const isParty = callIsParticipant(call, actorId) || groupCallIsMember(call, actorId);
      if (!isParty) return { ok: false, errors: ['Solo chi è nella chiamata può aggiungere persone.'] };
      if (call.status === 'chiusa') return { ok: false, errors: ['La chiamata è già chiusa.'] };
      const fresh = [];
      const seen = new Set(callIsGroup(call) ? groupCallMembers(call) : [String(call.callerId), String(call.calleeId)]);
      for (const member of Array.isArray(newMembers) ? newMembers : []) {
        const mid = String(member?.id || '');
        if (!mid || seen.has(mid)) continue;
        seen.add(mid);
        fresh.push({ id: mid, name: String(member?.name || '') });
      }
      if (!fresh.length) return { ok: false, errors: ['Nessuna persona nuova da aggiungere: sono già tutte nella chiamata.'] };
      if (!callIsGroup(call)) {
        if (call.status !== 'in-corso') {
          return { ok: false, errors: ['Puoi aggiungere persone solo a chiamata in corso: aspetta che l’altra persona risponda.'] };
        }
        const participantNames = {
          [String(call.callerId)]: String(call.callerName || ''),
          [String(call.calleeId)]: String(call.calleeName || '')
        };
        for (const member of fresh) participantNames[member.id] = member.name;
        return store.update('calls', id, {
          kind: 'gruppo',
          participantIds: [String(call.callerId), String(call.calleeId), ...fresh.map(m => m.id)],
          participantNames,
          joinedIds: [String(call.callerId), String(call.calleeId)],
          declinedIds: []
        });
      }
      const participantNames = { ...(call.participantNames || {}) };
      for (const member of fresh) participantNames[member.id] = member.name;
      return store.update('calls', id, {
        participantIds: [...groupCallMembers(call), ...fresh.map(m => m.id)],
        participantNames,
        declinedIds: groupCallDeclined(call).filter(d => !fresh.some(m => m.id === d))
      });
    },

    async listGroupCallsFor(userId) {
      const calls = await listGroupCallRecords(userId);
      return calls.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    },

    // La chiamata di gruppo aperta più recente in cui questo
    // utente è membro ma non è ancora dentro e non ha detto
    // «non ora»: è l'invito da mostrargli (solo con l'app aperta,
    // come per le uno-a-uno).
    async incomingGroupCallFor(userId) {
      const calls = await this.listGroupCallsFor(userId);
      const me = String(userId);
      return calls.find(call => call.status !== 'chiusa'
        && !groupCallJoined(call).includes(me)
        && !groupCallDeclined(call).includes(me)) || null;
    }
  };
}
