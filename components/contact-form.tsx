"use client";
import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { contactSchema } from "@/lib/contact-schema";

declare global { interface Window { turnstile?: { render: (el: HTMLElement, o: { sitekey: string; callback: (t: string) => void; "expired-callback": () => void; "error-callback": () => void }) => string; reset: (id?: string) => void } } }
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
type Status = "idle" | "sending" | "success" | "error";
const field = "mt-1.5 w-full rounded-xl border border-line bg-bg px-4 py-3 text-text placeholder:text-muted aria-[invalid=true]:border-danger";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [token, setToken] = useState<string>();
  const openedAt = useRef(0);
  const widget = useRef<string | undefined>(undefined);
  const busy = useRef(false);
  const captcha = useRef<HTMLDivElement>(null);
  useEffect(() => { openedAt.current = Date.now(); }, []);

  const mountCaptcha = () => { if (siteKey && captcha.current && window.turnstile && !captcha.current.hasChildNodes()) widget.current = window.turnstile.render(captcha.current, { sitekey: siteKey, callback: setToken, "expired-callback": () => setToken(undefined), "error-callback": () => setToken(undefined) }); };
  // Turnstile tokens are single-use, so every attempt needs a fresh one.
  const refreshToken = () => { setToken(undefined); if (widget.current) window.turnstile?.reset(widget.current); };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy.current) return;
    const f = new FormData(e.currentTarget);
    const parsed = contactSchema.safeParse({ name: f.get("name"), email: f.get("email"), message: f.get("message"), website: f.get("website") ?? "", openedAt: openedAt.current, turnstileToken: token });
    if (!parsed.success) { setError(parsed.error.issues[0].message); setStatus("error"); return; }
    if (siteKey && !token) { setError("Please wait for the spam check to finish."); setStatus("error"); return; }
    busy.current = true; setStatus("sending"); setError("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!json.ok) throw new Error(json.error);
      setStatus("success");
    } catch (err) { setError(err instanceof Error && err.message ? err.message : "Something went wrong. Please try again."); setStatus("error"); refreshToken(); }
    finally { busy.current = false; }
  }

  if (status === "success") return <p role="status" className="rounded-2xl border border-accent-fg bg-surface p-6 text-lg">Thank you. Your message is on its way and I’ll reply by email.</p>;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-busy={status === "sending"}>
      <label className="block">Name<input name="name" autoComplete="name" required className={field} aria-invalid={status === "error"} /></label>
      <label className="block">Email<input name="email" type="email" autoComplete="email" required className={field} aria-invalid={status === "error"} /></label>
      <label className="block">Message<textarea name="message" rows={6} required minLength={20} className={field} aria-invalid={status === "error"} /></label>
      <div aria-hidden className="absolute -left-[9999px]"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {siteKey && (<><Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={mountCaptcha} /><div ref={captcha} /></>)}
      <p role="alert" className="min-h-6 text-danger">{status === "error" ? error : ""}</p>
      <button type="submit" disabled={status === "sending" || (Boolean(siteKey) && !token)} className="btn-glass-primary rounded-full px-7 py-3 font-medium text-on-accent transition-transform enabled:hover:-translate-y-0.5 disabled:opacity-60">
        {status === "sending" ? "Sending…" : siteKey && !token ? "Verifying…" : "Send message"}
      </button>
    </form>
  );
}
