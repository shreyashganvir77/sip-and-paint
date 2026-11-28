import { bookingSchema } from "@/lib/booking";
import { FEATURED_EVENT } from "@/lib/constants";

/**
 * Receives a booking from /book and forwards it to the Google Apps Script
 * web app, which appends a row to the bookings Sheet and saves the payment
 * screenshot to Drive. See google-apps-script/README.md for setup.
 */
export async function POST(request: Request) {
  const scriptUrl = process.env.BOOKING_SCRIPT_URL;
  const secret = process.env.BOOKING_SCRIPT_SECRET;
  if (!scriptUrl || !secret) {
    console.error("BOOKING_SCRIPT_URL / BOOKING_SCRIPT_SECRET not set");
    return Response.json(
      { error: "Bookings are not set up yet. Please message us on Instagram." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues[0]?.message ?? "Please check your details" },
      { status: 400 },
    );
  }

  const { website, ...booking } = parsed.data;
  if (website) {
    // Bot filled the honeypot — pretend success, store nothing.
    return Response.json({ ok: true });
  }

  try {
    // Apps Script answers with a 302 to googleusercontent.com; fetch follows it.
    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        secret,
        event: `${FEATURED_EVENT.title} · ${FEATURED_EVENT.date}`,
        ...booking,
      }),
      redirect: "follow",
      cache: "no-store",
    });
    const result = (await res.json().catch(() => null)) as
      | { ok?: boolean; error?: string }
      | null;
    if (!res.ok || !result?.ok) {
      console.error("Apps Script error", res.status, result);
      throw new Error(result?.error ?? `status ${res.status}`);
    }
  } catch (err) {
    console.error("Booking forward failed", err);
    return Response.json(
      { error: "We couldn't save your booking. Please try again in a moment." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
