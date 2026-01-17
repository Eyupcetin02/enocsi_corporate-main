import { Button } from "#/packages/ui/src/components/button";
import {
  ArrowRight,
  Bell,
  BellRing,
  Code,
  FileText,
  GitBranch,
  GitMerge,
  Key,
  Lock,
  PackageSearch,
  Scan,
  Server,
  Shield,
  ShieldAlert,
} from "#/packages/ui/src/components/icons";
import Link from "next/link";

const AdvancedSecurityFeaturesData = [
  {
    icon: <Scan className="h-5 w-5 text-white" />,
    title: "Automated Security Scanning",
    description:
      "Our platform performs security scans automatically at predefined intervals—proactively detecting potential threats before they become critical.",
  },
  {
    icon: <Server className="h-5 w-5 text-white" />,
    title: "CI/CD Integration",
    description:
      "Fully compatible with modern development workflows. Seamlessly integrates with CI/CD pipelines to embed security checks directly into your development process.",
  },
  {
    icon: <GitBranch className="h-5 w-5 text-white" />,
    title: "Branch-Specific Security Policies",
    description:
      "Define custom security rules for each code branch and track results in isolation. Clear insights, better decisions.",
  },
  {
    icon: <ShieldAlert className="h-5 w-5 text-white" />,
    title: "Vulnerability Prioritization",
    description:
      "Identified vulnerabilities are classified by severity and priority, helping your teams focus on what matters most.",
  },
  {
    icon: <PackageSearch className="h-5 w-5 text-white" />,
    title: "Open Source Dependency Scanning",
    description:
      "Continuously scans all open-source components in your project to identify known security risks and stay protected.",
  },
  {
    icon: <BellRing className="h-5 w-5 text-white" />,
    title: "Real-Time Alerts",
    description:
      "With an event-driven alert system, security incidents are instantly communicated to the right teams—ensuring fast and effective response.",
  },
  {
    icon: <FileText className="h-5 w-5 text-white" />,
    title: "Detailed Technical Reporting",
    description:
      "Receive comprehensive reports with CVE details, affected components, and actionable remediation guidance for every vulnerability found.",
  },
  {
    icon: <Key className="h-5 w-5 text-white" />,
    title: "Authorization & Access Control",
    description:
      "Implement clear and secure role-based access control to manage who can access what data across your environment.",
  },
  {
    icon: <GitMerge className="h-5 w-5 text-white" />,
    title: "Dependency Graph",
    description:
      "By mapping direct and transitive packages, it empowers teams with full visibility, faster root-cause analysis, and more effective remediation decisions.",
  },
];

export default function AdvancedSecurityFeatures () {
  return (
    <div>
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-8">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Advanced Security Features
            </h2>
            <p className="max-w-[800px] text-white/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our next-generation security capabilities deliver comprehensive
              protection for your software supply chain
            </p>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {AdvancedSecurityFeaturesData?.map((feature, index) => (
            <div key={index} className="flex items-start space-x-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                {feature.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-white/80">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* <div className="relative mt-20 flex flex-col items-center justify-center gap-4">
          <Link href="https://app.enocsi.com/">
            <Button>
              Start for Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div> */}
      </div>
    </div>
  )
}
