// ------------------------------------------------------------------
// ACCHIAPPA GLI ATTREZZI — minigioco arcade vero (release 1.2.6,
// richiesta di Ivan: «i giochi attuali sono quasi tutti quiz a
// tocchi; manca un minigioco vero, giocabile, tipo videogioco»).
// Motore PURO, niente DOM: gli attrezzi cadono dall'alto, il
// giocatore muove la cassetta degli attrezzi in basso e deve
// prendere gli attrezzi GIUSTI del mestiere scelto, evitando quelli
// sbagliati e gli oggetti pericolosi. 60 secondi, 3 vite (oggetto
// sbagliato o pericoloso preso = una vita in meno), 1 punto per
// attrezzo giusto, caduta sempre più veloce col passare del tempo.
// La schermata (app.js) disegna lo stato e inoltra tocchi e tasti;
// qui vivono solo regole e fisica semplificata per posizione, così
// tutto è collaudabile da test.
// Coordinate in percentuale dell'area di gioco: x 0-100 da sinistra,
// y 0-100 dall'alto; la cassetta sta in basso (zona di presa y>=92).
// ------------------------------------------------------------------

export const ARCADE_DURATION_MS = 60000;
export const ARCADE_START_LIVES = 3;
export const ARCADE_CATCH_Y = 92;        // altezza (%) dove la cassetta prende gli oggetti
export const ARCADE_BASKET_HALF = 11;    // semilarghezza (%) della zona di presa
export const ARCADE_MAX_POINTS = 30;     // tetto punti per partita (1 punto a cattura giusta)
export const ARCADE_DANGERS = ['⚠️', '💣', '☠️', '🧨', '⚡'];

// Velocità di caduta (% dell'altezza al secondo): cresce col tempo.
export function arcadeFallSpeed(state) {
  const seconds = (state?.elapsedMs || 0) / 1000;
  return 24 + seconds * 0.6;
}

// Intervallo tra un oggetto e il prossimo (ms): si accorcia col tempo.
export function arcadeSpawnEvery(state) {
  const seconds = (state?.elapsedMs || 0) / 1000;
  return Math.max(520, 950 - seconds * 7);
}

// Crea la partita. goods/wrongs: nomi degli attrezzi giusti (del
// mestiere scelto) e sbagliati (di altri mestieri). rng iniettabile.
export function createArcadeGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const goodLabels = [...new Set((goods || []).map(String).filter(Boolean))];
  const wrongLabels = [...new Set((wrongs || []).map(String).filter(Boolean))].filter(label => !goodLabels.includes(label));
  return {
    items: [],
    basketX: 50,
    lives: ARCADE_START_LIVES,
    score: 0,
    total: ARCADE_MAX_POINTS,
    elapsedMs: 0,
    durationMs: ARCADE_DURATION_MS,
    spawnInMs: 250,
    nextId: 1,
    finished: false,
    over: null, // 'tempo' | 'vite'
    caughtGood: 0,
    caughtBad: 0,
    missed: 0,
    pools: { goodLabels, wrongLabels },
    rng: typeof rng === 'function' ? rng : Math.random
  };
}

// Muove la cassetta alla posizione x (%), tenendola dentro l'area.
export function arcadeMoveBasket(state, xPercent) {
  if (!state || state.finished) return state;
  const x = Number(xPercent);
  if (Number.isFinite(x)) state.basketX = Math.max(6, Math.min(94, x));
  return state;
}

function spawnItem(state) {
  const rng = state.rng;
  const roll = rng();
  let kind = 'good';
  if (roll >= 0.85) kind = 'danger';
  else if (roll >= 0.55) kind = 'wrong';
  if (kind === 'good' && !state.pools.goodLabels.length) kind = 'wrong';
  if (kind === 'wrong' && !state.pools.wrongLabels.length) kind = 'good';
  const label = kind === 'danger'
    ? ARCADE_DANGERS[Math.floor(rng() * ARCADE_DANGERS.length)]
    : (kind === 'good' ? state.pools.goodLabels : state.pools.wrongLabels)[Math.floor(rng() * (kind === 'good' ? state.pools.goodLabels : state.pools.wrongLabels).length)];
  state.items.push({
    id: state.nextId++,
    kind,
    label,
    x: Math.round((8 + rng() * 84) * 10) / 10,
    y: -6,
    speedFactor: 0.9 + rng() * 0.25
  });
}

// Avanza la partita di dtMs millisecondi: genera oggetti, li fa
// cadere, risolve prese e cadute a terra, aggiorna tempo e vite.
// Restituisce gli eventi del passo ({type:'good'|'bad', item}) per
// i riscontri visivi della schermata.
export function arcadeStep(state, dtMs) {
  const events = [];
  if (!state || state.finished) return events;
  const dt = Math.max(0, Math.min(100, Number(dtMs) || 0));
  state.elapsedMs += dt;
  state.spawnInMs -= dt;
  if (state.spawnInMs <= 0) {
    spawnItem(state);
    state.spawnInMs = arcadeSpawnEvery(state);
  }
  const speed = arcadeFallSpeed(state);
  const stillFalling = [];
  for (const item of state.items) {
    item.y += speed * item.speedFactor * (dt / 1000);
    if (item.y >= ARCADE_CATCH_Y) {
      const caught = Math.abs(item.x - state.basketX) <= ARCADE_BASKET_HALF;
      if (caught) {
        if (item.kind === 'good') {
          state.score += 1;
          state.caughtGood += 1;
          events.push({ type: 'good', item });
        } else {
          state.lives -= 1;
          state.caughtBad += 1;
          events.push({ type: 'bad', item });
        }
        continue;
      }
      if (item.y > 106) { state.missed += 1; continue; }
    }
    stillFalling.push(item);
  }
  state.items = stillFalling;
  if (state.lives <= 0) { state.lives = 0; state.finished = true; state.over = 'vite'; }
  else if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return events;
}

// Secondi interi mancanti alla fine (per la barra del tempo).
export function arcadeSecondsLeft(state) {
  return Math.max(0, Math.ceil(((state?.durationMs || 0) - (state?.elapsedMs || 0)) / 1000));
}

// ------------------------------------------------------------------
// RIFLESSI DA CANTIERE — griglia 3×3 di attrezzi: il gioco nomina
// l'attrezzo giusto del mestiere scelto e il giocatore deve toccare
// proprio quello, in fretta, tra i distrattori. 10 manche; risposta
// giusta veloce (entro 1,5 s) = 2 punti, giusta lenta = 1 punto;
// tocco sbagliato = −3 secondi sul tempo della manche (5 s). Tetto
// 20 punti. Motore puro: il tempo avanza solo con reflexTick.
// ------------------------------------------------------------------
export const REFLEX_ROUNDS = 10;
export const REFLEX_ROUND_MS = 5000;
export const REFLEX_FAST_MS = 1500;
export const REFLEX_WRONG_PENALTY_MS = 3000;
export const REFLEX_MAX_POINTS = 20;

export function createReflexGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const state = {
    cells: [], target: '', targetIndex: -1,
    index: 0, total: REFLEX_ROUNDS, score: 0,
    roundElapsedMs: 0, finished: false, hits: 0, misses: 0,
    pools: { goodLabels: [...new Set((goods || []).map(String).filter(Boolean))], wrongLabels: [...new Set((wrongs || []).map(String).filter(Boolean))] },
    rng: typeof rng === 'function' ? rng : Math.random
  };
  reflexDealRound(state);
  return state;
}

