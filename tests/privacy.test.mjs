import assert from "node:assert/strict";
import { test } from "node:test";
import { PRIVACY } from "../src/content/privacy.ts";
import { buildPrivacyMetadata } from "../src/lib/site-metadata.ts";

test("the privacy page says the same things in Spanish and English", () => {
  const shape = (c) => c.sections.map((s) => [s.paragraphs?.length ?? 0, s.items?.length ?? 0]);
  assert.deepEqual(shape(PRIVACY.es), shape(PRIVACY.en));
});

test("the privacy page names who gets chat text and who to complain to", () => {
  for (const locale of ["es", "en"]) {
    const text = JSON.stringify(PRIVACY[locale]);
    for (const name of ["OpenRouter", "Google", "Qwen", "Vercel", "Superintendencia de Industria y Comercio", "{whatsapp}"]) {
      assert.ok(text.includes(name), `${locale} is missing ${name}`);
    }
    assert.doesNotMatch(text, /[\u2013\u2014]/);
  }
});

test("the privacy page has its own title and stays out of search while it is a draft", () => {
  assert.equal(buildPrivacyMetadata("es").title, "Política de privacidad");
  assert.equal(buildPrivacyMetadata("en").title, "Privacy policy");
  assert.equal(buildPrivacyMetadata("en").robots.index, false);
});
