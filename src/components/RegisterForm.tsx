"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { CheckCircle2, Loader2, Users } from "lucide-react";
import {
  DIETARY_OPTIONS,
  DRINK_PREFERENCES,
  FEATURED_EVENT,
  formatPrice,
} from "@/lib/constants";
import {
  registrationSchema,
  type RegistrationFormValues,
} from "@/lib/validations";
import { cn, delay } from "@/lib/utils";

export default function RegisterForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      guests: 1,
      drinkPreference: "red-wine",
      dietaryPreference: "none",
    },
    mode: "onChange",
  });

  const guests = Number(watch("guests") || 1);
  const total = guests * FEATURED_EVENT.pricePerGuest;

  useEffect(() => {
    if (!submitted) return;
    const end = Date.now() + 1200;
    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ["#c45c3e", "#6b2d3c", "#c4a35a", "#faf6f0"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ["#c45c3e", "#6b2d3c", "#c4a35a", "#faf6f0"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, [submitted]);

  async function onSubmit(data: RegistrationFormValues) {
    setSubmitError(null);
    try {
      // Mock submission — replace with Supabase / Stripe endpoint
      await delay(1500);
      console.info("[registration]", data, { total });
      setSubmitted(true);
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    }
  }

  return (
    <section
      id="register"
      className="scroll-mt-8 bg-burgundy-deep px-6 py-20 sm:py-28"
      aria-labelledby="register-heading"
    >
      <div className="mx-auto max-w-xl">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-soft">
            Reserve
          </p>
          <h2
            id="register-heading"
            className="mt-3 font-serif text-3xl text-cream sm:text-4xl md:text-5xl"
          >
            Reserve your seat
          </h2>
          <p className="mx-auto mt-4 max-w-md text-cream/75">
            Claim your canvas and tote in under a minute. We&apos;ll email
            confirmation and studio directions.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-cream p-6 shadow-[var(--shadow-warm)] sm:p-8">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="flex flex-col items-center py-10 text-center"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2
                  className="size-14 text-terracotta"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <h3 className="mt-5 font-serif text-2xl text-ink sm:text-3xl">
                  You&apos;re on the list
                </h3>
                <p className="mt-3 max-w-sm text-ink-muted">
                  We&apos;ve reserved your canvas and tote for{" "}
                  <span className="font-medium text-ink">
                    {FEATURED_EVENT.title}
                  </span>
                  . Watch your inbox for details.
                </p>
                <p className="mt-6 text-sm text-ink-muted">
                  Total ·{" "}
                  <span className="font-medium text-burgundy">
                    {formatPrice(total)}
                  </span>
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
                noValidate
              >
                <Field
                  id="fullName"
                  label="Full name"
                  error={errors.fullName?.message}
                >
                  <input
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    aria-invalid={!!errors.fullName}
                    className={fieldClass(!!errors.fullName)}
                    placeholder="Aanya Sharma"
                    {...register("fullName")}
                  />
                </Field>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    id="email"
                    label="Email"
                    error={errors.email?.message}
                  >
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                      className={fieldClass(!!errors.email)}
                      placeholder="you@email.com"
                      {...register("email")}
                    />
                  </Field>
                  <Field
                    id="phone"
                    label="Phone"
                    error={errors.phone?.message}
                  >
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      aria-invalid={!!errors.phone}
                      className={fieldClass(!!errors.phone)}
                      placeholder="+91 98765 43210"
                      {...register("phone")}
                    />
                  </Field>
                </div>

                <Field
                  id="guests"
                  label="Number of guests"
                  error={errors.guests?.message}
                >
                  <div className="relative">
                    <Users
                      className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
                      aria-hidden
                    />
                    <select
                      id="guests"
                      aria-invalid={!!errors.guests}
                      className={cn(fieldClass(!!errors.guests), "pl-10")}
                      {...register("guests", { valueAsNumber: true })}
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "guest" : "guests"}
                        </option>
                      ))}
                    </select>
                  </div>
                </Field>

                <fieldset>
                  <legend className="mb-2.5 text-sm font-medium text-ink">
                    Drink preference
                  </legend>
                  <div
                    className="grid grid-cols-2 gap-2"
                    role="radiogroup"
                    aria-label="Drink preference"
                  >
                    {DRINK_PREFERENCES.map((opt) => (
                      <label
                        key={opt.value}
                        className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-border-warm bg-canvas/50 px-3 py-2.5 text-sm has-[:checked]:border-terracotta has-[:checked]:bg-terracotta/8"
                      >
                        <input
                          type="radio"
                          value={opt.value}
                          className="accent-terracotta"
                          {...register("drinkPreference")}
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                  {errors.drinkPreference && (
                    <p className="mt-1.5 text-sm text-terracotta-deep" role="alert">
                      {errors.drinkPreference.message}
                    </p>
                  )}
                </fieldset>

                <Field
                  id="dietaryPreference"
                  label="Dietary preference"
                  error={errors.dietaryPreference?.message}
                >
                  <select
                    id="dietaryPreference"
                    aria-invalid={!!errors.dietaryPreference}
                    className={fieldClass(!!errors.dietaryPreference)}
                    {...register("dietaryPreference")}
                  >
                    {DIETARY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </Field>

                <div className="flex items-center justify-between rounded-xl bg-canvas-deep/80 px-4 py-3.5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-ink-muted">
                      Estimated total
                    </p>
                    <p className="mt-0.5 text-sm text-ink-muted">
                      {guests} × {formatPrice(FEATURED_EVENT.pricePerGuest)}
                    </p>
                  </div>
                  <p className="font-serif text-2xl text-burgundy">
                    {formatPrice(total)}
                  </p>
                </div>

                {submitError && (
                  <p className="text-sm text-terracotta-deep" role="alert">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-terracotta px-6 py-3.5 text-sm font-medium tracking-wide text-cream transition hover:bg-terracotta-deep disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden />
                      Securing your seat…
                    </>
                  ) : (
                    "Complete registration"
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2.5 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-sm text-terracotta-deep" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function fieldClass(hasError: boolean) {
  return cn(
    "w-full rounded-lg border bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/55 transition",
    hasError
      ? "border-terracotta-deep"
      : "border-border-warm hover:border-ink-muted/40",
  );
}
