import type { Metadata } from "next";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/BrandIcons";
import { ShoppingBag } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import Polaroid from "@/components/ui/Polaroid";
import MagneticButton from "@/components/ui/MagneticButton";
import { SectionLabel, HandNote } from "@/components/ui/SectionHeading";
import { aboutCopy, socials, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About Cherie",
  description:
    "Meet Cherie Wolfe — author of Summer of '94 and the creator behind Writing With Cherie on YouTube and Instagram.",
  alternates: { canonical: `${site.url}/about` },
};

const socialIcons = { instagram: InstagramIcon, youtube: YoutubeIcon, amazon: ShoppingBag } as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="02 · About Cherie"
        title="Behind the stories, there's a"
        italic="storyteller."
        note="hi — it's lovely to meet you"
      />

      <section className="paper-texture px-6 py-20 sm:px-8 sm:py-28" aria-label="Biography">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative mx-auto w-fit">
            <Polaroid
              src="/images/cherie-portrait.jpg"
              alt="Cherie Wolfe sipping from a handmade ceramic mug beside a tall stack of well-loved books"
              caption="the author, mid-sip"
              rotate={-4}
              className="sm:scale-105"
              sizes="(max-width: 768px) 70vw, 26vw"
            />
            <HandNote className="absolute -right-24 top-10 hidden rotate-6 text-coral-deep md:block">
              (hi, that&#39;s
              <br />
              me!)
            </HandNote>
          </div>

          <div>
            <Reveal>
              <SectionLabel>The author</SectionLabel>
            </Reveal>
            <div className="mt-8 max-w-2xl space-y-6">
              {aboutCopy.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.1 * i}>
                  <p className="leading-relaxed text-ink-soft">{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.25}>
              <div className="stamp-border mt-12 max-w-md -rotate-1 bg-ivory/70 p-6 shadow-postcard">
                <p className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-coral-deep">
                  Cherie&#39;s postcard
                </p>
                <dl className="mt-4 space-y-2.5">
                  {aboutCopy.funFacts.map((f) => (
                    <div key={f.label} className="flex flex-col text-sm sm:flex-row sm:items-baseline sm:gap-3">
                      <dt className="font-hand text-xl text-coral-deep sm:w-44">{f.label}</dt>
                      <dd className="text-ink-soft">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-12 flex flex-wrap gap-4">
                {socials.map((s) => {
                  const Icon = socialIcons[s.icon];
                  return (
                    <MagneticButton key={s.name} href={s.url} external variant="ghost" ariaLabel={`${s.name} — ${s.handle}`}>
                      <Icon size={14} aria-hidden />
                      {s.handle}
                    </MagneticButton>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* pull-quote band */}
      <section className="relative overflow-hidden bg-night py-20 text-center text-ivory" aria-label="Quote">
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#221712] via-[#4a2f26] to-[#221712]" />
        <div aria-hidden className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-3xl" />
        <Reveal className="relative mx-auto max-w-3xl px-6">
          <p className="font-display text-4xl font-medium leading-snug sm:text-5xl">
            &#8220;Some summers never really end.{" "}
            <span className="font-editorial italic text-sunset">They simply become stories.&#8221;</span>
          </p>
          <p className="mt-8 font-hand text-2xl text-ivory/60">— the reason this site exists</p>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 sm:px-8" aria-label="Continue">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
          <Reveal>
            <p className="font-hand text-3xl text-coral-deep">curious where it all started?</p>
            <h2 className="mt-4 font-display text-4xl font-semibold text-espresso sm:text-5xl">
              Open the first page of <span className="font-editorial italic text-coral">Summer of &#39;94</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-4 flex flex-wrap justify-center gap-4">
              <MagneticButton href="/book" variant="primary">
                Meet the book
              </MagneticButton>
              <MagneticButton href="/#newsletter" variant="ghost">
                Join the newsletter
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
