export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

type LenisLike = {
  scrollTo: (
    target: HTMLElement | string | number,
    options?: { offset?: number },
  ) => void;
};

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  const lenis = (window as Window & { __lenis?: LenisLike }).__lenis;
  if (lenis) {
    lenis.scrollTo(el, { offset: -12 });
    return;
  }

  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Mock API delay — swap for Supabase / Stripe later */
export function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
