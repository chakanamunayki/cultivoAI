import { CheckCheck } from "lucide-react";
import type { HeroFieldExample, HeroFieldStory } from "@/content/types";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./whatsapp-icon";

interface HeroFieldChatProps {
  field: HeroFieldExample;
  story: HeroFieldStory;
  className?: string;
}

/** A short example WhatsApp exchange from the field, shown in the hero. */
export function HeroFieldChat({ field, story, className }: HeroFieldChatProps) {
  return (
    <div className={className}>
      {/* Below lg the strip carries the figures, and from xl up the outline over the video does. */}
      <p className="mb-2.5 hidden text-[15px] leading-snug font-semibold text-white lg:block xl:hidden">
        {story.phoneLine}
      </p>
      <div
        role="img"
        aria-label={story.ariaLabel}
        className="overflow-hidden rounded-[16px] bg-[#efeae2] font-sans text-[14px] leading-snug text-[#111b21] shadow-[0_14px_30px_rgba(0,0,0,0.35)]"
      >
        <div aria-hidden>
          <div className="flex items-center gap-2 bg-white px-3.5 py-2.5 text-[#111b21]">
            <span className="text-[#1fa855]">
              <WhatsAppIcon size={18} />
            </span>
            <span className="font-semibold">{field.chatName}</span>
            <span className="ml-auto text-xs text-[#54656f]">{field.sampleLabel}</span>
          </div>
          {/* Every story is laid out in the same cell, so the card is always as tall as the longest. */}
          <div className="grid p-3">
            {field.stories.map((item) => (
              <Messages
                key={item.note}
                story={item}
                brainName={field.brainName}
                active={item === story}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface MessagesProps {
  story: HeroFieldStory;
  brainName: string;
  active: boolean;
}

function Messages({ story, brainName, active }: MessagesProps) {
  return (
    <div className={cn("col-start-1 row-start-1 space-y-2", !active && "invisible")}>
      <div
        className={cn(
          "w-[88%] rounded-[10px] rounded-tl-none bg-white px-3 py-2",
          active && "hero-message"
        )}
      >
        <p className="text-[13px] font-semibold text-[#a3501f]">{story.noteFrom}</p>
        <p>{story.note}</p>
        <p className="text-right text-[11px] text-[#667781]">{story.time}</p>
      </div>
      <div
        className={cn(
          "ml-auto w-[88%] rounded-[10px] rounded-tr-none bg-[#d9fdd3] px-3 py-2",
          active && "hero-message hero-message--reply"
        )}
      >
        <p className="text-[13px] font-semibold text-[#00695c]">{brainName}</p>
        <p>{story.reply}</p>
        <p className="flex items-center justify-end gap-1 text-[11px] text-[#667781]">
          {story.time}
          <CheckCheck size={14} className="text-[#53bdeb]" />
        </p>
      </div>
    </div>
  );
}
