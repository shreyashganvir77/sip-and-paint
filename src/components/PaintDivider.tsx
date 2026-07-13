export default function PaintDivider() {
  return (
    <div className="relative -my-6 flex justify-center overflow-hidden px-6" aria-hidden>
      <svg
        viewBox="0 0 800 48"
        className="h-10 w-full max-w-3xl text-[#E98E9E]/45 sm:h-12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M20 28 C80 8 140 42 210 22 C280 4 340 40 410 24 C480 8 540 38 610 20 C680 4 740 34 780 18"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M28 30 C100 14 170 36 250 24 C330 12 400 36 480 26 C560 16 640 34 720 22"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.35"
        />
      </svg>
    </div>
  );
}
