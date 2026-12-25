"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/landing/layout/footer";
import { Nav } from "@/components/landing/layout/nav";
import { FamilySection } from "@/components/landing/sections/family-section";
import { CustomCursor } from "@/components/landing/ui/custom-cursor";
import { useModal } from "@/components/landing/ui/modal-provider";
import { ModalRenderer } from "@/components/landing/ui/modal-renderer";
import { useLocale } from "@/hooks/use-locale";
import { localePath } from "@/lib/locale-path";

export function FamilyPage() {
  const { content, locale } = useLocale();
  const { openContactModal } = useModal();

  return (
    <div className="font-grotesk text-foreground min-h-full bg-white">
      <CustomCursor />
      <ModalRenderer onOpenContact={openContactModal} />
      <Nav onOpenChat={openContactModal} />
      <main>
        <FamilySection />
        <div className="mx-auto max-w-[1600px] px-6 pb-16 md:px-12 lg:px-24">
          <Link
            href={localePath(locale, "/")}
            className="inline-flex items-center gap-2 font-semibold text-[#222] underline underline-offset-4"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            {content.about.founder?.backLink}
          </Link>
        </div>
      </main>
      <Footer onContactClick={openContactModal} />
    </div>
  );
}
