export const BRAND = {
  name: "Mitt Workshop",
  tagline: "Sip, paint, and take home your own acrylic tote",
} as const;

export const FEATURED_EVENT = {
  id: "tote-paint-july-2026",
  title: "Acrylic Tote Painting Night",
  date: "Saturday, July 26, 2026",
  time: "6:00 PM – 9:00 PM",
  venue: "The Canvas Loft, Bandra West",
  address: "14 Hill Road, Mumbai",
  pricePerGuest: 2499,
  currency: "INR",
  capacity: 24,
  spotsLeft: 8,
  announcement: "Next tote night · July 26 · Only 8 bags left",
  included: [
    { label: "Blank cotton tote bag to keep", icon: "tote" as const },
    { label: "Fabric-safe acrylic paints & brushes", icon: "paint" as const },
    { label: "Wine or artisan mocktails", icon: "wine" as const },
    { label: "Seasonal grazing boards", icon: "food" as const },
    { label: "Step-by-step design guidance", icon: "guide" as const },
  ],
} as const;

export const FUTURE_EVENTS = [
  {
    id: "florals-aug",
    title: "Wildflower Totes",
    date: "August 16, 2026",
    time: "5:30 PM",
    venue: "Greenhouse Studio, Pune",
    price: 2299,
    image:
      "https://images.unsplash.com/photo-1771585655058-1772ec95b84b?w=800&q=80",
    theme: "Botanical acrylic florals",
  },
  {
    id: "pop-sep",
    title: "Pop Portrait Totes",
    date: "September 13, 2026",
    time: "7:00 PM",
    venue: "Atelier House, Mumbai",
    price: 2699,
    image:
      "https://images.unsplash.com/photo-1766507337866-947c89b5d7ab?w=800&q=80",
    theme: "Bold face & graphic acrylics",
  },
  {
    id: "colorblock-oct",
    title: "Color Block Carryalls",
    date: "October 11, 2026",
    time: "4:00 PM",
    venue: "Riverbend Barn, Lonavala",
    price: 2899,
    image:
      "https://images.unsplash.com/photo-1780480999314-b82a1f2f9de6?w=800&q=80",
    theme: "Playful color-block acrylics",
  },
] as const;

/**
 * Placeholder gallery images — replace with DB-mapped workshop photos later.
 * Prefer real guest tote photos once available.
 */
export const GALLERY_PLACEHOLDERS = [
  {
    id: "g1",
    src: "https://images.unsplash.com/photo-1771585655058-1772ec95b84b?w=900&q=80",
    alt: "Cream canvas tote with blue floral design",
    span: "tall" as const,
  },
  {
    id: "g2",
    src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900&q=80",
    alt: "Acrylic paint brushes and palette",
    span: "wide" as const,
  },
  {
    id: "g3",
    src: "https://images.unsplash.com/photo-1766507337866-947c89b5d7ab?w=900&q=80",
    alt: "Person carrying a hand-painted graphic tote bag",
    span: "square" as const,
  },
  {
    id: "g4",
    src: "https://images.unsplash.com/photo-1780480999314-b82a1f2f9de6?w=900&q=80",
    alt: "Colorful acrylic-style canvas tote on a rack",
    span: "tall" as const,
  },
  {
    id: "g5",
    src: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=900&q=80",
    alt: "Hands mixing warm acrylic paint colors",
    span: "square" as const,
  },
  {
    id: "g6",
    src: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900&q=80",
    alt: "Acrylic paint splatters on a studio table",
    span: "wide" as const,
  },
] as const;

export const DRINK_PREFERENCES = [
  { value: "red-wine", label: "Red wine" },
  { value: "white-wine", label: "White wine" },
  { value: "mocktail", label: "Artisan mocktail" },
  { value: "sparkling", label: "Sparkling water" },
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
