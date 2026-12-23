"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Bot,
  FileText,
  Loader2,
  Mic,
  Minimize2,
  Phone,
  Send,
} from "lucide-react";
import type { ChatContext, ChatContextType } from "@/content/types";
import { useAudioPlayer } from "@/hooks/use-audio-player";
import { useLocale } from "@/hooks/use-locale";
import { describeChatFailure, type ChatFailure } from "@/lib/chat/chat-failure";
import { chatGreeting } from "@/lib/chat/chat-greeting";
import {
  buildWhatsAppMessage,
  getWhatsAppUrl,
} from "@/lib/chat/system-prompt";
import { createLead, isTooManyLeads } from "@/lib/leads/client";
import {
  AIChatQuickQuestions,
  type QuickQuestion,
} from "./ai-chat-quick-questions";
import { ChatInlineContactForm } from "./chat-inline-contact-form";
import { ChatLauncher } from "./ui/chat-launcher";
import { PrivacyNote } from "./ui/privacy-note";
import { readSpamTrap } from "./ui/spam-trap-field";
import { WhatsAppIcon } from "./ui/whatsapp-icon";
import { VoiceConversationMode } from "./voice-conversation-mode";

// Voice mode is hard-disabled for now. The voice code (components, hooks, API
// routes) stays in the repo, dormant. To re-enable, restore the env-driven check:
//   const VOICE_ENABLED = process.env.NEXT_PUBLIC_VOICE_ENABLED === "true";
const VOICE_ENABLED = false;

// ============================================
// Types
// ============================================

interface Message {
  role: "user" | "model";
  text: string;
  showContactForm?: boolean; // Show inline contact form after this message
  showWhatsAppCta?: boolean; // Show inline "Continue on WhatsApp" button after this message
  isFailure?: boolean; // The assistant didn't answer; never sent back to the model as a turn
}

interface FunctionCall {
  name: string;
  args: Record<string, unknown>;
}

interface ChatResponse {
  text?: string;
  functionCalls?: FunctionCall[];
  error?: string;
}

interface LeadInfo {
  name: string;
  email: string;
  company?: string | undefined;
  phone?: string | undefined;
  interestedServices?: string[] | undefined;
  projectDescription?: string | undefined;
}

// What a tool call from the model asks the chat UI to show under the reply.
interface ToolCallEffects {
  contactForm?: { name?: string; email?: string };
  whatsAppCta?: boolean;
}

// Long enough for a slow model, short enough that nobody waits on a dead one.
const REPLY_TIMEOUT_MS = 25_000;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface VoiceUserInfo {
  name: string;
  email: string;
  phone?: string;
}

interface AIChatWidgetProps {
  isOpen: boolean;
  onToggle: (isOpen: boolean) => void;
  onNavigate: (sectionId: string) => void;
  onOpenProjectModal: (projectTitle: string) => void;
  onOpenServiceModal: (serviceTitle: string) => void;
  context?: ChatContext | null;
  onOpenForm?: () => void;
  /** Opens the "Let's talk" panel from the closed chat. */
  onLetsTalk: () => void;
}

// ============================================
// Constants
// ============================================

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "573106172607";

// ============================================
// Component
// ============================================

