export const localeCookieName = "alonsoalcuadrado-locale";

export const locales = ["en", "es"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeOptions: Record<
  Locale,
  {
    shortLabel: string;
    nativeLabel: string;
  }
> = {
  en: {
    shortLabel: "EN",
    nativeLabel: "English"
  },
  es: {
    shortLabel: "ES",
    nativeLabel: "Espanol LATAM"
  }
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getPreferredLocale(acceptLanguageHeader?: string | null): Locale {
  if (!acceptLanguageHeader) {
    return defaultLocale;
  }

  const requestedLanguages = acceptLanguageHeader
    .split(",")
    .map((entry) => entry.trim().toLowerCase());

  return requestedLanguages.some((entry) => entry.startsWith("es")) ? "es" : defaultLocale;
}

export function getLocalizedPathname(pathname: string, currentLocale: Locale, nextLocale: Locale) {
  if (!pathname || pathname === "/") {
    return `/${nextLocale}`;
  }

  if (pathname === `/${currentLocale}`) {
    return `/${nextLocale}`;
  }

  return pathname.replace(new RegExp(`^/${currentLocale}(?=/|$)`), `/${nextLocale}`);
}
