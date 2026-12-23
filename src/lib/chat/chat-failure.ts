import type { Locale } from "../../content/types";

/** Shown whenever the assistant can't answer. Trying again rarely helps, so it points to Paul. */
export const UNAVAILABLE_TEXT: Record<Locale, string> = {
  es: "El asistente no está respondiendo ahora. Escríbele a Paul por WhatsApp o déjale tus datos aquí abajo.",
  en: "The assistant isn't answering right now. Message Paul on WhatsApp or leave him your details below.",
  pt: "O assistente não está respondendo agora. Escreva para o Paul pelo WhatsApp ou deixe os seus dados abaixo.",
};

export interface ChatFailure {
  text: string;
  /** Show the WhatsApp button and the contact form under the message. */
  offerContact: boolean;
}

interface ChatFailureInput {
  /** HTTP status, or null when no answer arrived (offline, timeout). */
  status: number | null;
  serverText?: string | undefined;
  locale: Locale;
}

/** What a visitor sees when a message fails. */
export function describeChatFailure({ status, serverText, locale }: ChatFailureInput): ChatFailure {
  return {
    text: serverText?.trim() || UNAVAILABLE_TEXT[locale],
    // Too long is the one failure the visitor can fix by writing less.
    offerContact: status !== 413,
  };
}
