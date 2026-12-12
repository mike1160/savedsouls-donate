import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Cormorant_Garamond } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { GoogleTagManager } from "@next/third-parties/google";
import { DeferredStyles } from "./DeferredStyles";

/** HTML-omhulsel (html/head/body). Staat in [locale]/layout zodat de taal uit de URL komt en pagina's statisch/cachebaar zijn. */
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["NGO", "AnimalShelter"],
  name: "Saved Souls Foundation",
  description: "Animal rescue sanctuary in Khon Kaen, Thailand. The only shelter that never rejects paralyzed or special needs dogs. Rescue stray dogs, adopt rescued dogs, sponsor wheelchair dogs.",
  url: "https://www.savedsouls-foundation.org",
  telephone: "+66623698246",
  image: "https://www.savedsouls-foundation.org/savedsoul-logo.webp",
  address: {
    "@type": "PostalAddress",
    streetAddress: "133, Ban Khok Ngam, Ban Fang District, Khon Kaen 40270, Thailand",
    addressLocality: "Ban Khok Ngam, Ban Fang",
    addressRegion: "Khon Kaen",
    postalCode: "40270",
    addressCountry: "TH",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 16.4322,
    longitude: 102.8236,
  },
  openingHours: "Mo-Su 13:30-15:30",
  contactPoint: {
    "@type": "ContactPoint",
    email: "info@savedsouls-foundation.org",
    contactType: "general",
    availableLanguage: ["Dutch", "English", "German", "Spanish", "Thai", "Russian", "French"],
  },
  foundingDate: "2010",
  founder: {
    "@type": "Person",
    name: "Gabriela Leonhard",
  },
  employee: {
    "@type": "Person",
    name: "Melanie de Wit",
    jobTitle: "Manager",
  },
  areaServed: "Thailand",
  keywords: "dog rescue Thailand, disabled dogs, wheelchair dogs, animal shelter Khon Kaen, pet nutrition, dog health, cat health, first aid pets",
  knowsAbout: [
    "disability",
    "paralyzed dogs",
    "wheelchair dogs",
    "animal rescue",
    "dog adoption",
    "cat adoption",
    "pet nutrition",
    "dog health",
    "cat health",
    "vaccinations",
    "first aid for dogs and cats",
    "pet care for beginners",
  ],
  additionalProperty: [
    {
      "@type": "PropertyValue",
      name: "Dogs in care",
      value: 430,
    },
    {
      "@type": "PropertyValue",
      name: "Cats in care",
      value: 32,
    },
  ],
};

const LOCALE_TO_LANG: Record<string, string> = {
  nl: "nl",
  en: "en",
  de: "de",
  es: "es",
  th: "th",
  ru: "ru",
  fr: "fr",
  pl: "pl",
  sv: "sv",
  cs: "cs",
  "de-CH": "de-CH",
  ko: "ko",
  ja: "ja",
  da: "da",
  no: "no",
  "zh-TW": "zh-Hant",
  it: "it",
  "pt-BR": "pt-BR",
  zh: "zh",
  ms: "ms",
  vi: "vi",
};

export default function RootDocument({ locale, children }: { locale: string; children: React.ReactNode }) {
  const lang = LOCALE_TO_LANG[locale] || locale;

  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        {/* Consent Mode v2: default denied vóór GTM — AVG/GDPR */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  'analytics_storage': 'denied',
  'ad_storage': 'denied',
  'ad_user_data': 'denied',
  'ad_personalization': 'denied',
  'wait_for_update': 500
});
gtag('set', 'url_passthrough', true);
gtag('set', 'ads_data_redaction', true);
            `.trim(),
          }}
        />
        {/* Favicons & PWA icons (bestanden in public/) */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-16x16.png" type="image/png" sizes="16x16" />
        <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        {/* LCP: hero op homepage – mobiel lichte variant, desktop volledige */}
        <link rel="preload" href="/woman-dog-wheelchair-mobile.webp" as="image" media="(max-width: 768px)" />
        <link rel="preload" href="/woman-dog-wheelchair.webp" as="image" media="(min-width: 769px)" />
      </head>
      <GoogleTagManager gtmId="GTM-KPHCG78M" />
      <body className={`${GeistSans.variable} ${GeistSans.className} ${GeistMono.variable} ${cormorant.variable} antialiased`}>
        <DeferredStyles />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
