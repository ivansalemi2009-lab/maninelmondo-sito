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
// E le risorse google-services sono nell'AAB). La spedizione resta
// comunque gated lato server finché su Render non c'è
// FIREBASE_SERVICE_ACCOUNT_JSON (passo di Ivan).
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
