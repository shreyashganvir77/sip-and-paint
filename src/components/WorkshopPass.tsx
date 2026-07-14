"use client";

import { motion } from "framer-motion";
import { Calendar, Clock3, MapPin, Ticket } from "lucide-react";
import { FEATURED_EVENT } from "@/lib/constants";
import ReserveButton from "@/components/ReserveButton";

export default function WorkshopPass() {
  return (
    <section
      id="workshop"
      className="scroll-mt-20 bg-[#FFF4EF] px-6 py-24 sm:py-32"
      aria-labelledby="workshop-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-5 text-sm uppercase tracking-[6px] text-[#A0897E]"
        >
          Upcoming Workshop
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="group relative overflow-hidden rounded-[40px] border border-[#F2E7E2] bg-white shadow-[0_30px_80px_-40px_rgb(46_46_46/0.45)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_40px_90px_-36px_rgb(46_46_46/0.5)]"
        >
          {/* Paper grain */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(rgb(46 46 46 / 0.045) 0.6px, transparent 0.6px)",
              backgroundSize: "2.5px 2.5px",
            }}
          />

          {/* Ticket cutouts */}
          <div
            aria-hidden
            className="absolute top-1/2 -left-5 z-20 hidden h-10 w-10 -translate-y-1/2 rounded-full bg-[#FFF4EF] lg:block"
          />
          <div
            aria-hidden
            className="absolute top-1/2 -right-5 z-20 hidden h-10 w-10 -translate-y-1/2 rounded-full bg-[#FFF4EF] lg:block"
          />

          <div className="relative grid lg:grid-cols-2">
            {/* Left */}
            <div className="relative p-8 sm:p-12">
              <span className="text-xs uppercase tracking-[5px] text-[#A0897E]">
                Mitts Paint Pass
              </span>

              <h2
                id="workshop-heading"
                className="mt-4 font-serif text-4xl text-[#2E2E2E] sm:text-5xl"
              >
                {FEATURED_EVENT.title}
              </h2>

              <p className="mt-4 max-w-md leading-8 text-[#6A615D]">
                An evening filled with painting, coffee, conversations and
                memories.
              </p>

              <div className="mt-10 space-y-5 text-[#2E2E2E]">
                <div className="flex items-center gap-4">
                  <Calendar size={22} className="text-[#E98E9E]" aria-hidden />
                  <span>{FEATURED_EVENT.date}</span>
                </div>
                <div className="flex items-center gap-4">
                  <Clock3 size={22} className="text-[#E98E9E]" aria-hidden />
                  <span>{FEATURED_EVENT.time}</span>
                </div>
                <div className="flex items-center gap-4">
                  <MapPin size={22} className="text-[#E98E9E]" aria-hidden />
                  <a
                    href={FEATURED_EVENT.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-2 transition hover:text-[#E98E9E] hover:underline"
                  >
                    {FEATURED_EVENT.venue}
                  </a>
                </div>
              </div>

              <p className="mt-10 font-script text-xl text-[#E98E9E]">
                Seat · A0{FEATURED_EVENT.spotsLeft}
              </p>
            </div>

            {/* Perforation */}
            <div
              aria-hidden
              className="pointer-events-none absolute top-8 bottom-8 left-1/2 z-10 hidden w-px -translate-x-1/2 border-l border-dashed border-[#E8D5CC] lg:block"
            />

            {/* Right */}
            <div className="relative flex flex-col justify-between bg-[#E98E9E] p-8 text-white sm:p-12">
              <div>
                <motion.div
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-white/20 px-5 py-2 text-sm backdrop-blur-sm"
                >
                  <Ticket size={16} aria-hidden />
                  Only {FEATURED_EVENT.spotsLeft} Seats
                </motion.div>

                <h3 className="mt-8 text-2xl font-semibold leading-snug sm:text-3xl">
                  Reserve your seat before they&apos;re gone.
                </h3>

                <p className="mt-5 leading-8 text-white/90">
                  Every ticket includes: Art materials, ₹100 café voucher,
                  return gift, fun games, and a printed Polaroid.
                </p>
              </div>

              <ReserveButton
                variant="onPink"
                className="mt-10 w-full py-5 font-semibold"
              />
            </div>
          </div>
        </motion.div>

        <p className="mt-8 text-center font-script text-xl text-[#A0897E]">
          No experience needed. Just show up. ✨
        </p>
      </div>
    </section>
  );
}
