"use client";

import Link from "next/link";
import { useCallback } from "react";
import { Button } from "#/packages/ui/src/components/button";
import { Card, CardContent } from "#/packages/ui/src/components/card";
import {
  Cookie,
  Lock,
  FileText,
  ArrowRight,
  BadgeCheck,
} from "#/packages/ui/src/components/icons";
import SiteFooter from "../@footer/default";

export default function Page() {
  const openConsent = useCallback(() => {
    // Consent aracını burada aç (CMP entegrasyonuna bağla)
    // @ts-ignore
    if (typeof window !== "undefined" && window.EnocsiCookieConsent?.open) {
      // @ts-ignore
      window.EnocsiCookieConsent.open();
    }
  }, []);

  const updatedAt = "September 12, 2025";

  const toc = [
    { id: "scope", label: "1) Scope & who we are" },
    { id: "what-are-cookies", label: "2) What are cookies?" },
    { id: "types", label: "3) Types of cookies" },
    { id: "legal-basis", label: "4) Legal basis" },
    { id: "cookies-we-use", label: "5) Cookies we use" },
    { id: "payments-checkout", label: "6) Payments & Checkout" },
    { id: "manage", label: "7) Managing your preferences" },
    { id: "sharing-transfers", label: "8) Data sharing & transfers" },
    { id: "rights", label: "9) Your rights (GDPR & KVKK)" },
    { id: "changes", label: "10) Changes" },
  ];

  type Row = {
    name: string;
    type: string;
    purpose: string;
    duration: string;
    domain: string;
  };

  const cookies: Row[] = [
    {
      name: "enocsi_session",
      type: "Strictly necessary",
      purpose:
        "Auth session for logged-in users; keeps you signed in; includes security flags.",
      duration: "Session",
      domain: ".enocsi.com",
    },
    {
      name: "enocsi_csrf (or similar)",
      type: "Strictly necessary",
      purpose:
        "CSRF protection for forms, including contact/checkout.",
      duration: "Session",
      domain: ".enocsi.com",
    },
    {
      name: "checkout_session (or similar)",
      type: "Strictly necessary",
      purpose:
        "Persists selected product/plan and step state during direct checkout (no cart).",
      duration: "Up to 2h",
      domain: "app.enocsi.com",
    },
    {
      name: "payment_provider_session (iyzico/iyzipay)",
      type: "Strictly necessary",
      purpose:
        "Payment processing, 3-D Secure and fraud/risk checks during checkout.",
      duration: "Session–30d*",
      domain: "*.iyzico.com / .iyzipay.com",
    },
    {
      name: "enocsi_locale",
      type: "Functional",
      purpose: "Saves language/region preferences.",
      duration: "6 months",
      domain: ".enocsi.com",
    },
    {
      name: "_analytics",
      type: "Performance",
      purpose:
        "Aggregated usage analytics to improve flows; not used until consent.",
      duration: "13 months",
      domain: ".enocsi.com / app.enocsi.com",
    },
    {
      name: "_ab_variant",
      type: "Performance",
      purpose:
        "A/B experiments to test UI changes; not used until consent.",
      duration: "90 days",
      domain: ".enocsi.com / app.enocsi.com",
    },
    {
      name: "enocsi_consent",
      type: "Strictly necessary",
      purpose:
        "Stores your consent preferences so we honor them across subdomains.",
      duration: "6–12 months",
      domain: ".enocsi.com",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="bg-radial-[at_50%_0] from-accent/15 to-transparent to-40% bg-no-repeat">
          <div className="container mx-auto px-4 pt-16 pb-8">
            <div className="inline-flex items-center gap-2 rounded-full border bg-gradient-to-tl from-accent/10 to-accent-secondary/10 px-3 py-1 text-xs text-white/80 backdrop-blur-md">
              <BadgeCheck className="h-4 w-4" />
              Legal & Compliance
            </div>

            <h1 className="mt-4 bg-gradient-to-tr from-accent via-accent-via to-accent-secondary bg-clip-text text-4xl font-black leading-tight text-transparent md:text-5xl">
              Cookie Policy
            </h1>

            <p className="mt-3 text-sm text-white/70">
              Last updated: {updatedAt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/contracts" className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white">
                <span className="inline-flex -scale-x-100">
                  <ArrowRight className="h-4 w-4" />
                </span>
                Back to Legal Hub
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="bg-radial-[at_50%_0] from-accent/10 to-transparent to-40% bg-no-repeat">
        <div className="container mx-auto grid grid-cols-1 gap-8 px-4 pb-20 lg:grid-cols-[1fr_300px]">
          {/* Main content */}
          <Card className="!border-accent/15 bg-gradient-to-tl from-[rgba(0,212,255,0.06)] to-[rgba(168,85,247,0.06)] backdrop-blur-xl">
            <CardContent className="p-6 md:p-8">
              {/* 1) Scope & who we are */}
              <section id="scope" className="scroll-mt-24">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-linear-to-tr from-accent via-accent-via to-accent-secondary p-3">
                    <Cookie className="h-5 w-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-semibold">1) Scope &amp; who we are</h2>
                </div>
                <p className="mt-4 text-white/80">
                  This Cookie Policy explains how <strong>ENOCSI YAZILIM TEKNOLOJİLERİ A.Ş.</strong> (“ENOCSI”, “we”, “us”, “our”) uses cookies and similar technologies on our websites and applications, including <strong>enocsi.com</strong> and <strong>app.enocsi.com</strong> (“Site”). Read together with our{" "}
                  <Link href="/privacy-policy" className="underline decoration-accent/60 underline-offset-4 hover:decoration-accent">
                    Privacy Policy
                  </Link>
                  .
                </p>
                <p className="mt-3 text-white/80">
                  <strong>Data Controller:</strong> ENOCSI YAZILIM TEKNOLOJİLERİ A.Ş., Fenerbahçe Mah. İğrip Sok. No:13 İç Kapı No:1, Kadıköy 34726 İstanbul, Türkiye. <br />
                  <strong>Contact:</strong>{" "}
                  <a href="mailto:info@enocsi.com" className="underline decoration-accent/60 underline-offset-4 hover:decoration-accent">
                    info@enocsi.com
                  </a>
                </p>
              </section>

              <hr className="my-8 border-white/10" />

              {/* 2) What are cookies? */}
              <section id="what-are-cookies" className="scroll-mt-24">
                <h2 className="text-2xl font-semibold">2) What are cookies?</h2>
                <p className="mt-4 text-white/80">
                  Small text files placed on your device by your browser. Some are essential to run the Site (e.g., security, session). Others (e.g., analytics) are optional and used only with your consent.
                </p>
              </section>

              <hr className="my-8 border-white/10" />

              {/* 3) Types of cookies */}
              <section id="types" className="scroll-mt-24">
                <h2 className="text-2xl font-semibold">3) Types of cookies</h2>
                <ul className="mt-4 space-y-3 text-white/80">
                  <li>
                    <span className="font-medium text-white">Strictly necessary:</span>{" "}
                    Required for core functions (login session, security/CSRF, checkout flow, fraud checks). Consent not required.
                  </li>
                  <li>
                    <span className="font-medium text-white">Performance/Analytics:</span>{" "}
                    Aggregate usage to improve product. <em>Consent required.</em>
                  </li>
                  <li>
                    <span className="font-medium text-white">Functional:</span>{" "}
                    Remember choices (language/region). <em>Consent required.</em>
                  </li>
                  <li>
                    <span className="font-medium text-white">Advertising:</span>{" "}
                    Ads/measurement (if used). <em>Consent required.</em>
                  </li>
                </ul>
              </section>

              <hr className="my-8 border-white/10" />

              {/* 4) Legal basis */}
              <section id="legal-basis" className="scroll-mt-24">
                <h2 className="text-2xl font-semibold">4) Legal basis</h2>
                <p className="mt-4 text-white/80">
                  <strong>Strictly necessary:</strong> performance of the service you request and/or our legitimate interests (running a secure Site).
                </p>
                <p className="mt-3 text-white/80">
                  <strong>Others:</strong> your explicit consent (GDPR Art. 6(1)(a) &amp; KVKK açık rıza). You can withdraw consent anytime via the preferences tool below.
                </p>
              </section>

              <hr className="my-8 border-white/10" />

              {/* 5) Cookies we use */}
              <section id="cookies-we-use" className="scroll-mt-24">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-linear-to-tr from-accent via-accent-via to-accent-secondary p-3">
                    <FileText className="h-5 w-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-semibold">5) Cookies we use (current set)</h2>
                </div>

                <p className="mt-4 text-white/80">
                  Names may evolve as we improve our services. Third-party providers may set their own cookies; see provider docs for exact names and durations.
                </p>

                <div className="mt-4 overflow-x-auto">
                  <div className="min-w-[880px] rounded-xl border border-white/10 bg-white/5">
                    <div className="grid grid-cols-5 gap-4 border-b border-white/10 px-4 py-3 text-sm font-medium text-white">
                      <div>Name / Provider</div>
                      <div>Type</div>
                      <div>Purpose</div>
                      <div>Duration</div>
                      <div>Domain</div>
                    </div>
                    <div className="divide-y divide-white/10">
                      {cookies.map((c) => (
                        <div key={c.name} className="grid grid-cols-5 gap-4 px-4 py-4 text-sm text-white/80">
                          <div className="font-medium text-white">{c.name}</div>
                          <div>{c.type}</div>
                          <div>{c.purpose}</div>
                          <div>{c.duration}</div>
                          <div className="whitespace-pre-wrap">{c.domain}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* <p className="mt-4 text-xs text-white/60">
                  * Iyzico/iyzipay tarafındaki tam adlar/süreler entegrasyona göre değişebilir. Canlıda DevTools → Application → Cookies ile doğrulayın ve tabloyu güncelleyin.
                </p> */}
              </section>

              <hr className="my-8 border-white/10" />

              {/* 6) Payments & Checkout */}
              <section id="payments-checkout" className="scroll-mt-24">
                <h2 className="text-2xl font-semibold">6) Payments &amp; Checkout (app.enocsi.com)</h2>
                <p className="mt-4 text-white/80">
                  We support direct checkout (no cart). The cookies needed to maintain the checkout flow, perform payment, enable 3-D Secure (PSD2 SCA) and fraud prevention are strictly necessary and used without consent. Analytics/experiments on the checkout UI, if any, are disabled until you consent.
                </p>
              </section>

              <hr className="my-8 border-white/10" />

              {/* 7) Managing your preferences */}
              <section id="manage" className="scroll-mt-24">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-linear-to-tr from-accent via-accent-via to-accent-secondary p-3">
                    <Lock className="h-5 w-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-semibold">7) Managing your preferences</h2>
                </div>
                <p className="mt-4 text-white/80">
                  You can change preferences anytime via the button below or your browser settings. Disabling some cookies may affect Site functionality.
                </p>
                <div className="mt-4">
                  <Button onClick={openConsent} variant="outline" rightIcon={<ArrowRight className="h-4 w-4" />}>
                    Open preferences
                  </Button>
                </div>
                {/* İstersen snippet'i belge amaçlı göster: */}
                {/*
                <pre className="mt-4 rounded-lg border border-white/10 bg-black/40 p-4 text-xs text-white/80 overflow-auto">
{`<button type="button" id="cookie-prefs">Open preferences</button>
<script>
  document.getElementById("cookie-prefs")?.addEventListener("click", () => {
    // Open your CMP / consent modal here, e.g. window.cookieConsent?.open();
  });
</script>`}
                </pre>
                */}
              </section>

              <hr className="my-8 border-white/10" />

              {/* 8) Data sharing & transfers */}
              <section id="sharing-transfers" className="scroll-mt-24">
                <h2 className="text-2xl font-semibold">8) Data sharing &amp; transfers</h2>
                <p className="mt-4 text-white/80">
                  Cookie-derived data may be shared with authorized public authorities and our service providers (e.g., analytics, payment processor iyzico) which may be located outside your country. When required, we implement safeguards (e.g., Standard Contractual Clauses).
                </p>
              </section>

              <hr className="my-8 border-white/10" />

              {/* 9) Your rights */}
              <section id="rights" className="scroll-mt-24">
                <h2 className="text-2xl font-semibold">9) Your rights (GDPR &amp; KVKK)</h2>
                <p className="mt-4 text-white/80">
                  You may request access, rectification, deletion, restriction, objection, portability, and withdraw consent at any time. Contact{" "}
                  <a href="mailto:info@enocsi.com" className="underline decoration-accent/60 underline-offset-4 hover:decoration-accent">
                    info@enocsi.com
                  </a>
                  . You may complain to your local data protection authority.
                </p>
              </section>

              <hr className="my-8 border-white/10" />

              {/* 10) Changes */}
              <section id="changes" className="scroll-mt-24">
                <h2 className="text-2xl font-semibold">10) Changes</h2>
                <p className="mt-4 text-white/80">
                  We may update this policy. We will post the new version here and update the “Last updated” date above.
                </p>
              </section>
            </CardContent>
          </Card>

          {/* TOC / Side panel */}
          <div className="lg:sticky lg:top-20">
            <Card className="!border-accent/15 bg-gradient-to-tl from-[rgba(0,212,255,0.06)] to-[rgba(168,85,247,0.06)] backdrop-blur-xl">
              <CardContent className="p-5">
                <p className="text-sm font-semibold text-white">On this page</p>
                <nav className="mt-3 space-y-2">
                  {toc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="block text-sm text-white/80 hover:text-white"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                <div className="mt-6">
                  <Link
                    href="/privacy-policy"
                    className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white"
                  >
                    Read Privacy Policy
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <SiteFooter container={false} />
    </>
  );
}
