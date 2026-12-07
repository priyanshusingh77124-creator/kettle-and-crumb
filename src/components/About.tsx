import { cafe } from "@/data/cafe";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-t border-chai/15">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr] md:gap-16 md:py-24">
        <div>
          <h2 id="about-heading" className="font-display text-3xl sm:text-4xl">
            {cafe.about.heading}
          </h2>
          <div className="mt-6 max-w-[62ch] space-y-5">
            {cafe.about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
        <ul className="space-y-6 self-end border-l-4 border-gulab pl-6">
          {cafe.about.facts.map((f) => (
            <li key={f.label}>
              <span className="block font-display text-3xl tabular-nums">{f.value}</span>
              {f.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