function reflexDealRound(state) {
  const rng = state.rng;
  const goods = state.pools.goodLabels.length ? state.pools.goodLabels : ['Martello'];
  const wrongs = state.pools.wrongLabels;
  state.target = goods[Math.floor(rng() * goods.length)];
  const pool = wrongs.filter(label => label !== state.target);
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const distractors = pool.slice(0, 8);
  while (distractors.length < 8) distractors.push(goods[Math.floor(rng() * goods.length)]);
  state.cells = [...distractors];
  state.targetIndex = Math.floor(rng() * 9);
  state.cells.splice(state.targetIndex, 0, state.target);
  state.cells = state.cells.slice(0, 9);
  state.targetIndex = state.cells.indexOf(state.target);
  state.roundElapsedMs = 0;
}

export function reflexTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.roundElapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.roundElapsedMs >= REFLEX_ROUND_MS) reflexAdvance(state);
  return state;
}

function reflexAdvance(state) {
  state.index += 1;
  if (state.index >= state.total) { state.finished = true; return; }
  reflexDealRound(state);
}

// Tocca una cella: giusta → punti per velocità e manche successiva;
// sbagliata → penalità di tempo sulla manche corrente.
export function reflexTap(state, cellIndex) {
  if (!state || state.finished) return { correct: false, ignored: true };
  if (state.cells[Number(cellIndex)] === state.target) {
    const fast = state.roundElapsedMs <= REFLEX_FAST_MS;
    state.score += fast ? 2 : 1;
    state.hits += 1;
    reflexAdvance(state);
    return { correct: true, fast };
  }
  state.misses += 1;
  state.roundElapsedMs += REFLEX_WRONG_PENALTY_MS;
  if (state.roundElapsedMs >= REFLEX_ROUND_MS) reflexAdvance(state);
  return { correct: false, fast: false };
}

// ------------------------------------------------------------------
// SMISTA IN VELOCITÀ — gli attrezzi compaiono uno alla volta e il
// giocatore li smista toccando la cassa giusta: «Del mestiere» o
// «Non è del mestiere». 60 secondi, massimo 3 errori, 1 punto per
// smistamento corretto. Tetto 30 punti. Motore puro.
// ------------------------------------------------------------------
export const SORT_DURATION_MS = 60000;
export const SORT_MAX_ERRORS = 3;
export const SORT_MAX_POINTS = 30;

export function createSortGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const state = {
    current: null, score: 0, total: SORT_MAX_POINTS,
    errors: 0, sorted: 0, elapsedMs: 0, durationMs: SORT_DURATION_MS,
    finished: false, over: null,
    pools: { goodLabels: [...new Set((goods || []).map(String).filter(Boolean))], wrongLabels: [...new Set((wrongs || []).map(String).filter(Boolean))] },
    rng: typeof rng === 'function' ? rng : Math.random
  };
  sortDeal(state);
  return state;
}

function sortDeal(state) {
  const rng = state.rng;
  const wantGood = rng() < 0.5 && state.pools.goodLabels.length > 0;
  const isGood = wantGood || state.pools.wrongLabels.length === 0;
  const pool = isGood ? state.pools.goodLabels : state.pools.wrongLabels;
  state.current = { label: pool.length ? pool[Math.floor(rng() * pool.length)] : 'Martello', isGood };
}

export function sortTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.elapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return state;
}

// claim=true: il giocatore dice «è del mestiere». Restituisce
// l'esito; a 3 errori la partita finisce subito.
export function sortChoose(state, claim) {
  if (!state || state.finished || !state.current) return { correct: false, ignored: true };
  const correct = Boolean(claim) === state.current.isGood;
  if (correct) { state.score += 1; state.sorted += 1; }
  else {
    state.errors += 1;
    if (state.errors >= SORT_MAX_ERRORS) { state.finished = true; state.over = 'errori'; return { correct }; }
  }
  sortDeal(state);
  return { correct };
}

export function sortSecondsLeft(state) {
  return Math.max(0, Math.ceil(((state?.durationMs || 0) - (state?.elapsedMs || 0)) / 1000));
}

// ------------------------------------------------------------------
// SCHIVA I PERICOLI — il lavoratore si muove in basso col dito o
// con le frecce: dall'alto cadono pericoli (⚠️ e oggetti pesanti)
// da evitare e attrezzi giusti da raccogliere al volo. 3 vite
// (pericolo preso = una vita in meno), 60 secondi; punti: 1 per
// attrezzo raccolto + 1 ogni 5 secondi sopravvissuti. Tetto 30.
// Stessa fisica per posizione di Acchiappa gli attrezzi.
// ------------------------------------------------------------------
export const DODGE_DURATION_MS = 60000;
export const DODGE_MAX_POINTS = 30;
export const DODGE_DANGERS = ['⚠️', '🧱', '🔩', '🪨', '💣', '☠️'];

export function createDodgeGame({ goods = [], rng = Math.random } = {}) {
  return {
    items: [], basketX: 50, lives: ARCADE_START_LIVES,
    score: 0, total: DODGE_MAX_POINTS,
    elapsedMs: 0, durationMs: DODGE_DURATION_MS,
    spawnInMs: 250, nextId: 1, finished: false, over: null,
    caughtGood: 0, hitDanger: 0, survivalAwarded: 0,
    pools: { goodLabels: [...new Set((goods || []).map(String).filter(Boolean))] },
    rng: typeof rng === 'function' ? rng : Math.random
  };
}

export function dodgeMoveBasket(state, xPercent) {
  return arcadeMoveBasket(state, xPercent);
}

export function dodgeStep(state, dtMs) {
  const events = [];
  if (!state || state.finished) return events;
  const dt = Math.max(0, Math.min(100, Number(dtMs) || 0));
  state.elapsedMs += dt;
  state.spawnInMs -= dt;
  if (state.spawnInMs <= 0) {
    const rng = state.rng;
    const danger = rng() < 0.6 || !state.pools.goodLabels.length;
    state.items.push({
      id: state.nextId++,
      kind: danger ? 'danger' : 'good',
      label: danger ? DODGE_DANGERS[Math.floor(rng() * DODGE_DANGERS.length)] : state.pools.goodLabels[Math.floor(rng() * state.pools.goodLabels.length)],
      x: Math.round((8 + rng() * 84) * 10) / 10,
      y: -6,
      speedFactor: 0.95 + rng() * 0.3
    });
    state.spawnInMs = arcadeSpawnEvery(state);
  }
  const speed = arcadeFallSpeed(state) * 1.1;
  const stillFalling = [];
  for (const item of state.items) {
    item.y += speed * item.speedFactor * (dt / 1000);
    if (item.y >= ARCADE_CATCH_Y) {
      const caught = Math.abs(item.x - state.basketX) <= ARCADE_BASKET_HALF;
      if (caught) {
        if (item.kind === 'good') { state.score += 1; state.caughtGood += 1; events.push({ type: 'good', item }); }
        else { state.lives -= 1; state.hitDanger += 1; events.push({ type: 'bad', item }); }
        continue;
      }
      if (item.y > 106) continue;
    }
    stillFalling.push(item);
  }
  state.items = stillFalling;
  const survival = Math.floor(state.elapsedMs / 5000);
  if (survival > state.survivalAwarded) {
    state.score += survival - state.survivalAwarded;
    state.survivalAwarded = survival;
  }
  if (state.lives <= 0) { state.lives = 0; state.finished = true; state.over = 'vite'; }
  else if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return events;
}

