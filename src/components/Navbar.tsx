"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLenis } from "lenis/react";
import { cn, scrollToId } from "@/lib/utils";
import ReserveButton from "@/components/ReserveButton";

const LINKS = [
  { label: "Home", href: "home" },
  { label: "Workshop", href: "workshop" },
  { label: "About", href: "about" },
  { label: "FAQ", href: "faq" },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [egg, setEgg] = useState(false);
  const clicks = useRef(0);

  useLenis((instance) => {
    const next = instance.scroll > 16;
    setScrolled((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function goTo(id: string) {
    setOpen(false);
    scrollToId(id);
  }

  function onLogoClick(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    clicks.current += 1;
    if (clicks.current >= 5) {
      clicks.current = 0;
      setEgg(true);
      window.setTimeout(() => setEgg(false), 3200);
    }
    goTo("home");
  }

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-[background-color,backdrop-filter,border-color,box-shadow,padding] duration-300",
        scrolled
          ? "border-b border-white/40 bg-white/60 py-3 shadow-[0_4px_24px_-16px_rgb(46_46_46/0.18)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent py-5 backdrop-blur-0",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          onClick={onLogoClick}
          className="cursor-brush text-xl font-bold tracking-wide text-[#2E2E2E] sm:text-2xl"
        >
          <span aria-hidden>🎨 </span>
          Mitts Paint Party
        </Link>

        <nav
          className="hidden items-center gap-10 text-[15px] text-[#2E2E2E]/80 md:flex"
          aria-label="Primary"
        >
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={`#${link.href}`}
              onClick={(e) => {
                e.preventDefault();
                goTo(link.href);
              }}
              className="transition hover:text-[#2E2E2E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ReserveButton className="hidden px-6 py-3 text-sm sm:inline-flex" />

          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full text-[#2E2E2E] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/40 bg-white/80 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-4">
              {LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={`#${link.href}`}
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(link.href);
                    }}
                    className="block rounded-xl px-3 py-3 text-[15px] text-[#2E2E2E]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <ReserveButton
                  className="w-full"
                  onClickExtra={() => setOpen(false)}
                />
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {egg && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute top-full right-4 left-4 mx-auto mt-3 max-w-sm rounded-2xl bg-white px-5 py-4 text-center text-sm text-[#2E2E2E] shadow-lg sm:right-8 sm:left-auto"
            role="status"
          >
            You found a little splash of creativity! 🎨
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
