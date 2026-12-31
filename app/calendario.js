// ------------------------------------------------------------------
// CALENDARIO (release 1.7.1, punto 19 — chiesto da Gaia,
// autorizzato da Ivan): schermata Calendario dal menù del
// Profilo. Mese visibile, giorno toccabile, eventi personali:
// appuntamenti, promemoria e turni/orari di lavoro (titolo,
// giorno, ora di inizio e fine, note), con modifica e
// cancellazione. Gli eventi sono SOLO del proprietario
// (collezione «calendarEvents», un documento per evento con
// ownerId; regole Firestore coerenti: li legge e li scrive
// solo lui).
//
// Promemoria: un evento può avere «remindAt» (quando avvisare).
// L'avviso è IN-APP: mentre l'app è aperta, il giro di controllo
// dell'app (ogni ~30 secondi) trova i promemoria scaduti non
// ancora avvisati e li mostra (notifica in-app + avviso a
// schermo), segnandoli «notifiedAt» perché non si ripetano.
// Le notifiche a APP CHIUSA non passano di qui: richiederebbero
// il canale push già esistente e una valutazione a parte.
// ------------------------------------------------------------------

export const CALENDAR_EVENT_KINDS = [
  { id: 'evento', name: 'Evento' },
  { id: 'appuntamento', name: 'Appuntamento' },
  { id: 'promemoria', name: 'Promemoria' },
  { id: 'turno', name: 'Turno di lavoro' }
];

export function calendarEventKind(id) {
  return CALENDAR_EVENT_KINDS.find(k => k.id === id) || CALENDAR_EVENT_KINDS[0];
}

// Chiave giorno «YYYY-MM-DD» da una data (locale) o da un ISO.
export function calendarDayKey(value) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Griglia del mese: settimane di 7 giorni a partire dal lunedì,
// con i giorni dei mesi vicini a riempire la prima e l'ultima
// settimana. Ogni cella: { dayKey, day (numero), inMonth, today }.
export function calendarMonthGrid(year, month, today = new Date()) {
  const first = new Date(year, month, 1);
  // Lunedì = 0 … domenica = 6.
  const lead = (first.getDay() + 6) % 7;
  const start = new Date(year, month, 1 - lead);
  const todayKey = calendarDayKey(today);
  const cells = [];
  for (let i = 0; i < 42; i += 1) {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    cells.push({
      dayKey: calendarDayKey(date),
      day: date.getDate(),
      inMonth: date.getMonth() === month,
      today: calendarDayKey(date) === todayKey
    });
    // 42 celle bastano sempre (6 settimane); se la quinta
    // settimana chiude il mese, la sesta è di riempimento e va
    // bene mostrarla solo quando serve: qui si tiene la
    // griglia fissa a 6 righe per un'altezza stabile.
  }
  return cells;
}

export function eventsOnDay(events, dayKey) {
  return (Array.isArray(events) ? events : [])
    .filter(e => e && e.day === dayKey)
    .sort((a, b) => String(a.startTime || '').localeCompare(String(b.startTime || '')));
}

// Promemoria dovuti: remindAt raggiunto e non ancora avvisati.
export function dueCalendarReminders(events, now = new Date()) {
  const nowMs = now.getTime();
  return (Array.isArray(events) ? events : []).filter(e => {
    if (!e || !e.remindAt || e.notifiedAt) return false;
    const at = Date.parse(e.remindAt);
    return Number.isFinite(at) && at <= nowMs;
  });
}

let calendarSeq = 0;

export function createCalendarService(store) {
  if (!store) throw new Error('createCalendarService richiede un archivio dati.');
  return {
    async listMyEvents(ownerId) {
      // Query vincolata sul proprietario quando l'archivio la
      // offre (Firestore: è la forma che le regole «solo il
      // proprietario» possono dimostrare); altrove elenco +
      // filtro in memoria, stesso risultato.
      const all = typeof store.listWhereEqual === 'function'
        ? await store.listWhereEqual('calendarEvents', 'ownerId', String(ownerId || ''))
        : (await store.list('calendarEvents')).filter(e => String(e.ownerId || '') === String(ownerId || ''));
      return all
        .sort((a, b) => String(a.day || '').localeCompare(String(b.day || '')) || String(a.startTime || '').localeCompare(String(b.startTime || '')));
    },

    async createEvent(owner, input = {}) {
      const record = {
        id: `calev-${Date.now().toString(36)}-${(++calendarSeq).toString(36)}${Math.floor(Math.random() * 1e4).toString(36)}`,
        ownerId: String(owner?.id || ''),
        ownerName: String(owner?.name || ''),
        kind: calendarEventKind(input.kind).id,
        title: String(input.title || '').trim(),
        day: String(input.day || ''),
        startTime: String(input.startTime || ''),
        endTime: String(input.endTime || ''),
        notes: String(input.notes || '').trim(),
        remindAt: String(input.remindAt || ''),
        notifiedAt: ''
      };
      const inserted = await store.insert('calendarEvents', record);
      if (!inserted.ok) return inserted;
      return { ok: true, errors: [], item: inserted.item };
    },

    async updateEvent(eventId, ownerId, patch = {}) {
      const existing = await store.getById('calendarEvents', eventId);
      if (!existing) return { ok: false, errors: ['Evento non trovato.'] };
      if (String(existing.ownerId || '') !== String(ownerId || '')) {
        return { ok: false, errors: ['Puoi modificare solo i tuoi eventi.'] };
      }
      const clean = {};
      if (patch.kind !== undefined) clean.kind = calendarEventKind(patch.kind).id;
      if (patch.title !== undefined) clean.title = String(patch.title || '').trim();
      if (patch.day !== undefined) clean.day = String(patch.day || '');
      if (patch.startTime !== undefined) clean.startTime = String(patch.startTime || '');
      if (patch.endTime !== undefined) clean.endTime = String(patch.endTime || '');
      if (patch.notes !== undefined) clean.notes = String(patch.notes || '').trim();
      if (patch.remindAt !== undefined) { clean.remindAt = String(patch.remindAt || ''); clean.notifiedAt = ''; }
      if (patch.notifiedAt !== undefined) clean.notifiedAt = String(patch.notifiedAt || '');
      const updated = await store.update('calendarEvents', eventId, clean);
      if (!updated.ok) return updated;
      return { ok: true, errors: [], item: updated.item };
    },

    async removeEvent(eventId, ownerId) {
      const existing = await store.getById('calendarEvents', eventId);
      if (!existing) return { ok: false, errors: ['Evento non trovato.'] };
      if (String(existing.ownerId || '') !== String(ownerId || '')) {
        return { ok: false, errors: ['Puoi eliminare solo i tuoi eventi.'] };
      }
      const removed = await store.remove('calendarEvents', eventId);
      if (!removed.ok) return removed;
      return { ok: true, errors: [] };
    },

    async markReminderNotified(eventId, ownerId, atIso = new Date().toISOString()) {
      return this.updateEvent(eventId, ownerId, { notifiedAt: atIso });
    }
  };
}
