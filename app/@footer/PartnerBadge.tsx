import Image from "next/image";
import { useState } from "react";

export function PartnerBadge() {
  const [err, setErr] = useState(false);
  if (err) return null;

  return (
    <div className="inline-flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2 backdrop-blur">
      <div className="rounded-md bg-white/70 p-1.5 shadow-sm">
        <Image
          src="/itu-cekirdek.png"
          alt="İTÜ Çekirdek"
          width={120}
          height={80}
          sizes="(min-width:1024px) 11rem, 10rem"
          onError={() => setErr(true)}
          priority
        />
      </div>

      {/* <span className="text-xs md:text-sm text-white/90">
        Incubated at İTÜ Çekirdek
      </span> */}
    </div>
  );
}
