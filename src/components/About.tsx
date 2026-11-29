"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Palette, Heart, Sparkles } from "lucide-react";
import Tape from "@/components/Tape";
import { ABOUT_COLLAGE } from "@/lib/constants";
import {
  FlowerDoodle,
  HeartDoodle,
  SparkleDoodle,
} from "@/components/Doodles";

const points = [
  {
    icon: Palette,
    title: "No experience needed",
    text: "Whether it's your first brushstroke or your fiftieth, you'll fit right in.",
  },
  {
    icon: Heart,
    title: "Come solo or with friends",
    text: "Most people arrive as strangers and leave with new friends.",
  },
  {
    icon: Sparkles,
    title: "Take memories home",
    text: "Your painting, your Polaroid and a beautiful evening you'll always remember.",
  },
] as const;

export default function About() {
  return (
    <section
      id="about"
      className="paper-grain relative scroll-mt-20 overflow-hidden bg-[#FFFAF7] py-28 sm:py-36"
      aria-labelledby="about-heading"
    >
      <div
        aria-hidden
        className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#F8D9DE]/30 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#E7EEDB]/40 blur-3xl"
      />

      <SparkleDoodle className="absolute top-24 right-[12%] size-7 opacity-50" />
      <FlowerDoodle className="absolute bottom-28 left-[6%] size-12 opacity-35" />
      <HeartDoodle className="absolute top-[40%] right-[6%] size-6 opacity-40" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        {/* Left — image */}
        <motion.div
          initial={{ opacity: 0, x: -36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[480px] lg:mx-0"
        >
          <div className="relative rounded-[40px] bg-white p-3 pb-10 shadow-[0_30px_70px_-30px_rgb(46_46_46/0.4)]">
            <Tape side="tl" className="left-8 h-[1.5rem] w-[5.5rem] -rotate-12 bg-[#f0c4b8]/90" />
            <Tape side="tr" className="right-10 h-[1.35rem] w-[4.8rem] rotate-8 bg-[#e8d9c4]/95" />

            <div className="grid aspect-[4/5] grid-cols-2 grid-rows-2 gap-2 overflow-hidden rounded-[32px]">
              {/* Outer container's radius rounds the collage's outside corners. */}
              {ABOUT_COLLAGE.map((photo) => (
                <div key={photo.src} className="relative overflow-hidden rounded-[14px]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 1024px) 45vw, 240px"
                    className="object-cover"
                    style={{ objectPosition: photo.position }}
                  />
                </div>
              ))}
            </div>
          </div>

          <motion.div
            whileHover={{ y: -4, rotate: -3 }}
            transition={{ type: "spring", stiffness: 320, damping: 16 }}
            className="absolute -right-2 -bottom-6 rounded-3xl bg-white px-5 py-4 shadow-xl rotate-[-5deg] sm:-right-8 sm:-bottom-8 sm:px-6 sm:py-5"
          >
            <p className="text-sm font-medium text-[#2E2E2E] sm:text-base">
              200+ Happy Artists
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4, rotate: 8 }}
            transition={{ type: "spring", stiffness: 320, damping: 16 }}
            className="absolute top-6 -left-2 rounded-full bg-[#FFF2F5] px-4 py-2.5 shadow-md rotate-[6deg] sm:-left-6 sm:px-5 sm:py-3"
          >
            <p className="text-sm text-[#2E2E2E]">Coffee + Creativity</p>
          </motion.div>
        </motion.div>

        {/* Right — copy */}
        <motion.div
          initial={{ opacity: 0, x: 36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-sm uppercase tracking-[6px] text-[#A0897E]">
            Why Mitts?
          </p>

          <h2
            id="about-heading"
            className="mt-6 font-serif text-4xl leading-tight text-[#2E2E2E] sm:text-5xl lg:text-6xl"
          >
            We don&apos;t just host
            <span className="italic text-[#E98E9E]"> paint workshops.</span>
          </h2>

          <p className="mt-8 text-lg leading-9 text-[#6A615D]">
            We create slow weekends.
            <br />
            Beautiful conversations.
            <br />
            New friendships.
            <br />
            Tiny moments you&apos;ll remember long after the paint dries.
          </p>

          <ul className="mt-12 space-y-7">
            {points.map((point, i) => {
              const Icon = point.icon;
              return (
                <motion.li
                  key={point.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.12 + i * 0.08, duration: 0.45 }}
                  className="flex gap-5"
                >
                  <span className="mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-[#E98E9E] shadow-sm">
                    <Icon size={20} strokeWidth={1.6} aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-[#2E2E2E]">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-[#6A615D]">{point.text}</p>
                  </div>
                </motion.li>
              );
            })}
          </ul>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-12 font-serif text-2xl italic text-[#E98E9E]"
          >
            &ldquo;Because weekends deserve better than endless scrolling.&rdquo;
          </motion.p>

          <p className="mt-8 font-script text-xl text-[#A0897E]">
            Made with messy hands &amp; happy hearts.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
