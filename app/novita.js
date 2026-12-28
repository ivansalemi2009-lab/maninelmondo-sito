// SEZIONE «NOVITÀ» — i 30 servizi approvati da Ivan il 2026-12-26
// (piano di sviluppo, Parti 1-bis → 1-sexies), costruiti sull'archivio
// dati unico (src/store.js): con l'adapter locale funzionano sul
// dispositivo, con Firestore sono sincronizzati nel cloud per tutti
// gli iscritti. Questo modulo contiene:
//   - NOVITA_FEATURES: la mappa delle 30 funzioni (gruppi, titoli,
//     descrizioni e schede per le schermate);
//   - createNovitaService: le operazioni sui dati (pubblica, rispondi,
//     partecipa, vota...) valide per entrambi gli adapter, perché le
//     schermate attendono tutto con await;
//   - funzioni pure di calcolo (classifiche, medaglie, allerte meteo)
//     e gli aiuti per traduzione (MyMemory, gratuito senza chiave) e
//     meteo (Open-Meteo, gratuito senza chiave), con fetch iniettabile
//     per i test.

import { translateBetweenLanguages } from './translate.js';

export const NOVITA_GROUPS = [
  { id: 1, title: 'Mestieri intorno a te' },
  { id: 2, title: 'Community e fiducia' },
  { id: 3, title: 'Aiuto e crescita' },
  { id: 4, title: 'Vita di cantiere' },
  { id: 5, title: 'Prezzi, ricordi e viaggi' }
];

