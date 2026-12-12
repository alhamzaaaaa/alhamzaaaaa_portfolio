import { Resend } from "resend";
import type { ContactInput } from "./contact-schema";

export type SpamCheck = "ok" | "not-configured" | "missing-token" | "rejected";

export async function verifyTurnstile(token: string | undefined, ip: string): Promise<SpamCheck> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return process.env.NODE_ENV === "production" ? "not-configured" : "ok"; // fail closed in production
  if (!token) return "missing-token";
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST", body: new URLSearchParams({ secret, response: token, remoteip: ip }),
  });
  const out = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
  if (out.success) return "ok";
  console.error("[contact] turnstile rejected:", (out["error-codes"] ?? []).join(","));
  return "rejected";
}

export async function sendContactEmail({ name, email, message }: ContactInput) {
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) throw new Error("Email environment variables are not configured");
  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: CONTACT_FROM_EMAIL, to: CONTACT_TO_EMAIL, replyTo: email,
    subject: `Portfolio message from ${name.replace(/[\r\n]+/g, " ")}`,
    text: `From: ${name} <${email}>\n\n${message}`,
  });
  if (error) throw new Error(`Resend: ${error.message}`);
}
