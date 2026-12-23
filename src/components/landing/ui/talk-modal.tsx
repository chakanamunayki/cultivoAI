"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, Bot, FileText } from "lucide-react";
import { useModal } from "@/components/landing/ui/modal-provider";
import { WhatsAppIcon } from "@/components/landing/ui/whatsapp-icon";
import { useLocale } from "@/hooks/use-locale";
import { cn } from "@/lib/utils";

interface TalkModalProps {
  onOpenForm: () => void;
  onOpenAssistant?: () => void;
}

const optionClass =
  "group flex w-full items-center gap-4 rounded-[18px] p-4 text-left shadow-[0_10px_24px_rgba(0,0,0,0.22)] transition-all hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none md:p-5";
const iconClass = "flex h-12 w-12 shrink-0 items-center justify-center rounded-full";

/** "Let's talk": WhatsApp first, then the form, then the assistant. */
export function TalkModal({ onOpenForm, onOpenAssistant }: TalkModalProps) {
  const { content, ui } = useLocale();
  const { closeModal } = useModal();
  const { talk } = ui;
  const whatsappHref = `https://wa.me/${content.footer.contactInfo.whatsapp.replace(/\D/g, "")}`;

  return (
    <div className="font-grotesk max-h-[92vh] overflow-y-auto bg-[#212121] p-6 md:p-8">
      <Dialog.Title className="pr-14 text-3xl leading-none font-black tracking-tight text-white md:text-4xl">
        {talk.title}
      </Dialog.Title>
      <Dialog.Description className="mt-3 pr-10 font-medium text-white/75">
        {talk.subtitle}
      </Dialog.Description>

      <div className="mt-6 space-y-3">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeModal}
          className={cn(optionClass, "bg-[#25D366] text-[#0b2d1f] hover:bg-[#34e073]")}
        >
          <span className={cn(iconClass, "bg-[#0b2d1f] text-[#25D366]")}>
            <WhatsAppIcon size={24} />
          </span>
          <OptionText title={talk.whatsappTitle} detail={talk.whatsappDetail} />
        </a>

        <button
          type="button"
          onClick={onOpenForm}
          className={cn(optionClass, "bg-[#f1f1f1] text-[#18181b] hover:bg-white")}
        >
          <span className={cn(iconClass, "bg-[#00BCD4] text-[#18181b]")}>
            <FileText size={22} aria-hidden="true" />
          </span>
          <OptionText title={talk.formTitle} detail={talk.formDetail} />
        </button>

        {onOpenAssistant && (
          <button
            type="button"
            onClick={onOpenAssistant}
            className={cn(
              optionClass,
              "border border-white/15 bg-white/5 text-white hover:bg-white/10"
            )}
          >
            <span className={cn(iconClass, "bg-white/10 text-[#00BCD4]")}>
              <Bot size={24} aria-hidden="true" />
            </span>
            <OptionText title={talk.assistantTitle} detail={talk.assistantDetail} />
          </button>
        )}
      </div>
    </div>
  );
}

function OptionText({ title, detail }: { title: string; detail: string }) {
  return (
    <>
      <span className="min-w-0 flex-1">
        <span className="block text-lg leading-tight font-bold">{title}</span>
        <span className="mt-1 block text-sm leading-snug font-medium opacity-80">{detail}</span>
      </span>
      <ArrowRight
        size={20}
        aria-hidden="true"
        className="shrink-0 transition-transform group-hover:translate-x-1"
      />
    </>
  );
}
