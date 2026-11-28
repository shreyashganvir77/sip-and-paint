"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Check, ImagePlus, Loader2, X } from "lucide-react";
import UpiPay from "@/components/UpiPay";
import {
  bookingSchema,
  MAX_SCREENSHOT_CHARS,
  type Booking,
  type BookingInput,
} from "@/lib/booking";
import { FEATURED_EVENT, formatPrice } from "@/lib/constants";
import { btnPrimary } from "@/lib/motion";

/** Shrink a phone screenshot to a small JPEG data URL so uploads stay fast. */
async function compressImage(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not read that image"));
      el.src = url;
    });
    for (const [maxSide, quality] of [
      [1600, 0.82],
      [1200, 0.7],
      [900, 0.6],
    ] as const) {
      const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext("2d");
      if (!ctx) break;
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const data = canvas.toDataURL("image/jpeg", quality);
      if (data.length <= MAX_SCREENSHOT_CHARS) return data;
    }
    throw new Error("That image is too large — try a regular screenshot");
  } finally {
    URL.revokeObjectURL(url);
  }
}

const input =
  "mt-2 w-full rounded-2xl border border-[#EADBD3] bg-white px-4 py-3.5 text-[#2E2E2E] outline-none transition placeholder:text-[#C2B3AB] focus:border-[#E98E9E] focus:ring-2 focus:ring-[#E98E9E]/25";
const label = "block text-left text-sm font-medium text-[#2E2E2E]";
const errorText = "mt-1.5 text-left text-xs text-[#C4536A]";

function StepHeading({ n, title }: { n: number; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#E98E9E] text-sm font-semibold text-white">
        {n}
      </span>
      <h2 className="font-serif text-2xl text-[#2E2E2E]">{title}</h2>
    </div>
  );
}

export default function BookingForm() {
  const router = useRouter();
  const [preview, setPreview] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BookingInput, unknown, Booking>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { transactionId: "", website: "" },
  });

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setFileError(null);
    if (!file.type.startsWith("image/")) {
      setFileError("Please choose an image (screenshot or photo)");
      return;
    }
    setProcessing(true);
    try {
      const data = await compressImage(file);
      setPreview(data);
      setValue("screenshot", data, { shouldValidate: true });
    } catch (err) {
      setFileError(err instanceof Error ? err.message : "Could not read that image");
    } finally {
      setProcessing(false);
    }
  }

  function clearFile() {
    setPreview(null);
    setValue("screenshot", "", { shouldValidate: false });
  }

  async function onSubmit(values: Booking) {
    setSubmitError(null);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) throw new Error(result?.error ?? "Something went wrong");
      router.push("/thank-you");
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
    }
  }

  const card = "rounded-[32px] bg-[#FFF8F4] p-6 shadow-soft sm:p-8";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
      {/* Honeypot: hidden from people, bots tend to fill it in. */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        {...register("website")}
      />

      <section className={card}>
        <StepHeading n={1} title="Your details" />
        <div className="mt-6 grid gap-5">
          <div>
            <label htmlFor="fullName" className={label}>Full name</label>
            <input id="fullName" autoComplete="name" className={input} placeholder="Your name" {...register("fullName")} />
            {errors.fullName && <p className={errorText}>{errors.fullName.message}</p>}
          </div>
          <div>
            <label htmlFor="phone" className={label}>Phone number (WhatsApp)</label>
            <input id="phone" type="tel" inputMode="tel" autoComplete="tel" className={input} placeholder="98XXXXXXXX" {...register("phone")} />
            {errors.phone && <p className={errorText}>{errors.phone.message}</p>}
          </div>
          <div>
            <label htmlFor="email" className={label}>Email address</label>
            <input id="email" type="email" inputMode="email" autoComplete="email" className={input} placeholder="you@example.com" {...register("email")} />
            {errors.email && <p className={errorText}>{errors.email.message}</p>}
          </div>
          <div>
            <label htmlFor="age" className={label}>Age</label>
            <input id="age" type="number" inputMode="numeric" min={5} max={100} className={input} placeholder="e.g. 24" {...register("age")} />
            {errors.age && <p className={errorText}>{errors.age.message}</p>}
          </div>
        </div>
      </section>

      <section className={card}>
        <StepHeading n={2} title={`Pay ${formatPrice(FEATURED_EVENT.pricePerGuest)}`} />
        <div className="mt-6">
          <UpiPay />
        </div>
      </section>

      <section className={card}>
        <StepHeading n={3} title="Add payment screenshot" />
        <input type="hidden" {...register("screenshot")} />

        <div className="mt-6">
          {preview ? (
            <div className="relative mx-auto w-fit">
              {/* eslint-disable-next-line @next/next/no-img-element -- local data URL preview */}
              <img src={preview} alt="Payment screenshot preview" className="max-h-72 rounded-2xl border border-[#EADBD3]" />
              <button
                type="button"
                onClick={clearFile}
                aria-label="Remove screenshot"
                className="absolute -top-3 -right-3 flex size-8 items-center justify-center rounded-full bg-white text-[#6A615D] shadow-soft"
              >
                <X size={16} />
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-sm text-[#6A615D]">
                <Check size={16} className="text-[#E98E9E]" aria-hidden /> Screenshot added
              </p>
            </div>
          ) : (
            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#EADBD3] bg-white px-6 py-10 text-center transition hover:border-[#E98E9E]">
              {processing ? (
                <Loader2 size={28} className="animate-spin text-[#E98E9E]" aria-hidden />
              ) : (
                <ImagePlus size={28} className="text-[#E98E9E]" aria-hidden />
              )}
              <span className="font-medium text-[#2E2E2E]">
                {processing ? "Preparing image…" : "Tap to upload screenshot"}
              </span>
              <span className="text-xs text-[#A0897E]">The payment success screen from your UPI app</span>
              <input type="file" accept="image/*" className="sr-only" onChange={onFile} disabled={processing} />
            </label>
          )}
          {(fileError || errors.screenshot) && (
            <p className={`${errorText} text-center`}>{fileError ?? errors.screenshot?.message}</p>
          )}
        </div>

        <div className="mt-6">
          <label htmlFor="transactionId" className={label}>
            UPI transaction ID <span className="font-normal text-[#A0897E]">(optional)</span>
          </label>
          <input id="transactionId" className={input} placeholder="12-digit UTR / reference number" {...register("transactionId")} />
        </div>
      </section>

      {submitError && (
        <p role="alert" className="rounded-2xl bg-[#FBE4E8] px-4 py-3 text-center text-sm text-[#C4536A]">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting || processing}
        className={`${btnPrimary} w-full !bg-[#E98E9E] !text-white disabled:opacity-60`}
      >
        {isSubmitting ? (
          <>
            <Loader2 size={18} className="animate-spin" aria-hidden /> Saving your seat…
          </>
        ) : (
          <>
            Confirm my booking
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </>
        )}
      </button>
      <p className="text-center text-xs text-[#A0897E]">
        Your seat is confirmed once we verify the payment — we&apos;ll message you on WhatsApp.
      </p>
    </form>
  );
}
