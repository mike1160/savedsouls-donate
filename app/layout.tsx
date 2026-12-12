import type { Metadata, Viewport } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Saved Souls Foundation | Donate, Adopt & Sponsor Disabled Dogs in Thailand",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  description:
    "Saved Souls Foundation in Khon Kaen, Thailand: the only shelter that never rejects paralyzed or special needs dogs. Rescue stray dogs, adopt rescued dogs, sponsor wheelchair dogs. Donate since 2010.",
  keywords: ["Saved Souls Foundation", "Thailand", "Khon Kaen", "disabled dogs", "rescued dogs", "stray dogs", "wheelchair dogs", "paralyzed dogs", "dog rescue Thailand", "animal shelter Thailand", "donate", "adopt dog", "sponsor dog", "animal rescue Khon Kaen", "donate to dog rescue Thailand"],
  authors: [{ name: "Saved Souls Foundation", url: "https://www.savedsouls-foundation.org" }],
  openGraph: {
    title: "Saved Souls Foundation | Donate, Adopt & Sponsor Disabled Dogs",
    description:
      "Saved Souls Foundation Khon Kaen: rescue stray dogs, adopt rescued dogs, sponsor wheelchair dogs. The only shelter in Thailand for paralyzed and special needs animals.",
    type: "website",
    images: [
      {
        url: "/savedsoul-logo.webp",
        width: 1200,
        height: 630,
        alt: "Saved Souls Foundation – Animal sanctuary in Khon Kaen, Thailand",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saved Souls Foundation | Donate & Adopt Disabled Dogs",
    description: "Saved Souls Foundation: dog rescue shelter in Khon Kaen, Thailand. Rescued dogs, stray dogs, wheelchair dogs. Donate, adopt, sponsor.",
    images: ["/savedsoul-logo.webp"],
  },
  robots: "index, follow",
  metadataBase: new URL("https://www.savedsouls-foundation.org"),
  verification: {
    google: "m6dbi2wdsONicsDH8Bls2WsUGBqkiPw2YMJfyvlBy9w",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

/** Doorgeefluik: het html-omhulsel staat in app/[locale]/layout.tsx (via RootDocument), zonder headers(), zodat pagina's statisch zijn. */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
