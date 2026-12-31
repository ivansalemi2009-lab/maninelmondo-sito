import { extractHashtags } from './core.js';
import { normalizeMusicSelection } from './music.js';

// Livello servizi VIDEO — fondamenta Blocco 2 della versione definitiva.
//
// Struttura di caricamento e riproduzione dei video degli utenti:
// validazione del file, scheda video nell'archivio dati unico (Blocco 4),
// stati del video e riproduzione. Adapter attivo: LOCALE — il file resta
// sul dispositivo e viene riprodotto con un URL oggetto di sessione
// (createObjectURL), quindi il player nel feed è vero ma il video non
// lascia il telefono. Punto di innesto cloud dichiarato: l'adapter per
// lo spazio foto/video esterno qui sotto. Nota di stato (2026-12-26):
// Firebase Storage NON si usa, perché sul piano Spark non è attivabile
// (richiede Blaze con fatturazione); Ivan ha deciso «spazio gratuito a
// parte», così gli utenti pubblicano foto e video senza problemi e
// senza carta. Servizio consigliato: Cloudinary (vedi piano, Blocco 2).

export const VIDEO_LIMITS = {
  maxBytes: 200 * 1024 * 1024,
  maxDurationSec: 300,
  mimeTypes: ['video/mp4', 'video/webm', 'video/quicktime', 'video/3gpp']
};

export const VIDEO_STATES = ['locale', 'in-revisione', 'pubblico', 'nascosto'];

export function validateVideoFile(meta) {
  const data = meta && typeof meta === 'object' ? meta : {};
  const errors = [];
  const type = String(data.type ?? '');
  if (!type.startsWith('video/')) errors.push('Scegli un file video valido.');
  if (type.startsWith('video/') && VIDEO_LIMITS.mimeTypes.length && !VIDEO_LIMITS.mimeTypes.includes(type) && type !== '') {
    // Tipi video rari ma legittimi: avviso morbido, non blocco.
    if (!/^video\/[a-z0-9.+-]+$/i.test(type)) errors.push('Formato video non riconosciuto.');
  }
  const size = Number(data.size);
  if (!Number.isFinite(size) || size <= 0) errors.push('Dimensione del video non valida.');
  if (Number.isFinite(size) && size > VIDEO_LIMITS.maxBytes) errors.push('Video troppo grande: massimo 200 MB.');
  const duration = Number(data.durationSec);
  if (data.durationSec !== undefined && (!Number.isFinite(duration) || duration <= 0)) errors.push('Durata del video non valida.');
  if (Number.isFinite(duration) && duration > VIDEO_LIMITS.maxDurationSec) errors.push('Video troppo lungo: massimo 5 minuti.');
  return errors;
}

// SPAZIO FOTO/VIDEO ESTERNO — adapter per un servizio gratuito a parte.
//
// Interfaccia unica: upload(file, meta) -> { ok, remoteUrl, publicId }
// e remove(remoteId). Adapter preparato: Cloudinary, scelto perché il
// suo piano gratuito è fatto per foto e video brevi di un social
// (caricamento diretto dall'app con preset non firmato, consegna da
// rete CDN, anteprime e conversioni incluse) e per partire non chiede
// carta né fatturazione. I valori in EXTERNAL_MEDIA_CONFIG sono
// quelli VERI dell'account Cloudinary gratuito di Ivan (piano Free,
// 0 €, nessun pagamento), creato nella console del servizio:
// nome cloud «wdfsa7tx», preset di caricamento NON firmato
// «mani_unsigned», cartella «mani-nel-mondo». Con questi valori
// isExternalMediaConfigured() è true e i servizi media caricano
// foto e video sullo spazio esterno; nome cloud e preset non
// firmato sono valori pubblici di configurazione (il preset non
// firmato è fatto apposta per il caricamento diretto dall'app),
// non credenziali segrete.

export const MEDIA_CONFIG_PLACEHOLDER = 'DA COMPILARE';

export const EXTERNAL_MEDIA_CONFIG = {
  provider: 'cloudinary',
  cloudName: 'wdfsa7tx',
  uploadPreset: 'mani_unsigned',
  folder: 'mani-nel-mondo'
};

