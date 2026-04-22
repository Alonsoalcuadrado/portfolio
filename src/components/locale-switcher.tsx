"use client";

import { usePathname, useRouter } from "next/navigation";

import {
  getLocalizedPathname,
  localeCookieName,
  localeOptions,
  locales,
  type Locale
} from "@/i18n/config";

type LocaleSwitcherProps = {
  currentLocale: Locale;
  label: string;
  variant?: "nav" | "footer";
};

export function LocaleSwitcher({
  currentLocale,
  label,
  variant = "nav"
}: LocaleSwitcherProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleSwitch = (nextLocale: Locale) => {
    if (nextLocale === currentLocale) {
      return;
    }

    const nextPathname = getLocalizedPathname(pathname ?? `/${currentLocale}`, currentLocale, nextLocale);
    const hash = window.location.hash;

    document.cookie = `${localeCookieName}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    router.push(`${nextPathname}${hash}`);
  };

  return (
    <div className={`locale-switcher locale-switcher-${variant}`}>
      {variant === "footer" ? <span className="locale-switcher-caption">{label}</span> : null}
      <div aria-label={label} className="locale-switcher-options" role="group">
        {locales.map((locale) => {
          const isActive = locale === currentLocale;
          const option = localeOptions[locale];

          return (
            <button
              aria-pressed={isActive}
              className={`locale-option${isActive ? " is-active" : ""}`}
              key={locale}
              onClick={() => handleSwitch(locale)}
              type="button"
            >
              <span className="locale-option-short">{option.shortLabel}</span>
              {variant === "footer" ? <span className="locale-option-label">{option.nativeLabel}</span> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
