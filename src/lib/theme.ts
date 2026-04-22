export type ThemeMode = "light" | "dark";

export const themeStorageKey = "alonsoalcuadrado-theme";

export const themeInitScript = `(() => {
  try {
    const storageKey = "${themeStorageKey}";
    const root = document.documentElement;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const savedTheme = window.localStorage.getItem(storageKey);
    const theme =
      savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : mediaQuery.matches
          ? "dark"
          : "light";

    root.dataset.theme = theme;
  } catch {
    document.documentElement.dataset.theme = "light";
  }
})();`;
