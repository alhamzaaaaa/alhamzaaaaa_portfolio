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

  const spam = await verifyTurnstile(data.turnstileToken, ip);
  if (spam === "not-configured") {
    console.error("[contact] TURNSTILE_SECRET_KEY is not set in this environment");
    return fail("The contact form is not fully configured yet. Please email me directly.", 503);
  }
  if (spam === "missing-token") return fail("Please wait for the spam check to finish, then send again.", 400);
  if (spam === "rejected") return fail("The spam check expired or failed. Please try again.", 400);

  try {
    await sendContactEmail(data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] send failed:", err instanceof Error ? err.message : "unknown");
    return fail("Your message could not be sent. Please email me directly instead.", 500);
  }
}
