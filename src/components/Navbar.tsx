"use client";

import { useEffect, useState } from "react";
import { cafe } from "@/data/cafe";
import { whatsappLink } from "@/lib/format";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        solid ? "bg-enamel text-white shadow-md" : "bg-steam text-chai"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <a
          href="#hero"
          className="font-display text-xl"
          onClick={() => setOpen(false)}
        >
          {cafe.name}
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {cafe.nav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="underline-offset-8 decoration-2 hover:underline"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={whatsappLink(cafe.contact.whatsapp, cafe.contact.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-full px-5 py-2.5 font-semibold transition-[background-color,color,transform] duration-150 ease-snappy active:scale-[0.97] ${
                solid
                  ? "bg-haldi text-chai hover:bg-white"
                  : "bg-enamel text-white hover:bg-chai"
              }`}
            >
              {cafe.hero.orderCta}
              <span className="sr-only"> {cafe.newTab}</span>
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-md lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-white/20 lg:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-3 sm:px-8">
            {cafe.nav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-3 text-lg"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
