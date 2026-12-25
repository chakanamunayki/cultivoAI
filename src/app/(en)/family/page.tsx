import { FamilyPage } from "@/components/landing/family-page";
import { buildFamilyMetadata } from "@/lib/site-metadata";

export const metadata = buildFamilyMetadata("en");

export default function Page() {
  return <FamilyPage />;
}
