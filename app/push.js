// ------------------------------------------------------------------
// NOTIFICHE PUSH (FCM) — release 1.3.2, richiesta esplicita di Ivan
// del 2026-12-29.
//
// Lato app (questo modulo):
// - sull'app Android (Capacitor) chiede il permesso notifiche e
//   registra il dispositivo con il plugin Push Notifications;
// - il token del dispositivo viene salvato sul PROPRIO profilo
//   (campo pushToken): le regole Firestore permettono a ciascuno di
//   aggiornare solo il proprio profilo, quindi nessun cambio regole;
// - sul web o senza plugin non fa nulla e lo dichiara (best-effort:
//   le notifiche in app continuano a funzionare comunque).
//
// Lato server (token-server, rotta /push/send):
// - quando nasce una notifica in app (diretta che parte → seguaci;
//   sfida ricevuta → sfidato) l'app chiede al server di spedirla
//   anche come push ai token dei destinatari;
// - il server invia via FCM SOLO se è configurata la credenziale
//   Firebase Admin (variabile d'ambiente FIREBASE_SERVICE_ACCOUNT_JSON
//   su Render): senza, risponde available:false e non invia nulla
//   (gate pulito, nessun errore per l'utente).
//
// Il plugin è raggiunto in modo dinamico da window.Capacitor.Plugins:
// se in una build il plugin nativo non c'è, la registrazione si
// chiude in silenzio con motivo «plugin-assente».
//
// ⚠️ CRASH 1.3.2 (2026-12-29) — NON reintrodurre il pacchetto nativo
// @capacitor/push-notifications senza google-services.json nel
// progetto Android. Senza quel file non esiste la FirebaseApp di
// default: PushNotifications.register() chiama
// FirebaseMessaging.getInstance(), che lancia IllegalStateException
// («Default FirebaseApp is not initialized»); il bridge Capacitor
// (Bridge.callPluginMethod) rilancia l'eccezione come RuntimeException
// sul suo thread e il processo muore all'avvio, a ogni apertura, per
// gli utenti con sessione attiva (initPushRegistration in app.js).
// Risultato sul campo: l'app di Laura si chiudeva da sola appena
// aperta («continua a interrompersi»), anche dopo la reinstallazione.
// Correzione: pacchetto nativo rimosso dalle dipendenze (2026-12-29);
// le push restano «costruite ma non attive», come da gate previsto.
// ATTIVAZIONE 1.4.2 (2026-12-29): google-services.json è presente in
// android/app/ — è il file VERO scaricato dalla Console Firebase
// per l'app Android registrata (project_number 238225398946,
// project_id mani-nel-mondo, app Android
// 1:238225398946:android:16b03a4c3cfef291b90bfb, package
// com.maninel.mondo, con la API key propria dell'app Android) —
// e il pacchetto @capacitor/push-notifications è stato
// REINSERITO: con la risorsa
// google_app_id nel pacchetto, FirebaseApp si inizializza da sola e
// la condizione del crash non esiste più (prova sul pacchetto
// finito: capacitor.plugins.json contiene PushNotificationsPlugin
// E le risorse google-services sono nell'AAB).
// COMPLETAMENTO 1.4.3 (2026-12-29): il server push è ATTIVO
// (GET /push/status = available:true, chiave di servizio Firebase
// configurata su Render) e in questa release le push coprono
// anche le CHIAMATE: chi avvia una videochiamata (uno-a-uno o di
// gruppo) manda la push FCM al chiamato con callPushData, e il
// tocco sulla notifica apre l'app sulla sezione giusta tramite
// initPushListeners/pushTargetForData. I guard anti-crash restano:
// senza plugin o senza FirebaseApp inizializzata non si lancia
// nulla e l'app continua senza push.
// ------------------------------------------------------------------

export const PUSH_SERVER_BASE = 'https://mani-token-server.onrender.com';

export function capacitorPushPlugin(globalRef = globalThis) {
  try {
    return globalRef?.Capacitor?.Plugins?.PushNotifications || null;
  } catch { return null; }
}

export function isNativeCapacitor(globalRef = globalThis) {
  try {
    return Boolean(globalRef?.Capacitor?.isNativePlatform?.());
  } catch { return false; }
}

