"use client";

import { useId } from "react";
import { useLocale } from "@/hooks/use-locale";
import { TRAP_FIELD } from "@/lib/leads/spam-guard";

/**
 * A field people never meet: off screen, out of the tab order, hidden from
 * screen readers and marked so browsers and password managers leave it alone.
 * Bots fill in every field they find, and the API refuses those messages.
 */
export function SpamTrapField() {
  const { ui } = useLocale();
  const id = useId();
  return (
    <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
      <label htmlFor={id}>{ui.contactForm.trapLabel}</label>
      <input
        id={id}
        type="text"
        name={TRAP_FIELD}
        defaultValue=""
        tabIndex={-1}
        autoComplete="off"
        data-1p-ignore=""
        data-bwignore=""
        data-lpignore="true"
        data-form-type="other"
      />
    </div>
  );
}

/** Reads the trap from a submitted form. */
export function readSpamTrap(form: HTMLFormElement): string {
  return String(new FormData(form).get(TRAP_FIELD) ?? "");
}
