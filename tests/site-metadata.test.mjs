import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { buildFamilyMetadata, buildSiteMetadata, SITE_URL } from "../src/lib/site-metadata.ts";

test("the English page has English title, description and share tags", () => {
  const meta = buildSiteMetadata("en");
  const title = "Cultivo Labs · Hands-on tech partner for projects that care for land, people and communities";
  assert.equal(meta.title.default, title);
  assert.match(meta.description, /^Startup co-founder turned hands-on builder\./);
  assert.equal(meta.openGraph.title, title);
  assert.equal(meta.openGraph.description, meta.description);
  assert.equal(meta.openGraph.locale, "en_US");
  assert.equal(meta.twitter.title, title);
  assert.equal(meta.twitter.description, meta.description);
});

test("the Spanish page has Spanish title, description and share tags", () => {
  const meta = buildSiteMetadata("es");
  assert.match(meta.title.default, /^Cultivo Labs · Tu socio tecnológico/);
  assert.match(meta.description, /^Cofundador de startups/);
  assert.equal(meta.openGraph.locale, "es_CO");
  assert.equal(meta.openGraph.title, meta.title.default);
});

test("hidden Portuguese falls back to Spanish metadata", () => {
  assert.equal(buildSiteMetadata("pt").title.default, buildSiteMetadata("es").title.default);
});

test("no metadata uses an em dash", () => {
  for (const locale of ["es", "en"]) {
    assert.doesNotMatch(JSON.stringify(buildSiteMetadata(locale)), /—/);
  }
});

test("the site address falls back to the live production URL", () => {
  if (!process.env.NEXT_PUBLIC_APP_URL) assert.equal(SITE_URL, "https://cultivolab.vercel.app");
  assert.equal(buildSiteMetadata("en").metadataBase.href, new URL(SITE_URL).href);
});

test("shared links carry a preview picture that exists", () => {
  for (const meta of [buildSiteMetadata("es"), buildFamilyMetadata("en")]) {
    const image = meta.openGraph.images[0];
    assert.ok(existsSync(new URL(`../public${image.url}`, import.meta.url)));
    assert.deepEqual(meta.twitter.images, [image.url]);
  }
});

test("the family page has its own title in each language", () => {
  assert.equal(buildFamilyMetadata("en").title, "Our family");
  assert.equal(buildFamilyMetadata("es").title, "Nuestra familia");
  assert.equal(buildFamilyMetadata("es").openGraph.url, "/es/family");
});

test("each page names its own address and the other language's", () => {
  const languages = { en: "/family", es: "/es/family", "x-default": "/family" };
  assert.deepEqual(buildFamilyMetadata("en").alternates, { canonical: "/family", languages });
  assert.deepEqual(buildFamilyMetadata("es").alternates, { canonical: "/es/family", languages });
  assert.equal(buildSiteMetadata("es").alternates.canonical, "/es");
  assert.equal(buildSiteMetadata("es").openGraph.url, "/es");
});
