// Mani Libere — cuore logico (release «Mani Libere», voluta da
// Ivan il 2027-01-02): riconoscitore dei gesti e dei comandi
// vocali che comandano il rullo Video senza toccare lo schermo.
// Questo file è LOGICA PURA: niente DOM, niente fotocamera,
// niente rete. Riceve campioni già pronti (punti della mano da
// 21 posizioni, punti del viso da 468 posizioni, testi dalla
// voce) e risponde con un comando o con null. Per questo i test
// in test/mani-libere.test.js lo provano con sequenze finte,
// senza telefono e senza fotocamera vera.
// I comandi possibili sono quattro, gli stessi per gesti e
// voce: 'next' (video dopo), 'prev' (video prima),
// 'toggle-play' (pausa o riprendi), 'like' (mi piace).
// Le soglie sono deliberate: un gesto deve essere netto e
// voluto, i movimenti normali di chi guarda il telefono non
// devono far partire niente.

const ML_DEFAULTS = {
  // Scorrimento della mano (su = video dopo, giù = video prima):
  // almeno il 22% dell'altezza del quadro entro 450 ms, con
  // spostamento laterale contenuto (il gesto deve essere
  // soprattutto verticale), e pausa di 900 ms dopo un gesto
  // riuscito prima di accettarne un altro.
  swipeMinDistance: 0.22,
  swipeMaxDurationMs: 450,
  swipeMaxHorizontalRatio: 0.6,
  swipeCooldownMs: 900,
  // Palmo aperto: tenuto fermo (spostamento sotto il 3,5% del
  // quadro) per almeno 900 ms fa partire pausa/riprendi una
  // sola volta; per ripeterlo la mano deve chiudersi o sparire
  // per almeno 200 ms.
  palmHoldMs: 900,
  palmStillDistance: 0.035,
  palmReleaseMs: 200,
  // Battito di ciglia: rapporto di apertura dell'occhio (EAR)
  // sotto 0,21 = occhio chiuso. Un battito valido dura da 60 a
  // 450 ms; due battiti con il secondo che finisce entro
  // 850 ms dalla fine del primo valgono un «mi piace», con
  // pausa di 1200 ms prima del prossimo.
  blinkEarThreshold: 0.21,
  blinkMinMs: 60,
  blinkMaxMs: 450,
  doubleBlinkWindowMs: 850,
  likeCooldownMs: 1200
};

// Indici degli occhi nei 468 punti del viso MediaPipe: per
// ciascun occhio [angolo esterno, palpebra alta 1, palpebra
// alta 2, angolo interno, palpebra bassa 1, palpebra bassa 2].
const ML_LEFT_EYE = [33, 160, 158, 133, 153, 144];
const ML_RIGHT_EYE = [362, 385, 387, 263, 373, 380];

function mlDist2d(a, b) {
  if (!a || !b) return 0;
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}

function mlEarForEye(landmarks, idx) {
  const p1 = landmarks[idx[0]];
  const p2 = landmarks[idx[1]];
  const p3 = landmarks[idx[2]];
  const p4 = landmarks[idx[3]];
  const p5 = landmarks[idx[4]];
  const p6 = landmarks[idx[5]];
  const width = mlDist2d(p1, p4);
  if (!width) return 1;
  return (mlDist2d(p2, p6) + mlDist2d(p3, p5)) / (2 * width);
}

// Apertura media dei due occhi: circa 0,28-0,32 a occhi
// aperti, circa 0,10-0,15 a occhi chiusi.
export function maniLibereEyeAspectRatio(landmarks) {
  if (!landmarks || landmarks.length < 468) return 1;
  return (mlEarForEye(landmarks, ML_LEFT_EYE) + mlEarForEye(landmarks, ML_RIGHT_EYE)) / 2;
}

// Palmo aperto: le quattro dita (indice, medio, anulare,
// mignolo) sono distese quando la punta è più lontana dal
// polso della nocca intermedia, con un margine del 15%.
function mlIsOpenPalm(landmarks) {
  const wrist = landmarks[0];
  const fingers = [[8, 6], [12, 10], [16, 14], [20, 18]];
  let extended = 0;
  for (const [tip, pip] of fingers) {
    if (mlDist2d(landmarks[tip], wrist) > mlDist2d(landmarks[pip], wrist) * 1.15) extended += 1;
  }
  return extended >= 4;
}

export class ManiLibereClassifier {
  constructor(options = {}) {
    this.cfg = { ...ML_DEFAULTS, ...options };
    this.reset();
  }

  reset() {
    this.trail = [];
    this.lastSwipeAt = -Infinity;
    this.palmSince = null;
    this.palmAnchor = null;
    this.palmLatched = false;
    this.palmAbsentSince = null;
    this.eyesClosed = false;
    this.closeStartedAt = null;
    this.lastBlinkAt = null;
    this.lastLikeAt = -Infinity;
  }

  mlNotePalmAbsent(now) {
    this.palmSince = null;
    this.palmAnchor = null;
    if (!this.palmLatched) return;
    if (this.palmAbsentSince === null) { this.palmAbsentSince = now; return; }
    if (now - this.palmAbsentSince >= this.cfg.palmReleaseMs) {
      this.palmLatched = false;
      this.palmAbsentSince = null;
    }
  }

