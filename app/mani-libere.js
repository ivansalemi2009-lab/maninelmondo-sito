// Mani Libere — parte che gira nel telefono (release «Mani
// Libere», voluta da Ivan il 2027-01-02). La logica dei gesti
// e della voce sta in mani-libere-core.js (logica pura, provata
// dai test); qui c'è solo il collegamento con la pagina: il
// pulsante nel flusso Video, la fotocamera frontale, le
// librerie MediaPipe caricate dai file locali in
// vendor/mediapipe (mani e viso riconosciuti SUL TELEFONO:
// nessun fotogramma lascia il telefono, nessun server vede le
// immagini), la voce con il riconoscimento del sistema quando
// il telefono lo offre, e i quattro comandi girati al rullo
// con le stesse azioni dei tocchi (scorrimento alla slide
// vicina, pausa/riprendi sul video della slide, clic sul
// pulsante «mi piace» della slide).
// La modalità è spenta all'avvio: si accende solo col
// pulsante, mostra subito la legenda dei gesti, tiene un
// riquadro di anteprima ben visibile mentre la fotocamera è
// accesa e si spegne da sola quando si esce dai Video.
import { ManiLibereClassifier, matchManiLibereVoiceCommand } from './mani-libere-core.js';

const ML_HANDS_BASE = 'vendor/mediapipe/hands/';
const ML_FACE_BASE = 'vendor/mediapipe/face_mesh/';
const ML_FRAME_MS = 110;
const ML_DISPATCH_COOLDOWN_MS = 700;

const mlClassifier = new ManiLibereClassifier();
const mlState = { on: false, starting: false, ready: false };
let mlHands = null;
let mlFace = null;
let mlStream = null;
let mlVideoEl = null;
let mlLoopTimer = null;
let mlBusy = false;
let mlLastDispatchAt = 0;
let mlFlashTimer = null;
let mlLegendTimer = null;
let mlVoiceRec = null;
let mlVoiceTimer = null;
let mlVoiceState = 'off';

function mlEl(id) {
  if (typeof document === 'undefined' || typeof document.getElementById !== 'function') return null;
  return document.getElementById(id);
}

function mlToast(message) {
  if (typeof toast === 'function') { toast(message); return; }
  mlFlash(message, 2600);
}

function mlFlash(text, ms = 900) {
  const flash = mlEl('ml-flash');
  if (!flash) return;
  flash.textContent = text;
  flash.classList.add('show');
  if (mlFlashTimer) clearTimeout(mlFlashTimer);
  mlFlashTimer = setTimeout(() => flash.classList.remove('show'), ms);
}

// --- Comandi sul rullo ---------------------------------------------
function mlCurrentSlide(feed) {
  const slides = [...feed.querySelectorAll('.vslide')];
  if (!slides.length) return { slide: null, index: -1, slides };
  const feedRect = feed.getBoundingClientRect();
  let best = null;
  let bestIndex = -1;
  let bestOverlap = 0;
  slides.forEach((slide, i) => {
    const r = slide.getBoundingClientRect();
    const overlap = Math.max(0, Math.min(r.bottom, feedRect.bottom) - Math.max(r.top, feedRect.top));
    if (overlap > bestOverlap) { bestOverlap = overlap; best = slide; bestIndex = i; }
  });
  return { slide: best, index: bestIndex, slides };
}

function mlScrollToSlide(feed, target) {
  if (!target) return false;
  const feedRect = feed.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  feed.scrollTo({ top: feed.scrollTop + (targetRect.top - feedRect.top), behavior: 'smooth' });
  return true;
}

function mlExecute(command) {
  const feed = mlEl('video-feed');
  if (!feed) return false;
  const { slide, index, slides } = mlCurrentSlide(feed);
  if (!slide) return false;
  if (command === 'next') return mlScrollToSlide(feed, slides[index + 1]);
  if (command === 'prev') return mlScrollToSlide(feed, slides[index - 1]);
  if (command === 'toggle-play') {
    const video = slide.querySelector('video');
    if (!video) return false;
    if (video.paused) { video.play?.().catch(() => {}); mlFlash('▶️ Riprendi'); }
    else { video.pause?.(); mlFlash('⏸️ Pausa'); }
    return true;
  }
  if (command === 'like') {
    const btn = slide.querySelector('[data-react]');
    if (!btn) return false;
    btn.click();
    return true;
  }
  return false;
}

function mlDispatch(command, source) {
  if (!command || !mlState.on) return;
  const now = performance.now();
  if (now - mlLastDispatchAt < ML_DISPATCH_COOLDOWN_MS) return;
  const done = mlExecute(command);
  if (!done) return;
  mlLastDispatchAt = now;
  if (command === 'next') mlFlash(source === 'voice' ? '🎙️⬆️ Video dopo' : '⬆️ Video dopo');
  if (command === 'prev') mlFlash(source === 'voice' ? '🎙️⬇️ Video prima' : '⬇️ Video prima');
  if (command === 'like') mlFlash(source === 'voice' ? '🎙️❤️ Mi piace' : '❤️ Mi piace');
}

