"use client";

import { useState } from "react";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/BrandIcons";
import VideoCard from "@/components/ui/VideoCard";
import MagneticButton from "@/components/ui/MagneticButton";
import Reveal from "@/components/ui/Reveal";
import { SectionLabel, HandNote } from "@/components/ui/SectionHeading";
import SplitWords from "@/components/ui/SplitWords";
import { videos, socials } from "@/content/site";

/** Writing With Cherie on YouTube — real videos, real channel. */
export default function VideosSection() {
  const [more, setMore] = useState(false);
  const featured = videos[0];
  const rest = videos.slice(1, more ? 8 : 4);
  const youtubeUrl = socials.find((s) => s.icon === "youtube")!.url;

  return (
    <section className="relative overflow-hidden px-6 py-24 sm:px-8 sm:py-32" aria-label="YouTube videos">
      <div aria-hidden className="absolute -right-32 top-40 h-80 w-80 rounded-full bg-sunset/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <Reveal>
              <SectionLabel>05 · On the tube</SectionLabel>
            </Reveal>
            <SplitWords
              text="Writing With Cherie, the series."
              italic={["series."]}
              className="mt-6 font-display text-5xl font-semibold leading-[1.04] text-espresso sm:text-6xl"
            />
            <Reveal delay={0.2}>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                Drafts, revisions, publishing numbers and honest pep talks — Cherie documents the whole debut-author
                journey on YouTube, one video at a time. Pull up a chair and press play.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.3}>
            <MagneticButton href={youtubeUrl} external variant="primary" ariaLabel="Subscribe on YouTube">
              <YoutubeIcon size={15} aria-hidden />
              Subscribe on YouTube
            </MagneticButton>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          <Reveal y={40}>
            <VideoCard video={featured} featured />
          </Reveal>
          <div className="relative grid content-start gap-6 sm:grid-cols-2 lg:grid-cols-1">
            {rest.slice(0, 3).map((video, i) => (
              <Reveal key={video.id} delay={0.1 * i} y={30}>
                <VideoCard video={video} index={i + 1} />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {(more ? videos.slice(8, 12) : videos.slice(4, 8)).map((video, i) => (
            <Reveal key={video.id} delay={0.08 * i} y={30}>
              <VideoCard video={video} index={i + 4} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          {!more && (
            <button
              onClick={() => setMore(true)}
              className="squiggle font-sans text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-coral-deep hover:text-coral"
            >
              More videos
            </button>
          )}
          <span className="font-hand text-2xl text-ink-soft">and a whole playlist more over on YouTube →</span>
        </div>
      </div>
    </section>
  );
}
