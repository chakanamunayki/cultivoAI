"use client";

import { useId, type FormEventHandler } from "react";
import { Loader2 } from "lucide-react";
import type { Locale } from "@/content/types";
import { PrivacyNote } from "./ui/privacy-note";
import { SpamTrapField } from "./ui/spam-trap-field";
import { WhatsAppIcon } from "./ui/whatsapp-icon";

interface ContactFormData {
  name: string;
  email: string;
}

interface ChatInlineContactFormProps {
  locale: Locale;
  formData: ContactFormData;
  formError: string | null;
  isSubmitting: boolean;
  onSubmit: FormEventHandler<HTMLFormElement>;
  onFormDataChange: (next: ContactFormData) => void;
  /** Shown when the details could not be sent, so there is always another way. */
  whatsApp?: { label: string; onClick: () => void } | undefined;
}

const FORM_COPY: Record<Locale, {
  nameLabel: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  sending: string;
  continue: string;
}> = {
  es: {
    nameLabel: "Nombre",
    namePlaceholder: "Tu nombre",
    emailPlaceholder: "tu@email.com",
    sending: "Enviando...",
    continue: "Enviar",
  },
  en: {
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailPlaceholder: "your@email.com",
    sending: "Sending...",
    continue: "Send",
  },
  pt: {
    nameLabel: "Nome",
    namePlaceholder: "Seu nome",
    emailPlaceholder: "voce@email.com",
    sending: "Enviando...",
    continue: "Enviar",
  },
};

export function ChatInlineContactForm({
  locale,
  formData,
  formError,
  isSubmitting,
  onSubmit,
  onFormDataChange,
  whatsApp,
}: ChatInlineContactFormProps) {
  const copy = FORM_COPY[locale];
  const fieldId = useId();
  return (
    <form
      onSubmit={onSubmit}
      className="w-full space-y-3 rounded-[18px] border border-black/10 bg-white p-4 shadow-[0_10px_24px_rgba(15,23,42,0.1)]"
    >
      <SpamTrapField />
      <div>
        <label htmlFor={`${fieldId}-name`} className="mb-1 block text-xs font-bold text-[#18181b]">
          {copy.nameLabel}
        </label>
        <input
          id={`${fieldId}-name`}
          type="text"
          autoComplete="name"
          value={formData.name}
          onChange={(e) => onFormDataChange({ ...formData, name: e.target.value })}
          placeholder={copy.namePlaceholder}
          className="w-full rounded-[12px] border border-black/15 bg-[#f4f4f5] px-3 py-2.5 text-base font-medium text-[#18181b] outline-none transition-all focus:border-[#00BCD4] focus:ring-2 focus:ring-[#00BCD4]/30"
          disabled={isSubmitting}
        />
      </div>
      <div>
        <label htmlFor={`${fieldId}-email`} className="mb-1 block text-xs font-bold text-[#18181b]">
          Email
        </label>
        <input
          id={`${fieldId}-email`}
          type="email"
          autoComplete="email"
          value={formData.email}
          onChange={(e) => onFormDataChange({ ...formData, email: e.target.value })}
          placeholder={copy.emailPlaceholder}
          className="w-full rounded-[12px] border border-black/15 bg-[#f4f4f5] px-3 py-2.5 text-base font-medium text-[#18181b] outline-none transition-all focus:border-[#00BCD4] focus:ring-2 focus:ring-[#00BCD4]/30"
          disabled={isSubmitting}
        />
      </div>
      {formError && <p role="alert" className="text-xs font-bold text-[#b91c1c]">{formError}</p>}
      {whatsApp && (
        <button
          type="button"
          onClick={whatsApp.onClick}
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-bold text-[#0b2d1f] transition-all hover:bg-[#34e073]"
        >
          <WhatsAppIcon size={18} />
          {whatsApp.label}
        </button>
      )}
      <PrivacyNote kind="form" className="text-[#52525b]" />
      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#00BCD4] px-4 py-3 text-sm font-bold text-[#18181b] transition-all hover:bg-[#26cbe0] disabled:opacity-50"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            {copy.sending}
          </>
        ) : (
          copy.continue
        )}
      </button>
    </form>
  );
}
