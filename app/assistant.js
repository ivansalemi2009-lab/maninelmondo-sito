// ------------------------------------------------------------------
// ASSISTENTE IN APP (release 1.7.1, punto 17 — decisione di
// Ivan): chat di aiuto dentro Mani nel Mondo. L'app NON parla
// col servizio esterno e NON contiene nessuna chiave: chiama
// il token server del progetto (endpoint /assistant), che è
// l'unico a tenere la chiave in variabile d'ambiente.
//
// Degrado dichiarato: se il server non è configurato o non
// risponde, lo stato è «non disponibile» e la schermata mostra
// «Assistente in arrivo» — nessun errore tecnico, nessun
// blocco. I limiti (lunghezza, tetto giornaliero) li applica
// il server; qui si rispecchia solo la lunghezza massima per
// dare un avviso immediato prima dell'invio.
// ------------------------------------------------------------------
import { AGORA_CONFIG } from './agora-config.js';

export const ASSISTANT_MAX_MESSAGE_CHARS = 1000;
export const ASSISTANT_UNAVAILABLE_TEXT = 'Assistente in arrivo';
export const ASSISTANT_HISTORY_KEPT = 8;

// Base del token server: l'indirizzo configurato è quello del
// generatore di token («…/token»); l'assistente sta allo
// stesso indirizzo, percorso «/assistant».
export function assistantBaseUrl(config = AGORA_CONFIG) {
  const raw = String(config?.tokenProviderUrl || '').trim();
  if (!raw) return '';
  return raw.replace(/\/token\/?$/, '').replace(/\/+$/, '');
}

// Cronologia NORMALIZZATA per il servizio esterno (1.7.2 —
// blocco dell'assistente dopo due messaggi, prova reale di
// Gaia): il modello a valle accetta SOLO turni alternati
// user/model che iniziano con user. La schermata può aver
// salvato in mezzo anche avvisi locali (ruolo «note»: testi di
// degrado o di errore mostrati all'utente, che NON sono parole
// dell'assistente e non devono MAI entrare nella cronologia).
// Qui: si tengono solo i turni user/model veri, si scarta un
// eventuale inizio «model», si fondono i turni consecutivi
// dello stesso ruolo tenendo il più recente, e si tengono al
// massimo gli ultimi ASSISTANT_HISTORY_KEPT turni SENZA rompere
// l'alternanza (il taglio parte sempre da un turno user).
export function normalizeAssistantHistory(history, maxItems = ASSISTANT_HISTORY_KEPT) {
  const cap = Math.max(0, Math.floor(Number(maxItems) || 0));
  const turns = [];
  for (const item of Array.isArray(history) ? history : []) {
    if (!item || typeof item.text !== 'string' || !item.text.trim()) continue;
    if (item.role !== 'user' && item.role !== 'model') continue;
    const turn = { role: item.role, text: String(item.text).slice(0, ASSISTANT_MAX_MESSAGE_CHARS) };
    if (turns.length && turns[turns.length - 1].role === turn.role) turns[turns.length - 1] = turn;
    else turns.push(turn);
  }
  while (turns.length && turns[0].role !== 'user') turns.shift();
  const kept = cap > 0 ? turns.slice(-cap) : [];
  while (kept.length && kept[0].role !== 'user') kept.shift();
  return kept;
}

export function createAssistantService({ config = AGORA_CONFIG, fetchImpl } = {}) {
  const doFetch = typeof fetchImpl === 'function' ? fetchImpl : ((...args) => globalThis.fetch(...args));
  const base = assistantBaseUrl(config);

  return {
    isConfigured: () => Boolean(base),

    // Il servizio c'è? Senza chiave lato server (o server
    // irraggiungibile) la risposta è false e la schermata
    // mostra «Assistente in arrivo».
    async status() {
      if (!base) return { available: false };
      try {
        const res = await doFetch(`${base}/assistant/status`);
        if (!res || res.ok === false) return { available: false };
        const body = typeof res.json === 'function' ? await res.json().catch(() => null) : null;
        return { available: Boolean(body?.available) };
      } catch {
        return { available: false };
      }
    },

    // Una domanda. Esiti: { ok:true, reply } oppure
    // { ok:false, available:false } (degrado: «in arrivo»)
    // oppure { ok:false, available:true, errors } (avviso da
    // mostrare: messaggio vuoto/lungo, tetto giornaliero).
    async ask({ userId, message, history = [] } = {}) {
      const text = String(message ?? '').trim();
      if (!text) return { ok: false, available: true, errors: ['Scrivi prima un messaggio.'] };
      if (text.length > ASSISTANT_MAX_MESSAGE_CHARS) {
        return { ok: false, available: true, errors: [`Messaggio troppo lungo: massimo ${ASSISTANT_MAX_MESSAGE_CHARS} caratteri.`] };
      }
      if (!base) return { ok: false, available: false, errors: [] };
      const keptHistory = normalizeAssistantHistory(history);
      // Se la cronologia finisce con un turno user SENZA
      // risposta (uno scambio precedente è caduto), quel
      // testo si fonde nel messaggio nuovo: due turni user di
      // fila sono una sequenza che il modello rifiuta, e da
      // lì in poi OGNI invio fallirebbe — è il meccanismo che
      // bloccava l'assistente dopo i primi scambi.
      let effectiveText = text;
      if (keptHistory.length && keptHistory[keptHistory.length - 1].role === 'user') {
        const orphan = keptHistory.pop();
        effectiveText = `${orphan.text}\n${text}`.slice(0, ASSISTANT_MAX_MESSAGE_CHARS * 2);
      }
      try {
        const res = await doFetch(`${base}/assistant`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId: String(userId || ''), message: effectiveText, history: keptHistory })
        });
        const body = res && typeof res.json === 'function' ? await res.json().catch(() => null) : null;
        if (body && body.available === false) return { ok: false, available: false, errors: [] };
        if (res && res.ok && body && typeof body.reply === 'string' && body.reply.trim()) {
          return { ok: true, available: true, reply: body.reply.trim(), errors: [] };
        }
        if (body && typeof body.error === 'string' && body.error) {
          return { ok: false, available: true, errors: [body.error] };
        }
        return { ok: false, available: false, errors: [] };
      } catch {
        return { ok: false, available: false, errors: [] };
      }
    }
  };
}
