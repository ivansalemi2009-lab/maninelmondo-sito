// INTERAZIONI SOCIALI VERE — commenti, reazioni ai momenti e like
// alle storie (release 1.4.9).
//
// Perché questo modulo esiste: nella prova reale della 1.4.8
// (2026-12-30) è emerso che commenti e «Mi piace/Complimenti» ai
// post erano SOLO locali (stato salvato sul dispositivo, toast
// «Commento salvato localmente»): l'altro telefono non li vedeva
// MAI, e il like alle storie non esisteva proprio. Da qui in poi
// ogni interazione è una scrittura nell'archivio condiviso (lo
// stesso store dei momenti: Firestore col cloud attivo, locale in
// demo), con documenti firmati da chi scrive:
//
// - commenti:  sottocollezione moments/{id}/comments,
//              authorId == uid di chi scrive (regole Firestore 1.4.9);
// - reazioni:  sottocollezione moments/{id}/reactions, un documento
//              per persona e tipo con id «{tipo}__{uid}» e campo
//              fromId == uid; mettere/togliere = creare/cancellare
//              il proprio documento;
// - like storie: collezione storyLikes, un documento per storia e
//              persona con id «{storyId}__{uid}» e fromId == uid.
//              Dalla 1.5.2 il like è MULTIPLO: ogni tocco sul cuore
//              aggiunge +1 al campo «count» del proprio documento,
//              fino a un massimo di 100 per persona e storia (niente
//              più toggle: il like non si toglie toccando di nuovo).
//              I documenti nati prima della 1.5.2 non hanno «count»:
//              valgono 1. Il totale di una storia è la SOMMA dei
//              count; il proprietario vede nome e ×count di ognuno.
//
// Gli errori NON si inghiottono: le funzioni restituiscono
// { ok:false, errors } per i rifiuti di validazione e LASCIANO
// SALIRE le eccezioni dell'archivio (rete, permessi Firestore):
// chi chiama deve mostrarle, mai trasformarle in un successo.

import { MOMENT_REACTION_KINDS, isFreeEmojiKind } from './store.js';

export function momentCommentsPath(momentId) {
  return `moments/${momentId}/comments`;
}

export function momentReactionsPath(momentId) {
  return `moments/${momentId}/reactions`;
}

export function reactionDocId(kind, uid) {
  return `${kind}__${uid}`;
}

export function storyLikeDocId(storyId, uid) {
  return `${storyId}__${uid}`;
}

// Tetto dei like multipli alle storie (1.5.2): una persona può
// dare al massimo 100 like alla stessa storia.
export const STORY_LIKE_MAX = 100;

// Quanti like vale un documento storyLikes: il campo «count» se è
// un intero valido (1–100); i documenti nati prima della 1.5.2
// non hanno «count» e valgono 1; un count corrotto vale 1, mai
// un numero inventato sopra il tetto.
export function storyLikeCount(like) {
  const n = Number(like?.count);
  return Number.isInteger(n) && n >= 1 && n <= STORY_LIKE_MAX ? n : 1;
}

function byCreatedAtAsc(a, b) {
  return String(a?.createdAt || '').localeCompare(String(b?.createdAt || ''));
}