// ------------------------------------------------------------------
// SEQUENZA DEGLI ATTREZZI (stile Simon) — una sequenza di attrezzi
// del mestiere si illumina uno dopo l'altro e il giocatore la
// ripete toccando gli attrezzi nello stesso ordine. Ogni round la
// sequenza cresce di uno; un errore chiude la partita. Punteggio:
// lunghezza della sequenza più lunga ripetuta per intero. Tetto 20.
// Motore puro: la schermata mostra la sequenza (sequenceToShow) e
// poi raccoglie i tocchi con sequenceTap.
// ------------------------------------------------------------------
export const SEQUENCE_MAX_POINTS = 20;

export function createSequenceGame({ goods = [], rng = Math.random } = {}) {
  const pads = [...new Set((goods || []).map(String).filter(Boolean))];
  const state = {
    pads: pads.length >= 2 ? pads : ['Martello', 'Chiave inglese'],
    sequence: [], inputIndex: 0, score: 0, total: SEQUENCE_MAX_POINTS,
    finished: false, round: 0,
    rng: typeof rng === 'function' ? rng : Math.random
  };
  sequenceGrow(state);
  return state;
}

function sequenceGrow(state) {
  const label = state.pads[Math.floor(state.rng() * state.pads.length)];
  state.sequence.push(label);
  state.round += 1;
  state.inputIndex = 0;
}

// La sequenza da mostrare in questo round (copia, così la schermata
// non può mutare il motore).
export function sequenceToShow(state) {
  return state ? [...state.sequence] : [];
}

// Tocca un attrezzo: giusto → avanza; completata la sequenza →
// punteggio aggiornato e round successivo; sbagliato → fine.
export function sequenceTap(state, label) {
  if (!state || state.finished) return { correct: false, ignored: true };
  const expected = state.sequence[state.inputIndex];
  if (String(label) !== expected) {
    state.finished = true;
    return { correct: false, expected };
  }
  state.inputIndex += 1;
  if (state.inputIndex >= state.sequence.length) {
    state.score = state.sequence.length;
    if (state.score >= SEQUENCE_MAX_POINTS) { state.finished = true; return { correct: true, roundComplete: true, finished: true }; }
    sequenceGrow(state);
    return { correct: true, roundComplete: true };
  }
  return { correct: true, roundComplete: false };
}

// ------------------------------------------------------------------
// FASI IN VELOCITÀ — gli elementi delle fasi di un lavoro del
// mestiere compaiono sparsi sullo schermo e vanno toccati
// nell'ordine giusto, contro il tempo (60 secondi). Tocco fuori
// ordine: penalità di 3 secondi. Punti: 1 per fase giusta + 2 di
// bonus a lavoro completato; completato un lavoro, ne parte un
// altro. Tetto 30 punti. Motore puro.
// ------------------------------------------------------------------
export const PHASES_DURATION_MS = 60000;
export const PHASES_WRONG_PENALTY_MS = 3000;
export const PHASES_MAX_POINTS = 30;

export function createPhasesGame({ jobs = [], rng = Math.random } = {}) {
  const cleanJobs = (jobs || []).filter(j => j && Array.isArray(j.phases) && j.phases.length >= 3);
  const state = {
    jobs: cleanJobs.length ? cleanJobs : [{ job: 'Lavoro del mestiere', phases: ['Prepara', 'Esegui', 'Controlla'] }],
    jobIndex: -1, job: '', order: [], shuffled: [], picked: [],
    score: 0, total: PHASES_MAX_POINTS, jobsDone: 0, wrongTaps: 0,
    elapsedMs: 0, durationMs: PHASES_DURATION_MS,
    finished: false, over: null,
    rng: typeof rng === 'function' ? rng : Math.random
  };
  phasesDealJob(state);
  return state;
}

function phasesDealJob(state) {
  state.jobIndex = (state.jobIndex + 1) % state.jobs.length;
  const entry = state.jobs[state.jobIndex];
  state.job = entry.job;
  state.order = [...entry.phases];
  state.shuffled = [...entry.phases];
  const rng = state.rng;
  for (let i = state.shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [state.shuffled[i], state.shuffled[j]] = [state.shuffled[j], state.shuffled[i]];
  }
  if (state.shuffled.every((p, i) => p === state.order[i]) && state.shuffled.length > 1) {
    state.shuffled.push(state.shuffled.shift());
  }
  state.picked = [];
}

export function phasesTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.elapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return state;
}

// Tocca un elemento: se è la prossima fase giusta → punto e
// avanza (a lavoro finito: bonus e nuovo lavoro); altrimenti
// penalità di tempo.
export function phasesTap(state, label) {
  if (!state || state.finished) return { correct: false, ignored: true };
  const expected = state.order[state.picked.length];
  if (String(label) === expected) {
    state.picked.push(label);
    state.score += 1;
    if (state.picked.length >= state.order.length) {
      state.score += 2;
      state.jobsDone += 1;
      phasesDealJob(state);
      return { correct: true, jobComplete: true };
    }
    return { correct: true, jobComplete: false };
  }
  state.wrongTaps += 1;
  state.elapsedMs += PHASES_WRONG_PENALTY_MS;
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return { correct: false, expected };
}

export function phasesSecondsLeft(state) {
  return Math.max(0, Math.ceil(((state?.durationMs || 0) - (state?.elapsedMs || 0)) / 1000));
}

// ==================================================================
// CATALOGO ARCADE COMPLETO (decisione di Ivan del 2026-12-28 ore
// 17:30: 24 minigiochi veri già in questa versione, con grafica
// curata). Qui sotto gli altri 18 motori, tutti puri e collaudabili
// come i primi 6: niente DOM, tempo che avanza solo coi tick della
// schermata, casualità iniettabile. Ogni gioco ha punteggio,
// tetto proprio e condizione di fine; le schermate (app.js)
// disegnano lo stato e raccolgono i tocchi.
// ==================================================================

// Nucleo condiviso delle manche a scelta con tempo: prompt,
// opzioni, risposta giusta, orologio per manche. Ogni gioco lo
// specializza con i suoi contenuti e il suo punteggio.
function createRoundCore({ items = [], roundMs = 6000, rng = Math.random } = {}) {
  return {
    items, roundMs, index: 0, total: items.length, score: 0,
    roundElapsedMs: 0, finished: items.length === 0, hits: 0, misses: 0,
    rng: typeof rng === 'function' ? rng : Math.random,
    current() { return this.items[this.index] || null; },
    tick(dtMs) {
      if (this.finished) return this;
      this.roundElapsedMs += Math.max(0, Number(dtMs) || 0);
      if (this.roundElapsedMs >= this.roundMs) this.advance(false);
      return this;
    },
    advance() {
      this.index += 1;
      this.roundElapsedMs = 0;
      if (this.index >= this.total) this.finished = true;
    }
  };
}

