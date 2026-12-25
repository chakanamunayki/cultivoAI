import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test } from "node:test";
import { LOCALE_COOKIE, localeFromPath, localePath, stripLocale } from "../src/lib/locale-path.ts";

const redirects = await createRequire(import.meta.url)("../next.config.js").redirects();

/** Where a visitor ends up, following the same matching rules as Next.js. */
function visit(path, { browser, picked } = {}) {
  const values = { header: browser, cookie: picked };
  const matches = ({ type, value }) =>
    values[type] !== undefined && new RegExp(`^${value}$`).test(values[type]);
  const rule = redirects.find(
    (r) => r.source === path && r.has.every(matches) && !(r.missing ?? []).some(matches)
  );
  return rule?.destination ?? path;
}

test("the address decides the language", () => {
  assert.equal(localeFromPath("/es"), "es");
  assert.equal(localeFromPath("/es/family"), "es");
  assert.equal(localeFromPath("/"), "en");
  assert.equal(localeFromPath("/family"), "en");
  assert.equal(localeFromPath("/essay"), "en");
});

test("every page has a matching address in the other language", () => {
  for (const [en, es] of [["/", "/es"], ["/family", "/es/family"], ["/#services", "/es#services"]]) {
    assert.equal(localePath("es", en), es);
    assert.equal(localePath("en", en), en);
  }
  assert.equal(stripLocale("/es"), "/");
  assert.equal(stripLocale("/es/family"), "/family");
  assert.equal(stripLocale("/essay"), "/essay");
});

test("Spanish browsers are sent to the Spanish page, others stay", () => {
  assert.equal(visit("/", { browser: "es-CO,es;q=0.9,en;q=0.8" }), "/es");
  assert.equal(visit("/family", { browser: "es" }), "/es/family");
  assert.equal(visit("/", { browser: "pt-BR,pt;q=0.9" }), "/es");
  assert.equal(visit("/", { browser: "en-GB,en;q=0.9,es;q=0.8" }), "/");
  assert.equal(visit("/"), "/");
});

test("a language picked with the buttons beats the browser's", () => {
  assert.equal(visit("/", { browser: "es-CO", picked: "en" }), "/");
  assert.equal(visit("/", { browser: "en-GB", picked: "es" }), "/es");
  for (const rule of redirects) {
    for (const item of [...rule.has, ...(rule.missing ?? [])]) {
      if (item.type === "cookie") assert.equal(item.key, LOCALE_COOKIE);
    }
  }
});

test("Spanish links are never sent anywhere else", () => {
  assert.equal(visit("/es", { browser: "en-GB", picked: "en" }), "/es");
  assert.ok(redirects.every((r) => !r.source.startsWith("/es") && r.permanent === false));
});
