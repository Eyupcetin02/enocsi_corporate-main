"use client";

import Link from "next/link";
import { Card, CardContent } from "#/packages/ui/src/components/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "#/packages/ui/src/components/tabs";
import {
  FileText,
  Lock,
  ArrowRight,
  BadgeCheck,
  AlertTriangle,
  Shield,
  Database,
  Users,
  BookA,
} from "#/packages/ui/src/components/icons";
import SiteFooter from "../@footer/default";
import { useState } from "react";
import { Button } from "#/packages/ui/src/components/button";

export default function Page() {
  const updatedAtEn = "Last Updated: November 15, 2025";

  const updateAtTr = "Son Güncelleme: 15 Kasım 2025";

  const explanationEn =
    "This Terms of Use and Service Agreement ('Agreement') is concluded electronically between ENOCSI YAZILIM TEKNOLOJİLERİ ANONİM ŞİRKETİ and platform users, and regulates the rights and obligations of the parties.";

  const explanationTr =
    "İşbu Kullanım Şartları ve Hizmet Sözleşmesi ('Sözleşme'), ENOCSI YAZILIM TEKNOLOJİLERİ ANONİM ŞİRKETİ ile platform kullanıcıları arasında elektronik ortamda akdedilmiş olup, tarafların hak ve yükümlülüklerini düzenlemektedir.";

  const [language, setLanguage] = useState("en");

  const toc = [
    {
      id: "subject",
      label: {
        en: "Subject and Scope",
        tr: "Konu ve Kapsam",
      },
    },
    {
      id: "service",
      label: {
        en: "Service Description",
        tr: "Hizmet Tanımı",
      },
    },
    {
      id: "registration",
      label: {
        en: "User Registration",
        tr: "Kullanıcı Kaydı",
      },
    },
    {
      id: "content",
      label: {
        en: "Content & IP",
        tr: "İçerik ve Fikri Mülkiyet",
      },
    },
    {
      id: "acceptable-use",
      label: {
        en: "Acceptable Use",
        tr: "Kabul Edilebilir Kullanım",
      },
    },
    {
      id: "data-privacy",
      label: {
        en: "Data Privacy",
        tr: "Veri Gizliliği",
      },
    },
    {
      id: "confidentiality",
      label: {
        en: "Confidentiality",
        tr: "Gizlilik",
      },
    },
    {
      id: "payment",
      label: {
        en: "Payment",
        tr: "Ödeme",
      },
    },
    {
      id: "support",
      label: {
        en: "Support",
        tr: "Destek",
      },
    },
    {
      id: "liability",
      label: {
        en: "Liability",
        tr: "Sorumluluk",
      },
    },
    {
      id: "force-majeure",
      label: {
        en: "Force Majeure",
        tr: "Mücbir Sebep",
      },
    },
    {
      id: "termination",
      label: {
        en: "Suspension & Termination",
        tr: "Askıya Alma ve Fesih",
      },
    },
    {
      id: "assignment",
      label: {
        en: "Assignment",
        tr: "Devir",
      },
    },
    {
      id: "dispute-resolution",
      label: {
        en: "Dispute Resolution",
        tr: "Uyuşmazlıkların Çözümü",
      },
    },
    {
      id: "general-provisions",
      label: {
        en: "General Provisions",
        tr: "Genel Hükümler",
      },
    },
    {
      id: "approval-and-acceptance",
      label: {
        en: "Approval and Acceptance",
        tr: "Onay ve Kabul",
      },
    },

    {
      id: "contact",
      label: {
        en: "Contact",
        tr: "İletişim",
      },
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
              {language === "en" ? "Terms of Use" : "Kullanım Şartları"}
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
            </div>
          </div>
        </div>
      </section>

      {/* Body */}

      <section className="bg-radial-[at_50%_0] from-accent/10 to-transparent to-40% bg-no-repeat">
        <div className="container mx-auto grid grid-cols-1 gap-8 px-4 pb-20 lg:grid-cols-[1fr_300px] ">
          {/* Main content */}

          <Card className="!border-accent/15 bg-gradient-to-tl from-[rgba(0,212,255,0.06)] to-[rgba(168,85,247,0.06)] backdrop-blur-xl relative">
            <div className="absolute right-5 z-30 top-5 flex gap-4">
              <Button onClick={() => setLanguage("en")}>English</Button>
              <Button onClick={() => setLanguage("tr")}>Turkish</Button>
            </div>
            {language === "en" ? (
              <CardContent>
                {/** PARTIES AND DEFINITIONS */}

                <section id="parties-and-definitions" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <BookA className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold text-white">
                      PARTIES AND DEFINITIONS
                    </h2>
                  </div>

                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      ENOCSI YAZILIM TEKNOLOJİLERİ ANONİM ŞİRKETİ ("Company" or
                      "ENOCSI"), with MERSIS number [335094864100001], tax
                      identification number 3350948641, located at Fenerbahçe
                      Mah. İğrip Sk. No:13 İç Kapı No:1 Kadıköy / Istanbul PC:
                      34744, constitutes one party.
                    </p>

                    <p>
                      The natural or legal person ("User") who purchases or
                      creates a trial membership for the SaaS-based Software
                      Composition Analysis application ("Platform") accessed
                      through the website ("Site") located at www.enocsi.com
                      constitutes the other party.
                    </p>

                    <p>
                      Within the scope of this Agreement, the terms "Content" or
                      "Customer Data" may be used depending on context; both
                      terms refer to data and materials provided to the Platform
                      by the User.
                    </p>

                    <p>
                      The Agreement shall enter into force upon electronic
                      acceptance by the User and shall remain in effect until
                      terminated in accordance with the procedures specified in
                      the Agreement by the parties.
                    </p>
                    <p>
                      <strong>
                        The terms used in this Agreement have the following
                        meanings:
                      </strong>
                    </p>
                    <p>
                      <strong>Site</strong> refers to the website located at
                      www.enocsi.com.
                    </p>
                    <p>
                      <strong>Platform</strong> refers to the SaaS-based
                      Software Composition Analysis service accessed through the
                      Site and provided by ENOCSI. The Platform includes an
                      analysis service that analyzes open-source dependencies
                      used in software projects, scans for security
                      vulnerabilities related to these components, and reports
                      risk levels by identifying license types.
                    </p>
                    <p>
                      <strong>Customer Data</strong> refers to all data and
                      materials provided to the Platform by the User. This scope
                      includes: transmission to the Platform of package,
                      dependency, license, and version information obtained
                      through CLI run in the User's own environment; manual
                      upload to the Platform of command outputs obtained from
                      the User's own systems (e.g., dpkg-query lists); as well
                      as tool, service, or software component information
                      declared by the User on the Platform (e.g., "redis:7.4").
                    </p>
                    <p>
                      <strong>API</strong> refers to the application programming
                      interface that provides programmatic access to the
                      Platform; <strong>API Token</strong> refers to the
                      authentication key used for this access.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Subject and Scope */}
                <section id="subject" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Shield className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold text-white">
                      Subject and Scope of the Agreement
                    </h2>
                  </div>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      This Agreement is valid for all products and services
                      within the scope of the subscription purchased or created
                      free of charge by the User. This Agreement has been
                      prepared to determine the conditions and terms regarding
                      the User's use of the Platform and Customer Data, as well
                      as the mutual rights and obligations of the parties.
                    </p>
                    <p>
                      Information, usage conditions, rules, and terms related to
                      the Platform (collectively "<strong>Terms of Use</strong>
                      ") are published on the relevant Platform, and the Terms
                      of Use are an annex and integral part of this Agreement.
                      By continuing to use the Platform, the User agrees to
                      comply with said Terms of Use and that they shall enter
                      into force upon publication. Procedures and notifications
                      regarding changes to be made in the Terms of Use are
                      subject to the principles set forth in the section titled
                      "Assignment and Amendments" of this Agreement.
                    </p>
                    <p>
                      The User acknowledges that the features, usage limits, and
                      restrictions related to the selected subscription plan are
                      specified in the plan descriptions published on the
                      Platform and/or in the Terms of Use, that these documents
                      are annexes to this Agreement, and agrees to act
                      accordingly.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Service Description */}
                <section id="service" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    Service Description and Features
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      The Company provides the User with cloud-based Software
                      Composition Analysis service accessible via the internet.
                      The Platform analyzes open-source components and
                      dependencies used in software projects; attempts to detect
                      known security vulnerabilities related to these components
                      through publicly available databases or licensed data
                      sources; determines license types; technically reports
                      risk levels; analyzes package and version information at
                      container image and server level; and may offer SBOM
                      (Software Bill of Materials) generation, vulnerability and
                      license risk reports, visualization, external system
                      integrations, and when necessary, AI-assisted explanation
                      and recommendation features.
                    </p>
                    <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-4">
                      <p className="font-semibold text-amber-400 mb-2">
                        Important Notice:
                      </p>
                      <p>
                        The service is provided "<strong>AS IS</strong>" and "
                        <strong>AS AVAILABLE</strong>". The Company does not
                        warrant that the service will be uninterrupted,
                        error-free, and secure; that scan results are 100%
                        accurate; that all security vulnerabilities will be
                        detected completely; or that the Platform will always
                        meet the User's specific expectations. The Company
                        provides no guarantee regarding the functionality and
                        accessibility of systems providing access to the
                        Platform. The User acknowledges that access may be
                        restricted or interrupted from time to time.
                      </p>
                    </div>
                    <p>
                      For paid plans, the Company aims to provide the Platform's
                      monthly uptime at 99.5% level within technical and
                      operational capabilities. This rate is only a target and
                      does not constitute a binding SLA (Service Level
                      Agreement) by itself; if concrete SLA commitments exist,
                      they are valid only to the extent explicitly regulated in
                      separately signed written agreements or relevant plan
                      documents. For free plans, the service is provided on a
                      "best effort" basis and no SLA guarantee is given. Force
                      majeure events, DDoS and similar cyber attacks, internet
                      infrastructure problems, and third-party infrastructure
                      outages are excluded from SLA calculations.
                    </p>
                    <p>
                      The detection of license types and reporting of risk
                      levels <strong>does not constitute legal advice</strong>{" "}
                      or binding legal opinion; the Company does not provide
                      legal advice in this regard. The User should make
                      necessary evaluations regarding license compliance,
                      intellectual property rights, and contractual obligations
                      with their own legal advisors and should not use Platform
                      outputs alone as the sole decision-making factor.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* User Registration */}
                <section id="registration" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold text-white">
                      User Registration and Account Management
                    </h2>
                  </div>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      The User acknowledges that to benefit from the Platform,
                      they must provide the information requested by the Company
                      completely, accurately, and up-to-date and approve this
                      Agreement. In case of any change in the information
                      provided during registration, the User shall immediately
                      update such information. The Company cannot be held
                      responsible for inability to access the Platform or
                      benefit from services due to incomplete, inaccurate, or
                      outdated information.
                    </p>
                    <p>
                      The User represents and warrants that they have reached{" "}
                      <strong>eighteen (18) years of age</strong> and have the
                      legal capacity required to enter into this Agreement. If
                      the User accesses the Platform on behalf of a business,
                      institution, or organization, the User acknowledges and
                      represents that they have the authority to represent and
                      bind such entity. In this case, the rights and obligations
                      arising from the Agreement shall belong to the relevant
                      entity.
                    </p>
                    <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                      <p>
                        Only one corporate account may be created on the
                        Platform for each domain name; multiple corporate
                        accounts cannot be opened with the same domain name, or
                        a previously suspended/terminated domain account cannot
                        be re-registered as a new account. The Company reserves
                        the right to refuse account creation, limit new account
                        creation for certain domain names, or request additional
                        information and documents without being obligated to
                        provide any justification, within the framework of
                        applicable legislation, internal policies, and risk
                        assessments.
                      </p>
                    </div>
                    <p>
                      The User accesses the Platform using authentication
                      methods supported by the Company (such as email and
                      password) and/or API Token. The User is exclusively
                      responsible for the confidentiality and security of
                      passwords and API Tokens. Any transaction performed
                      through the Platform using these credentials shall be
                      deemed to have been performed by the User or with their
                      authorization, unless proven otherwise. The User is
                      obligated to immediately notify the Company upon learning
                      of unauthorized use or disclosure of account information
                      or API Tokens.
                    </p>
                    <p>
                      The User may authorize third parties ("Authorized Users")
                      to use the Platform and create user profiles for them,
                      limited to the number of users determined in the
                      subscription plan. The User acknowledges that all
                      transactions performed through their own profile or
                      through Authorized Users are deemed to have been performed
                      by them or within the scope of their authorization, unless
                      proven otherwise, and is exclusively responsible for the
                      consequences arising from these transactions.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Content & IP */}
                <section id="content" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Database className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold text-white">
                      Content and Intellectual Property Rights
                    </h2>
                  </div>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      All rights over Customer Data transferred to the Platform
                      by the User belong to the User or third parties to whom
                      they are authorized. Any legal, administrative, and
                      criminal liability that may arise from the transfer,
                      processing, and use of Customer Data to the Platform
                      belongs <strong>exclusively to the User</strong>.
                    </p>
                    <p>
                      The User represents and warrants that they have the
                      authority to dispose of Customer Data, that they have the
                      necessary permissions and licenses for such data to be
                      analyzed by the Company, that Customer Data does not
                      violate the intellectual and industrial property rights of
                      third parties, and that it complies with applicable
                      legislation.
                    </p>
                    <p>
                      The User agrees to grant the Company a worldwide,
                      non-exclusive, sublicensable but non-transferable right of
                      use (license) for Customer Data, limited to the purposes
                      of:
                    </p>
                    <ul className="list-disc space-y-2 pl-6">
                      <li>
                        Providing, hosting, and improving Platform services
                      </li>
                      <li>
                        Backup, troubleshooting, and performance monitoring
                      </li>
                      <li>Ensuring security</li>
                      <li>Producing anonymized or statistical outputs</li>
                    </ul>
                    <p>
                      This license is limited to the term of the Agreement;
                      however, retention of Customer Data may continue after the
                      Agreement terminates to the extent necessary for dispute
                      resolution, fulfillment of legal obligations, and backup
                      periods.
                    </p>
                    <p>
                      The Company may sublicense Customer Data to third-party
                      service providers offering infrastructure, hosting,
                      backup, security, logging, and monitoring services,
                      provided that it remains limited to the purposes specified
                      above. The Company is obligated to ensure that these third
                      parties provide at least the same level of protection for
                      the security and confidentiality of Customer Data as
                      provided in this Agreement.
                    </p>
                    <p>
                      Intellectual property rights over anonymized data,
                      aggregated statistics, risk scores, and similar derived
                      outputs produced using Customer Data belong to the
                      Company. The Company may freely use such data indefinitely
                      in a manner that does not allow identification of any User
                      or natural person, for the purpose of developing its own
                      products and services and creating statistical reports.
                      The User may reject the use of Customer Data for these
                      purposes by submitting a written request.
                    </p>
                    <p>
                      The Company cannot be held responsible for any loss or
                      damage that may arise due to Customer Data or the use of
                      Customer Data. The legality, accuracy, and currency of
                      Customer Data are exclusively the User's responsibility.
                      Analysis results, vulnerability reports, and license
                      determinations produced by the Platform are for
                      informational purposes; the interpretation and
                      implementation of these outputs are subject to the User's
                      own evaluation.
                    </p>
                    <p>
                      While the Company takes reasonable technical and
                      administrative measures to prevent data loss, it does not
                      guarantee that Customer Data will never be lost or
                      corrupted. The Company cannot be held responsible for
                      damages arising from Customer Data loss, except in cases
                      of its own intent or gross negligence.
                    </p>
                    <p>
                      All software, interface, text, graphics, design,
                      algorithms, databases, trademarks, logos, and
                      documentation provided by the Company within the scope of
                      the Platform, excluding Customer Data, belong to the
                      Company or the group of companies to which the Company
                      belongs and are protected under Law No. 5846 on
                      Intellectual and Artistic Works and Law No. 6769 on
                      Industrial Property.
                    </p>
                    <p>
                      The User is granted a worldwide, royalty-free,
                      non-transferable, and non-exclusive right of use (license)
                      to use the Platform within the scope of their subscription
                      and selected plan. This license also covers use by
                      Authorized Users. Except for cases expressly provided for
                      in this Agreement, no interpretation may be made that any
                      right or interest related to the Platform has been
                      transferred to the User.
                    </p>
                    <p>
                      The User has no right to copy, modify, reproduce, reverse
                      engineer, decompile, attempt to access source code, or
                      attempt any of these with respect to the Platform or any
                      part of the Platform, except in mandatory cases permitted
                      by applicable legislation. Copying, modifying,
                      republishing, framing, or commercial use of materials,
                      pages, or interfaces on the Platform, excluding Customer
                      Data, without the Company's express written permission is
                      prohibited. The User may not use the Company's trade name,
                      trademark, logo, or domain name in any way without the
                      Company's prior written permission; nor may they link or
                      engage in similar uses in a manner that creates an
                      impression of relationship, sponsorship, or authorization
                      with the Company.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Acceptable Use */}
                <section id="acceptable-use" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <AlertTriangle className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold text-white">
                      Acceptable Use Policy
                    </h2>
                  </div>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      The User agrees to use the Platform only for lawful
                      activities and to comply with this Agreement, applicable
                      legislation, and other terms and conditions related to the
                      Platform.
                    </p>
                    <p className="font-semibold text-white">
                      The User shall not:
                    </p>
                    <ul className="list-disc space-y-2 pl-6">
                      <li>
                        Engage in activities that endanger the security and
                        integrity of the Platform and computer and network
                        systems of the Company or third parties
                      </li>
                      <li>
                        Use the Platform in a manner that impedes its
                        functionality or prevents other users from benefiting
                      </li>
                      <li>
                        Gain unauthorized access to the Platform or connected
                        systems
                      </li>
                      <li>Upload malicious files or illegal materials</li>
                      <li>
                        Upload misleading, fake, or intentionally erroneous
                        Customer Data
                      </li>
                      <li>
                        Use the Platform with automated tools in a manner that
                        overloads it (scraping, bots, etc.)
                      </li>
                      <li>
                        Modify, copy, or reverse engineer Platform software
                      </li>
                    </ul>
                    <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                      <p>
                        In case of violation of this section, the Company
                        reserves the right to{" "}
                        <strong>
                          suspend the User's access without prior notice
                        </strong>{" "}
                        or <strong>terminate the Agreement immediately</strong>.
                      </p>
                    </div>
                    <p>
                      In case of violation of this section, the Company reserves
                      the right to suspend the User's access without prior
                      notice or terminate the Agreement immediately.
                    </p>
                    <p>
                      When using the Platform, the User shall comply with Law
                      No. 5651 on Regulation of Publications on the Internet,
                      Law No. 6698 on Personal Data Protection, Law No. 5846 on
                      Intellectual and Artistic Works, and other applicable
                      legislation provisions. Copyright infringement, sending
                      spam, unauthorized use of others' accounts, or using the
                      Platform for the purpose of developing a competing product
                      is prohibited.
                    </p>
                    <p>
                      Platform usage may be subject to restrictions including
                      monthly transaction and storage volumes to be determined
                      by the Company. Relevant restrictions are specified within
                      the Platform. API usage is subject to rate limit rules;
                      access may be temporarily restricted when excessive usage
                      is detected.
                    </p>
                    <p>
                      In case the User acts contrary to the rules in this
                      section, the Company may: send a warning to the User,
                      temporarily or permanently suspend or close the account,
                      initiate legal proceedings, and notify competent
                      authorities. Persons detecting illegal material may apply
                      to the Company through the communication channels
                      specified on the Company's website.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Data Privacy */}
                <section id="data-privacy" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Lock className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold text-white">
                      Data Processing and Privacy
                    </h2>
                  </div>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      The Company shall process, store, and use personal data
                      shared by the User in accordance with{" "}
                      <strong>
                        Law No. 6698 on Personal Data Protection ("KVKK")
                      </strong>{" "}
                      and related secondary legislation. Detailed information
                      regarding the processing of personal data is contained in
                      the Privacy Policy, and the Privacy Policy is an integral
                      part of this Agreement.
                    </p>
                    <p>
                      With respect to Customer Data uploaded to the Platform and
                      containing personal data, as a rule, the User holds the
                      status of "data controller" and the Company holds the
                      status of "data processor" on behalf of the User. If the
                      User requests to share Customer Data and/or personal data
                      in their account, or if such sharing is necessary for the
                      performance of services within the scope of the Agreement,
                      the Company has the right to share necessary data with
                      business partners and service providers for the purpose of
                      sending invoices, sharing payment information, or
                      providing other requested services. The User acknowledges
                      that they may share Customer Data and personal data in
                      their account with Authorized Users or other recipients
                      within the same organization and that they are personally
                      responsible for such sharing.
                    </p>
                    <p>
                      The User acknowledges and represents that when sharing
                      personal data belonging to third parties with the Company
                      within the scope of the Agreement's performance, they have
                      duly informed the relevant persons under KVKK and obtained
                      their explicit consent where necessary. Any damage and
                      loss (including court costs and attorney fees) that the
                      Company may suffer due to the User's failure to fulfill
                      these obligations shall be compensated by the User.
                    </p>
                    <p className="font-semibold text-white">
                      Personal data processed includes: identity information,
                      contact information, payment and billing information,
                      usage and technical data (IP address, log records,
                      platform usage information), and elements that qualify as
                      personal data within project and analysis data. This data
                      is processed for the purposes of: service provision, user
                      authentication, billing, technical support, platform
                      security, fulfillment of legal obligations, measurement of
                      service quality, and development of the Platform.
                    </p>

                    <p>
                      Personal data is retained for the maximum period
                      stipulated in the relevant legislation or necessary for
                      processing purposes. In this context, payment and billing
                      records are retained for minimum retention periods
                      pursuant to the Tax Procedure Law, Turkish Commercial
                      Code, and related legislation; traffic data and similar
                      log records are retained for periods stipulated in Law No.
                      5651 and related secondary legislation; after these
                      periods expire, personal data is deleted, destroyed, or
                      anonymized. The Company takes appropriate technical and
                      administrative measures, taking into account current
                      technical capabilities and cost factors, to prevent
                      unlawful processing and access to personal data pursuant
                      to Article 12 of KVKK.
                    </p>
                    <p>
                      Personal data may be transferred to cloud infrastructure
                      providers, payment institutions, financial institutions,
                      information technology service providers, legal and
                      financial advisors, and legal authorities, limited to the
                      extent required by the service and purposes. International
                      transfer of personal data is carried out in accordance
                      with Article 9 of KVKK and is notified to the User or
                      relevant persons to the extent necessary. Relevant persons
                      have the rights under Article 11 of KVKK to learn whether
                      their personal data is processed, request information,
                      learn the purpose of processing and whether it is used
                      accordingly, request correction or deletion, object to
                      processing activities, and claim compensation if they
                      suffer damage. Applications in this regard are submitted
                      to the Company through the application channels specified
                      on the Company's website, and applications are responded
                      to within thirty days at the latest.
                    </p>
                    <p>
                      The Company may share information belonging to the User
                      and the User's customers with competent authorities in
                      case of a duly submitted request from competent
                      authorities pursuant to applicable legislation. Apart from
                      this, information belonging to the User may be used for
                      security, statistical evaluations, and service development
                      purposes; the Company uses this data by anonymizing or
                      aggregating it as much as possible and may dispose of
                      anonymized data on its own behalf.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Confidentiality */}
                <section id="confidentiality" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    Confidentiality Obligation
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      The Company and the User agree and undertake, subject to
                      the legislation of the Republic of Turkey, to keep
                      confidential all commercial, financial, technical,
                      operational information belonging to the other party
                      learned due to the establishment and implementation of the
                      Agreement, as well as information related to the services
                      subject to the Agreement ("Confidential Information"), and
                      not to disclose them directly or indirectly to any third
                      person or organization.
                    </p>
                    <p>
                      The parties shall not use, distribute, or transfer
                      Confidential Information to third parties for purposes
                      other than the performance of the Agreement and shall take
                      necessary measures to ensure that their employees, group
                      companies, and service providers also comply with this
                      confidentiality obligation. Confidential Information
                      includes: products, technology, software, procedures,
                      programs, financial information, pricing, customer and
                      supplier lists, business plans, security and architecture
                      information, and similar information communicated by the
                      parties to each other.
                    </p>
                    <p className="font-semibold text-white">
                      The following information is not considered Confidential
                      Information:
                    </p>
                    <ul className="list-disc space-y-2 pl-6">
                      <li>
                        Information that is publicly available at the time of
                        disclosure or becomes publicly available thereafter
                        without breach of this Agreement
                      </li>
                      <li>
                        Information known by the receiving party before
                        obtaining it from the disclosing party and provable by
                        written records
                      </li>
                      <li>
                        Information obtained from third parties without breach
                        of confidentiality obligation
                      </li>
                      <li>
                        Information independently developed by the receiving
                        party without reference to Confidential Information
                      </li>
                    </ul>
                    <p>
                      If either party is compelled to disclose Confidential
                      Information within the framework of duly submitted
                      requests and decisions from competent authorities pursuant
                      to applicable legislation, it shall promptly notify the
                      other party to the extent legally possible and disclose
                      only within the required scope.
                    </p>
                    <p>
                      Upon termination of the Agreement, upon request, each
                      party shall return or destroy Confidential Information
                      belonging to the other party; however, records kept within
                      the scope of legal retention obligations are excluded from
                      this provision.
                    </p>
                    <p>
                      Even in case of termination of the Agreement for any
                      reason, the parties' confidentiality obligations under
                      this section shall remain in effect for three (3) years
                      from the date of termination. In case of breach of
                      confidentiality rules, the breaching party is obligated to
                      compensate the direct damages suffered by the other party
                      for this reason; the parties' rights and obligations
                      arising from KVKK and other legislation are reserved.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Payment */}
                <section id="payment" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    Subscription and Payment Terms
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      The User benefits from the Platform by making full and
                      complete payment within the framework of the subscription
                      packages and fees announced on the Platform, and the
                      payment conditions and methods specified on the Platform.
                      If a free trial period is offered by the Company, the User
                      may use the Platform free of charge within the relevant
                      scope during this period. At the end of the trial period,
                      if the User has selected a paid package and shared the
                      necessary payment information, the membership converts to
                      paid membership according to the selected package;
                      otherwise, access to the Platform may be restricted or
                      terminated.
                    </p>
                    <p>
                      Fees, payment conditions, and effective dates related to
                      the Platform are announced on the Platform. The User may
                      upgrade or downgrade their membership package, and these
                      requests take effect at the end of the relevant membership
                      period unless otherwise agreed by the Company. Changes in
                      fees and payment conditions during the membership period
                      shall not apply to the current subscription until the
                      current membership period ends; new fees and conditions
                      shall become effective with the beginning of the next
                      renewal period of the relevant membership package.
                    </p>
                    <p>
                      No refund shall be made for unused periods, including upon
                      termination of membership for any reason, including
                      expiration of the membership period. The Company is free
                      to charge or not charge for any service within the
                      Platform and has the right to charge for a currently free
                      service by notifying the User within a reasonable time.
                    </p>
                    <p>
                      The Company reserves the right to change sales prices and
                      fees for membership packages at any time. Changes enter
                      into force from the date of publication on the website or
                      Platform; however, for existing memberships, unless
                      otherwise expressly stated, they apply on the first
                      renewal date following the expiration of the relevant
                      subscription period. Unless otherwise requested by the
                      User at least fourteen days before the end of the relevant
                      period, paid memberships are automatically renewed at the
                      end of each period within the scope of the selected
                      package.
                    </p>
                    <p>
                      For prepaid service purchases, the User pays the
                      subscription fee in advance and the invoice related to the
                      service is issued within the periods stipulated in the
                      applicable legislation regarding service provision and
                      shared electronically with the User. The User is
                      responsible for payment of all taxes, duties, charges, and
                      similar financial obligations related to the relevant
                      fees.
                    </p>
                    <p>
                      For services configured as post-paid, the invoice related
                      to the service is issued within the maximum periods
                      stipulated in the legislation for the relevant service
                      period, and the amount on the invoice is paid by the due
                      date specified on the invoice. Unless otherwise agreed,
                      the Company allows at least fifteen (15) days payment
                      period on invoices for post-paid services.
                    </p>
                    <p>
                      Limited information regarding the payment instrument may
                      be stored in the Company's systems and/or with a
                      third-party payment service provider to perform
                      transactions related to the User's membership. Credit card
                      information is processed by a PCI-DSS compliant
                      third-party payment service provider; the Company does not
                      store card numbers and similar sensitive payment data in
                      its own systems.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Support */}
                <section id="support" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    Technical Support and Communication
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      In case of technical problems related to the Platform, the
                      User shall first make reasonable efforts to identify and
                      diagnose the problem; if the need for technical support
                      continues, they shall contact the Company through the
                      Platform or other communication channels designated by the
                      Company. Necessary technical support shall be provided
                      through appropriate channels, within the Company's
                      capabilities and service scope.
                    </p>
                    <p>
                      If communication tools are provided through the Platform,
                      the User shall use these tools only for purposes compliant
                      with law and the Agreement. Communication tools may not be
                      used for product sales, spam, malicious software or file
                      transmission, or sharing illegal materials. While the
                      Company has no obligation to continuously monitor the
                      content of communications made through the Platform, it
                      reserves the right to review, restrict, delete
                      communications it deems unlawful or contrary to the
                      Agreement, suspend use of relevant accounts, and remove
                      communication tools entirely at any time.
                    </p>
                    <p>
                      Communication with the User shall be established through
                      the email address provided during registration and/or
                      notification channels provided through the Platform. Email
                      and in-Platform notifications are accepted as a legally
                      valid form of written communication and notifications. It
                      is the User's responsibility to keep the email address and
                      other contact information up to date, as well as to
                      regularly check the Platform and notification areas.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Liability */}
                <section id="liability" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Shield className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold text-white">
                      Liability Limitations
                    </h2>
                  </div>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                      <p>
                        Software and materials within the scope of the Platform
                        are provided "as is" and the Company has no commitment
                        or guarantee regarding their accuracy, completeness,
                        currency, or fitness for a particular purpose. The
                        Company does not warrant that the Platform will operate
                        uninterrupted and error-free or be accessible 24/7.
                      </p>
                    </div>
                    <p>
                      Links to third-party websites outside the Company's
                      control may be provided through the Platform; these links
                      do not constitute any representation or warranty regarding
                      the relevant sites or the information, products, and
                      services they contain. The Company has no responsibility
                      regarding sites, files, services, or products accessed
                      through these links.
                    </p>
                    <p>
                      The User acknowledges that the quality of services
                      provided through the Platform largely depends on the
                      quality of service obtained from the User's internet
                      service provider. The Company cannot be held responsible
                      for internet connection, speed, interruption, and similar
                      problems. Similarly, the Company is not responsible for
                      interruptions, slowdowns, or errors of third-party cloud
                      infrastructure providers, payment systems, or other
                      integrated services.
                    </p>
                    <p>
                      The User is exclusively responsible for Customer Data
                      uploaded to the Platform and all transactions related to
                      Platform usage. The User is personally responsible for the
                      authenticity, accuracy, and legality of Customer Data;
                      agrees to hold the Company harmless against any claim,
                      demand, and application that may be directed at the
                      Company by third parties due to Customer Data or Platform
                      usage, including intellectual property infringements. The
                      User agrees and undertakes to compensate damages incurred
                      by the Company in this regard, including court costs and
                      reasonable attorney fees.
                    </p>

                    <p>
                      The Company is not responsible for any indirect, special,
                      incidental, or punitive damages resulting from Platform
                      usage, including but not limited to loss of profit, loss
                      of reputation, data loss, business interruption,
                      expenditures for procurement of substitute products or
                      services, to the maximum extent permitted by applicable
                      law.
                    </p>
                    <p>
                      The Company's total liability under this Agreement is
                      limited to the total amount actually paid by the User to
                      the Company during the twelve (12) month period preceding
                      the date the relevant damage occurred. Damages arising
                      from the Company's intent or gross negligence and cases
                      where limitation of liability is not possible under
                      applicable legislation are excluded from this limitation.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Force Majeure */}
                <section id="force-majeure" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    Force Majeure
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      Natural disasters (earthquakes, floods, fires, etc.), war,
                      civil unrest, acts of terrorism, epidemics, strikes and
                      lockouts, general power outages, widespread internet
                      infrastructure outages, third-party cloud provider
                      outages, large-scale DDoS attacks and other cyber attacks,
                      and similar events occurring beyond the reasonable control
                      of the parties, unforeseeable or impossible to prevent
                      with reasonable measures even if foreseen, are considered
                      force majeure. Payment difficulty or impossibility of
                      fulfilling debt by one of the parties solely due to
                      financial reasons is not accepted as force majeure.
                    </p>
                    <p>
                      During force majeure, performance obligations directly
                      affected by force majeure are suspended and delays in
                      performance are not considered default. The party affected
                      by force majeure shall notify the other party in writing
                      within the shortest reasonable time and provide updates at
                      reasonable intervals regarding developments. Upon
                      cessation of the force majeure situation, the parties
                      shall continue to perform their suspended obligations.
                      Force majeure does not eliminate payment debts that have
                      arisen and become due from either party's obligations.
                    </p>
                    <p>
                      If the force majeure situation continues uninterrupted for
                      more than thirty (30) days and this situation
                      significantly affects the performance of the Agreement,
                      either party may terminate the Agreement by giving written
                      notice to the other party without any penalty or
                      compensation obligation. Payment obligations that have
                      arisen and become due until the termination date are
                      reserved.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Termination */}
                <section id="termination" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    Term and Termination of the Agreement
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      The Agreement enters into force upon the User's electronic
                      approval on the Platform and remains in effect until
                      terminated by either party in accordance with the
                      procedures specified in this section.
                    </p>
                    <p>
                      Either party may terminate the Agreement at any time
                      without stating any reason and without paying compensation
                      by giving written notice to the other party at least
                      fourteen (14) days in advance via registered email
                      address. In this case, the termination notice takes effect
                      at the end of the current subscription period unless
                      otherwise expressly agreed in writing; termination does
                      not eliminate the User's previously accrued payment
                      obligations for that period and no fee refund is made for
                      unused periods.
                    </p>
                    <p>
                      If one of the parties fails to fully and properly fulfill
                      its obligations arising from the Agreement and the breach
                      is not remedied within a reasonable time (in any case at
                      least fifteen (15) days) from the notification, despite
                      written notice by the other party, the Agreement may be
                      terminated for just cause by the notifying party. If the
                      breach is committed by the User, the Company, in addition
                      to the right of termination, has the right to immediately
                      suspend the User's account and access to the Platform
                      until the breach is remedied.
                    </p>
                    {/* <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                    <p className="font-semibold text-red-400 mb-2">
                      Immediate Termination:
                    </p>
                    <p>
                      In cases where the User violates applicable legislation,
                      engages in actions prohibited in this Agreement, fails to
                      fulfill payment obligations for at least fifteen (15) days
                      from the due date, misuses in a manner that endangers the
                      security of the account or Platform, or makes false or
                      inaccurate statements, the Company may immediately
                      terminate the Agreement for just cause and suspend or
                      close the User's account without allowing any notice
                      period.
                    </p>
                  </div> */}
                    <p>
                      In cases where the User violates applicable legislation,
                      engages in actions prohibited in this Agreement, fails to
                      fulfill payment obligations for at least fifteen (15) days
                      from the due date, misuses in a manner that endangers the
                      security of the account or Platform, or makes false or
                      inaccurate statements, the Company may immediately
                      terminate the Agreement for just cause and suspend or
                      close the User's account without allowing any notice
                      period.
                    </p>
                    <p>
                      If the User's account remains inactive for three (3)
                      consecutive months (no login to the Platform and/or no use
                      of any service), the Company may terminate the Agreement
                      and close the account. Additionally, if provision of
                      service becomes impossible or significantly difficult due
                      to legislation to which the Company or its affiliates are
                      subject, competent authority decisions, or the Company's
                      internal policies and procedures, the Company may suspend
                      the User's account or terminate the Agreement without
                      prior notice.
                    </p>
                    <p>
                      Termination of the Agreement for any reason does not
                      eliminate the rights and obligations of the parties that
                      have arisen until the termination date. Upon termination,
                      the User is responsible for all fees, taxes, duties, and
                      expenses that have arisen until the termination date and
                      loses the right to use the Platform and services. Unless
                      otherwise expressly stated, no refund is made to the User
                      in case of termination of paid memberships.
                    </p>
                    <p>
                      The User may request access to and export of Customer Data
                      in their account on a one-time basis within thirty (30)
                      days from the termination date, in cases where the
                      Agreement is terminated or their membership ends, provided
                      it is not prevented for legal reasons. Upon request,
                      limited access to the account may be granted within
                      technical capabilities to be determined by the Company and
                      for a reasonable period not exceeding forty-eight (48)
                      hours, or data may be provided to the User in a reasonable
                      format.
                    </p>
                    <p>
                      After termination, Customer Data related to the User's
                      account is kept in "pending deletion" status in systems
                      for a minimum of thirty (30) days from the termination
                      date within the framework of the Company's personal data
                      retention and destruction policy; at the end of this
                      period, such data is deleted, destroyed, or anonymized.
                      Data that must be retained within the scope of legal
                      retention obligations (for example, periods stipulated
                      under the Tax Procedure Law for invoice and accounting
                      records, periods stipulated in relevant legislation for
                      traffic data and log records) is excluded from this
                      provision and may continue to be retained for periods
                      stipulated in relevant legislation.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Assignment */}
                <section id="assignment" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    Assignment and Amendments
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      The User may not assign or transfer this Agreement and the
                      rights and obligations arising from the Agreement, in
                      whole or in part, to a third party without the Company's
                      prior written consent. The Company, on the other hand, may
                      transfer this Agreement and the rights and obligations
                      arising from the Agreement to third parties, including its
                      affiliates and group companies, as a result of merger,
                      division, restructuring, business transfer, or similar
                      transactions, or if the service needs to be provided by
                      one of the group companies, by notifying the User within a
                      reasonable time.
                    </p>
                    <p>
                      The Company has the right to change or update this
                      Agreement, its annexes, and Terms of Use at any time.
                      Changes are notified to the User through the Platform
                      and/or electronically (for example, via email). For
                      significant changes, the effective date is announced to
                      the User at least thirty (30) days in advance. Continued
                      use of the Platform after the changes enter into force
                      means that such changes have been accepted by the User.
                    </p>
                    <p>
                      The User has the right to terminate the Agreement until
                      the date significant changes take effect. If the User does
                      not exercise their termination right within this period
                      and continues to use the Platform, they are deemed to have
                      accepted the current version of the Agreement and Terms of
                      Use. The Company ensures that the current Agreement and
                      Terms of Use are always accessible on the Platform; it is
                      the User's responsibility to follow updates and review
                      changes.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Dispute Resolution and Jurisdiction */}
                <section id="dispute-resolution" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    Dispute Resolution and Jurisdiction
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      Turkish law, excluding private international law rules,
                      shall apply in the interpretation of this Agreement and
                      disputes arising from the Agreement. The Agreement is
                      subject to applicable legislation provisions, primarily
                      Turkish Code of Obligations No. 6098, Law No. 6698 on
                      Personal Data Protection, Law No. 5651 on Regulation of
                      Publications on the Internet, and related secondary
                      legislation. If the User has consumer status within the
                      meaning of Law No. 6502 on Consumer Protection, mandatory
                      provisions arising from said Law are reserved.
                    </p>
                    <p>
                      In disputes arising from this Agreement, Istanbul Central
                      (Çağlayan) Courts and Enforcement Offices have exclusive
                      jurisdiction for Users who are not consumers. For Users
                      with consumer status, competent court and consumer
                      arbitration committee provisions stipulated in relevant
                      legislation are reserved.
                    </p>
                    <p>
                      The parties acknowledge and agree that electronic records,
                      system records, commercial books and records, log and
                      computer records kept in the Company's databases and
                      servers shall constitute binding, conclusive, and
                      exclusive evidence within the meaning of Article 193 of
                      Civil Procedure Law No. 6100; this provision is in the
                      nature of an evidence agreement.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* GENERAL PROVISIONS*/}
                <section id="general-provisions" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    General Provisions
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      The invalidity, voidness, or unenforceability of any
                      provision of this Agreement does not affect the validity
                      and effectiveness of the remaining provisions of the
                      Agreement. The Agreement, together with its annexes, is a
                      whole; in case of conflict between the Agreement and its
                      annexes, the provisions in the relevant annex shall apply
                      with priority regarding the matter in dispute.
                    </p>
                    <p>
                      The Company's failure to exercise or delay in exercising
                      any right or authority arising from this Agreement shall
                      not be construed as a waiver of such right and shall not
                      prevent the Company from exercising the same or similar
                      right later.
                    </p>
                    <p>
                      This Agreement does not establish any partnership, joint
                      venture, agency, representation, or employer-employee
                      relationship between the parties; the parties are
                      independent contractors.
                    </p>
                    <p>
                      The User acknowledges that the Company may receive support
                      from third-party software and service providers when
                      providing services under this Agreement and may perform
                      all or part of the service through group companies and/or
                      subcontractors. This does not eliminate the Company's
                      responsibilities to the User arising from this Agreement;
                      the Company continues to be responsible for the acts and
                      omissions of subcontractors and service providers as its
                      own acts and omissions.
                    </p>
                    <p>
                      This Agreement and its annexes constitute the complete and
                      entire agreement between the parties regarding the subject
                      matter and supersede all written or oral understandings
                      made prior to the Agreement. Section headings in the
                      Agreement are placed only for convenience and are not
                      taken into account in interpretation.
                    </p>
                    <p>
                      This Agreement has been prepared in Turkish and translated
                      into English for convenience purposes only. In the event
                      of any discrepancy, ambiguity, or inconsistency between
                      the Turkish and English versions of this Agreement, the
                      Turkish version shall prevail and be deemed authoritative.
                      The User acknowledges that the Turkish version is the
                      original and legally binding text.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/*APPROVAL AND ACCEPTANCE*/}
                <section id="approval-and-acceptance" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    Approval and Acceptance
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      The User represents, accepts, and undertakes that by
                      registering on the Platform or continuing to use the
                      Platform, they have read, understood, and accepted all
                      terms and conditions of this Agreement. The Agreement
                      enters into force upon the User's electronic approval and
                      is binding on the parties.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/*CONTACT*/}
                <section id="contact" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">Contact</h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      The User acknowledges that they can access the Company's
                      current contact information on the Platform and the
                      Company's website. Unless otherwise stated, the Company
                      may be contacted through the following communication
                      channels:
                    </p>
                    <p>
                      <strong>Email:</strong> info@enocsi.com
                    </p>
                    <p>
                      <strong>Address:</strong> Fenerbahçe Mah. İğrip Sk. No: 13
                      İç Kapı No: 1 Kadıköy / Istanbul PC: 34744
                    </p>
                    <p>
                      <strong>Web:</strong>{" "}
                      <Link
                        href="https://www.enocsi.com/"
                        className="underline hover:text-white"
                      >
                        www.enocsi.com
                      </Link>
                    </p>
                  </div>
                </section>
              </CardContent>
            ) : (
              <CardContent>
                {/**parties-and-definitions */}
                <section id="parties-and-definitions" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <BookA className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold text-white">
                      TARAFLAR VE TANIMLAR
                    </h2>
                  </div>

                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      ENOCSI YAZILIM TEKNOLOJİLERİ ANONİM ŞİRKETİ ("Şirket" veya
                      "ENOCSI”), MERSİS numarası [335094864100001], vergi kimlik
                      numarası 3350948641 ile Fenerbahçe Mah. İğrip Sk. No:13 İç
                      Kapı No:1 Kadıköy / İstanbul PK: 34744 adresinde mukim
                      olup, bir tarafı oluşturmaktadır.
                    </p>
                    <p>
                      <a href="www.enocsi.com">www.enocsi.com</a> adresinde yer
                      alan web sitesi ("Site") ve Site üzerinden erişilen SaaS
                      tabanlı Yazılım Kompozisyon Analizi uygulamasını
                      ("Platform") satın alan veya deneme üyeliği oluşturan
                      gerçek veya tüzel kişi ("Kullanıcı") diğer tarafı
                      oluşturmaktadır.
                    </p>
                    <p>
                      Bu Sözleşme kapsamında, bağlama göre “İçerik” veya
                      “Müşteri Verisi” terimleri kullanılabilir; her iki terim
                      de Kullanıcı tarafından Platforma sağlanan veri ve
                      materyalleri ifade eder.
                    </p>
                    <p>
                      Sözleşme, Kullanıcı tarafından elektronik ortamda kabulü
                      ile yürürlüğe girecek olup; taraflarca Sözleşmede
                      belirtilen usuller doğrultusunda sona erdirilmediği sürece
                      yürürlükte kalmaya devam edecektir.
                    </p>
                    <p>
                      <strong>
                        İşbu Sözleşmede kullanılan terimler aşağıdaki anlamları
                        ifade etmektedir:
                      </strong>
                    </p>
                    <p>
                      <strong>Site</strong>{" "}
                      <a href="www.enocsi.com">www.enocsi.com</a> adresinde yer
                      alan web sitesini ifade eder.
                    </p>
                    <p>
                      <strong>Platform,</strong> Site üzerinden erişilen ve
                      ENOCSI tarafından sunulan SaaS tabanlı Yazılım Kompozisyon
                      Analizi hizmetini ifade eder. Platform; yazılım
                      projelerinde kullanılan açık kaynak bağımlılıklarını
                      analiz eden, bu bileşenlere ilişkin güvenlik zafiyetlerini
                      tarayan ve lisans türlerini tespit ederek risk
                      seviyelerini raporlayan bir analiz hizmetini kapsar.
                    </p>
                    <p>
                      Müşteri Verisi, Kullanıcı tarafından Platforma sağlanan
                      tüm veri ve materyalleri ifade eder. Bu kapsam;
                      Kullanıcının kendi ortamında çalıştırdığı CLI aracılığıyla
                      elde edilen paket, bağımlılık, lisans ve sürüm
                      bilgilerinin Platforma iletilmesini; Kullanıcının kendi
                      sistemlerinden elde ettiği komut çıktılarının (ör.
                      dpkg-query listeleri) manuel olarak Platforma
                      yüklenmesini; ayrıca Kullanıcının Platform üzerinden beyan
                      ettiği araç, servis veya yazılım bileşeni bilgilerini (ör.
                      “redis:7.4”) kapsar. API, Platforma programatik erişim
                      sağlayan uygulama programlama arayüzünü; API Token ise bu
                      erişim için kullanılan güvenlik anahtarını ifade eder.
                    </p>
                    <p>
                      <strong>API, </strong>Platforma programatik erişim
                      sağlayan uygulama programlama arayüzünü;{" "}
                      <strong>API Token</strong> ise bu erişim için kullanılan
                      kimlik doğrulama anahtarını ifade eder.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />
                {/* Subject and Scope */}
                <section id="subject" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Shield className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold text-white">
                      SÖZLEŞMENİN KONUSU VE KAPSAMI
                    </h2>
                  </div>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      İşbu Sözleşme, Kullanıcının satın aldığı veya ücretsiz
                      olarak oluşturduğu abonelik kapsamındaki tüm ürün ve
                      hizmetler için geçerlidir. Bu Sözleşme, Kullanıcının
                      Platformdan yararlanmasına ve Müşteri Verisine ilişkin
                      koşul ve şartların, ayrıca tarafların karşılıklı hak ve
                      yükümlülüklerinin belirlenmesi amacıyla düzenlenmiştir.
                    </p>
                    <p>
                      Platforma ilişkin bilgilendirmeler, kullanım koşulları,
                      kural ve şartlar (hepsi birlikte "Kullanım Koşulları")
                      ilgili Platformda yayımlanmakta olup, Kullanım Koşulları
                      işbu Sözleşmenin eki ve ayrılmaz bir parçasıdır.
                      Kullanıcı, Platform'u kullanmaya devam etmekle söz konusu
                      Kullanım Koşullarına uyacağını ve bunların yayımlanmasıyla
                      birlikte yürürlüğe gireceğini kabul eder. Kullanım
                      Koşullarında yapılacak değişikliklere ilişkin usul ve
                      bildirimler, işbu Sözleşmenin “Sözleşmenin Devri ve
                      Değişiklikler” başlıklı maddesinde düzenlenen esaslara
                      tabidir.
                    </p>
                    <p>
                      Kullanıcı, seçtiği abonelik planına ilişkin özellikler,
                      kullanım limitleri ve kısıtlamaların Platform üzerinde
                      yayımlanan plan açıklamaları ve/veya Kullanım Koşullarında
                      belirtildiğini, bu dokümanların işbu Sözleşmenin eki
                      niteliğinde olduğunu ve bunlara uygun davranacağını kabul
                      eder.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Service Description */}
                <section id="service" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    HİZMETİN TANIMI VE ÖZELLİKLERİ
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      Şirket, Kullanıcıya internet üzerinden erişilebilir bulut
                      tabanlı Yazılım Kompozisyon Analizi hizmeti sunmaktadır.
                      Platform; yazılım projelerinde kullanılan açık kaynak
                      bileşenleri ve bağımlılıkları analiz eder, bu bileşenlere
                      ilişkin bilinen güvenlik zafiyetlerini kamuya açık
                      veritabanları veya lisanslı veri kaynakları aracılığıyla
                      tespit etmeye çalışır, lisans türlerini belirler, risk
                      seviyelerini teknik olarak raporlar; konteyner imajı ve
                      sunucu seviyesinde paket ve sürüm bilgilerini analiz eder;
                      SBOM (Software Bill of Materials / Yazılım Malzeme
                      Listesi) üretimi, zafiyet ve lisans risk raporları,
                      görselleştirme, dış sistem entegrasyonları ve gerektiğinde
                      yapay zekâ destekli açıklama ve öneri özellikleri
                      sunabilir.
                    </p>
                    <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-4">
                      <p className="font-semibold text-amber-400 mb-2">
                        Önemli uyarı:
                      </p>
                      <p>
                        Hizmet <strong>"OLDUĞU GİBİ"</strong>ve
                        <strong>"MEVCUT HALİYLE"</strong>" sunulmaktadır.
                        Şirket, hizmetin kesintisiz, hatasız ve güvenli
                        olacağını; tarama sonuçlarının %100 doğru olduğunu; tüm
                        güvenlik açıklarının eksiksiz olarak tespit edileceğini
                        veya Platformun Kullanıcının özel beklentilerini her
                        zaman karşılayacağını taahhüt etmez. Şirket, Platforma
                        erişimi sağlayan sistemlerin işlerliği ve
                        erişilebilirliğine ilişkin garanti vermez. Kullanıcı,
                        erişimin zaman zaman kısıtlanabileceğini veya kesintiye
                        uğrayabileceğini kabul eder."
                      </p>
                    </div>
                    <p>
                      Ücretli planlarda Şirket, teknik ve operasyonel imkânlar
                      çerçevesinde Platformun aylık uptime (çalışma süresi)
                      %99,5 seviyesinde sağlamayı hedefler. Bu oran, yalnızca
                      hedef niteliğinde olup, tek başına bağlayıcı bir SLA
                      (Hizmet Seviyesi Taahhüdü) oluşturmaz; somut SLA
                      taahhütleri mevcutsa, bunlar ancak ayrıca imzalanan yazılı
                      sözleşmelerde veya ilgili plan dokümanlarında açıkça
                      düzenlendiği ölçüde geçerlidir. Ücretsiz planlarda hizmet
                      “best effort (azami gayret)” esasına göre sunulur ve
                      herhangi bir SLA garantisi verilmez. Mücbir sebepler, DDoS
                      ve benzeri siber saldırılar, internet altyapı sorunları ve
                      üçüncü taraf altyapı kesintileri SLA hesabının dışındadır.
                    </p>
                    <p>
                      Lisans türlerinin tespit edilmesi ve risk seviyelerinin
                      raporlanması, hukuki danışmanlık veya bağlayıcı hukuki
                      görüş niteliğinde değildir; Şirket bu kapsamda hukuki
                      tavsiye vermemektedir. Kullanıcı, lisans uyumluluğu, fikri
                      mülkiyet hakları ve sözleşmesel yükümlülükler konusunda
                      gerekli değerlendirmeleri kendi hukuk danışmanlarıyla
                      yapmalı ve Platform çıktılarını nihai karar unsuru olarak
                      tek başına kullanmamalıdır.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* User Registration */}
                <section id="registration" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold text-white">
                      KULLANICI KAYDI VE HESAP YÖNETİMİ
                    </h2>
                  </div>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      Kullanıcı, Platform'dan faydalanmak için Şirket tarafından
                      talep edilen bilgileri tam, doğru ve güncel bir şekilde
                      sağlayarak işbu Sözleşmeyi onaylaması gerektiğini kabul
                      eder. Kayıt sırasında sağlanan bilgilerde herhangi bir
                      değişiklik olması halinde Kullanıcı, söz konusu bilgileri
                      derhal günceller. Bu bilgilerin eksik, gerçeğe aykırı veya
                      güncel olmaması nedeniyle Platforma erişilememesinden veya
                      hizmetlerden yararlanılamamasından Şirket sorumlu
                      tutulamaz."
                    </p>
                    <p>
                      Kullanıcı, on sekiz (18) yaşını doldurmuş olduğunu ve işbu
                      Sözleşmeyi akdetmek için gereken yasal ehliyete sahip
                      bulunduğunu beyan ve taahhüt eder. Kullanıcının Platforma
                      bir işletme, kurum veya kuruluş adına erişmesi halinde,
                      Kullanıcı bu işletmeyi temsil ve ilzama yetkili olduğunu
                      kabul ve beyan eder. Bu durumda Sözleşmeden doğan hak ve
                      yükümlülükler ilgili işletmeye ait olacaktır. entity.
                    </p>
                    <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                      <p>
                        Her bir alan adı için Platform’da yalnızca bir adet
                        kurumsal hesap oluşturulabilir; aynı alan adıyla birden
                        fazla kurumsal hesap açılamaz veya daha önce askıya
                        alınmış/sona erdirilmiş bir alan adı hesabı, yeni bir
                        hesap gibi tekrar kayıt edilemez. Şirket, yürürlükteki
                        mevzuat, iç politika ve risk değerlendirmeleri
                        çerçevesinde, herhangi bir gerekçe göstermekle yükümlü
                        olmaksızın hesap açılmasını reddetme, belirli alan
                        adları için yeni hesap açılmasını sınırlama veya ek
                        bilgi ve belge talep etme hakkını saklı tutar.
                      </p>
                    </div>
                    <p>
                      Kullanıcı, Platforma Şirket tarafından desteklenen kimlik
                      doğrulama yöntemleri (örneğin e-posta ve şifre) ve/veya
                      API Token kullanarak erişim sağlar. Şifrelerin ve API
                      Tokenların gizliliği ile güvenliğinden Kullanıcı
                      münhasıran sorumludur. Bu kimlik bilgileri kullanılarak
                      Platform üzerinden gerçekleştirilen her türlü işlem, aksi
                      ispat edilmedikçe, Kullanıcı tarafından veya onun
                      yetkilendirmesiyle gerçekleştirilmiş sayılır. Kullanıcı,
                      hesap bilgilerinin veya API Tokenların yetkisiz
                      kullanıldığını ya da ifşa edildiğini öğrendiğinde durumu
                      derhal Şirkete bildirmekle yükümlüdür.
                    </p>
                    <p>
                      Kullanıcı, abonelik planında belirlenen kullanıcı sayısı
                      ile sınırlı olmak üzere, Platformu kullanması için üçüncü
                      kişileri ("Yetkilendirilmiş Kullanıcı") yetkilendirebilir
                      ve bunlar için kullanıcı profili oluşturabilir. Kullanıcı,
                      kendi profili veya Yetkilendirilmiş Kullanıcılar
                      aracılığıyla gerçekleştirilen tüm işlemlerin, aksi ispat
                      edilmedikçe, kendisi tarafından veya yetkilendirmesi
                      kapsamında gerçekleştirildiğini kabul eder ve bu
                      işlemlerden doğan sonuçlardan münhasıran sorumludur
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Content & IP */}
                <section id="content" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Database className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold text-white">
                      İÇERİK VE FİKRİ MÜLKİYET HAKLARI
                    </h2>
                  </div>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      Kullanıcı tarafından Platforma aktarılan Müşteri Verisi
                      üzerindeki tüm haklar Kullanıcıya veya yetkili olduğu
                      üçüncü kişilere aittir. Müşteri Verisinin Platforma
                      aktarılması, işlenmesi ve kullanılmasından doğabilecek her
                      türlü hukuki, idari ve cezai sorumluluk münhasıran
                      Kullanıcıya aittir.
                    </p>
                    <p>
                      Kullanıcı; Müşteri Verisi üzerinde tasarruf yetkisine
                      sahip olduğunu, bu verilerin Şirket tarafından analiz
                      edilmesi için gerekli izin ve lisanslara sahip olduğunu,
                      Müşteri Verisinin üçüncü kişilerin fikri ve sınai
                      haklarını ihlal etmediğini ve yürürlükteki mevzuata uygun
                      olduğunu beyan ve taahhüt eder.
                    </p>
                    <p>Kullanıcı, Şirkete Müşteri Verisini:</p>
                    <ul className="list-disc space-y-2 pl-6">
                      <li>
                        Platform hizmetlerinin sunulması, barındırılması ve
                        iyileştirilmesi
                      </li>
                      <li>yedekleme, hata giderme ve performans izleme</li>
                      <li>güvenliğin sağlanması</li>
                      <li>
                        {" "}
                        anonimleştirilmiş veya istatistiki çıktılar üretilmesi
                        amaçlarıyla sınırlı olmak üzere, dünya çapında, münhasır
                        olmayan, alt lisans verilebilir ancak devredilemez bir
                        kullanım hakkı (lisans) verdiğini kabul eder.
                      </li>
                    </ul>
                    <p>
                      Bu lisans Sözleşme süresiyle sınırlıdır; ancak
                      uyuşmazlıkların çözümü, yasal yükümlülüklerin yerine
                      getirilmesi ve yedekleme süreleri bakımından zorunlu
                      olduğu ölçüde, Sözleşme sona erdikten sonra da Müşteri
                      Verisinin saklanması devam edebilir.
                    </p>
                    <p>
                      Şirket, yukarıda belirtilen amaçlarla sınırlı kalmak
                      kaydıyla, Müşteri Verisini altyapı, barındırma, yedekleme,
                      güvenlik, loglama ve izleme hizmetleri sunan üçüncü taraf
                      hizmet sağlayıcılarına alt lisans yoluyla kullandırabilir.
                      Şirket, bu üçüncü tarafların Müşteri Verisinin güvenliği
                      ve gizliliğine ilişkin en az işbu Sözleşmedeki düzeyde
                      koruma sağlamasını temin etmekle yükümlüdür.
                    </p>
                    <p>
                      Müşteri Verisi kullanılarak üretilen anonimleştirilmiş
                      veriler, toplulaştırılmış istatistikler, risk skorları ve
                      benzeri türetilmiş çıktılar üzerindeki fikri mülkiyet
                      hakları Şirkete aittir. Şirket, bu tür verileri herhangi
                      bir Kullanıcıyı veya gerçek kişiyi tanımlamaya elverişli
                      olmayacak şekilde, kendi ürün ve hizmetlerini geliştirmek
                      ve istatistiki raporlar oluşturmak amacıyla süresiz olarak
                      serbestçe kullanabilir. Kullanıcı, yazılı talepte
                      bulunarak Müşteri Verisinin bu amaçlarla kullanılmasını
                      reddedebilir.
                    </p>
                    <p>
                      Müşteri Verisine veya Müşteri Verisinin kullanımına bağlı
                      olarak ortaya çıkabilecek kayıp veya zararlardan Şirket
                      sorumlu tutulamaz. Müşteri Verisinin hukuka uygunluğu,
                      doğruluğu ve güncelliği münhasıran Kullanıcının
                      sorumluluğundadır. Platform tarafından üretilen analiz
                      sonuçları, zafiyet raporları ve lisans tespitleri
                      bilgilendirme amaçlıdır; bu çıktıların yorumlanması ve
                      uygulamaya alınması Kullanıcının kendi değerlendirmesine
                      tabidir.
                    </p>
                    <p>
                      Şirket, veri kaybını önlemek için makul teknik ve idari
                      tedbirleri almakla birlikte, Müşteri Verisinin hiçbir
                      surette kaybolmayacağına veya bozulmayacağına dair garanti
                      vermez. Şirket, kendi kastı veya ağır kusuru hariç olmak
                      üzere, Müşteri Verisi kaybından doğan zararlardan sorumlu
                      tutulamaz
                    </p>
                    <p>
                      Platform kapsamında Şirket tarafından sunulan ve Müşteri
                      Verisi hariç olmak üzere tüm yazılım, arayüz, metin,
                      grafik, tasarım, algoritma, veri tabanları, marka, logo ve
                      dokümantasyon Şirkete veya Şirketin yer aldığı şirketler
                      topluluğuna aittir ve 5846 sayılı Fikir ve Sanat Eserleri
                      Kanunu ile 6769 sayılı Sınai Mülkiyet Kanunu kapsamında
                      korunmaktadır.
                    </p>
                    <p>
                      Kullanıcıya, aboneliği ve seçtiği plan dahilinde Platformu
                      kullanmak üzere dünya çapında, telifsiz, devredilemez ve
                      münhasır olmayan bir kullanım hakkı (lisans) verilir. Bu
                      lisans, Yetkilendirilmiş Kullanıcıların kullanımını da
                      kapsar. İşbu Sözleşmede açıkça öngörülen haller dışında,
                      Platforma ilişkin herhangi bir hak veya menfaatin
                      Kullanıcıya devredildiği şeklinde yorum yapılamaz.
                    </p>
                    <p>
                      Kullanıcı, yürürlükteki mevzuatın izin verdiği zorunlu
                      haller dışında, hiçbir şekilde Platformu veya Platformun
                      herhangi bir bölümünü kopyalama, değiştirme, çoğaltma,
                      tersine mühendislik, geri derleme, kaynak koduna ulaşmaya
                      çalışma veya bunlara teşebbüs etme hakkına sahip değildir.
                      Müşteri Verisi hariç olmak üzere Platform üzerindeki
                      materyallerin, sayfaların veya arayüzlerin Şirketin açık
                      yazılı izni olmaksızın kopyalanması, değiştirilmesi,
                      yeniden yayımlanması, çerçevelenmesi (framing) veya ticari
                      amaçlarla kullanılması yasaktır. Kullanıcı, Şirketin
                      ticari unvanını, markasını, logosunu veya alan adını
                      Şirketin önceden yazılı izni olmaksızın hiçbir şekilde
                      kullanamaz; Şirketle ilişki, sponsorluk veya yetkilendirme
                      izlenimi uyandıracak şekilde link verme veya benzeri
                      kullanımlarda bulunamaz.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Acceptable Use */}
                <section id="acceptable-use" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <AlertTriangle className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold text-white">
                      KABUL EDİLEBİLİR KULLANIM POLİTİKASI
                    </h2>
                  </div>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      Kullanıcı, Platformu yalnızca yasalara uygun faaliyetler
                      için kullanacağını, işbu Sözleşme, yürürlükteki mevzuat ve
                      Platforma ilişkin diğer hüküm ve koşullara uygun
                      davranacağını kabul eder.
                    </p>
                    <p className="font-semibold text-white">Kullanıcı:</p>
                    <ul className="list-disc space-y-2 pl-6">
                      <li>
                        Platformu ve Şirketin veya üçüncü kişilerin bilgisayar
                        ve ağ sistemlerinin güvenlik ve bütünlüğünü tehlikeye
                        düşürecek faaliyetlerde bulunmayacak
                      </li>
                      <li>
                        Platformun işlerliğine veya diğer kullanıcıların
                        faydalanmasına engel olacak şekilde kullanmayacak
                      </li>
                      <li>
                        Platforma veya bağlı sistemlere yetkisiz erişim
                        sağlamayacak.
                      </li>
                      <li>
                        zararlı dosyalar veya hukuka aykırı materyaller
                        yüklemeyecek.
                      </li>
                      <li>
                        yanıltıcı, sahte veya kasıtlı olarak hatalı Müşteri
                        Verisi yüklemeyecek.
                      </li>
                      <li>
                        Platformu otomatik araçlarla aşırı yükleyecek şekilde
                        (scraping, botlar vb.) kullanmayacak
                      </li>
                      <li>
                        Platform yazılımlarını değiştirmeyecek, kopyalamayacak
                        veya tersine mühendislik işlemleri yapmayacaktır.
                      </li>
                    </ul>
                    <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                      <p>
                        Bu maddenin ihlali halinde Şirket, Kullanıcının
                        erişimini önceden bildirimde bulunmaksızın askıya alma
                        veya Sözleşmeyi derhal feshetme hakkını saklı tutar.
                      </p>
                    </div>
                    <p>
                      Kullanıcı, Platformu kullanırken 5651 sayılı İnternet
                      Ortamında Yapılan Yayınların Düzenlenmesi Kanunu, 6698
                      sayılı Kişisel Verilerin Korunması Kanunu, 5846 sayılı
                      Fikir ve Sanat Eserleri Kanunu ve diğer yürürlükteki
                      mevzuat hükümlerine uyacaktır. Telif hakkı ihlali, spam
                      gönderme, başkalarının hesaplarını izinsiz kullanma veya
                      Platformu rekabet eden bir ürün geliştirmek amacıyla
                      kullanma yasaktır.
                    </p>
                    <p>
                      Platform kullanımı, Şirket tarafından belirlenecek aylık
                      işlem ve saklama hacimleri de dahil olmak üzere
                      kısıtlamalara tabi olabilir. İlgili kısıtlamalar Platform
                      içinde belirtilir. API kullanımı rate limit kurallarına
                      tabidir; aşırı kullanım tespit edildiğinde erişim geçici
                      olarak kısıtlanabilir.
                    </p>
                    <p>
                      Kullanıcının işbu maddedeki kurallara aykırı hareket
                      etmesi halinde Şirket; Kullanıcıya uyarı gönderebilir,
                      hesabı geçici veya kalıcı olarak askıya alabilir ya da
                      kapatabilir, yasal işlem başlatabilir ve yetkili mercilere
                      bildirimde bulunabilir. Hukuka aykırı materyal tespit eden
                      kişiler, Şirketin internet sitesinde belirtilen iletişim
                      kanalları üzerinden Şirkete başvurabilir.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Data Privacy */}
                <section id="data-privacy" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Lock className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold text-white">
                      VERİ İŞLEME VE GİZLİLİK
                    </h2>
                  </div>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      Şirket, Kullanıcı tarafından paylaşılan{" "}
                      <strong>
                        kişisel verileri 6698 sayılı Kişisel Verilerin Korunması
                        Kanunu (“KVKK”)
                      </strong>{" "}
                      ve ilgili ikincil mevzuata uygun olarak işleyecek,
                      saklayacak ve kullanacaktır. Kişisel verilerin işlenmesine
                      ilişkin detaylı bilgiler Gizlilik Politikasında yer
                      almakta olup, Gizlilik Politikası işbu Sözleşmenin
                      ayrılmaz bir parçasıdır.
                    </p>
                    <p>
                      Platforma yüklenen ve kişisel veri içeren Müşteri Verisi
                      bakımından, kural olarak Kullanıcı “veri sorumlusu”,
                      Şirket ise Kullanıcı adına “veri işleyen” sıfatını
                      haizdir. Kullanıcının kendi hesabındaki Müşteri Verisini
                      ve/veya kişisel verileri paylaşmayı talep etmesi veya bu
                      paylaşımın Sözleşme kapsamındaki hizmetlerin ifası için
                      zorunlu olması halinde Şirket; fatura gönderimi, ödeme
                      bilgisi paylaşımı veya talep edilen diğer hizmetlerin
                      sağlanması amacıyla gerekli verileri iş ortaklarıyla ve
                      hizmet sağlayıcılarla paylaşma hakkına sahiptir.
                      Kullanıcı, kendi hesabındaki Müşteri Verisini ve kişisel
                      verileri aynı organizasyon içindeki Yetkilendirilmiş
                      Kullanıcılar veya diğer alıcılarla paylaşabileceğini ve bu
                      paylaşımdan bizzat sorumlu olduğunu kabul eder.
                    </p>
                    <p>
                      Kullanıcı, Sözleşmenin ifası kapsamında üçüncü kişilere
                      ait kişisel verileri Şirket ile paylaşırken, KVKK
                      kapsamında ilgili kişileri usulüne uygun şekilde
                      aydınlattığını ve gerektiğinde açık rızalarını aldığını
                      kabul ve beyan eder. Kullanıcının bu yükümlülüklerini
                      yerine getirmemesi sebebiyle Şirketin uğrayacağı her türlü
                      zarar ve ziyan (yargılama giderleri ve avukatlık ücretleri
                      dahil) Kullanıcı tarafından tazmin edilecektir.
                    </p>
                    <p className="font-semibold text-white">
                      İşlenen kişisel veriler; kimlik bilgileri, iletişim
                      bilgileri, ödeme ve fatura bilgileri, kullanım ve teknik
                      veriler (IP adresi, log kayıtları, platform kullanım
                      bilgileri) ile proje ve analiz verileri içinde yer alan ve
                      kişisel veri niteliği taşıyan unsurları kapsamaktadır. Bu
                      veriler; hizmetin sunulması, kullanıcı kimlik doğrulaması,
                      faturalandırma, teknik destek, platform güvenliği, yasal
                      yükümlülüklerin yerine getirilmesi, hizmet kalitesinin
                      ölçülmesi ve Platformun geliştirilmesi amaçlarıyla
                      işlenmektedir.
                    </p>

                    <p>
                      Kişisel veriler, ilgili mevzuatta öngörülen veya işleme
                      amaçları için gerekli olan azami süre boyunca saklanır. Bu
                      kapsamda; ödeme ve fatura kayıtları Vergi Usul Kanunu,
                      Türk Ticaret Kanunu ve ilgili mevzuat uyarınca asgari
                      saklama süreleri boyunca, trafik verileri ve benzeri log
                      kayıtları ise 5651 sayılı Kanun ve ilgili ikincil
                      mevzuatta öngörülen süreler boyunca saklanmakta; bu
                      sürelerin sona ermesinin ardından kişisel veriler
                      silinmekte, yok edilmekte veya anonim hale
                      getirilmektedir. Şirket, KVKK madde 12 uyarınca kişisel
                      verilerin hukuka aykırı işlenmesini ve erişilmesini
                      önlemek için güncel teknik imkânlar ve maliyet unsurlarını
                      dikkate alarak uygun seviyede teknik ve idari tedbirler
                      almaktadır.
                    </p>
                    <p>
                      Kişisel veriler, hizmetin gerektirdiği ölçüde ve amaçlarla
                      sınırlı olmak üzere; bulut altyapı sağlayıcılarına, ödeme
                      kuruluşlarına, finansal kuruluşlara, bilgi teknolojileri
                      hizmet sağlayıcılarına, hukuki ve mali danışmanlara ve
                      yasal mercilere aktarılabilir. Yurt dışına kişisel veri
                      aktarımı KVKK madde 9 hükümlerine uygun olarak
                      gerçekleştirilir ve gerekli olduğu ölçüde Kullanıcıya veya
                      ilgili kişilere bildirilir. İlgili kişiler, KVKK madde 11
                      uyarınca kişisel verilerinin işlenip işlenmediğini
                      öğrenme, bilgi talep etme, işleme amacını ve buna uygun
                      kullanılıp kullanılmadığını öğrenme, düzeltilmesini veya
                      silinmesini talep etme, işleme faaliyetlerine itiraz etme
                      ve zarara uğramaları halinde tazminat talep etme haklarına
                      sahiptir. Bu kapsamda yapılacak başvurular, Şirketin
                      internet sitesinde belirtilen başvuru kanalları üzerinden
                      Şirkete iletilir ve başvurulara en geç otuz gün içinde
                      yanıt verilir.
                    </p>
                    <p>
                      Şirket, ilgili mevzuat uyarınca yetkili makamlardan
                      usulüne uygun talep gelmesi halinde Kullanıcıya ve
                      Kullanıcının müşterilerine ait bilgileri yetkili
                      makamlarla paylaşabilir. Bunun dışında Kullanıcıya ait
                      bilgiler, güvenlik, istatistiki değerlendirmeler ve hizmet
                      geliştirme amaçlarıyla kullanılabilir; Şirket, bu verileri
                      mümkün olduğunca anonim hale getirerek veya
                      toplulaştırarak kullanır ve anonimleştirilmiş veriler
                      üzerinde kendi adına tasarrufta bulunabilir.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Confidentiality */}
                <section id="confidentiality" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    GİZLİLİK YÜKÜMLÜLÜĞÜ
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      Şirket ve Kullanıcı, Türkiye Cumhuriyeti mevzuatı saklı
                      kalmak kaydıyla, Sözleşmenin kurulması ve uygulanması
                      dolayısıyla öğrendikleri diğer tarafa ait her türlü
                      ticari, mali, teknik, operasyonel bilgi ile Sözleşme
                      konusu hizmetlere ilişkin bilgileri ("Gizli Bilgiler")
                      gizli tutmayı, üçüncü şahıs ve kuruluşlara doğrudan veya
                      dolaylı hiçbir şekilde açıklamamayı kabul ve taahhüt eder.
                    </p>
                    <p>
                      Taraflar, Gizli Bilgileri Sözleşmenin ifası amacı dışında
                      kullanmayacak, dağıtmayacak, üçüncü kişilere aktarmayacak
                      ve çalışanları, grup şirketleri ve hizmet sağlayıcılarının
                      da bu gizlilik yükümlülüğüne uyması için gerekli
                      tedbirleri alacaktır. Gizli Bilgiler; tarafların
                      birbirlerine ilettikleri ürün, teknoloji, yazılım,
                      prosedür, program, finansal bilgi, fiyatlandırma, müşteri
                      ve tedarikçi listeleri, iş planları, güvenlik ve mimari
                      bilgileri ve benzeri bilgileri kapsar.
                    </p>
                    <p className="font-semibold text-white">
                      Aşağıdaki bilgiler Gizli Bilgi sayılmaz:
                    </p>
                    <ul className="list-disc space-y-2 pl-6">
                      <li>
                        Açıklanması anında kamuya açık olan veya işbu Sözleşme
                        ihlal edilmeksizin sonradan kamuya açık hale gelen
                        bilgiler
                      </li>
                      <li>
                        Açıklayan taraftan elde edilmeden önce alıcı tarafça
                        bilinen ve yazılı kayıtlarla ispatlanabilen bilgiler
                      </li>
                      <li>
                        Üçüncü kişilerden gizlilik yükümlülüğü ihlal
                        edilmeksizin elde edilen bilgiler
                      </li>
                      <li>
                        Gizli Bilgilere atıf yapılmaksızın alıcı tarafça
                        bağımsız olarak geliştirilen bilgiler.
                      </li>
                    </ul>
                    <p>
                      Taraflardan her biri, yürürlükteki mevzuat uyarınca
                      yetkili mercilerden gelen usulüne uygun talep ve kararlar
                      çerçevesinde Gizli Bilgileri açıklamak zorunda kalması
                      halinde, hukuken mümkün olduğu ölçüde diğer tarafı derhal
                      bilgilendirir ve yalnızca zorunlu kapsamda açıklama yapar.
                    </p>
                    <p>
                      Sözleşmenin sona ermesi halinde, talep üzerine her bir
                      taraf diğer tarafa ait Gizli Bilgileri iade eder veya imha
                      eder; ancak yasal saklama yükümlülükleri kapsamında
                      tutulan kayıtlar bu hükmün dışındadır.
                    </p>
                    <p>
                      Sözleşmenin herhangi bir nedenle sona ermesi halinde dahi,
                      tarafların işbu madde kapsamındaki gizlilik yükümlülükleri
                      sona erme tarihinden itibaren üç (3) yıl süreyle
                      yürürlükte kalır. Gizlilik kurallarının ihlali halinde,
                      ihlali gerçekleştiren taraf diğer tarafın bu nedenle
                      uğradığı doğrudan zararları tazmin etmekle yükümlüdür;
                      tarafların KVKK ve sair mevzuattan doğan hak ve
                      yükümlülükleri saklıdır.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Payment */}
                <section id="payment" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    ABONELİK VE ÖDEME KOŞULLARI
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      Kullanıcı, Platformdan, Platform üzerinde ilan edilen
                      abonelik paketleri ve ücretler kapsamında, yine Platformda
                      belirtilen ödeme koşulları ve yöntemleri çerçevesinde tam
                      ve eksiksiz ödeme yapmak suretiyle yararlanır. Şirket
                      tarafından sunulan ücretsiz deneme süresi mevcut ise,
                      Kullanıcı bu süre boyunca Platformu ilgili kapsam
                      dahilinde ücretsiz kullanabilir. Deneme periyodunun
                      bitiminde, Kullanıcının bir ücretli paket seçmiş ve
                      gerekli ödeme bilgilerini paylaşmış olması hâlinde, üyelik
                      seçilen pakete göre ücretli üyeliğe dönüşür; aksi hâlde,
                      Platforma erişim sınırlandırılabilir veya sona
                      erdirilebilir.
                    </p>
                    <p>
                      Platforma ilişkin ücretler, ödeme koşulları ve yürürlük
                      tarihleri Platform üzerinde ilan edilir. Kullanıcı, üyelik
                      paketini yükseltebilecek veya düşürebilecek olup, bu
                      talepler, Şirket tarafından aksi kararlaştırılmadıkça,
                      ilgili üyelik döneminin sonunda yürürlüğe girer. Üyelik
                      süresi boyunca ücret ve ödeme koşullarında yapılacak
                      değişiklikler, mevcut üyelik döneminin sona ermesine kadar
                      mevcut abonelik bakımından uygulanmaz; yeni ücret ve
                      koşullar, ilgili üyelik paketinin bir sonraki yenileme
                      döneminin başlangıcıyla birlikte geçerli olur.
                    </p>
                    <p>
                      Üyelik döneminin sona ermesi de dâhil olmak üzere,
                      üyeliğin herhangi bir nedenle sona ermesi hâlinde,
                      kullanılmayan dönemlere ilişkin ücretler de dâhil olmak
                      üzere geri ödeme yapılmaz. Şirket, Platform içinde yer
                      alan herhangi bir hizmeti ücrete tabi kılıp kılmama
                      konusunda serbesttir ve hâlihazırda ücretsiz sunulan bir
                      hizmeti, Kullanıcıya makul süre önce bildirimde bulunmak
                      suretiyle ücrete tabi kılma hakkına sahiptir.
                    </p>
                    <p>
                      Şirketin satış fiyatlarında ve üyelik paketlerine ilişkin
                      ücretlerde dilediği zaman değişiklik yapma hakkı saklıdır.
                      Değişiklikler, web sitesi veya Platform üzerinden
                      yayımlandığı tarihten itibaren yürürlüğe girer; ancak
                      mevcut üyelikler bakımından, aksi açıkça belirtilmedikçe,
                      ilgili abonelik döneminin sona ermesini takiben yapılacak
                      ilk yenileme tarihinde uygulanır. Kullanıcı tarafından,
                      ilgili periyot bitiminden en az on dört gün öncesine kadar
                      aksi talep edilmediği sürece, ücretli üyelikler her
                      periyodun bitiminde seçilen paket kapsamında otomatik
                      olarak yenilenir.
                    </p>
                    <p>
                      Ön ödemeli hizmet alımlarında, Kullanıcı abonelik bedelini
                      peşin olarak öder ve hizmete ilişkin fatura, hizmetin
                      sunulmasına ilişkin yürürlükteki mevzuatta öngörülen
                      süreler içinde düzenlenerek elektronik ortamda Kullanıcı
                      ile paylaşılır. İlgili ücretlere ilişkin tüm vergi, resim,
                      harç ve benzeri mali yükümlülüklerin ödenmesinden
                      Kullanıcı sorumludur.
                    </p>
                    <p>
                      Sonradan ödemeli olarak yapılandırılan hizmetlerde ise,
                      hizmete ilişkin fatura ilgili hizmet dönemine ilişkin
                      mevzuatta öngörülen azami süreler içinde düzenlenir ve
                      faturada yer alan tutar,
                      <strong>
                        {" "}
                        fatura üzerinde belirtilen vade tarihine kadar{" "}
                      </strong>{" "}
                      ödenir. Şirket, aksi kararlaştırılmadıkça, sonradan
                      ödemeli hizmetler bakımından faturada en az on beş (15)
                      günlük bir ödeme süresi tanır.
                    </p>
                    <p>
                      Kullanıcının üyeliğine ilişkin işlemleri
                      gerçekleştirebilmek için ödeme aracına ilişkin sınırlı
                      bilgiler, Şirket sistemlerinde ve/veya üçüncü taraf ödeme
                      hizmet sağlayıcısında saklanabilir. Kredi kartı bilgileri,
                      PCI-DSS uyumlu üçüncü taraf ödeme hizmet sağlayıcısı
                      tarafından işlenir; Şirket, kart numarası ve benzeri
                      hassas ödeme verilerini kendi sistemlerinde saklamaz.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Support */}
                <section id="support" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    TEKNİK DESTEK VE İLETİŞİM
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      Platforma ilişkin teknik sorunlar çıkması hâlinde
                      Kullanıcı, öncelikle sorunu tespit ve teşhis etmek için
                      makul çabayı sarf edecek; teknik destek ihtiyacının devam
                      etmesi durumunda Şirket ile Platform üzerinden veya Şirket
                      tarafından belirlenen diğer iletişim kanalları
                      aracılığıyla irtibata geçecektir. Gerekli teknik destek,
                      Şirketin imkânları ve hizmet kapsamı dâhilinde, uygun
                      görülen kanallar üzerinden sağlanacaktır.
                    </p>
                    <p>
                      Platform üzerinden iletişim araçları sağlanması durumunda,
                      Kullanıcı bu araçları yalnızca hukuka ve Sözleşmeye uygun
                      amaçlar için kullanacaktır. İletişim araçları; ürün
                      satışı, istenmeyen e-posta (spam), zararlı yazılım veya
                      dosya iletimi ya da hukuka aykırı materyal paylaşımı
                      amacıyla kullanılamaz. Şirketin, Platform üzerinden
                      gerçekleştirilen iletişimlerin içeriğini sürekli olarak
                      denetleme yükümlülüğü bulunmamakla birlikte, hukuka aykırı
                      veya Sözleşmeye aykırı olduğu kanaatine vardığı
                      iletişimleri inceleme, kısıtlama, silme, ilgili hesapların
                      kullanımını askıya alma ve dilediği zaman iletişim
                      araçlarını tamamen kaldırma hakkı saklıdır.
                    </p>
                    <p>
                      Kullanıcı ile, kayıt sırasında bildirilen e-posta adresi
                      ve/veya Platform üzerinden sağlanan bildirim kanalları
                      aracılığıyla iletişim kurulacaktır. E-posta ve Platform
                      içi bildirimler yazılı iletişimin ve bildirimlerin hukuken
                      geçerli bir şekli olarak kabul edilir. E-posta adresini ve
                      diğer iletişim bilgilerini güncel tutmak, ayrıca Platformu
                      ve bildirim alanlarını düzenli olarak kontrol etmek
                      Kullanıcının sorumluluğundadır.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Liability */}
                <section id="liability" className="scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <div className="bg-linear-to-tr from-accent via-accent-via to-accent-secondary rounded-full p-3">
                      <Shield className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold text-white">
                      SORUMLULUK SINIRLAMALARI
                    </h2>
                  </div>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                      <p>
                        Platform kapsamındaki yazılım ve materyaller "olduğu
                        gibi" sunulmakta olup, Şirketin bunların doğruluğu,
                        tamlığı, güncelliği veya belirli bir amaca uygunluğu
                        konusunda herhangi bir taahhüdü veya garantisi
                        bulunmamaktadır. Şirket, Platformun kesintisiz ve
                        hatasız çalışacağını veya 7/24 erişilebilir olacağını
                        taahhüt etmez.
                      </p>
                    </div>
                    <p>
                      Platform üzerinden, Şirketin kontrolünde olmayan üçüncü
                      taraf internet sitelerine link verilebilir; bu linkler
                      ilgili sitelere veya bunların içerdiği bilgi, ürün ve
                      hizmetlere yönelik herhangi bir beyan veya garanti
                      niteliği taşımaz. Bu linkler aracılığıyla erişilen
                      siteler, dosyalar, hizmetler veya ürünler hakkında
                      Şirketin sorumluluğu bulunmamaktadır.
                    </p>
                    <p>
                      Kullanıcı, Platform üzerinden sunulan hizmetlerin
                      kalitesinin büyük ölçüde Kullanıcının internet servis
                      sağlayıcısından temin edilen hizmet kalitesine bağlı
                      olduğunu kabul eder. İnternet bağlantısı, hız, kesinti ve
                      benzeri sorunlardan Şirket sorumlu tutulamaz. Aynı
                      şekilde, üçüncü taraf bulut altyapı sağlayıcıları, ödeme
                      sistemleri veya diğer entegre hizmetlerin kesinti,
                      yavaşlama veya hatalarından Şirket sorumlu değildir.
                    </p>
                    <p>
                      Kullanıcı, Platforma yüklediği Müşteri Verisi ve Platformu
                      kullanımıyla bağlantılı tüm işlemlerden münhasıran
                      sorumludur. Kullanıcı, Müşteri Verisinin gerçekliğinden,
                      doğruluğundan ve hukuka uygunluğundan bizzat sorumlu olup;
                      fikri mülkiyet ihlalleri dahil olmak üzere Müşteri Verisi
                      veya Platform kullanımı nedeniyle üçüncü kişilerce Şirkete
                      yöneltilebilecek her türlü iddia, talep ve başvuru
                      karşısında Şirketi zararsız tutacağını kabul eder. Bu
                      kapsamda Şirketin uğrayacağı zararları, yargılama
                      giderleri ve makul avukatlık ücretleri dahil olmak üzere
                      tazmin edeceğini kabul ve taahhüt eder.
                    </p>

                    <p>
                      Şirket, uygulanacak hukukun izin verdiği azami ölçüde; kâr
                      kaybı, itibar kaybı, veri kaybı, işin kesintiye uğraması,
                      ikame ürün veya hizmet temini için yapılan harcamalar
                      dahil ancak bunlarla sınırlı olmaksızın, Platform
                      kullanımı neticesinde meydana gelen hiçbir dolaylı, özel,
                      arızi veya cezai zarardan sorumlu değildir.
                    </p>
                    <p>
                      Şirketin işbu Sözleşme kapsamındaki toplam sorumluluğu,
                      ilgili zararın doğduğu tarihten önceki on iki (12) aylık
                      dönem içinde Kullanıcı tarafından Şirkete fiilen ödenmiş
                      toplam bedel ile sınırlıdır. Şirketin kastı veya ağır
                      kusurundan kaynaklanan zararlar ile yürürlükteki mevzuat
                      uyarınca sorumluluğun sınırlandırılmasının mümkün olmadığı
                      haller bu sınırlamanın dışındadır.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Force Majeure */}
                <section id="force-majeure" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    MÜCBİR SEBEPLER
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      Doğal afetler (deprem, sel, yangın vb.), savaş, iç
                      karışıklık, terör eylemleri, salgın hastalıklar, grev ve
                      lokavtlar, genel elektrik kesintileri, internet
                      altyapısındaki yaygın kesintiler, üçüncü taraf bulut
                      (cloud) sağlayıcı kesintileri, geniş çaplı DDoS
                      saldırıları ve diğer siber saldırılar ile tarafların makul
                      kontrolü dışında gerçekleşen, öngörülemeyen veya öngörülse
                      dahi makul tedbirlerle önlenmesi mümkün olmayan benzeri
                      olaylar mücbir sebep sayılır. Taraflardan birinin ödeme
                      güçlüğü veya borcunu ifa etme imkânsızlığının yalnızca
                      mali sebeplerden kaynaklanması mücbir sebep olarak kabul
                      edilmez.
                    </p>
                    <p>
                      Mücbir sebep süresince, doğrudan mücbir sebepten etkilenen
                      edim yükümlülükleri askıya alınır ve ifada meydana gelen
                      gecikmeler temerrüt sayılmaz. Mücbir sebepten etkilenen
                      taraf, durumu makul olan en kısa sürede yazılı olarak
                      diğer tarafa bildirecek ve gelişmelere ilişkin makul
                      sıklıkta güncelleme sağlayacaktır. Mücbir sebep hâlinin
                      ortadan kalkmasıyla birlikte, taraflar askıya alınan
                      edimlerini ifa etmeye devam eder. Mücbir sebep,
                      taraflardan herhangi birinin yükümlülüklerinden doğmuş ve
                      muaccel hâle gelmiş ödeme borçlarını ortadan kaldırmaz.
                    </p>
                    <p>
                      Mücbir sebep hâlinin kesintisiz olarak otuz (30) günü
                      aşması ve bu durumun Sözleşmenin ifasını önemli ölçüde
                      etkilemesi hâlinde, taraflardan her biri, diğer tarafa
                      yazılı bildirimde bulunmak suretiyle Sözleşmeyi herhangi
                      bir cezai şart veya tazminat ödeme yükümlülüğü olmaksızın
                      feshedebilir. Fesih tarihine kadar doğmuş ve muaccel hâle
                      gelmiş ödeme yükümlülükleri saklıdır.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Termination */}
                <section id="termination" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    SÖZLEŞMENİN SÜRESİ VE FESHİ
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      Sözleşme, Kullanıcının Platform üzerinden elektronik
                      ortamda onay vermesi ile yürürlüğe girer ve taraflardan
                      herhangi biri tarafından işbu maddede belirtilen usuller
                      çerçevesinde feshedilmediği sürece yürürlükte kalır.
                    </p>
                    <p>
                      Taraflardan her biri, diğer tarafa kayıtlı e-posta adresi
                      üzerinden en az on dört (14) gün önceden yapacağı yazılı
                      bildirimle Sözleşmeyi dilediği zaman herhangi bir gerekçe
                      göstermeksizin ve tazminat ödemeksizin feshedebilir. Bu
                      durumda fesih bildirimi, aksine açıkça yazılı olarak
                      anlaşılmadıkça, içinde bulunulan abonelik döneminin sonu
                      itibarıyla hüküm doğurur; fesih, Kullanıcının o döneme
                      ilişkin daha önce doğmuş ödeme yükümlülüklerini ortadan
                      kaldırmaz ve kullanılmayan dönemler bakımından ücret
                      iadesi yapılmaz.
                    </p>
                    <p>
                      Taraflardan birinin Sözleşmeden kaynaklanan
                      yükümlülüklerini tam ve gereği gibi yerine getirmemesi ve
                      diğer tarafça yapılacak yazılı bildirime karşın,
                      bildirimin tebliğinden itibaren makul bir süre içinde (her
                      hâlükârda en az on beş (15) gün) aykırılığın giderilmemesi
                      hâlinde, Sözleşme bildirimi yapan tarafça haklı nedenle
                      feshedilebilir. Aykırılığın Kullanıcı tarafından
                      gerçekleştirilmesi hâlinde Şirket, fesih hakkına ek
                      olarak, aykırılık giderilene kadar Kullanıcının hesabını
                      ve Platforma erişimini derhâl askıya alma hakkına
                      sahiptir.
                    </p>
                    {/* <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                    <p className="font-semibold text-red-400 mb-2">
                      Immediate Termination:
                    </p>
                    <p>
                   Kullanıcının yürürlükteki mevzuatı ihlal etmesi, işbu Sözleşmede yasaklandığı belirtilen eylemlerde bulunması, ödeme yükümlülüklerini vadesinden itibaren en az on beş (15) gün boyunca yerine getirmemesi, hesabın veya Platformun güvenliği tehlikeye sokacak şekilde kötüye kullanılması, sahte veya gerçeğe aykırı beyanlarda bulunması hâllerinde Şirket, herhangi bir bildirim süresi tanımaksızın Sözleşmeyi derhâl ve haklı nedenle feshedebilir ve Kullanıcının hesabını askıya alabilir veya kapatabilir.

                    </p>
                  </div> */}
                    <p>
                      Kullanıcının hesabının kesintisiz şekilde üç (3) ay
                      boyunca pasif olması (Platforma giriş yapılmaması ve/veya
                      herhangi bir hizmetin kullanılmaması) hâlinde Şirket,
                      Sözleşmeyi feshedebilir ve hesabı kapatabilir. Ayrıca,
                      Şirketin veya bağlı ortaklıklarının tabi olduğu mevzuat,
                      yetkili makam kararları veya Şirketin iç politika ve
                      prosedürleri uyarınca hizmet verilmesinin mümkün olmaması
                      veya önemli ölçüde güçleşmesi hâlinde, Şirket önceden
                      bildirimde bulunmaksızın Kullanıcının hesabını askıya
                      alabilir veya Sözleşmeyi feshedebilir.
                    </p>
                    <p>
                      If the User's account remains inactive for three (3)
                      consecutive months (no login to the Platform and/or no use
                      of any service), the Company may terminate the Agreement
                      and close the account. Additionally, if provision of
                      service becomes impossible or significantly difficult due
                      to legislation to which the Company or its affiliates are
                      subject, competent authority decisions, or the Company's
                      internal policies and procedures, the Company may suspend
                      the User's account or terminate the Agreement without
                      prior notice.
                    </p>
                    <p>
                      Termination of the Agreement for any reason does not
                      eliminate the rights and obligations of the parties that
                      have arisen until the termination date. Upon termination,
                      the User is responsible for all fees, taxes, duties, and
                      expenses that have arisen until the termination date and
                      loses the right to use the Platform and services. Unless
                      otherwise expressly stated, no refund is made to the User
                      in case of termination of paid memberships.
                    </p>
                    <p>
                      The User may request access to and export of Customer Data
                      in their account on a one-time basis within thirty (30)
                      days from the termination date, in cases where the
                      Agreement is terminated or their membership ends, provided
                      it is not prevented for legal reasons. Upon request,
                      limited access to the account may be granted within
                      technical capabilities to be determined by the Company and
                      for a reasonable period not exceeding forty-eight (48)
                      hours, or data may be provided to the User in a reasonable
                      format.
                    </p>
                    <p>
                      After termination, Customer Data related to the User's
                      account is kept in "pending deletion" status in systems
                      for a minimum of thirty (30) days from the termination
                      date within the framework of the Company's personal data
                      retention and destruction policy; at the end of this
                      period, such data is deleted, destroyed, or anonymized.
                      Data that must be retained within the scope of legal
                      retention obligations (for example, periods stipulated
                      under the Tax Procedure Law for invoice and accounting
                      records, periods stipulated in relevant legislation for
                      traffic data and log records) is excluded from this
                      provision and may continue to be retained for periods
                      stipulated in relevant legislation.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Assignment */}
                <section id="assignment" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    SÖZLEŞMENİN DEVRİ VE DEĞİŞİKLİKLER
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      Kullanıcı, Şirketin önceden yazılı onayı olmaksızın işbu
                      Sözleşmeyi ve Sözleşmeden doğan hak ve yükümlülüklerini
                      kısmen veya tamamen üçüncü bir kişiye devir veya temlik
                      edemez. Şirket ise, bağlı ortaklıkları ve grup şirketleri
                      dahil olmak üzere, birleşme, bölünme, yeniden yapılanma,
                      iş devri veya benzeri işlemler sonucunda ya da hizmetin
                      grup şirketlerinden biri tarafından sunulmasının gerekmesi
                      halinde, Kullanıcıya makul süre önce bildirimde bulunmak
                      suretiyle işbu Sözleşmeyi ve Sözleşmeden doğan hak ve
                      yükümlülüklerini üçüncü kişilere devredebilir.
                    </p>
                    <p>
                      Şirket, işbu Sözleşmeyi, eklerini ve Kullanım Koşullarını
                      dilediği zaman değiştirme veya güncelleme hakkına
                      sahiptir. Değişiklikler, Platform üzerinden ve/veya
                      elektronik ortamda (örneğin e-posta yoluyla) Kullanıcıya
                      bildirilir. Önemli nitelikteki değişiklikler bakımından
                      yürürlük tarihi en az otuz (30) gün önceden Kullanıcıya
                      duyurulur. Değişikliklerin yürürlüğe girmesinden sonra
                      Platformun kullanılmaya devam edilmesi, söz konusu
                      değişikliklerin Kullanıcı tarafından kabul edildiği
                      anlamına gelir.
                    </p>
                    <p>
                      Kullanıcı, önemli değişiklikler bakımından,
                      değişikliklerin yürürlüğe gireceği tarihe kadar Sözleşmeyi
                      feshetme hakkına sahiptir. Kullanıcının bu süre içinde
                      fesih hakkını kullanmaması ve Platformu kullanmaya devam
                      etmesi halinde, Sözleşmenin ve Kullanım Koşullarının
                      güncel halini kabul ettiği varsayılır. Şirket, güncel
                      Sözleşme ve Kullanım Koşullarının her zaman Platform
                      üzerinde erişilebilir olmasını sağlar; güncellemeleri
                      takip etmek ve değişiklikleri incelemek Kullanıcının
                      sorumluluğundadır
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* Dispute Resolution and Jurisdiction */}
                <section id="dispute-resolution" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    UYUŞMAZLIK ÇÖZÜMÜ VE YETKİLİ MAHKEME
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      İşbu Sözleşmenin yorumunda ve Sözleşmeden kaynaklanan
                      uyuşmazlıklarda, milletlerarası özel hukuk kuralları hariç
                      olmak üzere Türk hukuku uygulanacaktır. Sözleşme; başta
                      6098 sayılı Türk Borçlar Kanunu, 6698 sayılı Kişisel
                      Verilerin Korunması Kanunu, 5651 sayılı İnternet Ortamında
                      Yapılan Yayınların Düzenlenmesi Kanunu ve ilgili ikincil
                      mevzuat olmak üzere yürürlükteki mevzuat hükümlerine
                      tabidir. Kullanıcının 6502 sayılı Tüketicinin Korunması
                      Hakkında Kanun anlamında tüketici sıfatını haiz olması
                      halinde, anılan Kanundan kaynaklanan zorunlu hükümler
                      saklıdır.
                    </p>
                    <p>
                      İşbu Sözleşmeden doğacak uyuşmazlıklarda, tüketici
                      sayılmayan Kullanıcılar bakımından İstanbul Merkez
                      (Çağlayan) Mahkemeleri ve İcra Daireleri münhasıran
                      yetkilidir. Tüketici sıfatını haiz Kullanıcılar bakımından
                      ilgili mevzuatta öngörülen yetkili mahkeme ve tüketici
                      hakem heyeti hükümleri saklıdır.
                    </p>
                    <p>
                      Taraflar, Şirketin veri tabanında ve sunucularında tuttuğu
                      elektronik kayıtların, sistem kayıtlarının, ticari defter
                      ve kayıtlarının, log ve bilgisayar kayıtlarının 6100
                      sayılı Hukuk Muhakemeleri Kanunu'nun 193. maddesi
                      anlamında bağlayıcı, kesin ve münhasır delil teşkil
                      edeceğini kabul ve beyan eder; bu hüküm delil sözleşmesi
                      niteliğindedir.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/* GENERAL PROVISIONS*/}
                <section id="general-provisions" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    GENEL HÜKÜMLER
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      İşbu Sözleşmenin herhangi bir hükmünün geçersiz, hükümsüz
                      veya uygulanamaz olması, Sözleşmenin geri kalan
                      hükümlerinin geçerliliğini ve yürürlüğünü etkilemez.
                      Sözleşme, ekleriyle birlikte bir bütündür; Sözleşme ile
                      ekleri arasında çelişki olması halinde, uyuşmazlık konusu
                      bakımından ilgili ekte yer alan hükümler öncelikli olarak
                      uygulanır.
                    </p>
                    <p>
                      Şirketin işbu Sözleşmeden doğan herhangi bir hak veya
                      yetkisini kullanmaması veya geç kullanması, söz konusu
                      haktan feragat ettiği şeklinde yorumlanamaz ve Şirketin
                      aynı veya benzer bir hakkı daha sonra kullanmasına engel
                      teşkil etmez.
                    </p>
                    <p>
                      İşbu Sözleşme, taraflar arasında ortaklık, joint venture,
                      acentelik, temsilcilik veya işveren-işçi ilişkisi tesis
                      etmez; taraflar birbirinden bağımsız yüklenici
                      konumundadır.
                    </p>
                    <p>
                      Kullanıcı, Şirketin işbu Sözleşme kapsamındaki hizmetleri
                      sunarken üçüncü taraf yazılım ve hizmet sağlayıcılarından
                      destek alabileceğini, hizmetin bir kısmını veya tamamını
                      grup şirketleri ve/veya alt yükleniciler aracılığıyla
                      yerine getirebileceğini kabul eder. Bu durum Şirketin
                      Kullanıcıya karşı işbu Sözleşmeden doğan sorumluluklarını
                      ortadan kaldırmaz; Şirket, alt yüklenici ve hizmet
                      sağlayıcıların fiil ve ihmallerinden kendi fiil ve
                      ihmalleri gibi sorumlu olmaya devam eder.
                    </p>
                    <p>
                      İşbu Sözleşme ve ekleri, taraflar arasındaki konuya
                      ilişkin tam ve eksiksiz anlaşmayı oluşturur ve Sözleşme
                      öncesi yapılan tüm yazılı veya sözlü mutabakatların yerine
                      geçer. Sözleşmedeki madde başlıkları yalnızca kolaylık
                      amacıyla konulmuş olup yorumda dikkate alınmaz.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/*APPROVAL AND ACCEPTANCE*/}
                <section id="approval-and-acceptance" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    ONAY VE KABUL
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      Kullanıcı, Platforma kayıt olarak veya Platformu
                      kullanmaya devam ederek işbu Sözleşmenin tüm hüküm ve
                      koşullarını okuduğunu, anladığını ve kabul ettiğini beyan,
                      kabul ve taahhüt eder. Sözleşme, Kullanıcının elektronik
                      ortamda onay vermesiyle yürürlüğe girer ve taraflar
                      açısından bağlayıcıdır.
                    </p>
                  </div>
                </section>

                <hr className="my-8 border-slate-700" />

                {/*İLETİŞİM*/}
                <section id="contact" className="scroll-mt-24">
                  <h2 className="text-2xl font-semibold text-white">
                    İletişim
                  </h2>
                  <div className="mt-4 space-y-4 text-slate-300">
                    <p>
                      Kullanıcı, Şirketin güncel iletişim bilgilerine Platform
                      ve Şirketin internet sitesi üzerinden erişebileceğini
                      kabul eder. Aksi belirtilmedikçe, Şirket ile aşağıdaki
                      iletişim kanalları üzerinden irtibata geçilebilir:
                    </p>
                    <p>
                      <strong>E-posta:</strong> info@enocsi.com
                    </p>
                    <p>
                      <strong>Adres:</strong> Fenerbahçe Mah. İğrip Sk. No: 13
                      İç Kapı No: 1 Kadıköy / Istanbul PC: 34744
                    </p>
                    <p>
                      <strong>Web:</strong>{" "}
                      <Link
                        href="https://www.enocsi.com/"
                        className="underline hover:text-white"
                      >
                        www.enocsi.com
                      </Link>
                    </p>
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

      <SiteFooter container={false} />
    </>
  );
}