// 7. PESCA L'ATTREZZO GIUSTO — gli attrezzi scorrono sul nastro da
// sinistra a destra su 3 corsie: tocca quelli del mestiere prima
// che escano; sbagliati o pericolosi toccati = una vita in meno.
export const CONVEYOR_DURATION_MS = 60000;
export const CONVEYOR_MAX_POINTS = 30;
export function createConveyorGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  return {
    items: [], lives: ARCADE_START_LIVES, score: 0, total: CONVEYOR_MAX_POINTS,
    elapsedMs: 0, durationMs: CONVEYOR_DURATION_MS, spawnInMs: 200, nextId: 1,
    finished: false, over: null, caughtGood: 0, caughtBad: 0,
    pools: { goodLabels: [...new Set((goods || []).map(String).filter(Boolean))], wrongLabels: [...new Set((wrongs || []).map(String).filter(Boolean))] },
    rng: typeof rng === 'function' ? rng : Math.random
  };
}
export function conveyorTick(state, dtMs) {
  const events = [];
  if (!state || state.finished) return events;
  const dt = Math.max(0, Math.min(100, Number(dtMs) || 0));
  state.elapsedMs += dt;
  state.spawnInMs -= dt;
  if (state.spawnInMs <= 0) {
    const rng = state.rng;
    const roll = rng();
    const kind = roll >= 0.82 ? 'danger' : roll >= 0.5 ? 'wrong' : 'good';
    const pool = kind === 'good' ? state.pools.goodLabels : state.pools.wrongLabels;
    state.items.push({
      id: state.nextId++, kind,
      label: kind === 'danger' ? ARCADE_DANGERS[Math.floor(rng() * ARCADE_DANGERS.length)] : (pool.length ? pool[Math.floor(rng() * pool.length)] : 'Martello'),
      x: -8, lane: Math.floor(rng() * 3), speed: 14 + rng() * 8 + state.elapsedMs / 4000
    });
    state.spawnInMs = 700;
  }
  const still = [];
  for (const item of state.items) {
    item.x += item.speed * (dt / 1000);
    if (item.x > 108) { events.push({ type: 'exit', item }); continue; }
    still.push(item);
  }
  state.items = still;
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return events;
}
export function conveyorTap(state, itemId) {
  if (!state || state.finished) return { correct: false, ignored: true };
  const idx = state.items.findIndex(i => i.id === itemId);
  if (idx < 0) return { correct: false, ignored: true };
  const [item] = state.items.splice(idx, 1);
  if (item.kind === 'good') { state.score += 1; state.caughtGood += 1; return { correct: true, item }; }
  state.lives -= 1; state.caughtBad += 1;
  if (state.lives <= 0) { state.lives = 0; state.finished = true; state.over = 'vite'; }
  return { correct: false, item };
}

// 8. CENTRA IL BERSAGLIO — un indicatore corre avanti e indietro
// sulla barra: fermalo nella zona verde dell'attrezzo nominato.
// 8 manche: centro perfetto 3 punti, zona verde 2, vicino 1.
export const AIM_ROUNDS = 8;
export const AIM_MAX_POINTS = 24;
export function createAimGame({ goods = [], rng = Math.random } = {}) {
  const labels = [...new Set((goods || []).map(String).filter(Boolean))];
  const state = {
    pos: 0, dir: 1, speed: 55, index: 0, total: AIM_ROUNDS, score: 0,
    zoneCenter: 50, zoneHalf: 12, target: '', finished: false, hits: 0,
    labels: labels.length ? labels : ['Martello'],
    rng: typeof rng === 'function' ? rng : Math.random
  };
  aimDeal(state);
  return state;
}
function aimDeal(state) {
  const rng = state.rng;
  state.zoneCenter = 22 + Math.floor(rng() * 56);
  state.zoneHalf = Math.max(6, 12 - state.index);
  state.target = state.labels[Math.floor(rng() * state.labels.length)];
  state.speed = 55 + state.index * 9;
  state.pos = rng() < 0.5 ? 0 : 100;
  state.dir = state.pos === 0 ? 1 : -1;
}
export function aimTick(state, dtMs) {
  if (!state || state.finished) return state;
  const dt = Math.max(0, Math.min(100, Number(dtMs) || 0));
  state.pos += state.dir * state.speed * (dt / 1000);
  if (state.pos >= 100) { state.pos = 100; state.dir = -1; }
  if (state.pos <= 0) { state.pos = 0; state.dir = 1; }
  return state;
}
export function aimStop(state) {
  if (!state || state.finished) return { points: 0, ignored: true };
  const dist = Math.abs(state.pos - state.zoneCenter);
  const points = dist <= 2 ? 3 : dist <= state.zoneHalf ? 2 : dist <= state.zoneHalf + 8 ? 1 : 0;
  state.score += points;
  if (points >= 2) state.hits += 1;
  state.index += 1;
  if (state.index >= state.total) state.finished = true; else aimDeal(state);
  return { points, dist };
}

// 9. TROVA L'INTRUSO — griglia di attrezzi del mestiere con UN
// attrezzo di un altro mestiere nascosto dentro: trovalo in fretta.
// 8 manche, 8 secondi a manche: intruso trovato 2 punti, tocco
// sbagliato −1 punto (minimo 0).
export const INTRUDER_ROUNDS = 8;
export const INTRUDER_ROUND_MS = 8000;
export const INTRUDER_MAX_POINTS = 16;
export function createIntruderGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const state = {
    cells: [], intruderIndex: -1, index: 0, total: INTRUDER_ROUNDS, score: 0,
    roundElapsedMs: 0, finished: false, found: 0,
    pools: { goodLabels: [...new Set((goods || []).map(String).filter(Boolean))], wrongLabels: [...new Set((wrongs || []).map(String).filter(Boolean))] },
    rng: typeof rng === 'function' ? rng : Math.random
  };
  intruderDeal(state);
  return state;
}
function intruderDeal(state) {
  const rng = state.rng;
  const goods = state.pools.goodLabels.length ? state.pools.goodLabels : ['Martello'];
  const wrongs = state.pools.wrongLabels.length ? state.pools.wrongLabels : ['Stetoscopio'];
  const cells = [];
  while (cells.length < 8) cells.push(goods[Math.floor(rng() * goods.length)]);
  const intruder = wrongs[Math.floor(rng() * wrongs.length)];
  state.intruderIndex = Math.floor(rng() * 9);
  cells.splice(state.intruderIndex, 0, intruder);
  state.cells = cells.slice(0, 9);
  state.intruderIndex = state.cells.indexOf(intruder);
  state.roundElapsedMs = 0;
}
export function intruderTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.roundElapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.roundElapsedMs >= INTRUDER_ROUND_MS) intruderAdvance(state);
  return state;
}
function intruderAdvance(state) {
  state.index += 1;
  if (state.index >= state.total) { state.finished = true; return; }
  intruderDeal(state);
}
export function intruderTap(state, cellIndex) {
  if (!state || state.finished) return { correct: false, ignored: true };
  if (Number(cellIndex) === state.intruderIndex) {
    state.score += 2; state.found += 1;
    intruderAdvance(state);
    return { correct: true };
  }
  state.score = Math.max(0, state.score - 1);
  return { correct: false };
}

// 10. CONTA GLI ATTREZZI — un gruppo di attrezzi si mostra per
// 3 secondi, poi sparisce: quanti erano quelli nominati? 6 manche,
// risposta giusta 2 punti. Tetto 12.
export const COUNT_ROUNDS = 6;
export const COUNT_SHOW_MS = 3000;
export const COUNT_MAX_POINTS = 12;
export function createCountGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const state = {
    shown: [], target: '', answer: 0, options: [], phase: 'show', showElapsedMs: 0,
    index: 0, total: COUNT_ROUNDS, score: 0, finished: false, hits: 0,
    pools: { goodLabels: [...new Set((goods || []).map(String).filter(Boolean))], wrongLabels: [...new Set((wrongs || []).map(String).filter(Boolean))] },
    rng: typeof rng === 'function' ? rng : Math.random
  };
  countDeal(state);
  return state;
}
function countDeal(state) {
  const rng = state.rng;
  const goods = state.pools.goodLabels.length ? state.pools.goodLabels : ['Martello'];
  const wrongs = state.pools.wrongLabels;
  state.target = goods[Math.floor(rng() * goods.length)];
  const targetCount = 2 + Math.floor(rng() * 5);
  const shown = [];
  for (let i = 0; i < targetCount; i++) shown.push(state.target);
  const others = 2 + Math.floor(rng() * 3);
  const otherPool = [...goods.filter(g => g !== state.target), ...wrongs];
  for (let i = 0; i < others && otherPool.length; i++) shown.push(otherPool[Math.floor(rng() * otherPool.length)]);
  for (let i = shown.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [shown[i], shown[j]] = [shown[j], shown[i]]; }
  state.shown = shown;
  state.answer = targetCount;
  const candidates = [targetCount + 1, targetCount + 2, Math.max(0, targetCount - 1), Math.max(0, targetCount - 2), targetCount + 3]
    .filter((v, i, arr) => v !== targetCount && arr.indexOf(v) === i);
  state.options = [targetCount, candidates[0], candidates[1]].sort((a, b) => a - b);
  state.phase = 'show';
  state.showElapsedMs = 0;
}
export function countTick(state, dtMs) {
  if (!state || state.finished || state.phase !== 'show') return state;
  state.showElapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.showElapsedMs >= COUNT_SHOW_MS) state.phase = 'ask';
  return state;
}
export function countAnswer(state, value) {
  if (!state || state.finished || state.phase !== 'ask') return { correct: false, ignored: true };
  const correct = Number(value) === state.answer;
  if (correct) { state.score += 2; state.hits += 1; }
  state.index += 1;
  if (state.index >= state.total) state.finished = true; else countDeal(state);
  return { correct };
}