  mlUpdatePalm(landmarks, now) {
    if (!mlIsOpenPalm(landmarks)) { this.mlNotePalmAbsent(now); return null; }
    this.palmAbsentSince = null;
    if (this.palmLatched) return null;
    const wrist = landmarks[0];
    if (this.palmSince === null || !this.palmAnchor) {
      this.palmSince = now;
      this.palmAnchor = { x: wrist.x, y: wrist.y };
      return null;
    }
    const moved = mlDist2d(wrist, this.palmAnchor);
    if (moved > this.cfg.palmStillDistance) {
      this.palmSince = now;
      this.palmAnchor = { x: wrist.x, y: wrist.y };
      return null;
    }
    if (now - this.palmSince >= this.cfg.palmHoldMs) {
      this.palmLatched = true;
      this.palmSince = null;
      this.palmAnchor = null;
      return 'toggle-play';
    }
    return null;
  }

  // Campione della mano: 21 punti {x, y} o null se la mano
  // non si vede. Ritorna un comando o null.
  pushHand(landmarks, now) {
    if (!landmarks || landmarks.length < 21) {
      this.trail = [];
      this.mlNotePalmAbsent(now);
      return null;
    }
    const palmCommand = this.mlUpdatePalm(landmarks, now);
    if (palmCommand) return palmCommand;
    const wrist = landmarks[0];
    this.trail.push({ x: wrist.x, y: wrist.y, t: now });
    while (this.trail.length && now - this.trail[0].t > this.cfg.swipeMaxDurationMs) this.trail.shift();
    if (now - this.lastSwipeAt < this.cfg.swipeCooldownMs) return null;
    if (this.trail.length >= 3) {
      const first = this.trail[0];
      const dy = wrist.y - first.y;
      const dx = wrist.x - first.x;
      if (Math.abs(dy) >= this.cfg.swipeMinDistance
        && Math.abs(dx) <= Math.abs(dy) * this.cfg.swipeMaxHorizontalRatio) {
        this.lastSwipeAt = now;
        this.trail = [];
        return dy < 0 ? 'next' : 'prev';
      }
    }
    return null;
  }

  // Campione del viso: 468 punti {x, y} o null se il viso non
  // si vede. Ritorna 'like' a un doppio battito di ciglia
  // valido, altrimenti null.
  pushFace(landmarks, now) {
    if (!landmarks || landmarks.length < 468) {
      this.eyesClosed = false;
      this.closeStartedAt = null;
      return null;
    }
    const ear = maniLibereEyeAspectRatio(landmarks);
    const closed = ear < this.cfg.blinkEarThreshold;
    if (closed && !this.eyesClosed) {
      this.eyesClosed = true;
      this.closeStartedAt = now;
      return null;
    }
    if (!closed && this.eyesClosed) {
      this.eyesClosed = false;
      const duration = now - (this.closeStartedAt ?? now);
      this.closeStartedAt = null;
      if (duration < this.cfg.blinkMinMs || duration > this.cfg.blinkMaxMs) {
        this.lastBlinkAt = null;
        return null;
      }
      if (this.lastBlinkAt !== null
        && now - this.lastBlinkAt <= this.cfg.doubleBlinkWindowMs
        && now - this.lastLikeAt >= this.cfg.likeCooldownMs) {
        this.lastBlinkAt = null;
        this.lastLikeAt = now;
        return 'like';
      }
      this.lastBlinkAt = now;
      return null;
    }
    return null;
  }
}

// --- Comandi vocali ------------------------------------------------
// Vocabolario fisso e piccolo, in italiano, voluto da Ivan:
// «dopo» o «vai su» = video dopo; «prima» o «vai giù» = video
// prima; «pausa» o «stop» = pausa/riprendi; «mi piace» =
// mi piace. Il confronto è sull'intera frase detta, dopo la
// pulizia: una frase lunga o diversa non fa partire niente,
// così l'audio dei video e le voci in giro non possono dare
// comandi per sbaglio. Sotto la soglia di sicurezza del
// riconoscimento (quando il sistema la fornisce) il testo
// viene scartato.

export const MANI_LIBERE_VOICE_MIN_CONFIDENCE = 0.5;

const ML_VOICE_COMMANDS = new Map([
  ['dopo', 'next'],
  ['vai su', 'next'],
  ['prima', 'prev'],
  ['vai giu', 'prev'],
  ['pausa', 'toggle-play'],
  ['stop', 'toggle-play'],
  ['mi piace', 'like']
]);

// Pulizia del testo riconosciuto: minuscole, accenti tolti
// («giù» e «giu» valgono uguale), punteggiatura via, spazi
// singoli.
export function maniLibereNormalizeTranscript(text) {
  if (typeof text !== 'string') return '';
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function matchManiLibereVoiceCommand(transcript, confidence) {
  if (typeof confidence === 'number' && confidence > 0 && confidence < MANI_LIBERE_VOICE_MIN_CONFIDENCE) return null;
  const clean = maniLibereNormalizeTranscript(transcript);
  if (!clean) return null;
  if (clean.split(' ').length > 3) return null;
  return ML_VOICE_COMMANDS.get(clean) ?? null;
}
