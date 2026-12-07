import Image from "next/image";
import { cafe } from "@/data/cafe";

export function About() {
  const { about } = cafe;
  return (
    <section id="about" aria-labelledby="about-heading" className="border-t border-chai/15">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.1fr_1fr] md:gap-16 md:py-24">
        <div>
          <h2 id="about-heading" className="font-display text-3xl text-balance sm:text-4xl">
            {about.heading}
          </h2>
          <div className="mt-6 max-w-[62ch] space-y-5 text-pretty">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
        <figure>
          <div className="relative aspect-[3/2] overflow-hidden rounded-md">
            <Image
              src={about.photo.src}
              alt={about.photo.alt}
              fill
              placeholder="blur"
              sizes="(min-width: 768px) 520px, 100vw"
              className="object-cover"
            />
          </div>
          {about.photo.caption && (
            <figcaption className="mt-3 border-l-4 border-gulab pl-3 text-[0.9375rem]">
              {about.photo.caption}
            </figcaption>
          )}
        </figure>
      </div>
    </section>
  );
}
