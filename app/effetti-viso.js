// ---------------------------------------------------------------------
// EFFETTI SUL VISO / MASCHERE (release 1.6.0).
//
// Accessori disegnati SOPRA il viso (occhiali, cappello, orecchie
// da coniglio, barba, corona) nel canvas della traccia video
// filtrata (lo stesso canvas dei filtri colore, src/live.js):
// chi guarda riceve il video GIÀ con la maschera, perché il
// disegno avviene dentro il flusso pubblicato, non sull'anteprima.
//
// RILEVAMENTO DEL VISO — catena onesta, in ordine:
//  1. API FaceDetector del browser (Shape Detection API), se il
//     dispositivo la offre: dà riquadro del viso e, quando ci
//     sono, i punti degli occhi.
//  2. Rilevatore pico.js (MIT, vendored in src/vendor/pico.js)
//     con la sua cascata di Haar (src/assets/facefinder.cascade,
//     ~234 KB): JavaScript puro su un fotogramma ridotto a 320px,
//     funziona anche nella WebView Android dove FaceDetector
//     di solito NON c'è. Dà solo il riquadro del viso.
//  3. Se nessuna delle due strade è disponibile (o il
//     rilevamento è troppo lento), le maschere NON si applicano:
//     restano solo i filtri colore e l'elenco lo dichiara.
//     Nessun accessorio «incollato al centro» spacciato per
//     tracciamento: senza riquadro del viso non si disegna nulla.
//
// Limiti veri (dichiarati anche nel report 1.6.0): il riquadro
// segue il viso fotogramma per fotogramma con rilevamento
// strozzato (ogni ~180 ms) e l'ultima posizione nota in mezzo:
// su movimenti rapidi la maschera può ritardare un poco. Gli
// accessori sono disegni vettoriali ancorati al riquadro (gli
// occhi veri si usano solo se FaceDetector li fornisce).
// ---------------------------------------------------------------------

export const FACE_EFFECTS = [
  { id: 'nessuno', name: 'Nessuna maschera', icon: '🚫' },
  { id: 'occhiali', name: 'Occhiali', icon: '🕶️' },
  { id: 'cappello', name: 'Cappello', icon: '🧢' },
  { id: 'orecchie', name: 'Orecchie da coniglio', icon: '🐰' },
  { id: 'barba', name: 'Barba', icon: '🧔' },
  { id: 'corona', name: 'Corona', icon: '👑' }
];

export function faceEffectById(effectId) {
  return FACE_EFFECTS.find(e => e.id === effectId) || FACE_EFFECTS[0];
}

// Geometria pura degli accessori a partire dal riquadro del
// viso { x, y, width, height } (qualsiasi spazio di coordinate:
// il disegno usa le stesse unità). Ritorna numeri, così i test
// verificano le proporzioni senza un canvas vero.
export function faceEffectGeometry(effectId, face) {
  if (!face || !(face.width > 0) || !(face.height > 0)) return null;
  const { x, y, width: w, height: h } = face;
  switch (effectId) {
    case 'occhiali': {
      // Linea degli occhi: punti rilevati se ci sono, altrimenti
      // la stima classica al 42% del riquadro.
      const eyeY = face.leftEye && face.rightEye
        ? (face.leftEye.y + face.rightEye.y) / 2
        : y + h * 0.42;
      const leftCx = face.leftEye ? face.leftEye.x : x + w * 0.28;
      const rightCx = face.rightEye ? face.rightEye.x : x + w * 0.72;
      return {
        eyeY,
        lensWidth: w * 0.34,
        lensHeight: h * 0.26,
        leftCx,
        rightCx,
        templeY: eyeY - h * 0.02
      };
    }
    case 'cappello':
      return {
        brim: { x: x - w * 0.10, y: y - h * 0.06, width: w * 1.20, height: h * 0.10 },
        crown: { x: x + w * 0.08, y: y - h * 0.38, width: w * 0.84, height: h * 0.34 }
      };
    case 'orecchie':
      return {
        left: { cx: x + w * 0.24, top: y - h * 0.62, width: w * 0.20, height: h * 0.62 },
        right: { cx: x + w * 0.76, top: y - h * 0.62, width: w * 0.20, height: h * 0.62 }
      };
    case 'barba':
      return {
        outer: { x: x + w * 0.06, y: y + h * 0.52, width: w * 0.88, height: h * 0.62 },
        mouth: { cx: x + w * 0.5, cy: y + h * 0.72, rx: w * 0.16, ry: h * 0.07 }
      };
    case 'corona':
      return {
        band: { x: x + w * 0.04, y: y - h * 0.10, width: w * 0.92, height: h * 0.12 },
        top: y - h * 0.34,
        base: y + h * 0.02
      };
    default:
      return null;
  }
}

