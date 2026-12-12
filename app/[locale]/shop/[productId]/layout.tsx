import { setRequestLocale } from "next-intl/server";

/** Shell statisch: pagina wordt bij eerste bezoek gebouwd en daarna uit de cache geserveerd (data laadt client-side). */
export function generateStaticParams() {
  return [];
}

export default async function ShopProductLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return children;
}
