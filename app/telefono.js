// -------------------------------------------------------------------
// TELEFONO E CONTATTI (release 1.7.0) — accesso con numero di
// telefono (Firebase Phone Auth) e scoperta dei contatti già
// iscritti con confronto SOLO in forma cifrata (hash), come
// WhatsApp.
//
// PRIVACY, in chiaro:
// - il numero di telefono NON viene mai scritto su Firestore: sul
//   profilo e nell'indice di scoperta vive solo il suo hash
//   SHA-256 (phoneHash). Il numero vero sta solo in Firebase
//   Authentication, nel record dell'account.
// - la rubrica NON lascia mai il telefono: i numeri dei contatti
//   vengono normalizzati e cifrati (hash) SUL DISPOSITIVO, e al
//   server arrivano solo gli hash, confrontati con la collezione
//   «phoneIndex» (documento = hash, contenuto = solo lo uid).
//   Con un hash non si risale al numero (SHA-256 non si inverte);
//   chi conosce già un numero può solo verificare se è iscritto,
//   che è esattamente la funzione «contatti già su Mani nel Mondo».
//
// Il servizio Firebase usa l'SDK «compat» già caricato dall'app
// (auth.signInWithPhoneNumber / user.linkWithPhoneNumber con
// RecaptchaVerifier invisibile). L'attivazione del provider
// «Phone» nella Console Firebase e la verifica dell'app Android
// (impronte SHA in Console) sono passi esterni al codice: senza,
// l'invio dell'SMS risponde con l'errore vero di Firebase, che
// l'app mostra come dettaglio tecnico (mai un fallimento muto).
// -------------------------------------------------------------------

export const DEFAULT_CALLING_CODES = {
  IT: '39', FR: '33', DE: '49', ES: '34', GB: '44', US: '1', CH: '41',
  AT: '43', BE: '32', NL: '31', PT: '351', GR: '30', PL: '48', RO: '40'
};

// Normalizza un numero scritto dall'utente in formato E.164
// («+39 333 1234567» → «+393331234567»). Accetta: prefisso «+»,
// prefisso «00», prefisso internazionale senza «+» (39…), numero
// nazionale italiano (3…) con prefisso di default. Restituisce
// '' se il numero non è plausibile.
export function normalizePhoneNumber(raw, country = 'IT') {
  let digits = String(raw || '').replace(/[\s.()\-]/g, '');
  if (!digits) return '';
  if (digits.startsWith('00')) digits = `+${digits.slice(2)}`;
  if (digits.startsWith('+')) {
    digits = `+${digits.slice(1).replace(/\D/g, '')}`;
  } else {
    digits = digits.replace(/\D/g, '');
    if (!digits) return '';
    const calling = DEFAULT_CALLING_CODES[String(country || 'IT').toUpperCase()] || '39';
    // Numero già completo del prefisso internazionale (es. 39…):
    // si riconosce perché più lungo di un nazionale e inizia col
    // prefisso del Paese scelto o con un «3» NON italiano… per
    // prudenza: se inizia col prefisso atteso ed è lungo almeno
    // prefisso+8 cifre, è già internazionale.
    if (digits.startsWith(calling) && digits.length >= calling.length + 8) {
      digits = `+${digits}`;
    } else {
      digits = `+${calling}${digits.replace(/^0+/, '')}`;
    }
  }
  return /^\+[1-9]\d{7,14}$/.test(digits) ? digits : '';
}

// Hash SHA-256 (esadecimale) di un testo, calcolato sul
// dispositivo. Restituisce '' se WebCrypto non è disponibile
// (contesto non sicuro): in quel caso la funzione contatti si
// dichiara non disponibile invece di inviare numeri in chiaro.
export async function sha256Hex(text) {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle || typeof subtle.digest !== 'function') return '';
  const data = new TextEncoder().encode(String(text));
  const digest = await subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}

// Hash del numero normalizzato: è l'unica forma in cui il numero
// viaggia verso il server e viene salvata.
export async function phoneHash(raw, country = 'IT') {
  const normalized = normalizePhoneNumber(raw, country);
  if (!normalized) return '';
  return sha256Hex(normalized);
}

// Maschera un numero per mostrarlo senza esporlo per intero:
// «+39 333 ••• 4567».
export function maskPhoneNumber(raw) {
  const normalized = normalizePhoneNumber(raw);
  if (!normalized) return '';
  const tail = normalized.slice(-4);
  const head = normalized.slice(0, normalized.length - 7);
  return `${head} ••• ${tail}`;
}