export function createSocialService(store) {
  if (!store) throw new Error('createSocialService richiede l’archivio dati (store).');

  async function listComments(momentId) {
    const items = await store.list(momentCommentsPath(momentId));
    return [...items].sort(byCreatedAtAsc);
  }

  async function addComment(momentId, { authorId, authorName, authorPhotoURL = '', text } = {}) {
    const result = await store.insert(momentCommentsPath(momentId), {
      authorId: String(authorId || ''),
      authorName: String(authorName || ''),
      authorPhotoURL: String(authorPhotoURL || ''),
      text: String(text || '').trim().slice(0, 500)
    });
    if (!result.ok) return { ok: false, errors: result.errors || ['Commento non salvato.'] };
    return { ok: true, errors: [], comment: result.item };
  }

  async function removeComment(momentId, commentId) {
    return store.remove(momentCommentsPath(momentId), commentId);
  }

  async function listReactions(momentId) {
    return store.list(momentReactionsPath(momentId));
  }

  // Accende o spegne la reazione «kind» di una persona su un
  // momento. Ritorna lo stato DOPO l'operazione (active) così la
  // schermata si riallinea ai dati veri, non a un'ipotesi locale.
  async function toggleReaction(momentId, { fromId, fromName = '', kind } = {}) {
    // Tipi classici (like/complimenti) oppure una singola emoji
    // libera dal selettore completo (1.5.5): in entrambi i casi il
    // documento è «{kind}__{uid}» e mettere/togliere resta un toggle.
    if (!MOMENT_REACTION_KINDS.includes(kind) && !isFreeEmojiKind(kind)) return { ok: false, errors: ['Tipo di reazione non valido.'] };
    const path = momentReactionsPath(momentId);
    const id = reactionDocId(kind, fromId);
    const existing = await store.getById(path, id);
    if (existing) {
      const removed = await store.remove(path, id);
      if (!removed.ok) return { ok: false, errors: removed.errors || ['Reazione non rimossa.'] };
      return { ok: true, errors: [], active: false };
    }
    const inserted = await store.insert(path, {
      id,
      fromId: String(fromId || ''),
      fromName: String(fromName || ''),
      kind
    });
    if (!inserted.ok) return { ok: false, errors: inserted.errors || ['Reazione non salvata.'] };
    return { ok: true, errors: [], active: true };
  }

  async function listStoryLikes(storyId) {
    const items = await store.list('storyLikes');
    return items.filter(like => String(like.storyId || '') === String(storyId)).sort(byCreatedAtAsc);
  }

  // Like multiplo alla storia (1.5.2): ogni chiamata aggiunge +1
  // al count del documento di chi tocca, fino al tetto di 100.
  // Primo tocco: crea il documento con count = 1. Tocchi
  // successivi: incrementa il documento ESISTENTE (i documenti
  // senza count valgono 1). Al tetto: nessun incremento e
  // l'esito lo dichiara con maxed = true — la schermata mostra
  // «Hai dato il massimo di like a questa storia.». Ritorna il
  // count DOPO l'operazione, così la schermata si riallinea ai
  // dati veri. Il like NON si toglie più (niente toggle).
  async function addStoryLike(storyId, { fromId, fromName = '' } = {}) {
    const id = storyLikeDocId(storyId, fromId);
    const existing = await store.getById('storyLikes', id);
    if (!existing) {
      const inserted = await store.insert('storyLikes', {
        id,
        storyId: String(storyId || ''),
        fromId: String(fromId || ''),
        fromName: String(fromName || ''),
        count: 1
      });
      if (!inserted.ok) return { ok: false, errors: inserted.errors || ['Like non salvato.'], count: 0, maxed: false };
      return { ok: true, errors: [], count: 1, maxed: false };
    }
    const current = storyLikeCount(existing);
    if (current >= STORY_LIKE_MAX) return { ok: true, errors: [], count: current, maxed: true };
    const updated = await store.update('storyLikes', id, { count: current + 1 });
    if (!updated.ok) return { ok: false, errors: updated.errors || ['Like non salvato.'], count: current, maxed: false };
    return { ok: true, errors: [], count: current + 1, maxed: current + 1 >= STORY_LIKE_MAX };
  }

  return { listComments, addComment, removeComment, listReactions, toggleReaction, listStoryLikes, addStoryLike };
}

// Riepilogo delle reazioni di un momento per la schermata: conteggi
// per tipo e se l'utente corrente ha reagito. Puro, per i test.
export function summarizeReactions(reactions, myId) {
  const summary = { like: 0, complimenti: 0, myLike: false, myComplimenti: false };
  for (const reaction of reactions || []) {
    if (!MOMENT_REACTION_KINDS.includes(reaction?.kind)) continue;
    summary[reaction.kind] += 1;
    if (String(reaction.fromId || '') === String(myId || '')) {
      if (reaction.kind === 'like') summary.myLike = true;
      if (reaction.kind === 'complimenti') summary.myComplimenti = true;
    }
  }
  return summary;
}

// Riepilogo delle reazioni EMOJI LIBERE di un momento (1.5.5):
// per ogni emoji diversa da like/complimenti, quante persone
// l'hanno messa e se l'ho messa io — la schermata le mostra come
// chip con conteggio sotto il post. Puro, per i test.
export function summarizeEmojiReactions(reactions, myId) {
  const byKind = new Map();
  for (const reaction of reactions || []) {
    const kind = String(reaction?.kind || '');
    if (!isFreeEmojiKind(kind)) continue;
    const entry = byKind.get(kind) || { kind, count: 0, mine: false, names: [] };
    entry.count += 1;
    if (String(reaction.fromId || '') === String(myId || '')) entry.mine = true;
    if (reaction.fromName) entry.names.push(String(reaction.fromName));
    byKind.set(kind, entry);
  }
  return [...byKind.values()].sort((a, b) => b.count - a.count);
}

// Riepilogo dei like di una storia per la schermata (1.5.2):
// totale = SOMMA dei count (i documenti senza count valgono 1),
// myCount = quanti ne ho dati io, e l'elenco per il proprietario
// con nome e ×count di ciascuno. Puro, per i test.
export function summarizeStoryLikes(likes, myId) {
  const summary = { total: 0, myCount: 0, likers: [] };
  for (const like of likes || []) {
    const count = storyLikeCount(like);
    summary.total += count;
    if (String(like?.fromId || '') === String(myId || '')) summary.myCount = count;
    summary.likers.push({ fromId: String(like?.fromId || ''), fromName: String(like?.fromName || ''), count });
  }
  return summary;
}
