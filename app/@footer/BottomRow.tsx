import Link from "next/link";

export function BottomRow() {
  return (
    <>
      {/* Divider */}
      <hr className="mt-10 border-white/10" />

      {/* Bottom row — (beğendiğin bölüm) */}
      <div className="mt-6 flex flex-col items-start justify-between gap-4 text-sm text-white/60 md:flex-row md:items-center">
        <p>© {new Date().getFullYear()} ENOCSI. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/privacy-policy" className="hover:text-white">Privacy</Link>
          <span className="text-white/35" aria-hidden>•</span>
          <Link href="/terms-of-use" className="hover:text-white">Terms</Link>
          <span className="text-white/35" aria-hidden>•</span>
          <Link href="/cookie-policy" className="hover:text-white">Cookies</Link>
          <span className="text-white/35" aria-hidden>•</span>
          <a href="#top" className="rounded-full border border-white/15 bg-white/5 px-3 py-1 hover:text-white"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Back to top
          </a>
        </div>
      </div>
    </>
  );
}
