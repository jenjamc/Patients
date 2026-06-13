export type ThemeMode = "dark" | "light";

export const THEME_STORAGE_KEY = "theme";

export type ThemeTokens = {
  skeleton: {
    baseColor: string;
    highlightColor: string;
  };
};

export const themes: Record<ThemeMode, ThemeTokens> = {
  dark: {
    skeleton: {
      baseColor: "#2f2f2f",
      highlightColor: "#444",
    },
  },
  light: {
    skeleton: {
      baseColor: "#e8eef7",
      highlightColor: "#f8fafc",
    },
  },
};

export const defaultTheme: ThemeMode = "dark";
