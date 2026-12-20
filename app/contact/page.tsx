"use client";

import { useState, type FormEvent } from "react";
import { Mail, Send } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { SectionLabel } from "@/components/ui/SectionHeading";
import { site, socials } from "@/content/site";

/**
 * Contact form — there is intentionally NO backend, so submitting
 * composes a message in the visitor's own email client via mailto:.
 * EDIT: set NEXT_PUBLIC_CONTACT_EMAIL in .env.local to the real address.
 */
export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${name || "the website"}`);
    const body = encodeURIComponent(
      `Hi Cherie,\n\n${message}\n\n— ${name}\n(reply to: ${email})`
    );
    window.location.href = `mailto:${site.contactEmail}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <>
      <PageHero
        label="05 · Contact"
        title="Say hello —"
        italic="really."
        description="Reader mail, media requests, collaboration ideas, or just a hello from another summer-lover. Every message gets read."
        note="I read everything between chapters"
      />

      <section className="paper-texture px-6 py-20 sm:px-8 sm:py-28" aria-label="Contact form">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          {/* form letter */}
          <Reveal y={36}>
            <div className="journal-lines relative rotate-[0.4deg] rounded-sm bg-[#fdf8ee] p-8 shadow-lift sm:p-10">
              <span className="tape -top-3.5 left-10 -rotate-3" aria-hidden />
              <span className="tape tape-sage -top-3 right-10 rotate-6" aria-hidden />

              <p className="font-hand text-3xl text-espresso">Dear Cherie,</p>

              <form onSubmit={onSubmit} className="mt-6 space-y-6" noValidate={false}>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block font-hand text-xl text-ink-soft">
                      your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="What should I call you?"
                      className="w-full rounded-xl border-b-2 border-espresso/25 bg-ivory/70 px-4 py-3 text-espresso placeholder:text-ink-soft/50 transition-colors focus:border-coral focus:bg-ivory focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block font-hand text-xl text-ink-soft">
                      your email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border-b-2 border-espresso/25 bg-ivory/70 px-4 py-3 text-espresso placeholder:text-ink-soft/50 transition-colors focus:border-coral focus:bg-ivory focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block font-hand text-xl text-ink-soft">
                    your letter
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write it like a postcard — the good news travels light."
                    className="journal-lines w-full rounded-xl border-b-2 border-espresso/25 bg-ivory/70 px-4 py-3 text-espresso placeholder:text-ink-soft/50 transition-colors focus:border-coral focus:bg-ivory focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-5">
                  <MagneticButton type="submit" variant="primary">
                    <Send size={13} aria-hidden />
                    Send the letter
                  </MagneticButton>
                  <p className="max-w-xs text-xs leading-relaxed text-ink-soft/80">
                    This opens your own email app with the letter pre-written — nothing is stored on this site.
                  </p>
                </div>

                {sent && (
                  <p role="status" className="rounded-xl bg-sage/25 px-5 py-4 text-sm text-sage-deep">
                    Your email app should be opening with the letter ready to send. If it didn&#39;t, write to{" "}
                    <span className="font-semibold">{site.contactEmail}</span> directly.
                  </p>
                )}
              </form>
            </div>
          </Reveal>

          {/* side info */}
          <div className="space-y-8">
            <Reveal delay={0.15}>
              <div className="stamp-border rotate-1 bg-ivory/70 p-7 shadow-postcard">
                <SectionLabel>Write directly</SectionLabel>
                <p className="mt-4 flex items-center gap-3 text-lg text-espresso">
                  <Mail size={18} className="text-coral" aria-hidden />
                  <a href={`mailto:${site.contactEmail}`} className="underline decoration-dotted underline-offset-4 hover:text-coral-deep">
                    {site.contactEmail}
                  </a>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft/80">
                  EDIT: this address is a placeholder in the site configuration — replace it with the real contact
                  email in <code className="rounded bg-sand px-1.5 py-0.5 text-[0.8em]">.env.local</code> before launch.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="rounded-lg border border-line bg-ivory p-7 shadow-postcard">
                <SectionLabel>Say hello elsewhere</SectionLabel>
                <ul className="mt-5 space-y-4">
                  {socials.map((s) => (
                    <li key={s.name}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-4 rounded-lg border border-transparent px-3 py-2.5 transition-colors hover:border-line hover:bg-cream/60"
                      >
                        <span className="font-medium text-espresso group-hover:text-coral-deep">{s.name}</span>
                        <span className="font-hand text-lg text-ink-soft">{s.handle}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.35}>
              <div className="rounded-lg bg-sage/20 p-7 text-sm leading-relaxed text-sage-deep">
                <p className="font-hand text-2xl text-sage-deep">good mail days</p>
                <p className="mt-2">
                  Reader letters are answered when the kettle&#39;s on. For book-review copies and press requests,
                  mention it in the first line so it doesn&#39;t get lost in the happy mail.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
