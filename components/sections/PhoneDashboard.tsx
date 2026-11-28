const trips = [
  { time: "07:30", route: "Hotel → Bagdogra Airport", car: "Car 2", state: "Done" },
  { time: "10:15", route: "NJP Station → Hotel", car: "Car 1", state: "On the way" },
  { time: "13:00", route: "Hotel → Tiger Hill tour", car: "Car 3", state: "Assigned" },
  { time: "16:45", route: "Bagdogra Airport → Hotel", car: "—", state: "Needs car" },
] as const;

const stateStyle: Record<(typeof trips)[number]["state"], string> = {
  Done: "bg-white/5 text-haze",
  "On the way": "bg-emerald-400/12 text-emerald-300",
  Assigned: "bg-sky-400/10 text-sky-300",
  "Needs car": "bg-ember/15 text-ember",
};

/** Drawn phone showing the kind of screen the transport dashboard gives a hotel. Not real data. */
export function PhoneDashboard() {
  return (
    <div
      role="img"
      aria-label="Illustration of a phone showing a hotel transport dashboard: four pickups and drops for today, each with a time, route, car and status."
      className="relative rounded-[2.6rem] border border-white/15 bg-night p-2.5 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]"
    >
      <div aria-hidden="true" className="absolute -inset-8 -z-10 rounded-[3rem] bg-ember/10 blur-3xl" />
      <div className="overflow-hidden rounded-[2.1rem] bg-[linear-gradient(180deg,#0d1a33,#08111f)]">
        <div className="flex items-center justify-between px-6 pt-3 text-[10px] text-haze" aria-hidden="true">
          <span>9:41</span>
          <span className="h-4 w-20 rounded-full bg-black/60" />
          <span>5G</span>
        </div>
        <div className="px-4 pb-5 pt-4" aria-hidden="true">
          <p className="text-[10px] uppercase tracking-[0.22em] text-haze">Transport · Today</p>
          <p className="mt-1 font-display text-2xl text-snow">4 trips</p>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            {[
              ["1", "Done"],
              ["2", "Scheduled"],
              ["1", "Needs car"],
            ].map(([n, l]) => (
              <div key={l} className="rounded-xl bg-white/[0.04] px-1 py-2">
                <p className="font-semibold text-snow">{n}</p>
                <p className="text-[10px] text-haze">{l}</p>
              </div>
            ))}
          </div>
          <ul className="mt-4 space-y-2">
            {trips.map((t) => (
              <li key={t.time} className="rounded-2xl border border-white/8 bg-white/[0.03] p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-snow">{t.time}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${stateStyle[t.state]}`}>{t.state}</span>
                </div>
                <p className="mt-1 text-xs text-mist">{t.route}</p>
                <p className="mt-0.5 text-[10px] text-haze">{t.car}</p>
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-full bg-ember py-2 text-center text-xs font-semibold text-night">+ Add a pickup</div>
        </div>
      </div>
    </div>
  );
}
