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

// ------------------------------------------------------------------
// MINI-GIOCHI DEI MESTIERI (completamento 2026-12-28, decisione di
// Ivan: «I giochi devono essere tanti, non solo due»). Sei giochi
// veri e giocabili, ospitati nel pannello «Sfida tra Nazioni» della
// sezione Novità: ogni partita finita registra i punti nella
// collezione gameResults e alimenta la classifica «Lavoratore del
// mese» come le altre attività (risposte, recensioni, SOS...).
// Motori di gioco puri e collaudabili: niente DOM qui dentro, le
// schermate in app.js li guidano. Il punteggio di ogni gioco ha un
// tetto (GAME_DEFS.maxPoints) e il validatore dell'archivio
// (GAME_RESULT_LIMITS in src/store.js) fa da seconda rete.
// ------------------------------------------------------------------
export const GAME_DEFS = [
  { id: 'indovina-mestiere', name: 'Indovina il mestiere', desc: 'Leggi la giornata di un lavoratore e indovina che mestiere fa: 5 manche, 1 punto per risposta giusta.', maxPoints: 5 },
  { id: 'quiz-lampo', name: 'Quiz lampo', desc: '8 domande sui mestieri, 10 secondi per rispondere a ciascuna: allo scadere si passa avanti da sola.', maxPoints: 8 },
  { id: 'memoria-attrezzi', name: 'Memoria degli attrezzi', desc: 'Gira le carte e abbina ogni attrezzo al mestiere che lo usa: 6 coppie da trovare.', maxPoints: 6 },
  { id: 'vero-o-falso', name: 'Vero o falso — Sicurezza', desc: '6 frasi sulla sicurezza sul lavoro: sono vere o false? La sicurezza non è un gioco, ma impararla sì.', maxPoints: 6 },
  { id: 'ordine-fasi', name: 'Metti in ordine le fasi', desc: 'Un lavoro vero scomposto in 5 fasi mescolate: rimettile nell’ordine giusto, un tocco alla volta.', maxPoints: 5 },
  { id: 'attrezzo-giusto', name: 'Trova l’attrezzo giusto', desc: 'Per ogni lavoro da fare, scegli l’attrezzo giusto tra 4: 5 manche, 1 punto per scelta giusta.', maxPoints: 5 },
  // Giochi PER MESTIERE (espansione 2026-12-28): contenuti della
  // famiglia del mestiere scelto (src/giochi-mestieri.js), stessi
  // motori e stessi tetti dei giochi generali. La schermata li
  // mostra nella sezione «Giochi per mestiere», non tra le schede
  // generali (perTrade).
  { id: 'mestiere-attrezzo', name: 'L’attrezzo del mestiere', desc: 'Gli attrezzi del mestiere scelto: per ogni lavoro, scegli l’attrezzo giusto tra 4. 5 manche, 1 punto per scelta giusta.', maxPoints: 5, perTrade: true },
  { id: 'mestiere-quiz', name: 'Quiz del mestiere', desc: '5 domande vere sul mestiere scelto: attrezzi, regole e trucchi del lavoro. 1 punto per risposta giusta.', maxPoints: 5, perTrade: true },
  { id: 'mestiere-sicurezza', name: 'Vero o falso — Sicurezza del mestiere', desc: '6 frasi sulla sicurezza nel mestiere scelto: sono vere o false? 1 punto per risposta giusta.', maxPoints: 6, perTrade: true },
  { id: 'mestiere-fasi', name: 'Le fasi del lavoro', desc: 'Un lavoro vero del mestiere scelto, scomposto in 5 fasi mescolate: rimettile in ordine, un tocco alla volta.', maxPoints: 5, perTrade: true },
  // Giochi ARCADE (release 1.2.6, richiesta di Ivan: «manca un
  // minigioco vero, giocabile, tipo videogioco», poi allargata a 6
  // meccaniche diverse): motori puri in src/arcade.js, contenuti
  // della famiglia del mestiere scelto (arcade: true — la schermata
  // li mostra nel gruppo «Arcade» e li avvia col mestiere scelto).
  // Il catalogo è fatto per crescere: nuovi giochi entrano in
  // GAME_DEFS con il loro gruppo, senza rifare la pagina.
  { id: 'acchiappa-attrezzi', name: 'Acchiappa gli attrezzi', desc: 'Gli attrezzi cadono dall’alto: muovi la cassetta col dito e prendi solo quelli del mestiere scelto. Oggetti sbagliati o pericolosi: una vita in meno. 60 secondi, 3 vite, 1 punto per attrezzo giusto.', maxPoints: 30, arcade: true },
  { id: 'riflessi-cantiere', name: 'Riflessi da cantiere', desc: 'Griglia di attrezzi: tocca in fretta quello giusto del mestiere scelto, tra i distrattori. 10 manche: giusto veloce 2 punti, giusto lento 1; tocco sbagliato, −3 secondi.', maxPoints: 20, arcade: true },
  { id: 'smista-velocita', name: 'Smista in velocità', desc: 'Gli attrezzi compaiono uno alla volta: smistali nella cassa giusta, «Del mestiere» o «Non è del mestiere». 60 secondi, massimo 3 errori, 1 punto per smistamento corretto.', maxPoints: 30, arcade: true },
  { id: 'schiva-pericoli', name: 'Schiva i pericoli', desc: 'Muovi il lavoratore col dito: schiva i pericoli che cadono (⚠️, mattoni, bulloni) e raccogli al volo gli attrezzi giusti. 3 vite, 60 secondi: punti per attrezzi presi e secondi sopravvissuti.', maxPoints: 30, arcade: true },
  { id: 'sequenza-attrezzi', name: 'Sequenza degli attrezzi', desc: 'Guarda la sequenza di attrezzi che si illumina e ripetila nello stesso ordine: ogni round cresce di uno. Un errore chiude la partita; il punteggio è la lunghezza raggiunta.', maxPoints: 20, arcade: true },
  { id: 'fasi-velocita', name: 'Fasi in velocità', desc: 'Le fasi di un lavoro del mestiere compaiono sparse: toccale nell’ordine giusto contro il tempo. Tocco fuori ordine: −3 secondi. 60 secondi, punti per fasi giuste e lavori completati.', maxPoints: 30, arcade: true },
  // Catalogo arcade completo (decisione di Ivan, 2026-12-28 ore
  // 17:30: 24 minigiochi veri già in questa versione, nella
  // forchetta 20–30 chiesta; motori in src/arcade.js).
  { id: 'pesca-attrezzi', name: 'Pesca l’attrezzo giusto', desc: 'Gli attrezzi scorrono sul nastro: tocca solo quelli del mestiere scelto, prima che escano. Sbagliati o pericolosi: una vita in meno. 60 secondi, 3 vite.', maxPoints: 30, arcade: true },
  { id: 'centra-bersaglio', name: 'Centra il bersaglio', desc: 'L’indicatore corre sulla barra: fermalo nella zona verde dell’attrezzo nominato. 8 manche: centro perfetto 3 punti, zona verde 2, vicino 1.', maxPoints: 24, arcade: true },
  { id: 'trova-intruso', name: 'Trova l’intruso', desc: 'Nella griglia degli attrezzi del mestiere ce n’è uno di un altro mestiere: trovalo in fretta. 8 manche da 8 secondi: intruso 2 punti, tocco sbagliato −1.', maxPoints: 16, arcade: true },
  { id: 'conta-attrezzi', name: 'Conta gli attrezzi', desc: 'Un gruppo di attrezzi si mostra per 3 secondi e poi sparisce: quanti erano quelli nominati? 6 manche, risposta giusta 2 punti.', maxPoints: 12, arcade: true },
  { id: 'memoria-tempo', name: 'Memoria a tempo', desc: 'Le coppie di attrezzi uguali da scoprire contro il tempo: 6 coppie in 60 secondi, 2 punti a coppia.', maxPoints: 12, arcade: true },
  { id: 'percorso-sicuro', name: 'Percorso sicuro', desc: 'Sali riga per riga toccando solo le caselle sicure: ogni riga nasconde dei pericoli. 60 secondi, 3 vite: riga superata 1 punto, percorso completo 3 di bonus.', maxPoints: 30, arcade: true },
  { id: 'ruota-attrezzi', name: 'Ruota degli attrezzi', desc: 'La luce gira sulla ruota degli attrezzi sempre più in fretta: fermala sull’attrezzo nominato. 6 manche, fermata giusta 3 punti.', maxPoints: 18, arcade: true },
  { id: 'bilancia-carico', name: 'Bilancia il carico', desc: 'L’indicatore del carico scivola fuori centro: riportalo nella zona verde coi pulsanti e tienilo lì. 45 secondi: 1 punto ogni 2 secondi in zona verde.', maxPoints: 20, arcade: true },
  { id: 'abbina-mestiere', name: 'Abbina attrezzo e mestiere', desc: 'Un attrezzo al centro: di quale mestiere è? 10 manche da 6 secondi con attrezzi di tutti i mestieri, 1 punto per abbinamento giusto.', maxPoints: 10, arcade: true },
  { id: 'completa-parola', name: 'Completa la parola', desc: 'Il nome di un attrezzo del mestiere con un pezzo mancante: scegli il pezzo giusto tra 3, in fretta. 8 manche: veloce 2 punti, lento 1.', maxPoints: 16, arcade: true },
  { id: 'caccia-attrezzi', name: 'Caccia agli attrezzi', desc: 'Attrezzi sparsi sullo schermo: trova e tocca i 3 del mestiere richiesti tra i distrattori. Tocco sbagliato −2 secondi. 45 secondi, ondate a raffica.', maxPoints: 30, arcade: true },
  { id: 'impila-colli', name: 'Impila i colli', desc: 'Il collo scorre sopra la pila: tocca per lasciarlo cadere nel punto giusto. Allineamento perfetto 3 punti, buono 2, sufficiente 1; fuori pila, una vita in meno.', maxPoints: 30, arcade: true },
  { id: 'spunta-attrezzo', name: 'Spunta l’attrezzo', desc: 'Gli attrezzi spuntano a sorpresa nella griglia: tocca in fretta quelli del mestiere, evita i pericoli. 45 secondi, 3 vite, 1 punto per attrezzo giusto.', maxPoints: 30, arcade: true },
  { id: 'memoria-flash', name: 'Memoria flash', desc: '4 attrezzi si mostrano per 3 secondi e poi si nascondono: ritrovali nella griglia da 9. 5 manche, 1 punto per attrezzo ritrovato.', maxPoints: 20, arcade: true },
  { id: 'coppie-attrezzo-uso', name: 'Coppie attrezzo–uso', desc: 'Sul tavolo, scoperte, le carte degli attrezzi e dei loro usi: tocca un attrezzo e poi il suo uso giusto. 6 coppie in 60 secondi, 2 punti a coppia.', maxPoints: 12, arcade: true },
  { id: 'e-del-mestiere', name: 'È del mestiere?', desc: 'Gli attrezzi scorrono uno alla volta: tocca il pulsante solo quando l’attrezzo è del mestiere scelto. Tocco su un estraneo: una vita in meno. 12 attrezzi giusti da prendere.', maxPoints: 12, arcade: true },
  { id: 'fase-mancante', name: 'La fase mancante', desc: 'Un lavoro del mestiere con una fase sostituita da «_____»: scegli la fase giusta tra 3, contro il tempo. 6 manche da 8 secondi, fase giusta 2 punti.', maxPoints: 12, arcade: true },
  { id: 'sicurezza-lampo', name: 'Sicurezza lampo', desc: 'Frasi di sicurezza del mestiere, 4 secondi per rispondere Vero o Falso: giusta 1 punto, ogni 3 giuste di fila 1 punto bonus. 12 frasi.', maxPoints: 16, arcade: true }
];

