import { Button } from "#/packages/ui/src/components/button";
import { Card, CardContent } from "#/packages/ui/src/components/card";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  PackageSearch,
  Server,
  Wrench,
} from "#/packages/ui/src/components/icons";
import Image from "next/image";
import Link from "next/link";

import ActionBanner from "#/components/action-banner";
import AdvancedSecurityFeatures from "#/components/advanced-security-features";

import HeroSection from "./hero";
import SiteFooter from "./@footer/default";

export default async function Page() {
  const serviceList = [
    {
      id:"sca",
      icon: <PackageSearch className="text-accent-foreground h-8 w-8" />,
      title: "SCA",
      description:
        "Manage risks in your open source dependencies with our proprietary scanning engine and AI-powered remediation recommendations.",
      link: "/sca",
    },
    {
      id: "host",
      icon: <Server className="text-accent-foreground h-8 w-8" />,
      title: "Host",
      description:
        "Performs periodic, agentless scans of your hosts, detecting vulnerabilities and outdated packages to ensure full infrastructure security and continuous compliance.",
      link: "/sbom",
    },
    {
      id: "tool",
      icon: <Wrench className="text-accent-foreground h-8 w-8" />,
      title: "Tool",
      description:
        "ENOCSI continuously scans third-party tools like Postgres, Redis and ElasticSearch, detecting vulnerabilities and outdated versions to ensure full-stack security.",
      link: "/automation",
    },
    {
      id: "license",
      icon: <BadgeCheck className="text-accent-foreground h-8 w-8" />,
      title: "License Compliance",
      description:
        "Ensure license compliance for your open source dependencies. Don't fall foul of the GPL, MIT, or other licenses.",
      link: "/license-compliance",
    },
  ];

  return (
    <>
      <HeroSection>
        <div className="bottom-16 z-30 mx-auto flex max-w-screen-2xl flex-col items-center justify-between gap-x-4 gap-y-12 px-4 py-12 text-center sm:bottom-24 lg:flex-row lg:py-24">
          <div className="animate-in fade-in-0 slide-in-from-left-80 flex flex-col items-center justify-center gap-4 duration-500 lg:w-3/5">
            <span className="from-accent to-accent-via text-accent-foreground border-accent-via drop-shadow-accent/40 rounded-full border bg-gradient-to-tl px-3 text-sm font-medium drop-shadow-xl">
              Future is Now
            </span>
            <div className="flex flex-col items-center gap-2">
              <h1 className="from-accent to-accent-via bg-gradient-to-r via-fuchsia-400/80 bg-clip-text text-center text-5xl font-black leading-tight text-transparent">
                AI-Powered Software<br />Composition Analysis
              </h1>
              <h2 className="text-center text-3xl font-black">
                For Organizations Managing
                <br /> Open-Source Risks
              </h2>
            </div>
            <p className="mt-4 max-w-2xl text-center text-lg">
              ENOCSI ensures that every layer of your software ecosystem is
              monitored, compliant, and secure, without slowing down your
              operations.
            </p>
            <div className="mt-8 flex flex-col gap-4 lg:flex-row">
              {/* <Button leftIcon={<Calendar className="h-4 w-4" />}>
                Book a Live Demo
              </Button>
              <Button
                variant="outline"
                leftIcon={<BookOpen className="h-4 w-4" />}
              >
                <Link href="/docs">Learn More</Link>
              </Button> */}

              <Button
                variant="outline"
                leftIcon={<BookOpen className="h-4 w-4" />}
              >
                <Link href="https://calendly.com/enocsi-sales/30min">Book a Live Demo</Link>
              </Button>
            </div>
          </div>

          <Image
            src="/better-sec.png"
            alt="ENOCSI"
            width={500}
            height={500}
            className="animate-in fade-in-0 slide-in-from-right-80 w-full duration-500 lg:w-2/5"
            priority
          />
        </div>
      </HeroSection>

      <div id="services" className="bg-radial-[at_50%_0] from-accent/15 border-t-accent/15 mt-16 pt-30 mx-auto mb-10 max-w-screen-2xl border-t-2 from-0% to-transparent to-40% bg-no-repeat px-4 pb-20">
        <div className="flex flex-col items-center gap-10">
          <h2 className="text-center text-4xl font-black">
            One Platform. Unified Vision.
          </h2>
          <p className="text-foreground mx-auto max-w-6xl text-center text-lg">
            ENOCSI provides a single, centralized platform for complete software
            supply chain security. From dependency analysis and host scanning to
            third-party tool assessment, our continuous monitoring and
            actionable remediation enable teams to secure applications and
            infrastructure seamlessly and efficiently.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {serviceList.map((service, index) => (
            <Card
              key={index}
              id={service.id}
              className="!border-accent/15 !border bg-gradient-to-br from-[rgba(0,212,255,0.1)] to-[rgba(168,85,247,0.1)] shadow-lg"
            >
              <CardContent className="flex flex-col items-center space-y-4 p-6">
                <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="text-primary/60 text-center">
                  {service.description}
                </p>
                {/* <Link href={service.link}>
                  <Button variant="link" className="text-accent">
                    Learn more
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link> */}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="bg-radial-[at_50%_0] from-accent/15 border-t-accent/15 pt-30 mx-auto mt-10 max-w-screen-2xl border-t-2 from-0% to-transparent to-40% bg-no-repeat px-4 pb-20">
        <AdvancedSecurityFeatures />
      </div>

      <div className="bg-radial-[at_50%_0] from-accent/15 border-t-accent/15 mx-auto mt-10 max-w-screen-2xl border-t-2 from-0% to-transparent to-40% bg-no-repeat pt-1.5">
        <ActionBanner />
      </div>

      <SiteFooter container={true} />
    </>
  );
}
