import Link from "next/link";
import {
  Server, ShieldAlert, AlertTriangle, Eye, CheckCircle2, XCircle,
  Clock, Boxes, BellRing,
  Database,
  Search,
  Send,
  Workflow,
  Flame,
  Gauge,
  Route,
  Shuffle,
  Lock
} from "lucide-react";
import ActionBanner from "#/components/action-banner";
import SiteFooter from "../@footer/default";

type Host = {
  name: string; os: string; read: boolean;
  updated: string; lastAnalysis: string; critical: number; high: number;
};
const HOSTS: Host[] = [
  { name: "newtest",        os: "debian 12", read: true,  updated: "September 14, 2025", lastAnalysis: "September 14, 2025", critical: 1, high: 7 },
  { name: "maildeb",        os: "debian 12", read: true,  updated: "September 14, 2025", lastAnalysis: "September 14, 2025", critical: 1, high: 7 },
  { name: "deneme123345",   os: "ubuntu 3",  read: false, updated: "August 20, 2025",     lastAnalysis: "August 20, 2025",     critical: 0, high: 0 },
  { name: "nesting",        os: "debian 12", read: false, updated: "September 14, 2025", lastAnalysis: "September 14, 2025", critical: 1, high: 8 },
];

type Tool = { name: string; type: string; critical: number; high: number; versions: string[] };
const TOOLS: Tool[] = [
  { name: "nginx/nginx-ingress", type: "Image", critical: 33, high: 194, versions: ["1.12.0"] },
  { name: "redis",               type: "Image", critical: 30, high: 145, versions: ["7.4","3","2","8.2.1"] },
  { name: "docker",              type: "Image", critical: 0,  high: 0,   versions: [] },
  { name: "ubuntu",              type: "Image", critical: 0,  high: 1,   versions: [] },
  { name: "nginx",               type: "Image", critical: 1,  high: 19,  versions: [] },
];

const TOOLS2 = [
  { name: "nginx/nginx-ingress", Icon: Server },
  { name: "redis",                Icon: Database },
  { name: "postgresql",           Icon: Database },
  { name: "elastic/elasticsearch",Icon: Search },
  { name: "rabbitmq",             Icon: Send },
  { name: "apache/kafka",         Icon: Workflow },
  { name: "prometheus",           Icon: Flame },
  { name: "grafana",              Icon: Gauge },
  { name: "hashicorp/consul",     Icon: Boxes },
  { name: "hashicorp/vault",      Icon: Lock },
  { name: "envoyproxy/envoy",     Icon: Route },
  { name: "haproxy",              Icon: Shuffle },
];

const totals = {
  hosts: HOSTS.length,
  tools: TOOLS.length,
  hostCritical: HOSTS.reduce((a,h)=>a+h.critical,0),
  hostHigh: HOSTS.reduce((a,h)=>a+h.high,0),
  toolCritical: TOOLS.reduce((a,t)=>a+t.critical,0),
  toolHigh: TOOLS.reduce((a,t)=>a+t.high,0),
};

