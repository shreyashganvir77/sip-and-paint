"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Image from "next/image";
import { BRAND, FEATURED_EVENT } from "@/lib/constants";
import { scrollToId } from "@/lib/utils";

/**
 * Hero staging inspired by a mini acrylic on a tabletop easel —
 * cream wall + wood ledge + small canvas (original painting, not the reference file).
 */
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
        {/* Studio set — cream wall + wood ledge (composition like the reference) */}
        <div className="absolute inset-0 bg-[#f3eee6]" aria-hidden />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
          aria-hidden
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-b from-[#3a2418] via-[#2a1810] to-[#1a0f0a]"
          aria-hidden
        />
        <div
          className="absolute inset-x-0 bottom-[27%] h-3 bg-gradient-to-b from-[#5c3d2e] to-[#3a2418] shadow-[0_-8px_40px_rgb(42_24_16/0.15)]"
          aria-hidden
        />

        {/* Soft window-shadow stripes like the reference photo */}
        <div className="hero-window-shade absolute inset-0" aria-hidden />

        {/* Mini canvas on easel — primary brand visual */}
        <div className="pointer-events-none absolute inset-0 flex items-end justify-center pb-[18%] sm:pb-[16%] lg:justify-end lg:pr-[8%] lg:pb-[14%]">
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="relative"
          >
            <MiniEaselCanvas />
          </motion.div>
        </div>

        {/* Soft brushes still-life accent (desktop) */}
        <div className="pointer-events-none absolute bottom-[8%] left-[6%] hidden w-[min(280px,28vw)] opacity-90 lg:block">
          <Image
            src="/hero/brushes.png"
            alt=""
            width={560}
            height={360}
            className="h-auto w-full rotate-[-8deg] drop-shadow-[0_18px_40px_rgb(42_24_16/0.35)]"
            priority
          />
        </div>

        <div className="hero-overlay-soft absolute inset-0" aria-hidden />

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-6 pb-16 pt-24 sm:pb-24 sm:pt-32 lg:justify-center lg:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <p className="mb-4 font-serif text-3xl tracking-tight text-burgundy sm:text-4xl md:text-5xl">
              {BRAND.name}
            </p>
            <h1 className="font-serif text-4xl leading-[1.1] text-ink sm:text-5xl md:text-6xl lg:text-7xl">
              Sip, Paint Canvas & Tote
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-muted sm:text-lg">
              An evening of acrylics — a small canvas you&apos;ll take home and a
              cotton tote to keep painting on — with good pours and warm company.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToId("register")}
                className="inline-flex items-center justify-center rounded-sm bg-terracotta px-7 py-3.5 text-sm font-medium tracking-wide text-cream shadow-[var(--shadow-warm)] transition hover:bg-terracotta-deep"
              >
                Reserve your seat
              </button>
              <button
                type="button"
                onClick={() => scrollToId("details")}
                className="inline-flex items-center justify-center rounded-sm border border-ink/20 bg-cream/70 px-6 py-3.5 text-sm font-medium tracking-wide text-ink backdrop-blur-sm transition hover:border-ink/40 hover:bg-cream"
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

/** Original mini acrylic landscape — same vibe as the reference, new artwork */
function MiniEaselCanvas() {
  return (
    <div className="mini-easel" aria-hidden>
      {/* Easel back strut */}
      <div className="mini-easel__leg mini-easel__leg--back" />
      {/* Canvas board */}
      <div className="mini-easel__canvas">
        <svg
          viewBox="0 0 200 280"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Mini acrylic landscape on canvas"
        >
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#c5d4e0" />
              <stop offset="35%" stopColor="#e8d9a8" />
              <stop offset="62%" stopColor="#e8a45a" />
              <stop offset="100%" stopColor="#a34830" />
            </linearGradient>
            <filter id="grain">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.85"
                numOctaves="3"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
              <feBlend in="SourceGraphic" mode="multiply" />
            </filter>
          </defs>
          {/* Sky / horizon wash */}
          <rect width="200" height="280" fill="url(#sky)" />
          {/* Impasto-style foliage clusters */}
          <g opacity="0.95">
            <ellipse cx="48" cy="78" rx="42" ry="36" fill="#f0c43a" />
            <ellipse cx="78" cy="58" rx="38" ry="32" fill="#e8a020" />
            <ellipse cx="110" cy="70" rx="44" ry="38" fill="#d97920" />
            <ellipse cx="145" cy="55" rx="36" ry="30" fill="#f2d15c" />
            <ellipse cx="88" cy="95" rx="50" ry="28" fill="#c45c3e" />
            <ellipse cx="130" cy="100" rx="34" ry="22" fill="#e8b84a" />
            <ellipse cx="55" cy="110" rx="28" ry="18" fill="#a34830" />
          </g>
          {/* Falling leaf dabs */}
          <circle cx="168" cy="120" r="5" fill="#e8a020" />
          <circle cx="175" cy="145" r="4" fill="#c45c3e" />
          <circle cx="158" cy="160" r="3.5" fill="#f0c43a" />
          <circle cx="180" cy="175" r="3" fill="#d97920" />
          {/* Tree trunks */}
          <path
            d="M42 95 Q48 160 40 240"
            stroke="#3a2a22"
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M62 88 Q58 155 55 235"
            stroke="#4a3428"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M78 100 Q82 165 72 245"
            stroke="#2a1c16"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
          />
          {/* Ground wash */}
          <ellipse cx="100" cy="255" rx="90" ry="22" fill="#6b2d3c" opacity="0.35" />
          <ellipse cx="90" cy="248" rx="70" ry="14" fill="#8b3a4a" opacity="0.4" />
        </svg>
      </div>
      {/* Easel shelf / ledge */}
      <div className="mini-easel__shelf" />
      {/* Front legs */}
      <div className="mini-easel__leg mini-easel__leg--left" />
      <div className="mini-easel__leg mini-easel__leg--right" />
    </div>
  );
}
