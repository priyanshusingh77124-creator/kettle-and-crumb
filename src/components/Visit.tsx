import { cafe } from "@/data/cafe";
import { formatTime } from "@/lib/hours";

export function Visit() {
  const { location, contact, visit } = cafe;
  return (
    <section id="visit" aria-labelledby="visit-heading" className="border-t border-chai/15">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <h2 id="visit-heading" className="font-display text-3xl sm:text-4xl">
          {visit.heading}
        </h2>

        <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="font-display text-xl">{visit.hoursHeading}</h3>
            <dl className="mt-4 max-w-md">
              {cafe.hours.map((h) => (
                <div
                  key={h.label}
                  className="flex flex-col gap-1 border-b border-chai/20 py-3 sm:flex-row sm:justify-between sm:gap-6 md:flex-col md:gap-1 lg:flex-row lg:gap-6"
                >
                  <dt>{h.label}</dt>
                  <dd className="font-semibold whitespace-nowrap tabular-nums">
                    {formatTime(h.open)} – {formatTime(h.close)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="font-display text-xl">{visit.findHeading}</h3>
            <address className="mt-4 not-italic">
              {location.line1}, {location.line2}
              <br />
              {location.city} {location.pincode}
              <br />
              <span className="text-chai/80">{location.landmark}</span>
            </address>
            <ul className="mt-5 space-y-2">
              <li>
                <a className="font-semibold underline underline-offset-4 hover:no-underline" href={`tel:${contact.phone.replace(/\s/g, "")}`}>
                  {contact.phone}
                </a>
              </li>
              <li>
                <a className="font-semibold underline underline-offset-4 hover:no-underline" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </li>
            </ul>
            <a
              href={location.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-full bg-enamel px-6 py-3 font-semibold text-white transition-[background-color,transform] duration-150 ease-snappy hover:bg-chai active:scale-[0.97]"
            >
              {visit.directionsLabel}
              <span className="sr-only"> {cafe.newTab}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
