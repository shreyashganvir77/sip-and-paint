import { BRAND } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-[#2E2E2E] py-16 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 lg:flex-row">
        <div className="text-center lg:text-left">
          <h3 className="font-serif text-2xl">{BRAND.name}</h3>
          <p className="mt-3 text-white/70">Paint • Sip • Make Memories</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-white/80">
          <a
            href={`https://instagram.com/${BRAND.instagram.replace("@", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            Instagram
          </a>
          <a
            href={BRAND.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            WhatsApp
          </a>
          <a
            href={`mailto:${BRAND.email}`}
            className="transition hover:text-white"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
