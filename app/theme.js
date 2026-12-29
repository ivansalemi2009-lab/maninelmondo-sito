// ------------------------------------------------------------------
// TEMA CHIARO/SCURO (release 1.4.2, aggiunta di Ivan 2026-12-29).
//
// Regole:
// - al PRIMO avvio vale l'impostazione di sistema del telefono
//   (prefers-color-scheme): scuro se il telefono è in scuro;
// - l'interruttore «Modalità scura» nel Profilo (card Aspetto)
//   salva la scelta, che da quel momento vince sul sistema e
//   resta ricordata tra le sessioni (localStorage);
// - il tema si applica con l'attributo data-theme su <html>: le
//   regole stanno in styles.css (:root[data-theme="dark"]).
// Uno script inline in index.html applica la stessa logica PRIMA
// del primo disegno, per non far vedere un lampo chiaro a chi usa
// lo scuro; questo modulo è la fonte unica della logica testata.
// ------------------------------------------------------------------

export const THEME_STORAGE_KEY = 'mani-nel-mondo-theme';

export function isThemeName(value) {
  return value === 'dark' || value === 'light';
}

// Tema da usare: la scelta salvata vince; senza scelta, il sistema.
export function resolveTheme({ saved = null, systemDark = false } = {}) {
  if (isThemeName(saved)) return saved;
  return systemDark ? 'dark' : 'light';
}

export function readSavedTheme(storage) {
  try {
    const value = storage?.getItem?.(THEME_STORAGE_KEY);
    return isThemeName(value) ? value : null;
  } catch { return null; }
}

export function saveTheme(storage, theme) {
  if (!isThemeName(theme)) return null;
  try { storage?.setItem?.(THEME_STORAGE_KEY, theme); } catch { /* salvataggio non riuscito: il tema vale per questa sessione */ }
  return theme;
}

export function systemPrefersDark(matchMediaFn) {
  try {
    return Boolean(matchMediaFn?.('(prefers-color-scheme: dark)')?.matches);
  } catch { return false; }
}

// Applica il tema all'elemento radice (document.documentElement).
export function applyTheme(root, theme) {
  if (!isThemeName(theme)) return null;
  if (root) {
    root.dataset.theme = theme;
    if (root.style) root.style.colorScheme = theme;
  }
  return theme;
}

// Tema corrente all'avvio: salvato o di sistema, già applicato.
export function initialTheme({ storage, matchMediaFn, root } = {}) {
  const theme = resolveTheme({ saved: readSavedTheme(storage), systemDark: systemPrefersDark(matchMediaFn) });
  return applyTheme(root, theme);
}