// 11. MEMORIA A TEMPO — coppie di attrezzi uguali da scoprire
// contro il tempo (60 secondi): 6 coppie, 2 punti a coppia.
export const TIMED_MEMORY_PAIRS = 6;
export const TIMED_MEMORY_MS = 60000;
export const TIMED_MEMORY_MAX_POINTS = 12;
export function createTimedMemoryGame({ goods = [], rng = Math.random } = {}) {
  const labels = [...new Set((goods || []).map(String).filter(Boolean))];
  const chosen = [];
  const rngFn = typeof rng === 'function' ? rng : Math.random;
  const pool = [...labels];
  while (chosen.length < TIMED_MEMORY_PAIRS && pool.length) {
    chosen.push(pool.splice(Math.floor(rngFn() * pool.length), 1)[0]);
  }
  while (chosen.length < TIMED_MEMORY_PAIRS) chosen.push('Martello');
  const deck = [];
  for (const label of chosen) { deck.push({ label, matched: false }); deck.push({ label, matched: false }); }
  for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(rngFn() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
  return {
    deck, open: [], found: 0, pairs: TIMED_MEMORY_PAIRS, total: TIMED_MEMORY_MAX_POINTS, moves: 0, score: 0,
    elapsedMs: 0, durationMs: TIMED_MEMORY_MS, finished: false, over: null,
    rng: rngFn
  };
}
export function timedMemoryTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.elapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return state;
}
export function timedMemoryFlip(state, index) {
  if (!state || state.finished) return { ignored: true };
  const card = state.deck[Number(index)];
  if (!card || card.matched || state.open.includes(Number(index)) || state.open.length >= 2) return { ignored: true };
  state.open.push(Number(index));
  if (state.open.length === 2) {
    state.moves += 1;
    const [a, b] = state.open;
    if (state.deck[a].label === state.deck[b].label) {
      state.deck[a].matched = true; state.deck[b].matched = true;
      state.found += 1; state.score += 2;
      state.open = [];
      if (state.found >= state.pairs) { state.finished = true; state.over = 'completata'; }
      return { match: true };
    }
    return { match: false, pendingClose: true };
  }
  return { match: null };
}
export function timedMemoryClose(state) {
  if (state && state.open.length === 2) state.open = [];
  return state;
}

// 12. PERCORSO SICURO — griglia 4×5: sali riga per riga toccando
// solo le caselle sicure; ogni riga nasconde dei pericoli (una vita
// in meno se li tocchi). Riga superata 1 punto, percorso completo
// (5 righe) 3 punti di bonus. 60 secondi, 3 vite. Tetto 30.
export const PATH_ROWS = 5;
export const PATH_COLS = 4;
export const PATH_DURATION_MS = 60000;
export const PATH_MAX_POINTS = 30;
export function createPathGame({ rng = Math.random } = {}) {
  const state = {
    dangers: [], revealed: [], row: PATH_ROWS - 1, score: 0, total: PATH_MAX_POINTS,
    lives: ARCADE_START_LIVES, pathsDone: 0, elapsedMs: 0, durationMs: PATH_DURATION_MS,
    finished: false, over: null,
    rng: typeof rng === 'function' ? rng : Math.random
  };
  pathDeal(state);
  return state;
}
function pathDeal(state) {
  const rng = state.rng;
  state.dangers = [];
  state.revealed = [];
  for (let r = 0; r < PATH_ROWS; r++) {
    const rowDangers = new Set();
    const count = r === PATH_ROWS - 1 ? 1 : 2;
    while (rowDangers.size < count) rowDangers.add(Math.floor(rng() * PATH_COLS));
    state.dangers.push(rowDangers);
    state.revealed.push(new Set());
  }
  state.row = PATH_ROWS - 1;
}
export function pathTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.elapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return state;
}
export function pathTap(state, row, col) {
  if (!state || state.finished) return { correct: false, ignored: true };
  if (Number(row) !== state.row) return { correct: false, ignored: true, wrongRow: true };
  const c = Number(col);
  if (state.dangers[state.row].has(c)) {
    state.revealed[state.row].add(c);
    state.lives -= 1;
    if (state.lives <= 0) { state.lives = 0; state.finished = true; state.over = 'vite'; }
    return { correct: false, danger: true };
  }
  state.score += 1;
  state.row -= 1;
  if (state.row < 0) {
    state.score += 3;
    state.pathsDone += 1;
    pathDeal(state);
    return { correct: true, pathComplete: true };
  }
  return { correct: true };
}

// 13. RUOTA DEGLI ATTREZZI — l'evidenziazione gira sulla ruota
// degli attrezzi sempre più in fretta: fermala sull'attrezzo
// nominato. 6 manche: fermata giusta 3 punti. Tetto 18.
export const WHEEL_ROUNDS = 6;
export const WHEEL_MAX_POINTS = 18;
export function createWheelGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const rngFn = typeof rng === 'function' ? rng : Math.random;
  const goodLabels = [...new Set((goods || []).map(String).filter(Boolean))];
  const wrongLabels = [...new Set((wrongs || []).map(String).filter(Boolean))].filter(l => !goodLabels.includes(l));
  const ring = [];
  const pool = [...goodLabels, ...wrongLabels];
  while (ring.length < 8 && pool.length) ring.push(pool.splice(Math.floor(rngFn() * pool.length), 1)[0]);
  while (ring.length < 8) ring.push('Martello');
  const state = {
    ring, highlight: 0, stepMs: 380, stepElapsedMs: 0,
    target: '', index: 0, total: WHEEL_ROUNDS, score: 0, finished: false, hits: 0,
    goodLabels: goodLabels.length ? goodLabels : ['Martello'],
    rng: rngFn
  };
  wheelDeal(state);
  return state;
}
function wheelDeal(state) {
  state.target = state.goodLabels[Math.floor(state.rng() * state.goodLabels.length)];
  if (!state.ring.includes(state.target)) state.ring[Math.floor(state.rng() * state.ring.length)] = state.target;
  state.stepMs = Math.max(140, 380 - state.index * 45);
  state.stepElapsedMs = 0;
}
export function wheelTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.stepElapsedMs += Math.max(0, Number(dtMs) || 0);
  while (state.stepElapsedMs >= state.stepMs) {
    state.stepElapsedMs -= state.stepMs;
    state.highlight = (state.highlight + 1) % state.ring.length;
  }
  return state;
}
export function wheelStop(state) {
  if (!state || state.finished) return { correct: false, ignored: true };
  const correct = state.ring[state.highlight] === state.target;
  if (correct) { state.score += 3; state.hits += 1; }
  state.index += 1;
  if (state.index >= state.total) state.finished = true; else wheelDeal(state);
  return { correct };
}

