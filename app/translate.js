// SERVIZIO DI TRADUZIONE UNICO — Mani nel Mondo.
//
// Requisito di Ivan (2026-12-28): «la traduzione deve essere con tutte
// le lingue del mondo» e nei due sensi: Ivan parla italiano e l'altro
// capisce nella sua lingua (es. giapponese); l'altro parla la sua
// lingua e Ivan capisce in italiano.
//
// Questo modulo è l'UNICO servizio di traduzione dell'app e alimenta:
//   - «Traduzione automatica dei post» (sezione Novità);
//   - «Traduttore di Cantiere» (bidirezionale, con dettatura e voce);
//   - i sottotitoli tradotti delle dirette (riconoscimento vocale del
//     conduttore -> questo servizio -> sottotitolo nella lingua dello
//     spettatore).
//
// Motori, entrambi gratuiti e senza chiave:
//   1. MyMemory (api.mymemory.translated.net): motore principale.
//      L'elenco TRANSLATION_LANGUAGES qui sotto contiene SOLO lingue
//      che MyMemory accetta davvero (elenco delle lingue accettate
//      dall'API, verificato il 2026-12-28): 115 lingue, giapponese
//      incluso. Limite del piano gratuito anonimo: circa 5.000
//      caratteri al giorno per indirizzo (10.000 con parametro email,
//      che qui NON usiamo: nessuna email degli utenti viene inviata).
//   2. LibreTranslate pubblico (libretranslate.com): riserva, solo per
//      le lingue che supporta (modelli Argos, ~49 codici lingua: il
//      sottoinsieme è marcato con il campo «libre» nell'elenco, 47
//      lingue). L'istanza pubblica può limitare le richieste: se
//      anche la riserva fallisce, l'app lo DICE (errore onesto),
//      non inventa una traduzione.
//
// Onestà dichiarata in app: se una coppia di lingue non è disponibile
// o i servizi gratuiti sono esauriti/non raggiungibili, le schermate
// mostrano l'errore vero. Nessuna traduzione viene mai simulata.

