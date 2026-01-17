"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "#/packages/ui/src/components/button";
import { Card, CardContent } from "#/packages/ui/src/components/card";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle,
  Shield,
  Users,
} from "#/packages/ui/src/components/icons";
import SiteFooter from "../@footer/default";
import ActionBanner from "#/components/action-banner";

type FormState = {
  name: string;
  email: string;
  company: string;
  phone: string;
  topic: string;
  message: string;
  consent: boolean;
};

export default function Page() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    company: "",
    phone: "",
    topic: "Sales",
    message: "",
    consent: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const updatedAt = "September 12, 2025";

  const validate = () => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = "Please enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Please enter a valid email address.";
    if (!form.message.trim()) e.message = "Please write a short message.";
    if (!form.consent) e.consent = "You must agree to data processing (GDPR/KVKK).";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setSuccessMsg(null);
    setErrorMsg(null);
    if (!validate()) return;

    try {
      setSubmitting(true);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
        body: JSON.stringify({ ...form }),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      setSuccessMsg("Thanks! We received your message and will get back to you shortly.");
      setForm({
        name: "",
        email: "",
        company: "",
        phone: "",
        topic: "Sales",
        message: "",
        consent: false,
      });
    } catch (err) {
      setErrorMsg("We couldn't send your message right now. Please try again later or email info@enocsi.com.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="bg-radial-[at_50%_0] from-accent/15 to-transparent to-40% bg-no-repeat">
          <div className="container mx-auto px-4 pt-16 pb-8">
            <div className="inline-flex items-center gap-2 rounded-full border bg-gradient-to-tl from-accent/10 to-accent-secondary/10 px-3 py-1 text-xs text-white/80 backdrop-blur-md">
              <BadgeCheck className="h-4 w-4" />
              Contact
            </div>

            <h1 className="mt-4 bg-gradient-to-tr from-accent via-accent-via to-accent-secondary bg-clip-text text-4xl font-black leading-tight text-transparent md:text-5xl">
              Get in touch
            </h1>

            <p className="mt-4 max-w-2xl text-balance text-base text-white/80 md:text-lg">
              Questions about pricing, product, partnerships, or support? Send us a message.
            </p>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="bg-radial-[at_50%_0] from-accent/10 to-transparent to-40% bg-no-repeat">
        <div className="container mx-auto grid grid-cols-1 gap-8 px-4 pb-20 lg:grid-cols-[1fr_320px]">
          {/* Form Card */}
          <Card className="!border-accent/15 bg-gradient-to-tl from-[rgba(0,212,255,0.06)] to-[rgba(168,85,247,0.06)] backdrop-blur-xl">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-linear-to-tr from-accent via-accent-via to-accent-secondary p-3">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-2xl font-semibold">Send us a message</h2>
              </div>

              {/* Alerts */}
              {successMsg && (
                <div className="mt-4 rounded-lg border border-emerald-400/30 bg-emerald-400/10 p-3 text-sm text-emerald-200">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4" />
                    <span>{successMsg}</span>
                  </div>
                </div>
              )}
              {errorMsg && (
                <div className="mt-4 rounded-lg border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* Name */}
                <div className="md:col-span-1">
                  <label htmlFor="name" className="text-sm text-white/80">
                    Full name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-white/40 outline-none backdrop-blur focus:border-accent/50"
                    placeholder="Jane Doe"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-300">{errors.name}</p>}
                </div>

                <input
                  type="text"
                  name="website"
                  className="hidden"
                  autoComplete="off"
                  tabIndex={-1}
                  value={(form as any).website ?? ""}
                  onChange={(e) => setForm({ ...(form as any), website: e.target.value })}
                />

                {/* Email */}
                <div className="md:col-span-1">
                  <label htmlFor="email" className="text-sm text-white/80">
                    Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-white/40 outline-none backdrop-blur focus:border-accent/50"
                    placeholder="jane@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-300">{errors.email}</p>}
                </div>

                {/* Company */}
                <div className="md:col-span-1">
                  <label htmlFor="company" className="text-sm text-white/80">
                    Company
                  </label>
                  <input
                    id="company"
                    type="text"
                    className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-white/40 outline-none backdrop-blur focus:border-accent/50"
                    placeholder="Acme Inc."
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                  />
                </div>

                {/* Phone */}
                <div className="md:col-span-1">
                  <label htmlFor="phone" className="text-sm text-white/80">
                    Phone (optional)
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-white/40 outline-none backdrop-blur focus:border-accent/50"
                    placeholder="+90 5xx xxx xx xx"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>

                {/* Topic */}
                <div className="md:col-span-2">
                  <label htmlFor="topic" className="text-sm text-white/80">
                    Topic
                  </label>
                  <select
                    id="topic"
                    className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none backdrop-blur focus:border-accent/50"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  >
                    {["Sales", "Support", "Security", "Partnership", "Other"].map((t) => (
                      <option key={t} value={t} className="bg-slate-900">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="md:col-span-2">
                  <label htmlFor="message" className="text-sm text-white/80">
                    Your message *
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-white/40 outline-none backdrop-blur focus:border-accent/50"
                    placeholder="Tell us a bit about your needs…"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-300">{errors.message}</p>}
                </div>

                {/* Consent */}
                <div className="md:col-span-2">
                  <label className="flex items-start gap-2 text-sm text-white/80">
                    <input
                      type="checkbox"
                      className="mt-1 h-4 w-4 rounded border-white/20 bg-transparent text-accent focus:ring-0"
                      checked={form.consent}
                      onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                    />
                    <span>
                      I agree to the processing of my personal data in accordance with the{" "}
                      <Link
                        href="/privacy-policy"
                        className="underline decoration-accent/60 underline-offset-4 hover:decoration-accent"
                      >
                        Privacy Policy
                      </Link>{" "}
                      (GDPR & KVKK).
                    </span>
                  </label>
                  {errors.consent && <p className="mt-1 text-xs text-red-300">{errors.consent}</p>}
                </div>

                <div className="md:col-span-2 mt-2 flex items-center gap-3">
                  <Button type="submit" disabled={submitting}>
                    {submitting ? "Sending…" : "Send message"}
                  </Button>
                  <Link
                    href="mailto:info@enocsi.com"
                    className="text-sm text-white/80 hover:text-white"
                  >
                    Or email info@enocsi.com
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Side Panel */}
          <div className="lg:sticky lg:top-20">
            <Card className="!border-accent/15 bg-gradient-to-tl from-[rgba(0,212,255,0.06)] to-[rgba(168,85,247,0.06)] backdrop-blur-xl">
              <CardContent className="p-5">
                <p className="text-sm font-semibold text-white">Contact options</p>

                <div className="mt-4 space-y-4 text-sm text-white/80">
                  <div>
                    <p className="font-medium text-white">Sales</p>
                    <Link href="mailto:sales@enocsi.com" className="hover:text-white">
                      sales@enocsi.com
                    </Link>
                    <p className="text-white/60">Pricing, demos, enterprise plans</p>
                  </div>
                  <div>
                    <p className="font-medium text-white">Support</p>
                    <Link href="mailto:support@enocsi.com" className="hover:text-white">
                      support@enocsi.com
                    </Link>
                    <p className="text-white/60">Help with setup and issues</p>
                  </div>
                  <div>
                    <p className="font-medium text-white">Security</p>
                    <Link href="mailto:info@enocsi.com" className="hover:text-white">
                      info@enocsi.com
                    </Link>
                    <p className="text-white/60">Report a vulnerability or incident</p>
                  </div>
                </div>

                <hr className="my-6 border-white/10" />

                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-linear-to-tr from-accent via-accent-via to-accent-secondary p-3">
                    <Shield className="h-5 w-5 text-white" />
                  </div>
                  <p className="text-sm text-white/80">
                    We aim to respond within <span className="text-white font-medium">1–2 business days</span>.
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href="/terms-of-use"
                    className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white"
                  >
                    Read Terms of Use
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

      <div className="border-t-accent/15 mx-auto mt-10 max-w-screen-2xl border-t-2 pt-1.5">
        <ActionBanner
          title="Prefer a quick call?"
          description="Tell us your availability and we’ll arrange a short demo tailored to your needs."
          primaryAction={{}}
          secondaryAction={{ label: "Explore Services", link: "/#services" }}
        />
      </div>

      <SiteFooter container={true} />
    </>
  );
}