// 14. BILANCIA IL CARICO — l'indicatore del carico scivola da solo
// fuori centro: riportalo nella zona verde coi pulsanti ◀ ▶ e
// tienilo lì. 45 secondi: 1 punto ogni 2 secondi in zona verde.
// Tetto 20.
export const BALANCE_DURATION_MS = 45000;
export const BALANCE_ZONE = 15;
export const BALANCE_MAX_POINTS = 20;
export function createBalanceGame({ rng = Math.random } = {}) {
  return {
    value: 0, pull: 6, elapsedMs: 0, durationMs: BALANCE_DURATION_MS,
    inZoneMs: 0, score: 0, total: BALANCE_MAX_POINTS, finished: false,
    rng: typeof rng === 'function' ? rng : Math.random
  };
}
export function balanceTick(state, dtMs) {
  if (!state || state.finished) return state;
  const dt = Math.max(0, Math.min(100, Number(dtMs) || 0));
  state.elapsedMs += dt;
  if (state.rng() < 0.02) state.pull = (state.rng() * 2 - 1) * 14;
  state.value += state.pull * (dt / 1000) + (state.rng() * 2 - 1) * 6 * (dt / 1000);
  state.value = Math.max(-60, Math.min(60, state.value));
  if (Math.abs(state.value) <= BALANCE_ZONE) {
    state.inZoneMs += dt;
    state.score = Math.min(state.total, Math.floor(state.inZoneMs / 2000));
  }
  if (state.elapsedMs >= state.durationMs) state.finished = true;
  return state;
}
export function balancePush(state, dir) {
  if (!state || state.finished) return state;
  state.value = Math.max(-60, Math.min(60, state.value + (Number(dir) < 0 ? -11 : 11)));
  return state;
}
export function balanceSecondsLeft(state) {
  return Math.max(0, Math.ceil(((state?.durationMs || 0) - (state?.elapsedMs || 0)) / 1000));
}

// 15. ABBINA ATTREZZO E MESTIERE — un attrezzo al centro: di quale
// mestiere è? 10 manche a tempo (6 s), 1 punto per abbinamento
// giusto. Contenuti: attrezzi e famiglie di TUTTI i mestieri.
// Tetto 10.
export const MATCH_MAX_POINTS = 10;
export function createMatchGame({ items = [], rng = Math.random } = {}) {
  const core = createRoundCore({ items, roundMs: 6000, rng });
  core.total = items.length;
  return Object.assign(core, { maxPoints: MATCH_MAX_POINTS });
}
export function matchTick(state, dtMs) { return state?.tick(dtMs); }
export function matchAnswer(state, optionIndex) {
  if (!state || state.finished) return { correct: false, ignored: true };
  const item = state.current();
  if (!item) return { correct: false, ignored: true };
  const correct = Number(optionIndex) === item.answerIndex;
  if (correct) { state.score += 1; state.hits += 1; } else state.misses += 1;
  state.advance();
  return { correct };
}

// 16. COMPLETA LA PAROLA — il nome di un attrezzo del mestiere con
// un pezzo mancante: scegli il pezzo giusto tra 3, in fretta.
// 8 manche (6 s): giusto veloce 2 punti, giusto lento 1. Tetto 16.
export const WORD_MAX_POINTS = 16;
export function createWordGame({ items = [], rng = Math.random } = {}) {
  return Object.assign(createRoundCore({ items, roundMs: 6000, rng }), { maxPoints: WORD_MAX_POINTS });
}
export function wordTick(state, dtMs) { return state?.tick(dtMs); }
export function wordAnswer(state, optionIndex) {
  if (!state || state.finished) return { correct: false, ignored: true };
  const item = state.current();
  if (!item) return { correct: false, ignored: true };
  const correct = Number(optionIndex) === item.answerIndex;
  const fast = state.roundElapsedMs <= 2000;
  if (correct) { state.score += fast ? 2 : 1; state.hits += 1; } else state.misses += 1;
  state.advance();
  return { correct, fast };
}

// 17. CACCIA AGLI ATTREZZI — attrezzi sparsi sullo schermo: trova e
// tocca i 3 attrezzi del mestiere richiesti, tra i distrattori.
// Tocco sbagliato: −2 secondi. Trovati tutti, parte una nuova
// ondata. 45 secondi, 1 punto per attrezzo trovato. Tetto 30.
export const HUNT_DURATION_MS = 45000;
export const HUNT_MAX_POINTS = 30;
export function createHuntGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const state = {
    items: [], targets: [], foundInWave: 0, waves: 0, score: 0, total: HUNT_MAX_POINTS,
    elapsedMs: 0, durationMs: HUNT_DURATION_MS, finished: false, over: null, nextId: 1,
    pools: { goodLabels: [...new Set((goods || []).map(String).filter(Boolean))], wrongLabels: [...new Set((wrongs || []).map(String).filter(Boolean))] },
    rng: typeof rng === 'function' ? rng : Math.random
  };
  huntDeal(state);
  return state;
}
function huntDeal(state) {
  const rng = state.rng;
  const goods = state.pools.goodLabels.length ? state.pools.goodLabels : ['Martello'];
  const wrongs = state.pools.wrongLabels;
  const targetPool = [...goods];
  const targets = [];
  while (targets.length < 3 && targetPool.length) targets.push(targetPool.splice(Math.floor(rng() * targetPool.length), 1)[0]);
  while (targets.length < 3) targets.push(goods[0]);
  state.targets = targets;
  state.foundInWave = 0;
  const items = [];
  const usedSpots = [];
  const spot = () => {
    for (let tries = 0; tries < 12; tries++) {
      const x = 6 + Math.floor(rng() * 84);
      const y = 6 + Math.floor(rng() * 78);
      if (usedSpots.every(([ux, uy]) => Math.abs(ux - x) > 14 || Math.abs(uy - y) > 16)) { usedSpots.push([x, y]); return { x, y }; }
    }
    return { x: 6 + Math.floor(rng() * 84), y: 6 + Math.floor(rng() * 78) };
  };
  for (const label of targets) items.push({ id: state.nextId++, label, kind: 'target', found: false, ...spot() });
  const distractors = 6;
  for (let i = 0; i < distractors; i++) {
    const pool = wrongs.length ? wrongs : goods;
    items.push({ id: state.nextId++, label: pool[Math.floor(rng() * pool.length)], kind: 'distractor', found: false, ...spot() });
  }
  state.items = items;
}
export function huntTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.elapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return state;
}
export function huntTap(state, itemId) {
  if (!state || state.finished) return { correct: false, ignored: true };
  const item = state.items.find(i => i.id === itemId);
  if (!item || item.found) return { correct: false, ignored: true };
  if (item.kind === 'target') {
    item.found = true;
    state.score += 1;
    state.foundInWave += 1;
    if (state.foundInWave >= state.targets.length) { state.waves += 1; huntDeal(state); return { correct: true, waveComplete: true }; }
    return { correct: true };
  }
  state.elapsedMs += 2000;
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return { correct: false };
}
export function huntSecondsLeft(state) {
  return Math.max(0, Math.ceil(((state?.durationMs || 0) - (state?.elapsedMs || 0)) / 1000));
}

