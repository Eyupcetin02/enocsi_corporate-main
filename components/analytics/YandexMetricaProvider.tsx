"use client";

import Script from "next/script";
import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

declare global {
  interface Window {
    ym?: (...args: any[]) => void;
  }
}

/**
 * YM kurar ve SPA'de hit gönderir.
 */
export default function YandexMetricaProvider() {
  const ymId = process.env.NEXT_PUBLIC_YM_ID;
  const pathname = usePathname();
  const sp = useSearchParams();

  // SPA "hit"
  useEffect(() => {
    if (!ymId || typeof window === "undefined" || typeof window.ym !== "function") return;
    const url = pathname + (sp?.toString() ? `?${sp}` : "");
    window.ym(Number(ymId), "hit", url, {
      title: document.title,
      referer: document.referrer,
    });
  }, [ymId, pathname, sp]);

  if (!ymId) return null;

  return (
    <>
      <Script id="ym-loader" strategy="afterInteractive">{`
        (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],
        k.async=1;k.src=r;a.parentNode.insertBefore(k,a)})
        (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

        ym(${ymId}, "init", {
          clickmap:true,
          trackLinks:true,
          accurateTrackBounce:true,
          webvisor:true
        });
      `}</Script>

      <noscript>
        <div>
          <img
            src={`https://mc.yandex.ru/watch/${ymId}`}
            style={{ position: "absolute", left: "-9999px" }}
            alt=""
          />
        </div>
      </noscript>
    </>
  );
}