// code: codice per la coppia MyMemory (ISO 639-1 dove esiste; zh-CN e
// zh-TW per il cinese; codici ISO 639-2/3 dove MyMemory li accetta,
// es. ceb, haw, ckb). speech: etichetta BCP-47 per dettatura (STT) e
// lettura a voce (TTS) del dispositivo. libre: codice LibreTranslate
// se la lingua è tra quelle della riserva, altrimenti null.
export const TRANSLATION_LANGUAGES = [
  { code: 'it', name: 'Italiano', speech: 'it-IT', libre: 'it' },
  { code: 'af', name: 'Afrikaans', speech: 'af-ZA', libre: null },
  { code: 'sq', name: 'Albanese', speech: 'sq-AL', libre: 'sq' },
  { code: 'am', name: 'Amarico', speech: 'am-ET', libre: null },
  { code: 'ar', name: 'Arabo', speech: 'ar-SA', libre: 'ar' },
  { code: 'hy', name: 'Armeno', speech: 'hy-AM', libre: null },
  { code: 'az', name: 'Azero', speech: 'az-AZ', libre: 'az' },
  { code: 'eu', name: 'Basco', speech: 'eu-ES', libre: 'eu' },
  { code: 'be', name: 'Bielorusso', speech: 'be-BY', libre: null },
  { code: 'bn', name: 'Bengalese', speech: 'bn-IN', libre: null },
  { code: 'my', name: 'Birmano', speech: 'my-MM', libre: null },
  { code: 'bs', name: 'Bosniaco', speech: 'bs-BA', libre: null },
  { code: 'br', name: 'Bretone', speech: 'br-FR', libre: null },
  { code: 'bg', name: 'Bulgaro', speech: 'bg-BG', libre: 'bg' },
  { code: 'ca', name: 'Catalano', speech: 'ca-ES', libre: 'ca' },
  { code: 'ceb', name: 'Cebuano', speech: 'ceb-PH', libre: null },
  { code: 'zh-CN', name: 'Cinese (semplificato)', speech: 'zh-CN', libre: 'zh' },
  { code: 'zh-TW', name: 'Cinese (tradizionale)', speech: 'zh-TW', libre: null },
  { code: 'ko', name: 'Coreano', speech: 'ko-KR', libre: 'ko' },
  { code: 'ht', name: 'Creolo haitiano', speech: 'ht-HT', libre: null },
  { code: 'hr', name: 'Croato', speech: 'hr-HR', libre: 'hr' },
  { code: 'ku', name: 'Curdo', speech: 'ku-TR', libre: null },
  { code: 'ckb', name: 'Curdo sorani', speech: 'ckb-IQ', libre: null },
  { code: 'da', name: 'Danese', speech: 'da-DK', libre: 'da' },
  { code: 'dz', name: 'Dzongkha', speech: 'dz-BT', libre: null },
  { code: 'he', name: 'Ebraico', speech: 'he-IL', libre: 'he' },
  { code: 'eo', name: 'Esperanto', speech: 'eo', libre: 'eo' },
  { code: 'et', name: 'Estone', speech: 'et-EE', libre: 'et' },
  { code: 'fo', name: 'Faroese', speech: 'fo-FO', libre: null },
  { code: 'fi', name: 'Finlandese', speech: 'fi-FI', libre: 'fi' },
  { code: 'fr', name: 'Francese', speech: 'fr-FR', libre: 'fr' },
  { code: 'gl', name: 'Galiziano', speech: 'gl-ES', libre: 'gl' },
  { code: 'cy', name: 'Gallese', speech: 'cy-GB', libre: null },
  { code: 'gd', name: 'Gaelico scozzese', speech: 'gd-GB', libre: 'gd' },
  { code: 'ka', name: 'Georgiano', speech: 'ka-GE', libre: null },
  { code: 'ja', name: 'Giapponese', speech: 'ja-JP', libre: 'ja' },
  { code: 'jv', name: 'Giavanese', speech: 'jv-ID', libre: null },
  { code: 'el', name: 'Greco', speech: 'el-GR', libre: 'el' },
  { code: 'kl', name: 'Groenlandese', speech: 'kl-GL', libre: null },
  { code: 'gu', name: 'Gujarati', speech: 'gu-IN', libre: null },
  { code: 'ha', name: 'Hausa', speech: 'ha-NE', libre: null },
  { code: 'haw', name: 'Hawaiano', speech: 'haw-US', libre: null },
  { code: 'hi', name: 'Hindi', speech: 'hi-IN', libre: 'hi' },
  { code: 'id', name: 'Indonesiano', speech: 'id-ID', libre: 'id' },
  { code: 'en', name: 'Inglese', speech: 'en-US', libre: 'en' },
  { code: 'ga', name: 'Irlandese', speech: 'ga-IE', libre: 'ga' },
  { code: 'is', name: 'Islandese', speech: 'is-IS', libre: null },
  { code: 'kn', name: 'Kannada', speech: 'kn-IN', libre: null },
  { code: 'kk', name: 'Kazako', speech: 'kk-KZ', libre: null },
  { code: 'kea', name: 'Capoverdiano', speech: 'kea-CV', libre: null },
  { code: 'km', name: 'Khmer', speech: 'km-KM', libre: null },
  { code: 'rw', name: 'Kinyarwanda', speech: 'rw-RW', libre: null },
  { code: 'ky', name: 'Kirghiso', speech: 'ky-KG', libre: null },
  { code: 'lo', name: 'Laotiano', speech: 'lo-LA', libre: null },
  { code: 'la', name: 'Latino', speech: 'la', libre: null },
  { code: 'lv', name: 'Lettone', speech: 'lv-LV', libre: 'lv' },
  { code: 'lt', name: 'Lituano', speech: 'lt-LT', libre: 'lt' },
  { code: 'lb', name: 'Lussemburghese', speech: 'lb-LU', libre: null },
  { code: 'mk', name: 'Macedone', speech: 'mk-MK', libre: null },
  { code: 'mg', name: 'Malgascio', speech: 'mg-MG', libre: null },
  { code: 'ms', name: 'Malese', speech: 'ms-MY', libre: 'ms' },
  { code: 'dv', name: 'Maldiviano', speech: 'dv-MV', libre: null },
  { code: 'mt', name: 'Maltese', speech: 'mt-MT', libre: null },
  { code: 'gv', name: 'Mannese', speech: 'gv-IM', libre: null },
  { code: 'mi', name: 'Maori', speech: 'mi-NZ', libre: null },
  { code: 'mh', name: 'Marshallese', speech: 'mh-MH', libre: null },
  { code: 'mn', name: 'Mongolo', speech: 'mn-MN', libre: null },
  { code: 'ne', name: 'Nepalese', speech: 'ne-NP', libre: null },
  { code: 'no', name: 'Norvegese', speech: 'no-NO', libre: 'nb' },
  { code: 'ny', name: 'Nyanja', speech: 'ny-MW', libre: null },
  { code: 'nl', name: 'Olandese', speech: 'nl-NL', libre: 'nl' },
  { code: 'pa', name: 'Punjabi', speech: 'pa-IN', libre: null },
  { code: 'ps', name: 'Pashto', speech: 'ps-PK', libre: null },
  { code: 'fa', name: 'Persiano', speech: 'fa-IR', libre: 'fa' },
  { code: 'pl', name: 'Polacco', speech: 'pl-PL', libre: 'pl' },
  { code: 'pt', name: 'Portoghese', speech: 'pt-PT', libre: 'pt' },
  { code: 'qu', name: 'Quechua', speech: 'qu-PE', libre: null },
  { code: 'ro', name: 'Rumeno', speech: 'ro-RO', libre: 'ro' },
  { code: 'ru', name: 'Russo', speech: 'ru-RU', libre: 'ru' },
  { code: 'sm', name: 'Samoano', speech: 'sm-WS', libre: null },
  { code: 'sg', name: 'Sango', speech: 'sg-CF', libre: null },
  { code: 'sr', name: 'Serbo', speech: 'sr-RS', libre: null },
  { code: 'sn', name: 'Shona', speech: 'sn-ZW', libre: null },
  { code: 'si', name: 'Singalese', speech: 'si-LK', libre: null },
  { code: 'syc', name: 'Siriaco', speech: 'syc-TR', libre: null },
  { code: 'sk', name: 'Slovacco', speech: 'sk-SK', libre: 'sk' },
  { code: 'sl', name: 'Sloveno', speech: 'sl-SI', libre: 'sl' },
  { code: 'so', name: 'Somalo', speech: 'so-SO', libre: null },
  { code: 'es', name: 'Spagnolo', speech: 'es-ES', libre: 'es' },
  { code: 'sw', name: 'Swahili', speech: 'sw-KE', libre: null },
  { code: 'sv', name: 'Svedese', speech: 'sv-SE', libre: 'sv' },
  { code: 'tl', name: 'Tagalog', speech: 'tl-PH', libre: 'tl' },
  { code: 'tg', name: 'Tagiko', speech: 'tg-TJ', libre: null },
  { code: 'ta', name: 'Tamil', speech: 'ta-IN', libre: null },
  { code: 'cs', name: 'Ceco', speech: 'cs-CZ', libre: 'cs' },
  { code: 'de', name: 'Tedesco', speech: 'de-DE', libre: 'de' },
  { code: 'te', name: 'Telugu', speech: 'te-IN', libre: null },
  { code: 'tet', name: 'Tetum', speech: 'tet-TL', libre: null },
  { code: 'th', name: 'Thailandese', speech: 'th-TH', libre: 'th' },
  { code: 'bo', name: 'Tibetano', speech: 'bo-CN', libre: null },
  { code: 'ti', name: 'Tigrino', speech: 'ti-ET', libre: null },
  { code: 'tpi', name: 'Tok Pisin', speech: 'tpi-PG', libre: null },
  { code: 'to', name: 'Tongano', speech: 'to-TO', libre: null },
  { code: 'tn', name: 'Tswana', speech: 'tn-BW', libre: null },
  { code: 'tr', name: 'Turco', speech: 'tr-TR', libre: 'tr' },
  { code: 'tk', name: 'Turkmeno', speech: 'tk-TM', libre: null },
  { code: 'uk', name: 'Ucraino', speech: 'uk-UA', libre: 'uk' },
  { code: 'hu', name: 'Ungherese', speech: 'hu-HU', libre: 'hu' },
  { code: 'ur', name: 'Urdu', speech: 'ur-PK', libre: 'ur' },
  { code: 'uz', name: 'Uzbeko', speech: 'uz-UZ', libre: null },
  { code: 'vi', name: 'Vietnamita', speech: 'vi-VN', libre: 'vi' },
  { code: 'wo', name: 'Wolof', speech: 'wo-SN', libre: null },
  { code: 'xh', name: 'Xhosa', speech: 'xh-ZA', libre: null },
  { code: 'yi', name: 'Yiddish', speech: 'yi', libre: null },
  { code: 'zu', name: 'Zulu', speech: 'zu-ZA', libre: null }
];

