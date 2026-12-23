import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { enUi } from "../../src/content/locales/en/ui.ts";
import { esUi } from "../../src/content/locales/es/ui.ts";
import { createRateLimiter, getCallerId } from "../../src/lib/chat/request-limits.ts";
import { createLead, isTooManyLeads } from "../../src/lib/leads/client.ts";
import { LEAD_LIMIT, LEAD_WINDOW_MS, blockLead } from "../../src/lib/leads/spam-guard.ts";

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

const newLimiter = () => createRateLimiter(LEAD_LIMIT, LEAD_WINDOW_MS);

test("a normal lead passes, with the trap empty or missing", () => {
  const limiter = newLimiter();
  assert.equal(blockLead({ trap: "", callerId: "a", limiter }), null);
  assert.equal(blockLead({ trap: undefined, callerId: "a", limiter }), null);
  assert.equal(blockLead({ trap: "   ", callerId: "a", limiter }), null);
});

test("a filled trap is refused openly, so a real person is never told it was sent", () => {
  const limiter = newLimiter();
  assert.equal(blockLead({ trap: "cheap pills", callerId: "a", limiter })?.status, 400);
  assert.equal(blockLead({ trap: ["x"], callerId: "a", limiter })?.status, 400);
});

test("a visitor is stopped after the limit, others are not, and it clears after the window", () => {
  const limiter = newLimiter();
  for (let i = 0; i < LEAD_LIMIT; i++) {
    assert.equal(blockLead({ trap: "", callerId: "a", limiter, now: i }), null);
  }
  assert.equal(blockLead({ trap: "", callerId: "a", limiter, now: 10 })?.status, 429);
  assert.equal(blockLead({ trap: "", callerId: "b", limiter, now: 10 }), null);
  assert.equal(blockLead({ trap: "", callerId: "a", limiter, now: LEAD_WINDOW_MS + 10 }), null);
});

test("the caller is the first forwarded address", () => {
  assert.equal(getCallerId(new Headers({ "x-forwarded-for": "1.2.3.4, 10.0.0.1" })), "1.2.3.4");
  assert.equal(getCallerId(new Headers({ "x-real-ip": "5.6.7.8" })), "5.6.7.8");
  assert.equal(getCallerId(new Headers()), "unknown");
});

test("the form can tell the limit apart from any other failure", async () => {
  const failWith = async (status) => {
    globalThis.fetch = async () => Response.json({ error: "x" }, { status });
    return createLead({ email: "a@b.co" }).then(() => null, (error) => error);
  };
  assert.equal(isTooManyLeads(await failWith(429)), true);
  assert.equal(isTooManyLeads(await failWith(502)), false);
  assert.equal(isTooManyLeads(new Error("offline")), false);
});

test("both failure messages point to WhatsApp in Spanish and English", () => {
  for (const ui of [esUi, enUi]) {
    assert.match(ui.contactForm.errorTooMany, /WhatsApp/);
    assert.match(ui.contactForm.errorGeneric, /WhatsApp/);
    assert.doesNotMatch(ui.contactForm.errorTooMany, /[\u2013\u2014]/);
  }
});