const PHONE_AUTH_ERRORS = {
  'auth/invalid-phone-number': 'Numero di telefono non valido: controlla prefisso e cifre.',
  'auth/missing-phone-number': 'Manca il numero di telefono.',
  'auth/quota-exceeded': 'Troppe richieste SMS per oggi: riprova domani.',
  'auth/too-many-requests': 'Troppi tentativi: riprova tra qualche minuto.',
  'auth/code-expired': 'Il codice SMS è scaduto: richiedine uno nuovo.',
  'auth/invalid-verification-code': 'Codice SMS non corretto: controlla e riprova.',
  'auth/invalid-verification-id': 'Sessione SMS scaduta: richiedi un nuovo codice.',
  'auth/credential-already-in-use': 'Questo numero è già collegato a un altro account.',
  'auth/provider-already-linked': 'Hai già collegato un numero di telefono a questo account.',
  'auth/email-already-in-use': 'Esiste già un account con questa email.',
  'auth/requires-recent-login': 'Per sicurezza, esci e rientra prima di collegare il numero.',
  'auth/captcha-check-failed': 'Verifica anti-robot non riuscita: riprova.',
  'auth/network-request-failed': 'Connessione assente: riprova quando sei online.',
  'auth/billing-not-enabled': 'Invio SMS non attivo sul progetto: va completata l’attivazione in Console Firebase.',
  'auth/unverified-email': 'Email non verificata.'
};

export function phoneAuthError(error) {
  const code = error && typeof error.code === 'string' ? error.code : '';
  const errors = [PHONE_AUTH_ERRORS[code] || 'Operazione non riuscita: riprova.'];
  if (code) errors.push(`Dettaglio tecnico: ${code}`);
  return errors;
}

