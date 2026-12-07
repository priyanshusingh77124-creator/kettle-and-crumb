import { cafe } from "@/data/cafe";
import { whatsappLink } from "@/lib/format";

function ChaiGlass() {
  return (
    <svg
      viewBox="0 0 240 260"
      className="h-auto w-36 sm:w-48 md:w-full md:max-w-[17rem]"
      aria-hidden="true"
      focusable="false"
    >
      {/* steam */}
      <g fill="none" stroke="var(--color-enamel)" strokeWidth="5" strokeLinecap="round">
        <path className="steam-curl" d="M92 78c-12-14 12-22 0-38s10-24 0-34" />
        <path className="steam-curl" d="M120 74c-12-14 12-22 0-38s10-24 0-34" />
        <path className="steam-curl" d="M148 78c-12-14 12-22 0-38s10-24 0-34" />
      </g>
      {/* saucer */}
      <ellipse cx="120" cy="232" rx="104" ry="18" fill="var(--color-gulab)" />
      <ellipse cx="120" cy="226" rx="78" ry="11" fill="var(--color-steam)" stroke="var(--color-chai)" strokeWidth="3" />
      {/* cutting-chai glass */}
      <path d="M66 96h108l-14 128H80z" fill="#fff" stroke="var(--color-chai)" strokeWidth="4" strokeLinejoin="round" />
      <path d="M71 124h98l-11 98H82z" fill="#C98A4B" />
      <path d="M71 124h98l-1.6 14H72.6z" fill="#E9C9A0" />
      {/* glass facets */}
      <g stroke="var(--color-chai)" strokeWidth="2" opacity="0.35">
        <path d="M95 98l3 124M120 98v124M145 98l-3 124" />
      </g>
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-10 pb-12 sm:px-8 md:grid-cols-[1.4fr_1fr] md:pt-16 md:pb-24">
        <div>
          <p className="text-lg font-semibold">{cafe.tagline}</p>
          <h1 className="mt-4 max-w-[14ch] font-display text-[2.75rem] leading-[1.05] sm:text-6xl lg:text-7xl">
            {cafe.hero.headline}
          </h1>
          <p className="mt-6 max-w-[40ch] text-lg sm:text-xl">{cafe.hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#menu"
              className="rounded-full bg-enamel px-6 py-3.5 font-semibold text-white transition-colors hover:bg-chai"
            >
              {cafe.hero.menuCta}
            </a>
            <a
              href={whatsappLink(cafe.contact.whatsapp, cafe.contact.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-chai px-6 py-3 font-semibold transition-colors hover:bg-chai hover:text-white"
            >
              {cafe.hero.orderCta}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
        <div className="flex justify-start md:justify-end">
          <ChaiGlass />
        </div>
      </div>
    </section>
  );
}
