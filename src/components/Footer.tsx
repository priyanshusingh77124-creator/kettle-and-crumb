import { cafe } from "@/data/cafe";

export function Footer() {
  return (
    <footer className="bg-enamel text-white">
      <div className="mx-auto max-w-6xl px-5 pt-12 pb-24 sm:px-8 sm:pb-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-2xl">{cafe.name}</p>
            <p className="mt-2 max-w-[40ch] text-white/85">{cafe.footer.note}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {cafe.nav.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="underline-offset-4 hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={cafe.contact.instagram} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                  {cafe.footer.instagramLabel}<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-10 space-y-1 border-t border-white/20 pt-6 text-sm text-white/80">
          <p>
            <strong className="font-semibold text-haldi">{cafe.footer.demoLabel}</strong> {cafe.demoNotice}
          </p>
          <p>{cafe.footer.credits}</p>
        </div>
      </div>
    </footer>
  );
}
