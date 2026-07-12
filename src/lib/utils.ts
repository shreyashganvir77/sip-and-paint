export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Mock API delay — swap for Supabase / Stripe later */
export function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
