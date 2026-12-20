import Image from "next/image";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/BrandIcons";
import { ShoppingBag } from "lucide-react";
import Polaroid from "@/components/ui/Polaroid";
import MagneticButton from "@/components/ui/MagneticButton";
import Reveal from "@/components/ui/Reveal";
import { SectionLabel, HandNote } from "@/components/ui/SectionHeading";
import SplitWords from "@/components/ui/SplitWords";
import { aboutCopy, socials } from "@/content/site";

const socialIcons = { instagram: InstagramIcon, youtube: YoutubeIcon, amazon: ShoppingBag } as const;

export default function AuthorSection() {
  return (
    <section className="relative overflow-hidden px-6 py-24 sm:px-8 sm:py-32" aria-label="About the author">
      <div aria-hidden className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-sunset/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          {/* photo + postcard */}
          <div className="relative mx-auto w-fit">
            <div data-magnetic className="relative">
              <Polaroid
                src="/images/cherie-portrait.jpg"
                alt="Cherie Wolfe sipping from a handmade ceramic mug beside a tall stack of well-loved books"
                caption="books, tea & story ideas"
                rotate={-4}
                className="scale-100 sm:scale-110"
                sizes="(max-width: 768px) 70vw, 26vw"
              />
            </div>
            <HandNote className="absolute -right-16 top-2 hidden rotate-6 text-coral-deep md:block">
              (yes, the book stack
              <br />
              is real)
            </HandNote>
          </div>

          {/* editorial bio */}
          <div>
            <Reveal>
              <SectionLabel>03 · The storyteller</SectionLabel>
            </Reveal>
            <SplitWords
              text="Behind the stories, there's a storyteller."
              italic={["storyteller."]}
              className="mt-6 font-display text-5xl font-semibold leading-[1.04] text-espresso sm:text-6xl"
            />

            <div className="mt-9 max-w-2xl columns-1 gap-10 sm:columns-2">
              {aboutCopy.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.12 * i}>
                  <p className="mb-6 break-inside-avoid leading-relaxed text-ink-soft first:mt-0 [&:first-of-type]:first-letter:float-left [&:first-of-type]:first-letter:mr-3 [&:first-of-type]:first-letter:font-display [&:first-of-type]:first-letter:text-[3.6rem] [&:first-of-type]:first-letter:font-semibold [&:first-of-type]:first-letter:leading-[0.8] [&:first-of-type]:first-letter:text-coral">
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <div className="stamp-border mt-10 max-w-md -rotate-1 bg-ivory/70 p-6 shadow-postcard">
                <div className="flex items-start justify-between gap-4">
                  <p className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-coral-deep">
                    Cherie&#39;s postcard
                  </p>
                  <div className="rounded-sm border border-coral/50 bg-coral/10 px-2 py-1 font-sans text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-coral-deep">
                    Air Mail
                  </div>
                </div>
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
              <div className="mt-10 flex flex-wrap gap-4">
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

        {/* decorative note under the portrait */}
        <p className="mt-16 text-center text-xs leading-relaxed text-ink-soft/60">
          Photo straight from Cherie&#39;s Instagram — follow along at @writing.with.cherie for more.
        </p>
      </div>
    </section>
  );
}