const LANGUAGE_BY_CODE = new Map(TRANSLATION_LANGUAGES.map(entry => [entry.code.toLowerCase(), entry]));

// Cerca una lingua per codice (accetta anche forme regionali, es.
// «ja-JP» -> giapponese, «en-GB» -> inglese, «zh» -> cinese
// semplificato). Restituisce null se la lingua non è nell'elenco.
export function translationLanguage(code) {
  const raw = String(code || '').trim().toLowerCase();
  if (!raw) return null;
  if (LANGUAGE_BY_CODE.has(raw)) return LANGUAGE_BY_CODE.get(raw);
  if (raw === 'zh') return LANGUAGE_BY_CODE.get('zh-cn');
  const base = raw.split('-')[0];
  return LANGUAGE_BY_CODE.get(base) || null;
}

// Etichetta vocale BCP-47 di una lingua (per dettatura e lettura a
// voce del dispositivo). Se la lingua non è nell'elenco, restituisce
// il codice così com'è.
export function speechTagFor(code) {
  const entry = translationLanguage(code);
  return entry ? entry.speech : String(code || '');
}

// Trova la voce di sintesi del dispositivo adatta a una lingua, tra
// le voci installate ([{lang, name, ...}] da speechSynthesis).
// Confronto prima sull'etichetta completa, poi sulla lingua base:
// restituisce la voce o null (lingua senza voce su quel dispositivo:
// le schermate lo dichiarano e mostrano almeno il testo tradotto).
export function findVoiceForLang(voices, code) {
  const entry = translationLanguage(code);
  const tag = (entry ? entry.speech : String(code || '')).toLowerCase();
  const base = tag.split('-')[0];
  const list = Array.isArray(voices) ? voices : [];
  return list.find(voice => String(voice?.lang || '').toLowerCase() === tag)
    || list.find(voice => String(voice?.lang || '').toLowerCase().split('-')[0] === base)
    || null;
}

