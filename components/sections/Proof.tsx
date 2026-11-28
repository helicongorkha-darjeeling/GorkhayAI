import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { site } from "@/lib/site";
import { LeadFlow } from "./LeadFlow";
import { LiveScreenshot } from "./LiveScreenshot";
import { PhoneDashboard } from "./PhoneDashboard";

type Status = "Live" | "In progress";

const mainali: { name: string; status: Status; body: string; href?: string }[] = [
  {
    name: "Transport dashboard",
    status: "Live",
    body: "Pickups and drops in one place. Staff and owners see which car is going where, and when, from any phone.",
  },
  {
    name: "Internal visibility tools",
    status: "Live",
    body: "Owners see what is happening across the hotel at a glance, from anywhere, without calling the front desk.",
  },
  {
    name: "Hotel website",
    status: "Live",
    body: "A fast, mobile-first site where every enquiry lands in a leads table the front desk calls back.",
    href: site.caseStudyUrl,
  },
  {
    name: "Front desk software",
    status: "In progress",
    body: "Check-ins, room status and guest records, built around how this front desk already works.",
  },
];

const shipLog: { name: string; url: string; kind: string; tag: string }[] = [
  { name: "Hills Tour and Travels", url: "https://hillstourandtravels.com", kind: "Tourism", tag: "Collaboration" },
  { name: "Homestay Samaj", url: "https://homestaysamaj.gorkhayai.com", kind: "Homestay network", tag: "Pro bono" },
  { name: "Lamahata High School", url: "https://lamahatahighschool.in", kind: "Education", tag: "Pro bono" },
  { name: "Bishwakarma Samaj", url: "https://bishwakarmasamaj.in", kind: "Community", tag: "Pro bono" },
  { name: "AI for Students", url: "https://aiforstudents.online", kind: "AI learning", tag: "Pro bono" },
];

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function StatusPill({ status }: { status: Status }) {
  const live = status === "Live";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
        live ? "bg-emerald-400/10 text-emerald-300" : "bg-ember/12 text-ember"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${live ? "bg-emerald-400" : "bg-ember"}`} aria-hidden="true" />
      {status}
    </span>
  );
}

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M5 11L11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Proof() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative scroll-mt-20 py-24 md:py-36">
      <div className="container-x">
        <SectionHeading
          id="work-title"
          eyebrow="Work · Portfolio"
          title={
            <>
              Software that runs <span className="italic text-mist">real hotels.</span>
            </>
          }
          intro="Mainali Hospitality runs Hotel Teesta in Darjeeling. We started with their website, then built the tools their team uses every day: a transport dashboard and owner views, all on the phone. Front desk software is next."
        />

        {/* Featured client */}
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div className="reveal mx-auto w-full max-w-[19rem] lg:sticky lg:top-28">
            <PhoneDashboard />
            <p className="mt-4 text-center text-xs leading-relaxed text-haze">
              Illustration of the transport dashboard. Guest and driver details are hidden.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <div className="reveal flex flex-wrap items-center gap-3">
              <p className="font-display text-3xl text-snow">Mainali Hospitality</p>
              <span className="text-sm text-haze">Hotel Teesta · Darjeeling</span>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {mainali.map((m) => (
                <li key={m.name} className="reveal">
                  <article className="glass flex h-full flex-col rounded-3xl p-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-semibold text-snow">{m.name}</h3>
                      <StatusPill status={m.status} />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-mist">{m.body}</p>
                    {m.href ? (
                      <a
                        href={m.href}
                        target="_blank"
                        rel="noopener"
                        className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-3 text-sm font-semibold text-ember transition-colors hover:text-ember-soft"
                      >
                        {host(m.href)} <ExternalIcon />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : null}
                  </article>
                </li>
              ))}
            </ul>

            <TiltCard className="rounded-3xl" max={6}>
              <a
                href={site.caseStudyUrl}
                target="_blank"
                rel="noopener"
                className="group block overflow-hidden rounded-3xl border border-white/10 bg-navy-800 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]"
              >
                <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="ml-3 truncate rounded-full bg-night/70 px-3 py-1 text-xs text-haze">
                    mainalihospitality.com
                  </span>
                  <span className="ml-auto flex items-center gap-1.5 text-xs text-ember">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember" /> Live
                  </span>
                </div>
                <LiveScreenshot />
                <span className="sr-only">Visit the Hotel Teesta website (opens in a new tab)</span>
              </a>
            </TiltCard>
            <LeadFlow />
          </div>
        </div>

        {/* Ship log from the founder's portfolio */}
        <div className="mt-24">
          <div className="reveal flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Also built in the hills</p>
              <h3 className="h-display mt-3 text-3xl md:text-4xl">More from the ship log</h3>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-haze">
              Tourism, schools and community projects across Darjeeling. Many of them pro bono, because the hills
              deserve good software too.
            </p>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shipLog.map((p) => (
              <li key={p.url} className="reveal">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener"
                  className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-ember/40 hover:bg-white/[0.04]"
                >
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="uppercase tracking-[0.18em] text-haze">{p.kind}</span>
                    <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-mist">{p.tag}</span>
                  </div>
                  <p className="mt-5 font-display text-2xl text-snow">{p.name}</p>
                  <p className="mt-auto flex items-center gap-1.5 pt-4 text-sm text-mist transition-colors group-hover:text-ember">
                    {host(p.url)} <ExternalIcon />
                    <span className="sr-only">(opens in a new tab)</span>
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
