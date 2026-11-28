import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Clock, MapPin } from "lucide-react";
import BookingForm from "@/components/BookingForm";
import { FEATURED_EVENT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book your seat · Mitts Paint Party",
  description: `Reserve your seat for ${FEATURED_EVENT.title} on ${FEATURED_EVENT.date}.`,
};

export default function BookPage() {
  return (
    <main className="paper-grain min-h-screen bg-[#FFF8F4]/60 px-4 py-10 text-[#2E2E2E] sm:py-16">
      <div className="mx-auto w-full max-w-xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-[#A0897E] transition hover:text-[#E98E9E]"
        >
          <ArrowLeft size={16} aria-hidden /> Back
        </Link>

        <header className="mt-6 text-center">
          <p className="font-script text-3xl text-[#E98E9E]">Save your seat</p>
          <h1 className="mt-2 font-serif text-4xl leading-tight sm:text-5xl">
            {FEATURED_EVENT.title}
          </h1>
          <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[#6A615D]">
            <li className="flex items-center gap-1.5">
              <CalendarDays size={16} className="text-[#E98E9E]" aria-hidden />
              {FEATURED_EVENT.date}
            </li>
            <li className="flex items-center gap-1.5">
              <Clock size={16} className="text-[#E98E9E]" aria-hidden />
              {FEATURED_EVENT.time}
            </li>
            <li className="flex items-center gap-1.5">
              <MapPin size={16} className="text-[#E98E9E]" aria-hidden />
              <a href={FEATURED_EVENT.mapsUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                {FEATURED_EVENT.venue}
              </a>
            </li>
          </ul>
        </header>

        <div className="mt-10">
          <BookingForm />
        </div>
      </div>
    </main>
  );
}
