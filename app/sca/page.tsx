import ActionBanner from "#/components/action-banner";
import { BellRing, GitBranch, PackageSearch, RefreshCw, Wand2, Workflow } from "lucide-react";
import Link from "next/link";
import SiteFooter from "../@footer/default";

const Capabilities = [
  { icon: <PackageSearch className="text-accent-foreground h-6 w-6" />, title: "Deep Dependency Scanning", description: "Scans all direct and transitive dependencies across multiple programming languages, providing complete visibility into your software stack and ensuring vulnerabilities are detected and addressed throughout every layer of your projects." },
  { icon: <Wand2 className="text-accent-foreground h-6 w-6" />, title: "AI-Powered Remediation", description: "Provides instant, infrastructure-level fixes for package vulnerabilities, offering actionable mitigation before patches, ensuring speed, resilience, and continuous security." },
  { icon: <Workflow className="text-accent-foreground h-6 w-6" />, title: "Dependency Graph", description: "Reveals the complete chain of dependencies, showing exactly where vulnerabilities originate. By mapping direct and transitive packages, it empowers teams with full visibility, faster root-cause analysis, and more effective remediation decisions." },
  { icon: <RefreshCw className="text-accent-foreground h-6 w-6" />, title: "Continuous & Periodic Scanning", description: "Provides continuous, periodic scans of your dependencies, ensuring emerging vulnerabilities are detected early. Automated monitoring keeps your software supply chain secure, current, and resilient with instant alerts." },
  { icon: <BellRing className="text-accent-foreground h-6 w-6" />, title: "Smart Alerting & Notifications", description: "Sends instant alerts for every detected vulnerability via notification platforms. If the alert hasn’t been read, daily reminders are sent to ensure critical risks are always noticed and addressed." },
  { icon: <GitBranch className="text-accent-foreground h-6 w-6" />, title: "Branch-Specific Scanning & Policies", description: "Allows different environments to have custom scans and security policies. Test and production environments can be tailored separately, ensuring each environment is protected according to its specific risk and compliance requirements." }
];

