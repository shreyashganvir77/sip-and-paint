"use client";

import { motion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";
import LoopVideo from "@/components/LoopVideo";
import { LAST_WORKSHOP } from "@/lib/constants";
import { fadeUp } from "@/lib/motion";

export default function LastWorkshop() {
  return (
    <section
      id="last-workshop"
      aria-labelledby="last-workshop-heading"
      className="scroll-mt-20 py-24 sm:py-32 md:pb-40"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
          <p className="font-script text-3xl text-[#E98E9E]">Real moments</p>
          <h2
            id="last-workshop-heading"
            className="mt-3 font-serif text-4xl leading-tight text-[#2E2E2E] sm:text-5xl"
          >
            A glimpse of our last workshop
          </h2>
          <p className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[#6A615D]">
            <span className="flex items-center gap-1.5">
              <CalendarDays size={16} className="text-[#E98E9E]" aria-hidden />
              {LAST_WORKSHOP.date}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin size={16} className="text-[#E98E9E]" aria-hidden />
              {LAST_WORKSHOP.venue}
            </span>
          </p>
        </motion.div>

        {/* Mobile: swipeable row. Desktop: four portrait tiles. */}
        <motion.div
          {...fadeUp}
          className="-mx-6 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0 md:pb-0"
        >
          {LAST_WORKSHOP.clips.map((clip, i) => (
            <figure
              key={clip.src}
              className={`relative aspect-[9/16] w-[65vw] max-w-[300px] shrink-0 snap-center overflow-hidden rounded-[28px] bg-[#F3E7E1] shadow-soft md:w-auto md:max-w-none ${
                i % 2 ? "md:translate-y-8" : ""
              }`}
            >
              <LoopVideo
                src={clip.src}
                poster={clip.poster}
                label={clip.caption}
                className="absolute inset-0 size-full object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-4 pt-12 text-sm font-medium text-white">
                {clip.caption}
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