export function AIChatWidget({
  isOpen,
  onToggle,
  onNavigate,
  onOpenProjectModal,
  onOpenServiceModal,
  context,
  onOpenForm,
  onLetsTalk,
}: AIChatWidgetProps) {
  const { content, locale, ui } = useLocale();
  // Pick a string for the active locale. Portuguese falls back to English only if
  // a pt value is not supplied.
  const fifteenMinLabel = "15 MIN";
  const fifteenMinTitle = ui.chatWidget.bookCallTitle;
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => `session_${Date.now()}_${Math.random().toString(36).substring(7)}`);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [currentLeadId, setCurrentLeadId] = useState<string | null>(null);
  const [capturedName, setCapturedName] = useState<string>("");
  const [whatsAppContext, setWhatsAppContext] = useState<string>("");
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactFormData, setContactFormData] = useState({ name: "", email: "" });
  const [contactFormError, setContactFormError] = useState<string | null>(null);
  const [contactSendFailed, setContactSendFailed] = useState(false);
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);
  const [isVoiceModeOpen, setIsVoiceModeOpen] = useState(false);
  const [showVoiceContactForm, setShowVoiceContactForm] = useState(false);
  const [voiceUserInfo, setVoiceUserInfo] = useState<VoiceUserInfo | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<Message[]>([]);
  const lastContextRef = useRef<ChatContext | null | undefined>(undefined);
  const conversationInitialized = useRef(false);

  // Audio player for TTS (used in voice mode)
  const {
    isPlaying: isPlayingAudio,
    isLoading: isLoadingAudio,
  } = useAudioPlayer();

  // Get contextual greeting based on context type
  const getContextualGreeting = useCallback(
    (ctx: ChatContext | null | undefined): string =>
      chatGreeting(content.chat.contextualGreetings, ctx),
    [content.chat.contextualGreetings]
  );

  // Initialize messages with contextual greeting on locale change
  useEffect(() => {
    const greeting = getContextualGreeting(context);
    setMessages([{ role: "model", text: greeting }]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  // Handle context changes (when user clicks different CTAs)
  useEffect(() => {
    if (isOpen && context !== lastContextRef.current) {
      const greeting = getContextualGreeting(context);
      setMessages([{ role: "model", text: greeting }]);
      lastContextRef.current = context;
    }
  }, [context, isOpen, getContextualGreeting]);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    messagesRef.current = messages;
    scrollToBottom();
  }, [messages, isOpen, scrollToBottom]);

  // Initialize conversation when chat opens
  const initializeConversation = useCallback(async () => {
    if (conversationInitialized.current || conversationId) return;
    conversationInitialized.current = true;

    try {
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const response = await fetch("/api/chat/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          language: locale,
          pageUrl: typeof window !== "undefined" ? window.location.href : undefined,
          entryContext: context?.type,
          userTimezone: timezone,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setConversationId(data.conversationId);
      }
    } catch (error) {
      console.error("Failed to initialize conversation:", error);
    }
  }, [sessionId, locale, context?.type, conversationId]);

  // Log message to database
  const logMessage = useCallback(async (
    role: "user" | "model",
    messageContent: string,
    metadata?: { modelUsed?: string; tokensUsed?: number; latencyMs?: number }
  ) => {
    if (!conversationId) return;

    try {
      await fetch("/api/chat/conversations?action=message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          conversationId,
          role,
          content: messageContent,
          ...metadata,
        }),
      });
    } catch (error) {
      console.error("Failed to log message:", error);
    }
  }, [conversationId]);

  // Update conversation with lead ID
  const linkLeadToConversation = useCallback(async (leadId: string) => {
    if (!conversationId) return;

    try {
      await fetch("/api/chat/conversations", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          conversationId,
          leadId,
          leadCaptured: true,
        }),
      });
    } catch (error) {
      console.error("Failed to link lead to conversation:", error);
    }
  }, [conversationId]);

  // Initialize conversation when chat opens
  useEffect(() => {
    if (isOpen && !conversationInitialized.current) {
      initializeConversation();
    }
  }, [isOpen, initializeConversation]);

  // Handle lead capture API call
  const handleLeadCapture = useCallback(async (
    info: LeadInfo,
    trap = ""
  ): Promise<{ success: boolean; leadId?: string; tooMany?: boolean }> => {
    try {
      const transcript = messagesRef.current
        .filter((m) => m.text && m.text.trim())
        .map((m) => `${m.role === "user" ? "Visitor" : "Assistant"}: ${m.text.trim()}`)
        .join("\n");
      const data = await createLead({
        name: info.name,
        email: info.email,
        source: "chatbot",
        trap,
        preferredLanguage: locale,
        ...(transcript ? { transcript } : {}),
        ...(info.company ? { company: info.company } : {}),
        ...(info.phone ? { phone: info.phone } : {}),
        ...(info.interestedServices?.length ? { interests: info.interestedServices } : {}),
        ...(info.projectDescription ? { projectDescription: info.projectDescription } : {}),
      });
      setCurrentLeadId(data.leadId);
      if (info.name) {
        setCapturedName(info.name);
      }
      // Link lead to conversation
      if (data.leadId) {
        linkLeadToConversation(data.leadId);
      }
      return { success: true, leadId: data.leadId };
    } catch (error) {
      console.error("Lead capture error:", error);
      return { success: false, tooMany: isTooManyLeads(error) };
    }
  }, [locale, linkLeadToConversation]);

  // Handle inline contact form submission
  const handleContactFormSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trap = readSpamTrap(e.currentTarget);
    setContactFormError(null);
    setContactSendFailed(false);

    const { name, email } = contactFormData;

    // Validate
    if (!name.trim()) {
      setContactFormError(
        locale === "es"
          ? "Por favor ingresa tu nombre"
          : locale === "pt"
          ? "Por favor, digite o seu nome"
          : "Please enter your name"
      );
      return;
    }

    // Email validation - must have @ and valid domain
    if (!email.trim() || !EMAIL_PATTERN.test(email.trim())) {
      setContactFormError(
        locale === "es"
          ? "Por favor ingresa un email válido (ej: nombre@gmail.com)"
          : locale === "pt"
          ? "Por favor, digite um e-mail válido (ex: nome@gmail.com)"
          : "Please enter a valid email (e.g., name@gmail.com)"
      );
      return;
    }

    setIsSubmittingContact(true);

    try {
      const result = await handleLeadCapture({ name: name.trim(), email: email.trim() }, trap);

      if (result.success) {
        // Hide the form and add success message
        setShowContactForm(false);
        setContactFormData({ name: "", email: "" });

        const successMessage = locale === "es"
          ? `¡Perfecto ${name}! Ya tengo tus datos. Si quieres, puedes coordinar una llamada directamente con Paul.`
          : locale === "pt"
          ? `Perfeito, ${name}! Já tenho os seus dados. Se quiser, você pode marcar uma conversa diretamente com o Paul.`
          : `Perfect ${name}! I've got your details. If you'd like, you can arrange a call directly with Paul.`;

        setMessages(prev => [...prev, { role: "model", text: successMessage, showWhatsAppCta: true }]);
      } else {
        setContactFormError(
          result.tooMany ? ui.contactForm.errorTooMany : ui.contactForm.errorGeneric
        );
        setContactSendFailed(true);
      }
    } catch {
      setContactFormError(
        locale === "es"
          ? "Hubo un error. Por favor intenta de nuevo."
          : locale === "pt"
          ? "Houve um erro. Por favor, tente de novo."
          : "There was an error. Please try again."
      );
    } finally {
      setIsSubmittingContact(false);
    }
  }, [contactFormData, locale, handleLeadCapture, ui.contactForm]);

  // Trigger showing the contact form. Details the visitor already typed in the
  // chat are pre-filled so they only have to confirm them.
  const triggerContactForm = useCallback((prefill?: { name?: string; email?: string }) => {
    // If voice mode is open, show the voice contact form instead
    if (isVoiceModeOpen) {
      setShowVoiceContactForm(true);
      return;
    }

    const prefillName = prefill?.name?.trim() ?? "";
    const prefillEmail = prefill?.email?.trim() ?? "";
    const hasPrefill = Boolean(prefillName || prefillEmail);
    if (hasPrefill) {
      setContactFormData((current) => ({
        name: prefillName || current.name,
        email: EMAIL_PATTERN.test(prefillEmail) ? prefillEmail : current.email,
      }));
    }

    const askMessage = hasPrefill
      ? locale === "es"
        ? "Confirma tus datos y se los paso a Paul:"
        : locale === "pt"
        ? "Confirme os seus dados e eu passo para o Paul:"
        : "Confirm your details and I'll pass them to Paul:"
      : locale === "es"
      ? "Déjame tu nombre y tu email y se los paso a Paul:"
      : locale === "pt"
      ? "Me deixa o seu nome e e-mail e eu passo para o Paul:"
      : "Leave your name and email and I'll pass them to Paul:";

    setMessages(prev => [...prev, { role: "model", text: askMessage, showContactForm: true }]);
    setShowContactForm(true);
  }, [locale, isVoiceModeOpen]);

  // Handle voice contact form submission
  const handleVoiceContactFormSubmit = useCallback(async (name: string, email: string, phone?: string): Promise<boolean> => {
    try {
      const result = await handleLeadCapture({ name, email, phone });
      if (result.success) {
        setShowVoiceContactForm(false);
        setVoiceUserInfo({
          name,
          email,
          ...(phone ? { phone } : {}),
        });
        // Add success message to chat
        const successMessage = locale === "es"
          ? `¡Perfecto ${name}! Ya tengo tus datos. Si quieres, puedes coordinar una llamada directamente con Paul.`
          : locale === "pt"
          ? `Perfeito, ${name}! Já tenho os seus dados. Se quiser, você pode marcar uma conversa diretamente com o Paul.`
          : `Perfect ${name}! I've got your details. If you'd like, you can arrange a call directly with Paul.`;
        setMessages(prev => [...prev, { role: "model", text: successMessage, showWhatsAppCta: true }]);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, [handleLeadCapture, locale]);

  // Handle voice contact form dismiss
  const handleVoiceContactFormDismiss = useCallback(() => {
    setShowVoiceContactForm(false);
  }, []);

  const openVoiceMode = useCallback(() => {
    setIsVoiceModeOpen(true);
  }, []);

  // Handle lead qualification
  const handleQualifyLead = useCallback(async (data: {
    budgetIndicator: boolean;
    timeline: boolean;
    useCase: boolean;
    decisionMaker: boolean;
    sectorFit: boolean;
    conversationSummary?: string | undefined;
  }): Promise<{ score: number }> => {
    if (!currentLeadId) {
      // Calculate score locally if no lead yet
      let score = 0;
      if (data.budgetIndicator) score++;
      if (data.timeline) score++;
      if (data.useCase) score++;
      if (data.decisionMaker) score++;
      if (data.sectorFit) score++;
      return { score };
    }

    try {
      const response = await fetch("/api/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId: currentLeadId,
          ...data,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update qualification");
      }

      const result = await response.json();
      return { score: result.qualificationScore };
    } catch (error) {
      console.error("Qualification error:", error);
      let score = 0;
      if (data.budgetIndicator) score++;
      if (data.timeline) score++;
      if (data.useCase) score++;
      if (data.decisionMaker) score++;
      if (data.sectorFit) score++;
      return { score };
    }
  }, [currentLeadId]);

  // Open WhatsApp with context
  const openWhatsApp = useCallback((contextMessage?: string) => {
    const message = buildWhatsAppMessage(locale, {
      ...(capturedName ? { userName: capturedName } : {}),
      conversationSummary: contextMessage || whatsAppContext,
    });
    const url = getWhatsAppUrl(WHATSAPP_NUMBER, message);
    window.open(url, "_blank");
  }, [locale, whatsAppContext, capturedName]);

  // Execute a tool call from the AI. Page actions (scroll, modals) run here;
  // anything shown inside the chat is returned so it lands under the reply.
  const executeFunctionCall = useCallback(
    async (call: FunctionCall): Promise<ToolCallEffects> => {
      const { name, args } = call;
      const text = (value: unknown) => (typeof value === "string" ? value : "");

      switch (name) {
        case "navigate_to_section": {
          onNavigate(text(args.section_id));
          return {};
        }

        case "show_project_details": {
          onOpenProjectModal(text(args.project_title));
          return {};
        }

        case "show_service_details": {
          onOpenServiceModal(text(args.service_title));
          return {};
        }

        case "collect_lead_info": {
          // The visitor confirms in the inline form rather than the model's
          // reading of their details being saved directly: it catches typos.
          if (currentLeadId) return { whatsAppCta: true };
          return { contactForm: { name: text(args.name), email: text(args.email) } };
        }

        case "qualify_lead": {
          await handleQualifyLead({
            budgetIndicator: args.budget_indicator === true,
            timeline: args.timeline === true,
            useCase: args.use_case === true,
            decisionMaker: args.decision_maker === true,
            sectorFit: args.sector_fit === true,
            conversationSummary: text(args.conversation_summary) || undefined,
          });
          return {};
        }

        case "suggest_service": {
          // Background only. The model recommends the service in its reply;
          // opening a modal over an answer nobody asked to leave is jarring.
          return {};
        }

        case "offer_whatsapp": {
          setWhatsAppContext(text(args.context_message));
          return { whatsAppCta: true };
        }

        case "schedule_call": {
          // Stay in the chat: capture details first, then hand off to WhatsApp.
          if (currentLeadId) return { whatsAppCta: true };
          return { contactForm: {} };
        }

        default:
          return {};
      }
    },
    [
      onNavigate,
      onOpenProjectModal,
      onOpenServiceModal,
      handleQualifyLead,
      currentLeadId,
    ]
  );

  // The assistant didn't answer: give the visitor WhatsApp and the form instead.
  const showFailure = useCallback(
    (failure: ChatFailure, userMessage: string) => {
      const { text, offerContact } = failure;
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text,
          isFailure: true,
          ...(offerContact ? { showWhatsAppCta: true, showContactForm: true } : {}),
        },
      ]);
      if (offerContact) {
        // Carry their question into WhatsApp so they don't have to type it twice.
        setWhatsAppContext(userMessage.slice(0, 300));
        setShowContactForm(true);
      }
      logMessage("model", text);
    },
    [logMessage]
  );

  // Core function to send message to API (reusable for voice and text)
  const sendMessageToAPI = useCallback(async (userMessage: string) => {
    setIsLoading(true);
    logMessage("user", userMessage);
    const startTime = Date.now();

    try {
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

      const response = await fetch("/api/chat/openrouter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          history: messages.filter((m) => !m.isFailure).map(({ role, text }) => ({ role, text })),
          locale,
          entryContext: context?.type as ChatContextType | undefined,
          sessionId,
          timezone,
          pageUrl: typeof window !== "undefined" ? window.location.href : undefined,
        }),
        signal: AbortSignal.timeout(REPLY_TIMEOUT_MS),
      });

      const data: ChatResponse = await response.json();

      if (!response.ok) {
        console.error("Chat error:", response.status, data.error);
        showFailure(
          describeChatFailure({ status: response.status, serverText: data.text, locale }),
          userMessage
        );
        return;
      }

      // Run tool calls, collecting what they want shown in the chat
      const effects: ToolCallEffects = {};
      for (const call of data.functionCalls ?? []) {
        const result = await executeFunctionCall(call);
        if (result.contactForm) {
          effects.contactForm = { ...effects.contactForm, ...result.contactForm };
        }
        if (result.whatsAppCta) effects.whatsAppCta = true;
      }

      // The reply comes first, then the form or WhatsApp button under it
      const responseText =
        data.text ||
        (locale === "es" ? "Entendido." : locale === "pt" ? "Entendi." : "Got it.");
      const showWhatsAppCta = Boolean(effects.whatsAppCta) && !effects.contactForm;
      setMessages((prev) => [
        ...prev,
        { role: "model", text: responseText, ...(showWhatsAppCta ? { showWhatsAppCta } : {}) },
      ]);
      if (effects.contactForm) {
        triggerContactForm(effects.contactForm);
      }

      // Log assistant response with latency
      const latencyMs = Date.now() - startTime;
      logMessage("model", responseText, {
        modelUsed: process.env.NEXT_PUBLIC_CHAT_MODEL || "openrouter",
        latencyMs,
      });
    } catch (error) {
      // No answer at all: offline, timed out, or something that wasn't JSON.
      console.error("Chat error:", error);
      showFailure(describeChatFailure({ status: null, locale }), userMessage);
    } finally {
      setIsLoading(false);
    }
  }, [messages, locale, context, sessionId, executeFunctionCall, triggerContactForm, logMessage, showFailure]);

  const handleSend = useCallback(async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    await sendMessageToAPI(userMessage);
  }, [input, isLoading, sendMessageToAPI]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  // Handle quick question click with explicit actions
  const handleQuickQuestion = useCallback((question: QuickQuestion) => {
    if (isLoading) return;

    if (question.action === "send") {
      setMessages((prev) => [...prev, { role: "user", text: question.text }]);
      void sendMessageToAPI(question.text);
      return;
    }

    setMessages((prev) => [...prev, { role: "user", text: question.text }]);
    void logMessage("user", question.text);

    if (question.action === "capture_contact") {
      if (currentLeadId) {
        const alreadyCapturedMessage =
          locale === "es"
            ? "Ya tengo tus datos. Si quieres, puedes coordinar una llamada directamente con Paul."
            : locale === "pt"
            ? "Já tenho os seus dados. Se quiser, você pode marcar uma conversa diretamente com o Paul."
            : "I already have your details. If you'd like, you can arrange a call directly with Paul.";
        setMessages((prev) => [
          ...prev,
          { role: "model", text: alreadyCapturedMessage, showWhatsAppCta: true },
        ]);
        void logMessage("model", alreadyCapturedMessage);
        return;
      }

      triggerContactForm();
      return;
    }

    if (question.action === "open_whatsapp") {
      const contextMessage =
        locale === "es"
          ? "Quiero continuar por WhatsApp."
          : locale === "pt"
          ? "Quero continuar pelo WhatsApp."
          : "I want to continue on WhatsApp.";
      openWhatsApp(contextMessage);
    }
  }, [
    isLoading,
    sendMessageToAPI,
    logMessage,
    currentLeadId,
    locale,
    triggerContactForm,
    openWhatsApp,
  ]);

  // Collapsed state - show toggle button
  if (!isOpen) {
    // Someone who minimised a conversation goes back to it, not to the panel.
    const hasConversation = messages.some((m) => m.role === "user");
    return (
      <ChatLauncher
        onChat={hasConversation ? () => onToggle(true) : onLetsTalk}
        whatsapp={{ onClick: () => openWhatsApp() }}
        chatLabel={content.footer.ctaButton}
        whatsappAriaLabel={ui.openWhatsAppAria}
      />
    );
  }

  // Expanded state - show chat window
  return (
    <>
    <div className="fixed bottom-0 left-0 right-0 md:bottom-6 md:right-6 md:left-auto z-[60] flex flex-col items-end font-grotesk">
      <div
        role="dialog"
        aria-label={content.chat.title}
        className="flex h-[85dvh] w-full flex-col overflow-hidden rounded-t-[24px] border border-black/10 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.35)] md:h-[640px] md:max-h-[calc(100dvh-7rem)] md:w-[420px] md:rounded-[24px]"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 bg-[#212121] px-4 py-3.5 text-white">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#00BCD4] text-[#18181b]">
              <Bot size={20} aria-hidden="true" />
            </span>
            <span className="text-sm leading-tight font-bold">
              {content.chat.title}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {/* Voice Mode button */}
            {VOICE_ENABLED && (
              <button
                onClick={openVoiceMode}
                className="px-3 py-1.5 bg-primary text-primary-foreground border-2 border-black hover:bg-primary/90 hover:scale-105 transition-all font-bold text-xs uppercase"
                aria-label={ui.chatWidget.voiceModeAria}
                title={ui.chatWidget.voiceTitle}
              >
                <Phone size={16} className="inline mr-1" />
                {ui.chatWidget.voiceButton}
              </button>
            )}
            {/* WhatsApp button */}
            <button
              onClick={() => openWhatsApp()}
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#25D366] transition-colors hover:bg-white/10"
              aria-label="WhatsApp"
              title={ui.chatWidget.whatsappTitle}
            >
              <WhatsAppIcon size={20} />
            </button>
            {onOpenForm && (
              <button
                onClick={onOpenForm}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 px-3 text-xs font-bold whitespace-nowrap text-white transition-colors hover:bg-white/10"
                aria-label={fifteenMinTitle}
                title={fifteenMinTitle}
              >
                <FileText size={14} />
                {fifteenMinLabel}
              </button>
            )}
            <button
              onClick={() => onToggle(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
              aria-label={ui.closeChatAria}
            >
              <Minimize2 size={20} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div role="log" className="flex-1 space-y-4 overflow-y-auto bg-[#f4f4f5] p-4">
          {messages.map((msg, idx) => {
            const isLastBotMessage = msg.role === "model" && idx === messages.length - 1;
            const showSpeakerIcon = isLastBotMessage && (isPlayingAudio || isLoadingAudio);
            // Only the newest form is live, so a repeated request never shows two.
            const isNewestForm = !messages.slice(idx + 1).some((m) => m.showContactForm);
            const shouldShowForm =
              msg.showContactForm && showContactForm && !currentLeadId && isNewestForm;

            return (
              <div key={idx} className="space-y-3">
                <div
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-[18px] px-4 py-3 text-sm leading-relaxed font-medium shadow-[0_6px_16px_rgba(15,23,42,0.1)] ${
                      msg.role === "user"
                        ? "rounded-br-[6px] bg-[#212121] text-white"
                        : "rounded-bl-[6px] bg-[#00BCD4] text-[#18181b]"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <span className="flex-1 whitespace-pre-line">{msg.text}</span>
                      {showSpeakerIcon && (
                        <span className="flex-shrink-0 mt-0.5">
                          {isLoadingAudio ? (
                            <Loader2 size={14} className="animate-spin" />
                          ) : (
                            <Mic size={14} className="animate-pulse" />
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Inline "Continue on WhatsApp" CTA after lead capture */}
                {msg.showWhatsAppCta && (
                  <div className="flex justify-start">
                    <button
                      onClick={() => openWhatsApp()}
                      className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-[#0b2d1f] shadow-[0_10px_20px_rgba(15,23,42,0.18)] transition-all hover:-translate-y-0.5 hover:bg-[#34e073]"
                    >
                      <WhatsAppIcon size={18} />
                      {msg.isFailure ? ui.contactForm.whatsappCta : ui.chatWidget.arrangeCall}
                    </button>
                  </div>
                )}

                {/* Inline Contact Form */}
                {shouldShowForm && (
                  <div className="flex justify-start">
                    <ChatInlineContactForm
                      locale={locale}
                      formData={contactFormData}
                      formError={contactFormError}
                      isSubmitting={isSubmittingContact}
                      onSubmit={handleContactFormSubmit}
                      onFormDataChange={setContactFormData}
                      whatsApp={
                        contactSendFailed
                          ? { label: ui.contactForm.whatsappCta, onClick: () => openWhatsApp() }
                          : undefined
                      }
                    />
                  </div>
                )}
              </div>
            );
          })}
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex items-center gap-2 rounded-[18px] rounded-bl-[6px] bg-white px-4 py-3 text-[#18181b] shadow-[0_6px_16px_rgba(15,23,42,0.1)]">
                <Loader2 size={16} className="animate-spin" />
                <span className="text-sm font-bold">
                  {ui.chatWidget.thinking}
                </span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Questions */}
        <AIChatQuickQuestions
          locale={locale}
          contextType={context?.type ?? "general"}
          onQuestionClick={handleQuickQuestion}
          isLoading={isLoading}
          contactOnly={messages.some((m) => m.role === "user")}
        />

        {/* Input */}
        <div className="bg-white px-3 pt-1 pb-3">
          <div className="flex gap-2 items-center">
            {/* Voice Mode Button */}
            {VOICE_ENABLED && (
              <button
                onClick={openVoiceMode}
                className="p-3 border-2 border-black transition-all bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                aria-label={ui.chatWidget.voiceModeAria}
                title={ui.chatWidget.voiceTitle}
              >
                <Mic size={20} />
              </button>
            )}
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={content.chat.placeholder}
              aria-label={content.chat.placeholder}
              className="min-w-0 flex-1 rounded-full border border-black/15 bg-[#f4f4f5] px-4 py-3 text-base font-medium text-[#18181b] transition-all outline-none placeholder:text-[#5f5f66] focus:border-[#00BCD4] focus:ring-2 focus:ring-[#00BCD4]/30"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#00BCD4] text-[#18181b] transition-all hover:bg-[#26cbe0] disabled:opacity-50"
              aria-label={content.chat.sendButton}
            >
              <Send size={20} />
            </button>
          </div>
          <PrivacyNote kind="chat" className="mt-2 text-center text-[#52525b]" />
        </div>
      </div>
    </div>

    {/* Voice Conversation Mode Overlay */}
    {VOICE_ENABLED && isVoiceModeOpen && (
      <VoiceConversationMode
        isOpen={true}
        onClose={() => {
          setIsVoiceModeOpen(false);
          setShowVoiceContactForm(false);
        }}
        locale={locale as "es" | "en"}
        showInitialForm={!voiceUserInfo}
        requirePreForm={!voiceUserInfo}
        showContactForm={showVoiceContactForm}
        onContactFormSubmit={handleVoiceContactFormSubmit}
        onContactFormDismiss={handleVoiceContactFormDismiss}
        capturedUserInfo={voiceUserInfo}
      />
    )}
    </>
  );
}