// type: 'crud' = elenco + modulo di pubblicazione sull'archivio;
// gli altri type hanno la loro schermata dedicata in src/app.js.
export const NOVITA_FEATURES = [
  // Gruppo 1 — Mestieri intorno a te
  { key: 'mappa', group: 1, name: 'Trova un mestiere vicino a te', short: 'Mappa dei Mestieri', type: 'mappa', desc: 'Cerca un lavoratore per mestiere, città o Paese: porta dentro anche i clienti.' },
  { key: 'prima-dopo', group: 1, name: 'Prima e Dopo', short: 'Prima e Dopo', type: 'crud', collection: 'beforeAfter', desc: 'Racconta un lavoro com’era prima e com’è dopo: il formato più condiviso nei mestieri.',
    fields: [
      { name: 'title', label: 'Titolo del lavoro', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere', required: true, max: 80, list: 'occupation-list' },
      { name: 'beforeText', label: 'PRIMA: com’era', required: true, max: 400, area: true },
      { name: 'afterText', label: 'DOPO: com’è venuto', required: true, max: 400, area: true }
    ],
    itemLines: [
      { label: 'Prima', field: 'beforeText' },
      { label: 'Dopo', field: 'afterText' }
    ] },
  { key: 'mercatino', group: 1, name: 'Mercatino degli attrezzi', short: 'Mercatino attrezzi', type: 'crud', collection: 'marketItems', desc: 'Compra e vendi utensili usati tra lavoratori.',
    fields: [
      { name: 'title', label: 'Attrezzo', required: true, max: 90 },
      { name: 'description', label: 'Descrizione e condizioni', max: 600, area: true },
      { name: 'priceEuro', label: 'Prezzo (€)', type: 'number', min: 0 },
      { name: 'city', label: 'Città o zona', max: 80 }
    ],
    itemLines: [
      { label: '', field: 'description' },
      { label: 'Prezzo', field: 'priceText' },
      { label: 'Zona', field: 'city' },
      { label: 'Stato', field: 'status' }
    ],
    actions: [{ id: 'venduto', label: 'Segna come venduto', kind: 'state', field: 'status', value: 'venduto', ownOnly: true, hideWhen: { field: 'status', value: 'venduto' } }] },
  { key: 'bacheca', group: 1, name: 'Bacheca lavoro', short: 'Bacheca lavoro', type: 'crud', collection: 'jobPosts', fixed: { travel: false }, filterField: 'travel', filterValue: false, desc: 'Cerco e offro lavoro, con la zona: la bacheca dei mestieri.',
    fields: [
      { name: 'kind', label: 'Tipo', type: 'select', options: ['cerco', 'offro'], required: true },
      { name: 'title', label: 'Titolo annuncio', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere', required: true, max: 80, list: 'occupation-list' },
      { name: 'country', label: 'Paese', required: true, max: 80, list: 'country-list' },
      { name: 'city', label: 'Città o zona', max: 80 },
      { name: 'description', label: 'Dettagli', max: 600, area: true }
    ],
    itemLines: [
      { label: '', field: 'description' },
      { label: 'Zona', field: 'city' }
    ],
    itemBadge: { field: 'kind' } },
  { key: 'lavoratore-mese', group: 1, name: 'Lavoratore del mese', short: 'Lavoratore del mese', type: 'mese', desc: 'Classifica per mestiere: punti per le risposte utili, le recensioni e gli aiuti agli altri.' },
  { key: 'trucco', group: 1, name: 'Il trucco del mestiere', short: 'Trucco del mestiere', type: 'crud', collection: 'tricks', desc: 'Segreti del mestiere in poche righe: un trucco alla volta.',
    fields: [
      { name: 'title', label: 'Titolo del trucco', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere', required: true, max: 80, list: 'occupation-list' },
      { name: 'text', label: 'Il trucco', required: true, max: 300, area: true }
    ],
    itemLines: [{ label: '', field: 'text' }] },

  // Gruppo 2 — Community e fiducia
  { key: 'chiedi', group: 2, name: 'Chiedi a un mestiere', short: 'Chiedi a un mestiere', type: 'crud', collection: 'questions', desc: 'Domande a chi fa quel lavoro, con le risposte dei lavoratori veri.',
    fields: [
      { name: 'occupation', label: 'Mestiere a cui chiedere', required: true, max: 80, list: 'occupation-list' },
      { name: 'text', label: 'La tua domanda', required: true, max: 500, area: true }
    ],
    itemTitle: { field: 'text' },
    itemLines: [{ label: 'Mestiere', field: 'occupation' }],
    subList: { field: 'answers', title: 'Risposte', lines: [{ label: '', field: 'text' }] },
    actions: [{ id: 'rispondi', label: 'Rispondi', kind: 'respond', field: 'answers', placeholder: 'Scrivi la tua risposta da lavoratore' }] },
  { key: 'badge', group: 2, name: 'Badge «Mestiere verificato»', short: 'Mestiere verificato', type: 'badge', desc: 'Dichiara il tuo mestiere e i tuoi anni di esperienza: il badge di fiducia compare sul tuo profilo.' },
  { key: 'gruppi', group: 2, name: 'Gruppi per mestiere e città', short: 'Gruppi', type: 'crud', collection: 'groups', desc: 'La community che fa restare le persone: «Saldatori Italia», «Cuochi Sicilia»...',
    fields: [
      { name: 'name', label: 'Nome del gruppo', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere', required: true, max: 80, list: 'occupation-list' },
      { name: 'city', label: 'Città o zona', required: true, max: 80 }
    ],
    itemLines: [
      { label: 'Mestiere', field: 'occupation' },
      { label: 'Zona', field: 'city' },
      { label: 'Membri', field: 'memberCount' }
    ],
    actions: [{ id: 'membri', label: 'Entra nel gruppo', labelOn: '✓ Sei nel gruppo · Esci', kind: 'toggle-array', field: 'memberIds' }] },
  { key: 'traduzione', group: 2, name: 'Traduzione automatica dei post', short: 'Traduzione post', type: 'traduci', desc: 'Post leggibili in tutte le lingue del mondo (115 lingue, nei due sensi): la chiave per arrivare ai lavoratori all’estero.' },
  { key: 'recensioni', group: 2, name: 'Recensioni dei lavoratori', short: 'Recensioni', type: 'recensioni', desc: 'I clienti trovati dalla Mappa lasciano le recensioni: fiducia e più lavoro.' },
  { key: 'scambio-turni', group: 2, name: 'Scambio Turni', short: 'Scambio Turni', type: 'crud', collection: 'shiftSwaps', desc: 'I colleghi si scambiano i turni di lavoro tra loro.',
    fields: [
      { name: 'occupation', label: 'Mestiere', required: true, max: 80, list: 'occupation-list' },
      { name: 'city', label: 'Città o zona', max: 80 },
      { name: 'offerText', label: 'Turno che offri', required: true, max: 300 },
      { name: 'wantText', label: 'Turno che cerchi in cambio', max: 300 }
    ],
    itemLines: [
      { label: 'Offro', field: 'offerText' },
      { label: 'Cerco', field: 'wantText' },
      { label: 'Zona', field: 'city' }
    ],
    actions: [
      { id: 'interesse', label: 'Mi interessa', labelOn: '✓ Ti interessa · Annulla', kind: 'toggle-array', field: 'interestedIds' },
      { id: 'scambiato', label: 'Segna scambiato', kind: 'state', field: 'state', value: 'scambiato', ownOnly: true, hideWhen: { field: 'state', value: 'scambiato' } }
    ] },

  // Gruppo 3 — Aiuto e crescita
  { key: 'sos', group: 3, name: 'SOS Mestiere', short: 'SOS Mestiere', type: 'crud', collection: 'sosRequests', desc: 'Emergenza (es. tubo rotto)? Lancia un SOS ai lavoratori liberi nella tua zona.',
    fields: [
      { name: 'city', label: 'Città o zona', required: true, max: 80 },
      { name: 'country', label: 'Paese', max: 80, list: 'country-list' },
      { name: 'text', label: 'Cosa è successo', required: true, max: 300, area: true }
    ],
    itemLines: [
      { label: '', field: 'text' },
      { label: 'Zona', field: 'city' },
      { label: 'Stato', field: 'state' }
    ],
    actions: [
      { id: 'aiuto', label: 'Posso aiutare', labelOn: '✓ Hai dato disponibilità · Annulla', kind: 'toggle-array', field: 'responderIds' },
      { id: 'risolta', label: 'Segna risolta', kind: 'state', field: 'state', value: 'risolta', ownOnly: true, hideWhen: { field: 'state', value: 'risolta' } }
    ] },
  { key: 'cv', group: 3, name: 'Il CV del Lavoratore', short: 'CV del Lavoratore', type: 'cv', desc: 'Il tuo profilo diventa curriculum: lavori fatti, Prima e Dopo, recensioni e medaglie lo riempiono da soli.' },
  { key: 'sfida-nazioni', group: 3, name: 'Sfida tra Nazioni', short: 'Sfida tra Nazioni', type: 'crud', collection: 'challenges', desc: 'Le Sfide diventano mondiali: Italia contro Spagna, Germania contro Francia.',
    fields: [
      { name: 'title', label: 'Titolo della sfida', required: true, max: 90 },
      { name: 'country', label: 'La tua nazione', required: true, max: 80, list: 'country-list' },
      { name: 'text', label: 'In cosa consiste', max: 300, area: true }
    ],
    itemLines: [
      { label: '', field: 'text' },
      { label: 'Nazione', field: 'country' },
      { label: 'Partecipanti', field: 'participantCount' }
    ],
    actions: [{ id: 'partecipa', label: 'Partecipa', labelOn: '✓ Partecipi · Ritirati', kind: 'toggle-array', field: 'participantIds' }],
    extraPanel: 'classifica-nazioni' },
  { key: 'radio', group: 3, name: 'Radio Turno', short: 'Radio Turno', type: 'crud', collection: 'radioPosts', desc: 'Storie dei lavoratori da ASCOLTARE con le mani occupate: l’app le legge a voce.',
    fields: [
      { name: 'title', label: 'Titolo della storia', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere', max: 80, list: 'occupation-list' },
      { name: 'text', label: 'La storia (verrà letta a voce)', required: true, max: 1000, area: true }
    ],
    itemLines: [{ label: '', field: 'text' }],
    actions: [{ id: 'ascolta', label: '▶ Ascolta', kind: 'listen' }] },
  { key: 'passaparola', group: 3, name: 'Passaparola', short: 'Passaparola', type: 'passaparola', desc: 'Segnala un bravo lavoratore a un amico con un tocco: fiducia e crescita.' },
  { key: 'impara', group: 3, name: 'Impara un Mestiere', short: 'Impara un Mestiere', type: 'crud', collection: 'lessons', desc: 'I lavoratori spiegano i mestieri a scuole e giovani.',
    fields: [
      { name: 'title', label: 'Titolo della lezione', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere spiegato', required: true, max: 80, list: 'occupation-list' },
      { name: 'text', label: 'La spiegazione', required: true, max: 1000, area: true }
    ],
    itemLines: [{ label: '', field: 'text' }] },

  // Gruppo 4 — Vita di cantiere
  { key: 'turno-notte', group: 4, name: 'Turno di Notte', short: 'Turno di Notte', type: 'crud', collection: 'nightPosts', desc: 'La sezione di chi lavora di notte: chi è sveglio adesso, nel mondo.',
    fields: [
      { name: 'occupation', label: 'Mestiere', max: 80, list: 'occupation-list' },
      { name: 'city', label: 'Città o zona', max: 80 },
      { name: 'country', label: 'Paese', max: 80, list: 'country-list' },
      { name: 'text', label: 'Messaggio della notte', required: true, max: 200 }
    ],
    itemLines: [
      { label: '', field: 'text' },
      { label: 'Zona', field: 'city' }
    ] },
  { key: 'maestro', group: 4, name: 'Maestro e Apprendista', short: 'Maestro e Apprendista', type: 'crud', collection: 'mentorOffers', desc: 'Un lavoratore esperto adotta e segue un giovane: il mestiere si passa di persona.',
    fields: [
      { name: 'role', label: 'Sei un', type: 'select', options: ['maestro', 'apprendista'], required: true },
      { name: 'occupation', label: 'Mestiere', required: true, max: 80, list: 'occupation-list' },
      { name: 'city', label: 'Città o zona', max: 80 },
      { name: 'text', label: 'Chi sei e cosa cerchi', required: true, max: 400, area: true }
    ],
    itemLines: [
      { label: '', field: 'text' },
      { label: 'Zona', field: 'city' },
      { label: 'Candidati', field: 'candidateCount' }
    ],
    itemBadge: { field: 'role' },
    actions: [{ id: 'candidati', label: 'Mi candido', labelOn: '✓ Candidato · Annulla', kind: 'toggle-array', field: 'candidateIds' }] },
  { key: 'traduttore-cantiere', group: 4, name: 'Traduttore di Cantiere', short: 'Traduttore di Cantiere', type: 'cantiere', desc: 'Scrivi (o detti, dove il telefono lo permette) in una lingua qualsiasi delle 115: l’app traduce nell’altra e la dice a voce ai colleghi stranieri, nei due sensi.' },
  { key: 'padre-figlio', group: 4, name: 'Di Padre in Figlio', short: 'Di Padre in Figlio', type: 'crud', collection: 'familyStories', desc: 'Storie dei mestieri passati di generazione in generazione.',
    fields: [
      { name: 'title', label: 'Titolo della storia', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere di famiglia', max: 80, list: 'occupation-list' },
      { name: 'text', label: 'La storia', required: true, max: 600, area: true }
    ],
    itemLines: [{ label: '', field: 'text' }] },
  { key: 'fiera', group: 4, name: 'Fiera dei Mestieri', short: 'Fiera dei Mestieri', type: 'crud', collection: 'fairEvents', desc: 'Evento mensile: i lavoratori presentano il loro mestiere a scuole e aziende.',
    fields: [
      { name: 'title', label: 'Titolo dell’evento', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere presentato', required: true, max: 80, list: 'occupation-list' },
      { name: 'date', label: 'Data (es. 2027-01-20 ore 18:00)', required: true, max: 40 },
      { name: 'text', label: 'Di cosa si parla', max: 400, area: true }
    ],
    itemLines: [
      { label: 'Quando', field: 'date' },
      { label: '', field: 'text' },
      { label: 'Partecipanti', field: 'attendeeCount' }
    ],
    actions: [{ id: 'partecipo', label: 'Partecipa', labelOn: '✓ Partecipi · Annulla', kind: 'toggle-array', field: 'attendeeIds' }] },
  { key: 'pausa', group: 4, name: 'La Pausa', short: 'La Pausa', type: 'pausa', desc: 'Angolo leggero: barzellette dei mestieri e due minuti di respiro a turno.' },

  // Gruppo 5 — Prezzi, ricordi e viaggi
  { key: 'listino', group: 5, name: 'Il Listino Onesto', short: 'Listino Onesto', type: 'crud', collection: 'priceItems', desc: 'Quanto costa davvero un lavoro: prezzi veri, detti dai lavoratori. Fiducia per i clienti.',
    fields: [
      { name: 'jobTitle', label: 'Lavoro (es. sostituzione caldaia)', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere', required: true, max: 80, list: 'occupation-list' },
      { name: 'priceText', label: 'Prezzo vero (es. 250 €)', required: true, max: 120 },
      { name: 'city', label: 'Città o zona', max: 80 }
    ],
    itemTitle: { field: 'jobTitle' },
    itemLines: [
      { label: 'Prezzo', field: 'priceText' },
      { label: 'Mestiere', field: 'occupation' },
      { label: 'Zona', field: 'city' }
    ] },
  { key: 'foto-turno', group: 5, name: 'La Foto del Turno', short: 'Foto del Turno', type: 'foto', desc: 'Ogni giorno la foto di lavoro più votata vince la copertina: vota le storie foto di oggi.' },
  { key: 'trova-collega', group: 5, name: 'Trova il Collega', short: 'Trova il Collega', type: 'crud', collection: 'colleagueSearches', desc: 'Ritrova i compagni dei cantieri e delle aziende di anni fa.',
    fields: [
      { name: 'lookingFor', label: 'Nome del collega che cerchi', required: true, max: 90 },
      { name: 'company', label: 'Azienda o cantiere di allora', max: 90 },
      { name: 'city', label: 'Città o zona', max: 80 },
      { name: 'years', label: 'Anni (es. 1998-2005)', max: 40 },
      { name: 'text', label: 'Un ricordo per riconoscerti', max: 300, area: true }
    ],
    itemTitle: { field: 'lookingFor', prefix: 'Cerco: ' },
    itemLines: [
      { label: 'Azienda/cantiere', field: 'company' },
      { label: 'Zona', field: 'city' },
      { label: 'Anni', field: 'years' },
      { label: '', field: 'text' }
    ],
    subList: { field: 'responses', title: 'Risposte', lines: [{ label: '', field: 'text' }] },
    actions: [{ id: 'rispondi-collega', label: 'Sono io / lo conosco', kind: 'respond', field: 'responses', placeholder: 'Scrivi come ritrovarvi' }] },
  { key: 'muro-anni', group: 5, name: 'Il Muro degli Anni', short: 'Muro degli Anni', type: 'muro', desc: 'Medaglie per gli anni di mestiere: 10, 20, 30, 40 anni di lavoro meritano di vedersi.' },
  { key: 'meteo', group: 5, name: 'Allerta Meteo Lavoratori', short: 'Allerta Meteo', type: 'meteo', desc: 'Avvisi meteo per chi lavora fuori: pioggia, vento forte, caldo o gelo. Sicurezza prima di tutto.' },
  { key: 'viaggia', group: 5, name: 'Viaggia e Lavora', short: 'Viaggia e Lavora', type: 'crud', collection: 'jobPosts', fixed: { travel: true }, filterField: 'travel', filterValue: true, desc: 'Offerte di lavoro stagionale e all’estero, tra lavoratori.',
    fields: [
      { name: 'kind', label: 'Tipo', type: 'select', options: ['cerco', 'offro'], required: true },
      { name: 'title', label: 'Titolo annuncio', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere', required: true, max: 80, list: 'occupation-list' },
      { name: 'country', label: 'Paese di destinazione', required: true, max: 80, list: 'country-list' },
      { name: 'city', label: 'Città o zona', max: 80 },
      { name: 'period', label: 'Periodo (es. giugno-settembre)', max: 60 },
      { name: 'description', label: 'Dettagli (vitto, alloggio, paga)', max: 600, area: true }
    ],
    itemLines: [
      { label: '', field: 'description' },
      { label: 'Destinazione', field: 'city' },
      { label: 'Periodo', field: 'period' }
    ],
    itemBadge: { field: 'kind' } }
];

export function novitaFeature(key) {
  return NOVITA_FEATURES.find(feature => feature.key === key) || null;
}

// --- Funzioni pure di calcolo -------------------------------------------

// Medaglie del Muro degli Anni: soglie di anzianità di mestiere.
export function medalTier(years) {
  const value = Number(years);
  if (!Number.isFinite(value) || value < 10) return null;
  if (value >= 40) return { years: 40, label: '🏆 40 anni di mestiere' };
  if (value >= 30) return { years: 30, label: '🥇 30 anni di mestiere' };
  if (value >= 20) return { years: 20, label: '🥈 20 anni di mestiere' };
  return { years: 10, label: '🥉 10 anni di mestiere' };
}

// Classifica «Lavoratore del mese»: punti per l'aiuto dato agli altri.
// Risposta utile a una domanda: 5 punti. Recensione ricevuta: i punti
// sono le stelle (media qualità). Aiuto a un SOS: 6 punti. Prima e
// Dopo pubblicato: 3 punti. Partecipazione a una sfida: 2 punti.
export function computeWorkerLeaderboard(data = {}) {
  const points = new Map();
  const add = (id, name, occupation, value) => {
    if (!id) return;
    const row = points.get(id) || { id, name: name || '', occupation: occupation || '', points: 0, answers: 0, reviews: 0, sosHelps: 0, beforeAfter: 0, challenges: 0 };
    row.points += value;
    if (!row.name && name) row.name = name;
    if (!row.occupation && occupation) row.occupation = occupation;
    points.set(id, row);
  };
  for (const question of data.questions || []) {
    for (const answer of question.answers || []) {
      add(answer.authorId, answer.authorName, question.occupation, 5);
      const row = points.get(answer.authorId);
      if (row) row.answers += 1;
    }
  }
  for (const review of data.reviews || []) {
    add(review.targetProfileId, review.targetName, review.targetOccupation, Number(review.rating) || 0);
    const row = points.get(review.targetProfileId);
    if (row) row.reviews += 1;
  }
  for (const sos of data.sosRequests || []) {
    for (const responderId of sos.responderIds || []) {
      add(responderId, '', '', 6);
      const row = points.get(responderId);
      if (row) row.sosHelps += 1;
    }
  }
  for (const item of data.beforeAfter || []) {
    add(item.authorId, item.authorName, item.occupation, 3);
    const row = points.get(item.authorId);
    if (row) row.beforeAfter += 1;
  }
  for (const challenge of data.challenges || []) {
    for (const participantId of challenge.participantIds || []) {
      add(participantId, '', '', 2);
      const row = points.get(participantId);
      if (row) row.challenges += 1;
    }
  }
  return [...points.values()].sort((a, b) => b.points - a.points);
}

// Classifica Sfida tra Nazioni: sfide lanciate e partecipanti per Paese.
export function computeNationLeaderboard(challenges = []) {
  const byCountry = new Map();
  for (const challenge of challenges) {
    const country = String(challenge.country || '').trim();
    if (!country) continue;
    const row = byCountry.get(country) || { country, challenges: 0, participants: 0, points: 0 };
    row.challenges += 1;
    row.participants += Array.isArray(challenge.participantIds) ? challenge.participantIds.length : 0;
    row.points = row.challenges * 10 + row.participants * 2;
    byCountry.set(country, row);
  }
  return [...byCountry.values()].sort((a, b) => b.points - a.points);
}

// Allerte meteo per chi lavora fuori, dai dati giornalieri Open-Meteo.
export function weatherAlerts(day) {
  const alerts = [];
  if (!day || typeof day !== 'object') return alerts;
  const rain = Number(day.precipitation_sum);
  const wind = Number(day.wind_speed_10m_max);
  const gust = Number(day.wind_gusts_10m_max);
  const tMax = Number(day.temperature_2m_max);
  const tMin = Number(day.temperature_2m_min);
  if (Number.isFinite(rain) && rain >= 10) alerts.push(`🌧 Pioggia forte (${rain} mm): attrezzi e superfici scivolose, metti in sicurezza il cantiere.`);
  else if (Number.isFinite(rain) && rain >= 2) alerts.push(`🌦 Pioggia (${rain} mm): porta impermeabile e proteggi materiali e attrezzi.`);
  if (Number.isFinite(wind) && wind >= 50) alerts.push(`💨 Vento forte (${wind} km/h): niente lavori in quota né carichi sospesi.`);
  if (Number.isFinite(gust) && gust >= 70) alerts.push(`🌪 Raffiche fino a ${gust} km/h: fissa ponteggi, lamiere e materiali leggeri.`);
  if (Number.isFinite(tMax) && tMax >= 35) alerts.push(`🥵 Caldo estremo (${tMax}°C): acqua sempre a portata, pause all’ombra, attenti ai colpi di calore.`);
  if (Number.isFinite(tMin) && tMin <= 0) alerts.push(`🥶 Gelo (${tMin}°C): superfici ghiacciate al mattino, attenzione a tubi e acqua.`);
  return alerts;
}

// --- Servizi esterni gratuiti (fetch iniettabile per i test) -----------

// Traduzione dall'italiano a un'altra lingua: firma storica usata
// dalle prime schermate e dai test. La traduzione vera la fa il
// servizio unico in src/translate.js (115 lingue, MyMemory +
// LibreTranslate di riserva, errori onesti): qui resta solo
// l'adattatore con la lingua di partenza fissa in italiano.
export async function translateText(text, targetLang, fetchImpl) {
  return translateBetweenLanguages(text, { from: 'it', to: String(targetLang || 'en').toLowerCase() }, fetchImpl);
}

// Meteo gratuito via Open-Meteo (nessuna chiave): geocodifica della
// città e previsioni giornaliere, con le allerte per chi lavora fuori.
export async function fetchWeather(city, fetchImpl) {
  const doFetch = fetchImpl || globalThis.fetch;
  if (typeof doFetch !== 'function') throw new Error('Meteo non disponibile su questo dispositivo.');
  const query = String(city || '').trim();
  if (!query) throw new Error('Scrivi la città o la zona di lavoro.');
  const geoResponse = await doFetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=it&format=json`);
  if (!geoResponse || !geoResponse.ok) throw new Error('Servizio meteo non raggiungibile: riprova tra poco.');
  const geo = await geoResponse.json();
  const place = geo?.results?.[0];
  if (!place) throw new Error('Città non trovata: prova con un nome più preciso.');
  const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,wind_gusts_10m_max&forecast_days=3&timezone=auto`;
  const forecastResponse = await doFetch(forecastUrl);
  if (!forecastResponse || !forecastResponse.ok) throw new Error('Previsioni non disponibili: riprova tra poco.');
  const forecast = await forecastResponse.json();
  const daily = forecast?.daily || {};
  const days = (daily.time || []).map((date, index) => {
    const day = {
      date,
      temperature_2m_max: daily.temperature_2m_max?.[index],
      temperature_2m_min: daily.temperature_2m_min?.[index],
      precipitation_sum: daily.precipitation_sum?.[index],
      wind_speed_10m_max: daily.wind_speed_10m_max?.[index],
      wind_gusts_10m_max: daily.wind_gusts_10m_max?.[index]
    };
    return { ...day, alerts: weatherAlerts(day) };
  });
  return { place: { name: place.name, country: place.country || '', admin1: place.admin1 || '' }, days };
}

// --- Servizio Novità sull'archivio dati ---------------------------------

export function createNovitaService(store) {
  if (!store) throw new Error('createNovitaService richiede l’archivio dati unico.');
  const asArray = value => (Array.isArray(value) ? value : []);

  return {
    async list(collection) {
      return store.list(collection);
    },

    async add(collection, record) {
      return store.insert(collection, record);
    },

    async update(collection, id, patch) {
      return store.update(collection, id, patch);
    },

    async remove(collection, id) {
      return store.remove(collection, id);
    },

    // Aggiunge o toglie il mio identificativo da un elenco di un
    // documento (membri di un gruppo, partecipanti, interessati...).
    async toggleArrayEntry(collection, id, field, userId) {
      const item = await store.getById(collection, id);
      if (!item) return { ok: false, errors: ['Elemento non trovato.'] };
      const current = asArray(item[field]).map(String);
      const mine = String(userId);
      const next = current.includes(mine) ? current.filter(entry => entry !== mine) : [...current, mine];
      const result = await store.update(collection, id, { [field]: next });
      return { ...result, active: next.includes(mine) };
    },

    // Appende una risposta testuale a un documento (risposte alle
    // domande, risposte di Trova il Collega).
    async appendEntry(collection, id, field, entry) {
      const item = await store.getById(collection, id);
      if (!item) return { ok: false, errors: ['Elemento non trovato.'] };
      const next = [...asArray(item[field]), entry];
      return store.update(collection, id, { [field]: next });
    },

    // Voto alla Foto del Turno: un voto per utente e per storia.
    async votePhoto(storyId, userId) {
      const existing = await store.query('photoVotes', vote => vote.storyId === storyId && vote.userId === userId);
      if (existing.length) return { ok: true, errors: [], alreadyVoted: true };
      const result = await store.insert('photoVotes', { storyId, userId });
      return { ...result, alreadyVoted: false };
    },

    async photoVoteCounts() {
      const votes = await store.list('photoVotes');
      const counts = new Map();
      for (const vote of votes) counts.set(vote.storyId, (counts.get(vote.storyId) || 0) + 1);
      return counts;
    },

    async workerLeaderboard() {
      const [questions, reviews, sosRequests, beforeAfter, challenges] = await Promise.all([
        store.list('questions'), store.list('reviews'), store.list('sosRequests'), store.list('beforeAfter'), store.list('challenges')
      ]);
      return computeWorkerLeaderboard({ questions, reviews, sosRequests, beforeAfter, challenges });
    },

    async nationLeaderboard() {
      return computeNationLeaderboard(await store.list('challenges'));
    }
  };
}
