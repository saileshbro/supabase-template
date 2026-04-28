import { createContext } from "react";
import type { ThemeMode } from "@/theme/theme-storage";

export type ThemeContextValue = {
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
};

export const ThemeContext = createContext<ThemeContextValue | null>(null);
