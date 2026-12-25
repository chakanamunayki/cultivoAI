"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/landing/ui/reveal";
import { SectionHeader } from "@/components/landing/ui/section-header";
import { useLocale } from "@/hooks/use-locale";
import { localePath } from "@/lib/locale-path";

/** Short home page strip about Paul. The whole family is on /family. */
export function FounderSection() {
  const { content, locale } = useLocale();
  const { founder, teamMembers, footerNote } = content.about;
  const paul = teamMembers.find((member) => member.id === "paul");
  if (!founder || !paul) return null;

  return (
    <section id="about" className="border-b border-black/10 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal>
          <SectionHeader title={founder.title} />
          <div className="grid gap-8 md:grid-cols-[260px_1fr] md:gap-12">
            <div className="relative aspect-[4/5] w-full max-w-[260px] overflow-hidden rounded-[22px] bg-[#e4e4e4]">
              <Image src={paul.imageUrl} alt={paul.name} fill className="object-cover" sizes="260px" />
            </div>
            <div className="text-[#222]">
              <p className="max-w-2xl text-lg leading-relaxed font-medium md:text-xl">{founder.body}</p>
              <dl className="mt-6 max-w-2xl divide-y divide-black/10 border-y border-black/10">
                {founder.facts.map((fact) => (
                  <div key={fact.name} className="py-3 md:grid md:grid-cols-[210px_1fr] md:gap-6">
                    <dt className="font-bold">{fact.name}</dt>
                    <dd className="text-[#3a3a3a]">{fact.text}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 max-w-2xl text-[#3a3a3a]">{footerNote.replace(/\*\*/g, "")}</p>
              <Link
                href={localePath(locale, "/family")}
                className="mt-6 inline-flex items-center gap-2 rounded-[12px] bg-[#1f1f1f] px-5 py-3 font-bold text-white transition-colors hover:bg-black"
              >
                {founder.familyLink}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
