import { localePath } from "./locale-path.ts";
import type { Locale } from "../content/types";
import type { Metadata } from "next";

/** Public address of the live site. Production sets NEXT_PUBLIC_APP_URL; this is the fallback. */
export const SITE_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://cultivolab.vercel.app").replace(/\/$/, "");

/** Every language's address for one page, so search engines show each visitor the right one. */
export function languageAlternates(path: string) {
  return { en: path, es: localePath("es", path), "x-default": path };
}

function alternates(locale: Locale, path: string) {
  return { canonical: localePath(locale, path), languages: languageAlternates(path) };
}

// Copy source: docs/copy/cultivo-labs-site-copy-v1.md, section 0.
const COPY = {
  es: {
    title: "Cultivo Labs · Tu socio tecnológico para proyectos que cuidan la tierra, las personas y las comunidades",
    description:
      "Cofundador de startups que volvió a construir con las manos. Ayudo a buenos proyectos de regeneración, comunidades autosuficientes, salud holística y naturaleza a construir su tecnología, encontrar las innovaciones adecuadas y prepararse para la inversión. Desde Colombia, para Latinoamérica y el mundo.",
    keywords: [
      "Cultivo Labs",
      "Semillero",
      "regeneración",
      "comunidades autosuficientes",
      "salud holística",
      "agritech",
      "MRV",
      "startups",
      "Colombia",
      "Latinoamérica",
    ],
    ogLocale: "es_CO",
    ogAlternate: "en_US",
  },
  en: {
    title: "Cultivo Labs · Hands-on tech partner for projects that care for land, people and communities",
    description:
      "Startup co-founder turned hands-on builder. I help good projects in regeneration, self-sufficient communities, holistic health and nature build their tech, find the right innovations and get ready for investment. Based in Colombia, working across Latin America and worldwide.",
    keywords: [
      "Cultivo Labs",
      "Semillero",
      "regeneration",
      "self-sufficient communities",
      "holistic health",
      "agritech",
      "MRV",
      "startups",
      "Colombia",
      "Latin America",
    ],
    ogLocale: "en_US",
    ogAlternate: "es_CO",
  },
} as const;

/** Shown when the link is shared. Logo only, so one picture works in both languages. */
const SHARE_IMAGE = { url: "/brand/share.jpg", width: 1200, height: 630, alt: "Cultivo Labs" };

/** Page metadata for one language. Portuguese is hidden and stale, so it uses Spanish. */
export function buildSiteMetadata(locale: Locale) {
  const copy = locale === "en" ? COPY.en : COPY.es;
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: copy.title,
      template: "%s | Cultivo Labs",
    },
    description: copy.description,
    alternates: alternates(locale, "/"),
    keywords: [...copy.keywords],
    authors: [{ name: "Paul Ronayne" }],
    creator: "Cultivo Labs",
    openGraph: {
      type: "website",
      url: localePath(locale, "/"),
      locale: copy.ogLocale,
      alternateLocale: [copy.ogAlternate],
      siteName: "Cultivo Labs",
      images: [SHARE_IMAGE],
      title: copy.title,
      description: copy.description,
    },
    twitter: {
      card: "summary_large_image",
      images: [SHARE_IMAGE.url],
      title: copy.title,
      description: copy.description,
    },
    robots: {
      index: true,
      follow: true,
    },
  } satisfies Metadata;
}

/** Metadata for /family. */
export function buildFamilyMetadata(locale: Locale) {
  const site = buildSiteMetadata(locale);
  const { title, description } =
    locale === "en"
      ? {
          title: "Our family",
          description: "Paul, Marta and Rocky Ronayne: the family behind Cultivo Labs, in Colombia.",
        }
      : {
          title: "Nuestra familia",
          description: "Paul, Marta y Rocky Ronayne: la familia detrás de Cultivo Labs, en Colombia.",
        };
  const shareTitle = `${title} | Cultivo Labs`;
  return {
    title,
    description,
    alternates: alternates(locale, "/family"),
    openGraph: { ...site.openGraph, url: localePath(locale, "/family"), title: shareTitle, description },
    twitter: { ...site.twitter, title: shareTitle, description },
  } satisfies Metadata;
}

/** Metadata for /privacy. Kept out of search until the text has had its legal review. */
export function buildPrivacyMetadata(locale: Locale) {
  return {
    title: locale === "en" ? "Privacy policy" : "Política de privacidad",
    description:
      locale === "en"
        ? "What Cultivo Labs does with the details you leave on this site."
        : "Qué hace Cultivo Labs con los datos que dejas en este sitio.",
    alternates: alternates(locale, "/privacy"),
    robots: { index: false, follow: true },
  } satisfies Metadata;
}
