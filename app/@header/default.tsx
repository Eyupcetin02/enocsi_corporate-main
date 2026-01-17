"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Picture } from "#/packages/ui/src/components/picture";
import { Button } from "#/packages/ui/src/components/button";
import logo from "#/packages/ui/src/static/logo.svg";
import logoDark from "#/packages/ui/src/static/logo-dark.svg";

type Item = { id: string; href: string; label: string };

const services: Item[] = [
  { id: "sca", href: "/sca", label: "SCA" },
  { id: "host", href: "/host-tool", label: "Host" },
  { id: "tool", href: "/host-tool#tool", label: "Tool" },
  { id: "license", href: "/license", label: "License" },
  { id: "choosen-driven", href: "/sca#choosen-driven", label: "Choice-Driven" },
];

function NavLink({
  href,
  active,
  children,
  onClick,
}: {
  href: string;
  active?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={[
        "relative text-sm transition-colors",
        active ? "text-white" : "text-white/85 hover:text-white",
        // gradient underline
        "after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:origin-left",
        "after:bg-[linear-gradient(90deg,#00d4ff,#a855f7)]",
        active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
        "after:transition-transform",
      ].join(" ")}
    >
      {children}
    </Link>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={[
        "sticky top-0 z-50 border-b border-white/10 backdrop-blur",
        scrolled ? "bg-black/55 shadow-[0_8px_24px_rgba(0,0,0,0.35)]" : "bg-black/35",
      ].join(" ")}
    >
      {/* subtle top glow */}
      <div className="pointer-events-none absolute inset-x-0 -top-16 -z-10 h-32 bg-[radial-gradient(900px_300px_at_50%_120%,rgba(0,212,255,0.12),transparent_60%)]" />
      <nav className="container mx-auto flex items-center justify-between px-4 py-3">
        {/* Brand */}
        <Link href="/" aria-label="ENOCSI" className="shrink-0">
          <Picture imgSrc={{ src: logo, darkSrc: logoDark }} alt="ENOCSI" height={42} priority />
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {/* Services (hover dropdown) */}
          {/* <div className="relative group">
            <button className="inline-flex items-center gap-1 text-sm text-white/85 hover:text-white">
              Services <span className="text-xs">▼</span>
            </button>
            <div
              className={[
                "invisible absolute left-0 top-full mt-2 w-64 rounded-2xl p-2 opacity-0 transition-all",
                "bg-[#0b1628]/80 ring-1 ring-white/10 shadow-[0_12px_48px_rgba(0,0,0,0.55)]",
                "backdrop-blur-xl backdrop-saturate-150",
                "group-hover:visible group-hover:opacity-100",
              ].join(" ")}
            >
              {services.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className={[
                    "block rounded-lg px-3 py-2 text-sm",
                    "text-white/90 hover:text-white hover:bg-white/10",
                    pathname.startsWith("/sca") && s.href === "/sca" ? "bg-[rgba(0,212,255,0.12)] text-white" : "",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]/40",
                  ].join(" ")}
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div> */}

          <NavLink href="/about" active={pathname.startsWith("/about")}>About</NavLink>
          <NavLink href="/sca" active={pathname.startsWith("/sca")}>SCA</NavLink>
          <NavLink href="/sca#choosen-driven" active={pathname.startsWith("/sca#choosen-driven")}>Choice-Driven</NavLink>
          <NavLink href="/host-tool" active={pathname.startsWith("/host-tool")}>Host & Tool</NavLink>
          <NavLink href="/license" active={pathname.startsWith("/license")}>License</NavLink>
          <NavLink href="/contact" active={pathname.startsWith("/contact")}>Contact</NavLink>
        </div>

        {/* Desktop CTA — Demo */}
        <div className="hidden md:block">
          <Link href="https://calendly.com/enocsi-sales/30min">
            <Button className="relative">
              <span className="relative z-10">Book a Demo</span>
            </Button>
          </Link>
        </div>

        {/* Mobile burger */}
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white"
        >
          {open ? "×" : "≡"}
        </button>
      </nav>

      {/* Mobile sheet */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-black/70 backdrop-blur">
          <div className="container mx-auto px-4 py-4">
            {/* Services */}
            <div>
              <p className="text-xs uppercase tracking-wider text-white/50">Services</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {services.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    onClick={() => setOpen(false)}
                    className={[
                      "rounded-lg px-3 py-2 text-sm",
                      s.href === "/sca" && pathname.startsWith("/sca")
                        ? "bg-[rgba(0,212,255,0.12)] text-white"
                        : "bg-white/5 text-white/85",
                    ].join(" ")}
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Pages */}
            <div className="mt-5 grid grid-cols-2 gap-2">
              <Link href="/about" onClick={() => setOpen(false)} className="rounded-lg bg-white/5 px-3 py-2 text-sm text-white/85">About</Link>
              <Link href="/contact" onClick={() => setOpen(false)} className="rounded-lg bg-white/5 px-3 py-2 text-sm text-white/85">Contact</Link>
            </div>

            {/* CTA */}
            <div className="mt-4">
              <Link href="https://calendly.com/enocsi-sales/30min" onClick={() => setOpen(false)}>
                <Button className="w-full">Book a Demo</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
