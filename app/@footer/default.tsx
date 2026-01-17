"use client";

import Link from "next/link";
import { Picture } from "#/packages/ui/src/components/picture";
import logo from "#/packages/ui/src/static/logo.svg";
import logoDark from "#/packages/ui/src/static/logo-dark.svg";
import { PartnerBadge } from "./PartnerBadge";
import { BottomRow } from "./BottomRow";
import { cn } from "#/packages/ui/src/lib/utils";


export default function SiteFooter({ container = false }: { container?: boolean }) {
  return (
    <footer className={cn(
      "relative text-white mt-2 border-t border-white/10",
      !container && "bg-black/20",
      container && "container mx-auto px-4 py-12"
    )}>
      {/* soft radial accent */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(900px_360px_at_50%_-10%,rgba(0,212,255,0.10),transparent_70%)]" />

      <div className={cn(!container && "container mx-auto px-4 py-12")}>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" aria-label="ENOCSI" className="inline-block">
              <Picture imgSrc={{ src: logo, darkSrc: logoDark }} alt="ENOCSI" height={42} priority />
            </Link>
            <p className="mt-3 max-w-md text-sm text-white/70">
              Secure the software supply chain with continuous analysis, policy enforcement,
              and actionable remediation.
            </p>
          </div>

          {/* Links */}
          <div className="lg:col-span-4">
            <div className="grid grid-cols-2 gap-8">
              {/* Product */}
              <nav aria-label="Product">
                <p className="text-sm font-semibold">Product</p>
                <ul className="mt-3 space-y-2">
                  <li><Link href="/sca" className="text-sm text-white/80 hover:text-white">SCA</Link></li>
                  <li><Link href="/host-tool" className="text-sm text-white/80 hover:text-white">Host</Link></li>
                  <li><Link href="/host-tool#tool" className="text-sm text-white/80 hover:text-white">Tool</Link></li>
                  <li><Link href="/license" className="text-sm text-white/80 hover:text-white">Licence</Link></li>
                  {/* <li><Link href="/#choosen-driven" className="text-sm text-white/80 hover:text-white">Choice-Driven</Link></li> */}
                </ul>
              </nav>

              {/* Company */}
              <nav aria-label="Company">
                <p className="text-sm font-semibold">Company</p>
                <ul className="mt-3 space-y-2">
                  <li><Link href="/about" className="text-sm text-white/80 hover:text-white">About</Link></li>
                  <li><Link href="/contact" className="text-sm text-white/80 hover:text-white">Contact</Link></li>
                  <li><Link href="/contracts" className="text-sm text-white/80 hover:text-white">Contracts</Link></li>
                </ul>
              </nav>
            </div>
          </div>

          {/* Partners */}
          <div className="lg:col-span-3">
            <p className="text-sm font-semibold">Partners</p>
            <div className="mt-3">
              <PartnerBadge />
            </div>
          </div>
        </div>

        <BottomRow />
      </div>
    </footer>
  );
}
