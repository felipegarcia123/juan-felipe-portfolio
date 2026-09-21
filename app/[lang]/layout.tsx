import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { localizedPageMetadata } from "@/lib/metadata";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { openGraph, ...localized } = localizedPageMetadata(lang);
  return {
    ...localized,
    title: { default: dict.meta.title, template: `%s | ${dict.meta.siteName}` },
    description: dict.meta.description,
    authors: [{ name: dict.meta.siteName }],
    openGraph: { ...openGraph, title: dict.meta.title, description: dict.meta.description, type: "website", siteName: dict.meta.siteName },
    twitter: { card: "summary", title: dict.meta.title, description: dict.meta.description },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <html lang={lang}>
      <body>
        <a className="skip-link" href="#main">{dict.a11y.skipToContent}</a>
        <Header locale={lang} dict={dict} />
        {children}
        <Footer locale={lang} dict={dict} />
      </body>
    </html>
  );
}