// Spezza un testo in pezzi da al massimo maxChars caratteri, tagliando
// sulle frasi o sugli spazi: MyMemory accetta al massimo 500 byte per
// richiesta, quindi i testi lunghi (post, sottotitoli) vanno a pezzi.
export function chunkTranslationText(text, maxChars = 450) {
  const source = String(text || '').trim();
  if (!source) return [];
  if (source.length <= maxChars) return [source];
  const chunks = [];
  let rest = source;
  while (rest.length > maxChars) {
    const window = rest.slice(0, maxChars);
    let cut = Math.max(window.lastIndexOf('. '), window.lastIndexOf('! '), window.lastIndexOf('? '), window.lastIndexOf('\n'));
    if (cut < maxChars * 0.4) cut = window.lastIndexOf(' ');
    if (cut <= 0) cut = maxChars;
    chunks.push(rest.slice(0, cut + 1).trim());
    rest = rest.slice(cut + 1).trim();
  }
  if (rest) chunks.push(rest);
  return chunks.filter(Boolean);
}

// Errori tipizzati: le schermate distinguono il motivo vero del
// fallimento (rete, limite gratuito, coppia non disponibile).
export class TranslationError extends Error {
  constructor(kind, message) {
    super(message);
    this.name = 'TranslationError';
    this.kind = kind; // 'rete' | 'limite' | 'coppia' | 'testo'
  }
}

const MYMEMORY_URL = 'https://api.mymemory.translated.net/get';
export const LIBRETRANSLATE_URL = 'https://libretranslate.com/translate';

