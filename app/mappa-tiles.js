// ------------------------------------------------------------------
// MAPPA REALE A TASSELLI (release 1.7.1, punto 15 — revisione di
// Gaia, autorizzata da Ivan): la mappa dei lavoratori non è più
// il disegno schematico, ma una mappa vera con tasselli
// cartografici: vista SATELLITARE (Esri World Imagery, gratuita
// e senza chiave) e, a scelta, mappa STRADALE classica (Esri
// World Street Map). I segnaposto dei lavoratori stanno SOPRA
// i tasselli e restano ancorati alle loro coordinate con zoom
// e trascinamento.
//
// Tutta la matematica è quella standard delle mappe a tasselli
// (Web Mercator, tasselli 256×256, zoom interi): funzioni pure,
// provate dai test con valori noti (Roma, Siracusa, il mondo
// intero). La schermata (app.js) disegna i tasselli visibili e
// posiziona i segnaposto con projectToScreen: dopo uno
// spostamento di dx pixel, ogni segnaposto si muove di
// esattamente -dx pixel sullo schermo — la proprietà che i
// test verificano per zoom e trascinamento.
// ------------------------------------------------------------------

export const TILE_SIZE = 256;
export const MAP_MIN_ZOOM = 2;
export const MAP_MAX_ZOOM = 18;
// Zoom del mondo intero su schermi stretti: a zoom 2 il mondo
// è 1024px, si vede tutto con un piccolo margine.
export const MAP_DEFAULT_ZOOM = 2;

export const MAP_LAYERS = {
  satellite: {
    id: 'satellite',
    name: 'Satellite',
    urlTemplate: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Esri, Maxar, Earthstar Geographics'
  },
  strade: {
    id: 'strade',
    name: 'Strade',
    urlTemplate: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Esri, OpenStreetMap contributors'
  }
};

export function mapLayerById(id) {
  return MAP_LAYERS[String(id || '')] || MAP_LAYERS.satellite;
}

export function tileUrl(layerId, z, x, y) {
  const layer = mapLayerById(layerId);
  return layer.urlTemplate
    .replace('{z}', String(z))
    .replace('{x}', String(x))
    .replace('{y}', String(y));
}

// Secondo tentativo di una tile fallita: stesso indirizzo con
// un parametro in più (il servizio lo ignora e serve la tile):
// aggira i blocchi momentanei della rete o del browser.
export function retryTileUrl(url) {
  const u = String(url || '');
  if (!u) return u;
  return u + (u.includes('?') ? '&' : '?') + 'retry=1';
}

// ---------------------------------------------------------------
// CARICAMENTO TILE E RIPEGO DICHIARATO (1.7.2 — prova reale di
// Gaia su iPhone, web 1.7.1: la mappa satellitare si vedeva
// TUTTA NERA, in silenzio). Il servizio tile risponde e gli
// indirizzi sono giusti: il blocco è nel caricamento lato app
// (Safari iOS). Regole:
// - ogni tile che fallisce si ritenta UNA volta, poi è fallita;
// - se entro TILE_LOAD_TIMEOUT_MS nessuna tile è arrivata
//   (o sono fallite tutte), il livello è dichiarato fallito e
//   la schermata passa da sola alla vista Strade mostrando
//   l'avviso SATELLITE_FALLBACK_NOTICE — mai più nero muto.
// L'osservatore è puro e iniettabile (timer passati da fuori),
// così i test simulano il fallimento di tutte le tile.
// ---------------------------------------------------------------
export const TILE_LOAD_TIMEOUT_MS = 6000;
export const SATELLITE_FALLBACK_NOTICE = 'Vista satellite non caricata, mostro la mappa strade';