// 18. IMPILA I COLLI — un collo scorre sopra la pila: tocca per
// lasciarlo cadere nel punto giusto. Allineamento perfetto 3
// punti, buono 2, sufficiente 1; fuori pila: una vita in meno.
// 10 lanci o 3 errori. Tetto 30.
export const STACK_DROPS = 10;
export const STACK_MAX_POINTS = 30;
export function createStackGame({ rng = Math.random } = {}) {
  return {
    x: 0, dir: 1, speed: 46, baseX: 50, drops: 0, total: STACK_MAX_POINTS,
    maxDrops: STACK_DROPS, score: 0, lives: ARCADE_START_LIVES, stack: [],
    finished: false, over: null,
    rng: typeof rng === 'function' ? rng : Math.random
  };
}
export function stackTick(state, dtMs) {
  if (!state || state.finished) return state;
  const dt = Math.max(0, Math.min(100, Number(dtMs) || 0));
  state.x += state.dir * state.speed * (dt / 1000);
  if (state.x >= 92) { state.x = 92; state.dir = -1; }
  if (state.x <= 8) { state.x = 8; state.dir = 1; }
  return state;
}
export function stackDrop(state) {
  if (!state || state.finished) return { points: 0, ignored: true };
  const diff = Math.abs(state.x - state.baseX);
  const points = diff <= 3 ? 3 : diff <= 10 ? 2 : diff <= 18 ? 1 : 0;
  state.drops += 1;
  if (points > 0) {
    state.score += points;
    state.stack.push(state.x);
    state.baseX = state.x;
    state.speed += 4;
  } else {
    state.lives -= 1;
    if (state.lives <= 0) { state.lives = 0; state.finished = true; state.over = 'vite'; return { points, diff }; }
  }
  if (state.drops >= state.maxDrops) { state.finished = true; state.over = 'lanci'; }
  return { points, diff };
}

// 19. SPUNTA L'ATTREZZO — gli attrezzi spuntano a sorpresa nelle
// caselle della griglia: tocca in fretta quelli del mestiere,
// lascia stare i distrattori ed evita i pericoli (una vita in
// meno). 45 secondi, 3 vite, 1 punto per attrezzo giusto. Tetto 30.
export const POP_DURATION_MS = 45000;
export const POP_SHOW_MS = 950;
export const POP_MAX_POINTS = 30;
export function createPopGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const state = {
    current: null, gapMs: 0, score: 0, total: POP_MAX_POINTS,
    lives: ARCADE_START_LIVES, elapsedMs: 0, durationMs: POP_DURATION_MS,
    finished: false, over: null, caught: 0,
    pools: { goodLabels: [...new Set((goods || []).map(String).filter(Boolean))], wrongLabels: [...new Set((wrongs || []).map(String).filter(Boolean))] },
    rng: typeof rng === 'function' ? rng : Math.random
  };
  popSpawn(state);
  return state;
}
function popSpawn(state) {
  const rng = state.rng;
  const roll = rng();
  const kind = roll >= 0.82 ? 'danger' : roll >= 0.55 ? 'wrong' : 'good';
  const pool = kind === 'good' ? state.pools.goodLabels : state.pools.wrongLabels;
  state.current = {
    kind,
    label: kind === 'danger' ? ARCADE_DANGERS[Math.floor(rng() * ARCADE_DANGERS.length)] : (pool.length ? pool[Math.floor(rng() * pool.length)] : 'Martello'),
    cell: Math.floor(rng() * 9),
    leftMs: POP_SHOW_MS
  };
}
export function popTick(state, dtMs) {
  if (!state || state.finished) return state;
  const dt = Math.max(0, Number(dtMs) || 0);
  state.elapsedMs += dt;
  if (state.current) {
    state.current.leftMs -= dt;
    if (state.current.leftMs <= 0) { state.current = null; state.gapMs = 220; }
  } else {
    state.gapMs -= dt;
    if (state.gapMs <= 0) popSpawn(state);
  }
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return state;
}
export function popTap(state, cellIndex) {
  if (!state || state.finished || !state.current) return { correct: false, ignored: true };
  if (Number(cellIndex) !== state.current.cell) return { correct: false, ignored: true };
  const kind = state.current.kind;
  state.current = null;
  state.gapMs = 220;
  if (kind === 'good') { state.score += 1; state.caught += 1; return { correct: true }; }
  if (kind === 'danger') {
    state.lives -= 1;
    if (state.lives <= 0) { state.lives = 0; state.finished = true; state.over = 'vite'; }
    return { correct: false, danger: true };
  }
  state.elapsedMs += 2000;
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return { correct: false };
}
export function popSecondsLeft(state) {
  return Math.max(0, Math.ceil(((state?.durationMs || 0) - (state?.elapsedMs || 0)) / 1000));
}

// 20. MEMORIA FLASH — 4 attrezzi si mostrano per 3 secondi, poi si
// nascondono: ritrovali nella griglia da 9. 5 manche: 1 punto per
// attrezzo ritrovato, tocco sbagliato −1 (minimo 0). Tetto 20.
export const FLASH_ROUNDS = 5;
export const FLASH_SHOW_MS = 3000;
export const FLASH_MAX_POINTS = 20;
export function createFlashGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const state = {
    shownSet: [], grid: [], picked: [], phase: 'show', showElapsedMs: 0,
    index: 0, rounds: FLASH_ROUNDS, score: 0, total: FLASH_MAX_POINTS, finished: false,
    pools: { goodLabels: [...new Set((goods || []).map(String).filter(Boolean))], wrongLabels: [...new Set((wrongs || []).map(String).filter(Boolean))] },
    rng: typeof rng === 'function' ? rng : Math.random
  };
  flashDeal(state);
  return state;
}
function flashDeal(state) {
  const rng = state.rng;
  const goods = state.pools.goodLabels.length ? state.pools.goodLabels : ['Martello'];
  const shownPool = [...goods];
  const shown = [];
  while (shown.length < 4 && shownPool.length) shown.push(shownPool.splice(Math.floor(rng() * shownPool.length), 1)[0]);
  while (shown.length < 4) shown.push(goods[0]);
  state.shownSet = shown;
  const others = [...goods.filter(g => !shown.includes(g)), ...state.pools.wrongLabels];
  const grid = [...shown];
  while (grid.length < 9 && others.length) {
    const pick = others.splice(Math.floor(rng() * others.length), 1)[0];
    if (!grid.includes(pick)) grid.push(pick);
  }
  while (grid.length < 9) grid.push(goods[0]);
  for (let i = grid.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [grid[i], grid[j]] = [grid[j], grid[i]]; }
  state.grid = grid;
  state.picked = [];
  state.phase = 'show';
  state.showElapsedMs = 0;
}
export function flashTick(state, dtMs) {
  if (!state || state.finished || state.phase !== 'show') return state;
  state.showElapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.showElapsedMs >= FLASH_SHOW_MS) state.phase = 'pick';
  return state;
}
export function flashTap(state, label) {
  if (!state || state.finished || state.phase !== 'pick') return { correct: false, ignored: true };
  const name = String(label);
  if (state.picked.includes(name)) return { correct: false, ignored: true };
  if (state.shownSet.includes(name)) {
    state.picked.push(name);
    state.score += 1;
    if (state.picked.length >= state.shownSet.length) {
      state.index += 1;
      if (state.index >= state.rounds) state.finished = true; else flashDeal(state);
      return { correct: true, roundComplete: true };
    }
    return { correct: true };
  }
  state.score = Math.max(0, state.score - 1);
  return { correct: false };
}

