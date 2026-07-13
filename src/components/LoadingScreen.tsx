"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function LoadingScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const seen = sessionStorage.getItem("mitts-loader");
    if (seen) {
      setShow(false);
      return;
    }

    const t = window.setTimeout(() => {
      sessionStorage.setItem("mitts-loader", "1");
      setShow(false);
    }, 1500);

    return () => window.clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFF8F4]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
        >
          <motion.div
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6"
          >
            <svg
              width="64"
              height="64"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden
            >
              <motion.path
                d="M18 46 C14 42 16 36 22 34 L40 16 C43 13 48 13 51 16 C54 19 54 24 51 27 L33 45 C31 51 24 52 18 46 Z"
                stroke="#E98E9E"
                strokeWidth="1.8"
                strokeLinejoin="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
              />
            </svg>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="font-serif text-4xl tracking-[0.28em] text-[#2E2E2E]"
          >
            MITTS
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="mt-2 text-xs tracking-[0.32em] text-[#A0897E]"
          >
            PAINT PARTY
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
