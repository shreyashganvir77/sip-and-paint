"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { BRAND } from "@/lib/constants";
import { btnPrimary } from "@/lib/motion";
import { useReserve } from "@/components/ReserveProvider";

export default function AlmostThereModal() {
  const { open, closeReserve } = useReserve();
  const router = useRouter();

  function continueToForm() {
    window.open(BRAND.bookingForm, "_blank", "noopener,noreferrer");
    closeReserve();
    router.push("/thank-you");
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#2E2E2E]/40 p-5 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeReserve}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="almost-there-title"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md rounded-[36px] bg-[#FFF8F4] p-8 text-center shadow-2xl sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeReserve}
              className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full text-[#6A615D] transition hover:bg-white"
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <p className="font-script text-3xl text-[#E98E9E]">Almost there</p>
            <h2
              id="almost-there-title"
              className="mt-3 font-serif text-3xl leading-snug text-[#2E2E2E]"
            >
              You&apos;re one step away from your next favourite memory.
            </h2>
            <p className="mt-4 text-[#6A615D] leading-7">
              Continue to secure your seat — canvas, coffee, and good company
              included.
            </p>

            <button type="button" onClick={continueToForm} className={`${btnPrimary} mt-8 w-full`}>
              Continue
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden
              />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
