"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, MailQuestion, Send, AlertCircle, Sparkles } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

/**
 * LETTERS FROM CHERIE — newsletter signup.
 *
 * Architecture: frontend → hidden iframe + form POST → Google Apps Script
 * Web App → private Google Sheet. No backend of our own.
 * The Apps Script replies with a postMessage that we validate against
 * (1) the exact iframe window that submitted and (2) a per-submit nonce.
 */

type Status = "idle" | "submitting" | "success" | "duplicate" | "invalid" | "error";

const MESSAGES: Record<Exclude<Status, "idle" | "submitting">, { title: string; body: string; icon: "success" | "duplicate" | "invalid" | "error" }> = {
  success: {
    icon: "success",
    title: "You're on the list! 💌",
    body: "Thanks for stopping by. I can't wait to share a little piece of my world with you.",
  },
  duplicate: {
    icon: "duplicate",
    title: "Looks like you're already on the list!",
    body: "So happy you're here.",
  },
  invalid: {
    icon: "invalid",
    title: "That email doesn't look quite right.",
    body: "Mind checking it?",
  },
  error: {
    icon: "error",
    title: "Something went wrong while saving your subscription.",
    body: "Please try again in a moment.",
  },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_FILL_MS = 2500;

export default function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const endpoint = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT ?? "";
  const [status, setStatus] = useState<Status>("idle");
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const mountedAt = useRef<number>(Date.now());
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const nonceRef = useRef<string>("");
  const armedRef = useRef(false);

  // Prepare the hidden iframe once
  useEffect(() => {
    armedRef.current = true;
  }, []);

  function handleMessage(event: MessageEvent) {
    const iframe = iframeRef.current;
    if (!iframe || event.source !== iframe.contentWindow) return;
    const data = event.data;
    if (!data || typeof data !== "object" || data.v !== 1 || data.nonce !== nonceRef.current) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (data.status === "ok") setStatus("success");
    else if (data.status === "duplicate") setStatus("duplicate");
    else if (data.status === "invalid") setStatus("invalid");
    else setStatus("error");
  }

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    // Honeypot — silently ignore bots
    const hp = (formRef.current?.elements.namedItem("company_website") as HTMLInputElement | null)?.value;
    if (hp) return;

    if (!EMAIL_RE.test(email.trim())) {
      setStatus("invalid");
      return;
    }
    if (!consent) {
      setStatus("error");
      return;
    }
    if (Date.now() - mountedAt.current < MIN_FILL_MS) {
      setStatus("error");
      return;
    }
    if (!endpoint) {
      // Newsletter endpoint not configured yet (see .env.example)
      console.warn("NEXT_PUBLIC_NEWSLETTER_ENDPOINT is not configured.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    nonceRef.current = `${Date.now()}-${Math.random().toString(36).slice(2)}`;

    const form = formRef.current;
    if (!form || !iframeRef.current) {
      setStatus("error");
      return;
    }

    const iframe = iframeRef.current;
    // Point the iframe at the Apps Script and submit the form into it
    if (iframe.getAttribute("src") !== endpoint) {
      iframe.src = endpoint;
    }

    // Fill hidden fields
    (form.elements.namedItem("nonce") as HTMLInputElement).value = nonceRef.current;
    (form.elements.namedItem("page_origin") as HTMLInputElement).value = window.location.origin;
    (form.elements.namedItem("elapsed_ms") as HTMLInputElement).value = String(Date.now() - mountedAt.current);

    // 15s timeout — never show a false success
    timerRef.current = window.setTimeout(() => {
      if (nonceRef.current) setStatus("error");
    }, 15000);

    form.submit();
  }

  const done = status === "success" || status === "duplicate" || status === "invalid" || status === "error";
  const msg = done ? MESSAGES[status] : null;

  return (
    <div className={cn("relative", compact ? "w-full max-w-md" : "w-full max-w-xl")}>
      {/* hidden iframe transport */}
      <iframe
        ref={iframeRef}
        name="cherie-newsletter-transport"
        title="Newsletter submission transport"
        className="hidden"
        aria-hidden="true"
        tabIndex={-1}
      />

      <AnimatePresence mode="wait">
        {!done ? (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={onSubmit}
            action={endpoint || "#"}
            method="POST"
            target="cherie-newsletter-transport"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5"
            noValidate
          >
            {/* honeypot — invisible to humans */}
            <input
              type="text"
              name="company_website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />
            <input type="hidden" name="nonce" defaultValue="" />
            <input type="hidden" name="page_origin" defaultValue="" />
            <input type="hidden" name="elapsed_ms" defaultValue="0" />
            <input type="hidden" name="source" defaultValue="website" />

            <div className={cn("grid gap-5", compact ? "grid-cols-1" : "sm:grid-cols-[0.9fr_1.1fr]")}>
              <div>
                <label htmlFor="nl-first-name" className="mb-1.5 block font-hand text-xl text-ink-soft">
                  first name <span className="text-sm text-ink-soft/60">(optional)</span>
                </label>
                <input
                  id="nl-first-name"
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  maxLength={40}
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="What should I call you?"
                  className="w-full rounded-xl border-b-2 border-espresso/25 bg-ivory/70 px-4 py-3 text-espresso placeholder:text-ink-soft/50 transition-colors duration-300 focus:border-coral focus:bg-ivory focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="nl-email" className="mb-1.5 block font-hand text-xl text-ink-soft">
                  your email
                </label>
                <input
                  id="nl-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address..."
                  className="w-full rounded-xl border-b-2 border-espresso/25 bg-ivory/70 px-4 py-3 text-espresso placeholder:text-ink-soft/50 transition-colors duration-300 focus:border-coral focus:bg-ivory focus:outline-none"
                />
              </div>
            </div>

            <label className="flex max-w-lg cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-soft">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                required
                className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#c77b65]"
              />
              <span>
                Yes, I&#39;d like to receive <span className="font-semibold text-espresso">Letters from Cherie</span>. I
                understand I can unsubscribe at any time — see our{" "}
                <a href="/privacy" className="underline decoration-dotted underline-offset-2 hover:text-coral-deep">
                  privacy notice
                </a>
                .
              </span>
            </label>

            <div className="flex flex-wrap items-center gap-5 pt-1">
              <MagneticButton type="submit" variant="primary" disabled={status === "submitting"}>
                {status === "submitting" ? (
                  <>
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-ivory/40 border-t-ivory" aria-hidden />
                    Sending
                  </>
                ) : (
                  <>
                    <Send size={13} aria-hidden />
                    Count me in
                  </>
                )}
              </MagneticButton>
              <p className="text-xs leading-relaxed text-ink-soft/80">
                Subscribers are stored in a private Google Sheet. No spam, ever — just letters.
              </p>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-start gap-4 rounded-2xl border border-line bg-ivory/80 p-6 shadow-postcard"
            role="status"
          >
            <span
              className={cn(
                "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                msg?.icon === "success" && "bg-sage/40 text-sage-deep",
                msg?.icon === "duplicate" && "bg-sky/40 text-sage-deep",
                msg?.icon === "invalid" && "bg-gold/30 text-coral-deep",
                msg?.icon === "error" && "bg-coral/20 text-coral-deep"
              )}
            >
              {msg?.icon === "success" && <Sparkles size={18} />}
              {msg?.icon === "duplicate" && <CheckCircle2 size={18} />}
              {msg?.icon === "invalid" && <MailQuestion size={18} />}
              {msg?.icon === "error" && <AlertCircle size={18} />}
            </span>
            <div className="flex-1">
              <p className="font-editorial text-xl font-semibold text-espresso">{msg?.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{msg?.body}</p>
              {(status === "invalid" || status === "error") && (
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-3 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-coral-deep underline decoration-dotted underline-offset-4 hover:text-coral"
                >
                  Try again
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
