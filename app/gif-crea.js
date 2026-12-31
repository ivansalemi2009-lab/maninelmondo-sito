// ------------------------------------------------------------------
// CREA GIF PERSONALI (release 1.7.2, punto C — direttiva di Gaia,
// approvata da Ivan): l'utente crea una SUA GIF da un video breve
// o da una foto e la ritrova nel pannello GIF, accanto agli
// sticker personali, pronta da mandare in ogni chat.
//
// Questo modulo è la parte PURA e verificabile: un codificatore
// GIF89a vero (intestazione, tavolozza globale a 256 colori
// 3-3-2, estensione di ciclo NETSCAPE, LZW standard), che dai
// fotogrammi già ridotti a indici di tavolozza produce i byte
// del file .gif. La cattura dei fotogrammi (canvas da foto o da
// video) sta nella schermata (src/app.js); qui niente DOM.
//
// Da una FOTO: un solo fotogramma → GIF ferma (il formato GIF
// con un fotogramma solo è un file GIF vero, semplicemente non
// animato). Da un VIDEO: più fotogrammi campionati → GIF animata
// vera. La qualità è quella di una tavolozza fissa a 256 colori:
// colori vicini vengono approssimati al gradino più prossimo.
// ------------------------------------------------------------------

// Larghezza massima dei fotogrammi della GIF personale: il file
// resta leggero da caricare e da mandare in chat.
export const PERSONAL_GIF_WIDTH = 320;
// Fotogrammi campionati da un video e loro durata.
export const PERSONAL_GIF_FRAMES = 10;
export const PERSONAL_GIF_DELAY_CS = 12;

// Tavolozza globale fissa: 256 colori in griglia 3-3-2 (rosso e
// verde a 8 gradini, blu a 4). Deterministica: lo stesso pixel
// cade sempre sullo stesso indice, su ogni telefono.
export function gifPaletteColor(index) {
  const i = Math.max(0, Math.min(255, Number(index) || 0));
  const r3 = (i >> 5) & 0x7;
  const g3 = (i >> 2) & 0x7;
  const b2 = i & 0x3;
  return [Math.round(r3 * 255 / 7), Math.round(g3 * 255 / 7), Math.round(b2 * 255 / 3)];
}

// Pixel RGBA → indice di tavolozza più vicino nella griglia
// 3-3-2 (i pixel trasparenti cadono sull'indice 0, nero).
export function gifPaletteIndex(r, g, b) {
  const r3 = Math.round(Math.max(0, Math.min(255, r)) / 255 * 7);
  const g3 = Math.round(Math.max(0, Math.min(255, g)) / 255 * 7);
  const b2 = Math.round(Math.max(0, Math.min(255, b)) / 255 * 3);
  return (r3 << 5) | (g3 << 2) | b2;
}

// Un fotogramma RGBA (ImageData.data) → indici di tavolozza.
export function quantizeRgbaToIndices(data, width, height) {
  const count = Math.max(0, (Number(width) || 0) * (Number(height) || 0));
  const out = new Uint8Array(count);
  for (let i = 0; i < count; i++) {
    const o = i * 4;
    const alpha = data[o + 3];
    out[i] = alpha === undefined || alpha >= 128 ? gifPaletteIndex(data[o] || 0, data[o + 1] || 0, data[o + 2] || 0) : 0;
  }
  return out;
}

// Compressione LZW secondo la specifica GIF89a (codice minimo
// 8 bit, codice di azzeramento e di fine, dizionario fino a
// 4096 voci con crescita della larghezza del codice; a
// dizionario pieno si emette un azzeramento e si riparte).
function lzwEncodeGif(indices) {
  const minCodeSize = 8;
  const clearCode = 1 << minCodeSize;
  const eoiCode = clearCode + 1;
  const bytes = [];
  let bitBuffer = 0;
  let bitCount = 0;
  let codeSize = minCodeSize + 1;
  let nextCode = eoiCode + 1;
  let dict = new Map();
  const emit = code => {
    bitBuffer |= code << bitCount;
    bitCount += codeSize;
    while (bitCount >= 8) {
      bytes.push(bitBuffer & 0xff);
      bitBuffer >>= 8;
      bitCount -= 8;
    }
  };
  const resetDict = () => { dict = new Map(); nextCode = eoiCode + 1; codeSize = minCodeSize + 1; };
  emit(clearCode);
  let ent = indices[0];
  for (let i = 1; i < indices.length; i++) {
    const k = indices[i];
    const key = ent * 256 + k;
    const known = dict.get(key);
    if (known !== undefined) { ent = known; continue; }
    emit(ent);
    if (nextCode < 4096) {
      dict.set(key, nextCode);
      nextCode += 1;
      // Il codice appena assegnato non entra nella larghezza
      // corrente: dalla prossima emissione si scrive più largo
      // (il decodificatore allarga allo stesso punto).
      if (nextCode - 1 === (1 << codeSize) && codeSize < 12) codeSize += 1;
    } else {
      emit(clearCode);
      resetDict();
    }
    ent = k;
  }
  emit(ent);
  emit(eoiCode);
  if (bitCount > 0) bytes.push(bitBuffer & 0xff);
  return bytes;
}

// Byte completi del file GIF89a.
// frames: array di Uint8Array di indici (width*height ciascuno);
// delayCs: durata di ogni fotogramma in centesimi di secondo.
export function encodeGif({ width, height, frames, delayCs = PERSONAL_GIF_DELAY_CS } = {}) {
  const w = Math.max(1, Math.floor(Number(width) || 0));
  const h = Math.max(1, Math.floor(Number(height) || 0));
  const list = (Array.isArray(frames) ? frames : []).filter(f => f && f.length === w * h);
  if (!list.length) throw new Error('encodeGif: nessun fotogramma valido.');
  const delay = Math.max(2, Math.min(65535, Math.floor(Number(delayCs) || PERSONAL_GIF_DELAY_CS)));
  const out = [];
  const pushText = text => { for (let i = 0; i < text.length; i++) out.push(text.charCodeAt(i)); };
  const push16 = value => { out.push(value & 0xff, (value >> 8) & 0xff); };
  pushText('GIF89a');
  push16(w);
  push16(h);
  out.push(0xf7, 0, 0); // tavolozza globale presente, 256 colori
  for (let i = 0; i < 256; i++) out.push(...gifPaletteColor(i));
  // Ciclo infinito (NETSCAPE2.0): le GIF animate ripartono.
  out.push(0x21, 0xff, 11);
  pushText('NETSCAPE2.0');
  out.push(3, 1, 0, 0, 0);
  for (const frame of list) {
    // Estensione di controllo grafica: durata del fotogramma.
    out.push(0x21, 0xf9, 4, 0, delay & 0xff, (delay >> 8) & 0xff, 0, 0);
    // Descrittore immagine a tutto quadro.
    out.push(0x2c);
    push16(0);
    push16(0);
    push16(w);
    push16(h);
    out.push(0);
    out.push(8); // larghezza minima del codice LZW
    const compressed = lzwEncodeGif(frame);
    for (let i = 0; i < compressed.length; i += 255) {
      const chunk = compressed.slice(i, i + 255);
      out.push(chunk.length, ...chunk);
    }
    out.push(0);
  }
  out.push(0x3b);
  return Uint8Array.from(out);
}
