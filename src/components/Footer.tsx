import { BRAND } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-warm bg-burgundy-deep px-6 py-12 text-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-serif text-2xl text-gold-soft">{BRAND.name}</p>
          <p className="mt-2 max-w-sm text-sm text-cream/70">{BRAND.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/80">
            <li>
              <a href="#details" className="transition hover:text-gold-soft">
                Event details
              </a>
            </li>
            <li>
              <a href="#register" className="transition hover:text-gold-soft">
                Register
              </a>
            </li>
            <li>
              <a href="#upcoming" className="transition hover:text-gold-soft">
                Upcoming
              </a>
            </li>
            <li>
              <a href="#gallery" className="transition hover:text-gold-soft">
                Gallery
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="section-rule mx-auto mt-10 max-w-6xl opacity-40" />
      <p className="mx-auto mt-6 max-w-6xl text-xs text-cream/50">
        © {year} {BRAND.name}. All rights reserved.
      </p>
    </footer>
  );
}