// --- Librerie MediaPipe (file locali, caricate solo al bisogno) ----
function mlLoadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Libreria non caricata: ${src}`));
    document.head.appendChild(script);
  });
}

async function mlEnsureSolutions() {
  if (mlHands && mlFace) return;
  if (typeof window.Hands !== 'function') await mlLoadScript(`${ML_HANDS_BASE}hands.js`);
  if (typeof window.FaceMesh !== 'function') await mlLoadScript(`${ML_FACE_BASE}face_mesh.js`);
  mlHands = new window.Hands({ locateFile: file => `${ML_HANDS_BASE}${file}` });
  mlHands.setOptions({ maxNumHands: 1, modelComplexity: 0, minDetectionConfidence: 0.6, minTrackingConfidence: 0.5 });
  mlHands.onResults(results => {
    mlState.ready = true;
    mlSyncChip();
    const landmarks = results?.multiHandLandmarks?.[0] || null;
    mlDispatch(mlClassifier.pushHand(landmarks, performance.now()), 'gesture');
  });
  mlFace = new window.FaceMesh({ locateFile: file => `${ML_FACE_BASE}${file}` });
  mlFace.setOptions({ maxNumFaces: 1, refineLandmarks: false, minDetectionConfidence: 0.6, minTrackingConfidence: 0.5 });
  mlFace.onResults(results => {
    mlState.ready = true;
    const landmarks = results?.multiFaceLandmarks?.[0] || null;
    mlDispatch(mlClassifier.pushFace(landmarks, performance.now()), 'gesture');
  });
}

// --- Voce ------------------------------------------------------------
function mlUpdateVoiceRow() {
  const row = mlEl('ml-voice-state');
  if (!row) return;
  if (mlVoiceState === 'on') row.textContent = '🎙️ Voce attiva: «dopo» · «prima» · «pausa» · «mi piace»';
  else if (mlVoiceState === 'unavailable') row.textContent = '🎙️ Comandi vocali non disponibili su questo telefono: i gesti funzionano lo stesso.';
  else row.textContent = '🎙️ Voce: si accende con Mani Libere.';
}

function mlStartVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { mlVoiceState = 'unavailable'; mlUpdateVoiceRow(); return; }
  try {
    const rec = new SR();
    rec.lang = 'it-IT';
    rec.continuous = true;
    rec.interimResults = false;
    rec.maxAlternatives = 3;
    rec.onresult = event => {
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        if (!result || !result.isFinal) continue;
        for (let j = 0; j < result.length; j += 1) {
          const alt = result[j];
          const command = matchManiLibereVoiceCommand(alt.transcript, alt.confidence);
          if (command) { mlDispatch(command, 'voice'); break; }
        }
      }
    };
    rec.onerror = event => {
      if (['not-allowed', 'service-not-allowed', 'audio-capture'].includes(event.error)) {
        mlVoiceState = 'unavailable';
        if (mlVoiceRec === rec) mlVoiceRec = null;
        mlUpdateVoiceRow();
      }
    };
    rec.onend = () => {
      if (mlState.on && mlVoiceRec === rec) {
        mlVoiceTimer = setTimeout(() => { try { rec.start(); } catch { /* già attivo */ } }, 350);
      }
    };
    mlVoiceRec = rec;
    mlVoiceState = 'on';
    rec.start();
    mlUpdateVoiceRow();
  } catch {
    mlVoiceState = 'unavailable';
    mlUpdateVoiceRow();
  }
}

function mlStopVoice() {
  if (mlVoiceTimer) { clearTimeout(mlVoiceTimer); mlVoiceTimer = null; }
  if (mlVoiceRec) {
    const rec = mlVoiceRec;
    mlVoiceRec = null;
    rec.onend = null;
    rec.onresult = null;
    rec.onerror = null;
    try { rec.stop(); } catch { /* già fermo */ }
  }
  mlVoiceState = 'off';
  mlUpdateVoiceRow();
}

// --- Accensione e spegnimento ----------------------------------------
function mlSyncChip() {
  const chip = mlEl('ml-chip');
  const label = mlEl('ml-chip-label');
  if (chip) chip.hidden = !mlState.on;
  if (label) label.textContent = mlState.ready ? '🟢 Mani libere attive' : '🟡 Avvio fotocamera…';
  const toggle = mlEl('ml-toggle');
  if (toggle) {
    toggle.classList.toggle('on', mlState.on);
    toggle.setAttribute('aria-pressed', String(mlState.on));
  }
}

function mlShowLegend() {
  const legend = mlEl('ml-legend');
  if (!legend) return;
  legend.hidden = false;
  if (mlLegendTimer) clearTimeout(mlLegendTimer);
  mlLegendTimer = setTimeout(() => { legend.hidden = true; }, 12000);
}

function mlHideLegend() {
  const legend = mlEl('ml-legend');
  if (legend) legend.hidden = true;
  if (mlLegendTimer) { clearTimeout(mlLegendTimer); mlLegendTimer = null; }
}

async function mlLoopTick() {
  if (!mlState.on) return;
  const view = mlEl('view-video');
  if (!view || !view.classList.contains('active')) { mlStop(); return; }
  if (mlVideoEl && mlVideoEl.readyState >= 2 && !mlBusy) {
    mlBusy = true;
    try { await mlHands?.send({ image: mlVideoEl }); } catch { /* fotogramma saltato */ }
    try { await mlFace?.send({ image: mlVideoEl }); } catch { /* fotogramma saltato */ }
    mlBusy = false;
  }
  if (mlState.on) mlLoopTimer = setTimeout(mlLoopTick, ML_FRAME_MS);
}

async function mlStart() {
  if (mlState.on || mlState.starting) return;
  if (!navigator.mediaDevices?.getUserMedia) {
    mlToast('Mani libere non disponibile su questo telefono.');
    return;
  }
  mlState.starting = true;
  try {
    await mlEnsureSolutions();
    mlStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
      audio: false
    });
    mlVideoEl = mlEl('ml-cam');
    if (!mlVideoEl) throw new Error('Anteprima Mani Libere mancante');
    mlVideoEl.srcObject = mlStream;
    await mlVideoEl.play();
    mlClassifier.reset();
    mlState.on = true;
    mlState.ready = false;
    mlSyncChip();
    mlShowLegend();
    mlStartVoice();
    mlLoopTick();
  } catch (err) {
    mlStop();
    if (err && (err.name === 'NotAllowedError' || err.name === 'SecurityError')) {
      mlToast('Fotocamera non autorizzata: Mani Libere resta spento. Puoi autorizzarla dalle impostazioni del telefono.');
    } else {
      mlToast('Mani Libere non si è acceso su questo telefono: i gesti restano spenti, il resto funziona come prima.');
    }
  } finally {
    mlState.starting = false;
  }
}

function mlStop() {
  mlState.on = false;
  mlState.ready = false;
  if (mlLoopTimer) { clearTimeout(mlLoopTimer); mlLoopTimer = null; }
  mlStopVoice();
  mlHideLegend();
  if (mlStream) {
    for (const track of mlStream.getTracks()) { try { track.stop(); } catch { /* già fermo */ } }
    mlStream = null;
  }
  if (mlVideoEl) {
    try { mlVideoEl.pause(); } catch { /* già fermo */ }
    mlVideoEl.srcObject = null;
  }
  mlClassifier.reset();
  mlSyncChip();
}

// --- Costruzione dell'interfaccia ------------------------------------
function mlInit() {
  const view = mlEl('view-video');
  const top = view?.querySelector('.video-top');
  if (!view || !top || mlEl('ml-toggle')) return;
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.id = 'ml-toggle';
  toggle.className = 'ml-toggle';
  toggle.setAttribute('aria-pressed', 'false');
  toggle.textContent = '🖐️ Mani libere';
  toggle.addEventListener('click', () => { if (mlState.on) mlStop(); else mlStart(); });
  top.appendChild(toggle);

  const ui = document.createElement('div');
  ui.id = 'ml-ui';
  ui.innerHTML = `
    <div id="ml-chip" hidden>
      <video id="ml-cam" playsinline muted autoplay aria-label="Anteprima della fotocamera per i gesti"></video>
      <span id="ml-chip-label">🟡 Avvio fotocamera…</span>
    </div>
    <div id="ml-flash" role="status" aria-live="polite"></div>
    <div id="ml-legend" hidden role="dialog" aria-label="Come si comanda senza toccare lo schermo">
      <button type="button" id="ml-legend-close" aria-label="Chiudi la legenda">✖</button>
      <h3>🖐️ Mani Libere</h3>
      <p class="ml-privacy">La fotocamera resta sul telefono: nessun video viene inviato, tutto viene riconosciuto qui.</p>
      <ul>
        <li>⬆️ <strong>Mano verso l'alto</strong> — video dopo</li>
        <li>⬇️ <strong>Mano verso il basso</strong> — video prima</li>
        <li>✋ <strong>Palmo aperto fermo</strong> (un secondo) — pausa / riprendi</li>
        <li>😉 <strong>Due battiti di ciglia</strong> — mi piace</li>
      </ul>
      <p id="ml-voice-state">🎙️ Voce: si accende con Mani Libere.</p>
    </div>`;
  view.appendChild(ui);
  mlEl('ml-legend-close')?.addEventListener('click', mlHideLegend);
  mlVideoEl = mlEl('ml-cam');

  // Spegnimento da solo quando si esce dai Video o si
  // nasconde la pagina: la fotocamera non resta mai accesa
  // dietro le spalle di chi usa il telefono.
  if (typeof MutationObserver === 'function') {
    const observer = new MutationObserver(() => {
      if (mlState.on && !view.classList.contains('active')) mlStop();
    });
    observer.observe(view, { attributes: true, attributeFilter: ['class'] });
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && mlState.on) mlStop();
  });
}

// Mani Libere è un di più: qualunque intoppo nel suo avvio
// non deve mai fermare l'app. Per questo l'inizializzazione
// gira dentro una guardia e usa solo API controllate prima.
if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
  const mlSafeInit = () => { try { mlInit(); } catch { /* l'app resta com'è */ } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mlSafeInit);
  else mlSafeInit();
}
