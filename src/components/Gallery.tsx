import Image from "next/image";
import { cafe } from "@/data/cafe";

/**
 * Mobile: a swipeable strip (scroll-snap, no JavaScript).
 * Desktop: one large photo with two stacked beside it.
 */
export function Gallery() {
  const { gallery } = cafe;
  if (gallery.photos.length === 0) return null;

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="border-t border-chai/15">
      <div className="mx-auto max-w-6xl py-16 md:px-8 md:py-24">
        <div className="px-5 sm:px-8 md:px-0">
          <h2 id="gallery-heading" className="font-display text-3xl text-balance sm:text-4xl">
            {gallery.heading}
          </h2>
          <p className="mt-3 max-w-[55ch] text-pretty">{gallery.intro}</p>
        </div>

        <ul
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 sm:scroll-px-8 sm:px-8 md:grid md:h-[36rem] md:grid-cols-[1.6fr_1fr] md:grid-rows-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0"
          aria-label={gallery.heading}
          // Focusable so keyboard users can scroll the strip with arrow keys
          tabIndex={0}
        >
          {gallery.photos.map((photo, i) => (
            <li
              key={photo.alt}
              className={`w-[82%] shrink-0 snap-start sm:w-[60%] md:w-auto ${i === 0 ? "md:row-span-2" : ""}`}
            >
              <figure className="flex h-full flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-md md:aspect-auto md:flex-1">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    placeholder="blur"
                    sizes={i === 0 ? "(min-width: 768px) 660px, 82vw" : "(min-width: 768px) 420px, 82vw"}
                    className="object-cover"
                  />
                </div>
                {photo.caption && <figcaption className="mt-2 text-[0.9375rem]">{photo.caption}</figcaption>}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
