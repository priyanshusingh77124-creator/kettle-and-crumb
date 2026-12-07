"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { cafe, type MenuItem } from "@/data/cafe";
import { formatINR } from "@/lib/format";

/** Indian food-label mark: green dot = vegetarian, brown triangle = non-vegetarian */
export function DietMark({ veg }: { veg: boolean }) {
  const label = veg ? cafe.menuSection.vegLabel : cafe.menuSection.nonVegLabel;
  const colour = veg ? "#15803D" : "#9A3412";
  return (
    <span className="inline-flex shrink-0" title={label}>
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
        <rect x="0.5" y="0.5" width="13" height="13" rx="1.5" fill="#fff" stroke={colour} strokeWidth="1.5" />
        {veg ? <circle cx="7" cy="7" r="3.2" fill={colour} /> : <path d="M7 3.4l3.4 6H3.6z" fill={colour} />}
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}

function Item({ item }: { item: MenuItem }) {
  return (
    <li>
      <div className="flex items-baseline gap-2">
        <span className="flex items-baseline gap-2 font-display text-lg leading-snug">
          <DietMark veg={item.veg} />
          {item.name}
        </span>
        <span
          className="min-w-6 flex-1 -translate-y-[0.3em] border-b-2 border-dotted border-white/40"
          aria-hidden="true"
        />
        <span className="font-semibold tabular-nums text-haldi">{formatINR(item.price)}</span>
      </div>
      {item.description && (
        <p className="mt-0.5 pl-[22px] text-[0.9375rem] leading-snug text-white/80">{item.description}</p>
      )}
    </li>
  );
}

/**
 * Below 1024px: tabs, so phones don't scroll past fifteen items to reach "Plates".
 * From 1024px: all three sections side by side, like a price board.
 */
export function MenuCategories() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = cafe.menu.length;

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    let next: number | undefined;
    if (step) next = (active + step + count) % count;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = count - 1;
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      <div
        role="tablist"
        aria-label={cafe.menuSection.tabsLabel}
        className="mt-8 flex flex-wrap gap-2 lg:hidden"
        onKeyDown={onKeyDown}
      >
        {cafe.menu.map((cat, i) => (
          <button
            key={cat.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`tab-${cat.id}`}
            role="tab"
            type="button"
            aria-selected={active === i}
            aria-controls={`panel-${cat.id}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={`rounded-full border-2 px-4 py-2 font-semibold whitespace-nowrap transition-[background-color,color,transform] duration-150 ease-snappy active:scale-[0.97] ${
              active === i
                ? "border-haldi bg-haldi text-chai"
                : "border-white/40 text-white hover:border-white"
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-x-12 gap-y-12 lg:mt-10 lg:grid-cols-3">
        {cafe.menu.map((cat, i) => (
          <div
            key={cat.id}
            id={`panel-${cat.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${cat.id}`}
            className={active === i ? "" : "hidden lg:block"}
          >
            <h3 className="hidden border-b-2 border-haldi pb-2 font-display text-2xl text-haldi lg:block">
              {cat.title}
            </h3>
            <ul className="space-y-5 lg:mt-5">
              {cat.items.map((item) => (
                <Item key={item.name} item={item} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
