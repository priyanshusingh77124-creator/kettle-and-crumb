import { cafe } from "@/data/cafe";
import { formatINR } from "@/lib/format";

/** Indian food-label mark: green dot = vegetarian, brown triangle = non-vegetarian */
function DietMark({ veg }: { veg: boolean }) {
  const label = veg ? cafe.menuSection.vegLabel : cafe.menuSection.nonVegLabel;
  const colour = veg ? "#15803D" : "#9A3412";
  return (
    <span className="inline-flex shrink-0" title={label}>
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
        <rect x="0.5" y="0.5" width="13" height="13" rx="1.5" fill="#fff" stroke={colour} strokeWidth="1.5" />
        {veg ? (
          <circle cx="7" cy="7" r="3.2" fill={colour} />
        ) : (
          <path d="M7 3.4l3.4 6H3.6z" fill={colour} />
        )}
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}

export function MenuBoard() {
  const { heading, intro, note, vegLabel, nonVegLabel } = cafe.menuSection;
  return (
    <section id="menu" aria-labelledby="menu-heading">
      <div className="mx-auto max-w-6xl px-3 pb-16 sm:px-8 md:pb-24">
        <div className="tile-checks rounded-lg p-3 sm:p-4">
          <div className="rounded-md bg-enamel px-5 py-10 text-white sm:px-10 sm:py-14">
            <h2 id="menu-heading" className="font-display text-3xl sm:text-5xl">
              {heading}
            </h2>
            <p className="mt-3 max-w-[55ch] text-white/85">{intro}</p>

            <div className="mt-10 grid gap-x-12 gap-y-12 lg:grid-cols-3">
              {cafe.menu.map((cat) => (
                <div key={cat.id}>
                  <h3 className="border-b-2 border-haldi pb-2 font-display text-2xl text-haldi">
                    {cat.title}
                  </h3>
                  <ul className="mt-5 space-y-5">
                    {cat.items.map((item) => (
                      <li key={item.name}>
                        <div className="flex items-baseline gap-2">
                          <span className="flex items-baseline gap-2 font-display text-lg leading-snug">
                            <DietMark veg={item.veg} />
                            {item.name}
                          </span>
                          <span
                            className="min-w-6 flex-1 translate-y-[-0.3em] border-b-2 border-dotted border-white/40"
                            aria-hidden="true"
                          />
                          <span className="font-semibold tabular-nums text-haldi">
                            {formatINR(item.price)}
                          </span>
                        </div>
                        {item.description && (
                          <p className="mt-0.5 pl-[22px] text-[0.9375rem] leading-snug text-white/80">
                            {item.description}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-col gap-3 border-t border-white/20 pt-6 text-sm text-white/85 sm:flex-row sm:items-center sm:justify-between">
              <p>{note}</p>
              <p className="flex shrink-0 items-center gap-4 whitespace-nowrap" aria-hidden="true">
                <span className="flex items-center gap-1.5"><DietMark veg /> {vegLabel}</span>
                <span className="flex items-center gap-1.5"><DietMark veg={false} /> {nonVegLabel}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
