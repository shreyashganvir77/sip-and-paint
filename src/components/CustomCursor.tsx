"use client";

import { useEffect, useState } from "react";
import { Palette, Paintbrush } from "lucide-react";

type Mode = "default" | "brush" | "palette";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [mode, setMode] = useState<Mode>("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;

    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("a, button, .cursor-brush, [data-cursor='brush']")) {
        setMode("brush");
        return;
      }
      if (target.closest("img, .cursor-palette, [data-cursor='palette']")) {
        setMode("palette");
        return;
      }
      setMode("default");
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  if (!visible || mode === "default") return null;

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 z-[110] hidden -translate-x-1/2 -translate-y-1/2 md:block"
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      aria-hidden
    >
      <div className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2.5 text-[#E98E9E] shadow-md backdrop-blur-sm">
        {mode === "brush" ? (
          <Paintbrush size={18} strokeWidth={1.6} />
        ) : (
          <Palette size={18} strokeWidth={1.6} />
        )}
      </div>
    </div>
  );
}
