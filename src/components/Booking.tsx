"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import ReserveButton from "@/components/ReserveButton";

export default function Booking() {
  return (
    <section
      id="booking"
      className="scroll-mt-20 bg-[#E98E9E] py-32 text-center text-white sm:py-40"
      aria-labelledby="booking-heading"
    >
      <div className="mx-auto max-w-4xl px-6">
        <motion.p {...fadeUp} className="uppercase tracking-[6px] text-white/80">
          Book Your Seat
        </motion.p>

        <motion.h2
          id="booking-heading"
          {...fadeUp}
          className="mt-6 font-serif text-5xl leading-tight sm:text-6xl"
        >
          Ready to paint
          <br />
          your next memory?
        </motion.h2>

        <motion.p {...fadeUp} className="mt-8 text-xl text-white/90">
          Limited seats available for every workshop.
        </motion.p>

        <motion.div {...fadeUp} className="mt-12 flex justify-center">
          <ReserveButton
            variant="onPink"
            className="px-10 py-5 text-lg font-semibold"
          />
        </motion.div>
      </div>
    </section>
  );
}
