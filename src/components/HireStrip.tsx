"use client";

import { useState, useSyncExternalStore } from "react";
import { cafe } from "@/data/cafe";

const never = () => () => {};
/** Hidden on ?plain, and during a personal preview, which has its own bar */
const openedPlain = () => {
  const params = new URLSearchParams(window.location.search);
  let preview = params.has("for");
  try {
    preview ||= sessionStorage.getItem("headscratch-preview") !== null;
  } catch {
    // Storage can be blocked
  }
  return params.has("plain") || preview;
};

/**
 * Thin "want a site like this?" strip above the navbar, pointing to the
 * designer's portfolio. Renders nothing until `cafe.hireStrip.href` is set.
 * Dismissal lasts for the current visit only, so there's no layout shift on load.
 * Opening the site with ?plain hides it, for freelance sites that don't allow contact links.
 */
export function HireStrip() {
  const [hidden, setHidden] = useState(false);
  const plain = useSyncExternalStore(never, openedPlain, () => false);
  const { message, linkLabel, href, dismissLabel } = cafe.hireStrip;
  if (!href || hidden || plain) return null;

  return (
    <aside aria-label={linkLabel} className="bg-chai text-white">
      <div className="mx-auto flex max-w-6xl items-center gap-3 py-2 pr-2 pl-5 text-[0.9375rem] leading-snug sm:pr-4 sm:pl-8">
        <p className="flex-1">
          {message}{" "}
          <a
            href={href}
            target="_blank"
            rel="noopener"
            className="font-semibold whitespace-nowrap text-haldi underline decoration-2 underline-offset-4 hover:text-white"
          >
            {linkLabel}
            <span className="sr-only"> {cafe.newTab}</span>
          </a>
        </p>
        <button
          type="button"
          onClick={() => setHidden(true)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-white/10"
        >
          <span className="sr-only">{dismissLabel}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </aside>
  );
}
