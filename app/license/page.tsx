import Link from "next/link";
import SiteFooter from "../@footer/default";

export default async function Page() {
  return (
    <div className="text-white">
      {/* ====== HERO ====== */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(1100px_520px_at_15%_-10%,rgba(0,212,255,0.10),transparent_60%)]" />
        <div className="pointer-events-none absolute right-[-10%] top-10 -z-10 h-72 w-72 rounded-full bg-accent-secondary/10 blur-3xl" />

        <div className="container mx-auto max-w-screen-2xl px-6 lg:px-8 py-18 md:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] text-white/75 backdrop-blur">
                Open Source License Management
              </div>

              <h1 className="mt-4 text-balance bg-gradient-to-tr from-accent via-accent-via to-accent-secondary bg-clip-text text-4xl font-extrabold leading-tight text-transparent md:text-5xl">
                <span className="block">License Compliance</span>
                <span className="text-white block text-3xl md:text-4xl">Stay Compliant, Avoid Legal Risks</span>
              </h1>

              <p className="mt-4 max-w-[70ch] text-[15px] leading-relaxed text-white/80">
                Ensure license compliance for your open source dependencies. Don't fall foul of the GPL, MIT, Apache, or other licenses.
                Comprehensive license tracking and compliance management for your entire software portfolio.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="https://calendly.com/enocsi-sales/30min"
                  className="inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2 text-sm font-medium text-black shadow-[0_6px_16px_rgba(0,212,255,0.22)] hover:brightness-110"
                >
                  📅 Book a Demo
                </Link>
                <Link
                  href="https://app.enocsi.com/"
                  className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm text-white hover:border-accent/60 hover:text-accent"
                >
                  Check Compliance
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 ring-1 ring-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.28)]">
                <div className="flex items-center gap-2 text-[12px] text-white/70">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  LICENSE COMPLIANCE MONITORING
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
                    <div className="text-3xl font-extrabold text-emerald-300">847</div>
                    <div className="mt-1 text-xs text-white/65">Compliant Licenses</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
                    <div className="text-3xl font-extrabold text-rose-300">3</div>
                    <div className="mt-1 text-xs text-white/65">Risk Licenses</div>
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  {[
                    { name: "MIT License", risk: "LOW RISK", tone: "text-emerald-200" },
                    { name: "Apache 2.0", risk: "LOW RISK", tone: "text-emerald-200" },
                    { name: "GPL v3", risk: "HIGH RISK", tone: "text-rose-300" },
                    { name: "BSD 3-Clause", risk: "LOW RISK", tone: "text-emerald-200" },
                    { name: "LGPL v2.1", risk: "MEDIUM RISK", tone: "text-amber-200" },
                  ].map((l) => (
                    <div key={l.name} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2">
                      <span className="text-sm">{l.name}</span>
                      <span className={`text-[11px] ${l.tone}`}>{l.risk}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== FEATURES ====== */}
      <section className="bg-radial-[at_50%_0] from-accent/12 to-transparent bg-no-repeat border-t-2 border-t-accent/15 mt-10 pt-16 pb-20">
        <div className="container mx-auto max-w-screen-2xl px-6 lg:px-8 py-16">
          <h2 className="text-balance bg-gradient-to-tr from-accent via-accent-via to-accent-secondary bg-clip-text text-3xl font-extrabold text-transparent md:text-4xl">
            Comprehensive License Management
          </h2>
          <p className="mt-3 max-w-[70ch] text-[15px] leading-relaxed text-white/75">
            Protect your organization from legal risks with comprehensive license tracking, compliance monitoring, and intelligent risk assessment for all your dependencies.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: "📜",
                title: "Comprehensive License Detection",
                desc:
                  "Automatically identify and catalog all licenses in your dependencies, including complex multi-license scenarios and license compatibility issues.",
              },
              {
                icon: "⚖️",
                title: "Legal Risk Assessment",
                desc:
                  "Intelligent risk scoring based on license terms, your business model, and usage context. Understand the legal implications of each dependency.",
              },
              {
                icon: "🎯",
                title: "Policy Enforcement",
                desc:
                  "Define custom license policies for your organization. Automatically flag violations and prevent non-compliant dependencies from entering your codebase.",
              },
              {
                icon: "📊",
                title: "Compliance Reporting",
                desc:
                  "Generate detailed compliance reports for legal teams, auditors, and stakeholders. Export license information in multiple formats for documentation.",
              },
              {
                icon: "🔄",
                title: "Continuous Monitoring",
                desc:
                  "Monitor license changes in your dependencies over time. Get alerts when licenses change or new risky licenses are introduced.",
              },
              {
                icon: "🔔",
                title: "Notifications & Workflows",
                desc:
                  "Send real-time alerts via Slack/Email/Webhook and route approvals in CI/CD so legal and engineering stay in sync on license risks.",
              },
            ].map((f) => (
              <article
                key={f.title}
                className="rounded-2xl border border-white/12 bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(0,0,0,0.35)]"
              >
                <div className="text-2xl">{f.icon}</div>
                <h3 className="mt-3 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-white/75">{f.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====== RISK CATEGORIES ====== */}
      <section className="border-t-2 border-t-accent/15 py-16">
        <div className="container mx-auto max-w-screen-2xl px-6 lg:px-8 py-16">
          <h2 className="text-balance bg-gradient-to-tr from-accent via-accent-via to-accent-secondary bg-clip-text text-3xl font-extrabold text-transparent md:text-4xl">
            License Risk Categories
          </h2>
          <p className="mt-3 max-w-[70ch] text-[15px] leading-relaxed text-white/75">
            Understand the risk levels of different open source licenses and their implications for your business and products.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Low */}
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6 ring-1 ring-white/10">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <h3 className="text-lg font-semibold">Low Risk Licenses</h3>
              </div>
              <p className="mt-2 text-sm text-white/75">
                Permissive licenses with minimal restrictions that are generally safe for commercial use.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {["MIT", "Apache 2.0", "BSD 3-Clause", "ISC", "Unlicense"].map((t) => (
                  <span key={t} className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[11px]">
                    {t}
                  </span>
                ))}
              </div>
              <ul className="mt-4 space-y-1 text-sm text-white/80">
                <li>✓ Commercial use allowed</li>
                <li>✓ Modification allowed</li>
                <li>✓ Distribution allowed</li>
                <li>✓ Private use allowed</li>
              </ul>
            </div>

            {/* Medium */}
            <div className="rounded-2xl border border-amber-500/25 bg-amber-500/5 p-6 ring-1 ring-white/10">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <h3 className="text-lg font-semibold">Medium Risk Licenses</h3>
              </div>
              <p className="mt-2 text-sm text-white/75">
                Licenses with some restrictions that require careful consideration and compliance measures.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {["LGPL v2.1", "LGPL v3", "MPL 2.0", "EPL 2.0", "CDDL 1.0"].map((t) => (
                  <span key={t} className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[11px]">
                    {t}
                  </span>
                ))}
              </div>
              <ul className="mt-4 space-y-1 text-sm text-white/80">
                <li>⚠️ Copyleft requirements (file/library level)</li>
                <li>⚠️ Must disclose modifications to covered files when distributing</li>
                <li>✓ Commercial use allowed</li>
                <li>⚠️ Mind linking rules & license compatibility</li>
              </ul>
            </div>

            {/* High */}
            <div className="rounded-2xl border border-rose-500/25 bg-rose-500/5 p-6 ring-1 ring-white/10">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-rose-400" />
                <h3 className="text-lg font-semibold">High-Risk / Restricted Licenses</h3>
              </div>
              <p className="mt-2 text-sm text-white/75">
                Strong copyleft or source-available licenses with significant obligations or restrictions.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {["GPL v2", "GPL v3", "AGPL v3", "SSPL", "BUSL"].map((t) => (
                  <span key={t} className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[11px]">
                    {t}
                  </span>
                ))}
              </div>
              <ul className="mt-4 space-y-1 text-sm text-white/80">
                <li>❌ Strong copyleft obligations (GPL/AGPL)</li>
                <li>❌ Source disclosure if distributing (GPL) or offering as a network service (AGPL)</li>
                <li>❌ May require open-sourcing the combined application</li>
                <li>❌ SSPL/BUSL are not OSI-approved; commercial restrictions apply</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ====== CTA ====== */}
      <section className="relative overflow-hidden border-t-2 border-t-accent/15 py-16">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(1100px_520px_at_50%_-10%,rgba(0,212,255,0.08),transparent_60%)]" />
        <div className="container mx-auto max-w-screen-2xl px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Ready to Ensure License Compliance?
          </h2>
          <p className="mx-auto mt-3 max-w-[80ch] text-[15px] leading-relaxed text-white/80">
            Protect your organization from legal risks and ensure compliance with open source licenses. Start managing your license obligations today.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="https://app.enocsi.com/"
              className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-black shadow-[0_6px_16px_rgba(0,212,255,0.25)] hover:brightness-110"
            >
              Start Compliance Check
            </Link>
            <Link
              href="https://calendly.com/enocsi-sales/30min"
              className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm text-white hover:border-accent/60 hover:text-accent"
            >
              Schedule Demo
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