export function createTileLoadWatch({ expected = 0, timeoutMs = TILE_LOAD_TIMEOUT_MS, setTimeoutImpl, clearTimeoutImpl, onSettled } = {}) {
  const setT = typeof setTimeoutImpl === 'function' ? setTimeoutImpl : (fn, ms) => setTimeout(fn, ms);
  const clearT = typeof clearTimeoutImpl === 'function' ? clearTimeoutImpl : id => clearTimeout(id);
  const total = Math.max(0, Math.floor(Number(expected) || 0));
  let loaded = 0;
  let failed = 0;
  let settled = false;
  let timer = null;
  const finish = () => {
    if (settled) return;
    settled = true;
    if (timer !== null) { clearT(timer); timer = null; }
    if (typeof onSettled === 'function') onSettled({ ok: loaded > 0, loaded, failed, expected: total });
  };
  if (total === 0) {
    // Nessuna tile da caricare (vista fuori dal mondo): non è
    // un fallimento, nessun ripiego.
    settled = true;
    if (typeof onSettled === 'function') onSettled({ ok: true, loaded: 0, failed: 0, expected: 0 });
    return { tileLoaded() {}, tileFailed() {}, cancel() {}, get settled() { return true; } };
  }
  timer = setT(finish, Math.max(0, Number(timeoutMs) || TILE_LOAD_TIMEOUT_MS));
  const step = () => { if (loaded + failed >= total) finish(); };
  return {
    tileLoaded() { if (settled) return; loaded += 1; step(); },
    tileFailed() { if (settled) return; failed += 1; step(); },
    cancel() { if (timer !== null) { clearT(timer); timer = null; } settled = true; },
    get settled() { return settled; }
  };
}

export function clampZoom(zoom) {
  const z = Math.round(Number(zoom) || MAP_DEFAULT_ZOOM);
  return Math.min(MAP_MAX_ZOOM, Math.max(MAP_MIN_ZOOM, z));
}

const MAX_LAT = 85.05112878;
export function clampLat(lat) {
  return Math.min(MAX_LAT, Math.max(-MAX_LAT, Number(lat) || 0));
}
export function wrapLng(lng) {
  const value = Number(lng) || 0;
  return ((((value + 180) % 360) + 360) % 360) - 180;
}

