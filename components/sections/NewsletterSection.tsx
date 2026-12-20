import NewsletterForm from "@/components/newsletter/NewsletterForm";
import Reveal from "@/components/ui/Reveal";
import { SectionLabel, HandNote } from "@/components/ui/SectionHeading";
import Postmark from "@/components/ui/Postmark";

/**
 * LETTERS FROM CHERIE — the newsletter, styled as a handwritten
 * letter resting on the author's desk. Submissions are stored in a
 * private Google Sheet via Google Apps Script (see documentation/).
 */
export default function NewsletterSection() {
  return (
    <section id="newsletter" className="relative overflow-hidden bg-[#e7ddc9] px-6 py-24 sm:px-8 sm:py-32" aria-label="Newsletter signup">
      {/* desk gradient */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-[#e2d5ba] via-[#e9ddc6] to-[#d9c9ab]" />
      <div aria-hidden className="absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-sage/30 blur-3xl" />
      <div aria-hidden className="absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-sunset/30 blur-3xl animate-sway" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        {/* letter pitch */}
        <div>
          <Reveal>
            <SectionLabel>08 · Keep in touch</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-6xl font-semibold leading-[1.0] text-espresso sm:text-7xl">
              Letters <span className="font-editorial italic text-coral">from Cherie</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-ink-soft">
              A little note from my corner of the world. Book updates, writing adventures, behind-the-scenes moments,
              and occasional little surprises.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-8 space-y-3">
              <HandNote className="block text-coral-deep">— one letter a month, maybe two</HandNote>
              <HandNote className="block text-coral-deep">— unsubscribe anytime, no hard feelings</HandNote>
              <HandNote className="block text-coral-deep">— occasional P.S. with big news first</HandNote>
            </div>
          </Reveal>
        </div>

        {/* the letter */}
        <Reveal delay={0.15} y={40}>
          <div className="relative">
            <div className="journal-lines relative rotate-[0.6deg] rounded-sm bg-[#fdf8ee] p-8 shadow-lift sm:p-10">
              <span className="tape -top-3.5 left-10 -rotate-3" aria-hidden />
              <span className="tape tape-sage -top-3 right-10 rotate-6" aria-hidden />
              <Postmark className="absolute right-6 top-6 h-20 w-20 text-coral/35" />

              <p className="font-hand text-3xl text-espresso">Dear friend,</p>
              <p className="mt-4 max-w-md font-serif text-base leading-relaxed text-ink-soft">
                leave your details below and I&#39;ll write to you soon. Think of it as a postcard from the middle of a
                work-in-progress.
              </p>

              <div className="mt-8">
                <NewsletterForm />
              </div>

              <p className="mt-8 font-hand text-2xl text-coral-deep">warmly, Cherie ✳</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
