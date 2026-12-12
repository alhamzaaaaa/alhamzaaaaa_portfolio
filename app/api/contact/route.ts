import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { allow } from "@/lib/rate-limit";
import { sendContactEmail, verifyTurnstile } from "@/lib/send-contact";

export const runtime = "nodejs";
const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (!(await allow(ip))) return fail("Too many messages. Please try again later.", 429);

  const body = await req.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "Invalid input.", 400);
  const data = parsed.data;

  // Bots fill the honeypot or submit instantly. Pretend success so they learn nothing.
  if (data.website || Date.now() - data.openedAt < 3000) return NextResponse.json({ ok: true });

  if (!(await verifyTurnstile(data.turnstileToken, ip))) return fail("Spam check failed. Please refresh and try again.", 400);

  try {
    await sendContactEmail(data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] send failed:", err instanceof Error ? err.message : "unknown");
    return fail("Your message could not be sent. Please email me directly instead.", 500);
  }
}
