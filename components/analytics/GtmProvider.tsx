"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: any[];
  }
}

/**
 * - GTM yükler
 * - SPA route değişimlerinde custom "virtual_pageview" gönderir
 *   (GTM'de bu event'e GA4 "page_view" tag'i bağlayacağız)
 * - Consent Mode v2 default'larını 'denied' olarak ayarlar
 */
export default function GtmProvider() {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // SPA "virtual_pageview"
  useEffect(() => {
    if (!gtmId || typeof window === "undefined") return;
    const url = pathname + (searchParams?.toString() ? `?${searchParams}` : "");
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "virtual_pageview",
      page_path: url,
      page_title: document.title,
      page_location: window.location.href,
    });
  }, [gtmId, pathname, searchParams]);

  if (!gtmId) return null;

  return (
    <>
      {/* Consent Mode v2 varsayılanları */}
      <Script id="cmv2-defaults" strategy="beforeInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('consent', 'default', {
          ad_user_data: 'denied',
          ad_personalization: 'denied',
          ad_storage: 'denied',
          analytics_storage: 'denied',
          wait_for_update: 500
        });
      `}</Script>

      {/* GTM loader */}
      <Script id="gtm-loader" strategy="afterInteractive">{`
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','${gtmId}');
      `}</Script>

      {/* noscript fallback */}
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>
    </>
  );
}
