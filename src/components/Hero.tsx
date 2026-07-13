"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import type { MouseEvent } from "react";
import { Star } from "lucide-react";
import { HERO_IMAGE, HERO_AVATARS } from "@/lib/constants";
import { scrollToId } from "@/lib/utils";
import { fadeUpImmediate } from "@/lib/motion";
import ReserveButton from "@/components/ReserveButton";
import {
  BrushStrokeDoodle,
  FlowerDoodle,
  PaintBrushDoodle,
  SparkleDoodle,
} from "@/components/Doodles";

export default function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 70, damping: 18 });
  const springY = useSpring(my, { stiffness: 70, damping: 18 });

  const imgX = useTransform(springX, [-0.5, 0.5], [-5, 5]);
  const imgY = useTransform(springY, [-0.5, 0.5], [-5, 5]);
  const sparkX = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const sparkY = useTransform(springY, [-0.5, 0.5], [-6, 6]);

  function onMove(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <section
      id="home"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="paper-grain relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-pink-200/30 blur-3xl" />
      <div className="absolute right-10 bottom-10 h-80 w-80 rounded-full bg-rose-100 blur-3xl" />

      <motion.div
        style={{ x: sparkX, y: sparkY }}
        className="pointer-events-none absolute inset-0"
      >
        <motion.div
          animate={{ y: [0, -10, 0], opacity: [0.45, 0.8, 0.45] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <SparkleDoodle className="absolute top-[18%] left-[8%] size-7" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.4,
          }}
        >
          <FlowerDoodle className="absolute top-[28%] right-[42%] size-10 opacity-50" />
        </motion.div>
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [-6, 4, -6] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <PaintBrushDoodle className="absolute bottom-[22%] left-[40%] size-14 opacity-55" />
        </motion.div>
        <BrushStrokeDoodle className="absolute top-[12%] right-[8%] w-40 rotate-12 opacity-40" />
        <SparkleDoodle className="absolute right-[12%] bottom-[18%] size-6 opacity-60" />
      </motion.div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
        {/* LEFT — static text */}
        <div>
          <motion.span
            {...fadeUpImmediate}
            className="text-xs uppercase tracking-[6px] text-[#9b8a82]"
          >
            Nagpur&apos;s Coziest Paint Experience
          </motion.span>

          <motion.h1
            {...fadeUpImmediate}
            transition={{ ...fadeUpImmediate.transition, delay: 0.15 }}
            className="mt-6 font-serif text-[42px] leading-none text-[#2E2E2E] lg:text-[72px]"
          >
            Paint.
            <br />
            Sip.
            <br />
            Make
            <br />
            <span className="italic text-[#E98E9E]">Memories.</span>
          </motion.h1>

          <motion.p
            {...fadeUpImmediate}
            transition={{ ...fadeUpImmediate.transition, delay: 0.2 }}
            className="mt-8 max-w-lg text-lg leading-8 text-[#6A615D]"
          >
            No experience needed.
            <br />
            Just good music, coffee,
            <br />
            paint and beautiful people.
          </motion.p>

          <motion.div
            {...fadeUpImmediate}
            transition={{ ...fadeUpImmediate.transition, delay: 0.25 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <ReserveButton />
            <button
              type="button"
              onClick={() => scrollToId("workshop")}
              className="cursor-brush rounded-full border border-[#2E2E2E]/15 bg-transparent px-7 py-4 text-[#2E2E2E] transition hover:scale-[1.03] hover:border-[#E98E9E]/40 hover:bg-white/60"
            >
              Explore
            </button>
          </motion.div>

          <motion.div
            {...fadeUpImmediate}
            transition={{ ...fadeUpImmediate.transition, delay: 0.3 }}
            className="mt-10 flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {HERO_AVATARS.map((avatar) => (
                <Image
                  key={avatar.src}
                  src={avatar.src}
                  alt=""
                  width={40}
                  height={40}
                  className="size-10 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <p className="flex items-center gap-1.5 text-sm text-[#2E2E2E]">
              <Star
                className="size-3.5 fill-[#E98E9E] text-[#E98E9E]"
                aria-hidden
              />
              200+ Happy Creatives
            </p>
          </motion.div>
        </div>

        {/* RIGHT — single cozy image */}
        <motion.div
          {...fadeUpImmediate}
          transition={{ ...fadeUpImmediate.transition, delay: 0.18 }}
          className="relative mx-auto w-full max-w-[520px] lg:mx-0 lg:justify-self-end"
        >
          <motion.div
            style={{ x: imgX, y: imgY }}
            className="relative aspect-[4/5] overflow-hidden rounded-[36px] bg-[#FFF8F4] shadow-[0_25px_50px_-20px_rgb(46_46_46/0.35)]"
          >
            <Image
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 520px"
              data-cursor="palette"
              className="cursor-palette object-contain object-center p-2 sm:p-3"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
