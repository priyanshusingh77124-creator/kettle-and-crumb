import { cafe } from "@/data/cafe";
import { DietMark, MenuCategories } from "./MenuCategories";

export function MenuBoard() {
  const { heading, intro, note, vegLabel, nonVegLabel } = cafe.menuSection;
  return (
    <section id="menu" aria-labelledby="menu-heading">
      <div className="mx-auto max-w-6xl px-3 pb-16 sm:px-8 md:pb-24">
        {/* board-rise: the one scroll entrance on the page (CSS only, see globals.css) */}
        <div className="board-rise tile-checks rounded-lg p-3 sm:p-4">
          <div className="rounded-md bg-enamel px-5 py-10 text-white sm:px-10 sm:py-14">
            <h2 id="menu-heading" className="font-display text-3xl text-balance sm:text-5xl">
              {heading}
            </h2>
            <p className="mt-3 max-w-[55ch] text-pretty text-white/85">{intro}</p>

            <MenuCategories />

            <div className="mt-12 flex flex-col gap-3 border-t border-white/20 pt-6 text-sm text-white/85 sm:flex-row sm:items-center sm:justify-between">
              <p>{note}</p>
              <p className="flex shrink-0 items-center gap-4 whitespace-nowrap" aria-hidden="true">
                <span className="flex items-center gap-1.5">
                  <DietMark veg /> {vegLabel}
                </span>
                <span className="flex items-center gap-1.5">
                  <DietMark veg={false} /> {nonVegLabel}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
