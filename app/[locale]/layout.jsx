import { JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Analytics } from "@vercel/analytics/next";

import { locales, isLocale, SITE_URL } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { I18nProvider } from "@/components/I18nProvider";

// components
import Header from "@/components/Header";
import PageTransition from "@/components/PageTransition";
import StairTransition from "@/components/StairTransition";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-jetbrainsMono",
});

// Only /en, /fr and /nl exist; each is pre-rendered at build time.
export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export function generateMetadata({ params }) {
  const t = getMessages(params.locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.meta.title, template: `%s — Jean-Luc Luzemba` },
    description: t.meta.description,
    openGraph: { title: t.meta.title, description: t.meta.description, locale: params.locale, type: "website" },
  };
}

export default function RootLayout({ children, params }) {
  if (!isLocale(params.locale)) notFound();
  const messages = getMessages(params.locale);
  return (
    <html lang={params.locale}>
      <body className={jetbrainsMono.variable}>
        <I18nProvider locale={params.locale} messages={messages}>
          <Header />
          <StairTransition />
          <PageTransition>{children}</PageTransition>
        </I18nProvider>
        <Analytics />
      </body>
    </html>
  );
}
