"use client";

declare global {
  interface Window {
    dataLayer?: any[];
    ym?: (...args: any[]) => void;
  }
}

export type AnalyticsEventParams = Record<string, any>;

/**
 * GA4 (GTM üzerinden) ve Yandex Metrica'ya aynı anda event yollar.
 * - GTM: dataLayer.push({ event, ...params })
 * - YM:   ym(ID, 'reachGoal', event, params)
 */
export function trackEvent(event: string, params: AnalyticsEventParams = {}) {
  if (typeof window === "undefined") return;

  // GTM
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });

  // Yandex
  const ymId = Number(process.env.NEXT_PUBLIC_YM_ID || 0);
  if (ymId && typeof window.ym === "function") {
    window.ym(ymId, "reachGoal", event, params);
  }
}