// Coordinate mondo in pixel a un dato zoom: l'origine è
// l'angolo nord-ovest del mondo, x cresce verso est, y verso
// sud (convenzione dei tasselli).
export function lngLatToWorldPx(lng, lat, zoom) {
  const z = clampZoom(zoom);
  const scale = TILE_SIZE * 2 ** z;
  const x = (wrapLng(lng) + 180) / 360 * scale;
  const latRad = clampLat(lat) * Math.PI / 180;
  const y = (1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2 * scale;
  return { x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100 };
}

export function worldPxToLngLat(x, y, zoom) {
  const z = clampZoom(zoom);
  const scale = TILE_SIZE * 2 ** z;
  const lng = (Number(x) || 0) / scale * 360 - 180;
  const n = Math.PI - 2 * Math.PI * (Number(y) || 0) / scale;
  const lat = 180 / Math.PI * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
  return { lng: Math.round(wrapLng(lng) * 1e6) / 1e6, lat: Math.round(clampLat(lat) * 1e6) / 1e6 };
}

// La vista: centro (lng/lat) e zoom. I tasselli da caricare
// per un riquadro di width×height pixel: elenco di
// { x, y, z, url, left, top } dove left/top sono la posizione
// del tassello dentro il riquadro (possono essere negativi
// per i tasselli parziali ai bordi). I tasselli fuori dal
// mondo (oltre i poli o oltre ±180°) non si chiedono: la
// mappa finisce lì, come nelle mappe vere.
export function tilesForView(view, width, height, layerId = 'satellite') {
  const z = clampZoom(view?.zoom);
  const w = Math.max(1, Number(width) || 0);
  const h = Math.max(1, Number(height) || 0);
  const center = lngLatToWorldPx(view?.lng ?? 0, view?.lat ?? 0, z);
  const originX = center.x - w / 2;
  const originY = center.y - h / 2;
  const maxTile = 2 ** z;
  const firstTx = Math.floor(originX / TILE_SIZE);
  const lastTx = Math.floor((originX + w - 1) / TILE_SIZE);
  const firstTy = Math.floor(originY / TILE_SIZE);
  const lastTy = Math.floor((originY + h - 1) / TILE_SIZE);
  const tiles = [];
  for (let ty = firstTy; ty <= lastTy; ty += 1) {
    if (ty < 0 || ty >= maxTile) continue;
    for (let tx = firstTx; tx <= lastTx; tx += 1) {
      const wrappedTx = ((tx % maxTile) + maxTile) % maxTile;
      tiles.push({
        x: wrappedTx,
        y: ty,
        z,
        url: tileUrl(layerId, z, wrappedTx, ty),
        left: Math.round(tx * TILE_SIZE - originX),
        top: Math.round(ty * TILE_SIZE - originY)
      });
    }
  }
  return tiles;
}

// Posizione sullo schermo (pixel nel riquadro) di un punto
// geografico: è la funzione che tiene i segnaposto incollati
// al terreno quando la vista si sposta o zooma.
export function projectToScreen(lng, lat, view, width, height) {
  const z = clampZoom(view?.zoom);
  const center = lngLatToWorldPx(view?.lng ?? 0, view?.lat ?? 0, z);
  const point = lngLatToWorldPx(lng, lat, z);
  // Distanza orizzontale più corta (il mondo si ripete a ±180°).
  const scale = TILE_SIZE * 2 ** z;
  let dx = point.x - center.x;
  if (dx > scale / 2) dx -= scale;
  if (dx < -scale / 2) dx += scale;
  return {
    left: Math.round(((Number(width) || 0) / 2 + dx) * 100) / 100,
    top: Math.round(((Number(height) || 0) / 2 + (point.y - center.y)) * 100) / 100
  };
}

// Trascinamento: la vista segue il dito — se il contenuto si
// sposta di (dx, dy) pixel verso destra/basso, il centro si
// sposta di (-dx, -dy) pixel mondo.
export function panTileView(view, dxPx, dyPx, width, height) {
  const z = clampZoom(view?.zoom);
  const center = lngLatToWorldPx(view?.lng ?? 0, view?.lat ?? 0, z);
  const next = worldPxToLngLat(center.x - (Number(dxPx) || 0), center.y - (Number(dyPx) || 0), z);
  return { lng: next.lng, lat: next.lat, zoom: z };
}

// Zoom di un livello attorno a un punto dello schermo (il
// centro del pizzico o del doppio tocco): il punto geografico
// sotto quel pixel resta sotto lo stesso pixel.
export function zoomTileView(view, delta, focus, width, height) {
  const z0 = clampZoom(view?.zoom);
  const z1 = clampZoom(z0 + (Number(delta) || 0));
  if (z1 === z0) return { lng: wrapLng(view?.lng ?? 0), lat: clampLat(view?.lat ?? 0), zoom: z0 };
  const w = Math.max(1, Number(width) || 0);
  const h = Math.max(1, Number(height) || 0);
  const fx = Number.isFinite(focus?.x) ? Number(focus.x) : w / 2;
  const fy = Number.isFinite(focus?.y) ? Number(focus.y) : h / 2;
  const center0 = lngLatToWorldPx(view?.lng ?? 0, view?.lat ?? 0, z0);
  const focusWorld0 = { x: center0.x + (fx - w / 2), y: center0.y + (fy - h / 2) };
  const focusLngLat = worldPxToLngLat(focusWorld0.x, focusWorld0.y, z0);
  const focusWorld1 = lngLatToWorldPx(focusLngLat.lng, focusLngLat.lat, z1);
  const center1 = { x: focusWorld1.x - (fx - w / 2), y: focusWorld1.y - (fy - h / 2) };
  const next = worldPxToLngLat(center1.x, center1.y, z1);
  return { lng: next.lng, lat: next.lat, zoom: z1 };
}
