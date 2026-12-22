import assert from "node:assert/strict";
import { test } from "node:test";
import { describeChatFailure, UNAVAILABLE_TEXT } from "../../src/lib/chat/chat-failure.ts";

test("a rejected key, a server error and a dropped connection all offer contact", () => {
  for (const status of [401, 402, 403, 500, 502, 503, null]) {
    const failure = describeChatFailure({ status, locale: "en" });
    assert.equal(failure.offerContact, true, `status ${status}`);
    assert.equal(failure.text, UNAVAILABLE_TEXT.en, `status ${status}`);
  }
});

test("the server's wording wins, because it follows the language the visitor writes in", () => {
  const failure = describeChatFailure({ status: 503, serverText: UNAVAILABLE_TEXT.en, locale: "es" });
  assert.equal(failure.text, UNAVAILABLE_TEXT.en);
});

test("too many messages offers contact and keeps the server's reason", () => {
  const failure = describeChatFailure({ status: 429, serverText: "Slow down", locale: "en" });
  assert.deepEqual(failure, { text: "Slow down", offerContact: true });
});

test("a message that is too long only asks for a shorter one", () => {
  const failure = describeChatFailure({ status: 413, serverText: "Too long", locale: "en" });
  assert.deepEqual(failure, { text: "Too long", offerContact: false });
});

test("a blank server text falls back to the page language", () => {
  assert.equal(
    describeChatFailure({ status: 500, serverText: "  ", locale: "es" }).text,
    UNAVAILABLE_TEXT.es
  );
});

test("the unavailable text points to WhatsApp and never just says try again", () => {
  for (const text of Object.values(UNAVAILABLE_TEXT)) {
    assert.match(text, /WhatsApp/);
    assert.doesNotMatch(text, /[\u2013\u2014]/);
    assert.doesNotMatch(text, /try again|intenta de nuevo|tente de novo/i);
  }
});
