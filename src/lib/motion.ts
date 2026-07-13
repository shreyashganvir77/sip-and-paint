export const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" as const },
  transition: { duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const },
};

export const fadeUpImmediate = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const },
};

/** Cream → pink primary CTA */
export const btnPrimary =
  "group inline-flex items-center justify-center gap-2 rounded-full bg-[#FFF8F4] px-7 py-4 font-medium text-[#E98E9E] shadow-[0_8px_24px_-12px_rgb(46_46_46/0.25)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#E98E9E] hover:text-white hover:shadow-[0_18px_40px_-14px_rgb(233_142_158/0.55)] cursor-brush";

export const btnPrimarySolid =
  "group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-medium text-[#E98E9E] shadow-[0_8px_24px_-12px_rgb(46_46_46/0.2)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#FFF8F4] hover:shadow-[0_18px_40px_-14px_rgb(46_46_46/0.28)] cursor-brush";
