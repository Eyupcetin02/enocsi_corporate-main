"use client";

import Link from "next/link";
import { Card, CardContent } from "#/packages/ui/src/components/card";
import { Button } from "#/packages/ui/src/components/button";
import {
  Lock,
  FileText,
  ArrowRight,
  BadgeCheck,
  Database,
  Shield,
  Users,
  Globe,
  Clock,
  Mail,
} from "#/packages/ui/src/components/icons";
import SiteFooter from "../@footer/default";
import { useState } from "react";

export default function Page() {
  const updatedAtEn = "Last Updated: December 25, 2025";
  const updateAtTr = "Son Güncelleme: 25 Aralık 2025"
 
  const [language, setLanguage] = useState("en");

  const explanationEn = "This Privacy Policy ('Policy') explains how ENOCSI ('Company', 'we', 'our') collects, uses, shares, and protects personal data within the scope of services provided (websites, applications, support, and other services collectively referred to as 'Services')."
  const explanationTr = "Bu Gizlilik Politikası (“Politika”) ENOCSI (“Şirket”, “biz”, “bizim”) tarafından sunulan hizmetler (web siteleri, uygulamalar, destek ve diğer hizmetler bir bütün olarak “Hizmetler”) kapsamında toplanan kişisel verilerin nasıl toplandığını, kullanıldığını, paylaşıldığını ve korunduğunu açıklar. "

 const toc = [
  {
    id: "definitions",
    label: {
      en: "Definitions",
      tr: "Tanımlar",
    },
  },
  {
    id: "data-collection",
    label: {
      en: "What Data Do We Collect?",
      tr: "Hangi Verileri Topluyoruz?",
    },
  },
  {
    id: "processing-purposes",
    label: {
      en: "Purposes of Processing Personal Data and Legal Bases",
      tr: "Kişisel Verilerin İşlenme Amaçları ve Hukuki Sebepler",
    },
  },
  {
    id: "cookies",
    label: {
      en: "Cookies and Tracking Technologies",
      tr: "Çerezler ve Takip Teknolojileri",
    },
  },
  {
    id: "sharing",
    label: {
      en: "With Whom Is Data Shared?",
      tr: "Veriler Kimlerle Paylaşılır?",
    },
  },
  {
    id: "international-transfer",
    label: {
      en: "International Data Transfer",
      tr: "Yurt Dışına Veri Aktarımı",
    },
  },
  {
    id: "retention",
    label: {
      en: "Data Retention Periods",
      tr: "Veri Saklama Süreleri",
    },
  },
  {
    id: "security",
    label: {
      en: "Security Measures",
      tr: "Güvenlik Önlemleri",
    },
  },
  {
    id: "your-rights",
    label: {
      en: "Your Rights",
      tr: "Haklarınız",
    },
  },
  {
    id: "children",
    label: {
      en: "Children's Privacy",
      tr: "Çocukların Gizliliği",
    },
  },
  {
    id: "third-party",
    label: {
      en: "Redirection to Third-Party Platforms and Disclaimer",
      tr: "Üçüncü Taraf Platformlara Yönlendirme ve Sorumluluk Reddi",
    },
  },
  {
    id: "changes",
    label: {
      en: "Policy Changes",
      tr: "Politika Değişiklikleri",
    },
  },
  {
    id: "language",
    label: {
      en: "Governing Language",
      tr: "Geçerli Dil",
    },
  },
  {
    id: "contact",
    label: {
      en: "Who We Are",
      tr: "Biz Kimiz",
    },
  },
];


  type Row = {
    context: string;
    category: string;
    examples: string;
    where: string;
    basis: string;
    retention: string;
  };

  // Enocsi'nin veri minimizasyonu modeline göre tablolaştırılmış envanter
  const rows: Row[] = [
    {
      context: "App (app.enocsi.com)",
      category: "Account / Tenant",
      examples:
        "tenant_id (pseudonymous internal identifier). No name, no email stored in our application DB.",
      where: "ENOCSI application DB (TR/EU cloud)",
      basis: "Contract performance; Legitimate interests (account integrity)",
      retention: "Active subscription + 12 mo. (audit); then delete/aggregate",
    },
    {
      context: "App (session)",
      category: "Authentication",
      examples:
        "Session tokens/identifiers from auth provider. Email/name not persisted in our DB.",
      where: "Secure session store; httpOnly cookies",
      basis: "Contract performance; Legitimate interests (security)",
      retention: "Session lifetime",
    },
    {
      context: "Security & logs",
      category: "Telemetry",
      examples:
        "IP, timestamps, error/diagnostic logs (may be personal data under GDPR).",
      where: "Log storage (EU-based where feasible)",
      basis: "Legitimate interests (security, reliability); Legal obligations",
      retention: "90–180 days (typical); extended if incident/defense",
    },
    {
      context: "Payments (checkout)",
      category: "Billing & payments",
      examples:
        "Payment card & invoice details processed by iyzico/iyzipay. ENOCSI does not store card data.",
      where: "iyzico/iyzipay systems (independent controller)",
      basis: "Contract performance; Legal obligations (finance/tax) by iyzico",
      retention: "Per iyzico policy & law; not stored in our DB",
    },
    {
      context: "Website (enocsi.com)",
      category: "Contact form",
      examples:
        "Name, email, message content (only if you submit the form on enocsi.com).",
      where: "ENOCSI inbox/helpdesk or CRM (limited access)",
      basis:
        "Legitimate interests (responding to requests); Consent (marketing follow-up if opted-in)",
      retention: "Resolve + 12 mo. (support trace); or earlier on request",
    },
    {
      context: "Cookies",
      category: "Strictly necessary",
      examples:
        "Auth/session, CSRF, checkout flow, fraud/3DS (see Cookie Policy).",
      where: "Browser cookies; first/third party",
      basis: "Essential service; Legitimate interests",
      retention: "Per cookie (see Cookie Policy)",
    },
    {
      context: "Cookies",
      category: "Analytics/Functional",
      examples:
        "Aggregated usage metrics, A/B experiments (only after consent).",
      where: "Analytics tools (configured with consent gating)",
      basis: "Consent (GDPR Art.6(1)(a); KVKK açık rıza)",
      retention: "Per tool limits (e.g., 13 months); see Cookie Policy",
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
              {language === "en" ? "Privacy Policy" : "Gizlilik Politikası"}
            </h1>

            <p className="mt-3 text-sm text-white/70">
              {language === "en" ? updatedAtEn : updateAtTr}
            </p>

            <p className="mt-3 text-sm text-white/70">
              {language === "en" ? explanationEn : explanationTr}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/contracts"
                className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white"
              >
                <span className="inline-flex -scale-x-100">
                  <ArrowRight className="h-4 w-4" />
                </span>
                Back to Legal Hub
              </Link>
              <Link
                href="/cookie-policy"
                className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white"
              >
                Cookie Policy
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="bg-radial-[at_50%_0] from-accent/10 to-transparent to-40% bg-no-repeat">
        <div className="container mx-auto grid grid-cols-1 gap-8 px-4 pb-20 lg:grid-cols-[1fr_300px]">
          {/* Main content */}
          <Card className="!border-accent/15 bg-gradient-to-tl from-[rgba(0,212,255,0.06)] to-[rgba(168,85,247,0.06)] backdrop-blur-xl relative">
            <div className="absolute right-5 z-30 top-5 flex gap-4">
              <Button onClick={() => setLanguage("en")}>English</Button>
              <Button onClick={() => setLanguage("tr")}>Turkish</Button>
            </div>

            {language === "en" ? (
              <CardContent className="p-6 md:p-8">
                {/* Intro */}
                <section id="definitions" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Lock className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold">1. Definitions</h2>
                  </div>
                  <div className="mt-4 text-white/80 space-y-3">
                    <p>
                      <strong>Personal Data:</strong> Any information relating
                      to an identified or identifiable natural person.
                    </p>
                    <p>
                      <strong>Processing:</strong> Any operation performed on
                      personal data, including collection, recording, storage,
                      organization, alteration, disclosure, transfer, deletion,
                      etc.
                    </p>
                    <p>
                      <strong>Data Subject:</strong> The natural person whose
                      personal data is processed.
                    </p>
                    <p>
                      <strong>Data Controller:</strong> The natural or legal
                      person who determines the purposes and means of processing
                      personal data and is responsible for establishing and
                      managing the data recording system; in this context, the
                      Company.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-white/10" />

                {/* What Data Do We Collect */}
                <section id="data-collection" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Database className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold">
                      2. What Data Do We Collect?
                    </h2>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3">
                        2.1 Directly Provided Data
                      </h3>
                      <p className="text-white/80 mb-3">
                        Information directly provided by the User includes:
                      </p>
                      <ul className="list-disc pl-6 space-y-2 text-white/80">
                        <li>
                          For account creation and management: name, surname,
                          email address, password, communication preferences,
                          and similar account information along with necessary
                          billing information.
                        </li>
                        <li>
                          Payment-related information is processed through
                          third-party payment service providers with secure
                          infrastructures (iyzico and/or similar PCI-DSS
                          compliant third-party payment service providers). The
                          Company does not directly access, process, or store
                          sensitive payment data such as credit card numbers,
                          CVV, or expiration dates. This information is
                          processed solely by the relevant payment service
                          provider (iyzico and/or similar PCI-DSS compliant
                          third-party payment service providers) in accordance
                          with their own privacy policy and security standards.
                          The Company can only access limited technical
                          information related to the payment process, such as
                          transaction status, invoice information, and
                          verification data.
                        </li>
                        <li>
                          For payments made by bank transfer/EFT, limited
                          transaction data such as sender name, bank name,
                          amount, and description transmitted by the banking
                          system is processed by the relevant bank. The Company
                          accesses this data only to verify that payment has
                          been made and to create accounting records; it does
                          not process this data within the application for other
                          purposes except where required for legal retention
                          obligations and audit processes.
                        </li>
                      </ul>
                      <p className="mt-3 text-sm text-white/60">
                        You can access iyzico's privacy policy at:{" "}
                        <a
                          href="https://www.iyzico.com/gizlilik-politikasi"
                          className="underline hover:text-white"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          https://www.iyzico.com/gizlilik-politikasi
                        </a>
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3">
                        2.2 Automatically Collected Data
                      </h3>
                      <p className="text-white/80 mb-3">
                        To ensure the security, performance, and usability of
                        our Services, certain personal data is automatically
                        collected. This data is obtained from records
                        technically generated during system operations,
                        information transmitted through browsers, or through
                        analytics tools.
                      </p>
                      <ul className="list-disc pl-6 space-y-2 text-white/80">
                        <li>
                          <strong>IP Address:</strong> is automatically recorded
                          with requests sent to our systems through your
                          internet connection. This information is used to
                          ensure session security, support authentication
                          processes, prevent misuse, and generate general
                          traffic statistics.
                        </li>
                        <li>
                          <strong>Device Information:</strong> (such as device
                          type, model, screen resolution) and browser type and
                          operating system information are obtained from
                          technical data transmitted by your browser or
                          application. This information enables services to
                          display correctly across different devices and
                          platforms, performance optimization, and error
                          detection.
                        </li>
                        <li>
                          <strong>Cookies:</strong> and similar tracking
                          technologies are used for session management,
                          remembering user preferences, personalizing content
                          and language settings, and analyzing site traffic.
                          Users can manage their cookie preferences through
                          browser settings at any time.
                        </li>
                        <li>
                          <strong>Log Records:</strong> are automatically
                          created by web servers, firewall (WAF) systems, and
                          CDN infrastructures. These records are necessary for
                          detecting system errors, investigating security
                          incidents, and ensuring uninterrupted service
                          delivery.
                        </li>
                        <li>
                          <strong>
                            Page view data, usage statistics, and error reports:
                          </strong>
                          may be collected through analytics and error tracking
                          tools. This data helps us improve our products and
                          services, detect performance issues, and enhance user
                          experience by analyzing user behaviors at an anonymous
                          level.
                        </li>
                        <li>
                          <strong>Location Information:</strong>(if available)
                          is derived from IP address or location data optionally
                          shared by the user. This information is used for
                          security verification, regional content delivery, and
                          statistical analyses.
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>

                <hr className="my-8 border-white/10" />

                {/* Purposes and Legal Bases */}
                <section id="processing-purposes" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold">
                      3. Purposes of Processing Personal Data and Legal Bases
                    </h2>
                  </div>
                  <p>
                    The personal data we collect is processed to ensure that our
                    services are provided in a secure, uninterrupted, and
                    user-oriented manner; to fulfill legal obligations; and to
                    improve user experience. In this context, your personal data
                    may be used for the following purposes in accordance with
                    Article 5 of KVKK (Turkish Personal Data Protection Law) and
                    applicable data protection legislation:
                  </p>

                  <div className="mt-4 space-y-4 text-white/80">
                    <div>
                      <h4 className="font-semibold text-white mb-2">
                        Service Provision and Contractual Obligations
                      </h4>
                      <p>
                        Personal data is processed for the provision of our
                        products and services, creation of user accounts,
                        authentication operations, operation of technical
                        infrastructure, execution of billing and payment
                        processes, provision of customer support, and
                        fulfillment of contractual obligations.
                      </p>
                      <p className="text-sm text-white/60 mt-1">
                        Legal Basis: Performance of Contract (KVKK Art.5/2-c)
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-2">
                        Security and Fraud Prevention
                      </h4>
                      <p>
                        Personal data is processed to protect the security of
                        our systems, user accounts, and your data; to detect and
                        prevent unauthorized access, misuse, data breaches,
                        fraud, or attack attempts; to analyze security
                        incidents; and to take necessary
                        technical/administrative measures.
                      </p>
                      <p className="text-sm text-white/60 mt-1">
                        Legal Basis: Legitimate Interest (KVKK Art.5/2-f)
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-2">
                        Performance, Analysis, and Product Development
                      </h4>
                      <p>
                        Personal data is processed to perform performance
                        optimization by examining service usage statistics,
                        detect errors, increase software stability, analyze user
                        behaviors at an anonymous level, develop new features,
                        and improve user experience. These operations are
                        conducted in a manner that does not violate users'
                        fundamental rights and freedoms.
                      </p>
                      <p className="text-sm text-white/60 mt-1">
                        Legal Basis: Legitimate Interest (KVKK Art.5/2-f)
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-2">
                        Communication, Notification, and Support Processes
                      </h4>
                      <p>
                        Personal data is processed to communicate with users
                        regarding account, security, updates, maintenance, or
                        support matters; to send notifications and
                        announcements; and to respond to user requests or
                        complaints.
                      </p>
                      <p className="text-sm text-white/60 mt-1">
                        Legal Basis: Performance of Contract (KVKK Art.5/2-c)
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-2">
                        Marketing and Information Activities (With Explicit
                        Consent)
                      </h4>
                      <p>
                        Subject to user consent, personal data may be processed
                        for providing information about new products, campaigns,
                        updates, and offered services; using analysis and
                        tracking technologies to personalize user experience;
                        and sending user satisfaction surveys or feedback forms.
                        Users have the right to withdraw their explicit consent
                        at any time.
                      </p>
                      <p className="text-sm text-white/60 mt-1">
                        Legal Basis: Explicit Consent (KVKK Art.5/1)
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-2">
                        Fulfillment of Legal Obligations
                      </h4>
                      <p>
                        Personal data is processed to fulfill obligations
                        arising from tax, accounting, commercial, and data
                        protection legislation; to respond to requests duly
                        submitted by authorized public institutions, courts, or
                        regulatory authorities; obligations related to
                        prevention of crimes such as money laundering, terrorism
                        financing, or fraud; and obligations to notify relevant
                        authorities in case of data security breaches.
                      </p>
                      <p className="text-sm text-white/60 mt-1">
                        Legal Basis: Legal Obligation (KVKK Art.5/2-ç)
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-2">
                        Protection of Legal Rights
                      </h4>
                      <p>
                        Personal data may be processed for the establishment,
                        exercise, or defense of the Company's legal rights.{" "}
                      </p>
                      <p className="text-sm text-white/60 mt-1">
                        Legal Basis: Establishment, Exercise, or Protection of
                        Rights - (KVKK Art.5/2-e)
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-2">
                        Risk, Audit, and Corporate Operations Management
                      </h4>
                      <p>
                        Personal data is processed to conduct internal audit,
                        risk management, compliance controls, business
                        continuity planning, and corporate reporting processes;
                        to monitor system performance; and to detect potential
                        risks in advance.
                      </p>
                      <p className="text-sm text-white/60 mt-1">
                        Legal Basis: Legitimate Interest - ( KVKK Art.5/2-f)
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-2">
                        Backup, Data Retention, and Business Continuity
                      </h4>
                      <p>
                        Personal data is processed to ensure service continuity,
                        prevent data loss, implement disaster recovery plans,
                        and maintain operational security sustainably.
                      </p>
                      <p className="text-sm text-white/60 mt-1">
                        Legal Basis: Performance of Contract - (KVKK Art.5/2-c )
                        / Legitimate Interest - (KVKK Art.5/2-f)
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-2">
                        Merger, Transfer, and Restructuring
                      </h4>
                      <p>
                        Personal data may be processed to conduct necessary
                        sharing and transfer processes while ensuring data
                        security in case of merger, transfer, or restructuring
                        of the Company.
                      </p>
                      <p className="text-sm text-white/60 mt-1">
                        Legal Basis: Legitimate Interest - (KVKK Art.5/2-f)
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-2">
                        Provision of Software Analysis Services
                      </h4>
                      <p>
                        Personal data is processed to analyze software
                        components, dependencies, and related data uploaded to
                        the Platform by the User; detect security
                        vulnerabilities; determine license types; and create
                        risk reports.{" "}
                      </p>
                      <p className="text-sm text-white/60 mt-1">
                        Legal Basis: Performance of Contract - (KVKK Art.5/2-c)
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-2">
                        Protection of Vital Interests (Exceptional Cases)
                      </h4>
                      <p>
                        Personal data may be processed to protect the vital
                        interests of the User or a third party (for example, in
                        serious security incidents or emergencies).
                      </p>
                      <p className="text-sm text-white/60 mt-1">
                        Legal Basis: (KVKK Art.5/2-d)
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-2">
                        Public Interest or Request by Authorized Authority
                      </h4>
                      <p>
                        Upon duly submitted request by legally authorized public
                        institutions, personal data may be processed or shared
                        to a limited extent within the scope of public order,
                        security, or crime prevention.
                      </p>
                      <p className="text-sm text-white/60 mt-1">
                        Legal Basis: (KVKK Art.5/2-ç, Art.5/2-a)
                      </p>
                    </div>
                  </div>
                </section>

                <hr className="my-8 border-white/10" />

            

                {/* Cookies */}
                <section id="cookies" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Shield className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold">
                      4. Cookies and Tracking Technologies
                    </h2>
                  </div>
                  <div className="mt-4 space-y-3 text-white/80">
                    <p>
                      Our website and services may use cookies, web beacons,
                      pixel tags, local storage objects, and similar tracking
                      technologies to improve user experience, measure site
                      performance, implement security measures, and personalize
                      content.
                    </p>
                    <p>
                      These technologies may be placed by our Company
                      (first-party cookies) as well as by our business partners,
                      analytics service providers, or advertising platforms
                      (third-party cookies). Information collected through
                      cookies generally consists of anonymized data such as
                      device type, browser information, IP address, session
                      duration, visited pages, and click history.
                    </p>
                    <p>
                      Cookies and similar technologies may be used for the
                      following purposes:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>
                        <strong>Essential Cookies:</strong> Required for the
                        secure operation of the website, login, authentication,
                        and execution of basic functions. Disabling these
                        cookies may cause the service to not function properly.
                      </li>
                      <li>
                        <strong>Performance Cookies:</strong> Used to measure
                        site traffic, analyze user behaviors at an anonymous
                        level, detect errors, and improve performance. These
                        cookies help us understand, for example, how often
                        visited pages or certain features are used.
                      </li>
                      <li>
                        <strong>Functionality Cookies:</strong> Used to remember
                        user preferences (such as language selection, theme, or
                        session settings) and provide a more personalized
                        experience.
                      </li>
                      <li>
                        <strong>
                          Advertising and Targeting Cookies(With Explicit
                          Consent):
                        </strong>{" "}
                        May be used to show content or advertisements suitable
                        to the user's interests, measure the effectiveness of
                        marketing campaigns, and analyze user trends. Such
                        cookies are activated only with the user's explicit
                        consent.
                      </li>
                      <li>
                        <strong>Security and Fraud Prevention:</strong> Certain
                        tracking mechanisms may be activated to detect
                        suspicious activities, strengthen authentication
                        processes, and prevent misuse.
                      </li>
                    </ul>
                    <p className="text-sm">
                      Users may change their cookie preferences or disable
                      certain categories at any time through browser settings
                      or, if available, through a cookie management panel.
                      However, if certain cookies are disabled, some parts of
                      the website or services may not function fully.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-white/10" />

                {/* Data Sharing */}
                <section id="sharing" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold">
                      5. With Whom Is Data Shared?
                    </h2>
                  </div>
                  <p>
                    Your collected personal data may be shared with the
                    following third parties for the effective and secure
                    provision of our services:
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-white/80">
                    <li>
                      <strong>Service Providers:</strong> Service providers
                      offering web hosting, cloud infrastructure, payment
                      processing, email delivery services, analytics and
                      reporting tools, customer support systems, and security
                      and monitoring solutions. These parties process and manage
                      your data only on our behalf and in accordance with our
                      privacy policy.
                    </li>
                    <li>
                      <strong>Legal and Financial Advisors:</strong> Data may be
                      shared with lawyers, financial advisors, and independent
                      auditors within the scope of conducting legal processes,
                      audit activities, and financial reporting.
                    </li>
                    <li>
                      <strong>Group Companies:</strong> Data may be shared with
                      our Company's affiliates and group companies for service
                      provision, internal management, and reporting purposes.
                    </li>
                    <li>
                      <strong>
                        Legal Obligations and Official Authorities:
                      </strong>{" "}
                      Your personal data may be shared with relevant legal
                      authorities, courts, audit institutions, and public
                      authorities in accordance with laws, court decisions, or
                      official requests.
                    </li>
                    <li>
                      <strong>
                        Merger, Acquisition, and Asset Transfer Situations:
                      </strong>{" "}
                      In processes of merger, acquisition, asset sale, or
                      restructuring of all or part of our Company, your personal
                      data may be transferred to new authorized parties. In such
                      cases, all necessary measures are taken to protect data
                      security and confidentiality.
                    </li>
                    <li>
                      <strong>
                        Advertising and Analytics Partners (With Explicit
                        Consent):
                      </strong>{" "}
                      Data may be shared with third-party partners collaborating
                      for marketing, advertising, and user behavior analysis
                      purposes, based on explicit consent previously given by
                      the user. Data shared in this scope is processed in
                      accordance with the respective business partners' own
                      privacy policies and KVKK requirements.
                    </li>
                  </ul>
                </section>

                <hr className="my-8 border-white/10" />

                {/* International Transfer */}
                <section id="international-transfer" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Globe className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold">
                      6. International Data Transfer
                    </h2>
                  </div>
                  <p className="mt-4 text-white/80">
                    Collected personal data may be transferred to countries
                    outside Turkey within the scope of service execution,
                    hosting, or technical support activities. This transfer is
                    carried out in accordance with Article 9 of KVKK and
                    applicable data protection legislation.
                  </p>
                  <p>In this context, personal data may be transferred:</p>
                  <ul className="mt-3 list-disc pl-6 space-y-2 text-white/80">
                    <li>
                      To countries declared by the Personal Data Protection
                      Board to have adequate protection levels,
                    </li>
                    <li>
                      In countries without adequate protection, provided that
                      data controllers in Turkey and the relevant foreign
                      country commit to adequate protection in writing and
                      obtain Board permission,
                    </li>
                    <li>
                      Subject to the application of appropriate security
                      measures such as standard contractual clauses (SCC) or
                      binding corporate rules approved by relevant data
                      protection authorities,
                    </li>
                    <li>
                      Or in the presence of other conditions stipulated in KVKK
                      (including explicit consent).
                    </li>
                  </ul>
                  <p className="mt-3 text-white/80">
                    The Company enters into data processing agreements with
                    service providers and infrastructure partners to whom it
                    transfers data abroad and takes necessary technical and
                    administrative measures to ensure the security of
                    transferred data.
                  </p>
                </section>

                <hr className="my-8 border-white/10" />

                {/* Retention */}
                <section id="retention" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Clock className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold">
                      7. Data Retention Periods
                    </h2>
                  </div>
                  <div className="mt-4 space-y-3 text-white/80">
                    <p>
                      Personal data is retained for as long as necessary to
                      fulfill the processing purpose. Data may be retained for
                      longer periods due to legal retention obligations,
                      resolution of disputes, or security requirements. In this
                      context:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>
                        <strong>Account data:</strong> Retained as long as the
                        account is active. Upon account closure, it is kept in
                        "pending deletion" status for thirty (30) days for legal
                        obligations and potential disputes; after this period,
                        it is deleted, destroyed, or anonymized.
                      </li>
                      <li>
                        <strong>Invoice and financial records:</strong> Retained
                        for legal retention periods stipulated under Tax
                        Procedure Law No. 213 and Turkish Commercial Code No.
                        6102 (at least 5-10 years).
                      </li>
                      <li>
                        <strong>Traffic data and log records:</strong> Retained
                        for periods stipulated under Law No. 5651 on Regulation
                        of Publications on the Internet and related secondary
                        legislation (at least 1-2 years).
                      </li>
                    </ul>
                    <p>
                      Upon expiration of retention periods, personal data is
                      deleted, destroyed, or anonymized within the framework of
                      the Company's personal data retention and destruction
                      policy.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-white/10" />

                {/* Security */}
                <section id="security" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold">
                    8. Security Measures
                  </h2>
                  <p className="mt-4 text-white/80">
                    The Company implements appropriate technical and
                    administrative measures, taking into account current
                    technical capabilities and cost factors, to prevent unlawful
                    processing and access to personal data in accordance with
                    Article 12 of KVKK. These measures include:
                  </p>
                  <ul className="mt-3 list-disc pl-6 space-y-2 text-white/80">
                    <li>Data encryption (during transfer and storage)</li>
                    <li>Access controls and authorization mechanisms</li>
                    <li>Regular security audits</li>
                    <li>Web Application Firewall (WAF)</li>
                    <li>Personnel training and confidentiality commitments</li>
                  </ul>
                  <p className="mt-3 text-white/80">
                    However, no electronic transmission or storage method is
                    completely secure. The Company makes all reasonable efforts
                    to apply the highest security standards but does not
                    guarantee absolute security.
                  </p>
                  <p className="mt-3 text-white/80">
                    When the Company detects a security breach affecting
                    personal data, it makes necessary notifications in
                    accordance with KVKK and relevant legislation and informs
                    affected users within a reasonable time.
                  </p>
                </section>

                <hr className="my-8 border-white/10" />

                {/* Your Rights */}
                <section id="your-rights" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold">9. Your Rights</h2>
                  <p className="mt-4 text-white/80">
                    Pursuant to Article 11 of KVKK, you have the following
                    rights as a data subject:
                  </p>
                  <ul className="mt-3 list-disc pl-6 space-y-2 text-white/80">
                    <li>
                      To learn whether your personal data is being processed,
                    </li>
                    <li>
                      To request information if your personal data has been
                      processed,
                    </li>
                    <li>
                      To learn the purpose of processing your personal data and
                      whether it is used in accordance with its purpose,
                    </li>
                    <li>
                      To know the third parties to whom your personal data is
                      transferred domestically or abroad,
                    </li>
                    <li>
                      To request correction of your personal data if it has been
                      incompletely or incorrectly processed,
                    </li>
                    <li>
                      To request deletion or destruction of your personal data
                      under the conditions stipulated in Article 7 of KVKK,
                    </li>
                    <li>
                      To request notification of operations performed pursuant
                      to items (e) and (f) to third parties to whom your
                      personal data has been transferred,
                    </li>
                    <li>
                      To object to any result arising against you through
                      analysis of processed data exclusively by automated
                      systems,
                    </li>
                    <li>
                      To claim compensation for damages incurred due to unlawful
                      processing of your personal data.
                    </li>
                  </ul>
                  <p className="mt-4 text-white/80">
                    You have the right to withdraw your consent at any time for
                    data processing activities based on your explicit consent.
                    Withdrawal of consent does not affect the lawfulness of
                    processing carried out prior to withdrawal.
                  </p>
                  <p className="mt-4 text-white/80">
                    To exercise these rights, you may apply to info@enocsi.com.
                    Your applications will be concluded within thirty (30) days
                    at the latest. If the process requires additional cost, the
                    tariff determined by the Personal Data Protection Board may
                    apply.
                  </p>
                </section>

                <hr className="my-8 border-white/10" />

                {/* Children's Privacy */}
                <section id="children" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold">
                    10. Children's Privacy
                  </h2>
                  <p className="mt-4 text-white/80">
                    The Platform is not intended for persons under 18 years of
                    age. The Company does not knowingly collect personal data
                    from children under 18.
                  </p>
                  <p className="mt-4 text-white/80">
                    If it is determined that data belonging to a person under 18
                    has been collected without the Company's knowledge, or if
                    reported by a parent/guardian, the relevant personal data
                    will be deleted without delay. In such cases, the Company
                    may be contacted at info@enocsi.com.
                  </p>
                </section>

                <hr className="my-8 border-white/10" />

                {/* Third-Party Links */}
                <section id="third-party" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold">
                    11. Redirection to Third-Party Platforms and Disclaimer
                  </h2>
                  <p className="mt-4 text-white/80">
                    Our services may occasionally contain links to websites,
                    applications, or services belonging to third parties. These
                    links are provided solely for the user's convenience.
                    Third-party platforms operate completely independently from
                    our Company and are subject to their own privacy policies.
                    Therefore, our Company has no control or responsibility over
                    personal data collected, stored, or processed on these
                    platforms. Users are advised to review the privacy policies
                    of the platforms to which they are redirected.
                  </p>
                </section>

                <hr className="my-8 border-white/10" />

                {/* Changes */}
                <section id="changes" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold">12. Policy Changes</h2>
                  <p className="mt-4 text-white/80">
                    This Privacy Policy may be updated from time to time.
                    Updates are published on our website and the last update
                    date is indicated. In case of significant changes, users are
                    informed via email or in-system notification.
                  </p>
                </section>

                <hr className="my-8 border-white/10" />

                {/* Governing Language */}
                <section id="language" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold">
                    13. Governing Language
                  </h2>
                  <p className="mt-4 text-white/80">
                    This Privacy Policy has been prepared in Turkish and
                    translated into English for informational purposes only. In
                    the event of any discrepancy, ambiguity, or inconsistency
                    between the Turkish and English versions, the Turkish
                    version shall prevail and be deemed authoritative.
                  </p>
                </section>

                <hr className="my-8 border-white/10" />

                {/* Contact */}
                <section id="contact" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Mail className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold">14. Who We Are</h2>
                  </div>
                  <div className="mt-4 text-white/80 space-y-2">
                    <p>
                      ENOCSI holds the status of "Data Controller" under KVKK
                      and related regulations. You may reach us through the
                      contact information provided below.
                    </p>
                    <p>
                      <strong>Company:</strong> ENOCSI YAZILIM TEKNOLOJİLERİ
                      ANONİM ŞİRKETİ
                    </p>
                    <p>
                      <strong>Address:</strong> Fenerbahçe Mah. İğrip Sok. No:13
                      İç Kapı No:1, Kadıköy 34726 Istanbul, Turkey
                    </p>
                    <p>
                      <strong>Contact:</strong>{" "}
                      <a
                        href="mailto:info@enocsi.com"
                        className="underline decoration-purple-500/60 underline-offset-4 hover:decoration-purple-500"
                      >
                        info@enocsi.com
                      </a>{" "}
                      (for KVKK Article 11 requests)
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link href="mailto:info@enocsi.com">
                      <Button
                        variant="outline"
                        rightIcon={<ArrowRight className="h-4 w-4" />}
                      >
                        Contact Us
                      </Button>
                    </Link>
                  </div>
                </section>
              </CardContent>
            ) : (
              <CardContent className="p-6 md:p-8">
                {/* Intro */}
                <section id="definitions" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Lock className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold">1. Tanımlar</h2>
                  </div>
                  <div className="mt-4 text-white/80 space-y-3">
                    <p>
                      <strong>Kişisel Veri:</strong> Kimliği belirli veya belirlenebilir gerçek kişiye ilişkin her türlü bilgi.
                    </p>
                    <p>
                      <strong>İşleme:</strong> Kişisel veriler üzerinde gerçekleştirilen toplama, kaydetme, saklama, düzenleme, değiştirme, açıklama, aktarma, silme vb. her türlü işlem.

                    </p>
                    <p>
                      <strong>İlgili Kişi:</strong> Kişisel verileri işlenen gerçek kişi.
                    </p>
                    <p>
                      <strong>Veri Sorumlusu:</strong> Kişisel verilerin işlenme amaç ve vasıtalarını belirleyen, verilerin sistematik biçimde tutulduğu veri kayıt sisteminin kurulmasından ve yönetilmesinden sorumlu olan gerçek veya tüzel kişi; bu kapsamda Şirket.

                    </p>
                  </div>
                </section>

                <hr className="my-8 border-white/10" />

                {/* What Data Do We Collect */}
                <section id="data-collection" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Database className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold">
                      2. Hangi Verileri Topluyoruz?
                    </h2>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3">
                        2.1 Doğrudan Sağlanan Veriler
                      </h3>
                      <p className="text-white/80 mb-3">
                        Kullanıcı tarafından doğrudan sağlanan bilgiler
                        şunlardır:
                      </p>
                      <ul className="list-disc pl-6 space-y-2 text-white/80">
                        <li>
                          Hesap oluşturma ve yönetimi kapsamında; ad, soyad,
                          e-posta adresi, parola, iletişim tercihleri ve benzeri
                          hesap bilgileri ile gerekli faturalandırma bilgileri
                        </li>
                        <li>
                          Ödemeye ilişkin bilgiler güvenli altyapılara sahip
                          üçüncü taraf ödeme hizmeti sağlayıcıları (iyzico
                          ve/veya benzeri PCI-DSS uyumlu üçüncü taraf ödeme
                          hizmet sağlayıcıları) aracılığıyla işlenir. Şirket,
                          kredi kartı numarası, CVV, son kullanma tarihi gibi
                          hassas ödeme verilerine doğrudan erişmez, bu verileri
                          işlemez ve saklamaz. Bu bilgiler yalnızca ilgili ödeme
                          hizmeti sağlayıcısı (iyzico ve/veya benzeri PCI-DSS
                          uyumlu üçüncü taraf ödeme hizmet sağlayıcıları)
                          tarafından, kendi gizlilik politikası ve güvenlik
                          standartları çerçevesinde işlenir. Şirket, ödeme
                          sürecine ilişkin olarak yalnızca işlem durumu, fatura
                          bilgileri ve doğrulama verileri gibi sınırlı teknik
                          bilgilere erişebilir.
                        </li>
                        <li>
                          Havale/EFT ile yapılan ödemelerde, bankacılık sistemi
                          tarafından iletilen gönderici adı, banka adı, tutar ve
                          açıklama bilgisi gibi sınırlı işlem verileri ilgili
                          banka tarafından işlenir. Şirket, bu verilere yalnızca
                          ödemenin gerçekleştiğini doğrulamak ve muhasebe
                          kayıtlarını oluşturmak amacıyla erişir; yasal saklama
                          yükümlülükleri ve denetim süreçleri için zorunlu olan
                          haller dışında bu verileri uygulama içinde başka
                          amaçlarla işlemez.
                        </li>
                      </ul>
                      <p className="mt-3 text-sm text-white/60">
                        İyzico’nun gizlilik politikasına aşağıdaki bağlantıdan
                        ulaşabilirsiniz:{" "}
                        <a
                          href="https://www.iyzico.com/gizlilik-politikasi"
                          className="underline hover:text-white"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          https://www.iyzico.com/gizlilik-politikasi
                        </a>
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3">
                        2.2 Otomatik Olarak Toplanan Veriler
                      </h3>
                      <p className="text-white/80 mb-3">
                        Hizmetlerimizin güvenliğini, performansını ve
                        kullanılabilirliğini sağlamak amacıyla bazı kişisel
                        veriler otomatik olarak toplanır. Bu veriler,
                        sistemlerin çalışması sırasında teknik olarak oluşan
                        kayıtlardan, tarayıcı üzerinden iletilen bilgilerden
                        veya analitik araçlar aracılığıyla elde edilir.
                      </p>
                      <ul className="list-disc pl-6 space-y-2 text-white/80">
                        <li>
                          <strong>IP adresiniz:</strong> internet bağlantınız
                          üzerinden sistemlerimize gönderilen isteklerle
                          birlikte otomatik olarak kaydedilir. Bu bilgi, oturum
                          güvenliğini sağlamak, kimlik doğrulama süreçlerini
                          desteklemek, kötüye kullanımı önlemek ve genel trafik
                          istatistiklerini oluşturmak amacıyla kullanılır.
                        </li>
                        <li>
                          <strong>
                            Cihaz bilgileri (örneğin cihaz türü, model, ekran
                            çözünürlüğü) ve tarayıcı türü ile işletim sistemi
                            bilgisi:
                          </strong>
                          tarayıcınızın veya uygulamanızın ilettiği teknik
                          verilerden elde edilir. Bu bilgiler, hizmetlerin
                          farklı cihaz ve platformlarda doğru şekilde
                          görüntülenmesini, performans optimizasyonunu ve hata
                          tespitini mümkün kılar.
                        </li>
                        {/* <li>
                          <strong>Cookies:</strong> and similar tracking
                          technologies are used for session management,
                          remembering user preferences, personalizing content
                          and language settings, and analyzing site traffic.
                          Users can manage their cookie preferences through
                          browser settings at any time.
                        </li> */}
                        <li>
                          <strong>Log kayıtları:</strong> web sunucuları,
                          güvenlik duvarı (WAF) sistemleri ve CDN altyapıları
                          tarafından otomatik olarak oluşturulur. Bu kayıtlar;
                          sistem hatalarının tespiti, güvenlik olaylarının
                          incelenmesi ve hizmetlerin kesintisiz şekilde
                          sunulması için gereklidir.
                        </li>
                        <li>
                          <strong>
                            Sayfa görüntüleme verileri, kullanım istatistikleri
                            ve hata raporları:
                          </strong>
                          analitik ve hata izleme araçları aracılığıyla
                          toplanabilir. Bu veriler, kullanıcı davranışlarını
                          anonim düzeyde analiz ederek ürün ve hizmetlerimizi
                          geliştirmemize, performans sorunlarını tespit etmemize
                          ve kullanıcı deneyimini geliştirmemize yardımcı olur.
                        </li>
                        <li>
                          <strong>Konum bilgileri :</strong>(varsa) IP adresi
                          veya kullanıcının isteğe bağlı olarak paylaştığı konum
                          verisinden türetilir. Bu bilgi, güvenlik doğrulaması,
                          bölgesel içerik sunumu ve istatistiksel analizler
                          amacıyla kullanılır
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>

                <hr className="my-8 border-white/10" />

                {/* Purposes and Legal Bases */}
                <section id="processing-purposes" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold">
                      3. Kişisel Verilerin İşlenme Amaçları ve Hukuki
                      Dayanakları
                    </h2>
                  </div>
                 

                  <div className="mt-4 space-y-4 text-white/80">
 <p>
                    Topladığımız kişisel veriler, hizmetlerimizin güvenli,
                    kesintisiz ve kullanıcı odaklı şekilde sunulabilmesi; yasal
                    yükümlülüklerin yerine getirilmesi ve kullanıcı deneyiminin
                    geliştirilmesi amacıyla işlenmektedir. Bu kapsamda kişisel
                    verileriniz KVKK md.5 ve yürürlükteki veri koruma mevzuatına
                    uygun olarak, aşağıdaki amaçlarla kullanılabilir: :
                  </p>

                    <div className=" space-y-6">
                    

                      <div className="">
                        <div>
                          <h4 className="font-semibold text-white mb-2">
                            Hizmetin Sunulması ve Sözleşmesel Yükümlülükler
                          </h4>
                          <p className="text-white/80">
                            Ürün ve hizmetlerimizin sağlanması, kullanıcı
                            hesaplarının oluşturulması, kimlik doğrulama
                            işlemlerinin yapılması, teknik altyapının
                            işletilmesi, faturalandırma ve ödeme süreçlerinin
                            yürütülmesi, müşteri desteği sağlanması ve
                            sözleşmesel yükümlülüklerin yerine getirilmesi
                            amacıyla kişisel veriler işlenir.
                          </p>
                          <p className="text-sm text-white/60 mt-1">
                            Hukuki Dayanak: Sözleşmenin ifası (KVKK md.5/2-c)
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-white mb-2">
                            Güvenlik ve Dolandırıcılık Önleme
                          </h4>
                          <p className="text-white/80">
                            Sistemlerimizin, kullanıcı hesaplarının ve
                            verilerinizin güvenliğini korumak; yetkisiz erişim,
                            kötüye kullanım, veri ihlali, sahtecilik veya
                            saldırı girişimlerini tespit etmek ve önlemek;
                            güvenlik olaylarını analiz etmek ve gerekli
                            teknik/idari tedbirleri almak amacıyla kişisel
                            veriler işlenir.
                          </p>
                          <p className="text-sm text-white/60 mt-1">
                            Hukuki Dayanak: Meşru menfaat (KVKK md.5/2-f)
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-white mb-2">
                            Performans, Analiz ve Ürün Geliştirme
                          </h4>
                          <p className="text-white/80">
                            Hizmetlerin kullanım istatistiklerini inceleyerek
                            performans optimizasyonu yapmak, hataları tespit
                            etmek, yazılım kararlılığını artırmak, kullanıcı
                            davranışlarını anonim düzeyde analiz etmek, yeni
                            özellikler geliştirmek ve kullanıcı deneyimini
                            iyileştirmek. Bu işlemler, kullanıcıların temel hak
                            ve özgürlüklerini ihlal etmeyecek şekilde yürütülür.
                          </p>
                          <p className="text-sm text-white/60 mt-1">
                            Hukuki Dayanak: Meşru menfaat (KVKK md.5/2-f)
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-white mb-2">
                            İletişim, Bildirim ve Destek Süreçleri
                          </h4>
                          <p className="text-white/80">
                            Kullanıcılarla hesap, güvenlik, güncelleme, bakım
                            veya destek konularında iletişime geçmek; bildirim
                            ve duyurular göndermek; kullanıcı taleplerine veya
                            şikayetlerine yanıt vermek.
                          </p>
                          <p className="text-sm text-white/60 mt-1">
                            Hukuki Dayanak: Sözleşmenin ifası (KVKK md.5/2-c)
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-white mb-2">
                            Pazarlama ve Bilgilendirme Faaliyetleri (Açık Rıza
                            Halinde)
                          </h4>
                          <p className="text-white/80">
                            Kullanıcı onayı alınmak kaydıyla; yeni ürünler,
                            kampanyalar, güncellemeler ve sunulan hizmetlere
                            ilişkin bilgilendirmelerin yapılması, kullanıcı
                            deneyimini kişiselleştirmek için analiz ve takip
                            teknolojilerinin kullanılması, kullanıcı memnuniyeti
                            anketleri veya geri bildirim formları gönderilmesi
                            amacıyla kişisel veriler işlenebilir. Kullanıcı,
                            dilediği zaman açık rızasını geri çekme hakkına
                            sahiptir.
                          </p>
                          <p className="text-sm text-white/60 mt-1">
                            Hukuki Dayanak: Açık rıza (KVKK md.5/1)
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-white mb-2">
                            Yasal Yükümlülüklerin Yerine Getirilmesi
                          </h4>
                          <p className="text-white/80">
                            Vergi, muhasebe, ticaret ve veri koruma mevzuatından
                            doğan yükümlülükleri yerine getirmek; yetkili kamu
                            kurumları, mahkemeler veya düzenleyici otoriteler
                            tarafından usulüne uygun olarak iletilen talepleri
                            karşılamak; kara para aklama, terör finansmanı veya
                            dolandırıcılık gibi suçların önlenmesiyle ilgili
                            yükümlülükler; veri güvenliği ihlali durumunda
                            ilgili otoritelere bildirimde bulunma yükümlülüğü
                            kapsamında kişisel veriler işlenir.
                          </p>
                          <p className="text-sm text-white/60 mt-1">
                            Hukuki Dayanak: Kanuni yükümlülük (KVKK md.5/2-ç)
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-white mb-2">
                            Hukuki Hakların Korunması
                          </h4>
                          <p className="text-white/80">
                            Şirketin hukuki haklarının tesisi, kullanılması veya
                            savunulması için gerekli işlemlerin yürütülmesi
                            amacıyla kişisel veriler işlenebilir.
                          </p>
                          <p className="text-sm text-white/60 mt-1">
                            Hukuki Dayanak: Hakkın tesisi, kullanılması veya
                            korunması (KVKK md.5/2-e)
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-white mb-2">
                            Risk, Denetim ve Kurumsal Operasyonların Yönetimi
                          </h4>
                          <p className="text-white/80">
                            İç denetim, risk yönetimi, uyum kontrolleri, iş
                            sürekliliği planlaması ve kurumsal raporlama
                            süreçlerini yürütmek; sistem performansını izlemek
                            ve olası riskleri önceden tespit etmek amacıyla
                            kişisel veriler işlenir.
                          </p>
                          <p className="text-sm text-white/60 mt-1">
                            Hukuki Dayanak: Meşru menfaat (KVKK md.5/2-f)
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-white mb-2">
                            Yedekleme, Veri Saklama ve İş Sürekliliği
                          </h4>
                          <p className="text-white/80">
                            Hizmet sürekliliğini sağlamak, veri kaybını önlemek,
                            felaket kurtarma planlarını uygulamak ve operasyonel
                            güvenliği sürdürülebilir hale getirmek.
                          </p>
                          <p className="text-sm text-white/60 mt-1">
                            Hukuki Dayanak: Sözleşmenin ifası (KVKK md.5/2-c) /
                            Meşru menfaat (KVKK md.5/2-f)
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-white mb-2">
                            Birleşme, Devir ve Yeniden Yapılanma
                          </h4>
                          <p className="text-white/80">
                            Şirketin birleşmesi, devri veya yeniden yapılanması
                            durumunda veri güvenliğini sağlayarak gerekli
                            paylaşım ve aktarım süreçlerini yürütmek amacıyla
                            kişisel veriler işlenebilir.
                          </p>
                          <p className="text-sm text-white/60 mt-1">
                            Hukuki Dayanak: Meşru menfaat (KVKK md.5/2-f)
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-white mb-2">
                            Yazılım Analiz Hizmetlerinin Sunulması
                          </h4>
                          <p className="text-white/80">
                            Kullanıcı tarafından Platforma yüklenen yazılım
                            bileşenleri, bağımlılıklar ve ilgili verilerin
                            analiz edilmesi, güvenlik zafiyetlerinin tespit
                            edilmesi, lisans türlerinin belirlenmesi ve risk
                            raporlarının oluşturulması amacıyla kişisel veriler
                            işlenir.
                          </p>
                          <p className="text-sm text-white/60 mt-1">
                            Hukuki Dayanak: Sözleşmenin ifası (KVKK md.5/2-c)
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-white mb-2">
                            Hayati Menfaatlerin Korunması (İstisnai Durumlarda)
                          </h4>
                          <p className="text-white/80">
                            Kullanıcının veya üçüncü bir kişinin hayati
                            menfaatlerini korumak amacıyla (örneğin ciddi
                            güvenlik olaylarında veya acil durumlarda) kişisel
                            veriler işlenebilir.
                          </p>
                          <p className="text-sm text-white/60 mt-1">
                            Hukuki Dayanak: KVKK md.5/2-d
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-white mb-2">
                            Kamu Yararı veya Yetkili Makam Talebi
                          </h4>
                          <p className="text-white/80">
                            Yasal yetkili kamu kurumlarının usulüne uygun talebi
                            üzerine, kamu düzeni, güvenlik veya suç önleme
                            kapsamında sınırlı ölçüde kişisel veriler
                            işlenebilir veya paylaşılabilir.
                          </p>
                          <p className="text-sm text-white/60 mt-1">
                            Hukuki Dayanak: KVKK md.5/2-ç, md.5/2-a
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                <hr className="my-8 border-white/10" />

                {/* Cookies */}
                {/* <section id="cookies" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Shield className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold">
                      4. Cookies and Tracking Technologies
                    </h2>
                  </div>
                  <div className="mt-4 space-y-3 text-white/80">
                    <p>
                      Our website and services may use cookies, web beacons,
                      pixel tags, local storage objects, and similar tracking
                      technologies to improve user experience, measure site
                      performance, implement security measures, and personalize
                      content.
                    </p>
                    <p>
                      These technologies may be placed by our Company
                      (first-party cookies) as well as by our business partners,
                      analytics service providers, or advertising platforms
                      (third-party cookies). Information collected through
                      cookies generally consists of anonymized data such as
                      device type, browser information, IP address, session
                      duration, visited pages, and click history.
                    </p>
                    <p>
                      Cookies and similar technologies may be used for the
                      following purposes:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>
                        <strong>Essential Cookies:</strong> Required for the
                        secure operation of the website, login, authentication,
                        and execution of basic functions. Disabling these
                        cookies may cause the service to not function properly.
                      </li>
                      <li>
                        <strong>Performance Cookies:</strong> Used to measure
                        site traffic, analyze user behaviors at an anonymous
                        level, detect errors, and improve performance. These
                        cookies help us understand, for example, how often
                        visited pages or certain features are used.
                      </li>
                      <li>
                        <strong>Functionality Cookies:</strong> Used to remember
                        user preferences (such as language selection, theme, or
                        session settings) and provide a more personalized
                        experience.
                      </li>
                      <li>
                        <strong>
                          Advertising and Targeting Cookies(With Explicit
                          Consent):
                        </strong>{" "}
                        May be used to show content or advertisements suitable
                        to the user's interests, measure the effectiveness of
                        marketing campaigns, and analyze user trends. Such
                        cookies are activated only with the user's explicit
                        consent.
                      </li>
                      <li>
                        <strong>Security and Fraud Prevention:</strong> Certain
                        tracking mechanisms may be activated to detect
                        suspicious activities, strengthen authentication
                        processes, and prevent misuse.
                      </li>
                    </ul>
                    <p className="text-sm">
                      Users may change their cookie preferences or disable
                      certain categories at any time through browser settings
                      or, if available, through a cookie management panel.
                      However, if certain cookies are disabled, some parts of
                      the website or services may not function fully.
                    </p>
                  </div>
                </section> */}

                

                {/* Data Sharing */}
                <section id="sharing" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold">
                      4. Verilerin Kimlerle Paylaşıldığı?
                    </h2>
                  </div>
                  <p className="mt-4">
                    Toplanan kişisel verileriniz, hizmetlerimizin etkin ve
                    güvenli bir şekilde sunulabilmesi amacıyla, aşağıdaki üçüncü
                    taraflarla paylaşılabilir:
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-white/80">
                    <li>
                      <strong>Hizmet Sağlayıcıları:</strong> Web barındırma,
                      bulut altyapısı, ödeme işleme, e-posta gönderim
                      hizmetleri, analitik ve raporlama araçları, müşteri destek
                      sistemleri ile güvenlik ve izleme çözümleri sunan hizmet
                      sağlayıcıları. Bu taraflar, verilerinizi yalnızca bizim
                      adımıza ve gizlilik politikamız ile uyumlu olarak işleyip
                      yönetirler.
                    </li>
                    <li>
                      <strong>
                        Reklam ve Analiz İş Ortakları (Açık Rıza Halinde):
                      </strong>
                      Pazarlama, reklam ve kullanıcı davranış analizleri
                      amacıyla iş birliği yapılan üçüncü taraf partnerlerle,
                      kullanıcının önceden verdiği açık rıza doğrultusunda veri
                      paylaşımı yapılabilir. Bu kapsamda paylaşılan veriler,
                      ilgili iş ortaklarının kendi gizlilik politikaları ve KVKK
                      gerekliliklerine uygun olarak işlenir.
                    </li>
                    <li>
                      <strong>Hukuki ve Mali Danışmanlar:</strong> Hukuki
                      süreçlerin yürütülmesi, denetim faaliyetleri ve mali
                      raporlama kapsamında avukatlar, mali müşavirler ve
                      bağımsız denetçilerle veri paylaşımı yapılabilir.
                    </li>
                    <li>
                      <strong>Grup Şirketleri:</strong> Şirketimizin bağlı
                      ortaklıkları ve grup şirketleri ile hizmetlerin sunulması,
                      iç yönetim ve raporlama amaçlarıyla veri paylaşımı
                      yapılabilir.
                    </li>
                    <li>
                      <strong>Yasal Yükümlülükler ve Resmi Makamlar:</strong>{" "}
                      Kanunlar, mahkeme kararları veya resmi talepler
                      doğrultusunda kişisel verileriniz ilgili yasal yetkililer,
                      mahkemeler, denetim kurumları ve kamu otoriteleri ile
                      paylaşılabilir.
                    </li>
                    <li>
                      <strong>
                        Birleşme, Devralma ve Varlık Devri Durumları:
                      </strong>{" "}
                      Şirketimizin tamamının veya bir bölümünün birleşme,
                      devralma, varlık satışı ya da yeniden yapılanma
                      süreçlerinde, kişisel verileriniz yeni yetkili taraflara
                      aktarılabilir. Böyle durumlarda, veri güvenliği ve
                      gizliliğinin korunması için gerekli tüm tedbirler alınır.
                    </li>
                  </ul>
                </section>

                <hr className="my-8 border-white/10" />

                {/* International Transfer */}
                <section id="international-transfer" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Globe className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold">
                      5. Uluslararası Veri Aktarımı
                    </h2>
                  </div>
                  <p className="mt-4 text-white/80">
                    Toplanan kişisel veriler, hizmetlerin yürütülmesi,
                    barındırılması veya teknik destek faaliyetleri kapsamında
                    Türkiye dışındaki ülkelere aktarılabilir. Bu aktarım, KVKK
                    madde 9 hükümlerine ve yürürlükteki veri koruma mevzuatına
                    uygun olarak gerçekleştirilir.
                  </p>
                  <p>Bu kapsamda kişisel veriler:</p>
                  <ul className="mt-3 list-disc pl-6 space-y-2 text-white/80">
                    <li>
                      Kişisel Verileri Koruma Kurulu tarafından yeterli koruma
                      seviyesine sahip olduğu ilan edilen ülkelere.
                    </li>
                    <li>
                      Yeterli koruma bulunmayan ülkelerde ise Türkiye'deki ve
                      ilgili yabancı ülkedeki veri sorumlularının yeterli
                      korumayı yazılı olarak taahhüt etmeleri ve Kurul'un
                      izninin bulunması kaydıyla.
                    </li>
                    <li>
                      İlgili veri koruma otoriteleri tarafından onaylanan
                      standart sözleşme maddeleri (SCC) veya bağlayıcı şirket
                      kuralları gibi uygun güvenlik tedbirlerinin uygulanması
                      şartıyla.
                    </li>
                    <li>
                      Veya KVKK'da öngörülen diğer şartların varlığı halinde
                      (açık rıza dahil) aktarılabilir.
                    </li>
                  </ul>
                  <p className="mt-3 text-white/80">
                    Şirket, yurt dışına veri aktarımı gerçekleştirdiği hizmet
                    sağlayıcıları ve altyapı ortaklarıyla veri işleme
                    sözleşmeleri akdetmekte ve aktarılan verilerin güvenliğini
                    sağlamak için gerekli teknik ve idari tedbirleri almaktadır.
                  </p>
                </section>

                <hr className="my-8 border-white/10" />

                {/* Retention */}
                <section id="retention" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Clock className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold">
                      6. Veri Saklama Süreleri
                    </h2>
                  </div>
                  <div className="mt-4 space-y-3 text-white/80">
                    <p>
                      Kişisel veriler, işleme amacını yerine getirmek için
                      gerekli olduğu sürece saklanır. Yasal saklama
                      yükümlülükleri, uyuşmazlıkların çözümü veya güvenlik
                      gereklilikleri nedeniyle daha uzun süre muhafaza
                      edilebilir. Bu kapsamda:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>
                        Hesap aktif olduğu sürece saklanır. Hesabın kapatılması
                        halinde, yasal yükümlülükler ve olası uyuşmazlıklar için
                        otuz (30) gün süreyle "silme beklemede" statüsünde
                        tutulur; bu sürenin sonunda silinir, yok edilir veya
                        anonim hale getirilir.
                      </li>
                      <li>
                        Fatura ve mali kayıtlar, 213 sayılı Vergi Usul Kanunu ve
                        6102 sayılı Türk Ticaret Kanunu uyarınca öngörülen yasal
                        saklama süreleri boyunca (en az 5-10 yıl) saklanır.
                      </li>
                      <li>
                        Trafik verileri ve log kayıtları: 5651 sayılı İnternet
                        Ortamında Yapılan Yayınların Düzenlenmesi Kanunu ve
                        ilgili ikincil mevzuatta öngörülen süreler boyunca (en
                        az 1-2 yıl) saklanır.
                      </li>
                    </ul>
                    <p>
                      Saklama sürelerinin sona ermesinin ardından kişisel
                      veriler, Şirketin kişisel veri saklama ve imha politikası
                      çerçevesinde silinir, yok edilir veya anonim hale
                      getirilir.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-white/10" />

                {/* Security */}
                <section id="security" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold">7. Güvenlik Önlemleri</h2>
                  <p className="mt-4 text-white/80">
                    Şirket, KVKK madde 12 uyarınca kişisel verilerin hukuka
                    aykırı işlenmesini ve erişilmesini önlemek için güncel
                    teknik imkânlar ve maliyet unsurlarını dikkate alarak uygun
                    seviyede teknik ve idari tedbirleri uygular. Bu önlemler
                    arasında:
                  </p>
                  <ul className="mt-3 list-disc pl-6 space-y-2 text-white/80">
                    <li>Veri şifreleme (aktarım ve depolama sırasında)</li>
                    <li>Erişim kontrolleri ve yetkilendirme mekanizmaları</li>
                    <li>Düzenli güvenlik denetimleri </li>
                    <li>Güvenlik duvarı (WAF) </li>
                    <li>Personel eğitimi ve gizlilik taahhütleri</li>
                  </ul>
                  <p className="mt-3 text-white/80">
                    Ancak hiçbir elektronik iletim veya depolama yöntemi tamamen
                    güvenli değildir. Şirket, en yüksek güvenlik standartlarını
                    uygulamak için makul tüm çabayı göstermekle birlikte, mutlak
                    güvenlik taahhüdünde bulunmamaktadır.
                  </p>
                  <p className="mt-3 text-white/80">
                    Şirket, kişisel verileri etkileyen bir güvenlik ihlali
                    tespit ettiğinde, KVKK ve ilgili mevzuat uyarınca gerekli
                    bildirimleri yapar ve etkilenen kullanıcıları makul sürede
                    bilgilendirir.
                  </p>
                </section>

                <hr className="my-8 border-white/10" />

                {/* Your Rights */}
                <section id="your-rights" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold">8. Haklarınız</h2>
                  <p className="mt-4 text-white/80">
                    KVKK'nın 11. maddesi uyarınca, veri sahibi olarak aşağıdaki
                    haklara sahipsiniz:
                  </p>
                  <ol type="a" className="mt-3 list-disc pl-6 space-y-2 text-white/80">
                    <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
                    <li>
                      Kişisel verileriniz işlenmişse buna ilişkin bilgi talep
                      etme
                    </li>
                    <li>
                      Kişisel verilerinizin işlenme amacını ve bunların amacına
                      uygun kullanılıp kullanılmadığını öğrenme
                    </li>
                    <li>
                      Yurt içinde veya yurt dışında kişisel verilerinizin
                      aktarıldığı üçüncü kişileri bilme
                    </li>
                    <li>
                      Kişisel verilerinizin eksik veya yanlış işlenmiş olması
                      halinde bunların düzeltilmesini isteme
                    </li>
                    <li>
                      KVKK'nın 7. maddesinde öngörülen şartlar çerçevesinde
                      kişisel verilerinizin silinmesini veya yok edilmesini
                      isteme
                    </li>
                    <li>
                      Bu kapsamda yapılan işlemlerin, kişisel verilerinizin
                      aktarıldığı üçüncü kişilere bildirilmesini isteme
                    </li>
                    <li>
                      İşlenen verilerinizin münhasıran otomatik sistemler
                      vasıtasıyla analiz edilmesi suretiyle aleyhinize bir
                      sonucun ortaya çıkmasına itiraz etme
                    </li>
                    <li>
                      Kişisel verilerinizin kanuna aykırı olarak işlenmesi
                      sebebiyle zarara uğramanız halinde zararın giderilmesini
                      talep etme
                    </li>
                  </ol>
                  <p className="mt-4 text-white/80">
                    Açık rızanıza dayanan veri işleme faaliyetleri için dilediğiniz zaman rızanızı geri çekme hakkına sahipsiniz. Rızanızın geri çekilmesi, geri çekilmeden önce gerçekleştirilen işlemlerin hukuka uygunluğunu etkilemez.
                  </p>
                  <p className="mt-4 text-white/80">
                    Bu haklarınızı kullanmak için info@enocsi.com adresine başvurabilirsiniz. Başvurularınız en geç otuz (30) gün içinde sonuçlandırılır. İşlemin ayrıca bir maliyet gerektirmesi halinde, Kişisel Verileri Koruma Kurulu tarafından belirlenen tarife uygulanabilir.
                  </p>
                </section>

                <hr className="my-8 border-white/10" />

                {/* Children's Privacy */}
                <section id="children" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold">
                    9. Çocukların Gizliliği
                  </h2>
                  <p className="mt-4 text-white/80">
                    Platform, 18 yaşını doldurmamış kişilere yönelik değildir. Şirket, 18 yaş altındaki çocuklardan bilerek kişisel veri toplamaz.

                  </p>
                  <p className="mt-4 text-white/80">
                    Şirketin bilgisi dışında 18 yaş altındaki bir kişiye ait veri toplandığının tespit edilmesi veya ebeveyn/vasi tarafından bildirilmesi halinde, ilgili kişisel veriler gecikmeksizin silinir. Bu durumda info@enocsi.com adresi üzerinden Şirketle iletişime geçilebilir.

                  </p>
                </section>

                <hr className="my-8 border-white/10" />

                {/* Third-Party Links */}
                <section id="third-party" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold">
                   10. Üçüncü Taraf Platformlara Yönlendirme ve Sorumluluk Reddi
                  </h2>
                  <p className="mt-4 text-white/80">
                   Hizmetlerimiz zaman zaman üçüncü taraflara ait web sitelerine, uygulamalara veya hizmetlere bağlantılar içerebilir. Bu bağlantılar yalnızca kullanıcıya kolaylık sağlamak amacıyla sunulmaktadır. Üçüncü taraf platformlar, Şirketimizden tamamen bağımsız olarak faaliyet gösterir ve kendi gizlilik politikalarına tabidir. Bu nedenle, bu platformlarda toplanan, saklanan veya işlenen kişisel veriler üzerinde Şirketimizin herhangi bir kontrolü veya sorumluluğu bulunmamaktadır. Kullanıcıların, yönlendirildikleri platformların gizlilik politikalarını incelemeleri tavsiye edilir.

                  </p>
                </section>

                <hr className="my-8 border-white/10" />

                {/* Changes */}
                <section id="changes" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold">11. Politika Değişiklikleri</h2>
                  <p className="mt-4 text-white/80">
                    Bu Gizlilik Politikası zaman zaman güncellenebilir. Güncellemeler web sitemizde yayımlanır ve son güncelleme tarihi belirtilir. Önemli değişiklikler olması halinde, kullanıcılar e-posta veya sistem içi bildirim yoluyla bilgilendirilir.

                  </p>
                </section>


                {/* Governing Language */}
                {/* <section id="language" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold">
                    13. Governing Language
                  </h2>
                  <p className="mt-4 text-white/80">
                    This Privacy Policy has been prepared in Turkish and
                    translated into English for informational purposes only. In
                    the event of any discrepancy, ambiguity, or inconsistency
                    between the Turkish and English versions, the Turkish
                    version shall prevail and be deemed authoritative.
                  </p>
                </section> */}

                <hr className="my-8 border-white/10" />

                {/* Contact */}
                <section id="contact" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Mail className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold">12. Biz Kimiz</h2>
                  </div>
                  <div className="mt-4 text-white/80 space-y-2">
                    <p>
                      ENOCSI, KVKK ve ilgili düzenlemeler kapsamında “Veri Sorumlusu” sıfatını haiz olup, tarafımıza aşağıda yer verilen iletişim bilgileri aracılığıyla ulaşmanız mümkündür.

                    </p>
                    <p>
                      <strong>Adres:</strong> ENOCSI YAZILIM TEKNOLOJİLERİ ANONİM ŞİRKETİ,, Fenerbahçe Mah. İğrip Sok. No:13 İç Kapı No:1, Kadıköy 34726 İstanbul, Türkiye.

                    </p>
                    <p>
                      <strong>İletişim:</strong>{" "}
                      <a
                        href="mailto:info@enocsi.com"
                        className="underline decoration-purple-500/60 underline-offset-4 hover:decoration-purple-500"
                      >
                        info@enocsi.com
                      </a>{" "}
                      (KVKK md.11 başvuruları için)
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link href="mailto:info@enocsi.com">
                      <Button
                        variant="outline"
                        rightIcon={<ArrowRight className="h-4 w-4" />}
                      >
                        Contact Us
                      </Button>
                    </Link>
                  </div>
                </section>
              </CardContent>
            )}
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
                      {language === "en" ? item.label.en : item.label.tr}
                    </a>
                  ))}
                </nav>

                <div className="mt-6 space-y-2">
                  <Link
                    href="/cookie-policy"
                    className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white"
                  >
                    Read Cookie Policy
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <br />
                  <Link
                    href="/terms-of-use"
                    className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white"
                  >
                    Read Terms of Use
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <SiteFooter container={false} />
    </>
  );
}
