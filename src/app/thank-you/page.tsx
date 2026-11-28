"use client";

import { useEffect } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { CalendarPlus, AtSign, Share2 } from "lucide-react";
import { BRAND, FEATURED_EVENT } from "@/lib/constants";
import {
  FlowerDoodle,
  PaintBrushDoodle,
  SparkleDoodle,
} from "@/components/Doodles";
import UpiPay from "@/components/UpiPay";

function calendarUrl() {
  const title = encodeURIComponent(`${FEATURED_EVENT.title} · ${BRAND.name}`);
  const details = encodeURIComponent(
    "Paint, sip, and make memories with Mitts Paint Party.",
  );
  const location = encodeURIComponent(FEATURED_EVENT.venue);
  // 5 December 2026 15:00–18:00 IST = 09:30–12:30 UTC
  const dates = "20261205T093000Z/20261205T123000Z";
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
}

export default function ThankYouPage() {
  useEffect(() => {
    const end = Date.now() + 1600;
    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.65 },
        colors: ["#E98E9E", "#FFF8F4", "#F0B4BE", "#2E2E2E"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.65 },
        colors: ["#E98E9E", "#FFF8F4", "#F0B4BE", "#2E2E2E"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);

  async function share() {
    const data = {
      title: BRAND.name,
      text: "Come paint with me at Mitts Paint Party!",
      url: BRAND.siteUrl,
    };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch {
        /* fall through */
      }
    }
    await navigator.clipboard.writeText(data.url);
  }

  return (
    <main className="paper-grain relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
      <SparkleDoodle className="absolute top-16 left-[12%] size-8 opacity-50" />
      <FlowerDoodle className="absolute right-[10%] bottom-24 size-14 opacity-40" />
      <PaintBrushDoodle className="absolute top-28 right-[18%] size-12 rotate-12 opacity-45" />

      <p className="font-script text-3xl text-[#E98E9E]">Welcome in</p>
      <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-tight text-[#2E2E2E] sm:text-5xl">
        You&apos;re officially part of
        <br />
        the Mitts family
      </h1>
      <p className="mt-6 max-w-md text-lg leading-8 text-[#6A615D]">
        Coffee, flowers, and a palette are waiting. Fill in the form, complete
        the payment below, and your seat is confirmed.
      </p>

      <div className="relative z-10 mt-10 flex w-full justify-center">
        <UpiPay />
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <a
          href={calendarUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#FFF8F4] px-6 py-3.5 text-sm font-medium text-[#E98E9E] shadow-soft transition hover:scale-[1.03] hover:bg-[#E98E9E] hover:text-white"
        >
          <CalendarPlus size={16} aria-hidden />
          Add to Calendar
        </a>
        <a
          href={BRAND.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#FFF8F4] px-6 py-3.5 text-sm font-medium text-[#E98E9E] shadow-soft transition hover:scale-[1.03] hover:bg-[#E98E9E] hover:text-white"
        >
          <AtSign size={16} aria-hidden />
          Follow Instagram
        </a>
        <button
          type="button"
          onClick={share}
          className="inline-flex items-center gap-2 rounded-full bg-[#FFF8F4] px-6 py-3.5 text-sm font-medium text-[#E98E9E] shadow-soft transition hover:scale-[1.03] hover:bg-[#E98E9E] hover:text-white"
        >
          <Share2 size={16} aria-hidden />
          Share with a Friend
        </button>
      </div>

      <Link
        href="/"
        className="mt-12 text-sm text-[#A0897E] underline-offset-4 transition hover:text-[#E98E9E] hover:underline"
      >
        Back to home
      </Link>
    </main>
  );
}