export function isExternalMediaConfigured(config = EXTERNAL_MEDIA_CONFIG) {
  // DIFETTO 1.4.5 (prova reale di Ivan): senza argomento la funzione
  // deve leggere la configurazione COMPILATA qui sopra. Fino alla
  // 1.4.5 il parametro non aveva default e le due chiamate senza
  // argomento (src/app.js e src/firebase.js, cloudMediaStorageAdapter)
  // ricevevano un oggetto vuoto: risultato «non configurato» SEMPRE,
  // adapter nullo e allegati chat bloccati col messaggio «Lo spazio
  // per foto e video non è configurato» anche con Cloudinary a posto.
  const data = config && typeof config === 'object' ? config : {};
  return ['cloudName', 'uploadPreset'].every(field => typeof data[field] === 'string' && data[field].trim() !== '' && !data[field].includes(MEDIA_CONFIG_PLACEHOLDER));
}

export function createCloudinaryMediaStorage(config = EXTERNAL_MEDIA_CONFIG, fetchImpl) {
  const doFetch = fetchImpl || ((...args) => globalThis.fetch(...args));
  return {
    name: 'cloudinary',

    async upload(file, meta = {}) {
      if (!isExternalMediaConfigured(config)) return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato: servono nome cloud e preset di caricamento.'] };
      if (!file) return { ok: false, errors: ['Nessun file da caricare.'] };
      const form = new FormData();
      form.append('file', file);
      form.append('upload_preset', config.uploadPreset);
      if (meta.folder) form.append('folder', String(meta.folder));
      try {
        const response = await doFetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/auto/upload`, { method: 'POST', body: form });
        const payload = typeof response?.json === 'function' ? await response.json().catch(() => null) : null;
        if (!response?.ok || !payload?.secure_url) return { ok: false, errors: ['Caricamento non riuscito: riprova.'] };
        return { ok: true, errors: [], remoteUrl: payload.secure_url, publicId: payload.public_id || null, provider: 'cloudinary' };
      } catch { return { ok: false, errors: ['Connessione assente: il caricamento riesce quando sei online.'] }; }
    },

    async remove() {
      // La cancellazione remota richiede una firma lato server: dall'app
      // si scollega la scheda, la pulizia vera si fa nella console.
      return { ok: false, errors: ['La cancellazione remota si fa dalla console del servizio: qui scollego solo la scheda.'] };
    }
  };
}

// Indirizzo di RIPRODUZIONE dei vocali in chat (difetto della
// prova reale 1.4.6, 2026-12-29 sera): il vocale registrato dal
// telefono viene caricato su Cloudinary come file video/webm
// (opus) e l'indirizzo salvato nel messaggio finisce in «.webm».
// La catena è corretta — file valido, consegna regolare — ma
// alcuni lettori, soprattutto le WebView Android non recentissime,
// non riproducono quel formato dentro il player audio: il vocale
// si vede e resta muto. Cloudinary consegna lo stesso file
// convertito al volo cambiando l'estensione dell'indirizzo: con
// «.mp3» risponde un MP3 vero (audio/mpeg), che si sente ovunque
// (verificato il 2026-12-29: stessa risorsa, estensione .mp3 →
// intestazione ID3 e Content-Type audio/mpeg). La conversione è
// solo in lettura: il file caricato non si tocca, e anche i
// vocali GIÀ inviati tornano a sentirsi, senza reinviarli.
// Indirizzi non Cloudinary o già in un formato comune restano
// invariati.
export function audioPlaybackUrl(url) {
  const raw = String(url || '');
  if (!raw) return raw;
  let parsed;
  try { parsed = new URL(raw); } catch { return raw; }
  if (!/(^|\.)res\.cloudinary\.com$/i.test(parsed.hostname)) return raw;
  if (!parsed.pathname.includes('/upload/')) return raw;
  if (!/\.(webm|ogg|oga|m4a|mp4|opus|wav|aac|3gp|3gpp|amr)$/i.test(parsed.pathname)) return raw;
  parsed.pathname = parsed.pathname.replace(/\.(webm|ogg|oga|m4a|mp4|opus|wav|aac|3gp|3gpp|amr)$/i, '.mp3');
  return parsed.toString();
}

// Nome del file vocale dall'effettivo formato registrato
// (1.7.0): prima TUTTO ciò che non era mp4/ogg diventava
// «.webm» — anche quando il telefono registrava AAC o 3GPP:
// il file arrivava sullo spazio esterno con l'estensione
// sbagliata, veniva classificato male e il ricevente lo
// riproduceva MUTO (difetto vocali della prova reale 1.6.1).
// Ora l'estensione segue il mime vero del registratore.
export function voiceFileNameForMime(mimeType, stamp = Date.now()) {
  const type = String(mimeType || '').toLowerCase();
  const ext = type.includes('mp4') || type.includes('aac') || type.includes('mpeg')
    ? 'm4a'
    : type.includes('webm')
      ? 'webm'
      : type.includes('ogg') || type.includes('opus')
        ? 'ogg'
        : type.includes('3gpp') || type.includes('3gp')
          ? '3gp'
          : type.includes('amr')
            ? 'amr'
            : 'webm';
  return { name: `vocale-${stamp}.${ext}`, ext };
}

// Tipo di allegato chat da un file scelto (release 1.4.8): le
// GIF (image/gif) sono un tipo a sé — si caricano sullo stesso
// spazio esterno delle foto (Cloudinary, endpoint /auto/upload:
// per le immagini conserva il file .gif originale) e in chat si
// rendono con <img>, quindi l'animazione si vede. Prima un file
// .gif finiva nel tipo «foto» senza nome né pulsante dedicati.
export function chatMediaTypeForFile(file) {
  const type = String(file?.type || '');
  if (type === 'image/gif') return 'gif';
  if (type.startsWith('video/')) return 'video';
  if (type.startsWith('image/')) return 'foto';
  return '';
}

export function createUnconfiguredMediaStorage() {
  return {
    name: 'non-configurato',
    async upload() {
      return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato: il file resta sul dispositivo.'] };
    },
    async remove() {
      return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato.'] };
    }
  };
}

export const STORY_TTL_MS = 24 * 60 * 60 * 1000;
export const STORY_MAX_VIDEO_SEC = 120;
export const STORY_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

export function storyExpiresAt(createdAt) {
  const start = new Date(createdAt || Date.now()).getTime();
  return new Date(start + STORY_TTL_MS).toISOString();
}

// Tolleranza per gli orologi dei telefoni sfasati (release 1.4.9):
// createdAt ed expiresAt di una storia li scrive il telefono
// dell'AUTORE col suo orologio. Se quell'orologio è avanti, la
// storia nasce «nel futuro» per chi legge; se è indietro di più di
// 24 ore, la storia nasceva già scaduta per tutti gli ALTRI
// telefoni pur essendo valida per l'autore (una delle ipotesi sul
// difetto «storia di Laura invisibile» della prova reale 1.4.8).
// Regola di lettura robusta: l'età della storia si misura dal suo
// createdAt; un createdAt nel futuro oltre la tolleranza NON fa
// scadere la storia in lettura (scadrà 24 ore dopo il suo createdAt,
// come l'autore l'ha impostata); un expiresAt mancante si ricostruisce
// da createdAt + TTL invece di dichiarare la storia scaduta.
export const STORY_CLOCK_TOLERANCE_MS = 5 * 60 * 1000;

export function isStoryExpired(story, now = new Date()) {
  const t = new Date(now).getTime();
  const created = Date.parse(story?.createdAt || '');
  const expires = Date.parse(story?.expiresAt || '');
  if (Number.isFinite(created)) {
    const age = t - created;
    // Orologio dell'autore avanti oltre la tolleranza: la storia
    // non è ancora «nata» per il mio orologio — non può essere
    // già scaduta.
    if (age < -STORY_CLOCK_TOLERANCE_MS) return false;
    if (age >= STORY_TTL_MS) return true;
    // expiresAt resta valido come limite anticipato, ma solo se
    // coerente col createdAt (mai prima di createdAt stesso).
    if (Number.isFinite(expires) && expires > created && expires <= t) return true;
    return false;
  }
  if (Number.isFinite(expires)) return expires <= t;
  return true;
}

export function validateStoryMedia(mediaType, fileMeta) {
  const data = fileMeta && typeof fileMeta === 'object' ? fileMeta : {};
  const errors = [];
  const type = String(data.type ?? '');
  if (mediaType === 'foto') {
    if (!type.startsWith('image/')) errors.push('Scegli una foto valida.');
    if (type.startsWith('image/') && !STORY_IMAGE_TYPES.includes(type)) errors.push('Formato foto non supportato: usa JPG, PNG o WebP.');
  } else if (mediaType === 'video') {
    errors.push(...validateVideoFile(data));
    if (Number.isFinite(Number(data.durationSec)) && Number(data.durationSec) > STORY_MAX_VIDEO_SEC) errors.push(`Video troppo lungo per una storia: massimo ${STORY_MAX_VIDEO_SEC} secondi.`);
  } else {
    errors.push('La storia deve essere una foto o un video.');
  }
  const size = Number(data.size);
  if (mediaType === 'foto' && Number.isFinite(size) && size > 25 * 1024 * 1024) errors.push('Foto troppo grande: massimo 25 MB.');
  return errors;
}

export function createStoryService(dataStore, options = {}) {
  if (!dataStore) throw new Error('createStoryService richiede l’archivio dati unico (Blocco 4).');
  // URL oggetto di sessione per vedere le proprie storie su questo
  // dispositivo; con lo spazio esterno attivo diventa l'URL remoto.
  const sessionUrls = new Map();
  const mediaStorage = options.storageAdapter || null;

  return {
    createStory(input, fileMeta) {
      const mediaType = input?.mediaType;
      const errors = [...validateStoryMedia(mediaType, fileMeta || {})];
      if (!String(input?.ownerName ?? '').trim()) errors.push('Manca l’autore della storia.');
      if (String(input?.caption ?? '').length > 200) errors.push('Testo della storia troppo lungo: massimo 200 caratteri.');
      // Musica della storia (1.5.1): stesso percorso dei video —
      // la scelta si salva sul documento (musicTrackId/musicTitle),
      // altrimenti si perderebbe alla pubblicazione.
      const music = normalizeMusicSelection(input?.musicTrackId);
      errors.push(...music.errors);
      if (errors.length) return { ok: false, errors };
      const now = new Date();
      const result = dataStore.insert('stories', {
        ownerId: String(input.ownerId || 'locale'),
        ownerName: String(input.ownerName).trim(),
        ownerPhotoURL: String(input.ownerPhotoURL || ''),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        mediaType,
        mimeType: String(fileMeta?.type || ''),
        sizeBytes: Number(fileMeta?.size || 0),
        durationSec: Number.isFinite(Number(fileMeta?.durationSec)) ? Number(fileMeta.durationSec) : null,
        caption: String(input.caption || '').trim(),
        musicTrackId: music.musicTrackId,
        musicTitle: music.musicTitle,
        storage: 'dispositivo',
        remoteUrl: null,
        views: [],
        createdAt: now.toISOString(),
        expiresAt: storyExpiresAt(now)
      });
      return result;
    },

    attachLocalBlob(storyId, objectUrl) {
      if (!storyId || !objectUrl) return { ok: false, errors: ['Storia o anteprima mancanti.'] };
      if (!dataStore.getById('stories', storyId)) return { ok: false, errors: ['Storia non trovata.'] };
      sessionUrls.set(storyId, String(objectUrl));
      return { ok: true, errors: [] };
    },

    async uploadStory(storyId, file) {
      const story = dataStore.getById('stories', storyId);
      if (!story) return { ok: false, errors: ['Storia non trovata.'] };
      if (!mediaStorage) return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato: la storia resta sul dispositivo.'] };
      const result = await mediaStorage.upload(file, { folder: 'mani-nel-mondo/storie' });
      if (!result.ok) return result;
      return dataStore.update('stories', storyId, { storage: mediaStorage.name, remoteUrl: result.remoteUrl, remoteId: result.publicId || null });
    },

    // GIF dal selettore con ricerca (1.5.5): il media è già
    // online (indirizzo del provider), non c'è un file da
    // caricare: si aggancia l'indirizzo remoto alla storia,
    // che nel visualizzatore si vede ANIMATA (mediaType foto).
    async attachRemoteUrl(storyId, remoteUrl) {
      const story = dataStore.getById('stories', storyId);
      if (!story) return { ok: false, errors: ['Storia non trovata.'] };
      const url = String(remoteUrl || '').trim();
      if (!/^https:\/\/\S+$/.test(url)) return { ok: false, errors: ['Indirizzo GIF non valido.'] };
      return dataStore.update('stories', storyId, { storage: 'gif-esterna', remoteUrl: url, remoteId: null });
    },

    storyUrl(story) {
      if (!story) return null;
      if (story.remoteUrl) return story.remoteUrl;
      return sessionUrls.get(story.id) || null;
    },

    listActiveStories(now = new Date()) {
      return dataStore.list('stories').filter(story => !isStoryExpired(story, now));
    },

    listExpiredStories(now = new Date()) {
      return dataStore.list('stories').filter(story => isStoryExpired(story, now));
    },

    viewStory(storyId, viewerId) {
      const story = dataStore.getById('stories', storyId);
      if (!story) return { ok: false, errors: ['Storia non trovata.'] };
      if (isStoryExpired(story)) return { ok: false, errors: ['Questa storia è scaduta.'] };
      const viewer = String(viewerId || 'anonimo');
      const views = Array.isArray(story.views) ? story.views : [];
      // Come nel cloud (1.7.0): l'autore non è uno spettatore
      // di sé stesso.
      if (viewer === String(story.ownerId || '')) return { ok: true, errors: [], item: story, viewCount: views.length };
      if (views.includes(viewer)) return { ok: true, errors: [], item: story, viewCount: views.length };
      const updated = dataStore.update('stories', storyId, { views: [...views, viewer] });
      return { ok: true, errors: [], item: updated.item, viewCount: views.length + 1 };
    },

    storyViewCount(story) {
      return Array.isArray(story?.views) ? story.views.length : 0;
    },

    // Elenco degli spettatori (1.7.0): come nel cloud.
    listStoryViewers(storyId) {
      const story = dataStore.getById('stories', storyId);
      if (!story) return [];
      const views = Array.isArray(story.views) ? story.views : [];
      return [...new Set(views.map(v => String(v || '')).filter(Boolean))];
    },

    removeStory(storyId) {
      sessionUrls.delete(storyId);
      return dataStore.remove('stories', storyId);
    }
  };
}

export function validateVideoRecord(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.title ?? '').trim()) errors.push('Inserisci un titolo per il video.');
  if (String(data.title ?? '').length > 90) errors.push('Titolo troppo lungo: massimo 90 caratteri.');
  if (data.state !== undefined && !VIDEO_STATES.includes(data.state)) errors.push('Stato video non valido.');
  if (data.hashtags !== undefined && !Array.isArray(data.hashtags)) errors.push('Hashtag del video non validi.');
  return errors;
}

export function createMediaService(dataStore, options = {}) {
  if (!dataStore) throw new Error('createMediaService richiede l’archivio dati unico (Blocco 4).');
  // Registro di sessione: id video -> URL oggetto locale. Non viene
  // salvato: alla chiusura dell'app gli URL oggetto scadono, la scheda
  // video resta nell'archivio con stato "locale".
  const sessionUrls = new Map();
  const mediaStorage = options.storageAdapter || null;

  return {
    registerVideo(input, fileMeta) {
      // Musica scelta nel montaggio/creazione (catalogo in music.js):
      // id vuoto = nessuna musica; id sconosciuto = errore.
      const music = normalizeMusicSelection(input?.musicTrackId);
      const errors = [...validateVideoRecord(input), ...validateVideoFile(fileMeta || {}), ...(music.ok ? [] : music.errors)];
      if (errors.length) return { ok: false, errors };
      const record = {
        title: String(input.title).trim(),
        ownerId: String(input.ownerId || 'locale'),
        ownerName: String(input.ownerName || ''),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        hashtags: Array.isArray(input.hashtags) ? input.hashtags.map(t => String(t)).filter(Boolean) : extractHashtags(input.title),
        musicTrackId: music.musicTrackId,
        musicTitle: music.musicTitle,
        mimeType: String(fileMeta?.type || ''),
        sizeBytes: Number(fileMeta?.size || 0),
        durationSec: Number.isFinite(Number(fileMeta?.durationSec)) ? Number(fileMeta.durationSec) : null,
        state: 'locale',
        storage: 'dispositivo',
        remoteUrl: null
      };
      const result = dataStore.insert('videos', record);
      if (!result.ok) return result;
      return { ok: true, errors: [], item: result.item };
    },

    attachLocalBlob(videoId, objectUrl) {
      if (!videoId || !objectUrl) return { ok: false, errors: ['Video o anteprima mancanti.'] };
      if (!dataStore.getById('videos', videoId)) return { ok: false, errors: ['Scheda video non trovata.'] };
      sessionUrls.set(videoId, String(objectUrl));
      return { ok: true, errors: [] };
    },

    async uploadVideo(videoId, file) {
      const video = dataStore.getById('videos', videoId);
      if (!video) return { ok: false, errors: ['Scheda video non trovata.'] };
      if (!mediaStorage) return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato: il video resta sul dispositivo.'] };
      const result = await mediaStorage.upload(file, { folder: 'mani-nel-mondo/video' });
      if (!result.ok) return result;
      return dataStore.update('videos', videoId, { storage: mediaStorage.name, remoteUrl: result.remoteUrl, remoteId: result.publicId || null, state: 'in-revisione' });
    },

    playbackUrl(video) {
      if (!video) return null;
      if (video.remoteUrl) return video.remoteUrl;
      return sessionUrls.get(video.id) || null;
    },

    listVideos(filter) {
      const items = dataStore.list('videos');
      return typeof filter === 'function' ? items.filter(filter) : items;
    },

    setVideoState(videoId, state) {
      if (!VIDEO_STATES.includes(state)) return { ok: false, errors: ['Stato video non valido.'] };
      return dataStore.update('videos', videoId, { state });
    },

    removeVideo(videoId) {
      sessionUrls.delete(videoId);
      return dataStore.remove('videos', videoId);
    }
  };
}
