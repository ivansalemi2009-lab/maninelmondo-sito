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

export function isExternalMediaConfigured(config) {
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

export function isStoryExpired(story, now = new Date()) {
  if (!story?.expiresAt) return true;
  return new Date(story.expiresAt).getTime() <= new Date(now).getTime();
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
      if (views.includes(viewer)) return { ok: true, errors: [], item: story, viewCount: views.length };
      const updated = dataStore.update('stories', storyId, { views: [...views, viewer] });
      return { ok: true, errors: [], item: updated.item, viewCount: views.length + 1 };
    },

    storyViewCount(story) {
      return Array.isArray(story?.views) ? story.views.length : 0;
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