// Registra il dispositivo per le push e salva il token sul profilo.
// Dipendenze iniettabili per i test: plugin, salvataggio token.
// Non lancia mai: ogni fallimento ritorna { ok:false, reason }.
export async function registerPushToken({ plugin, saveToken, requestPermission = true } = {}) {
  const push = plugin || capacitorPushPlugin();
  if (!push) return { ok: false, reason: 'plugin-assente' };
  if (typeof saveToken !== 'function') return { ok: false, reason: 'salvataggio-mancante' };
  try {
    if (requestPermission && typeof push.requestPermissions === 'function') {
      const permission = await push.requestPermissions();
      if (permission && permission.receive && permission.receive !== 'granted') {
        return { ok: false, reason: 'permesso-negato' };
      }
    }
    const tokenPromise = new Promise(resolve => {
      let settled = false;
      const done = value => { if (!settled) { settled = true; resolve(value); } };
      push.addListener?.('registration', async token => {
        const value = typeof token === 'string' ? token : token?.value;
        if (!value) { done({ ok: false, reason: 'token-vuoto' }); return; }
        try {
          await saveToken(String(value));
          done({ ok: true, token: String(value) });
        } catch { done({ ok: false, reason: 'salvataggio-fallito' }); }
      });
      push.addListener?.('registrationError', () => done({ ok: false, reason: 'registrazione-fallita' }));
      setTimeout(() => done({ ok: false, reason: 'tempo-scaduto' }), 15000);
    });
    await push.register();
    return await tokenPromise;
  } catch {
    return { ok: false, reason: 'registrazione-fallita' };
  }
}

