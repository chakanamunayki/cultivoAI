"use client";

import { useLocale } from "@/hooks/use-locale";
import { localePath } from "@/lib/locale-path";
import { cn } from "@/lib/utils";

/** One line saying what happens to the visitor's data, with a link to the full text. */
export function PrivacyNote({ kind, className }: { kind: "form" | "chat"; className?: string }) {
  const { locale, ui } = useLocale();

  return (
    <p className={cn("text-xs leading-snug", className)}>
      {kind === "form" ? ui.privacy.formNote : ui.privacy.chatNote}{" "}
      <a
        href={localePath(locale, "/privacy")}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold underline underline-offset-2"
      >
        {ui.privacy.link}
      </a>
    </p>
  );
}
