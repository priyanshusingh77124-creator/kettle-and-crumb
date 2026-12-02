import { cafe } from "@/data/cafe";

// Placeholder page: proves fonts, colour tokens and cafe.ts are wired up.
// Replaced by the real sections in the build phase.
export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-3xl px-6 py-20 sm:py-28">
        <h1 className="font-display text-5xl leading-tight sm:text-6xl">
          {cafe.name}
        </h1>
        <p className="mt-4 max-w-prose text-xl">{cafe.tagline}</p>
        <p className="mt-6 max-w-prose">{cafe.hero.intro}</p>
      </section>

      <section className="flex-1 bg-enamel text-white">
        <div className="mx-auto w-full max-w-3xl px-6 py-14">
          <h2 className="font-display text-3xl">Opening hours</h2>
          <dl className="mt-6 space-y-3">
            {cafe.hours.map((h) => (
              <div key={h.days} className="flex flex-col gap-1 border-b border-white/20 pb-3 sm:flex-row sm:justify-between sm:gap-6">
                <dt>{h.days}</dt>
                <dd className="font-semibold tabular-nums text-haldi">
                  {h.open} to {h.close}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-sm text-white/80">
            Full site coming soon. {cafe.demoNotice}
          </p>
        </div>
      </section>
    </main>
  );
}
