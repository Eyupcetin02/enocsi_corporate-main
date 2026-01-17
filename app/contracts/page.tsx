import Link from "next/link";
import { Button } from "#/packages/ui/src/components/button";
import { Card, CardContent } from "#/packages/ui/src/components/card";
import {
  FileText,
  Lock,
  Cookie,
  ArrowRight,
  BadgeCheck,
} from "#/packages/ui/src/components/icons";
import SiteFooter from "../@footer/default";

export default function Page() {
  const legalDocs = [
    {
      title: "Terms of Use",
      href: "/terms-of-use",
      icon: <FileText className="h-5 w-5 text-white" />,
      desc:
        "Usage terms for ENOCSI products and services, licensing, liability, and limitations.",
    },
    {
      title: "Privacy Policy",
      href: "/privacy-policy",
      icon: <Lock className="h-5 w-5 text-white" />,
      desc:
        "How we process, store, and transfer personal data — GDPR & KVKK compliance principles.",
    },
    {
      title: "Cookie Policy",
      href: "/cookie-policy",
      icon: <Cookie className="h-5 w-5 text-white" />,
      desc:
        "The types of cookies we use, their purposes, and how you can manage your preferences.",
    },
  ];

  return (
    <>
      {/* Hero / Heading — aligned with the homepage visual language */}
      <section className="relative overflow-hidden">
        <div className="bg-radial-[at_50%_0] from-accent/15 to-transparent to-40% bg-no-repeat">
          <div className="container mx-auto px-4 pt-16 pb-8">
            <div className="inline-flex items-center gap-2 rounded-full border bg-gradient-to-tl from-accent/10 to-accent-secondary/10 px-3 py-1 text-xs text-white/80 backdrop-blur-md">
              <BadgeCheck className="h-4 w-4" />
              Legal & Compliance
            </div>

            <h1 className="mt-4 bg-gradient-to-tr from-accent via-accent-via to-accent-secondary bg-clip-text text-4xl font-black leading-tight text-transparent md:text-5xl">
              Contracts & Legal Documents
            </h1>

            <p className="mt-4 max-w-2xl text-balance text-base text-white/80 md:text-lg">
              Access ENOCSI’s Terms of Use, Privacy Policy, and Cookie Policy in one place.
              Clear headings and anchored sections help you find specific topics quickly and confidently.
            </p>
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="bg-radial-[at_50%_0] from-accent/10 to-transparent to-40% bg-no-repeat">
        <div className="container mx-auto px-4 pb-20">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {legalDocs.map((doc) => (
              <Card
                key={doc.title}
                className="!border-accent/15 bg-gradient-to-tl from-[rgba(0,212,255,0.08)] to-[rgba(168,85,247,0.08)] shadow-lg backdrop-blur-xl"
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      {doc.icon}
                    </div>
                    <h2 className="text-xl font-semibold">{doc.title}</h2>
                  </div>

                  <p className="mt-3 text-sm text-white/80">{doc.desc}</p>

                  <div className="mt-6">
                    <Link href={doc.href}>
                      <Button variant="outline" rightIcon={<ArrowRight className="h-4 w-4" />}>
                        Read
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Optional: area for future legal docs (DPA, SLA, etc.) */}
          {/*
          <div className="mt-12">
            <h3 className="mb-4 text-lg font-semibold">Other Documents</h3>
            <p className="text-sm text-white/60">
              Data Processing Agreement (DPA), Service Level Agreement (SLA), and similar documents
              will be listed here when available.
            </p>
          </div>
          */}
        </div>
      </section>

      <SiteFooter container={true} />
    </>
  );
}
