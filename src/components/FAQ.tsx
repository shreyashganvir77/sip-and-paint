"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FEATURED_EVENT } from "@/lib/constants";

const faqs = [
  {
    q: "Do I need painting experience?",
    a: "Not at all. Our workshops are beginner friendly.",
  },
  {
    q: "Can I come alone?",
    a: "Absolutely! Many people join solo and make new friends.",
  },
  {
    q: "What's included?",
    a: "Canvas, paints, a refreshing drink, return gift, games and a Polaroid.",
  },
  {
    q: "Where is the venue?",
    a: FEATURED_EVENT.venue,
    href: FEATURED_EVENT.mapsUrl,
  },
] as const;

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-20 bg-[#FFFDFB] py-24 sm:py-32"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-5xl px-6">
        <motion.h2
          id="faq-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-serif text-4xl text-[#2E2E2E] sm:text-5xl"
        >
          Frequently Asked Questions
        </motion.h2>

        <div className="mt-16 space-y-6">
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            return (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="rounded-3xl bg-white p-6 shadow-[0_12px_32px_-20px_rgb(46_46_46/0.3)] sm:p-8"
              >
                <button
                  type="button"
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span className="text-lg font-semibold text-[#2E2E2E]">
                    {faq.q}
                  </span>
                  {isOpen ? (
                    <Minus className="size-5 shrink-0 text-[#E98E9E]" aria-hidden />
                  ) : (
                    <Plus className="size-5 shrink-0 text-[#A0897E]" aria-hidden />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-5 leading-8 text-[#6A615D]">
                        {"href" in faq && faq.href ? (
                          <a
                            href={faq.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#E98E9E] underline-offset-2 transition hover:underline"
                          >
                            {faq.a}
                          </a>
                        ) : (
                          faq.a
                        )}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
