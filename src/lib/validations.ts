import { z } from "zod";

export const registrationSchema = z.object({
  fullName: z
    .string()
    .min(2, "Please enter your full name")
    .max(80, "Name is too long"),
  email: z.email("Enter a valid email address"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .max(15, "Phone number is too long")
    .regex(/^[+]?[\d\s()-]+$/, "Enter a valid phone number"),
  guests: z
    .number({ message: "Select number of guests" })
    .int("Must be a whole number")
    .min(1, "At least 1 guest")
    .max(6, "Maximum 6 guests per booking"),
  drinkPreference: z.enum(
    ["red-wine", "white-wine", "mocktail", "sparkling"],
    { message: "Select a drink preference" },
  ),
  dietaryPreference: z.enum(
    ["none", "vegetarian", "vegan", "gluten-free", "nut-allergy"],
    { message: "Select a dietary preference" },
  ),
});

export type RegistrationFormValues = z.infer<typeof registrationSchema>;

export const notifySchema = z.object({
  email: z.email("Enter a valid email address"),
});

export type NotifyFormValues = z.infer<typeof notifySchema>;
