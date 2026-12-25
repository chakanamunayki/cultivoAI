import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "@/app/globals.css";
import { ModalProvider } from "@/components/landing/ui/modal-provider";
import { LanguageProvider } from "@/components/providers/language-provider";
import { ENABLED_LOCALES } from "@/content/enabled-locales";
import type { Locale } from "@/content/types";
import { SITE_URL } from "@/lib/site-metadata";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

// JSON-LD structured data for SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Cultivo Labs",
  description:
    "Hands-on tech partner for projects that care for land, people and communities. Based in Colombia, working across Latin America and worldwide.",
  url: SITE_URL,
  founders: [
    {
      "@type": "Person",
      name: "Paul Ronayne",
    },
  ],
  areaServed: "Worldwide",
  knowsLanguage: [...ENABLED_LOCALES],
};

/** The whole HTML page around a language's pages. Each language has its own root layout. */
export function SiteDocument({
  locale,
  children,
}: Readonly<{ locale: Locale; children: React.ReactNode }>) {
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <LanguageProvider>
          <ModalProvider>
            {children}
          </ModalProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
