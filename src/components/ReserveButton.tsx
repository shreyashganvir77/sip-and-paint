"use client";

import { ArrowRight } from "lucide-react";
import { btnPrimary, btnPrimarySolid } from "@/lib/motion";
import { useReserve } from "@/components/ReserveProvider";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  label?: string;
  variant?: "cream" | "onPink";
  onClickExtra?: () => void;
};

export default function ReserveButton({
  className,
  label = "Reserve My Seat",
  variant = "cream",
  onClickExtra,
}: Props) {
  const { openReserve } = useReserve();

  return (
    <button
      type="button"
      onClick={() => {
        onClickExtra?.();
        openReserve();
      }}
      className={cn(
        variant === "cream" ? btnPrimary : btnPrimarySolid,
        className,
      )}
    >
      {label}
      <ArrowRight
        size={18}
        className="transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden
      />
    </button>
  );
}