// Chiede al token server di spedire una push ai token indicati.
// Best-effort: rete assente, server senza credenziale FCM o errore
// qualsiasi → { sent: 0 } senza mai lanciare, perché la notifica
// in app esiste già e non deve dipendere dalla push.
export async function sendPushViaServer({ tokens, title, body, data = {} }, { serverBase = PUSH_SERVER_BASE, fetchFn } = {}) {
  const list = [...new Set((tokens || []).map(t => String(t || '').trim()).filter(Boolean))];
  if (!list.length || !String(title || '').trim()) return { sent: 0, reason: 'dati-mancanti' };
  const doFetch = fetchFn || (typeof globalThis !== 'undefined' ? globalThis.fetch : null);
  if (!doFetch) return { sent: 0, reason: 'rete-non-disponibile' };
  try {
    const res = await doFetch(`${String(serverBase).replace(/\/+$/, '')}/push/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tokens: list, title: String(title), body: String(body || ''), data })
    });
    if (!res || !res.ok) return { sent: 0, reason: 'server-non-pronto' };
    const payload = await res.json().catch(() => null);
    return { sent: Number(payload?.sent) || 0, available: Boolean(payload?.available) };
  } catch {
    return { sent: 0, reason: 'server-non-raggiungibile' };
  }
}

// Token push dai profili dei destinatari (campo pushToken salvato
// alla registrazione): profili senza token vengono saltati.
export function pushTokensOf(profiles) {
  return [...new Set((profiles || []).map(p => String(p?.pushToken || '').trim()).filter(Boolean))];
}

// ------------------------------------------------------------------
// CHIAMATE IN ARRIVO VIA PUSH (release 1.4.3).
//
// Il server (token-server, POST /push/send) inoltra a FCM il campo
// «data» così com'è, convertendo ogni valore in stringa: il
// payload delle chiamate è quindi fatto di sole stringhe, con la
// stessa convenzione delle altre push (data.type + id collegato).
// - Chiamata uno-a-uno: type «chiamata-in-arrivo», callId,
//   callerName, kind «singolo».
// - Videochiamata di gruppo: type «chiamata-in-arrivo», callId,
//   callerName, kind «gruppo».
// Quando l'utente tocca la notifica, l'app si apre e
// pushTargetForData dice dove portarlo: per le chiamate la
// schermata di arrivo è quella dei Messaggi (da lì il giro di
// presenza mostra subito l'invito/squillo vero, letto da Firestore).
// ------------------------------------------------------------------
export function callPushData(call, kind = '') {
  const isGroup = String(kind || '') === 'gruppo' || String(call?.kind || '') === 'gruppo';
  return {
    type: 'chiamata-in-arrivo',
    callId: String(call?.id || ''),
    callerName: String(call?.callerName || ''),
    kind: isGroup ? 'gruppo' : 'singolo'
  };
}

// Destinazione nell'app per una push toccata dall'utente: riceve
// il campo data della notifica e ritorna la vista da aprire e
// l'eventuale id collegato. Funzione pura, sotto test.
export function pushTargetForData(data = {}) {
  const type = String(data?.type || '');
  if (type === 'chiamata-in-arrivo') {
    return { view: 'messages', callId: String(data?.callId || ''), group: String(data?.kind || '') === 'gruppo' };
  }
  if (type === 'collega-in-diretta' || type === 'invito-ospite-diretta') {
    return { view: 'live', liveId: String(data?.liveId || '') };
  }
  if (type === 'sfida-ricevuta' || type === 'sfida-esito' || type === 'sfida-rifiutata') {
    return { view: 'novita', challengeId: String(data?.challengeId || '') };
  }
  return { view: 'notifiche' };
}

// ------------------------------------------------------------------
// CANALE ANDROID «CHIAMATE» (correzione prova reale 1.4.6,
// 2026-12-29 sera): alla videochiamata arrivava la NOTIFICA ma
// non lo SQUILLO. Motivo: nessun canale dedicato — le push
// viaggiavano senza channel_id e Android le mostrava sul canale
// predefinito di riserva (importanza normale, spesso senza suono
// e senza comparsa improvvisa a schermo), e il server non
// impostava né priorità né suono. Ora l'app crea un canale
// dedicato a importanza MASSIMA e il server (token-server) manda
// le push di chiamata su quel canale con priorità HIGH: la
// notifica arriva subito, con suono e a comparsa improvvisa,
// anche a schermo bloccato.
// Limite dichiarato: la schermata di chiamata a TUTTO SCHERMO
// con l'app chiusa (stile WhatsApp) richiede codice nativo
// (intent a tutto schermo da una push di soli dati): il plugin
// Capacitor delle push non lo espone al codice web. Con questo
// canale si ottiene il massimo possibile dal perimetro attuale:
// squillo sonoro + notifica in evidenza; toccandola si entra
// nell'app e parte lo squillo vero letto da Firestore.
// ------------------------------------------------------------------
// Release 1.4.8 — perché «chiamate-v2» e cosa è cambiato:
// i canali di notifica Android sono IMMUTABILI dopo la creazione:
// chi ha installato la 1.4.7 ha già il canale «chiamate» creato
// SENZA vibrazione e col suono di notifica di sistema (il plugin
// Capacitor crea i canali con vibration=false se non la si passa,
// e l'app non passava né vibration né sound). Ricrearlo con lo
// stesso id non cambierebbe nulla su quei telefoni. Nuovo id
// «chiamate-v2» = canale nuovo per tutti, con:
// - vibration: true (prima restava false per default del plugin);
// - sound: 'chiamata_ringtone' — la suoneria vera dell'app
//   (android/app/src/main/res/raw/chiamata_ringtone.wav, generata
//   da tools/genera-suoneria.mjs): due toni alternati per ~3,5 s,
//   non il «bip» breve di sistema;
// - importance 5 (massima) e visibility 1 (pubblica): restano.
// Il server (token-server) usa lo stesso id in channel_id: se i
// due id non coincidono, Android scarta il canale e torna a
// quello predefinito — un test li confronta.
// Resta il limite dichiarato sopra: con l'app UCCISA Android
// suona il file del canale UNA volta (non in loop) e mostra la
// notifica a evidenza; lo squillo continuo e la schermata di
// chiamata a tutto schermo richiedono codice nativo che il
// plugin Capacitor non espone.
export const CALL_NOTIFICATION_CHANNEL = {
  id: 'chiamate-v2',
  name: 'Chiamate in arrivo',
  description: 'Videochiamate e chiamate in arrivo: priorità massima, con suoneria e vibrazione.',
  importance: 5,
  visibility: 1,
  vibration: true,
  sound: 'chiamata_ringtone'
};

// Crea il canale delle chiamate se il plugin lo permette.
// Best-effort e senza mai lanciare, come il resto del modulo:
// sul web o senza plugin ritorna { ok:false, reason }.
export async function ensureCallNotificationChannel(plugin) {
  const push = plugin || capacitorPushPlugin();
  if (!push || typeof push.createChannel !== 'function') return { ok: false, reason: 'plugin-assente' };
  try {
    await push.createChannel({ ...CALL_NOTIFICATION_CHANNEL });
    return { ok: true };
  } catch {
    return { ok: false, reason: 'canale-fallito' };
  }
}

// Listener delle push sul dispositivo: notifica ARRIVATA con app
// in primo piano (onForeground) e notifica TOCCATA con app in
// background/chiusa (onAction, con la destinazione già risolta da
// pushTargetForData). Guard anti-crash: plugin assente o che
// lancia in registrazione → { ok:false, reason } senza eccezioni,
// come registerPushToken. Non registra nulla sul web.
export async function initPushListeners({ plugin, onAction, onForeground } = {}) {
  const push = plugin || capacitorPushPlugin();
  if (!push || typeof push.addListener !== 'function') return { ok: false, reason: 'plugin-assente' };
  try {
    // Canale «chiamate» pronto prima dei listener: se la creazione
    // fallisce, le push restano notifiche normali (nessun blocco).
    await ensureCallNotificationChannel(push);
    if (typeof onAction === 'function') {
      await push.addListener('pushNotificationActionPerformed', action => {
        const data = action?.notification?.data || {};
        try { onAction(pushTargetForData(data), data); } catch { /* destinazione guasta: si ignora */ }
      });
    }
    if (typeof onForeground === 'function') {
      await push.addListener('pushNotificationReceived', notification => {
        const data = notification?.data || {};
        try { onForeground(pushTargetForData(data), data, notification); } catch { /* si ignora */ }
      });
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: 'listener-falliti' };
  }
}
