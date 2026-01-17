import "#/packages/ui/src/styles/globals.css";

import favicon from "#/packages/ui/src/static/icon.svg";
import { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, setRequestLocale } from "next-intl/server";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import React from "react";

import { Providers } from "#/components/providers";
import { routing } from "#/i18n/routing";
import GtmProvider from "#/components/analytics/GtmProvider";
import YandexMetricaProvider from "#/components/analytics/YandexMetricaProvider";
import AutoTrack from "#/components/analytics/AutoTrack";

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.enocsi.com"),
  title: "ENOCSI | AI-Powered Trust & Safety",
  description: "ENOCSI is an AI-powered ASPM platform that helps you manage your software supply chain security.",
  icons: { icon: favicon.src },
};

export default async function RootLayout({
  header,
  children,
}: Readonly<{
  children: React.ReactNode;
  header: React.ReactNode;
}>) {
  const locale = await getLocale();

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale} className="dark" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark" />
        {/* <script
          type="text/javascript"
          data-cmp-ab="1"
          src="https://cdn.consentmanager.net/delivery/autoblocking/6872ece782ff3.js"
          data-cmp-host="d.delivery.consentmanager.net"
          data-cmp-cdn="cdn.consentmanager.net"
          data-cmp-codesrc="16"
        ></script> */}
      </head>
      <body
        className={`${fontSans.variable} ${fontMono.variable} bg-radial bg-size-[400%_200%] from-sidebar-accent to-sidebar-accent-secondary dark:via-sidebar-accent-via min-h-svh font-sans antialiased`}
      >
        <GtmProvider />
        <YandexMetricaProvider />
        <AutoTrack />
        <NuqsAdapter>
          <NextIntlClientProvider messages={messages}>
            <Providers>
              {header}
              {children}
            </Providers>
          </NextIntlClientProvider>
        </NuqsAdapter>
      </body>
    </html>
  );
}
