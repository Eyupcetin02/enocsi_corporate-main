"use client";

import { useEffect } from "react";
import { trackEvent } from "#/lib/analytics";

/**
 * - data-analytics-event ile işaretlenmiş buton/link tıklamalarını yakalar
 * - data-analytics-event="form_submit" olan formları yakalar
 * - data-analytics-section ile işaretli bölümler %50 görünür olunca "section_view" gönderir
 * - 10s/30s/60s sayfada kalma event'leri yollar
 */
export default function AutoTrack() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement)?.closest<HTMLElement>("[data-analytics-event]");
      if (!el) return;

      const event = el.getAttribute("data-analytics-event") || "click";
      let params: any = {};
      const raw = el.getAttribute("data-analytics-params");
      if (raw) {
        try { params = JSON.parse(raw); } catch {}
      }
      if (!params.text) params.text = el.textContent?.trim()?.slice(0, 100);
      if (!params.id) params.id = el.id || undefined;
      const a = el.closest("a") as HTMLAnchorElement | null;
      if (!params.href && a?.href) params.href = a.href;

      trackEvent(event, params);
    };

    const onSubmit = (e: Event) => {
      const form = e.target as HTMLFormElement;
      if (!form || !form.matches("[data-analytics-event]")) return;
      const event = form.getAttribute("data-analytics-event") || "form_submit";
      const params = {
        id: form.id || undefined,
        name: form.getAttribute("name") || undefined,
      };
      trackEvent(event, params);
    };

    document.addEventListener("click", onClick, { capture: true });
    document.addEventListener("submit", onSubmit, { capture: true });

    // Section view
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-analytics-section]"));
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            const id = (entry.target as HTMLElement).getAttribute("data-analytics-section")!;
            if (!seen.has(id)) {
              seen.add(id);
              trackEvent("section_view", { section_id: id });
            }
          }
        }
      },
      { threshold: [0.5] }
    );
    sections.forEach((s) => io.observe(s));

    // Time-on-page milestone'ları
    const timers = [10, 30, 60].map((s) =>
      setTimeout(() => trackEvent("engagement_timer", { seconds: s }), s * 1000)
    );

    return () => {
      document.removeEventListener("click", onClick, { capture: true } as any);
      document.removeEventListener("submit", onSubmit, { capture: true } as any);
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return null;
}
