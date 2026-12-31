// GRUPPI (release 1.5.8) — i gruppi stile Facebook, punto
// forte chiesto da Ivan: gruppi per mestiere e/o città con
// bacheca propria, membri e ruoli.
//
// Dati (archivio condiviso):
// - «groups»: la STESSA collezione dei mini-gruppi delle
//   Novità (il validatore esistente chiede nome, mestiere e
//   città: il servizio mette valori di ripiego onesti quando
//   il creatore li lascia vuoti — «Tutti i mestieri»,
//   «Ovunque»). I gruppi social si riconoscono dal campo
//   socialGroup: true e portano in più descrizione, copertina,
//   visibilità, creatore, amministratori e membri.
// - «groupPosts»: i post della bacheca del gruppo (testo,
//   foto, video) con likedBy (elenco di chi ha messo Mi piace).
// - «groupComments»: i commenti ai post del gruppo.
// Le due collezioni nuove stanno in DATA_COLLECTIONS; le
// regole Firestore sono PREPARATE in firestore.rules (da
// pubblicare): lettura dei gruppi pubblici libera tra
// iscritti, dei privati solo ai membri.
//
// Visibilità: «pubblico» = si trova in Esplora e si entra
// subito; «privato» = non compare nelle ricerche dei non
// membri e la bacheca la vedono solo i membri (l'ingresso
// resta diretto, senza coda di approvazione: v1 dichiarata).
// Notifiche: a ogni nuovo post, un avviso in app agli altri
// membri — con parsimonia (quota Spark): al massimo
// GROUP_NOTIFICATION_CAP membri per post.

import { normalize } from './core.js';

export const GROUP_VISIBILITIES = ['pubblico', 'privato'];
export const GROUP_NOTIFICATION_CAP = 50;
export const GROUP_DEFAULT_OCCUPATION = 'Tutti i mestieri';
export const GROUP_DEFAULT_CITY = 'Ovunque';

export function validateSocialGroup(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  const name = String(data.name || '').trim();
  if (name.length < 2) errors.push('Dai un nome al gruppo (almeno 2 caratteri).');
  if (name.length > 90) errors.push('Nome del gruppo troppo lungo (massimo 90 caratteri).');
  if (String(data.description || '').length > 500) errors.push('Descrizione troppo lunga (massimo 500 caratteri).');
  if (data.visibility !== undefined && !GROUP_VISIBILITIES.includes(data.visibility)) errors.push('Visibilità del gruppo non valida: pubblico o privato.');
  return errors;
}

export function validateGroupPost(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  const text = String(data.text || '').trim();
  if (!text && !data.photoUrl && !data.videoUrl) errors.push('Scrivi qualcosa o allega una foto o un video.');
  if (text.length > 2000) errors.push('Post troppo lungo (massimo 2000 caratteri).');
  return errors;
}

export function isGroupMember(group, uid) {
  if (!group || !uid) return false;
  if (String(group.creatorId || '') === String(uid)) return true;
  return Array.isArray(group.memberIds) && group.memberIds.map(String).includes(String(uid));
}

export function groupRole(group, uid) {
  if (!group || !uid) return null;
  if (String(group.creatorId || '') === String(uid)) return 'creatore';
  if (Array.isArray(group.adminIds) && group.adminIds.map(String).includes(String(uid))) return 'admin';
  if (isGroupMember(group, uid)) return 'membro';
  return null;
}

export function canModerateGroup(group, uid) {
  const role = groupRole(group, uid);
  return role === 'creatore' || role === 'admin';
}

// Gruppi visibili a un utente nella scoperta: i pubblici per
// tutti, i privati solo a chi ne fa parte.
export function visibleGroups(groups, uid) {
  return (Array.isArray(groups) ? groups : []).filter(group => group
    && (group.visibility !== 'privato' || isGroupMember(group, uid)));
}

export function searchGroups(groups, query) {
  const q = normalize(String(query || ''));
  const list = Array.isArray(groups) ? groups : [];
  if (!q) return list;
  return list.filter(group => group && [group.name, group.occupation, group.city, group.description]
    .some(field => normalize(String(field || '')).includes(q)));
}

