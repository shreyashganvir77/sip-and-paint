"use client";

import { motion } from "framer-motion";
import {
  Palette,
  Coffee,
  Gift,
  Camera,
  Gamepad2,
  Heart,
  type LucideIcon,
} from "lucide-react";
import Tape from "@/components/Tape";
import {
  FlowerDoodle,
  HeartDoodle,
  SparkleDoodle,
} from "@/components/Doodles";
import { cn } from "@/lib/utils";

type Item = {
  icon: LucideIcon;
  title: string;
  text: string;
  rotate: string;
  bg: string;
  radius: string;
  pad: string;
  size: string;
  tape: "tl" | "tr";
  tapeTone: string;
  doodle?: "flower" | "heart" | "sparkle";
};

const items: Item[] = [
  {
    icon: Palette,
    title: "Premium Art Kit",
    text: "Canvas, paints, brushes & everything you'll need.",
    rotate: "-rotate-2",
    bg: "bg-[#FFF4EF]",
    radius: "rounded-[40px]",
    pad: "p-9 sm:p-10",
    size: "md:translate-y-3 lg:col-span-1 min-h-[240px]",
    tape: "tl",
    tapeTone: "bg-[#f0c4b8]/90",
    doodle: "sparkle",
  },
  {
    icon: Coffee,
    title: "₹100 Café Voucher",
    text: "Sip your favourite drink while you paint.",
    rotate: "rotate-2",
    bg: "bg-[#FFFDF7]",
    radius: "rounded-[28px]",
    pad: "p-7",
    size: "md:-translate-y-2 min-h-[200px]",
    tape: "tr",
    tapeTone: "bg-[#e8d9c4]/95",
  },
  {
    icon: Gift,
    title: "Cute Return Gift",
    text: "A tiny surprise to take home.",
    rotate: "-rotate-1",
    bg: "bg-[#FFF7F9]",
    radius: "rounded-[34px]",
    pad: "p-8",
    size: "md:translate-y-6 min-h-[220px]",
    tape: "tl",
    tapeTone: "bg-[#f3c9d2]/90",
    doodle: "heart",
  },
  {
    icon: Camera,
    title: "Polaroid Memory",
    text: "We'll click & print your favourite moment.",
    rotate: "rotate-3",
    bg: "bg-[#FFF6F1]",
    radius: "rounded-[22px_34px_30px_26px]",
    pad: "p-8 sm:p-9",
    size: "md:-translate-y-1 min-h-[250px]",
    tape: "tr",
    tapeTone: "bg-[#dcc9b4]/90",
    doodle: "flower",
  },
  {
    icon: Gamepad2,
    title: "Games & Icebreakers",
    text: "Laugh, connect and meet new people.",
    rotate: "-rotate-3",
    bg: "bg-[#FCFAF7]",
    radius: "rounded-[36px]",
    pad: "p-7 sm:p-8",
    size: "md:translate-y-4 min-h-[210px]",
    tape: "tl",
    tapeTone: "bg-[#e6d4c0]/90",
  },
  {
    icon: Heart,
    title: "Good Vibes Only",
    text: "No pressure. No judgement. Just create.",
    rotate: "rotate-1",
    bg: "bg-[#FFF5F7]",
    radius: "rounded-[30px_42px_28px_38px]",
    pad: "p-9",
    size: "md:-translate-y-4 min-h-[230px]",
    tape: "tr",
    tapeTone: "bg-[#efb8c4]/85",
    doodle: "sparkle",
  },
];

export default function Included() {
  return (
    <section
      className="paper-grain relative overflow-hidden bg-[#FFF8F4] px-6 py-24 sm:py-32"
      aria-labelledby="included-heading"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.35]" aria-hidden>
        <div className="absolute top-24 left-[8%] h-48 w-48 rounded-full bg-pink-100/50 blur-3xl" />
        <div className="absolute right-[10%] bottom-20 h-56 w-56 rounded-full bg-rose-100/40 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm uppercase tracking-[5px] text-[#9b8a82]"
        >
          What&apos;s Included
        </motion.span>

        <motion.h2
          id="included-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mt-5 max-w-3xl font-serif text-5xl leading-[1.05] text-[#2E2E2E] lg:text-6xl"
        >
          Everything you need,
          <br />
          nothing you don&apos;t.
        </motion.h2>

        <ul className="mt-16 grid gap-8 md:grid-cols-2 md:gap-10 lg:mt-20 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: index * 0.07, duration: 0.5 }}
                className={cn(item.size, item.rotate)}
              >
                <article
                  className={cn(
                    "group relative h-full shadow-[0_14px_36px_-18px_rgb(46_46_46/0.28)] transition-all duration-300",
                    "hover:-translate-y-2 hover:shadow-[0_28px_50px_-20px_rgb(46_46_46/0.38)]",
                    item.bg,
                    item.radius,
                    item.pad,
                  )}
                >
                  <Tape
                    side={item.tape}
                    className={cn(
                      "h-[1.4rem] w-[4.8rem]",
                      item.tapeTone,
                      item.tape === "tl" ? "-rotate-12" : "rotate-8",
                    )}
                  />

                  {item.doodle === "flower" && (
                    <FlowerDoodle className="absolute -right-1 bottom-3 size-10 opacity-40 transition group-hover:opacity-70" />
                  )}
                  {item.doodle === "heart" && (
                    <HeartDoodle className="absolute right-4 top-14 size-6 opacity-45 transition group-hover:opacity-75" />
                  )}
                  {item.doodle === "sparkle" && (
                    <SparkleDoodle className="absolute right-5 bottom-5 size-7 opacity-45 transition group-hover:opacity-75" />
                  )}

                  <div className="mb-6 flex size-14 items-center justify-center rounded-full bg-white shadow-[0_6px_16px_-8px_rgb(46_46_46/0.35)] sm:size-16">
                    <Icon size={26} className="text-[#E98E9E]" strokeWidth={1.5} />
                  </div>

                  <h3 className="mb-3 font-serif text-2xl font-semibold text-[#2E2E2E]">
                    {item.title}
                  </h3>

                  <p className="max-w-[16rem] leading-7 text-[#6A615D]">
                    {item.text}
                  </p>

                  {index % 2 === 0 && (
                    <p
                      aria-hidden
                      className="mt-5 font-script text-lg text-[#E98E9E]/70"
                    >
                      included ♡
                    </p>
                  )}
                </article>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