// 21. COPPIE ATTREZZO–USO — sul tavolo, scoperte, le carte degli
// attrezzi e quelle dei loro usi, mescolate: tocca un attrezzo e
// poi il suo uso giusto. 6 coppie, 2 punti a coppia, 60 secondi.
// Tetto 12.
export const PAIRS_COUNT = 6;
export const PAIRS_DURATION_MS = 60000;
export const PAIRS_MAX_POINTS = 12;
export function createPairsGame({ pairs = [], rng = Math.random } = {}) {
  const rngFn = typeof rng === 'function' ? rng : Math.random;
  const clean = (pairs || []).filter(p => p && p.tool && p.use).slice(0, PAIRS_COUNT);
  const cards = [];
  for (const p of clean) {
    cards.push({ id: `t-${p.tool}`, kind: 'tool', key: p.tool, label: p.tool, matched: false });
    cards.push({ id: `u-${p.tool}`, kind: 'use', key: p.tool, label: p.use, matched: false });
  }
  for (let i = cards.length - 1; i > 0; i--) { const j = Math.floor(rngFn() * (i + 1)); [cards[i], cards[j]] = [cards[j], cards[i]]; }
  return {
    cards, selected: null, found: 0, pairsTotal: clean.length, total: PAIRS_MAX_POINTS,
    score: 0, errors: 0, elapsedMs: 0, durationMs: PAIRS_DURATION_MS,
    finished: clean.length === 0, over: null,
    rng: rngFn
  };
}
export function pairsTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.elapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return state;
}
export function pairsSelect(state, cardId) {
  if (!state || state.finished) return { ignored: true };
  const card = state.cards.find(c => c.id === cardId);
  if (!card || card.matched) return { ignored: true };
  if (!state.selected) { state.selected = cardId; return { selected: true }; }
  if (state.selected === cardId) { state.selected = null; return { deselected: true }; }
  const first = state.cards.find(c => c.id === state.selected);
  state.selected = null;
  if (first && first.kind !== card.kind && first.key === card.key) {
    first.matched = true; card.matched = true;
    state.found += 1; state.score += 2;
    if (state.found >= state.pairsTotal) { state.finished = true; state.over = 'completata'; }
    return { match: true };
  }
  state.errors += 1;
  return { match: false };
}

// 22. È DEL MESTIERE? (vai/non vai) — gli attrezzi scorrono uno
// alla volta: tocca il pulsante SOLO quando l'attrezzo è del
// mestiere scelto. Tocco su attrezzo estraneo: una vita in meno.
// Mazzo fisso: 12 giusti e 8 estranei; punti = giusti presi.
// Tetto 12.
export const GNG_GOOD = 12;
export const GNG_WRONG = 8;
export const GNG_ITEM_MS = 1400;
export const GNG_MAX_POINTS = 12;
export function createGoNoGoGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const rngFn = typeof rng === 'function' ? rng : Math.random;
  const goodLabels = [...new Set((goods || []).map(String).filter(Boolean))];
  const wrongLabels = [...new Set((wrongs || []).map(String).filter(Boolean))].filter(l => !goodLabels.includes(l));
  const deck = [];
  for (let i = 0; i < GNG_GOOD; i++) deck.push({ label: goodLabels.length ? goodLabels[Math.floor(rngFn() * goodLabels.length)] : 'Martello', isGood: true });
  for (let i = 0; i < GNG_WRONG; i++) deck.push({ label: wrongLabels.length ? wrongLabels[Math.floor(rngFn() * wrongLabels.length)] : 'Stetoscopio', isGood: false });
  for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(rngFn() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
  return {
    deck, index: 0, itemElapsedMs: 0, tapped: false,
    score: 0, total: GNG_MAX_POINTS, lives: ARCADE_START_LIVES,
    finished: false, over: null, taken: 0,
    rng: rngFn
  };
}
export function gngCurrent(state) { return state && !state.finished ? state.deck[state.index] || null : null; }
function gngAdvance(state) {
  state.index += 1;
  state.itemElapsedMs = 0;
  state.tapped = false;
  if (state.index >= state.deck.length) { state.finished = true; state.over = 'mazzo'; }
}
export function gngTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.itemElapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.itemElapsedMs >= GNG_ITEM_MS) gngAdvance(state);
  return state;
}
export function gngTap(state) {
  if (!state || state.finished || state.tapped) return { correct: false, ignored: true };
  const item = gngCurrent(state);
  if (!item) return { correct: false, ignored: true };
  state.tapped = true;
  if (item.isGood) {
    state.score += 1; state.taken += 1;
    gngAdvance(state);
    return { correct: true };
  }
  state.lives -= 1;
  if (state.lives <= 0) { state.lives = 0; state.finished = true; state.over = 'vite'; return { correct: false }; }
  gngAdvance(state);
  return { correct: false };
}

// 23. LA FASE MANCANTE — un lavoro del mestiere con una fase
// sostituita da «_____»: scegli la fase giusta tra 3, contro il
// tempo. 6 manche (8 s): fase giusta 2 punti. Tetto 12.
export const MISSING_MAX_POINTS = 12;
export function createMissingPhaseGame({ items = [], rng = Math.random } = {}) {
  return Object.assign(createRoundCore({ items, roundMs: 8000, rng }), { maxPoints: MISSING_MAX_POINTS });
}
export function missingPhaseTick(state, dtMs) { return state?.tick(dtMs); }
export function missingPhaseAnswer(state, optionIndex) {
  if (!state || state.finished) return { correct: false, ignored: true };
  const item = state.current();
  if (!item) return { correct: false, ignored: true };
  const correct = Number(optionIndex) === item.answerIndex;
  if (correct) { state.score += 2; state.hits += 1; } else state.misses += 1;
  state.advance();
  return { correct };
}

// 24. SICUREZZA LAMPO — frasi di sicurezza del mestiere, una alla
// volta con 4 secondi per rispondere Vero o Falso: giusta 1 punto,
// ogni 3 giuste di fila 1 punto bonus. 12 frasi. Tetto 16.
export const SAFETY_DASH_COUNT = 12;
export const SAFETY_DASH_MS = 4000;
export const SAFETY_DASH_MAX_POINTS = 16;
export function createSafetyDashGame({ bank = [], rng = Math.random } = {}) {
  const rngFn = typeof rng === 'function' ? rng : Math.random;
  const items = [...(bank || [])];
  for (let i = items.length - 1; i > 0; i--) { const j = Math.floor(rngFn() * (i + 1)); [items[i], items[j]] = [items[j], items[i]]; }
  return {
    items: items.slice(0, SAFETY_DASH_COUNT), index: 0, total: SAFETY_DASH_MAX_POINTS,
    count: Math.min(SAFETY_DASH_COUNT, items.length), score: 0, streak: 0,
    roundElapsedMs: 0, finished: items.length === 0,
    rng: rngFn,
    current() { return this.items[this.index] || null; }
  };
}
export function safetyDashTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.roundElapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.roundElapsedMs >= SAFETY_DASH_MS) {
    state.streak = 0;
    safetyDashAdvance(state);
  }
  return state;
}
function safetyDashAdvance(state) {
  state.index += 1;
  state.roundElapsedMs = 0;
  if (state.index >= state.count) state.finished = true;
}
export function safetyDashAnswer(state, value) {
  if (!state || state.finished) return { correct: false, ignored: true };
  const item = state.current();
  if (!item) return { correct: false, ignored: true };
  const correct = Boolean(value) === Boolean(item.truth);
  if (correct) {
    state.score += 1;
    state.streak += 1;
    if (state.streak % 3 === 0) state.score += 1;
  } else state.streak = 0;
  safetyDashAdvance(state);
  return { correct };
}
