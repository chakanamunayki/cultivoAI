"use client";

import { createContext, useCallback, useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";
import { en } from "@/content/en";
import { ENABLED_LOCALES } from "@/content/enabled-locales";
import { es } from "@/content/es";
import { enUi } from "@/content/locales/en/ui";
import { pt } from "@/content/pt";
import type { Locale, SiteContent, UiLabels } from "@/content/types";
import { LOCALE_COOKIE, localeFromPath, localePath, stripLocale } from "@/lib/locale-path";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  content: SiteContent;
  /** Interface labels; the hidden PT content has none and falls back to English. */
  ui: UiLabels;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

const contentMap: Record<Locale, SiteContent> = {
  es,
  en,
  pt,
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // The address is the only source of the language, so the server and the browser always agree.
  const locale = localeFromPath(usePathname());

  // The server sets this for the page that was loaded; keep it right after a switch.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Swaps the address without loading a page, so the visitor keeps their place, an open chat
  // and anything typed in a form. The cookie stops next.config.js sending them back.
  const setLocale = useCallback((next: Locale) => {
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    const { pathname, search, hash } = window.location;
    window.history.replaceState(null, "", localePath(next, stripLocale(pathname)) + search + hash);
  }, []);

  // Legacy binary toggle kept for back-compat. The nav now drives locale with a
  // 3-way selector via setLocale, so this cycles es -> en -> pt -> es to stay
  // coherent if any older caller still uses it.
  const toggleLocale = useCallback(() => {
    const order = ENABLED_LOCALES;
    const next = order[(order.indexOf(locale) + 1) % order.length]!;
    setLocale(next);
  }, [locale, setLocale]);

  const content = contentMap[locale];
  const ui = content.ui ?? enUi;

  // Memoize the context value to prevent unnecessary re-renders
  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      content,
      ui,
    }),
    [locale, setLocale, toggleLocale, content, ui]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
