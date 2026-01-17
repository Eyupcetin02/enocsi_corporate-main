import { Button } from "#/packages/ui/src/components/button"
import Link from "next/link"

type CTA = { label: string; link: string };
type MaybeCTA = Partial<CTA> | null | undefined;

const data = {
  title: "Ready to Secure Your Dependencies?",
  description:
    "Start protecting your software supply chain today with ENOCSI SCA. Get complete visibility into your open source risks.",
  primaryAction: {
    label: "Start Free Trial",
    link: "https://app.enocsi.com/",
  },
  secondaryAction: {
    label: "Schedule Demo",
    link: "https://calendly.com/enocsi-sales/30min",
  },
}

interface ActionBannerProps {
  title?: string;
  description?: string;
  primaryAction?: MaybeCTA;
  secondaryAction?: MaybeCTA;
}

export default function ActionBanner ({
  title = data.title,
  description = data.description,
  primaryAction = data.primaryAction,
  secondaryAction = data.secondaryAction,
}: ActionBannerProps) {
  const p = primaryAction === undefined ? data.primaryAction : primaryAction;
  const s = secondaryAction === undefined ? data.secondaryAction : secondaryAction;

  return (
    <div className="bg-gradient-to-br from-[rgba(0,212,255,0.1)] to-[rgba(168,85,247,0.1)] text-center mx-auto w-full pt-30 px-4 pb-20">
      <div className="max-w-6xl !m-auto">
        <div>
          <h2 className="text-[2.5rem] font-bold mb-4 text-white">{title}</h2>
          <p className="text-[1.1rem] text-white/80 mb-8 ml-auto mr-auto">{description}</p>
          <div className="flex gap-4 flex-wrap justify-center">
            {p?.label &&
              <Button>
                <Link href={p.link || "#"}>
                  {p.label}
                </Link>
              </Button>
            }
            {s?.label &&
              <button
                className="bg-transparent text-white border border-white/20 px-6 py-3 rounded-md font-medium cursor-pointer transition-all duration-300 text-[0.9rem] hover:border-[#00d4ff] hover:text-[#00d4ff]"
              >
                <Link href={s.link || "#"}>
                  {s.label}
                </Link>
              </button>
            }
          </div>
        </div>
      </div>
    </div>
  )
}
