import type { RateLimiter } from "../chat/request-limits";

/**
 * Two cheap checks before a lead is forwarded to Paul's inbox: a hidden field
 * only bots fill in, and a limit per visitor. The limit is kept in memory, so
 * each server instance on Vercel counts separately. It slows a flood down; it
 * does not guarantee a maximum.
 */

/** Far above what a person sends, with room for a few people on one office network. */
export const LEAD_LIMIT = 5;
export const LEAD_WINDOW_MS = 10 * 60_000;

/** Named so that browsers and password managers have no saved value to put in it. */
export const TRAP_FIELD = "extra_details";

interface LeadCheck {
  trap: unknown;
  callerId: string;
  limiter: RateLimiter;
  now?: number;
}

/** Returns why a lead must not be forwarded, or null when it is fine. */
export function blockLead({
  trap,
  callerId,
  limiter,
  now = Date.now(),
}: LeadCheck): { status: 400 | 429; error: string } | null {
  const trapIsEmpty =
    trap === undefined || trap === null || (typeof trap === "string" && !trap.trim());
  // Refused openly, not with a fake success: if this ever catches a real person,
  // they see the WhatsApp button instead of believing their message arrived.
  if (!trapIsEmpty) return { status: 400, error: "Failed to submit lead" };
  if (!limiter.allow(callerId, now)) return { status: 429, error: "Too many requests" };
  return null;
}
