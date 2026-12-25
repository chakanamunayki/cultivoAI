import { PrivacyPage } from "@/components/landing/privacy-page";
import { buildPrivacyMetadata } from "@/lib/site-metadata";

export const metadata = buildPrivacyMetadata("es");

export default function Page() {
  return <PrivacyPage />;
}
