import { languageAlternates, SITE_URL } from "@/lib/site-metadata";
import { localePath } from "@/lib/locale-path";
import type { MetadataRoute } from "next";

const PAGES = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/family", changeFrequency: "yearly", priority: 0.5 },
] as const;

const absolute = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(({ path, changeFrequency, priority }) => {
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(path)).map(([lang, href]) => [lang, absolute(href)])
    );
    return (["en", "es"] as const).map((locale) => ({
      url: absolute(localePath(locale, path)),
      lastModified: new Date(),
      changeFrequency,
      priority,
      alternates: { languages },
    }));
  });
}