// Disegno dell'accessorio sul contesto 2D. Con un contesto finto
// (test) registra le chiamate senza esplodere: ogni primitiva è
// protetta dalla presenza del metodo.
export function drawFaceEffect(ctx, effectId, face) {
  const g = faceEffectGeometry(effectId, face);
  if (!ctx || !g) return false;
  const call = (name, ...args) => { if (typeof ctx[name] === 'function') ctx[name](...args); };
  const ellipse = (cx, cy, rx, ry) => {
    if (typeof ctx.ellipse === 'function') ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    else if (typeof ctx.arc === 'function') ctx.arc(cx, cy, Math.max(rx, ry), 0, Math.PI * 2);
  };
  try {
    if (effectId === 'occhiali') {
      call('save');
      ctx.fillStyle = 'rgba(56,189,248,0.35)';
      ctx.strokeStyle = '#111827';
      ctx.lineWidth = Math.max(2, face.width * 0.02);
      for (const cx of [g.leftCx, g.rightCx]) {
        call('beginPath');
        if (typeof ctx.roundRect === 'function') ctx.roundRect(cx - g.lensWidth / 2, g.eyeY - g.lensHeight / 2, g.lensWidth, g.lensHeight, g.lensHeight * 0.3);
        else call('rect', cx - g.lensWidth / 2, g.eyeY - g.lensHeight / 2, g.lensWidth, g.lensHeight);
        call('fill');
        call('stroke');
      }
      call('beginPath');
      call('moveTo', g.leftCx + g.lensWidth / 2, g.eyeY);
      call('lineTo', g.rightCx - g.lensWidth / 2, g.eyeY);
      call('moveTo', g.leftCx - g.lensWidth / 2, g.templeY);
      call('lineTo', face.x, g.templeY);
      call('moveTo', g.rightCx + g.lensWidth / 2, g.templeY);
      call('lineTo', face.x + face.width, g.templeY);
      call('stroke');
      call('restore');
      return true;
    }
    if (effectId === 'cappello') {
      call('save');
      ctx.fillStyle = '#2563eb';
      call('beginPath');
      if (typeof ctx.roundRect === 'function') ctx.roundRect(g.crown.x, g.crown.y, g.crown.width, g.crown.height, g.crown.height * 0.4);
      else call('rect', g.crown.x, g.crown.y, g.crown.width, g.crown.height);
      call('fill');
      ctx.fillStyle = '#1e40af';
      call('beginPath');
      ellipse(g.brim.x + g.brim.width / 2, g.brim.y + g.brim.height / 2, g.brim.width / 2, g.brim.height);
      call('fill');
      call('restore');
      return true;
    }
    if (effectId === 'orecchie') {
      call('save');
      for (const ear of [g.left, g.right]) {
        ctx.fillStyle = '#f8fafc';
        call('beginPath');
        ellipse(ear.cx, ear.top + ear.height / 2, ear.width / 2, ear.height / 2);
        call('fill');
        ctx.fillStyle = '#f9a8d4';
        call('beginPath');
        ellipse(ear.cx, ear.top + ear.height / 2, ear.width / 4, ear.height / 3);
        call('fill');
      }
      call('restore');
      return true;
    }
    if (effectId === 'barba') {
      call('save');
      ctx.fillStyle = '#6b4423';
      call('beginPath');
      ellipse(g.outer.x + g.outer.width / 2, g.outer.y + g.outer.height / 2, g.outer.width / 2, g.outer.height / 2);
      // Foro per la bocca: secondo sottopercorso in evenodd.
      ellipse(g.mouth.cx, g.mouth.cy, g.mouth.rx, g.mouth.ry);
      if (typeof ctx.fill === 'function') ctx.fill('evenodd');
      call('restore');
      return true;
    }
    if (effectId === 'corona') {
      call('save');
      const left = g.band.x;
      const right = g.band.x + g.band.width;
      const peaks = 5;
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = '#b45309';
      call('beginPath');
      call('moveTo', left, g.base);
      for (let i = 0; i < peaks; i += 1) {
        const px = left + (g.band.width / peaks) * (i + 0.5);
        call('lineTo', px, g.top);
        call('lineTo', left + (g.band.width / peaks) * (i + 1), g.base);
      }
      call('closePath');
      call('fill');
      call('stroke');
      ctx.fillStyle = '#dc2626';
      call('beginPath');
      ellipse(left + g.band.width / 2, (g.top + g.base) / 2, face.width * 0.05, face.width * 0.05);
      call('fill');
      call('restore');
      return true;
    }
  } catch { return false; }
  return false;
}