async function translateChunkMyMemory(chunk, fromEntry, toEntry, doFetch) {
  const url = `${MYMEMORY_URL}?q=${encodeURIComponent(chunk)}&langpair=${encodeURIComponent(fromEntry.code)}|${encodeURIComponent(toEntry.code)}`;
  let response;
  try {
    response = await doFetch(url);
  } catch {
    throw new TranslationError('rete', 'Servizio di traduzione non raggiungibile: controlla la connessione e riprova.');
  }
  if (!response || !response.ok) {
    throw new TranslationError('rete', 'Servizio di traduzione non raggiungibile: riprova tra poco.');
  }
  const payload = await response.json().catch(() => null);
  const status = String(payload?.responseStatus ?? '');
  const details = String(payload?.responseDetails || '');
  const translated = payload?.responseData?.translatedText;
  if (/INVALID|NO QUERY|NOT SUPPORTED/i.test(details)) {
    throw new TranslationError('coppia', `Traduzione da ${fromEntry.name} a ${toEntry.name} non disponibile nei servizi gratuiti.`);
  }
  if (status === '403' || status === '429' || /QUOTA|LIMIT/i.test(details) || /MYMEMORY WARNING/i.test(String(translated || ''))) {
    throw new TranslationError('limite', 'Limite gratuito giornaliero di traduzione raggiunto: riprova domani.');
  }
  if (!translated || (status && status !== '200')) {
    throw new TranslationError('rete', 'Traduzione non riuscita: riprova.');
  }
  return translated;
}

async function translateChunkLibre(chunk, fromEntry, toEntry, doFetch) {
  let response;
  try {
    response = await doFetch(LIBRETRANSLATE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ q: chunk, source: fromEntry.libre, target: toEntry.libre, format: 'text' })
    });
  } catch {
    throw new TranslationError('rete', 'Servizio di traduzione di riserva non raggiungibile.');
  }
  if (!response || !response.ok) {
    throw new TranslationError('rete', 'Servizio di traduzione di riserva non raggiungibile: riprova tra poco.');
  }
  const payload = await response.json().catch(() => null);
  const translated = payload?.translatedText;
  if (!translated) throw new TranslationError('rete', 'Traduzione di riserva non riuscita: riprova.');
  return translated;
}

// Traduce un testo da una lingua qualsiasi a un'altra qualsiasi
// dell'elenco. options: { from, to } con i codici dell'elenco
// (predefinito: italiano -> inglese). fetchImpl iniettabile per i
// test. Se le due lingue coincidono restituisce il testo com'è.
// Ordine dei motori: MyMemory, poi LibreTranslate come riserva per
// le coppie che supporta. Se tutti i motori falliscono, lancia un
// TranslationError con il motivo più informativo (coppia non
// disponibile > limite gratuito > rete).
export async function translateBetweenLanguages(text, options = {}, fetchImpl) {
  const doFetch = fetchImpl || globalThis.fetch;
  if (typeof doFetch !== 'function') throw new TranslationError('rete', 'Traduzione non disponibile su questo dispositivo.');
  const source = String(text || '').trim();
  if (!source) throw new TranslationError('testo', 'Scrivi prima il testo da tradurre.');
  const fromEntry = translationLanguage(options.from || 'it');
  const toEntry = translationLanguage(options.to || 'en');
  if (!fromEntry || !toEntry) {
    throw new TranslationError('coppia', 'Una delle lingue scelte non è tra quelle disponibili.');
  }
  if (fromEntry.code === toEntry.code) return source;
  const chunks = chunkTranslationText(source);
  const errors = [];
  const engines = [
    { name: 'mymemory', run: chunk => translateChunkMyMemory(chunk, fromEntry, toEntry, doFetch) },
    ...(fromEntry.libre && toEntry.libre
      ? [{ name: 'libre', run: chunk => translateChunkLibre(chunk, fromEntry, toEntry, doFetch) }]
      : [])
  ];
  for (const engine of engines) {
    try {
      const parts = [];
      for (const chunk of chunks) parts.push(await engine.run(chunk));
      return parts.join(' ');
    } catch (error) {
      errors.push(error instanceof TranslationError ? error : new TranslationError('rete', 'Traduzione non riuscita: riprova.'));
    }
  }
  const priority = { coppia: 3, limite: 2, rete: 1, testo: 0 };
  errors.sort((a, b) => (priority[b.kind] || 0) - (priority[a.kind] || 0));
  throw errors[0] || new TranslationError('rete', 'Traduzione non riuscita: riprova.');
}
