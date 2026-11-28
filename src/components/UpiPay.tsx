"use client";

import { useState, useSyncExternalStore } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Check, Copy, Smartphone } from "lucide-react";
import { FEATURED_EVENT, PAYMENT, formatPrice } from "@/lib/constants";

type Platform = "android" | "ios" | "desktop";

/** Standard UPI query string (NPCI spec). */
function upiQuery() {
  const params = new URLSearchParams({
    pa: PAYMENT.upiId,
    pn: PAYMENT.payeeName,
    am: FEATURED_EVENT.pricePerGuest.toFixed(2),
    cu: "INR",
    tn: PAYMENT.note,
  });
  // UPI apps expect %20 for spaces (not "+") and a literal "@" in the UPI ID.
  return params.toString().replace(/\+/g, "%20").replace(/%40/g, "@");
}

/** Generic link: Android shows a chooser with every installed UPI app. */
const UPI_LINK = `upi://pay?${upiQuery()}`;

/**
 * iOS has no app chooser for upi://, so each app needs its own scheme.
 * On Android we use intent:// URLs, which also work inside the Instagram /
 * WhatsApp in-app browsers where plain upi:// links are often ignored.
 */
const APPS = [
  {
    name: "Google Pay",
    ios: `gpay://upi/pay?${upiQuery()}`,
    androidPackage: "com.google.android.apps.nbu.paisa.user",
  },
  {
    name: "PhonePe",
    ios: `phonepe://pay?${upiQuery()}`,
    androidPackage: "com.phonepe.app",
  },
  {
    name: "Paytm",
    ios: `paytmmp://pay?${upiQuery()}`,
    androidPackage: "net.one97.paytm",
  },
] as const;

function androidIntent(pkg?: string) {
  const target = pkg ? `package=${pkg};` : "";
  return `intent://pay?${upiQuery()}#Intent;scheme=upi;${target}end`;
}

const noopSubscribe = () => () => {};

function detectPlatform(): Platform {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return "android";
  if (
    /iphone|ipad|ipod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  ) {
    return "ios";
  }
  return "desktop";
}

const chip =
  "inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-[#2E2E2E] shadow-soft transition hover:scale-[1.03] hover:text-[#E98E9E]";

export default function UpiPay() {
  // null during server render; real platform once hydrated on the client.
  const platform = useSyncExternalStore<Platform | null>(
    noopSubscribe,
    detectPlatform,
    () => null,
  );
  const [copied, setCopied] = useState(false);

  async function copyId() {
    try {
      await navigator.clipboard.writeText(PAYMENT.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — ID is visible anyway */
    }
  }

  const amount = formatPrice(FEATURED_EVENT.pricePerGuest);
  const isMobile = platform === "android" || platform === "ios";

  return (
    <section className="w-full max-w-md rounded-[32px] bg-[#FFF8F4] p-7 text-center shadow-soft sm:p-9">
      <p className="font-script text-2xl text-[#E98E9E]">Final step</p>
      <h2 className="mt-2 font-serif text-2xl text-[#2E2E2E]">
        Pay {amount} to confirm your seat
      </h2>

      {isMobile && (
        <div className="mt-6 flex flex-col gap-3">
          {platform === "android" && (
            <a
              href={androidIntent()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E98E9E] px-6 py-4 font-medium text-white shadow-soft transition hover:scale-[1.02]"
            >
              <Smartphone size={18} aria-hidden />
              Pay with any UPI app
            </a>
          )}
          <p className="text-xs text-[#A0897E]">
            {platform === "android" ? "Or open a specific app" : "Choose your app"}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {APPS.map((app) => (
              <a
                key={app.name}
                href={platform === "android" ? androidIntent(app.androidPackage) : app.ios}
                className={chip}
              >
                {app.name}
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-col items-center">
        {isMobile && (
          <p className="mb-3 text-xs text-[#A0897E]">
            Or scan from another phone
          </p>
        )}
        <div className="rounded-2xl bg-white p-4">
          <QRCodeSVG value={UPI_LINK} size={isMobile ? 150 : 200} level="M" />
        </div>
        {!isMobile && (
          <p className="mt-3 text-sm text-[#6A615D]">
            Scan with any UPI app — GPay, PhonePe, Paytm, BHIM…
          </p>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 text-left">
        <div className="min-w-0">
          <p className="text-xs text-[#A0897E]">UPI ID</p>
          <p className="truncate font-medium text-[#2E2E2E]">{PAYMENT.upiId}</p>
        </div>
        <button
          type="button"
          onClick={copyId}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FFF8F4] px-3 py-2 text-xs font-medium text-[#E98E9E]"
        >
          {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <p className="mt-4 text-xs leading-5 text-[#A0897E]">
        Amount: {amount} · Note: “{PAYMENT.note}”. After paying, add the
        transaction ID in the booking form so we can match your seat.
      </p>
    </section>
  );
}
