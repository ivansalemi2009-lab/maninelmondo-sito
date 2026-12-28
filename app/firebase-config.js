// CONFIGURAZIONE FIREBASE — innesto cloud della versione definitiva.
//
// Stato reale (2026-12-26): il progetto Firebase «mani-nel-mondo» ESISTE
// (creato con l'account Google di Ivan, piano gratuito Spark).
// Servizi attivi nel progetto: Authentication (email/password) e
// Firestore (sede eur3, Europa, modalità di produzione).
// Firebase Storage NON è attivo: su Spark non si può attivare (richiede
// il piano Blaze con fatturazione). Per foto e video Ivan ha deciso
// «spazio gratuito a parte» (vedi src/media.js e il piano, Blocco 2):
// il campo storageBucket qui sotto è quello assegnato da Firebase alla
// registrazione dell'app Web, ma il servizio Storage resta spento
// finché il progetto è su Spark.
//
// CONFIGURAZIONE VERA INSERITA (2026-12-26): l'app Web «Mani nel Mondo
// Web» è stata registrata nella Console Firebase del progetto
// «mani-nel-mondo» e i valori qui sotto sono quelli ufficiali mostrati
// dalla Console. Sono chiavi pubbliche di configurazione dell'app (come
// in ogni app Firebase per il web): identificano il progetto, NON sono
// password e NON danno accesso da sole — la protezione vera sta nelle
// regole di sicurezza Firestore (file firestore.rules alla radice del
// progetto, da applicare in Console) e nelle regole di Authentication.
// Con questi valori isFirebaseConfigured() restituisce true e all'avvio
// l'app prepara il backend cloud (src/firebase.js).

export const FIREBASE_CONFIG_PLACEHOLDER = 'DA COMPILARE dalla Console Firebase';

export const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyAoSAhBhdk1bUZoFKFLnlswPKWj94b00NA',
  authDomain: 'mani-nel-mondo.firebaseapp.com',
  projectId: 'mani-nel-mondo',
  storageBucket: 'mani-nel-mondo.firebasestorage.app',
  messagingSenderId: '238225398946',
  appId: '1:238225398946:web:284f9d655404d434b90bfb'
};

// Campi indispensabili per accendere l'innesto cloud (Auth + Firestore).
// storageBucket e messagingSenderId non sono richiesti: Storage resta
// fuori (spazio media esterno) e le push FCM arrivano in un passo dopo.
export const FIREBASE_REQUIRED_FIELDS = ['apiKey', 'authDomain', 'projectId', 'appId'];

export function isFirebaseConfigured(config) {
  const data = config && typeof config === 'object' ? config : {};
  return FIREBASE_REQUIRED_FIELDS.every(field => {
    const value = data[field];
    return typeof value === 'string' && value.trim() !== '' && !value.includes(FIREBASE_CONFIG_PLACEHOLDER);
  });
}

export function firebaseConfigStatus(config) {
  const data = config && typeof config === 'object' ? config : {};
  const missing = FIREBASE_REQUIRED_FIELDS.filter(field => {
    const value = data[field];
    return typeof value !== 'string' || value.trim() === '' || value.includes(FIREBASE_CONFIG_PLACEHOLDER);
  });
  return { configured: missing.length === 0, missing };
}
