// Livello servizi ACCOUNT — fondamenta Blocco 1 della versione definitiva.
//
// Interfaccia unica verso il backend account:
//   register(input) / login(credenziali) / logout() / currentUser()
//   updateProfile(patch) / changePassword(...) / deleteAccount()
//
// Adapter attivo: LOCALE. Gli utenti sono salvati sul dispositivo
// (localStorage o memoria) e le password NON sono mai in chiaro: viene
// salvato solo hash SHA-256 con salt casuale per utente, calcolato lato
// client. Onestà tecnica: questo hash locale è una fondamenta, non è
// sicurezza da produzione. Quando Ivan crea il progetto Firebase, si
// scrive un adapter Firebase Auth con la stessa interfaccia e le
// schermate restano identiche; la sicurezza vera (hash lato server,
// verifica email, recupero password) la darà Firebase.

export const ACCOUNT_STORAGE_KEY = 'mani-nel-mondo-account-v1';

const ACCOUNT_LIMITS = { name: 60, occupation: 80, country: 80, bio: 280, passwordMin: 8, passwordMax: 128 };

export function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: key => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => { map.set(key, String(value)); },
    removeItem: key => { map.delete(key); }
  };
}

function accountDefaultStorage() {
  try { if (globalThis.localStorage) return globalThis.localStorage; } catch { /* ambiente senza localStorage */ }
  return createMemoryStorage();
}

