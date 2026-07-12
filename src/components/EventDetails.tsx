"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock,
  MapPin,
  IndianRupee,
  Frame,
  ShoppingBag,
  Palette,
  Wine,
  UtensilsCrossed,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import { FEATURED_EVENT, formatPrice } from "@/lib/constants";
import { scrollToId } from "@/lib/utils";

const ICON_MAP: Record<
  (typeof FEATURED_EVENT.included)[number]["icon"],
  LucideIcon
> = {
  canvas: Frame,
  tote: ShoppingBag,
  paint: Palette,
  wine: Wine,
  food: UtensilsCrossed,
  guide: GraduationCap,
};

const DETAILS = [
  {
    icon: CalendarDays,
    label: "Date",
    value: FEATURED_EVENT.date,
  },
  {
    icon: Clock,
    label: "Time",
    value: FEATURED_EVENT.time,
  },
  {
    icon: MapPin,
    label: "Venue",
    value: `${FEATURED_EVENT.venue} · ${FEATURED_EVENT.address}`,
  },
  {
    icon: IndianRupee,
    label: "Price",
    value: `${formatPrice(FEATURED_EVENT.pricePerGuest)} per guest`,
  },
] as const;

export default function EventDetails() {
  return (
    <section
      id="details"
      className="ambient-wash scroll-mt-8 px-6 py-20 sm:py-28"
      aria-labelledby="details-heading"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-terracotta">
            This evening
          </p>
          <h2
            id="details-heading"
            className="mt-3 font-serif text-3xl text-ink sm:text-4xl md:text-5xl"
          >
            {FEATURED_EVENT.title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-ink-muted">
            Paint acrylics on a stretched canvas and a blank cotton tote — we
            bring the surfaces, brushes, and pours. You bring the color.
          </p>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 overflow-hidden rounded-2xl border border-border-warm bg-cream shadow-[var(--shadow-soft)]"
        >
          <div className="grid gap-0 md:grid-cols-5">
            <div className="relative overflow-hidden border-b border-border-warm bg-burgundy px-8 py-10 text-cream md:col-span-2 md:border-b-0 md:border-r">
              <div className="paint-blob paint-blob--a" aria-hidden />
              <div className="paint-blob paint-blob--b" aria-hidden />
              <p className="relative text-sm uppercase tracking-[0.18em] text-gold-soft">
                Next session
              </p>
              <p className="relative mt-4 font-serif text-3xl leading-snug">
                {FEATURED_EVENT.spotsLeft} seats
                <span className="block text-xl text-cream/75">
                  remaining of {FEATURED_EVENT.capacity}
                </span>
              </p>
              <button
                type="button"
                onClick={() => scrollToId("register")}
                className="relative mt-8 inline-flex w-full items-center justify-center rounded-sm bg-terracotta px-5 py-3 text-sm font-medium text-cream transition hover:bg-terracotta-deep sm:w-auto"
              >
                Book now
              </button>
            </div>

            <div className="md:col-span-3">
              <ul className="divide-y divide-border-warm">
                {DETAILS.map(({ icon: Icon, label, value }) => (
                  <li
                    key={label}
                    className="flex items-start gap-4 px-6 py-5 sm:px-8"
                  >
                    <span
                      className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full bg-canvas-deep text-burgundy"
                      aria-hidden
                    >
                      <Icon className="size-5" strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
                        {label}
                      </p>
                      <p className="mt-1 text-base text-ink sm:text-lg">
                        {value}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-border-warm bg-canvas/60 px-6 py-8 sm:px-8">
            <h3 className="font-serif text-xl text-ink">What&apos;s included</h3>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURED_EVENT.included.map((item) => {
                const Icon = ICON_MAP[item.icon];
                return (
                  <li key={item.label} className="flex items-start gap-3">
                    <span
                      className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-gold-soft/40 text-burgundy"
                      aria-hidden
                    >
                      <Icon className="size-3.5" strokeWidth={1.75} />
                    </span>
                    <span className="text-sm leading-snug text-ink-muted sm:text-[0.95rem]">
                      {item.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
