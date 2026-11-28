export const BRAND = {
  name: "Mitts Paint Party",
  shortName: "MITTS",
  subtitle: "PAINT PARTY",
  tagline: "Paint. Sip. Make Memories.",
  whatsapp: "https://wa.me/919999999999",
  instagram: "@byy_mitt",
  instagramUrl: "https://www.instagram.com/byy_mitt?igsh=dnM4aGRkc3Qxd2k3",
  email: "hello@mittspaintparty.com",
  phone: "+91 99999 99999",
  city: "Nagpur",
  siteUrl: "https://mitt-paint-party.vercel.app/",
} as const;


export const FEATURED_EVENT = {
  id: "paint-party-dec-2026",
  title: "Paint Party",
  date: "5 December 2026",
  time: "3:00 PM – 6:00 PM",
  venue: "Love November — Speciality Coffee & Artisanal Pizzas",
  address: "Love November — Speciality Coffee & Artisanal Pizzas",
  mapsUrl: "https://maps.app.goo.gl/MsRJhZixjCvC7SNq6?g_st=ic",
  pricePerGuest: 499,
  currency: "INR",
  capacity: 15,
  spotsLeft: 15,
  announcement: "Upcoming workshop · 5 December · Only 15 seats",
  included: [
    {
      label: "Art Materials",
      description: "Canvas, acrylics & brushes ready at your seat",
      icon: "canvas" as const,
    },
    {
      label: "Refreshing Drink",
      description: "A refreshing drink while you paint",
      icon: "cafe" as const,
    },
    {
      label: "Return Gift",
      description: "A small keepsake to take home",
      icon: "gift" as const,
    },
    {
      label: "Polaroid Memory",
      description: "A snapshot of your creative evening",
      icon: "polaroid" as const,
    },
    {
      label: "Fun Games",
      description: "Icebreakers between brushstrokes",
      icon: "games" as const,
    },
  ],
} as const;

/**
 * UPI payment details.
 * Use a *merchant / business* UPI ID (PhonePe Business, Paytm for Business,
 * GPay for Business, BharatPe — all free). Personal UPI IDs are often blocked
 * by payment apps when opened from a website link with a pre-filled amount.
 */
export const PAYMENT = {
  upiId: "9834220713@axl",
  /** Mobile number linked to UPI — guests pay via "To mobile number". */
  upiNumber: "9834220713",
  payeeName: "Mitali Ghatol",
  note: "Paint Party 5 Dec",
  /**
   * true  → one-tap buttons open the UPI app with amount pre-filled.
   *         Only works with a business/merchant UPI ID.
   * false → buttons copy the UPI mobile number and open the app; guest pays
   *         "To mobile number" and enters the amount. Needed for personal UPI IDs, which PhonePe/GPay
   *         decline ("declined for security reasons") when opened from a site.
   */
  directLinks: false as boolean,
} as const;

export const HERO_IMAGE = {
  src: "/hero/hero-cozy.png",
  alt: "Amateur sunset canvas on an easel with iced coffee, paints, candle, and cozy cafe vibes",
} as const;

export const HERO_AVATARS = [
  { src: "/gallery/guest-1.png" },
  { src: "/gallery/guest-2.png" },
  { src: "/gallery/guest-5.png" },
] as const;

export const WORKSHOP_POLAROID = "/gallery/workshop-polaroid.png";

export const TESTIMONIALS = [
  {
    id: "t1",
    quote:
      "I came nervous and left glowing. The room felt like a warm living room with better music.",
    name: "Ananya M.",
    detail: "First-timer · Nagpur",
  },
  {
    id: "t2",
    quote:
      "Perfect date night. Coffee, brushes, and zero pressure to be an artist.",
    name: "Rohan & Kiara",
    detail: "Couple night",
  },
  {
    id: "t3",
    quote:
      "My painting still hangs in my flat. Best three hours I’ve spent this year.",
    name: "Sneha P.",
    detail: "Happy creator",
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: "Do I need painting experience?",
    a: "Not at all. We guide every step — from first stroke to finishing touches.",
  },
  {
    q: "What’s included in the pass?",
    a: "Canvas, paints, brushes, a refreshing drink, a polaroid memory, and a little return gift.",
  },
  {
    q: "Can I come alone?",
    a: "Yes. Many guests come solo and leave with new friends.",
  },
  {
    q: "Where is the studio?",
    a: "Love November — Speciality Coffee & Artisanal Pizzas.",
  },
  {
    q: "What should I wear?",
    a: "Something comfortable you don’t mind getting a tiny speck of paint on. Aprons are provided.",
  },
] as const;

export const DRINK_PREFERENCES = [
  { value: "coffee", label: "Coffee" },
  { value: "mocktail", label: "Artisan mocktail" },
  { value: "sparkling", label: "Sparkling water" },
  { value: "tea", label: "Chai / tea" },
] as const;

export const DIETARY_OPTIONS = [
  { value: "none", label: "No restrictions" },
  { value: "vegetarian", label: "Vegetarian" },
  { value: "vegan", label: "Vegan" },
  { value: "gluten-free", label: "Gluten-free" },
  { value: "nut-allergy", label: "Nut allergy" },
] as const;

export function formatPrice(amount: number, currency = "INR") {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
