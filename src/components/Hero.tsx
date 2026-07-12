"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Image from "next/image";
import { BRAND, FEATURED_EVENT } from "@/lib/constants";
import { scrollToId } from "@/lib/utils";

export default function Hero() {
  return (
    <header className="relative isolate min-h-[100svh] overflow-hidden">
      <div
        className="relative z-20 flex items-center justify-center gap-2 bg-burgundy-deep px-4 py-2.5 text-center text-sm text-cream"
        role="status"
        aria-label="Upcoming event announcement"
      >
        <Sparkles className="size-3.5 shrink-0 text-gold-soft" aria-hidden />
        <p className="tracking-wide">{FEATURED_EVENT.announcement}</p>
      </div>

      <div className="relative flex min-h-[calc(100svh-2.75rem)] flex-col">
        <Image
          src="https://images.unsplash.com/photo-1771585655058-1772ec95b84b?w=1920&q=85"
          alt="Hand-painted floral acrylic design on a cream canvas tote"
          fill
          priority
          className="object-cover object-[center_35%]"
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" aria-hidden />
        {/* Soft acrylic paint wash for tote-studio atmosphere */}
        <div className="paint-wash absolute inset-0" aria-hidden />

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-6 pb-16 pt-24 sm:pb-24 sm:pt-32 lg:justify-center lg:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <p className="mb-4 font-serif text-3xl tracking-tight text-gold-soft sm:text-4xl md:text-5xl">
              {BRAND.name}
            </p>
            <h1 className="font-serif text-4xl leading-[1.1] text-cream sm:text-5xl md:text-6xl lg:text-7xl">
              Sip, Paint Your Tote
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-cream/85 sm:text-lg">
              An evening of fabric acrylics, good pours, and a tote you design
              yourself — then wear home still slightly wet with pride.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToId("register")}
                className="inline-flex items-center justify-center rounded-sm bg-terracotta px-7 py-3.5 text-sm font-medium tracking-wide text-cream shadow-[var(--shadow-warm)] transition hover:bg-terracotta-deep"
              >
                Claim your tote
              </button>
              <button
                type="button"
                onClick={() => scrollToId("details")}
                className="inline-flex items-center justify-center rounded-sm border border-cream/35 bg-transparent px-6 py-3.5 text-sm font-medium tracking-wide text-cream transition hover:border-cream/70 hover:bg-cream/10"
              >
                Workshop details
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
