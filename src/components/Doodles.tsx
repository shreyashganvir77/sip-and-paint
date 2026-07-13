import { cn } from "@/lib/utils";

const doodleClass =
  "pointer-events-none text-[color-mix(in_srgb,var(--color-pink)_78%,var(--color-brown))]";

export function SparkleDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      className={cn(doodleClass, className)}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M20 2 L22 16 L36 20 L22 24 L20 38 L18 24 L4 20 L18 16 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeartDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      className={cn(doodleClass, className)}
      viewBox="0 0 32 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M16 25 C16 25 3 17 3 9.5 C3 5.5 6 3 9.5 3 C12.2 3 14.5 4.6 16 7 C17.5 4.6 19.8 3 22.5 3 C26 3 29 5.5 29 9.5 C29 17 16 25 16 25 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FlowerDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      className={cn(doodleClass, className)}
      viewBox="0 0 48 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M24 28 C24 28 22 42 18 52"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M24 28 C24 28 28 40 34 48"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="24" cy="18" r="4" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="16" cy="22" r="3.5" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="32" cy="22" r="3.5" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="18" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="30" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function PaintBrushDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      className={cn(doodleClass, className)}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M18 46 C14 42 16 36 22 34 L40 16 C43 13 48 13 51 16 C54 19 54 24 51 27 L33 45 C31 51 24 52 18 46 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M22 34 L33 45"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M14 50 C12 54 10 56 8 57 C12 56 16 54 18 50"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrushStrokeDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      className={cn(doodleClass, className)}
      viewBox="0 0 200 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M8 34 C40 12 70 48 100 28 C130 10 160 42 192 22"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.35"
      />
      <path
        d="M14 36 C48 18 78 44 110 30 C142 16 168 40 188 28"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}
