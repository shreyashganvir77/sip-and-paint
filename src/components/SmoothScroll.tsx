"use client";

import { useEffect, type ReactNode } from "react";
import { ReactLenis, useLenis } from "lenis/react";

function LenisWindowBridge() {
  const lenis = useLenis();

  useEffect(() => {
    const win = window as Window & {
      __lenis?: typeof lenis;
    };
    win.__lenis = lenis;
    return () => {
      delete win.__lenis;
    };
  }, [lenis]);

  return null;
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.08,
        smoothWheel: true,
        anchors: true,
      }}
    >
      <LenisWindowBridge />
      {children}
    </ReactLenis>
  );
}
