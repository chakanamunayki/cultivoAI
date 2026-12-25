"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/landing/layout/footer";
import { Nav } from "@/components/landing/layout/nav";
import { CustomCursor } from "@/components/landing/ui/custom-cursor";
import { useModal } from "@/components/landing/ui/modal-provider";
import { ModalRenderer } from "@/components/landing/ui/modal-renderer";
import { WhatsAppIcon } from "@/components/landing/ui/whatsapp-icon";
import { PRIVACY } from "@/content/privacy";
import { useLocale } from "@/hooks/use-locale";
import { localePath } from "@/lib/locale-path";

export function PrivacyPage() {
  const { content, locale, ui } = useLocale();
  const { openContactModal } = useModal();
  const privacy = PRIVACY[locale];
  const { whatsapp, whatsappDisplay } = content.footer.contactInfo;
  const withNumber = (text: string) => text.replaceAll("{whatsapp}", whatsappDisplay);

  return (
    <div className="font-grotesk text-foreground min-h-full bg-white">
      <CustomCursor />
      <ModalRenderer onOpenContact={openContactModal} />
      <Nav onOpenChat={openContactModal} />
      <main className="mx-auto max-w-[760px] px-6 pt-36 pb-20">
        <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#18181b] md:text-6xl">
          {privacy.title}
        </h1>
        <p className="mt-4 text-sm font-medium text-[#52525b]">{privacy.status}</p>
        <p className="mt-6 text-lg leading-relaxed text-[#18181b]">{privacy.intro}</p>

        {privacy.sections.map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="text-2xl font-bold tracking-tight text-[#18181b]">{section.title}</h2>
            {section.paragraphs?.map((text) => (
              <p key={text} className="mt-3 leading-relaxed text-[#3f3f46]">
                {withNumber(text)}
              </p>
            ))}
            {section.items && (
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-[#3f3f46] marker:text-[#00BCD4]">
                {section.items.map((text) => (
                  <li key={text}>{withNumber(text)}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <div className="mt-12 flex flex-wrap items-center gap-6">
          <a
            href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-[#0b2d1f] transition-colors hover:bg-[#34e073]"
          >
            <WhatsAppIcon size={18} />
            {privacy.whatsappCta}
          </a>
          <Link
            href={localePath(locale, "/")}
            className="inline-flex items-center gap-2 font-semibold text-[#222] underline underline-offset-4"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            {ui.privacy.back}
          </Link>
        </div>
      </main>
      <Footer onContactClick={openContactModal} />
    </div>
  );
}
