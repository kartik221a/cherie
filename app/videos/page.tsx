"use client";

import { useState } from "react";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/BrandIcons";
import PageHero from "@/components/ui/PageHero";
import VideoCard from "@/components/ui/VideoCard";
import MagneticButton from "@/components/ui/MagneticButton";
import Reveal from "@/components/ui/Reveal";
import { videos, videoCategories, socials } from "@/content/site";
import { cn } from "@/lib/utils";

export default function VideosPage() {
  const [category, setCategory] = useState("All");
  const filtered = category === "All" ? videos : videos.filter((v) => v.category === category);
  const youtubeUrl = socials.find((s) => s.icon === "youtube")!.url;

  return (
    <>
      <PageHero
        label="04 · Videos"
        title="The journey,"
        italic="on camera."
        description="Drafts, revision sprints, publishing numbers and honest pep talks — Cherie documents the whole debut-author journey on YouTube."
        note="bring snacks, the sessions are 45 minutes"
      />

      <section className="paper-texture px-6 py-20 sm:px-8 sm:py-24" aria-label="Video gallery">
        <div className="mx-auto max-w-7xl">
          {/* category filter */}
          <Reveal className="flex flex-wrap items-center gap-3">
            {videoCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full border px-5 py-2 font-sans text-[0.66rem] font-semibold uppercase tracking-[0.18em] transition-all duration-300",
                  category === cat
                    ? "border-coral bg-coral text-ivory shadow-[0_10px_24px_-10px_rgba(169,88,67,0.6)]"
                    : "border-espresso/20 bg-ivory/60 text-ink-soft hover:border-coral hover:text-coral-deep"
                )}
                aria-pressed={category === cat}
              >
                {cat}
              </button>
            ))}
            <MagneticButton href={youtubeUrl} external variant="gold" className="ml-auto" ariaLabel="Subscribe on YouTube">
              <YoutubeIcon size={14} aria-hidden />
              Subscribe
            </MagneticButton>
          </Reveal>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((video, i) => (
              <Reveal key={video.id} delay={0.06 * i} y={30}>
                <VideoCard video={video} index={i} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16" delay={0.1}>
            <div className="relative mx-auto max-w-3xl rotate-[0.4deg] rounded-sm bg-[#fdf8ee] p-10 text-center shadow-lift">
              <span className="tape -top-3.5 left-12 -rotate-3" aria-hidden />
              <p className="font-display text-3xl font-semibold text-espresso">
                New videos every <span className="font-editorial italic text-coral">week</span>
              </p>
              <p className="mt-3 max-w-lg mx-auto text-ink-soft">
                The gallery above shows recent highlights — the full library lives on YouTube, playlists and all.
              </p>
              <div className="mt-7">
                <MagneticButton href={youtubeUrl} external variant="primary" ariaLabel="Visit the YouTube channel">
                  <YoutubeIcon size={14} aria-hidden />
                  Visit the channel
                </MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
