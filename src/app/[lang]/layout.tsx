import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "../globals.css";
import { isLocale, locales } from "@/config/site";
import { getDictionary } from "@/i18n/dictionaries";
import { BookingFlow } from "@/components/BookingFlow";
import { siteOrigin } from "@/config/seo";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { AnalyticsConsent } from "@/components/AnalyticsConsent";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  icons: {
    icon: [
      { url: "/favicon-96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
  },
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return <html lang={lang} data-scroll-behavior="smooth"><body><a className="skip-link" href="#main-content">{lang === "es" ? "Saltar al contenido" : "Skip to content"}</a><BookingFlow locale={lang} dict={dict}>{children}</BookingFlow><GoogleAnalytics /><AnalyticsConsent locale={lang} /><span className="sr-only">{dict.metadata.description}</span></body></html>;
}
