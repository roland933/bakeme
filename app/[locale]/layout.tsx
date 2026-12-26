import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";

import { routing, type Locale } from "@/i18n/routing";
import { AudioProvider } from "@/components/providers/audio-provider";
import "../globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "BakeMe – Discover Your Pastry Personality",
  description:
    "Take a fun personality quiz and discover which pastry matches your personality!",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function RootLayout({
  children,
  params,
}: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    throw new Error("Invalid locale");
  }



  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body
        className={`${fredoka.variable} ${nunito.variable} antialiased`}
      >
        <NextIntlClientProvider messages={messages}>
          <AudioProvider>
                  {children}
          </AudioProvider>
    
        </NextIntlClientProvider>
      </body>
    </html>
  );
}