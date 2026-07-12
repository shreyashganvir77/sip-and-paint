export const BRAND = {
  name: "Mitt Workshop",
  tagline: "Sip & paint — acrylic on canvas",
} as const;

export const FEATURED_EVENT = {
  id: "sip-paint-july-2026",
  title: "Sip & Paint · Acrylic Canvas Night",
  date: "Saturday, July 26, 2026",
  time: "6:00 PM – 9:00 PM",
  venue: "The Canvas Loft, Bandra West",
  address: "14 Hill Road, Mumbai",
  pricePerGuest: 2499,
  currency: "INR",
  capacity: 24,
  spotsLeft: 8,
  announcement: "Next workshop · July 26 · Only 8 seats left",
  included: [
    { label: "Stretched canvas & easel setup", icon: "canvas" as const },
    { label: "Premium acrylic paints & brushes", icon: "paint" as const },
    { label: "Wine or artisan mocktails", icon: "wine" as const },
    { label: "Seasonal grazing boards", icon: "food" as const },
    { label: "Guided instruction for all levels", icon: "guide" as const },
  ],
} as const;

export const FUTURE_EVENTS = [
  {
    id: "florals-aug",
    title: "Wildflower Studio Night",
    date: "August 16, 2026",
    time: "5:30 PM",
    venue: "Greenhouse Studio, Pune",
    price: 2299,
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80",
    theme: "Botanical acrylics on canvas",
  },
  {
    id: "abstract-sep",
    title: "Abstract Acrylic Evening",
    date: "September 13, 2026",
    time: "7:00 PM",
    venue: "Atelier House, Mumbai",
    price: 2699,
    image:
      "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80",
    theme: "Bold brushwork on canvas",
  },
  {
    id: "landscape-oct",
    title: "Golden Hour Landscapes",
    date: "October 11, 2026",
    time: "4:00 PM",
    venue: "Riverbend Barn, Lonavala",
    price: 2899,
    image:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80",
    theme: "Warm landscape acrylics",
  },
] as const;

/**
 * Placeholder gallery images — replace with DB-mapped workshop photos later.
 */
export const GALLERY_PLACEHOLDERS = [
  {
    id: "g1",
    src: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=900&q=80",
    alt: "Artist painting acrylics on canvas at an easel",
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
    src: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900&q=80",
    alt: "Finished acrylic painting on canvas",
    span: "square" as const,
  },
  {
    id: "g4",
    src: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900&q=80",
    alt: "Acrylic paint splatters on a studio table",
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
    src: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=900&q=80",
    alt: "Close-up of expressive acrylic brushwork",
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
