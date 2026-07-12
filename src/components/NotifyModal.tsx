"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, CheckCircle2, Loader2, X } from "lucide-react";
import { notifySchema, type NotifyFormValues } from "@/lib/validations";
import { delay } from "@/lib/utils";

type NotifyModalProps = {
  open: boolean;
  eventTitle: string;
  onClose: () => void;
};

export default function NotifyModal({
  open,
  eventTitle,
  onClose,
}: NotifyModalProps) {
  const titleId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [done, setDone] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NotifyFormValues>({
    resolver: zodResolver(notifySchema),
    defaultValues: { email: "" },
  });

  const { ref: emailRef, ...emailRest } = register("email");

  useEffect(() => {
    if (!open) return;
    setDone(false);
    reset({ email: "" });
    const t = window.setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose, reset]);

  async function onSubmit(data: NotifyFormValues) {
    // Mock notify API — swap for email list / Supabase later
    await delay(1000);
    console.info("[notify]", { ...data, eventTitle });
    setDone(true);
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
          <motion.button
            type="button"
            aria-label="Close dialog backdrop"
            className="absolute inset-0 bg-ink/50 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-border-warm bg-cream p-6 shadow-[var(--shadow-warm)] sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-1.5 text-ink-muted transition hover:bg-canvas-deep hover:text-ink"
              aria-label="Close"
            >
              <X className="size-4" />
            </button>

            {done ? (
              <div className="py-4 text-center">
                <CheckCircle2
                  className="mx-auto size-12 text-terracotta"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <h3
                  id={titleId}
                  className="mt-4 font-serif text-2xl text-ink"
                >
                  You&apos;ll hear from us
                </h3>
                <p className="mt-2 text-sm text-ink-muted">
                  We&apos;ll email you when{" "}
                  <span className="font-medium text-ink">{eventTitle}</span>{" "}
                  opens for booking.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 inline-flex rounded-sm bg-burgundy px-5 py-2.5 text-sm font-medium text-cream transition hover:bg-burgundy-deep"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-canvas-deep text-burgundy">
                    <Bell className="size-4" aria-hidden />
                  </span>
                  <div>
                    <h3
                      id={titleId}
                      className="font-serif text-xl text-ink sm:text-2xl"
                    >
                      Notify me
                    </h3>
                    <p className="text-sm text-ink-muted">{eventTitle}</p>
                  </div>
                </div>

                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="mt-6 space-y-4"
                  noValidate
                >
                  <div>
                    <label
                      htmlFor="notify-email"
                      className="mb-2 block text-sm font-medium text-ink"
                    >
                      Email address
                    </label>
                    <input
                      id="notify-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@email.com"
                      aria-invalid={!!errors.email}
                      className="w-full rounded-lg border border-border-warm bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/55"
                      {...emailRest}
                      ref={(el) => {
                        emailRef(el);
                        inputRef.current = el;
                      }}
                    />
                    {errors.email && (
                      <p
                        className="mt-1.5 text-sm text-terracotta-deep"
                        role="alert"
                      >
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-terracotta px-5 py-3 text-sm font-medium text-cream transition hover:bg-terracotta-deep disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="size-4 animate-spin" aria-hidden />
                        Saving…
                      </>
                    ) : (
                      "Notify me when seats open"
                    )}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
