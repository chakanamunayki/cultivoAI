import { PrivacyPage } from "@/components/landing/privacy-page";
import { buildPrivacyMetadata } from "@/lib/site-metadata";

export const metadata = buildPrivacyMetadata("en");

export default function Page() {
  return <PrivacyPage />;
}
