import { cn } from "@/lib/utils";

type TapeProps = {
  side?: "tl" | "tr";
  className?: string;
};

export default function Tape({ side = "tl", className }: TapeProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute z-[3] h-[1.65rem] w-[5.5rem] bg-tape/90 shadow-[0_1px_3px_rgb(61_43_34/0.12)] backdrop-blur-[1px]",
        side === "tl" && "-top-[0.65rem] left-5 -rotate-8",
        side === "tr" && "-top-[0.55rem] right-6 rotate-6",
        className,
      )}
    />
  );
}
