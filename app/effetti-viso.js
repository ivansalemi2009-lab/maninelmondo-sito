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
// Rifacimento qualità (1.7.1, estensione del punto 5): oltre
// alle misure classiche, ogni geometria porta il CENTRO del
// viso e l'ANGOLO della linea degli occhi (dai punti rilevati,
// 0 se mancano): il disegno ruota con la testa invece di
// restare incollato orizzontale, e gli accessori si compongono
// in più strati (forme curve, gradienti, riflessi) ancorati a
// occhi, fronte e mento stimati sulle proporzioni del viso.
export function faceEffectGeometry(effectId, face) {
  if (!face || !(face.width > 0) || !(face.height > 0)) return null;
  const { x, y, width: w, height: h } = face;
  const center = { x: x + w / 2, y: y + h / 2 };
  const angle = face.leftEye && face.rightEye
    ? Math.atan2(face.rightEye.y - face.leftEye.y, face.rightEye.x - face.leftEye.x)
    : 0;
  // Linea degli occhi e loro centri (veri o stimati): la base
  // di ancoraggio di occhiali e, indirettamente, di tutto ciò
  // che sta sopra (fronte a +0.30h sopra gli occhi circa).
  const eyeY = face.leftEye && face.rightEye
    ? (face.leftEye.y + face.rightEye.y) / 2
    : y + h * 0.42;
  const leftEyeX = face.leftEye ? face.leftEye.x : x + w * 0.28;
  const rightEyeX = face.rightEye ? face.rightEye.x : x + w * 0.72;
  switch (effectId) {
    case 'occhiali': {
      return {
        center, angle, eyeY,
        lensWidth: w * 0.34,
        lensHeight: h * 0.26,
        leftCx: leftEyeX,
        rightCx: rightEyeX,
        templeY: eyeY - h * 0.02,
        // Ponte sul naso (tra le lenti, un pelo sotto la linea
        // degli occhi) e riflesso diagonale sulle lenti.
        bridgeY: eyeY + h * 0.015,
        frameWidth: Math.max(2.5, w * 0.028)
      };
    }
    case 'cappello':
      return {
        center, angle,
        brim: { x: x - w * 0.10, y: y - h * 0.06, width: w * 1.20, height: h * 0.10 },
        crown: { x: x + w * 0.08, y: y - h * 0.38, width: w * 0.84, height: h * 0.34 },
        // Bottone in cima e linea della visiera davanti: il
        // cappello si disegna come calotta + visiera curva, non
        // come due rettangoli.
        button: { cx: x + w * 0.5, cy: y - h * 0.375, r: w * 0.045 },
        visor: { cx: x + w * 0.5, cy: y - h * 0.015, rx: w * 0.52, ry: h * 0.075 }
      };
    case 'orecchie':
      return {
        center, angle,
        left: { cx: x + w * 0.24, top: y - h * 0.62, width: w * 0.20, height: h * 0.62, tilt: -0.16 },
        right: { cx: x + w * 0.76, top: y - h * 0.62, width: w * 0.20, height: h * 0.62, tilt: 0.16 },
        // Cerchietto che attraversa la testa tra le orecchie.
        band: { cx: x + w * 0.5, cy: y + h * 0.02, rx: w * 0.40, ry: h * 0.16 }
      };
    case 'barba':
      return {
        center, angle,
        outer: { x: x + w * 0.06, y: y + h * 0.52, width: w * 0.88, height: h * 0.62 },
        mouth: { cx: x + w * 0.5, cy: y + h * 0.72, rx: w * 0.16, ry: h * 0.07 },
        // Mento e baffi: la barba segue la mandibola (in basso
        // al centro) e i baffi stanno sopra la bocca.
        chin: { cx: x + w * 0.5, cy: y + h * 1.06 },
        mustache: { cy: y + h * 0.665, rx: w * 0.13, ry: h * 0.045, gap: w * 0.02 }
      };
    case 'corona':
      return {
        center, angle,
        band: { x: x + w * 0.04, y: y - h * 0.10, width: w * 0.92, height: h * 0.12 },
        top: y - h * 0.34,
        base: y + h * 0.02,
        peaks: 5,
        gemR: w * 0.042
      };
    default:
      return null;
  }
}

