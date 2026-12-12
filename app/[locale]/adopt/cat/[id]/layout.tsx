import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

/** Shell statisch: pagina wordt bij eerste bezoek gebouwd en daarna uit de cache geserveerd (data laadt client-side). */
export function generateStaticParams() {
  return [];
}

export default async function AdoptCatProfileLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return children;
}
