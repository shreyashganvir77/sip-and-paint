"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Bell } from "lucide-react";
import { FUTURE_EVENTS, formatPrice } from "@/lib/constants";
import NotifyModal from "@/components/NotifyModal";

export default function FutureEvents() {
  const [notifyTarget, setNotifyTarget] = useState<{
    id: string;
    title: string;
  } | null>(null);

  return (
    <section
      id="upcoming"
      className="ambient-wash scroll-mt-8 px-6 py-20 sm:py-28"
      aria-labelledby="upcoming-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-terracotta">
            Coming soon
          </p>
          <h2
            id="upcoming-heading"
            className="mt-3 font-serif text-3xl text-ink sm:text-4xl md:text-5xl"
          >
            More workshop nights
          </h2>
          <p className="mt-4 text-ink-muted">
            New acrylic themes on canvas and tote — leave your email and
            we&apos;ll save you a seat when booking opens.
          </p>
        </div>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {FUTURE_EVENTS.map((event, i) => (
            <motion.li
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border-warm bg-cream shadow-[var(--shadow-soft)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={event.image}
                  alt=""
                  fill
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent"
                  aria-hidden
                />
                <p className="absolute bottom-3 left-3 right-3 text-sm text-cream/90">
                  {event.theme}
                </p>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-serif text-2xl text-ink">{event.title}</h3>
                <dl className="mt-3 space-y-1 text-sm text-ink-muted">
                  <div className="flex gap-2">
                    <dt className="sr-only">Date</dt>
                    <dd>
                      {event.date} · {event.time}
                    </dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="sr-only">Venue</dt>
                    <dd>{event.venue}</dd>
                  </div>
                  <div className="flex gap-2 pt-1">
                    <dt className="sr-only">Price</dt>
                    <dd className="font-medium text-burgundy">
                      from {formatPrice(event.price)}
                    </dd>
                  </div>
                </dl>
                <button
                  type="button"
                  onClick={() =>
                    setNotifyTarget({ id: event.id, title: event.title })
                  }
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-sm border border-burgundy/25 bg-transparent px-4 py-2.5 text-sm font-medium text-burgundy transition hover:border-burgundy hover:bg-burgundy hover:text-cream"
                >
                  <Bell className="size-3.5" aria-hidden />
                  Notify me
                </button>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>

      <NotifyModal
        open={!!notifyTarget}
        eventTitle={notifyTarget?.title ?? ""}
        onClose={() => setNotifyTarget(null)}
      />
    </section>
  );
}
