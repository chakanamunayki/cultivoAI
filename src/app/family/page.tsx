import { headers } from "next/headers";
import { FamilyPage } from "@/components/landing/family-page";
import { isEnabledLocale } from "@/content/enabled-locales";
import { buildFamilyMetadata, localeFromAcceptLanguage } from "@/lib/site-metadata";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const accept = (await headers()).get("accept-language") || "";
  return buildFamilyMetadata(localeFromAcceptLanguage(accept, isEnabledLocale("pt")));
}

export default function Page() {
  return <FamilyPage />;
}
