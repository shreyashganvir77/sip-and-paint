"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { fadeUp } from "@/lib/motion";

const reviews = [
  {
    name: "Riya",
    review:
      "I came alone and left with new friends. Such a wholesome experience.",
    rotate: "-rotate-2",
  },
  {
    name: "Ananya",
    review:
      "The cutest workshop I've ever attended. Everything was beautifully planned.",
    rotate: "rotate-1",
  },
  {
    name: "Sneha",
    review:
      "Painting, coffee and good conversations. My favourite Saturday ever!",
    rotate: "-rotate-1",
  },
] as const;

export default function Testimonials() {
  return (
    <section
      className="bg-[#FFF8F4] py-24 sm:py-32"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <motion.p {...fadeUp} className="text-sm uppercase tracking-[6px] text-[#A0897E]">
          Loved by our community
        </motion.p>

        <motion.h2
          id="testimonials-heading"
          {...fadeUp}
          className="mt-4 font-serif text-5xl leading-tight text-[#2E2E2E] sm:text-6xl"
        >
          Happy memories,
          <br />
          happy people.
        </motion.h2>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {reviews.map((item, index) => (
            <motion.article
              key={item.name}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.1 + index * 0.08 }}
              className={`${item.rotate} rounded-[36px] bg-white p-8 shadow-[0_18px_40px_-24px_rgb(46_46_46/0.35)] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1`}
            >
              <div
                className="flex gap-0.5 text-[#E98E9E]"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" strokeWidth={0} />
                ))}
              </div>

              <p className="mt-6 leading-8 text-[#6A615D]">
                &ldquo;{item.review}&rdquo;
              </p>

              <h3 className="mt-8 font-semibold text-[#2E2E2E]">
                — {item.name}
              </h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