export default function HostToolPage() {
  return (
    <div className="text-white">
      {/* ========== HERO ========== */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(1100px_520px_at_15%_-10%,rgba(0,212,255,0.10),transparent_60%),radial-gradient(900px_420px_at_80%_-10%,rgba(168,85,247,0.08),transparent_70%)]" />
        <div className="container mx-auto max-w-8xl px-6 lg:px-8">
          <div className="grid min-h-[56vh] grid-cols-1 items-center gap-y-10 gap-x-12 py-20 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/75 backdrop-blur">
                Host & Tool Security
              </div>

              <h1 className="mt-6 text-balance bg-gradient-to-tr from-accent via-accent-via to-accent-secondary bg-clip-text text-5xl font-extrabold leading-[1.06] tracking-tight text-transparent md:text-6xl">
                Agentless Host & Third-Party Tool Scanning
              </h1>

              <p className="mt-5 max-w-[72ch] text-[15.5px] leading-relaxed text-white/80">
                Extend protection beyond code: scan your hosts and the tools that run on them — agentless,
                lightweight, and CI/CD-ready.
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
                  className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:border-accent/60 hover:text-accent"
                >
                  Try ENOCSI Free
                </Link>
              </div>
            </div>

            <div className="hidden lg:col-span-5 lg:block">
              <div className="relative rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl ring-1 ring-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.22)]">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  <span className="text-[13px] font-semibold tracking-wider uppercase text-accent">Host & Tool</span>
                  <span className="text-[11px] text-white/60">scanning • active</span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-[radial-gradient(100%_100%_at_0%_0%,rgba(0,212,255,0.10),transparent)] p-5 text-center">
                    <div className="text-3xl font-extrabold text-accent">38</div>
                    <div className="mt-1 text-xs text-white/65">Hosts Scanned</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[radial-gradient(100%_100%_at_0%_0%,rgba(168,85,247,0.10),transparent)] p-5 text-center">
                    <div className="text-3xl font-extrabold text-accent">112</div>
                    <div className="mt-1 text-xs text-white/65">Tools Monitored</div>
                  </div>
                </div>
                <div className="mt-6 h-px w-full bg-white/10" />
                <p className="mt-3 text-[12px] text-white/55">Live telemetry from your estate. Details below.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOSTS (Agentless) ===== */}
      <section className="bg-radial-[at_50%_0] from-accent/12 to-transparent bg-no-repeat border-t border-white/10 mt-10 py-16">
        <div className="container mx-auto max-w-screen-2xl px-6 lg:px-8 py-16 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Pill>Hosts (Agentless)</Pill>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold bg-gradient-to-tr from-accent via-accent-via to-accent-secondary bg-clip-text text-transparent">
              Agentless Host Vulnerability Scanning
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-white/80">
              <p>
                Application dependencies are not the only attack surface—your infrastructure itself can expose critical risks. ENOCSI extends security beyond code by periodically scanning the underlying host systems where your workloads run, such as Ubuntu, Debian, and other Linux distributions.
              </p>
              <p>
                Unlike traditional solutions that require agents on every server, ENOCSI performs agentless host scanning. The system uses automated instructions to evaluate installed packages and libraries, detecting vulnerabilities and outdated software.
              </p>
              <p>This approach ensures:</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span className="font-semibold text-white/90">Zero Overhead</span> – no agents to deploy or update across environments.
                </li>
                <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <div><span className="font-semibold text-white/90">Periodic Security</span> – automated scans run on a regular schedule to keep hosts compliant and protected.</div>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/12 bg-white/5 p-5 ring-1 ring-white/10 backdrop-blur lg:max-w-[90%] lg:ml-auto">
              <div className="mb-4 flex items-center justify-between">
                <div className="text-sm font-semibold">Host Overview</div>
                <div className="text-[11px] text-white/60">sample UI (data-driven)</div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {HOSTS.map((h) => (
                  <article key={h.name}
                    className="rounded-xl border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent)] p-4 ring-1 ring-white/10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/10">
                          <Server className="h-4 w-4 text-white/80" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold">{h.name}</div>
                          <div className="text-[11px] text-white/60">{h.os}</div>
                        </div>
                      </div>
                      <div className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] ring-1
                        ${h.read ? "bg-emerald-500/10 ring-emerald-500/30 text-emerald-200"
                                 : "bg-rose-500/10 ring-rose-500/30 text-rose-200"}`}>
                        {h.read ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                        {h.read ? "Read" : "NotRead"}
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2 text-[12px] text-white/70">
                      <div className="flex items-center gap-2"><Clock className="h-3.5 w-3.5" /> {h.updated}</div>
                      <div className="flex items-center gap-2 justify-end"><Eye className="h-3.5 w-3.5" /> {h.lastAnalysis}</div>
                    </div>

                    <div className="mt-3 h-px w-full bg-white/10" />

                    <div className="mt-3 flex items-center justify-between text-[12px]">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1 text-rose-200">
                          <ShieldAlert className="h-4 w-4" /> {h.critical} Critical
                        </span>
                        <span className="inline-flex items-center gap-1 text-amber-200">
                          <AlertTriangle className="h-4 w-4" /> {h.high} High
                        </span>
                      </div>
                      <button className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-[12px] hover:border-accent/60 hover:text-accent">
                        <Eye className="h-3.5 w-3.5" /> View Host
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-4 rounded-lg border border-white/10 bg-white/5 p-3 text-[12px] text-white/70">
                <BellRing className="mr-2 inline h-4 w-4" /> Findings can be exported or sent to Slack/Email/Webhook per policy.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TOOLS ===== */}
      <section id="tool" className="bg-radial-[at_50%_0] from-accent-secondary/12 to-transparent bg-no-repeat border-t border-white/10 py-16">
        <div className="container mx-auto max-w-screen-2xl px-6 lg:px-8 py-16 grid gap-10 lg:grid-cols-12">
          {/* Tablo mock (data-driven) */}
          <div className="lg:order-1 lg:col-span-7">
            <div className="rounded-2xl border border-white/12 bg-white/5 p-5 ring-1 ring-white/10 backdrop-blur">
              <div className="mb-4 flex items-center justify-between">
                <div className="text-sm font-semibold">Tools Inventory</div>
                <div className="text-[11px] text-white/60">sample UI (data-driven)</div>
              </div>

              <div className="overflow-hidden rounded-xl border border-white/10">
                {/* Header (sadece md ve üstü) */}
                <div className="hidden md:grid md:grid-cols-12 bg-white/5 px-4 py-2 text-[12px] text-white/70">
                  <div className="col-span-5">Tool Name</div>
                  <div className="col-span-2">Type</div>
                  <div className="col-span-2">Critical</div>
                  <div className="col-span-2">High</div>
                  <div className="col-span-1 pr-1 text-right">⋯</div>
                </div>

                {/* Rows */}
                {TOOLS.map((t, idx) => (
                  <div key={idx} className="border-t border-white/10">
                    {/* Üst satır: mobilde kart, desktop’ta grid */}
                    <div className="px-4 py-3 md:grid md:grid-cols-12 md:items-center">
                      {/* name + badge */}
                      <div className="flex items-center gap-2 md:col-span-5">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-white/10 ring-1 ring-white/10 text-[13px]">🔧</span>
                        <span className="font-medium">{t.name}</span>
                        <span className="ml-2 rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] text-amber-200">New</span>
                      </div>

                      {/* type */}
                      <div className="mt-2 text-white/80 md:mt-0 md:col-span-2">
                        <span className="md:hidden mr-2 text-[11px] text-white/50">Type</span>
                        {t.type}
                      </div>

                      {/* critical */}
                      <div className="mt-2 flex items-center gap-1 text-rose-200 md:mt-0 md:col-span-2">
                        <span className="md:hidden mr-1 text-[11px] text-white/50">Critical</span>
                        <ShieldAlert className="h-4 w-4" /> {t.critical}
                      </div>

                      {/* high */}
                      <div className="mt-2 flex items-center gap-1 text-amber-200 md:mt-0 md:col-span-2">
                        <span className="md:hidden mr-1 text-[11px] text-white/50">High</span>
                        <AlertTriangle className="h-4 w-4" /> {t.high}
                      </div>

                      {/* actions (sadece desktop) */}
                      <div className="hidden md:col-span-1 md:block pr-1 text-right text-white/50">⋯</div>
                    </div>

                    {/* Versions:
                        - mobile: çipler halinde (scroll gerekirse yatay taşar)
                        - desktop: eski satır görünümü */}
                    <div className="pb-3 pl-4 pr-4 md:hidden">
                      <div className="flex flex-wrap gap-1.5">
                        {t.versions.map((v) => (
                          <span
                            key={v}
                            className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-white/75"
                          >
                            v{v}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Desktop versions rows */}
                    {t.versions.map((v) => (
                      <div
                        key={v}
                        className="hidden md:grid md:grid-cols-12 items-center px-8 py-2 bg-white/5 border-t border-white/10 text-[13px]"
                      >
                        <div className="col-span-5 text-white/85">Version: {v}</div>
                        <div className="col-span-2 text-white/70">Image</div>
                        <div className="col-span-2 text-rose-200">—</div>
                        <div className="col-span-2 text-amber-200">—</div>
                        <div className="col-span-1 pr-1 text-right text-white/50">⋯</div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-lg border border-white/10 bg-white/5 p-3 text-[12px] text-white/70">
                <BellRing className="mr-2 inline h-4 w-4" /> Findings can be exported or sent to Slack/Email/Webhook per policy.
              </div>
            </div>
          </div>

          <div className="lg:order-2 lg:col-span-5">
            <Pill>Third-Party Tools</Pill>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold bg-gradient-to-tr from-accent via-accent-via to-accent-secondary bg-clip-text text-transparent">
              Third-Party Tool Vulnerability Scanning
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-white/80">
              <p>
                Modern infrastructures rely heavily on third-party tools. While these tools accelerate development and operations, they also introduce potential security risks if left unmonitored.
              </p>
              <p>
                ENOCSI continuously scans all third-party tools running within your environment, detecting known vulnerabilities, outdated versions.
              </p>
            </div>

            <div className="pt-5 mt-8">
              <div
                className="grid gap-3.5
                          [grid-template-columns:repeat(auto-fit,minmax(180px,1fr))]"
              >
                {TOOLS2.map(({ name, Icon }) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-2 rounded-lg
                              border border-white/10 ring-1 ring-white/10
                              bg-white/5 px-3.5 py-2.5 text-[12px] text-white/80
                              hover:border-accent/40 hover:text-white transition"
                  >
                    <Icon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {name}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>


      <section className="bg-radial-[at_50%_0] from-accent-secondary/12 to-transparent bg-no-repeat border-t border-white/10 pt-2">
        <ActionBanner
          title="From Hosts to Tools - FullStack Security"
          description="By combining third-party tool scanning with dependency and host analysis, ENOCSI ensures that every layer of your software ecosystem is monitored, compliant, and secure, without slowing down your operations."
          primaryAction={{}}
          secondaryAction={{ link: "https://calendly.com/enocsi-sales/30min", label: "Schedule Demo" }}
        />
      </section>

      <SiteFooter />
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-[11px] text-white/70 backdrop-blur">
      {children}
    </div>
  );
}
