"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Polaroid from "@/components/ui/Polaroid";
import { SectionLabel, HandNote } from "@/components/ui/SectionHeading";
import SplitWords from "@/components/ui/SplitWords";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";

/**
 * "Every summer has a story." — layered vintage photos with GSAP
 * scroll parallax and handwritten margin notes.
 */
export default function Intro() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to("[data-parallax='1']", {
        y: -70,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6 },
      });
      gsap.to("[data-parallax='2']", {
        y: 56,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6 },
      });
      gsap.to("[data-parallax='3']", {
        y: -30,
        rotate: -2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.8 },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="intro" className="paper-texture relative overflow-hidden px-6 py-24 sm:px-8 sm:py-32" aria-label="About the story">
      <div aria-hidden className="absolute right-[10%] top-16 h-56 w-56 rounded-full bg-sky/15 blur-2xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <SectionLabel>01 · The feeling</SectionLabel>
          </Reveal>
          <SplitWords
            text="Every summer has a story."
            italic={["summer"]}
            className="mt-6 font-display text-5xl font-semibold leading-[1.05] text-espresso sm:text-6xl"
          />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft">
              <span className="font-editorial text-xl italic text-espresso">Summer of &#39;94</span> is a coming-of-age
              story about golden hours and long roads — about a girl named Charlotte stepping into the next chapter of
              her life, with questions about her father whispering in the back seat and her best friend riding shotgun.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              It is a book about family secrets and borrowed courage, about finding out who you are when the familiar
              map runs out — and about the kind of summer that never really leaves you.
            </p>
          </Reveal>
          <Reveal delay={0.35}>
            <blockquote className="mt-10 border-l-2 border-coral/50 pl-6">
              <p className="font-editorial text-2xl italic leading-snug text-espresso">
                &#8220;Some summers never really end. They simply become stories.&#8221;
              </p>
            </blockquote>
          </Reveal>
          <Reveal delay={0.45}>
            <div className="mt-10">
              <MagneticButton href="/explore" variant="ghost">
                Explore the story
              </MagneticButton>
            </div>
          </Reveal>
        </div>

        {/* layered photo stack */}
        <div className="relative mx-auto flex min-h-[430px] w-full max-w-md items-center justify-center lg:min-h-[520px]">
          <div data-parallax="2" className="absolute left-0 top-6">
            <Polaroid
              src="/images/mood/lake-1.jpg"
              alt="A quiet lake at sunset — a nostalgic film photograph"
              caption="somewhere north, 1994"
              rotate={-6}
              className="scale-90 sm:scale-100"
            />
          </div>
          <div data-parallax="1" className="absolute right-0 top-40 z-10">
            <Polaroid
              src="/images/mood/polaroid-2.jpg"
              alt="Polaroid photographs on a warm summer table"
              caption="shake it, don't blow on it"
              rotate={4}
            />
          </div>
          <div data-parallax="3" className="absolute bottom-2 left-8 z-20">
            <Polaroid
              src="/images/mood/road-2.jpg"
              alt="An open road stretching toward the horizon at golden hour"
              caption="the road to answers"
              rotate={-3}
              className="scale-90 sm:scale-100"
            />
          </div>
          <span className="absolute -bottom-6 right-2 z-30 rotate-[-4deg]">
            <HandNote className="text-coral-deep">found in an old shoebox ↓</HandNote>
          </span>
        </div>
      </div>
    </section>
  );
}