export default async function Page() {
  return (
    <main className="relative isolate min-h-screen text-white">
      <div className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(1200px_600px_at_18%_-10%,rgba(0,212,255,0.06),transparent_60%),radial-gradient(1000px_520px_at_85%_-20%,rgba(168,85,247,0.05),transparent_60%)]" />
      <div className="pointer-events-none fixed inset-0 -z-30 opacity-[.03] bg-[linear-gradient(0deg,transparent_23px,rgba(255,255,255,0.07)_24px,transparent_25px),linear-gradient(90deg,transparent_23px,rgba(255,255,255,0.07)_24px,transparent_25px)] bg-[length:24px_24px]" />

      {/* ========== HERO ========== */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(1100px_520px_at_15%_-10%,rgba(0,212,255,0.10),transparent_60%)]" />
        <div className="pointer-events-none absolute right-[-10%] top-10 -z-10 h-72 w-72 rounded-full bg-accent-secondary/10 blur-3xl" />

        <div className="container mx-auto max-w-screen-2xl px-6 lg:px-8 py-20">
          <div className="grid min-h-[58vh] grid-cols-1 items-center gap-y-10 gap-x-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/75 backdrop-blur">
                Software Composition Analysis
              </div>

              <h1 className="mt-6 text-balance bg-gradient-to-tr from-accent via-accent-via to-accent-secondary bg-clip-text text-5xl font-extrabold leading-[1.06] tracking-tight text-transparent md:text-6xl">
                Secure Your Open Source Dependencies
              </h1>

              <p className="mt-5 max-w-[72ch] text-[15.5px] leading-relaxed text-white/80">
                Modern software relies on open-source and third-party components — the hidden weak links in your software supply chain. Our next-gen Software Composition Analysis (SCA) platform automatically scans dependencies for security vulnerabilities and license risks, offering AI-recommended infrastructure fixes, and policy-based pipeline enforcement. Integrated directly into your CI/CD workflows, it ensures that your software supply chain stays secure — without slowing down development. When critical issues are found, builds pause until a decision is made — giving you full control before release.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="https://calendly.com/enocsi-sales/30min" className="inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2 text-sm font-medium text-black shadow-[0_6px_16px_rgba(0,212,255,0.25)] hover:brightness-110">
                  📅 Book a Demo
                </Link>
                <Link href="https://app.enocsi.com/" className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:border-accent/60 hover:text-accent">
                  Try SCA Free
                </Link>
              </div>
            </div>

            <div className="hidden lg:col-span-5 lg:block">
              <div className="relative rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl ring-1 ring-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.28)]">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden />
                  <span className="text-[13px] font-semibold tracking-wider uppercase text-accent">SCA</span>
                  <span className="text-[11px] text-white/60">scanning • active</span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-[radial-gradient(100%_100%_at_0%_0%,rgba(0,212,255,0.08),transparent)] p-5 text-center">
                    <div className="text-3xl font-extrabold text-accent">247</div>
                    <div className="mt-1 text-xs text-white/65">Dependencies Scanned</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[radial-gradient(100%_100%_at_0%_0%,rgba(168,85,247,0.10),transparent)] p-5 text-center">
                    <div className="text-3xl font-extrabold text-accent">12</div>
                    <div className="mt-1 text-xs text-white/65">Vulnerabilities Found</div>
                  </div>
                </div>

                <div className="mt-6 h-px w-full bg-white/10" />
                <p className="mt-3 text-[12px] text-white/55">Live telemetry from your CI/CD scans. Detailed results below.</p>
              </div>

              <ul className="mt-4 flex flex-wrap gap-2 text-xs text-white/70">
                {["No source-code access", "Containerized scanning", "CI/CD ready"].map((t) => (
                  <li key={t} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="container mx-auto max-w-screen-xl px-6 lg:px-8 pb-20">
          <div className="rounded-3xl border border-white/5 bg-white/5 p-6 md:p-7 ring-1 ring-white/10 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
            <div className="flex items-center justify-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden />
              <h3 className="text-[13px] font-semibold uppercase tracking-wider text-accent">SCA</h3>
            </div>

            <div className="mt-4 h-px w-full bg-white/10" />

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {/* Language */}
              <div className="min-h-[360px] flex flex-col rounded-2xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent p-4 ring-1 ring-white/10">
                <h4 className="mb-2 text-sm font-semibold">Language Scanning</h4>
                <div className="space-y-3">
                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[radial-gradient(120%_120%_at_8%_0%,rgba(255,0,122,0.10),transparent)] px-4 py-3">
                    <span className="absolute left-0 top-0 h-full w-1 bg-pink-500/80" />
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold text-white">CVE-2024-1234</div>
                        <div className="text-xs text-white/70">lodash@4.17.20</div>
                      </div>
                      <span className="rounded-md bg-pink-600/25 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-pink-100">Critical</span>
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[radial-gradient(120%_120%_at_8%_0%,rgba(234,88,12,0.10),transparent)] px-4 py-3">
                    <span className="absolute left-0 top-0 h-full w-1 bg-rose-400/80" />
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold text-white">CVE-2024-5678</div>
                        <div className="text-xs text-white/70">express@4.18.1</div>
                      </div>
                      <span className="rounded-md bg-rose-500/25 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-rose-100">High</span>
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[radial-gradient(120%_120%_at_8%_0%,rgba(234,179,8,0.10),transparent)] px-4 py-3">
                    <span className="absolute left-0 top-0 h-full w-1 bg-amber-400/90" />
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold text-white">CVE-2024-9012</div>
                        <div className="text-xs text-white/70">axios@0.27.2</div>
                      </div>
                      <span className="rounded-md bg-amber-500/25 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-100">Medium</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* System */}
              <div className="min-h-[360px] flex flex-col rounded-2xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent p-4 ring-1 ring-white/10">
                <h4 className="mb-2 text-sm font-semibold">System libraries Scan</h4>
                <div className="space-y-3">
                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                    <span className="absolute left-0 top-0 h-full w-1 bg-cyan-400/80" />
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold text-white">Base image</div>
                        <div className="text-xs text-white/70">ubuntu:22.04</div>
                      </div>
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-white/70">manifest</span>
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[radial-gradient(120%_120%_at_8%_0%,rgba(234,88,12,0.10),transparent)] px-4 py-3">
                    <span className="absolute left-0 top-0 h-full w-1 bg-rose-400/80" />
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold text-white">OpenSSL 3.0.2</div>
                        <div className="text-xs text-white/70">CVE-2023-2650</div>
                      </div>
                      <span className="rounded-md bg-rose-500/25 px-2 py-0.5 text-[10px] font-semibold uppercase text-rose-100">High</span>
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                    <span className="absolute left-0 top-0 h-full w-1 bg-emerald-400/80" />
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold text-white">glibc 2.35</div>
                        <div className="text-xs text-white/70">no known issues</div>
                      </div>
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-200">OK</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* License */}
              <div className="min-h-[360px] flex flex-col rounded-2xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent p-4 ring-1 ring-white/10">
                <h4 className="mb-2 text-sm font-semibold">Licence Scan</h4>
                <div className="flex flex-wrap gap-1.5">
                  {["MIT", "Apache-2.0", "BSD-3-Clause", "GPL-3.0"].map((l) => (
                    <span key={l} className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] text-white/80">{l}</span>
                  ))}
                </div>

                <div className="mt-3 space-y-3">
                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[radial-gradient(120%_120%_at_8%_0%,rgba(239,68,68,0.10),transparent)] px-4 py-3">
                    <span className="absolute left-0 top-0 h-full w-1 bg-red-400/90" />
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold text-white">Copyleft risk</div>
                        <div className="text-xs text-white/70">GPL-3.0 detected in transitive deps</div>
                      </div>
                      <span className="rounded-md bg-red-500/25 px-2 py-0.5 text-[10px] font-semibold text-red-100">FLAG</span>
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[radial-gradient(120%_120%_at_8%_0%,rgba(245,158,11,0.10),transparent)] px-4 py-3">
                    <span className="absolute left-0 top-0 h-full w-1 bg-amber-400/90" />
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold text-white">Missing LICENSE</div>
                        <div className="text-xs text-white/70">2 packages without explicit license</div>
                      </div>
                      <span className="rounded-md bg-amber-500/25 px-2 py-0.5 text-[10px] font-semibold text-amber-100">2 pkgs</span>
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                    <span className="absolute left-0 top-0 h-full w-1 bg-emerald-400/80" />
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold text-white">Policy compatibility</div>
                        <div className="text-xs text-white/70">org policy match</div>
                      </div>
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-200">94%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== CAPABILITIES ========== */}
      <section className="relative overflow-hidden bg-radial-[at_50%_0] from-accent/15 border-t-accent/15 mx-auto mt-10 border-t-2 from-0% to-transparent to-40% bg-no-repeat pt-1.5">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(1100px_520px_at_15%_-10%,rgba(0,212,255,0.10),transparent_60%)]" />
        <div className="pointer-events-none absolute right-[-10%] top-10 -z-10 h-72 w-72 rounded-full bg-accent-secondary/10 blur-3xl" />

        <div className="container mx-auto max-w-screen-2xl px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-[11px] text-white/70 backdrop-blur">
              Capabilities
            </div>
            <h2 className="mt-4 text-balance bg-gradient-to-tr from-accent via-accent-via to-accent-secondary bg-clip-text text-3xl font-extrabold tracking-tight text-transparent md:text-4xl">
              Comprehensive SCA Capabilities
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-white/75">
              Our advanced Software Composition Analysis provides deep insights into your open source dependencies with industry-leading accuracy and speed.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Capabilities.map((f) => (
              <article key={f.title} className="group relative overflow-hidden rounded-2xl border border-white/12 bg-white/5 px-6 py-10 ring-1 ring-white/10 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(0,0,0,0.35)]">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <div className="flex items-start gap-6">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-white/10 bg-[linear-gradient(140deg,rgba(0,212,255,.18),rgba(168,85,247,.14))] text-xl">
                    <span aria-hidden>{f.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold leading-snug">{f.title}</h3>
                    <p className="mt-2 text-sm text-white/75">{f.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS (refined) ========== */}
      <section className="relative overflow-hidden bg-radial-[at_50%_0] from-accent/15 border-t-accent/15 mx-auto mt-10 border-t-2 from-0% to-transparent to-40% bg-no-repeat pt-1.5">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(1100px_520px_at_15%_-10%,rgba(0,212,255,0.10),transparent_60%)]" />
        <div className="pointer-events-none absolute right-[-10%] top-10 -z-10 h-72 w-72 rounded-full bg-accent-secondary/10 blur-3xl" />

        <div className="container mx-auto max-w-screen-2xl px-6 lg:px-8 py-20">
          {/* left copy */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-[11px] text-white/70 backdrop-blur">
              How it Works
            </div>
            <h2 className="mt-4 text-balance bg-gradient-to-tr from-accent via-accent-via to-accent-secondary bg-clip-text text-3xl font-extrabold tracking-tight text-transparent md:text-4xl">
              How ENOCSI Works
            </h2>
            <p className="mt-3 max-w-[70ch] text-[15px] leading-relaxed text-white/75">
              ENOCSI never accesses your source code directly. All scans are performed in an <span className="text-white">isolated runner</span> on your containerized applications, ensuring maximum security and complete data privacy.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2 text-[12px] text-white/70">
              {["No source-code access", "Runner on your machine", "Egress only: Image Registry & CLI"].map((t) => (
                <li key={t} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* grid */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Isolation card */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-white/12 bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">Isolation Runner</div>
                  <div className="inline-flex items-center gap-2 text-[11px] text-white/65">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    on your machine
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="text-[12px] font-medium text-white/80">Allowed egress only</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-[11px]">🔒 Image Repository</span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-[11px]">🔒 ENOCSI CLI Registry</span>
                  </div>
                  <p className="mt-3 text-[11px] text-white/60">The runner may only egress to these two destinations. It cannot access anything else on the network.</p>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                    <div className="mt-0.5 text-lg">🐳</div>
                    <div className="text-sm">
                      <div className="font-semibold">Pull image</div>
                      <div className="text-white/70">Pulled from the image repo (organization registry).</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                    <div className="mt-0.5 text-lg">🧰</div>
                    <div className="text-sm">
                      <div className="font-semibold">Run ENOCSI CLI</div>
                      <div className="text-white/70">Runs inside isolation; no access to source code.</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                    <div className="mt-0.5 text-lg">📦</div>
                    <div className="text-sm">
                      <div className="font-semibold">Generate packages.json</div>
                      <div className="text-white/70">List of packages (languages & system libraries).</div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3 text-[11px] text-white/65">
                  Alternative: The CLI can be downloaded in a previous job and passed to the isolated environment as an artifact.
                </div>
              </div>
            </div>

            {/* stepper + diagram */}
            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-white/12 bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur">
                <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    { s: "Step 1", t: "Dockerize", i: "⚙️", d: "CI job builds an image and pushes it to your registry." },
                    { s: "Step 2", t: "Isolated Scan", i: "🔒", d: "The runner can egress only to allow-listed endpoints; the CLI generates the package list." },
                    { s: "Step 3", t: "Analyze on ENOCSI", i: "🧠", d: <><code className="rounded bg-white/10 px-1">packages.json</code> is sent to ENOCSI for vulnerability &amp; license analysis.</> },
                    { s: "Step 4", t: "Decision Gate", i: "✅", d: "Approve or deny; the pipeline proceeds according to policy." }
                  ].map((x) => (
                    <li key={x.t} className="group relative rounded-xl border border-white/10 bg-white/5 p-5 transition-all duration-200 hover:-translate-y-0.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-white/60">{x.s}</span>
                        <span className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(140deg,rgba(0,212,255,.18),rgba(168,85,247,.14))] py-0.5 px-1.5 text-base ring-1 ring-white/10">
                          {x.i}
                        </span>
                      </div>
                      <h3 className="mt-3 text-sm font-semibold">{x.t}</h3>
                      <p className="mt-1 text-[12px] leading-relaxed text-white/70">{x.d}</p>
                    </li>
                  ))}
                </ol>

                <div className="mt-6 hidden items-center justify-between xl:flex">
                  <span className="mx-2 h-px flex-1 bg-white/10" />
                  <span className="text-[11px] text-white/55">packages.json → ENOCSI</span>
                  <span className="mx-2 h-px flex-1 bg-white/10" />
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-dashed border-white/15 bg-white/5 p-4">
                <div className="grid place-items-center text-center">
                  <figure className="w-full max-h-[450px] overflow-hidden rounded-2xl border border-white/10 ring-1 ring-white/10">
                    <img src="/isolation-architecture.svg" alt="Isolation Architecture — runner egress only to Image Registry & ENOCSI CLI" className="mx-auto h-full w-full object-contain" />
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== CHOICE-DRIVEN ========== */}
      <section id="choosen-driven" className="relative overflow-hidden bg-radial-[at_50%_0] from-accent/15 border-t-accent/15 mx-auto mt-10 border-t-2 from-0% to-transparent to-40% bg-no-repeat py-20">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(1100px_520px_at_15%_-10%,rgba(0,212,255,0.10),transparent_60%)]" />
        <div className="pointer-events-none absolute right-[-10%] top-10 -z-10 h-72 w-72 rounded-full bg-accent-secondary/10 blur-3xl" />

        <div className="container mx-auto max-w-screen-2xl px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-[11px] text-white/70 backdrop-blur">
                Choice-Driven
              </div>
              <h2 className="mt-4 text-balance bg-gradient-to-tr from-accent via-accent-via to-accent-secondary bg-clip-text text-3xl font-extrabold tracking-tight text-transparent md:text-4xl">
                Choice-Driven Security in CI/CD
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-white/75">
                ENOCSI enables a choice-driven approach to vulnerability management directly within your CI/CD pipelines.
              </p>

              <h3 className="mt-5 text-sm font-semibold text-white/85">Here’s how it works:</h3>
              <ul className="mt-3 space-y-3">
                {[
                  { i: "🔎", d: "Analyzes your dependencies, identifies security vulnerabilities, and presents the findings to your team." },
                  { i: "✅", d: "Users can review and make informed decisions; if a choice would compromise the pipeline, the job fails." },
                  { i: "⚙️", d: "This approach empowers developers, enforces risk-aware decisions, and automates security controls — delivering a seamless integration of safety and continuous delivery." }
                ].map((x, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/10">{x.i}</span>
                    <p className="text-sm text-white/75">{x.d}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2 text-[11px] text-white/70">
                {["Fail-unsafe by default", "Policy-enforced", "Auditable decisions"].map((t) => (
                  <span key={t} className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3 py-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative mx-auto max-w-3xl [--glow1:rgba(0,212,255,.12)] [--glow2:rgba(168,85,247,.10)]">
                {/* bottom */}
                <figure className="pointer-events-none absolute inset-0 -translate-x-7 -translate-y-7 -rotate-[2.4deg] scale-[.985] rounded-3xl overflow-hidden border border-white/8 bg-white/[.045] ring-1 ring-white/10 shadow-[0_28px_84px_rgba(0,0,0,.42)] z-0 after:content-[''] after:absolute after:-inset-6 after:rounded-[28px] after:bg-[radial-gradient(60%_42%_at_15%_0,var(--glow1),transparent),radial-gradient(46%_60%_at_92%_92%,var(--glow2),transparent)] after:blur-2xl after:opacity-70 after:-z-10">
                  <img src="/choosen_driven_issues_modal.png" alt="" className="h-full w-full object-cover opacity-55 blur-[0.6px]" />
                  <div className="pointer-events-none absolute inset-0 [box-shadow:inset_0_1px_0_rgba(255,255,255,.06)]" />
                </figure>
                {/* middle */}
                <figure className="pointer-events-none absolute inset-0 translate-x-5 -translate-y-3 rotate-[1.6deg] scale-[.993] rounded-3xl overflow-hidden border border-white/8 bg-white/[.045] ring-1 ring-white/10 shadow-[0_22px_64px_rgba(0,0,0,.34)] z-10 after:content-[''] after:absolute after:-inset-5 after:rounded-[26px] after:bg-[radial-gradient(40%_40%_at_85%_10%,var(--glow1),transparent)] after:blur-xl after:opacity-60 after:-z-10">
                  <img src="/choosen_driven5.png" alt="" className="h-full w-full object-cover opacity-75" />
                  <div className="pointer-events-none absolute inset-0 [box-shadow:inset_0_1px_0_rgba(255,255,255,.06)]" />
                </figure>
                {/* main */}
                <figure className="relative z-20 aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/8 bg-white/[.05] ring-1 ring-white/10 shadow-[0_18px_56px_rgba(0,0,0,.38),0_6px_18px_rgba(0,212,255,.08)]">
                  <img src="/choosen_driven_status_modal.png" alt="ENOCSI Choice-Driven view — approve/deny in pipeline" className="h-full w-full object-cover" />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,.22))]" />
                  <div className="pointer-events-none absolute inset-0 [box-shadow:inset_0_1px_0_rgba(255,255,255,.08)]" />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t-2 border-t-accent/15">
        <ActionBanner />
      </section>

      <SiteFooter />
    </main>
  );
}
