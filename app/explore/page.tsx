import type { Metadata } from "next";
import Image from "next/image";
import { Compass, Heart, Mail, MoveRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import MagneticButton from "@/components/ui/MagneticButton";
import Marquee from "@/components/ui/Marquee";
import { SectionLabel, HandNote } from "@/components/ui/SectionHeading";
import { book, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Explore the Story",
  description:
    "Step into the world of Summer of '94 — golden-hour roads, lakeside afternoons, old letters, and the small moments that hold a whole summer.",
  alternates: { canonical: `${site.url}/explore` },
};

const moments = [
  {
    src: "/images/mood/road-1.jpg",
    alt: "An empty summer road at golden hour",
    place: "The Long Way Home",
    note: "some answers take the scenic route",
    rotate: -2,
  },
  {
    src: "/images/mood/lake-1.jpg",
    alt: "A still lake catching the last light of the day",
    place: "The Lake",
    note: "where the quiet gets loud",
    rotate: 1.5,
  },
  {
    src: "/images/mood/motel-1.jpg",
    alt: "A vintage motel sign glowing at dusk",
    place: "Rooms Available",
    note: "vacancy — and a few secrets",
    rotate: -1.5,
  },
  {
    src: "/images/mood/letters-1.jpg",
    alt: "Old handwritten letters and postcards",
    place: "Sealed & Sent",
    note: "family secrets, first-class",
    rotate: 2,
  },
  {
    src: "/images/mood/polaroid-2.jpg",
    alt: "Polaroid photographs on a warm summer table",
    place: "Shake It, Don't Blow",
    note: "memories, developing slowly",
    rotate: -2.5,
  },
  {
    src: "/images/mood/drivein-1.jpg",
    alt: "A drive-in theater screen at dusk",
    place: "The Drive-In",
    note: "two tickets, one summer",
    rotate: 1,
  },
  {
    src: "/images/mood/retro-1.jpg",
    alt: "A cassette tape and film camera on a wooden table",
    place: "Mixtape '94",
    note: "press play on memory",
    rotate: 2.5,
  },
  {
    src: "/images/mood/polaroid-1.jpg",
    alt: "A golden-hour polaroid photograph",
    place: "Golden Hour",
    note: "the light that started it all",
    rotate: -1,
  },
];

const themes = [
  {
    icon: Compass,
    title: "Finding your direction",
    body: "Charlotte is standing between one chapter and the next — and the map she was handed doesn't cover the territory ahead.",
  },
  {
    icon: Heart,
    title: "Friendship as courage",
    body: "Her best friend rides shotgun for the whole journey. In this book, friendship isn't the subplot; it's the spine.",
  },
  {
    icon: Mail,
    title: "Secrets in the mail",
    body: "Family questions have return addresses. Some of them have been waiting a long time to be opened.",
  },
];

export default function ExplorePage() {
  return (
    <>
      <PageHero
        label="03 · Explore the story"
        title="Step into"
        italic="Charlotte's summer."
        description="Golden-hour light, long roads, and the little places a summer hides its secrets. Wander the scrapbook — no spoilers, just sunshine."
        note="postmarked 1994 ✳"
      />

      <Marquee
        items={["Golden hour", "The old road", "Borrowed sunshine", "Summer, 1994", "Mixtape side A"]}
        className="bg-ivory"
      />

      {/* postcard wall */}
      <section className="paper-texture px-6 py-24 sm:px-8 sm:py-28" aria-label="Postcards from the story">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {moments.map((card, i) => (
              <Reveal key={card.src + i} delay={0.06 * i} y={36}>
                <TiltCard className="will-change-transform" max={6}>
                  <article
                    style={{ "--float-rot": `${card.rotate}deg`, rotate: `${card.rotate}deg` } as React.CSSProperties}
                    className="group bg-ivory p-3 pb-0 shadow-postcard transition-shadow duration-500 hover:shadow-lift"
                  >
                    <span className={`tape ${i % 2 ? "tape-sky" : "tape-sage"} -top-3 left-8 z-10 -rotate-3`} aria-hidden />
                    <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                      <Image
                        src={card.src}
                        alt={card.alt}
                        fill
                        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                        className="photo-vintage object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="flex items-stretch justify-between gap-4 px-2 py-4">
                      <div className="flex-1">
                        <p className="font-hand text-2xl leading-tight text-espresso">{card.place}</p>
                        <p className="mt-1 font-hand text-lg text-ink-soft">{card.note}</p>
                        <div className="mt-3 h-px w-full max-w-[10rem] bg-line" aria-hidden />
                        <p className="mt-2 font-sans text-[0.55rem] uppercase tracking-[0.24em] text-ink-soft/70">
                          Post card · Summer of &#39;94
                        </p>
                      </div>
                      <div className="stamp-border flex w-12 shrink-0 flex-col items-center justify-center self-start rounded-sm bg-coral/10 p-1.5 text-center">
                        <span className="font-sans text-[0.5rem] font-semibold uppercase tracking-[0.14em] text-coral-deep">
                          &#39;94
                        </span>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* themes */}
      <section className="px-6 py-20 sm:px-8" aria-label="Themes">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <SectionLabel className="justify-center">What the book holds</SectionLabel>
            <h2 className="mt-6 font-display text-4xl font-semibold text-espresso sm:text-5xl">
              Themes between the <span className="font-editorial italic text-coral">lines</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {themes.map((t, i) => (
              <Reveal key={t.title} delay={0.1 * i}>
                <div className="group h-full rounded-lg border border-line bg-ivory p-8 shadow-postcard transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-coral/12 text-coral-deep transition-colors group-hover:bg-coral group-hover:text-ivory">
                    <t.icon size={18} aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-espresso">{t.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{t.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16" delay={0.15}>
            <div className="relative mx-auto max-w-2xl rotate-[0.5deg] rounded-sm bg-[#fdf8ee] p-10 text-center shadow-lift">
              <span className="tape -top-3.5 left-12 -rotate-3" aria-hidden />
              <p className="font-display text-3xl font-medium leading-snug text-espresso">
                Ready to read the whole summer?
              </p>
              <p className="mt-3 font-hand text-2xl text-ink-soft">
                {book.title} is waiting on Amazon, paperback and Kindle
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <MagneticButton href={book.amazonBook} external variant="primary" ariaLabel="Buy Summer of '94 on Amazon">
                  <MoveRight size={14} aria-hidden />
                  Get the book
                </MagneticButton>
                <MagneticButton href="/#newsletter" variant="ghost">
                  Join the newsletter
                </MagneticButton>
              </div>
              <HandNote className="mt-6 block text-coral-deep">see you at the lake</HandNote>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