function accountNormalizeEmail(value) {
  return String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

function accountRandomHex(bytes) {
  const size = bytes || 16;
  const cryptoObj = globalThis.crypto;
  if (cryptoObj?.getRandomValues) {
    const data = new Uint8Array(size);
    cryptoObj.getRandomValues(data);
    return [...data].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  let out = '';
  for (let i = 0; i < size * 2; i++) out += Math.floor(Math.random() * 16).toString(16);
  return out;
}

async function accountSha256Hex(text) {
  const subtle = globalThis.crypto?.subtle;
  if (subtle?.digest) {
    const buffer = await subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(buffer)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  // Ripiego non crittografico, solo per ambienti senza WebCrypto:
  // NON usare come sicurezza, serve a non salvare mai testo in chiaro.
  let h = 0x811c9dc5;
  const input = String(text);
  let out = '';
  for (let round = 0; round < 4; round++) {
    for (let i = 0; i < input.length; i++) {
      h ^= input.charCodeAt(i) + round;
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    out += h.toString(16).padStart(8, '0');
  }
  return out;
}

async function accountHashPassword(password, salt) {
  return accountSha256Hex(`${salt}:${String(password ?? '')}`);
}

export function validateRegistration(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  const name = String(data.name ?? '').trim();
  const email = accountNormalizeEmail(data.email);
  const password = String(data.password ?? '');
  const passwordConfirm = String(data.passwordConfirm ?? '');
  if (!name) errors.push('Inserisci il tuo nome.');
  if (name.length > ACCOUNT_LIMITS.name) errors.push(`Nome troppo lungo: massimo ${ACCOUNT_LIMITS.name} caratteri.`);
  if (!email) errors.push('Inserisci la tua email.');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.push('Email non valida: controlla il formato.');
  if (!String(data.occupation ?? '').trim()) errors.push('Scegli o scrivi il tuo mestiere.');
  if (String(data.occupation ?? '').length > ACCOUNT_LIMITS.occupation) errors.push(`Mestiere troppo lungo: massimo ${ACCOUNT_LIMITS.occupation} caratteri.`);
  if (!String(data.country ?? '').trim()) errors.push('Scegli il tuo Paese.');
  if (String(data.country ?? '').length > ACCOUNT_LIMITS.country) errors.push(`Paese troppo lungo: massimo ${ACCOUNT_LIMITS.country} caratteri.`);
  if (password.length < ACCOUNT_LIMITS.passwordMin) errors.push(`Password troppo corta: minimo ${ACCOUNT_LIMITS.passwordMin} caratteri.`);
  if (password.length > ACCOUNT_LIMITS.passwordMax) errors.push(`Password troppo lunga: massimo ${ACCOUNT_LIMITS.passwordMax} caratteri.`);
  if (passwordConfirm && password !== passwordConfirm) errors.push('Le due password non coincidono.');
  return errors;
}

export function validateLogin(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!accountNormalizeEmail(data.email)) errors.push('Inserisci la tua email.');
  if (!String(data.password ?? '')) errors.push('Inserisci la password.');
  return errors;
}

// Controllo di formato della partita IVA italiana (11 cifre con
// cifra di controllo): duplicato minimo locale per non creare
// cicli di importazione col modulo Shop.
function accountIsValidVat(value) {
  const vat = String(value ?? '').replace(/\s+/g, '');
  if (!/^\d{11}$/.test(vat)) return false;
  let total = 0;
  for (let i = 0; i < 10; i++) {
    const digit = Number(vat[i]);
    if (i % 2 === 0) total += digit;
    else { const doubled = digit * 2; total += doubled > 9 ? doubled - 9 : doubled; }
  }
  return (10 - (total % 10)) % 10 === Number(vat[10]);
}

export function validateProfileUpdate(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (data.name !== undefined && !String(data.name).trim()) errors.push('Il nome non può essere vuoto.');
  if (String(data.name ?? '').length > ACCOUNT_LIMITS.name) errors.push(`Nome troppo lungo: massimo ${ACCOUNT_LIMITS.name} caratteri.`);
  if (String(data.occupation ?? '').length > ACCOUNT_LIMITS.occupation) errors.push(`Mestiere troppo lungo: massimo ${ACCOUNT_LIMITS.occupation} caratteri.`);
  if (String(data.country ?? '').length > ACCOUNT_LIMITS.country) errors.push(`Paese troppo lungo: massimo ${ACCOUNT_LIMITS.country} caratteri.`);
  if (String(data.bio ?? '').length > ACCOUNT_LIMITS.bio) errors.push(`Presentazione troppo lunga: massimo ${ACCOUNT_LIMITS.bio} caratteri.`);
  if (data.sellerBusinessName !== undefined && String(data.sellerBusinessName).length > 120) errors.push('Ragione sociale troppo lunga: massimo 120 caratteri.');
  if (data.sellerVat !== undefined && String(data.sellerVat).trim() && !accountIsValidVat(data.sellerVat)) errors.push('Partita IVA non valida: servono 11 cifre con cifra di controllo corretta.');
  if (data.sellerPlan !== undefined && !['', 'lancio_gratuito'].includes(data.sellerPlan)) errors.push('Piano commerciante non valido.');
  if (data.sellerActive !== undefined && typeof data.sellerActive !== 'boolean') errors.push('Stato commerciante non valido.');
  if (data.stripeAccountId !== undefined && String(data.stripeAccountId).length > 100) errors.push('Account Stripe non valido.');
  if (data.stripeOnboarded !== undefined && typeof data.stripeOnboarded !== 'boolean') errors.push('Stato pagamenti Stripe non valido.');
  if (data.pushToken !== undefined && String(data.pushToken).length > 4096) errors.push('Token notifiche push non valido.');
  if (data.photoURL !== undefined && String(data.photoURL).length > 2048) errors.push('Indirizzo della foto profilo non valido.');
  return errors;
}

function accountCleanUser(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const strings = {};
  for (const key of ['id', 'email', 'name', 'occupation', 'country', 'bio', 'salt', 'passwordHash', 'createdAt', 'updatedAt', 'sellerBusinessName', 'sellerVat', 'sellerPlan', 'stripeAccountId', 'pushToken', 'photoURL', 'lastSeenAt']) {
    if (typeof raw[key] === 'string') strings[key] = raw[key];
  }
  if (!strings.id || !strings.email || !strings.passwordHash || !strings.salt) return null;
  return { bio: '', occupation: '', country: '', sellerBusinessName: '', sellerVat: '', sellerPlan: '', stripeAccountId: '', photoURL: '', ...strings, sellerActive: raw.sellerActive === true, stripeOnboarded: raw.stripeOnboarded === true };
}

export function sanitizeAccountStore(value) {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const users = (Array.isArray(source.users) ? source.users : []).map(accountCleanUser).filter(Boolean);
  const session = source.session && typeof source.session === 'object' && !Array.isArray(source.session)
    && typeof source.session.userId === 'string' && typeof source.session.token === 'string'
    ? { userId: source.session.userId, token: source.session.token, createdAt: typeof source.session.createdAt === 'string' ? source.session.createdAt : '' }
    : null;
  return { users, session };
}

export function publicAccountUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    occupation: user.occupation || '',
    country: user.country || '',
    bio: user.bio || '',
    sellerActive: user.sellerActive === true,
    sellerBusinessName: user.sellerBusinessName || '',
    sellerVat: user.sellerVat || '',
    sellerPlan: user.sellerPlan || '',
    stripeAccountId: user.stripeAccountId || '',
    stripeOnboarded: user.stripeOnboarded === true,
    photoURL: user.photoURL || '',
    lastSeenAt: user.lastSeenAt || '',
    createdAt: user.createdAt || '',
    updatedAt: user.updatedAt || ''
  };
}

// ---------------------------------------------------------------
// COFONDATRICE (decisione di Ivan, 2026-12-31): Gaia Salemi è
// cofondatrice di Mani nel Mondo e deve risultarlo in app, sul
// suo profilo visto da lei e visto dagli altri. Il riconoscimento
// passa dall'EMAIL DI REGISTRAZIONE: è il dato stabile presente
// in OGNI forma di profilo che l'app maneggia (account locali via
// publicAccountUser e profili cloud via fbPublicProfile portano
// entrambi il campo email), quindi il distintivo si accende da
// solo sul profilo giusto senza toccare dati salvati né regole.
// SOLO il suo account: nessun altro profilo mostra la dicitura.
// ---------------------------------------------------------------
export const COFOUNDER_EMAIL = 'salemigaia3@gmail.com';
export const COFOUNDER_ROLE_LABEL = 'Cofondatrice';

export function isCofounderProfile(profile) {
  if (!profile || typeof profile !== 'object') return false;
  return accountNormalizeEmail(profile.email) === COFOUNDER_EMAIL;
}

// Dicitura di ruolo da mostrare accanto/sotto il nome del
// profilo: «Cofondatrice» solo per l'account della cofondatrice,
// stringa vuota per chiunque altro.
export function profileRoleLabel(profile) {
  return isCofounderProfile(profile) ? COFOUNDER_ROLE_LABEL : '';
}

export function createAccountService(storage = accountDefaultStorage()) {
  const load = () => {
    try { return sanitizeAccountStore(JSON.parse(storage.getItem(ACCOUNT_STORAGE_KEY) || '{}')); }
    catch { return { users: [], session: null }; }
  };
  const save = store => storage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(store));

  const findByEmail = (store, email) => store.users.find(u => u.email === accountNormalizeEmail(email));
  const sessionUser = store => (store.session ? store.users.find(u => u.id === store.session.userId) || null : null);
  const openSession = (store, userId) => {
    store.session = { userId, token: accountRandomHex(24), createdAt: new Date().toISOString() };
  };

  return {
    async register(input) {
      const errors = validateRegistration(input);
      if (errors.length) return { ok: false, errors };
      const store = load();
      const email = accountNormalizeEmail(input.email);
      if (findByEmail(store, email)) return { ok: false, errors: ['Esiste già un account con questa email su questo dispositivo.'] };
      const salt = accountRandomHex(16);
      const now = new Date().toISOString();
      const user = {
        id: `user-${Date.now()}-${accountRandomHex(6)}`,
        email,
        name: String(input.name).trim(),
        occupation: String(input.occupation).trim(),
        country: String(input.country).trim(),
        bio: '',
        salt,
        passwordHash: await accountHashPassword(input.password, salt),
        createdAt: now,
        updatedAt: now
      };
      store.users.push(user);
      openSession(store, user.id);
      save(store);
      return { ok: true, errors: [], user: publicAccountUser(user) };
    },

    async login(input) {
      const errors = validateLogin(input);
      if (errors.length) return { ok: false, errors };
      const store = load();
      const user = findByEmail(store, input.email);
      if (!user) return { ok: false, errors: ['Nessun account con questa email su questo dispositivo.'] };
      const hash = await accountHashPassword(input.password, user.salt);
      if (hash !== user.passwordHash) return { ok: false, errors: ['Password non corretta.'] };
      openSession(store, user.id);
      save(store);
      return { ok: true, errors: [], user: publicAccountUser(user) };
    },

    logout() {
      const store = load();
      store.session = null;
      save(store);
      return { ok: true, errors: [] };
    },

    currentUser() {
      return publicAccountUser(sessionUser(load()));
    },

    async updateProfile(patch) {
      const errors = validateProfileUpdate(patch);
      if (errors.length) return { ok: false, errors };
      const store = load();
      const user = sessionUser(store);
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      for (const key of ['name', 'occupation', 'country', 'bio', 'sellerBusinessName', 'sellerVat', 'sellerPlan', 'stripeAccountId', 'pushToken', 'photoURL']) {
        if (patch[key] !== undefined) user[key] = String(patch[key]).trim();
      }
      if (patch.sellerActive !== undefined) user.sellerActive = patch.sellerActive === true;
      if (patch.stripeOnboarded !== undefined) user.stripeOnboarded = patch.stripeOnboarded === true;
      user.updatedAt = new Date().toISOString();
      save(store);
      return { ok: true, errors: [], user: publicAccountUser(user) };
    },

    // Battito di presenza (release 1.4.8): come nel servizio
    // cloud, scrive lastSeenAt sul proprio profilo (qui locale).
    async touchPresence() {
      const store = load();
      const user = sessionUser(store);
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      user.lastSeenAt = new Date().toISOString();
      save(store);
      return { ok: true, errors: [], user: publicAccountUser(user) };
    },

    async changePassword(input) {
      const store = load();
      const user = sessionUser(store);
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      const current = await accountHashPassword(input?.currentPassword, user.salt);
      if (current !== user.passwordHash) return { ok: false, errors: ['La password attuale non è corretta.'] };
      const next = String(input?.newPassword ?? '');
      if (next.length < ACCOUNT_LIMITS.passwordMin) return { ok: false, errors: [`Password troppo corta: minimo ${ACCOUNT_LIMITS.passwordMin} caratteri.`] };
      if (next.length > ACCOUNT_LIMITS.passwordMax) return { ok: false, errors: [`Password troppo lunga: massimo ${ACCOUNT_LIMITS.passwordMax} caratteri.`] };
      user.salt = accountRandomHex(16);
      user.passwordHash = await accountHashPassword(next, user.salt);
      user.updatedAt = new Date().toISOString();
      save(store);
      return { ok: true, errors: [] };
    },

    deleteAccount() {
      const store = load();
      const user = sessionUser(store);
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      store.users = store.users.filter(u => u.id !== user.id);
      store.session = null;
      save(store);
      return { ok: true, errors: [] };
    }
  };
}