// ---------------------------------------------------------------------
// Rilevamento: FaceDetector del browser oppure pico.js vendored.
// ---------------------------------------------------------------------

export function faceTrackingKind(env = globalThis) {
  if (env && typeof env.FaceDetector === 'function') return 'facedetector';
  if (env && env.pico && typeof env.pico.run_cascade === 'function' && typeof env.pico.unpack_cascade === 'function') return 'pico';
  return 'none';
}

export function isFaceTrackingSupported(env = globalThis) {
  return faceTrackingKind(env) !== 'none';
}

const PICO_SCAN_WIDTH = 320;
export const PICO_MIN_QUALITY = 50;

// Crea il rilevatore concreto. detect(video) ritorna il riquadro
// { x, y, width, height, leftEye?, rightEye? } nelle coordinate
// intrinseche del video, o null. Per pico la cascata si carica
// una sola volta (fetch dell'asset locale); se il caricamento
// fallisce, detect segnala l'errore e il tracker dichiara
// «non-disponibile» invece di fingere.
export function createFaceDetector(env = globalThis, options = {}) {
  const kind = faceTrackingKind(env);
  if (kind === 'none') return null;
  if (kind === 'facedetector') {
    let detector = null;
    return {
      kind,
      async detect(video) {
        if (!detector) detector = new env.FaceDetector({ fastMode: true, maxDetectedFaces: 1 });
        const faces = await detector.detect(video);
        const found = Array.isArray(faces) ? faces[0] : null;
        if (!found || !found.boundingBox) return null;
        const box = found.boundingBox;
        const face = { x: box.x, y: box.y, width: box.width, height: box.height };
        const landmarks = Array.isArray(found.landmarks) ? found.landmarks : [];
        const eyes = landmarks.filter(l => l && l.type === 'eye' && Array.isArray(l.locations) && l.locations[0]);
        const midX = box.x + box.width / 2;
        const leftEye = eyes.find(l => l.locations[0].x < midX);
        const rightEye = eyes.find(l => l.locations[0].x >= midX);
        if (leftEye) face.leftEye = { x: leftEye.locations[0].x, y: leftEye.locations[0].y };
        if (rightEye) face.rightEye = { x: rightEye.locations[0].x, y: rightEye.locations[0].y };
        return face;
      }
    };
  }
  // pico.js: scansione su canvas ridotto, fotogramma in scala di
  // grigi, cascata Haar; il riquadro torna nelle coordinate
  // intrinseche del video.
  const pico = env.pico;
  const doc = env.document;
  let cascadePromise = null;
  let scanCanvas = null;
  const loadCascade = () => {
    if (!cascadePromise) {
      const url = options.cascadeUrl || 'assets/facefinder.cascade';
      const doFetch = options.fetchImpl || ((...args) => env.fetch(...args));
      cascadePromise = Promise.resolve()
        .then(() => doFetch(url))
        .then(response => {
          if (!response || (typeof response.ok === 'boolean' && !response.ok)) throw new Error('cascata-non-trovata');
          return response.arrayBuffer();
        })
        .then(buffer => pico.unpack_cascade(new Int8Array(buffer)));
    }
    return cascadePromise;
  };
  return {
    kind,
    async detect(video) {
      if (!doc || typeof doc.createElement !== 'function') return null;
      const vw = Number(video?.videoWidth) || 0;
      const vh = Number(video?.videoHeight) || 0;
      if (!vw || !vh) return null;
      const classify = await loadCascade();
      if (!scanCanvas) scanCanvas = doc.createElement('canvas');
      const scale = PICO_SCAN_WIDTH / vw;
      scanCanvas.width = PICO_SCAN_WIDTH;
      scanCanvas.height = Math.max(1, Math.round(vh * scale));
      const ctx = scanCanvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return null;
      ctx.drawImage(video, 0, 0, scanCanvas.width, scanCanvas.height);
      const rgba = ctx.getImageData(0, 0, scanCanvas.width, scanCanvas.height).data;
      const gray = new Uint8Array(scanCanvas.width * scanCanvas.height);
      for (let i = 0, j = 0; i < rgba.length; i += 4, j += 1) {
        gray[j] = (rgba[i] * 4899 + rgba[i + 1] * 9617 + rgba[i + 2] * 1868 + 8192) >> 14;
      }
      const image = { pixels: gray, nrows: scanCanvas.height, ncols: scanCanvas.width, ldim: scanCanvas.width };
      const params = { shiftfactor: 0.1, minsize: Math.round(scanCanvas.height * 0.15), maxsize: scanCanvas.height, scalefactor: 1.1 };
      let dets = pico.run_cascade(image, classify, params) || [];
      dets = pico.cluster_detections(dets, 0.2) || [];
      const best = dets.filter(d => d[3] > PICO_MIN_QUALITY).sort((a, b) => b[3] - a[3])[0];
      if (!best) return null;
      const [row, col, size] = best;
      const inv = 1 / scale;
      return {
        x: (col - size / 2) * inv,
        y: (row - size / 2) * inv,
        width: size * inv,
        height: size * inv
      };
    }
  };
}

