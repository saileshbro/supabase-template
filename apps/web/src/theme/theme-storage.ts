import { z } from "zod";

export const themeModeSchema = z.enum(["system", "light", "dark"]);
export type ThemeMode = z.infer<typeof themeModeSchema>;

export const THEME_STORAGE_KEY = "app-theme";

export function parseStoredTheme(raw: string | null): ThemeMode {
  const result = themeModeSchema.safeParse(raw);
  return result.success ? result.data : "system";
}

export function getStoredTheme(): ThemeMode {
  if (typeof window === "undefined") return "system";
  return parseStoredTheme(localStorage.getItem(THEME_STORAGE_KEY));
}

export function setStoredTheme(mode: ThemeMode) {
  localStorage.setItem(THEME_STORAGE_KEY, mode);
}

export function resolveDarkClass(mode: ThemeMode): boolean {
  if (mode === "dark") return true;
  if (mode === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function applyThemeToDocument(mode: ThemeMode) {
  document.documentElement.classList.toggle("dark", resolveDarkClass(mode));
}
