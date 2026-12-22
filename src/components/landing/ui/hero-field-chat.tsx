import { CheckCheck } from "lucide-react";
import type { HeroFieldExample } from "@/content/types";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./whatsapp-icon";

/** A short example WhatsApp exchange from the field, shown in the hero. */
export function HeroFieldChat({ field, className }: { field: HeroFieldExample; className?: string }) {
  return (
    <div
      role="img"
      aria-label={field.ariaLabel}
      className={cn(
        "overflow-hidden rounded-[16px] bg-[#efeae2] font-sans text-[14px] leading-snug text-[#111b21] shadow-[0_14px_30px_rgba(0,0,0,0.35)]",
        className
      )}
    >
      <div aria-hidden>
        <div className="flex items-center gap-2 bg-white px-3.5 py-2.5 text-[#111b21]">
          <span className="text-[#1fa855]">
            <WhatsAppIcon size={18} />
          </span>
          <span className="font-semibold">{field.chatName}</span>
          <span className="ml-auto text-xs text-[#54656f]">{field.sampleLabel}</span>
        </div>
        <div className="space-y-2 p-3">
          <div className="hero-message w-[88%] rounded-[10px] rounded-tl-none bg-white px-3 py-2">
            <p className="text-[13px] font-semibold text-[#a3501f]">{field.noteFrom}</p>
            <p>{field.note}</p>
            <p className="text-right text-[11px] text-[#667781]">{field.noteTime}</p>
          </div>
          <div className="hero-message hero-message--reply ml-auto w-[88%] rounded-[10px] rounded-tr-none bg-[#d9fdd3] px-3 py-2">
            <p>{field.reply}</p>
            <p className="flex items-center justify-end gap-1 text-[11px] text-[#667781]">
              {field.replyTime}
              <CheckCheck size={14} className="text-[#53bdeb]" />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
