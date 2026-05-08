export const DEFAULT_THEME = "white";

export function normalizeTheme(value, fallback = DEFAULT_THEME) {
  const theme = String(value || "").toLowerCase();
  if (theme === "black" || theme === "dark") return "black";
  if (theme === "white" || theme === "light") return "white";
  return fallback;
}

export function getInitialTheme(context = globalThis) {
  const stored = context.localStorage?.getItem("frontSkillsTheme");
  return normalizeTheme(stored, DEFAULT_THEME);
}

export function storeTheme(theme, storage = globalThis.localStorage) {
  storage?.setItem("frontSkillsTheme", normalizeTheme(theme));
}

export function getNextTheme(theme) {
  return normalizeTheme(theme) === "white" ? "black" : "white";
}

export function applyTheme(documentLike, theme) {
  const normalized = normalizeTheme(theme);
  documentLike.documentElement.dataset.theme = normalized;
  documentLike.documentElement.style.colorScheme = normalized === "black" ? "dark" : "light";
}