export function createGroupService(store) {
  if (!store) throw new Error('createGroupService richiede l’archivio dati (store).');

  const getGroup = async groupId => (await store.getById('groups', String(groupId || ''))) || null;
  const getPost = async postId => (await store.getById('groupPosts', String(postId || ''))) || null;

  async function createGroup({ name, description = '', occupation = '', city = '', visibility = 'pubblico', coverUrl = null, creatorId, creatorName } = {}) {
    const errors = validateSocialGroup({ name, description, visibility });
    if (!String(creatorId || '')) errors.push('Creatore del gruppo non riconosciuto.');
    if (errors.length) return { ok: false, errors };
    const inserted = await store.insert('groups', {
      name: String(name).trim(),
      description: String(description || '').trim(),
      occupation: String(occupation || '').trim() || GROUP_DEFAULT_OCCUPATION,
      city: String(city || '').trim() || GROUP_DEFAULT_CITY,
      visibility: GROUP_VISIBILITIES.includes(visibility) ? visibility : 'pubblico',
      coverUrl: coverUrl || null,
      socialGroup: true,
      creatorId: String(creatorId),
      creatorName: String(creatorName || ''),
      // Ancora di proprietà in stile Novità: le regole oggi in
      // vigore per «groups» guardano authorId; il campo resta
      // allineato al creatore (le regole dedicate ai gruppi
      // social sono preparate in firestore.rules, da pubblicare).
      authorId: String(creatorId),
      adminIds: [],
      memberIds: [String(creatorId)],
      memberCount: 1
    });
    if (!inserted.ok) return { ok: false, errors: inserted.errors || ['Gruppo non creato.'] };
    return { ok: true, errors: [], item: inserted.item };
  }

  async function listGroups() {
    return store.list('groups');
  }

  async function joinGroup(groupId, uid) {
    const group = await getGroup(groupId);
    if (!group) return { ok: false, errors: ['Gruppo non trovato.'] };
    const me = String(uid || '');
    if (!me) return { ok: false, errors: ['Utente non riconosciuto.'] };
    if (isGroupMember(group, me)) return { ok: true, errors: [], already: true, item: group };
    const memberIds = [...(Array.isArray(group.memberIds) ? group.memberIds.map(String) : []), me];
    const updated = await store.update('groups', group.id, { memberIds, memberCount: memberIds.length });
    return { ok: Boolean(updated && updated.ok !== false), errors: [], item: updated?.item || { ...group, memberIds, memberCount: memberIds.length } };
  }

  async function leaveGroup(groupId, uid) {
    const group = await getGroup(groupId);
    if (!group) return { ok: false, errors: ['Gruppo non trovato.'] };
    const me = String(uid || '');
    if (String(group.creatorId || '') === me) return { ok: false, errors: ['Il creatore non può uscire dal gruppo: può solo eliminarlo.'] };
    if (!isGroupMember(group, me)) return { ok: true, errors: [], already: true, item: group };
    const memberIds = (group.memberIds || []).map(String).filter(id => id !== me);
    const adminIds = (group.adminIds || []).map(String).filter(id => id !== me);
    const updated = await store.update('groups', group.id, { memberIds, adminIds, memberCount: memberIds.length });
    return { ok: Boolean(updated && updated.ok !== false), errors: [], item: updated?.item || { ...group, memberIds, adminIds, memberCount: memberIds.length } };
  }

  // Rimozione di un membro: il creatore può rimuovere chiunque
  // tranne sé stesso; un amministratore solo i membri semplici.
  async function removeMember(groupId, targetId, byUid) {
    const group = await getGroup(groupId);
    if (!group) return { ok: false, errors: ['Gruppo non trovato.'] };
    const target = String(targetId || '');
    const by = String(byUid || '');
    if (target === String(group.creatorId || '')) return { ok: false, errors: ['Il creatore del gruppo non si può rimuovere.'] };
    const myRole = groupRole(group, by);
    if (myRole !== 'creatore' && myRole !== 'admin') return { ok: false, errors: ['Solo creatore e amministratori possono rimuovere i membri.'] };
    if (myRole === 'admin' && (group.adminIds || []).map(String).includes(target)) {
      return { ok: false, errors: ['Un amministratore non può rimuovere un altro amministratore: lo fa il creatore.'] };
    }
    if (!isGroupMember(group, target)) return { ok: true, errors: [], already: true, item: group };
    const memberIds = (group.memberIds || []).map(String).filter(id => id !== target);
    const adminIds = (group.adminIds || []).map(String).filter(id => id !== target);
    const updated = await store.update('groups', group.id, { memberIds, adminIds, memberCount: memberIds.length });
    return { ok: Boolean(updated && updated.ok !== false), errors: [], item: updated?.item || { ...group, memberIds, adminIds, memberCount: memberIds.length } };
  }

  // Nomina/revoca amministratore: solo il creatore.
  async function setAdmin(groupId, targetId, byUid, makeAdmin) {
    const group = await getGroup(groupId);
    if (!group) return { ok: false, errors: ['Gruppo non trovato.'] };
    if (String(group.creatorId || '') !== String(byUid || '')) return { ok: false, errors: ['Solo il creatore può nominare gli amministratori.'] };
    const target = String(targetId || '');
    if (!isGroupMember(group, target)) return { ok: false, errors: ['La persona non è membro del gruppo.'] };
    if (target === String(group.creatorId || '')) return { ok: false, errors: ['Il creatore è già sopra gli amministratori.'] };
    const current = (group.adminIds || []).map(String);
    const adminIds = makeAdmin ? [...new Set([...current, target])] : current.filter(id => id !== target);
    const updated = await store.update('groups', group.id, { adminIds });
    return { ok: Boolean(updated && updated.ok !== false), errors: [], item: updated?.item || { ...group, adminIds } };
  }

  // Eliminazione del gruppo (solo creatore): via anche post e
  // commenti della bacheca, niente orfani nell'archivio.
  async function deleteGroup(groupId, byUid) {
    const group = await getGroup(groupId);
    if (!group) return { ok: false, errors: ['Gruppo non trovato.'] };
    if (String(group.creatorId || '') !== String(byUid || '')) return { ok: false, errors: ['Solo il creatore può eliminare il gruppo.'] };
    const posts = await store.query('groupPosts', p => String(p?.groupId || '') === group.id);
    for (const post of posts) {
      const comments = await store.query('groupComments', c => String(c?.postId || '') === post.id);
      for (const comment of comments) await store.remove('groupComments', comment.id);
      await store.remove('groupPosts', post.id);
    }
    await store.remove('groups', group.id);
    return { ok: true, errors: [] };
  }

  async function createPost(groupId, { authorId, authorName, text = '', photoUrl = null, videoUrl = null } = {}) {
    const group = await getGroup(groupId);
    if (!group) return { ok: false, errors: ['Gruppo non trovato.'] };
    if (!isGroupMember(group, authorId)) return { ok: false, errors: ['Solo i membri del gruppo possono pubblicare nella bacheca.'] };
    const errors = validateGroupPost({ text, photoUrl, videoUrl });
    if (errors.length) return { ok: false, errors };
    const inserted = await store.insert('groupPosts', {
      groupId: group.id,
      ownerId: String(authorId),
      authorName: String(authorName || ''),
      text: String(text || '').trim(),
      photoUrl: photoUrl || null,
      videoUrl: videoUrl || null,
      likedBy: []
    });
    if (!inserted.ok) return { ok: false, errors: inserted.errors || ['Post non pubblicato.'] };
    // Notifiche in app agli altri membri, con parsimonia:
    // al massimo GROUP_NOTIFICATION_CAP per post.
    const others = (group.memberIds || []).map(String).filter(id => id !== String(authorId)).slice(0, GROUP_NOTIFICATION_CAP);
    for (const userId of others) {
      try {
        await store.insert('notifications', {
          userId,
          type: 'gruppo-post',
          text: `Nuovo post nel gruppo «${group.name}» di ${String(authorName || 'un membro')}.`,
          read: false,
          groupId: group.id
        });
      } catch { /* una notifica mancata non blocca il post */ }
    }
    return { ok: true, errors: [], item: inserted.item, notified: others.length };
  }

  async function listPosts(groupId) {
    const posts = await store.query('groupPosts', p => String(p?.groupId || '') === String(groupId || ''));
    return posts.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  }

  async function toggleLike(postId, uid) {
    const post = await getPost(postId);
    if (!post) return { ok: false, errors: ['Post non trovato.'] };
    const group = await getGroup(post.groupId);
    if (!group || !isGroupMember(group, uid)) return { ok: false, errors: ['Solo i membri del gruppo possono mettere Mi piace.'] };
    const me = String(uid);
    const likedBy = (Array.isArray(post.likedBy) ? post.likedBy.map(String) : []);
    const next = likedBy.includes(me) ? likedBy.filter(id => id !== me) : [...likedBy, me];
    const updated = await store.update('groupPosts', post.id, { likedBy: next });
    return { ok: Boolean(updated && updated.ok !== false), errors: [], liked: next.includes(me), count: next.length };
  }

  async function addComment(postId, { authorId, authorName, text } = {}) {
    const post = await getPost(postId);
    if (!post) return { ok: false, errors: ['Post non trovato.'] };
    const group = await getGroup(post.groupId);
    if (!group || !isGroupMember(group, authorId)) return { ok: false, errors: ['Solo i membri del gruppo possono commentare.'] };
    const clean = String(text || '').trim();
    if (!clean) return { ok: false, errors: ['Scrivi il commento.'] };
    if (clean.length > 500) return { ok: false, errors: ['Commento troppo lungo (massimo 500 caratteri).'] };
    const inserted = await store.insert('groupComments', {
      postId: post.id,
      groupId: post.groupId,
      authorId: String(authorId),
      authorName: String(authorName || ''),
      text: clean
    });
    if (!inserted.ok) return { ok: false, errors: inserted.errors || ['Commento non salvato.'] };
    return { ok: true, errors: [], item: inserted.item };
  }

  async function listComments(postId) {
    const comments = await store.query('groupComments', c => String(c?.postId || '') === String(postId || ''));
    return comments.sort((a, b) => String(a.createdAt || '').localeCompare(String(b.createdAt || '')));
  }

  // Cancellazione di un post: autore del post, creatore o
  // amministratore del gruppo. Via anche i suoi commenti.
  async function deletePost(postId, byUid) {
    const post = await getPost(postId);
    if (!post) return { ok: false, errors: ['Post non trovato.'] };
    const group = await getGroup(post.groupId);
    const by = String(byUid || '');
    if (String(post.ownerId || '') !== by && !canModerateGroup(group, by)) {
      return { ok: false, errors: ['Puoi eliminare solo i tuoi post (o, da creatore/amministratore, quelli del gruppo).'] };
    }
    const comments = await store.query('groupComments', c => String(c?.postId || '') === post.id);
    for (const comment of comments) await store.remove('groupComments', comment.id);
    await store.remove('groupPosts', post.id);
    return { ok: true, errors: [] };
  }

  async function deleteComment(commentId, byUid) {
    const comment = await store.getById('groupComments', String(commentId || ''));
    if (!comment) return { ok: false, errors: ['Commento non trovato.'] };
    const group = await getGroup(comment.groupId);
    const by = String(byUid || '');
    if (String(comment.authorId || '') !== by && !canModerateGroup(group, by)) {
      return { ok: false, errors: ['Puoi eliminare solo i tuoi commenti (o, da creatore/amministratore, quelli del gruppo).'] };
    }
    await store.remove('groupComments', comment.id);
    return { ok: true, errors: [] };
  }

  return {
    createGroup, listGroups, getGroup, joinGroup, leaveGroup, removeMember, setAdmin, deleteGroup,
    createPost, listPosts, toggleLike, addComment, listComments, deletePost, deleteComment
  };
}
