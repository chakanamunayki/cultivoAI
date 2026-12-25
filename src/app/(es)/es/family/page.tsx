import { FamilyPage } from "@/components/landing/family-page";
import { buildFamilyMetadata } from "@/lib/site-metadata";

export const metadata = buildFamilyMetadata("es");

export default function Page() {
  return <FamilyPage />;
}
