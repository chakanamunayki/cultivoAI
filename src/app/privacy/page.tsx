import { headers } from "next/headers";
import { PrivacyPage } from "@/components/landing/privacy-page";
import { isEnabledLocale } from "@/content/enabled-locales";
import { buildPrivacyMetadata, localeFromAcceptLanguage } from "@/lib/site-metadata";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const accept = (await headers()).get("accept-language") || "";
  return buildPrivacyMetadata(localeFromAcceptLanguage(accept, isEnabledLocale("pt")));
}

export default function Page() {
  return <PrivacyPage />;
}
