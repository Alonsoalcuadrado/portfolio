"use client";

import { useEffect, useState } from "react";
import type { SVGProps } from "react";

import { themeStorageKey, type ThemeMode } from "@/lib/theme";

type ThemeToggleLabels = {
  light: string;
  dark: string;
  switchToLight: string;
  switchToDark: string;
  toggle: string;
};

type IconProps = SVGProps<SVGSVGElement>;

function SunIcon(props: IconProps) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      {...props}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.2" />
      <path d="M12 19.3v2.2" />
      <path d="m4.9 4.9 1.6 1.6" />
      <path d="m17.5 17.5 1.6 1.6" />
      <path d="M2.5 12h2.2" />
      <path d="M19.3 12h2.2" />
      <path d="m4.9 19.1 1.6-1.6" />
      <path d="m17.5 6.5 1.6-1.6" />
    </svg>
  );
}

function MoonIcon(props: IconProps) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      {...props}
    >
      <path d="M20 14.2A7.7 7.7 0 1 1 9.8 4 6.3 6.3 0 0 0 20 14.2Z" />
    </svg>
  );
}

function getSystemTheme(): ThemeMode {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getDocumentTheme(): ThemeMode {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function applyTheme(theme: ThemeMode) {
  document.documentElement.dataset.theme = theme;
}

type ThemeToggleProps = {
  labels: ThemeToggleLabels;
};

export function ThemeToggle({ labels }: ThemeToggleProps) {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTheme(getDocumentTheme());
    setMounted(true);

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const syncWithSystem = () => {
      const savedTheme = window.localStorage.getItem(themeStorageKey);

      if (savedTheme === "light" || savedTheme === "dark") {
        return;
      }

      const nextTheme = getSystemTheme();
      applyTheme(nextTheme);
      setTheme(nextTheme);
    };

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", syncWithSystem);

      return () => {
        mediaQuery.removeEventListener("change", syncWithSystem);
      };
    }

    mediaQuery.addListener(syncWithSystem);

    return () => {
      mediaQuery.removeListener(syncWithSystem);
    };
  }, []);

  const nextTheme = theme === "dark" ? "light" : "dark";
  const label = mounted ? (theme === "dark" ? labels.dark : labels.light) : labels.toggle;

  const handleToggle = () => {
    const resolvedTheme = theme === "dark" ? "light" : "dark";

    applyTheme(resolvedTheme);
    window.localStorage.setItem(themeStorageKey, resolvedTheme);
    setTheme(resolvedTheme);
  };

  return (
    <button
      aria-label={mounted ? (nextTheme === "dark" ? labels.switchToDark : labels.switchToLight) : labels.toggle}
      className="theme-toggle"
      onClick={handleToggle}
      title={mounted ? (nextTheme === "dark" ? labels.switchToDark : labels.switchToLight) : labels.toggle}
      type="button"
    >
      <span aria-hidden="true" className="theme-toggle-track">
        <SunIcon className="theme-toggle-icon theme-toggle-icon-sun" />
        <MoonIcon className="theme-toggle-icon theme-toggle-icon-moon" />
      </span>
      <span className="theme-toggle-label">{label}</span>
    </button>
  );
}