// Servizio telefono su Firebase (Auth + Firestore via SDK compat).
// deps: { auth, db, sdk, ensureProfile(uid, seed), loadProfile(uid) }
// - ensureProfile: crea il documento profilo se manca (stessa
//   forma della registrazione email) e scrive phoneHash + indice.
// - loadProfile: legge il profilo pubblico per uid.
export function createFirebasePhoneService({ auth, db, sdk, ensureProfile, loadProfile } = {}) {
  if (!auth || !db) throw new Error('createFirebasePhoneService richiede Auth e Firestore.');
  let verifier = null;
  let confirmation = null;
  let pendingPhone = '';

  const clearVerifier = () => {
    try { verifier?.clear?.(); } catch { /* già chiuso */ }
    verifier = null;
  };

  const newVerifier = containerId => {
    clearVerifier();
    const RecaptchaVerifier = sdk?.auth?.RecaptchaVerifier;
    if (typeof RecaptchaVerifier !== 'function') return null;
    verifier = new RecaptchaVerifier(containerId || 'recaptcha-container', { size: 'invisible' });
    return verifier;
  };

  const writeIndex = async (uid, hash) => {
    if (!hash) return;
    await db.collection('phoneIndex').doc(hash).set({ uid, updatedAt: new Date().toISOString() });
  };

  const savePhoneHash = async (uid, phone) => {
    const hash = await phoneHash(phone);
    if (!hash) return '';
    await db.collection('profiles').doc(uid).set({ phoneHash: hash, updatedAt: new Date().toISOString() }, { merge: true });
    await writeIndex(uid, hash);
    return hash;
  };

  const sendCode = async (phone, { link = false, containerId } = {}) => {
    const normalized = normalizePhoneNumber(phone);
    if (!normalized) return { ok: false, errors: ['Numero di telefono non valido: usa il formato internazionale, es. +39 333 1234567.'] };
    const appVerifier = newVerifier(containerId);
    if (!appVerifier) return { ok: false, errors: ['Verifica anti-robot non disponibile in questo ambiente: l’accesso con telefono non può partire da qui.'] };
    try {
      if (link) {
        const user = auth.currentUser;
        if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
        confirmation = await user.linkWithPhoneNumber(normalized, appVerifier);
      } else {
        confirmation = await auth.signInWithPhoneNumber(normalized, appVerifier);
      }
      pendingPhone = normalized;
      return { ok: true, errors: [], phone: normalized };
    } catch (error) {
      clearVerifier();
      confirmation = null;
      return { ok: false, errors: phoneAuthError(error) };
    }
  };

  return {
    // Accesso/registrazione: invia l'SMS (passo 1 di 2).
    sendCodeForSignIn(phone, options = {}) {
      return sendCode(phone, { ...options, link: false });
    },
    // Collegamento al proprio account: invia l'SMS (passo 1 di 2).
    sendCodeForLink(phone, options = {}) {
      return sendCode(phone, { ...options, link: true });
    },

    // Conferma del codice (passo 2 di 2). Per un numero mai visto
    // crea l'account: se il profilo manca, lo crea dal «seed»
    // (nome, mestiere, Paese raccolti nel modulo di registrazione
    // con telefono). Per un account email esistente che ha
    // collegato il numero, l'accesso col telefono entra nello
    // STESSO account (stesso uid): non si perde nulla.
    async confirmSignIn(code, profileSeed = null) {
      if (!confirmation) return { ok: false, errors: ['Nessun codice SMS in attesa: richiedi prima l’invio del codice.'] };
      const clean = String(code || '').trim();
      if (!/^\d{4,8}$/.test(clean)) return { ok: false, errors: ['Codice SMS non valido: inserisci le cifre ricevute via SMS.'] };
      try {
        const credential = await confirmation.confirm(clean);
        const user = credential.user;
        const existing = typeof loadProfile === 'function' ? await loadProfile(user.uid) : null;
        if (!existing && typeof ensureProfile === 'function') {
          await ensureProfile(user.uid, profileSeed || {});
        }
        await savePhoneHash(user.uid, user.phoneNumber || pendingPhone);
        const profile = typeof loadProfile === 'function' ? await loadProfile(user.uid) : existing;
        confirmation = null;
        pendingPhone = '';
        clearVerifier();
        return { ok: true, errors: [], user: profile, isNewUser: !existing };
      } catch (error) {
        return { ok: false, errors: phoneAuthError(error) };
      }
    },

    // Conferma del collegamento: il numero diventa un accesso in
    // più dello stesso account; profilo e contenuti non cambiano.
    async confirmLink(code) {
      if (!confirmation) return { ok: false, errors: ['Nessun codice SMS in attesa: richiedi prima l’invio del codice.'] };
      const clean = String(code || '').trim();
      if (!/^\d{4,8}$/.test(clean)) return { ok: false, errors: ['Codice SMS non valido: inserisci le cifre ricevute via SMS.'] };
      try {
        const credential = await confirmation.confirm(clean);
        const user = credential.user;
        await savePhoneHash(user.uid, user.phoneNumber || pendingPhone);
        confirmation = null;
        pendingPhone = '';
        clearVerifier();
        return { ok: true, errors: [], phone: user.phoneNumber || '' };
      } catch (error) {
        return { ok: false, errors: phoneAuthError(error) };
      }
    },

    // Numero collegato all'account corrente (da Firebase Auth,
    // mai da Firestore), o '' se non c'è.
    currentPhone() {
      return auth.currentUser?.phoneNumber || '';
    },

    // Scollega il numero: via da Auth, hash via dal profilo e
    // dall'indice di scoperta.
    async unlinkPhone() {
      const user = auth.currentUser;
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      try {
        const phone = user.phoneNumber || pendingPhone;
        const hash = phone ? await phoneHash(phone) : '';
        await user.unlink('phone');
        await db.collection('profiles').doc(user.uid).set({ phoneHash: '', updatedAt: new Date().toISOString() }, { merge: true });
        if (hash) await db.collection('phoneIndex').doc(hash).delete();
        return { ok: true, errors: [] };
      } catch (error) {
        return { ok: false, errors: phoneAuthError(error) };
      }
    },

    // Scoperta contatti: riceve SOLO hash (calcolati sul
    // dispositivo) e restituisce gli uid iscritti corrispondenti.
    // Le letture vanno a blocchi di 30 (limite delle query «in»).
    async findUsersByHashes(hashes) {
      const unique = [...new Set((hashes || []).filter(h => typeof h === 'string' && /^[a-f0-9]{64}$/.test(h)))];
      const found = [];
      const documentId = sdk?.firestore?.FieldPath?.documentId?.();
      for (let i = 0; i < unique.length; i += 30) {
        const chunk = unique.slice(i, i + 30);
        const query = documentId
          ? db.collection('phoneIndex').where(documentId, 'in', chunk)
          : db.collection('phoneIndex').where('__name__', 'in', chunk);
        const snap = await query.get();
        if (snap && typeof snap.forEach === 'function') {
          snap.forEach(doc => {
            const data = typeof doc.data === 'function' ? doc.data() : {};
            if (data && data.uid) found.push({ hash: doc.id, uid: String(data.uid) });
          });
        }
      }
      return found;
    }
  };
}

// Prepara i contatti della rubrica per il confronto: normalizza
// e cifra ogni numero SUL DISPOSITIVO. I contatti senza numero
// valido vengono scartati; i duplicati (stesso numero) uniti.
// contacts: [{ name, tel: string[] | string }]
export async function prepareContactsForLookup(contacts, country = 'IT') {
  const byHash = new Map();
  for (const contact of contacts || []) {
    const tels = Array.isArray(contact?.tel) ? contact.tel : [contact?.tel];
    for (const tel of tels) {
      const normalized = normalizePhoneNumber(tel, country);
      if (!normalized) continue;
      const hash = await sha256Hex(normalized);
      if (!hash) continue;
      if (!byHash.has(hash)) byHash.set(hash, { name: String(contact?.name || '').trim() || normalized, phone: normalized, hash });
    }
  }
  return [...byHash.values()];
}

// Il Contact Picker del browser è disponibile? (Android/Chrome:
// l'utente sceglie lui quali contatti condividere con l'app.)
export function contactsPickerAvailable() {
  return typeof navigator !== 'undefined' && 'contacts' in navigator && typeof navigator.contacts?.select === 'function';
}