export function gameDef(gameId) {
  return GAME_DEFS.find(g => g.id === gameId) || null;
}

// ------------------------------------------------------------------
// SFIDE TRA PERSONE ai giochi (release 1.2.6, richiesta di Ivan:
// «devo sfidare altre persone, chi voglio sfidare»). Sfide
// ASINCRONE: lo sfidante crea la sfida con il suo punteggio, lo
// sfidato gioca la stessa partita (stesso gioco e stesso mestiere)
// quando vuole e il suo punteggio chiude la sfida. Niente sfide in
// tempo reale simultanee in questa versione.
// Collezione «gameChallenges» — nome distinto da «challenges», che
// è già la collezione della funzione Novità «Sfida tra Nazioni»
// (post tra nazioni con partecipanti): riusarla avrebbe mescolato
// due forme di documento e rotto la classifica tra nazioni.
// ------------------------------------------------------------------

// Esito di una sfida completata per uno dei due partecipanti:
// 'vinta' | 'persa' | 'pari'; null se la sfida non è completata o
// se l'utente non è uno dei due partecipanti.
export function gameChallengeOutcome(challenge, userId) {
  if (!challenge || challenge.status !== 'completata') return null;
  const me = String(userId || '');
  const isChallenger = String(challenge.challengerId || '') === me;
  const isOpponent = String(challenge.opponentId || '') === me;
  if (!isChallenger && !isOpponent) return null;
  const mine = Number(isChallenger ? challenge.challengerScore : challenge.opponentScore) || 0;
  const theirs = Number(isChallenger ? challenge.opponentScore : challenge.challengerScore) || 0;
  if (mine > theirs) return 'vinta';
  if (mine < theirs) return 'persa';
  return 'pari';
}

