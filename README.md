# mitt paint party · Sip & Paint

A conversion-focused landing page for Sip & Paint workshop registrations.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React
- React Hook Form + Zod
- canvas-confetti (success state)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
  app/                 # Layout, page, global styles
  components/
    Hero.tsx           # Full-bleed hook + announcement
    EventDetails.tsx   # Date, venue, inclusions
    RegisterForm.tsx   # Validated booking form
    FutureEvents.tsx   # Upcoming workshops + notify
    NotifyModal.tsx    # Email capture modal
    Gallery.tsx        # Past workshop placeholders
    Footer.tsx
  lib/
    constants.ts       # Event data & brand copy
    validations.ts     # Zod schemas
    utils.ts
```

## Swapping the mock APIs

- Registration submit in `RegisterForm.tsx` uses a 1.5s delay — replace with Supabase / Stripe.
- Notify Me in `NotifyModal.tsx` uses a 1s delay — replace with your email list provider.
- Gallery notes where to map database images later.
