import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { PickService } from "@/components/ui/PickService";
import type { Interest } from "@/lib/leadOptions";
import { cardMonthlyLine, cardPrice, cardRange, startingPrice } from "@/lib/pricing";

const services: { name: Interest; body: string; points: string[]; icon: React.ReactNode }[] = [
  {
    name: "Hotel Software",
    body: "Your own front and back office, built around how your hotel actually runs. Front desk, transport, rooms and reports, open on any phone, wherever you are in the world.",
    points: [
      "Front desk and check-ins",
      "Transport and pickup dashboard",
      "Owner view of the day, live",
      "Works on any phone, no app store",
    ],
    icon: <path d="M7 2h10a2 2 0 012 2v16a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2zM9 7h6M9 11h6M9 15h3M11 19h2" />,
  },
  {
    name: "Website",
    body: "A fast, beautiful site that shows your rooms, views and food, ranks on Google and turns visitors into enquiries.",
    points: ["Mobile-first design", "Room and rate pages", "Google-ready SEO"],
    icon: <path d="M3 5h18v14H3zM3 9h18M7 7h.01" />,
  },
  {
    name: "AI Booking Bot",
    body: "A bot on your site and WhatsApp that answers guest questions day and night and collects booking details.",
    points: ["Answers common guest questions", "Captures name, dates, phone", "Hands off to your staff"],
    icon: <path d="M12 3v3M7 8h10a3 3 0 013 3v5a3 3 0 01-3 3H7a3 3 0 01-3-3v-5a3 3 0 013-3zM9 13h.01M15 13h.01" />,
  },
  {
    name: "Monthly Management",
    body: "Website upkeep, or full management of hosting, your Google Business Profile, leads and payments.",
    points: ["Content and rate updates", "Bot and lead monitoring", "Monthly lead report"],
    icon: <path d="M4 19V9M10 19V5M16 19v-7M22 19H2" />,
  },
  {
    name: "Training",
    body: "Hands-on sessions so you and your front desk know how to use the lead sheet, the bot and the website.",
    points: ["On-site or video call", "Simple written guides", "Follow-up support"],
    icon: <path d="M2 8l10-5 10 5-10 5zM6 10v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />,
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative scroll-mt-20 overflow-hidden band py-24 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-1/4 h-[480px] w-[480px] rounded-full bg-ember/10 blur-[120px]" />
      <div className="container-x relative">
        <SectionHeading
          id="services-title"
          eyebrow="Services"
          title="Run the hotel inside, win guests outside"
          intro="Internal software for your team, and the website and booking bot your guests see. Pick one, or let us run the whole system. Everything is set up for your property, not a template."
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const price = cardPrice(s.name);
            const monthly = cardMonthlyLine(s.name);
            const range = cardRange(s.name);
            return (
              <li key={s.name} className={i === 0 ? "reveal h-full sm:col-span-2" : "reveal h-full"}>
                <TiltCard className="h-full rounded-3xl">
                  <article className="glass flex h-full flex-col rounded-3xl p-6 transition-colors duration-300 hover:border-ember/40" style={{ transform: "translateZ(30px)" }}>
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ember/12 text-ember">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          {s.icon}
                        </svg>
                      </span>
                      <span className="font-display text-3xl text-navy-600" aria-hidden="true">
                        0{i + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 text-xl font-semibold">
                      {s.name}
                      {i === 0 ? <span className="ml-2 align-middle rounded-full bg-ember/15 px-2.5 py-0.5 text-xs font-medium text-ember">Our core work</span> : null}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-mist">{s.body}</p>
                    <ul className={i === 0 ? "mb-6 mt-5 grid gap-2 text-sm text-mist sm:grid-cols-2" : "mb-6 mt-5 space-y-2 text-sm text-mist"}>
                      {s.points.map((p) => (
                        <li key={p} className="flex gap-2">
                          <span aria-hidden="true" className="text-ember">·</span>
                          {p}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto border-t border-white/10 pt-5">
                      <p className="text-sm text-haze">{price.custom ? "Pricing" : "Starting from"}</p>
                      <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
                        <span className="font-display text-3xl text-snow">{startingPrice(price)}</span>
                        <span className="text-sm text-haze">{price.unit}</span>
                      </p>
                      {monthly ? <p className="mt-1 text-sm text-mist">{monthly}</p> : null}
                      {range ? <p className="mt-2 text-xs leading-relaxed text-haze">{range}</p> : null}
                      <PickService
                        service={s.name}
                        className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ember transition-colors hover:text-ember-soft"
                      >
                        Get started <span aria-hidden="true">→</span>
                        <span className="sr-only">with {s.name}</span>
                      </PickService>
                    </div>
                  </article>
                </TiltCard>
              </li>
            );
          })}
        </ul>
        <p className="reveal mt-8 max-w-3xl text-sm leading-relaxed text-haze">
          Hotel software is scoped after a free call, because every property runs differently. Prices exclude GST. WhatsApp message fees charged by Meta are passed on at cost. Taking more than one service? We quote it as one package after a free call.
        </p>
      </div>
    </section>
  );
}