// Disegno dell'accessorio sul contesto 2D — RIFACIMENTO
// QUALITÀ (1.7.1, estensione del punto 5, giudizio di Gaia:
// «brutti, disegni approssimativi»). Ogni accessorio è composto
// in più strati con forme curve, gradienti, ombre e riflessi,
// ancorato alla geometria (centro + angolo della linea degli
// occhi): il disegno RUOTA con la testa. Con un contesto finto
// (test) registra le chiamate senza esplodere: ogni primitiva
// è protetta dalla presenza del metodo e i gradienti ripiegano
// su colori pieni dove createLinearGradient non c'è.
//
// PASSATA REALISMO (1.7.2, precisazione di Gaia: resa come
// Facebook/Instagram): ombra portata morbida sotto ogni
// accessorio (l'oggetto «poggia» sul viso), doppi riflessi
// sulle lenti, cuciture e luci sul cappello, bordo peloso sulle
// orecchie, trama di peli a due toni con fili chiari nella
// barba, banda e rivetti nella corona. LIMITE ONESTO: questo è
// disegno vettoriale 2D ancorato a un riquadro del viso con
// pochi punti (non una maglia 3D del volto con texture e luci
// come gli AR di Facebook/Instagram): la resa è la massima
// ottenibile con questa tecnologia, non è fotografia.
export function drawFaceEffect(ctx, effectId, face) {
  const g = faceEffectGeometry(effectId, face);
  if (!ctx || !g) return false;
  const call = (name, ...args) => { if (typeof ctx[name] === 'function') ctx[name](...args); };
  const softShadow = blur => { ctx.shadowColor = 'rgba(0,0,0,0.28)'; ctx.shadowBlur = blur; ctx.shadowOffsetY = Math.max(1, blur * 0.3); };
  const noShadow = () => { ctx.shadowColor = 'rgba(0,0,0,0)'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; };
  const ellipse = (cx, cy, rx, ry, rotation = 0) => {
    if (typeof ctx.ellipse === 'function') ctx.ellipse(cx, cy, rx, ry, rotation, 0, Math.PI * 2);
    else if (typeof ctx.arc === 'function') ctx.arc(cx, cy, Math.max(rx, ry), 0, Math.PI * 2);
  };
  const gradient = (x0, y0, x1, y1, stops, fallback) => {
    if (typeof ctx.createLinearGradient === 'function') {
      try {
        const grad = ctx.createLinearGradient(x0, y0, x1, y1);
        for (const [offset, color] of stops) grad.addColorStop(offset, color);
        return grad;
      } catch { /* gradiente rifiutato: colore pieno */ }
    }
    return fallback;
  };
  const w = face.width;
  const h = face.height;
  try {
    call('save');
    // Rotazione con la testa: si disegna attorno al centro del
    // viso ruotato dell'angolo della linea degli occhi.
    if (g.angle && typeof ctx.translate === 'function' && typeof ctx.rotate === 'function') {
      ctx.translate(g.center.x, g.center.y);
      ctx.rotate(g.angle);
      ctx.translate(-g.center.x, -g.center.y);
    }
    if (effectId === 'occhiali') {
      // Occhiali da sole: montatura spessa scura, lenti con
      // gradiente (più scure in alto) e riflesso diagonale.
      const lw = g.lensWidth;
      const lh = g.lensHeight;
      ctx.lineWidth = g.frameWidth;
      ctx.strokeStyle = '#0b0f14';
      for (const cx of [g.leftCx, g.rightCx]) {
        const lx = cx - lw / 2;
        const ly = g.eyeY - lh / 2;
        ctx.fillStyle = gradient(lx, ly, lx, ly + lh, [[0, 'rgba(10,14,20,0.94)'], [0.55, 'rgba(31,41,55,0.88)'], [1, 'rgba(75,85,99,0.82)']], 'rgba(17,24,39,0.9)');
        softShadow(w * 0.015);
        call('beginPath');
        if (typeof ctx.roundRect === 'function') ctx.roundRect(lx, ly, lw, lh, lh * 0.42);
        else call('rect', lx, ly, lw, lh);
        call('fill');
        call('stroke');
        noShadow();
        // Riflesso: striscia chiara diagonale sulla lente.
        ctx.fillStyle = 'rgba(255,255,255,0.20)';
        call('beginPath');
        call('moveTo', lx + lw * 0.18, ly + lh * 0.86);
        call('lineTo', lx + lw * 0.52, ly + lh * 0.10);
        call('lineTo', lx + lw * 0.70, ly + lh * 0.10);
        call('lineTo', lx + lw * 0.36, ly + lh * 0.86);
        call('closePath');
        call('fill');
        // Secondo riflesso, più sottile e debole (1.7.2): le
        // lenti vere ne hanno sempre due, è ciò che le fa
        // sembrare vetro e non plastica nera.
        ctx.fillStyle = 'rgba(255,255,255,0.10)';
        call('beginPath');
        call('moveTo', lx + lw * 0.58, ly + lh * 0.88);
        call('lineTo', lx + lw * 0.86, ly + lh * 0.16);
        call('lineTo', lx + lw * 0.93, ly + lh * 0.16);
        call('lineTo', lx + lw * 0.65, ly + lh * 0.88);
        call('closePath');
        call('fill');
        // Luce sul bordo alto della montatura.
        ctx.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx.lineWidth = Math.max(1, g.frameWidth * 0.35);
        call('beginPath');
        call('moveTo', lx + lw * 0.14, ly + lh * 0.10);
        call('lineTo', lx + lw * 0.86, ly + lh * 0.10);
        call('stroke');
        ctx.strokeStyle = '#0b0f14';
        ctx.lineWidth = g.frameWidth;
      }
      // Ponte e aste verso i lati del viso.
      ctx.lineWidth = g.frameWidth * 0.9;
      call('beginPath');
      call('moveTo', g.leftCx + lw / 2, g.bridgeY);
      if (typeof ctx.quadraticCurveTo === 'function') ctx.quadraticCurveTo((g.leftCx + g.rightCx) / 2, g.bridgeY - h * 0.03, g.rightCx - lw / 2, g.bridgeY);
      else call('lineTo', g.rightCx - lw / 2, g.bridgeY);
      call('moveTo', g.leftCx - lw / 2, g.templeY);
      call('lineTo', face.x - w * 0.02, g.templeY - h * 0.01);
      call('moveTo', g.rightCx + lw / 2, g.templeY);
      call('lineTo', face.x + w * 1.02, g.templeY - h * 0.01);
      call('stroke');
      call('restore');
      return true;
    }
    if (effectId === 'cappello') {
      // Cappellino: calotta a cupola con gradiente e cuciture,
      // bottone in cima, visiera curva davanti con ombra sulla
      // fronte.
      const { crown, visor, button } = g;
      ctx.fillStyle = gradient(crown.x, crown.y, crown.x, crown.y + crown.height, [[0, '#3b82f6'], [0.6, '#2563eb'], [1, '#1d4ed8']], '#2563eb');
      softShadow(w * 0.02);
      call('beginPath');
      call('moveTo', crown.x, crown.y + crown.height);
      if (typeof ctx.quadraticCurveTo === 'function') {
        ctx.quadraticCurveTo(crown.x, crown.y - crown.height * 0.18, crown.x + crown.width / 2, crown.y);
        ctx.quadraticCurveTo(crown.x + crown.width, crown.y - crown.height * 0.18, crown.x + crown.width, crown.y + crown.height);
      } else {
        call('lineTo', crown.x + crown.width, crown.y + crown.height);
      }
      call('closePath');
      call('fill');
      noShadow();
      // Luce morbida sulla calotta (1.7.2): il tessuto prende
      // luce da un lato, non è un colore piatto.
      ctx.fillStyle = 'rgba(255,255,255,0.13)';
      call('beginPath');
      ellipse(crown.x + crown.width * 0.34, crown.y + crown.height * 0.30, crown.width * 0.20, crown.height * 0.30);
      call('fill');
      // Cuciture della calotta (due archi chiari).
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = Math.max(1.2, w * 0.008);
      for (const t of [0.30, 0.70]) {
        call('beginPath');
        call('moveTo', crown.x + crown.width * t, crown.y + crown.height);
        if (typeof ctx.quadraticCurveTo === 'function') ctx.quadraticCurveTo(crown.x + crown.width * t, crown.y + crown.height * 0.3, button.cx, button.cy + button.r * 0.6);
        call('stroke');
      }
      // Bottone.
      ctx.fillStyle = '#1e40af';
      call('beginPath');
      ellipse(button.cx, button.cy, button.r, button.r * 0.8);
      call('fill');
      // Ombra della visiera sulla fronte.
      ctx.fillStyle = 'rgba(15,23,42,0.20)';
      call('beginPath');
      ellipse(visor.cx, visor.cy + visor.ry * 0.55, visor.rx * 0.98, visor.ry * 0.8);
      call('fill');
      // Visiera curva.
      ctx.fillStyle = gradient(visor.cx, visor.cy - visor.ry, visor.cx, visor.cy + visor.ry, [[0, '#1e40af'], [1, '#172f6b']], '#1e40af');
      call('beginPath');
      ellipse(visor.cx, visor.cy, visor.rx, visor.ry);
      call('fill');
      // Cucitura della visiera (1.7.2): arco tratteggiato che
      // segue il bordo, come nei cappellini veri.
      ctx.strokeStyle = 'rgba(255,255,255,0.4)';
      ctx.lineWidth = Math.max(1, w * 0.005);
      call('setLineDash', [Math.max(2, w * 0.012), Math.max(2, w * 0.009)]);
      call('beginPath');
      ellipse(visor.cx, visor.cy, visor.rx * 0.86, visor.ry * 0.72);
      call('stroke');
      call('setLineDash', []);
      call('restore');
      return true;
    }
    if (effectId === 'orecchie') {
      // Orecchie da coniglio: cerchietto sulla testa, orecchie
      // inclinate verso fuori, esterno bianco con bordo morbido
      // e interno rosa con gradiente.
      ctx.strokeStyle = '#7c5cbf';
      ctx.lineWidth = Math.max(2, w * 0.02);
      call('beginPath');
      ellipse(g.band.cx, g.band.cy, g.band.rx, g.band.ry);
      call('stroke');
      for (const ear of [g.left, g.right]) {
        call('save');
        if (typeof ctx.translate === 'function' && typeof ctx.rotate === 'function') {
          ctx.translate(ear.cx, ear.top + ear.height);
          ctx.rotate(ear.tilt);
          ctx.translate(-ear.cx, -(ear.top + ear.height));
        }
        softShadow(w * 0.012);
        ctx.fillStyle = gradient(ear.cx, ear.top, ear.cx, ear.top + ear.height, [[0, '#ffffff'], [1, '#e2e8f0']], '#f8fafc');
        ctx.strokeStyle = 'rgba(100,116,139,0.45)';
        ctx.lineWidth = Math.max(1.2, w * 0.008);
        call('beginPath');
        ellipse(ear.cx, ear.top + ear.height / 2, ear.width / 2, ear.height / 2);
        call('fill');
        call('stroke');
        noShadow();
        // Bordo peloso (1.7.2): corti tratti chiari lungo
        // l'arco alto dell'orecchio — il contorno smette di
        // essere una linea netta da disegno e «respira» come
        // il pelo degli accessori veri.
        ctx.strokeStyle = 'rgba(255,255,255,0.55)';
        ctx.lineWidth = Math.max(1, w * 0.005);
        call('beginPath');
        for (let i = 0; i <= 8; i += 1) {
          const a = Math.PI * (1.08 + i * 0.105);
          const ex = ear.cx + Math.cos(a) * ear.width / 2;
          const ey = ear.top + ear.height / 2 + Math.sin(a) * ear.height / 2;
          call('moveTo', ex, ey);
          call('lineTo', ex + Math.cos(a) * w * 0.014, ey + Math.sin(a) * w * 0.014);
        }
        call('stroke');
        ctx.fillStyle = gradient(ear.cx, ear.top + ear.height * 0.18, ear.cx, ear.top + ear.height * 0.82, [[0, '#fbcfe8'], [1, '#f472b6']], '#f9a8d4');
        call('beginPath');
        ellipse(ear.cx, ear.top + ear.height / 2, ear.width / 4.4, ear.height / 3.1);
        call('fill');
        call('restore');
      }
      call('restore');
      return true;
    }
    if (effectId === 'barba') {
      // Barba piena: forma che segue la mandibola fino al
      // mento, gradiente marrone, foro per la bocca, baffi
      // sopra la bocca e trama di peli (archi scuri leggeri).
      const o = g.outer;
      ctx.fillStyle = gradient(o.x, o.y, o.x, o.y + o.height, [[0, '#7c4a24'], [0.6, '#6b4423'], [1, '#54341a']], '#6b4423');
      softShadow(w * 0.018);
      call('beginPath');
      call('moveTo', o.x + o.width * 0.04, o.y + o.height * 0.10);
      if (typeof ctx.quadraticCurveTo === 'function') {
        ctx.quadraticCurveTo(o.x - o.width * 0.02, o.y + o.height * 0.72, g.chin.cx, g.chin.cy);
        ctx.quadraticCurveTo(o.x + o.width * 1.02, o.y + o.height * 0.72, o.x + o.width * 0.96, o.y + o.height * 0.10);
        ctx.quadraticCurveTo(o.x + o.width * 0.5, o.y - o.height * 0.10, o.x + o.width * 0.04, o.y + o.height * 0.10);
      } else {
        ellipse(o.x + o.width / 2, o.y + o.height / 2, o.width / 2, o.height / 2);
      }
      // Foro per la bocca: secondo sottopercorso in evenodd.
      ellipse(g.mouth.cx, g.mouth.cy, g.mouth.rx, g.mouth.ry);
      if (typeof ctx.fill === 'function') ctx.fill('evenodd');
      noShadow();
      // Baffi: due ali sopra la bocca.
      ctx.fillStyle = '#5d3a1e';
      for (const dir of [-1, 1]) {
        call('beginPath');
        ellipse(g.mouth.cx + dir * (g.mustache.gap + g.mustache.rx * 0.72), g.mustache.cy, g.mustache.rx, g.mustache.ry, dir * 0.35);
        call('fill');
      }
      // Trama (1.7.2, passata realismo): archi a due toni e
      // fili singoli corti — scuri per la profondità, chiari
      // per la luce sui peli, qualcuno grigio come nelle
      // barbe vere. Niente a caso: la disposizione è calcolata
      // con passi fissi, uguale a ogni disegno.
      ctx.lineWidth = Math.max(1, w * 0.006);
      const rows = 6;
      for (let r = 0; r < rows; r += 1) {
        const yy = o.y + o.height * (0.26 + r * 0.115);
        const span = o.width * (0.30 + r * 0.09);
        ctx.strokeStyle = r % 2 ? 'rgba(214,178,132,0.16)' : 'rgba(40,24,10,0.32)';
        call('beginPath');
        if (typeof ctx.arc === 'function') ctx.arc(g.chin.cx, yy - o.height * 0.16, span / 2, Math.PI * 0.25, Math.PI * 0.75);
        call('stroke');
      }
      for (let i = 0; i < 18; i += 1) {
        const fx = o.x + o.width * (0.16 + 0.68 * ((i * 37 % 100) / 100));
        const fy = o.y + o.height * (0.34 + 0.52 * ((i * 53 % 100) / 100));
        if (Math.abs(fx - g.mouth.cx) < g.mouth.rx * 1.2 && fy < g.mouth.cy + g.mouth.ry) continue;
        ctx.strokeStyle = i % 5 === 4 ? 'rgba(226,232,240,0.30)' : (i % 2 ? 'rgba(214,178,132,0.22)' : 'rgba(40,24,10,0.30)');
        call('beginPath');
        call('moveTo', fx, fy);
        call('lineTo', fx + o.width * 0.008, fy + o.height * 0.075);
        call('stroke');
      }
      call('restore');
      return true;
    }
    if (effectId === 'corona') {
      // Corona: banda d'oro con gradiente, punte con palla in
      // cima, gemme colorate con riflesso sulla banda.
      const left = g.band.x;
      const bandW = g.band.width;
      const peaks = g.peaks || 5;
      ctx.fillStyle = gradient(left, g.top, left, g.base, [[0, '#fbbf24'], [0.55, '#f59e0b'], [1, '#d97706']], '#f59e0b');
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = Math.max(1.4, w * 0.009);
      softShadow(w * 0.015);
      call('beginPath');
      call('moveTo', left, g.base);
      for (let i = 0; i < peaks; i += 1) {
        const px = left + (bandW / peaks) * (i + 0.5);
        call('lineTo', px, g.top);
        call('lineTo', left + (bandW / peaks) * (i + 1), g.base);
      }
      call('closePath');
      call('fill');
      call('stroke');
      noShadow();
      // Fascia bassa della banda (1.7.2): striscia d'oro più
      // scura con rivetti — la corona vera ha la banda doppia,
      // non un blocco unico piatto.
      ctx.fillStyle = 'rgba(146,64,14,0.35)';
      call('beginPath');
      call('rect', left, g.base - (g.base - g.top) * 0.18, bandW, (g.base - g.top) * 0.18);
      call('fill');
      ctx.fillStyle = '#fcd34d';
      for (let i = 0; i < 7; i += 1) {
        const rx = left + bandW * (0.08 + i * 0.14);
        call('beginPath');
        ellipse(rx, g.base - (g.base - g.top) * 0.09, Math.max(1.2, w * 0.006), Math.max(1.2, w * 0.006));
        call('fill');
      }
      // Palle d'oro sulle punte.
      ctx.fillStyle = '#fcd34d';
      for (let i = 0; i < peaks; i += 1) {
        const px = left + (bandW / peaks) * (i + 0.5);
        call('beginPath');
        ellipse(px, g.top - g.gemR * 0.4, g.gemR * 0.55, g.gemR * 0.55);
        call('fill');
        call('stroke');
      }
      // Gemme sulla banda con punto di luce.
      const gems = ['#dc2626', '#2563eb', '#059669'];
      const gemY = (g.top + g.base) / 2 + (g.base - g.top) * 0.16;
      gems.forEach((color, i) => {
        const gx = left + bandW * (0.25 + i * 0.25);
        ctx.fillStyle = color;
        ctx.strokeStyle = 'rgba(0,0,0,0.30)';
        ctx.lineWidth = Math.max(1, w * 0.005);
        call('beginPath');
        ellipse(gx, gemY, g.gemR, g.gemR * 0.82);
        call('fill');
        call('stroke');
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        call('beginPath');
        ellipse(gx - g.gemR * 0.3, gemY - g.gemR * 0.3, g.gemR * 0.28, g.gemR * 0.22);
        call('fill');
      });
      call('restore');
      return true;
    }
  } catch { call('restore'); return false; }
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
  let smoothFace = null;
  let lastSmoothAt = null;
  let lastRunAt = -Infinity;
  let running = false;
  let hasRun = false;
  let slowStreak = 0;
  let failed = false;
  const cloneFace = f => {
    if (!f) return null;
    const copy = { ...f };
    if (f.leftEye) copy.leftEye = { ...f.leftEye };
    if (f.rightEye) copy.rightEye = { ...f.rightEye };
    return copy;
  };
  // Avvicinamento morbido (1.7.1, estensione del punto 5): il
  // rilevamento arriva ogni ~180 ms; senza interpolazione la
  // maschera SALTA da una posizione all'altra. Qui il riquadro
  // usato per disegnare scorre verso l'ultimo rilevamento a
  // ogni lettura (face() è chiamata a ogni fotogramma dal
  // pittore): ancoraggio stabile, niente scatti. Il primo
  // rilevamento aggancia subito (niente scorrimento dal vuoto).
  const lerp = (a, b, t) => a + (b - a) * t;
  function smoothedFace() {
    if (!lastFace) return null;
    if (!smoothFace) { smoothFace = cloneFace(lastFace); lastSmoothAt = now(); return cloneFace(smoothFace); }
    const t = now();
    const dt = lastSmoothAt == null ? 16 : Math.min(120, Math.max(0, t - lastSmoothAt));
    lastSmoothAt = t;
    const alpha = Math.min(1, Math.max(0.12, dt / 110));
    const next = {
      x: lerp(smoothFace.x, lastFace.x, alpha),
      y: lerp(smoothFace.y, lastFace.y, alpha),
      width: lerp(smoothFace.width, lastFace.width, alpha),
      height: lerp(smoothFace.height, lastFace.height, alpha)
    };
    for (const key of ['leftEye', 'rightEye']) {
      if (smoothFace[key] && lastFace[key]) {
        next[key] = { x: lerp(smoothFace[key].x, lastFace[key].x, alpha), y: lerp(smoothFace[key].y, lastFace[key].y, alpha) };
      } else if (lastFace[key]) {
        next[key] = { ...lastFace[key] };
      }
    }
    smoothFace = next;
    return cloneFace(smoothFace);
  }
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
    face() { return smoothedFace(); },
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
