import { SiteDocument } from "@/components/site-document";
import { buildSiteMetadata } from "@/lib/site-metadata";

export const metadata = buildSiteMetadata("es");

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument locale="es">{children}</SiteDocument>;
}
