import Link from "next/link";
import { Button } from "#/packages/ui/src/components/button";
import { Card, CardContent } from "#/packages/ui/src/components/card";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle,
  Shield,
  Target,
  Users,
  Zap,
} from "#/packages/ui/src/components/icons";
import SiteFooter from "../@footer/default";
import ActionBanner from "#/components/action-banner";

export default function Page() {
  return (
    <>
      {/* Hero — aligned with our homepage/legal style */}
      <section className="relative overflow-hidden">
        <div className="bg-radial-[at_50%_0] from-accent/15 to-transparent to-40% bg-no-repeat">
          <div className="container mx-auto px-4 pt-16 pb-12">
            <div className="inline-flex items-center gap-2 rounded-full border bg-gradient-to-tl from-accent/10 to-accent-secondary/10 px-3 py-1 text-xs text-white/80 backdrop-blur-md">
              <BadgeCheck className="h-4 w-4" />
              About
            </div>

            <h1 className="mt-4 bg-gradient-to-tr from-accent via-accent-via to-accent-secondary bg-clip-text text-4xl font-black leading-tight text-transparent md:text-5xl">
              About ENOCSI
            </h1>

            <p className="mt-4 max-w-2xl text-balance text-base text-white/80 md:text-lg">
              We&apos;re on a mission to secure the software supply chain through
              innovative security solutions.
            </p>

            {/* Three feature badges (from source text) */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80 backdrop-blur">
                <span className="rounded-full bg-accent/90 p-1.5">
                  <Shield className="h-4 w-4 text-white" />
                </span>
                Innovative Security
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80 backdrop-blur">
                <span className="rounded-full bg-accent/90 p-1.5">
                  <Users className="h-4 w-4 text-white" />
                </span>
                Expert Team
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80 backdrop-blur">
                <span className="rounded-full bg-accent/90 p-1.5">
                  <Target className="h-4 w-4 text-white" />
                </span>
                Clear Mission
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story + Timeline */}
      <section className="bg-radial-[at_50%_0] from-accent/10 to-transparent to-40% bg-no-repeat">
        <div className="container mx-auto grid grid-cols-1 gap-6 px-4 pb-12 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Our Story (text taken verbatim from provided file) */}
          <Card className="!border-accent/15 bg-gradient-to-tl from-[rgba(0,212,255,0.06)] to-[rgba(168,85,247,0.06)] backdrop-blur-xl">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-linear-to-tr from-accent via-accent-via to-accent-secondary p-3">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-2xl font-semibold">Our Story</h2>
              </div>
              <p className="mt-4 text-white/80">
                ENOCSI was founded by a team of DevSecOps experts who recognized the
                growing threats to the software supply chain. With the rise of sophisticated
                attacks targeting dependencies and third-party components, we set out to
                create a comprehensive solution.
              </p>
              <p className="mt-4 text-white/80">
                Our Software as a Service (SaaS) platform was designed from the ground up
                to provide seamless integration of security tools into the development
                workflow, making it easier for organizations to protect their applications
                without slowing down innovation.
              </p>
            </CardContent>
          </Card>

          {/* Simple timeline extracted from the source labels */}
          <Card className="!border-accent/15 bg-gradient-to-tl from-[rgba(0,212,255,0.06)] to-[rgba(168,85,247,0.06)] backdrop-blur-xl">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-linear-to-tr from-accent via-accent-via to-accent-secondary p-3">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-2xl font-semibold">Timeline</h2>
              </div>
              <ol className="mt-4 space-y-3">
                {["Founded", "SaaS Launch", "Today", "Expansion"].map((label) => (
                  <li key={label} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
                    <span className="text-white/85">{label}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-radial-[at_50%_0] from-accent/8 to-transparent to-40% bg-no-repeat">
        <div className="container mx-auto grid grid-cols-1 gap-6 px-4 pb-20 lg:grid-cols-2">
          {/* Mission */}
          <Card className="!border-accent/15 bg-gradient-to-tl from-[rgba(0,212,255,0.06)] to-[rgba(168,85,247,0.06)] backdrop-blur-xl">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-linear-to-tr from-accent via-accent-via to-accent-secondary p-3">
                  <Target className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-semibold">Our Mission</h2>
              </div>
              <p className="mt-4 text-white/80">
                To empower organizations to build and maintain secure software by providing
                accessible, comprehensive security tools that integrate seamlessly into the
                development lifecycle.
              </p>
              <ul className="mt-4 space-y-2">
                {[
                  "Democratize access to enterprise-grade security tools",
                  "Reduce the complexity of implementing security best practices",
                  "Foster a security-first mindset in software development",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-white/85">
                    <CheckCircle className="h-5 w-5 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Vision */}
          <Card className="!border-accent/15 bg-gradient-to-tl from-[rgba(0,212,255,0.06)] to-[rgba(168,85,247,0.06)] backdrop-blur-xl">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-linear-to-tr from-accent via-accent-via to-accent-secondary p-3">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-semibold">Our Vision</h2>
              </div>
              <p className="mt-4 text-white/80">
                A world where every piece of software is built with security as a fundamental
                component, not an afterthought, leading to a more resilient digital ecosystem.
              </p>
              <ul className="mt-4 space-y-2">
                {[
                  "Security tools that evolve with emerging threats",
                  "Seamless integration across all development environments",
                  "Transparent security posture for all stakeholders",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-white/85">
                    <CheckCircle className="h-5 w-5 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <div className="bg-radial-[at_50%_0] from-accent/15 border-t-accent/15 mx-auto mt-10 max-w-screen-2xl border-t-2 from-0% to-transparent to-40% bg-no-repeat pt-1.5">
        <ActionBanner
          title="Join Us in Securing the Digital Future"
          description="Discover how ENOCSI can help protect your software supply chain"
          primaryAction={{}}
          secondaryAction={{ label: "Explore Our Services", link: "/#services", }}
        />
      </div>

      <SiteFooter container={true} />
    </>
  );
}