// Punti da registrare per una partita: il punteggio grezzo, mai
// sopra il tetto del gioco e mai sotto zero.
export function gameResultPoints(gameId, score) {
  const def = gameDef(gameId);
  const value = Math.floor(Number(score) || 0);
  if (!def) return 0;
  return Math.max(0, Math.min(def.maxPoints, value));
}

function shuffleWith(rng, arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// --- Banca «Indovina il mestiere»: descrizione di una giornata, 4
// mestieri possibili, quello giusto è answer (presente nelle opzioni).
export const QUIZ_MESTIERI_BANK = [
  { clue: 'Sveglia alle 4, forno già caldo: impasta, inforna e sforna pagnotte croccanti prima che il paese si svegli.', answer: 'Panettiere', options: ['Panettiere', 'Cuoco', 'Pasticciere', 'Mugnaio'] },
  { clue: 'Casco in testa, imbracatura e una facciata da sistemare a venti metri da terra, mattoni e malta tutto il giorno.', answer: 'Muratore', options: ['Muratore', 'Carpentiere', 'Imbianchino', 'Geometra'] },
  { clue: 'Ascolta il motore con lo stetoscopio, smonta, cambia i pezzi usurati e rimette in moto le auto dei clienti.', answer: 'Meccanico', options: ['Meccanico', 'Elettricista', 'Fabbro', 'Gommista'] },
  { clue: 'Salpa prima dell’alba, getta le reti e torna in porto con le cassette piene da vendere all’asta.', answer: 'Pescatore', options: ['Pescatore', 'Marinaio', 'Pescivendolo', 'Capitano di nave'] },
  { clue: 'Misura, taglia e cuce: dal cartamodello al vestito finito, ago e macchina da cucire non si fermano mai.', answer: 'Sarto', options: ['Sarto', 'Tappezziere', 'Calzolaio', 'Stilista'] },
  { clue: 'Guida per ore di notte con il camion carico, consegna la merce al magazzino e riparte prima dell’alba.', answer: 'Camionista', options: ['Camionista', 'Corriere', 'Magazziniere', 'Autista'] },
  { clue: 'Prende le misure della stanza, taglia le assi e monta armadi su misura che devono entrare al millimetro.', answer: 'Falegname', options: ['Falegname', 'Carpentiere', 'Fabbro', 'Vetraio'] },
  { clue: 'Turno di notte in corsia: misura la pressione, prepara le terapie e assiste i pazienti fino al mattino.', answer: 'Infermiere', options: ['Infermiere', 'Dottore', 'Farmacista', 'Operatore sociosanitario'] },
  { clue: 'Scintille e maschera sul viso: unisce tubi e lamiere con saldature che devono tenere per anni.', answer: 'Saldatore', options: ['Saldatore', 'Metalmeccanico', 'Tornitore', 'Fresatore'] },
  { clue: 'Potatura in inverno, trattamenti in primavera e vendemmia a settembre: le sue mani conoscono ogni filare.', answer: 'Viticoltore', options: ['Viticoltore', 'Contadino', 'Giardiniere', 'Agronomo'] }
];

// --- Banca «Quiz lampo»: domande brevi e dirette sui mestieri.
export const QUIZ_LAMPO_BANK = [
  { question: 'Chi lavora al tornio per sagomare pezzi di metallo?', options: ['Tornitore', 'Tappezziere', 'Casaro', 'Barman'], answerIndex: 0 },
  { question: 'Quale attrezzo usa il muratore per stendere la malta?', options: ['Cazzuola', 'Livella laser', 'Sega circolare', 'Pinza'] , answerIndex: 0 },
  { question: 'Chi consegna la posta e i pacchi porta a porta?', options: ['Corriere', 'Edicolante', 'Libraio', 'Cassiere'], answerIndex: 0 },
  { question: 'Il sommelier è esperto di…', options: ['Vini', 'Formaggi', 'Dolci', 'Caffè'], answerIndex: 0 },
  { question: 'Chi si occupa delle api e del miele?', options: ['Apicoltore', 'Allevatore', 'Pastore', 'Forestale'], answerIndex: 0 },
  { question: 'Quale mestiere ripara scarpe e borse di cuoio?', options: ['Calzolaio', 'Sarto', 'Orafo', 'Vetraio'], answerIndex: 0 },
  { question: 'Chi guida il trattore nei campi?', options: ['Trattorista', 'Gruista', 'Macchinista ferroviario', 'Carrellista'], answerIndex: 0 },
  { question: 'Il casaro produce…', options: ['Formaggi', 'Vino', 'Pane', 'Olio'], answerIndex: 0 },
  { question: 'Chi spegne gli incendi e soccorre le persone?', options: ['Vigile del fuoco', 'Guardia giurata', 'Doganiere', 'Soccorritore stradale'], answerIndex: 0 },
  { question: 'Quale strumento misura se un muro è dritto?', options: ['Livella', 'Metro a nastro', 'Trapano', 'Martello'], answerIndex: 0 }
];

// --- Banca «Vero o falso — Sicurezza sul lavoro».
export const SICUREZZA_BANK = [
  { statement: 'Sul cantiere il casco va portato anche solo per attraversare l’area di lavoro.', truth: true },
  { statement: 'Se un cavo elettrico è danneggiato si può continuare a usarlo finché funziona.', truth: false },
  { statement: 'Prima di saldare bisogna allontanare i materiali infiammabili dalla zona.', truth: true },
  { statement: 'I guanti non servono quando si usa il trapano per pochi secondi.', truth: false },
  { statement: 'Chi lavora in quota deve usare l’imbracatura agganciata a un punto sicuro.', truth: true },
  { statement: 'Fotografare documenti e schermi dei clienti e condividerli è sempre permesso.', truth: false },
  { statement: 'La pausa e il riposo fanno parte della sicurezza, non sono tempo perso.', truth: true },
  { statement: 'Se una macchina fa un rumore strano, la cosa giusta è segnalarlo e fermarla.', truth: true },
  { statement: 'Con le mani bagnate si possono toccare prese e interruttori senza problemi.', truth: false },
  { statement: 'I cartelli di pericolo in cantiere si possono ignorare se si conosce bene il posto.', truth: false }
];

// --- Banca attrezzi e mestieri (Memoria) e compiti (Attrezzo giusto).
export const ATTREZZI_BANK = [
  { tool: 'Cazzuola', trade: 'Muratore' },
  { tool: 'Chiave inglese', trade: 'Meccanico' },
  { tool: 'Forbici e pettine', trade: 'Parrucchiere' },
  { tool: 'Stetoscopio', trade: 'Dottore' },
  { tool: 'Matterello', trade: 'Panettiere' },
  { tool: 'Saldatrice', trade: 'Saldatore' },
  { tool: 'Pennello e rullo', trade: 'Imbianchino' },
  { tool: 'Forbici da potatura', trade: 'Giardiniere' },
  { tool: 'Bilancia da banco', trade: 'Commerciante' },
  { tool: 'Cacciavite', trade: 'Elettricista' }
];

export const ATTREZZO_QUIZ_BANK = [
  { task: 'Devi stringere un bullone esagonale ben saldo.', answer: 'Chiave inglese', options: ['Chiave inglese', 'Pinza per carta', 'Cacciavite a taglio', 'Spatola'] },
  { task: 'Devi stendere la malta tra due mattoni.', answer: 'Cazzuola', options: ['Cazzuola', 'Livella', 'Filo a piombo', 'Secchio'] },
  { task: 'Devi tagliare un tubo di rame a misura.', answer: 'Tagliatubi', options: ['Tagliatubi', 'Martello', 'Lima', 'Tenaglia'] },
  { task: 'Devi controllare se una presa ha corrente.', answer: 'Tester', options: ['Tester', 'Nastro isolante', 'Fascette', 'Guanti'] },
  { task: 'Devi livellare il terreno di un’aiuola.', answer: 'Rastrello', options: ['Rastrello', 'Zappa', 'Forcone', 'Annaffiatoio'] },
  { task: 'Devi gonfiare la ruota di una bicicletta.', answer: 'Pompa', options: ['Pompa', 'Chiave a brugola', 'Leva gomme', 'Olio lubrificante'] },
  { task: 'Devi impastare farina e acqua per il pane.', answer: 'Impastatrice', options: ['Impastatrice', 'Frusta', 'Setaccio', 'Teglia'] },
  { task: 'Devi appendere un quadro dritto al muro.', answer: 'Livella', options: ['Livella', 'Metro pieghevole', 'Matita', 'Chiodo'] }
];

// --- Banca «Metti in ordine le fasi»: lavori veri, 5 fasi in ordine.
export const FASI_BANK = [
  { job: 'Cambiare una ruota bucata', phases: ['Ferma l’auto in piano e tira il freno a mano', 'Allenta i bulloni della ruota', 'Solleva l’auto con il cric', 'Togli la ruota bucata e monta quella di scorta', 'Stringi i bulloni e abbassa l’auto'] },
  { job: 'Fare il pane in forno', phases: ['Impasta farina, acqua, lievito e sale', 'Lascia lievitare l’impasto coperto', 'Dai la forma alle pagnotte', 'Inforna nel forno già caldo', 'Sforna e lascia raffreddare sulla griglia'] },
  { job: 'Dipingere una stanza', phases: ['Sposta i mobili e copri i pavimenti', 'Sistema crepe e carteggia le pareti', 'Passa la mano di fondo', 'Dai due mani di pittura', 'Togli nastri e protezioni e pulisci'] },
  { job: 'Una consegna del magazziniere', phases: ['Riceve l’ordine di consegna', 'Preleva la merce dagli scaffali', 'Controlla quantità e documenti', 'Carica il mezzo in modo sicuro', 'Consegna e fa firmare la bolla'] },
  { job: 'Taglio di capelli dal parrucchiere', phases: ['Accoglie il cliente e ascolta cosa desidera', 'Lava i capelli', 'Taglia secondo la forma scelta', 'Asciuga e mette in piega', 'Mostra il risultato allo specchio'] }
];

// Motore generico a domande con opzioni (Indovina il mestiere,
// Attrezzo giusto): estrae `rounds` domande dalla banca, mescola
// ordine delle domande e delle opzioni. answer(i) risponde alla
// domanda corrente e avanza; a fine partita finished=true.
export function createChoiceGame(bank, { rounds = 5, rng = Math.random } = {}) {
  const picked = shuffleWith(rng, bank).slice(0, Math.min(rounds, bank.length));
  const items = picked.map(entry => {
    const answerText = entry.answer !== undefined ? entry.answer : entry.options[entry.answerIndex];
    const options = shuffleWith(rng, entry.options);
    return { prompt: entry.clue || entry.task || entry.question, options, answerIndex: options.indexOf(answerText) };
  });
  let index = 0;
  let score = 0;
  return {
    total: items.length,
    get index() { return index; },
    get score() { return score; },
    get finished() { return index >= items.length; },
    current() { return index < items.length ? items[index] : null; },
    answer(optionIndex) {
      const item = this.current();
      if (!item) return { correct: false, finished: true, score };
      const correct = optionIndex === item.answerIndex;
      if (correct) score += 1;
      index += 1;
      return { correct, finished: this.finished, score };
    }
  };
}

// Quiz lampo: come il motore a opzioni, ma ogni domanda ha un tempo
// massimo (perQuestionSeconds, solo informativo per la schermata) e
// timeout() segna la domanda corrente come sbagliata e avanza.
export const QUIZ_LAMPO_SECONDS = 10;
export function createTimedQuiz(bank, { rounds = 8, rng = Math.random } = {}) {
  const game = createChoiceGame(bank, { rounds, rng });
  return {
    perQuestionSeconds: QUIZ_LAMPO_SECONDS,
    get total() { return game.total; },
    get index() { return game.index; },
    get score() { return game.score; },
    get finished() { return game.finished; },
    current() { return game.current(); },
    answer(optionIndex) { return game.answer(optionIndex); },
    timeout() {
      if (game.finished) return { correct: false, finished: true, score: game.score };
      return game.answer(-1);
    }
  };
}

// Vero o falso: estrae `rounds` frasi e chiede vero/falso.
export function createTrueFalseGame(bank, { rounds = 6, rng = Math.random } = {}) {
  const items = shuffleWith(rng, bank).slice(0, Math.min(rounds, bank.length));
  let index = 0;
  let score = 0;
  return {
    total: items.length,
    get index() { return index; },
    get score() { return score; },
    get finished() { return index >= items.length; },
    current() { return index < items.length ? items[index] : null; },
    answer(saysTrue) {
      const item = this.current();
      if (!item) return { correct: false, finished: true, score };
      const correct = Boolean(saysTrue) === item.truth;
      if (correct) score += 1;
      index += 1;
      return { correct, finished: this.finished, score };
    }
  };
}

// Memoria degli attrezzi: `pairs` coppie attrezzo↔mestiere diventano
// carte coperte (due per coppia). flip(i) gira una carta: con due
// carte scoperte della stessa coppia restano scoperte (trovata),
// altrimenti si ricoprono alla mossa successiva. Il punteggio è il
// numero di coppie trovate.
export function createMemoryGame(bank, { pairs = 6, rng = Math.random } = {}) {
  const chosen = shuffleWith(rng, bank).slice(0, Math.min(pairs, bank.length));
  const deck = shuffleWith(rng, chosen.flatMap((pair, pairId) => [
    { pairId, kind: 'tool', label: pair.tool },
    { pairId, kind: 'trade', label: pair.trade }
  ]));
  const matched = new Set();
  let open = [];
  let found = 0;
  let moves = 0;
  return {
    total: chosen.length,
    deck,
    get found() { return found; },
    get moves() { return moves; },
    get finished() { return found >= chosen.length; },
    get score() { return found; },
    isOpen(i) { return open.includes(i) || matched.has(i); },
    isMatched(i) { return matched.has(i); },
    flip(i) {
      if (i < 0 || i >= deck.length || matched.has(i) || open.includes(i)) return { flipped: false, found, finished: this.finished };
      if (open.length === 2) open = [];
      open.push(i);
      if (open.length === 2) {
        moves += 1;
        const [a, b] = open;
        if (deck[a].pairId === deck[b].pairId) {
          matched.add(a); matched.add(b);
          found += 1;
          open = [];
        }
      }
      return { flipped: true, found, finished: this.finished };
    }
  };
}

// Metti in ordine le fasi: un lavoro a fasi in ordine giusto; la
// partita mostra le fasi mescolate e il giocatore le sceglie una a
// una nell’ordine che crede giusto. Punteggio: fasi finite nella
// posizione esatta.
export function createOrderGame(entry, { rng = Math.random } = {}) {
  const correctOrder = [...entry.phases];
  const shuffled = shuffleWith(rng, correctOrder);
  const picked = [];
  return {
    job: entry.job,
    total: correctOrder.length,
    shuffled,
    get picked() { return [...picked]; },
    get finished() { return picked.length >= correctOrder.length; },
    get score() { return picked.reduce((sum, phase, i) => sum + (phase === correctOrder[i] ? 1 : 0), 0); },
    pick(phase) {
      if (this.finished || !shuffled.includes(phase) || picked.includes(phase)) return { picked: false, finished: this.finished, score: this.score };
      picked.push(phase);
      return { picked: true, finished: this.finished, score: this.score };
    }
  };
}

// Classifica «Lavoratore del mese»: punti per l'aiuto dato agli altri.
// Risposta utile a una domanda: 5 punti. Recensione ricevuta: i punti
// sono le stelle (media qualità). Aiuto a un SOS: 6 punti. Prima e
// Dopo pubblicato: 3 punti. Partecipazione a una sfida: 2 punti.
// Mini-giochi dei Mestieri: i punti registrati a fine partita
// (gameResults), già limitati dal tetto di ciascun gioco.
export function computeWorkerLeaderboard(data = {}) {
  const points = new Map();
  const add = (id, name, occupation, value) => {
    if (!id) return;
    const row = points.get(id) || { id, name: name || '', occupation: occupation || '', points: 0, answers: 0, reviews: 0, sosHelps: 0, beforeAfter: 0, challenges: 0, games: 0 };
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
  for (const result of data.gameResults || []) {
    add(result.userId, result.userName, result.occupation, gameResultPoints(result.game, result.points));
    const row = points.get(result.userId);
    if (row) row.games += 1;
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

export function createNovitaService(store, options = {}) {
  if (!store) throw new Error('createNovitaService richiede l’archivio dati unico.');
  const asArray = value => (Array.isArray(value) ? value : []);
  // Push best-effort (release 1.3.2): se l'app passa un pushSender,
  // la notifica «sfida ricevuta» viene anche spedita come push FCM
  // tramite il token server. Senza, solo notifica in app.
  const pushSender = typeof options.pushSender === 'function' ? options.pushSender : null;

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
      const [questions, reviews, sosRequests, beforeAfter, challenges, gameResults] = await Promise.all([
        store.list('questions'), store.list('reviews'), store.list('sosRequests'), store.list('beforeAfter'), store.list('challenges'), store.list('gameResults')
      ]);
      return computeWorkerLeaderboard({ questions, reviews, sosRequests, beforeAfter, challenges, gameResults });
    },

    // Registra il risultato di una partita ai mini-giochi: i punti
    // li calcola qui il servizio dal punteggio grezzo (tetto del
    // gioco), così la schermata non può gonfiarli.
    async recordGameResult(input) {
      const def = gameDef(input?.game);
      if (!def) return { ok: false, errors: ['Gioco non riconosciuto.'] };
      const score = Math.max(0, Math.floor(Number(input?.score) || 0));
      const points = gameResultPoints(def.id, score);
      return store.insert('gameResults', {
        userId: String(input?.userId || ''),
        userName: String(input?.userName || ''),
        occupation: String(input?.occupation || ''),
        game: def.id,
        score,
        points
      });
    },

    async gameResultsFor(userId) {
      const all = await store.list('gameResults');
      return userId ? all.filter(r => String(r.userId) === String(userId)) : all;
    },

    // Crea una sfida tra persone: chi crea è lo sfidante e il suo
    // punteggio (già giocato) viene chiuso nel tetto del gioco.
    // Auto-sfida rifiutata qui e nel validatore dell'archivio.
    // Correzione del 2026-12-28 sera (inviti che «non arrivavano»):
    // il documento porta anche «participantIds» — così la scoperta
    // lato destinatario usa la query vincolata per partecipante,
    // la sola che le regole sanno verificare — e alla creazione
    // parte una NOTIFICA per la persona sfidata: prima la sfida
    // esisteva ma nessun segnale la annunciava, si trovava solo
    // aprendo a mano l'elenco delle sfide.
    async createGameChallenge(input) {
      const def = gameDef(input?.game);
      if (!def) return { ok: false, errors: ['Gioco non riconosciuto.'] };
      const challengerId = String(input?.challengerId || '');
      const opponentId = String(input?.opponentId || '');
      if (!challengerId || !opponentId) return { ok: false, errors: ['Mancano sfidante o sfidato.'] };
      if (challengerId === opponentId) return { ok: false, errors: ['Non puoi sfidare te stesso.'] };
      const inserted = await store.insert('gameChallenges', {
        challengerId,
        challengerName: String(input?.challengerName || ''),
        opponentId,
        opponentName: String(input?.opponentName || ''),
        participantIds: [challengerId, opponentId],
        game: def.id,
        trade: String(input?.trade || ''),
        challengerScore: gameResultPoints(def.id, input?.challengerScore),
        opponentScore: null,
        status: 'in-attesa'
      });
      if (!inserted.ok) return inserted;
      // Segnale per la persona sfidata (best-effort: se la
      // notifica non parte, la sfida resta valida e si trova
      // comunque in «Le tue sfide»).
      try {
        await store.insert('notifications', {
          userId: opponentId,
          type: 'sfida-ricevuta',
          challengeId: inserted.item.id,
          game: def.id,
          hostId: challengerId,
          hostName: String(input?.challengerName || ''),
          text: `${String(input?.challengerName || 'Un collega')} ti ha sfidato a «${def.name}»: apri Novità, sezione Sfida tra Nazioni, e gioca la tua partita da «Le tue sfide».`,
          read: false
        });
        if (pushSender) {
          await pushSender({
            userId: opponentId,
            title: 'Mani nel Mondo — nuova sfida',
            body: `${String(input?.challengerName || 'Un collega')} ti ha sfidato a «${def.name}».`,
            data: { type: 'sfida-ricevuta', challengeId: inserted.item.id }
          });
        }
      } catch { /* notifica mancata: la sfida resta valida */ }
      return inserted;
    },

    // Le sfide di un utente: inviate e ricevute, in un solo elenco.
    // In cloud la scoperta passa dalla query vincolata
    // «participantIds contiene il mio uid» (le regole pubblicate
    // leggono solo i partecipanti: la lista libera viene negata);
    // in locale si elenca e si filtra in memoria.
    async gameChallengesFor(userId) {
      const me = String(userId || '');
      const all = typeof store.listWhereArrayContains === 'function'
        ? await store.listWhereArrayContains('gameChallenges', 'participantIds', me)
        : await store.list('gameChallenges');
      return all.filter(c => String(c.challengerId) === me || String(c.opponentId) === me
        || (Array.isArray(c.participantIds) && c.participantIds.map(String).includes(me)));
    },

    // Chiude una sfida: può farlo solo lo sfidato, solo se la sfida
    // è ancora in attesa; il suo punteggio viene chiuso nel tetto
    // del gioco. L'esito lo calcola gameChallengeOutcome. A
    // chiusura riuscita parte la NOTIFICA DI ESITO per lo
    // sfidante (in app e push, best-effort come l'invito):
    // prima lo sfidante scopriva l'esito solo aprendo a mano
    // l'elenco delle sfide (stesso difetto dell'invito prima
    // della correzione del 2026-12-28).
    async completeGameChallenge(challengeId, input) {
      const challenge = await store.getById('gameChallenges', challengeId);
      if (!challenge) return { ok: false, errors: ['Sfida non trovata.'] };
      if (challenge.status !== 'in-attesa') return { ok: false, errors: ['Questa sfida è già stata completata.'] };
      if (String(challenge.opponentId) !== String(input?.opponentId || '')) {
        return { ok: false, errors: ['Solo la persona sfidata può chiudere questa sfida.'] };
      }
      const opponentScore = gameResultPoints(challenge.game, input?.opponentScore);
      const closed = await store.update('gameChallenges', challengeId, { opponentScore, status: 'completata' });
      if (!closed.ok) return closed;
      try {
        const def = gameDef(challenge.game);
        const outcome = gameChallengeOutcome(closed.item, challenge.challengerId);
        const outcomeText = outcome === 'vinta' ? 'hai vinto tu' : outcome === 'persa' ? `ha vinto ${challenge.opponentName || 'la persona sfidata'}` : 'è finita in pareggio';
        await store.insert('notifications', {
          userId: challenge.challengerId,
          type: 'sfida-esito',
          challengeId,
          game: challenge.game,
          hostId: challenge.opponentId,
          hostName: String(input?.opponentName || challenge.opponentName || ''),
          text: `${challenge.opponentName || 'La persona sfidata'} ha giocato la sfida a «${def?.name || challenge.game}»: ${outcomeText} (${challenge.challengerScore} a ${opponentScore}). L'esito resta in «Le tue sfide».`,
          read: false
        });
        if (pushSender) {
          await pushSender({
            userId: challenge.challengerId,
            title: 'Mani nel Mondo — esito sfida',
            body: `La sfida a «${def?.name || challenge.game}» è chiusa: ${outcomeText}.`,
            data: { type: 'sfida-esito', challengeId }
          });
        }
      } catch { /* notifica mancata: l'esito resta in «Le tue sfide» */ }
      return closed;
    },

    // Rifiuta una sfida: può farlo solo lo sfidato, solo se la
    // sfida è ancora in attesa. Lo stato diventa «rifiutata» e il
    // punteggio dello sfidato resta nullo; lo sfidante lo vede in
    // elenco e riceve la notifica (in app e push, best-effort).
    // Le regole Firestore devono permettere questa transizione:
    // blocco aggiornato in firestore.rules (release 1.5.0, da
    // pubblicare in Console insieme alla release).
    async rejectGameChallenge(challengeId, input) {
      const challenge = await store.getById('gameChallenges', challengeId);
      if (!challenge) return { ok: false, errors: ['Sfida non trovata.'] };
      if (challenge.status !== 'in-attesa') return { ok: false, errors: ['Questa sfida è già stata chiusa.'] };
      if (String(challenge.opponentId) !== String(input?.opponentId || '')) {
        return { ok: false, errors: ['Solo la persona sfidata può rifiutare questa sfida.'] };
      }
      const rejected = await store.update('gameChallenges', challengeId, { status: 'rifiutata' });
      if (!rejected.ok) return rejected;
      try {
        const def = gameDef(challenge.game);
        await store.insert('notifications', {
          userId: challenge.challengerId,
          type: 'sfida-rifiutata',
          challengeId,
          game: challenge.game,
          hostId: challenge.opponentId,
          hostName: String(input?.opponentName || challenge.opponentName || ''),
          text: `${challenge.opponentName || 'La persona sfidata'} ha rifiutato la tua sfida a «${def?.name || challenge.game}». Puoi sfidare un'altra persona da «Le tue sfide».`,
          read: false
        });
        if (pushSender) {
          await pushSender({
            userId: challenge.challengerId,
            title: 'Mani nel Mondo — sfida rifiutata',
            body: `La tua sfida a «${def?.name || challenge.game}» è stata rifiutata.`,
            data: { type: 'sfida-rifiutata', challengeId }
          });
        }
      } catch { /* notifica mancata: il rifiuto resta in «Le tue sfide» */ }
      return rejected;
    },

    async nationLeaderboard() {
      return computeNationLeaderboard(await store.list('challenges'));
    }
  };
}