// Tracker strozzato: il disegno chiama sample() a ogni
// fotogramma; il rilevamento parte al massimo ogni intervalMs e
// mai in parallelo. Se il rilevamento è stabilmente lento
// (durata media oltre slowMs), lo stato diventa «lento» e il
// pittore smette di disegnare: degradazione dichiarata, non
// maschere a scatti spacciate per buone.
export function createFaceTracker({ detect, now = () => Date.now(), intervalMs = 180, slowMs = 150, slowStreakLimit = 3 } = {}) {
  let lastFace = null;
  let lastRunAt = -Infinity;
  let running = false;
  let hasRun = false;
  let slowStreak = 0;
  let failed = false;
  return {
    sample(video) {
      if (typeof detect !== 'function' || failed) return;
      const at = now();
      if (running || at - lastRunAt < intervalMs) return;
      running = true;
      lastRunAt = at;
      Promise.resolve()
        .then(() => detect(video))
        .then(face => {
          const duration = now() - at;
          hasRun = true;
          if (duration > slowMs) slowStreak += 1; else slowStreak = 0;
          if (face) lastFace = face;
        })
        .catch(() => { failed = true; })
        .finally(() => { running = false; });
    },
    face() { return lastFace; },
    status() {
      if (typeof detect !== 'function' || failed) return 'non-disponibile';
      if (slowStreak >= slowStreakLimit) return 'lento';
      if (!hasRun) return 'in-attesa';
      return 'ok';
    }
  };
}

// Pittore per il canvas del flusso: ridisegna l'accessorio
// sull'ultima posizione nota del viso, mappando le coordinate
// intrinseche del video su quelle del canvas. Ritorna lo stato
// del tracker, così chi chiama può dichiararlo.
export function createFaceOverlayPainter({ effectId, tracker } = {}) {
  const effect = faceEffectById(effectId);
  return function faceOverlayPainter(ctx, video, canvasWidth, canvasHeight) {
    if (!ctx || !tracker || effect.id === 'nessuno') return 'off';
    tracker.sample(video);
    const status = tracker.status();
    if (status === 'lento' || status === 'non-disponibile') return status;
    const face = tracker.face();
    const vw = Number(video?.videoWidth) || 0;
    const vh = Number(video?.videoHeight) || 0;
    if (!face || !vw || !vh) return 'in-attesa';
    const sx = canvasWidth / vw;
    const sy = canvasHeight / vh;
    const scaled = {
      x: face.x * sx,
      y: face.y * sy,
      width: face.width * sx,
      height: face.height * sy,
      leftEye: face.leftEye ? { x: face.leftEye.x * sx, y: face.leftEye.y * sy } : null,
      rightEye: face.rightEye ? { x: face.rightEye.x * sx, y: face.rightEye.y * sy } : null
    };
    return drawFaceEffect(ctx, effect.id, scaled) ? 'ok' : status;
  };
}
