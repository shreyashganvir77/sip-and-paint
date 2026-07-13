"use client";

import ReserveButton from "@/components/ReserveButton";

export default function StickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-4 md:hidden">
      <ReserveButton className="w-full shadow-[0_12px_40px_-10px_rgb(233_142_158/0.55)]" />
    </div>
  );
}
