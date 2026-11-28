import { z } from "zod";

/** Max size of the compressed screenshot we send (base64 data URL length). */
export const MAX_SCREENSHOT_CHARS = 3_000_000; // ~2.2 MB image

export const bookingSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(80),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, ""))
    .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number")),
  email: z.string().trim().pipe(z.email("Enter a valid email address")),
  age: z.coerce
    .number({ message: "Enter your age" })
    .int("Enter your age in whole years")
    .min(5, "Enter a valid age")
    .max(100, "Enter a valid age"),
  transactionId: z.string().trim().max(40).optional().default(""),
  screenshot: z
    .string({ message: "Please add a payment screenshot" })
    .startsWith("data:image/", "Please add a payment screenshot")
    .max(MAX_SCREENSHOT_CHARS, "Screenshot is too large"),
  // Honeypot — real people never fill this hidden field.
  website: z.string().max(0).optional().default(""),
});

export type BookingInput = z.input<typeof bookingSchema>;
export type Booking = z.output<typeof bookingSchema>;
