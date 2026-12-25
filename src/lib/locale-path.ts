import type { Locale } from "../content/types";

/** Remembers a language picked with the ES/EN buttons. next.config.js reads it for its redirects. */
export const LOCALE_COOKIE = "cultivolabs-locale";

/** The address decides the language: /es and below is Spanish, everything else is English. */
export function localeFromPath(pathname: string): Locale {
  return /^\/es(\/|$)/.test(pathname) ? "es" : "en";
}

/** The same page without its language part: "/es/family" becomes "/family". */
export function stripLocale(pathname: string): string {
  return pathname.replace(/^\/es(?=\/|$)/, "") || "/";
}

/** A site address in the given language. Takes "/", "/family" or "/#services". */
export function localePath(locale: Locale, path: string): string {
  if (locale !== "es") return path;
  return `/es${path === "/" ? "" : path.replace(/^\/#/, "#")}`;
}
