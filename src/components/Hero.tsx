import Image from "next/image";
import { cafe } from "@/data/cafe";
import { whatsappLink } from "@/lib/format";
import { OpenBadge } from "./OpenBadge";

function ChaiGlass() {
  return (
    <svg viewBox="0 0 240 260" className="h-auto w-full" aria-hidden="true" focusable="false">
      {/* steam: the page's one ambient animation */}
      <g fill="none" stroke="var(--color-enamel)" strokeWidth="9" strokeLinecap="round">
        <path className="steam-curl" d="M92 78c-12-14 12-22 0-38s10-24 0-34" />
        <path className="steam-curl" d="M120 74c-12-14 12-22 0-38s10-24 0-34" />
        <path className="steam-curl" d="M148 78c-12-14 12-22 0-38s10-24 0-34" />
      </g>
      <ellipse cx="120" cy="232" rx="104" ry="18" fill="var(--color-gulab)" />
      <ellipse cx="120" cy="226" rx="78" ry="11" fill="var(--color-steam)" stroke="var(--color-chai)" strokeWidth="5" />
      <path d="M66 96h108l-14 128H80z" fill="#fff" stroke="var(--color-chai)" strokeWidth="6" strokeLinejoin="round" />
      <path d="M71 124h98l-11 98H82z" fill="#C98A4B" />
      <path d="M71 124h98l-1.6 14H72.6z" fill="#E9C9A0" />
      <g stroke="var(--color-chai)" strokeWidth="3" opacity="0.35">
        <path d="M95 98l3 124M120 98v124M145 98l-3 124" />
      </g>
    </svg>
  );
}

const pressable =
  "rounded-full px-6 py-3.5 font-semibold transition-[background-color,color,transform] duration-150 ease-snappy active:scale-[0.97]";

export function Hero() {
  const { hero } = cafe;
  return (
    <section id="hero" className="overflow-x-clip">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-8 pb-16 sm:px-8 md:grid-cols-[1.2fr_1fr] md:gap-10 md:pt-14 md:pb-24">
        <div>
          <p className="text-lg font-semibold">{cafe.tagline}</p>
          <h1 className="mt-4 max-w-[14ch] font-display text-[2.75rem] leading-[1.05] text-balance sm:text-6xl lg:text-7xl">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-[40ch] text-lg text-pretty sm:text-xl">{hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#menu" className={`${pressable} bg-enamel text-white hover:bg-chai`}>
              {hero.menuCta}
            </a>
            <a
              id="hero-order"
              href={whatsappLink(cafe.contact.whatsapp, cafe.contact.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${pressable} border-2 border-chai py-3 hover:bg-chai hover:text-white`}
            >
              {hero.orderCta}
              <span className="sr-only"> {cafe.newTab}</span>
            </a>
          </div>
          <div className="mt-6">
            <OpenBadge />
          </div>
        </div>

        {/* Arched frame, after the arched windows of the old Irani cafés */}
        <div className="relative ml-auto w-[82%] max-w-[26rem] md:w-full">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-3 -translate-y-3 rounded-t-full border-2 border-gulab sm:translate-x-4 sm:-translate-y-4"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-chai/10">
            <Image
              src={hero.photo.src}
              alt={hero.photo.alt}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 768px) 416px, 82vw"
              className="object-cover object-[50%_35%]"
            />
          </div>
          <div className="absolute -bottom-6 -left-8 w-24 rounded-full border-2 border-chai bg-steam p-3 sm:-left-10 sm:w-28">
            <ChaiGlass />
          </div>
        </div>
      </div>
    </section>
  );
}
