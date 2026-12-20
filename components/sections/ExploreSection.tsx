import TiltCard from "@/components/ui/TiltCard";
import MagneticButton from "@/components/ui/MagneticButton";
import Reveal from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionHeading";
import SplitWords from "@/components/ui/SplitWords";
import Image from "next/image";
import { book } from "@/content/site";

type Postcard = {
  src: string;
  alt: string;
  place: string;
  note: string;
  rotate: number;
};

const postcards: Postcard[] = [
  {
    src: "/images/mood/road-1.jpg",
    alt: "An empty summer road at golden hour",
    place: "the long way home",
    note: "some answers take the scenic route",
    rotate: -2,
  },
  {
    src: "/images/mood/lake-1.jpg",
    alt: "A still lake catching the last light of the day",
    place: "the lake",
    note: "where the quiet gets loud",
    rotate: 1.5,
  },
  {
    src: "/images/mood/motel-1.jpg",
    alt: "A vintage motel sign glowing at dusk",
    place: "rooms available",
    note: "vacancy — and a few secrets",
    rotate: -1.5,
  },
  {
    src: "/images/mood/letters-1.jpg",
    alt: "Old handwritten letters and postcards",
    place: "sealed & sent",
    note: "family secrets, first-class",
    rotate: 2,
  },
  {
    src: "/images/mood/retro-1.jpg",
    alt: "A cassette tape and film camera on a wooden table",
    place: "mixtape '94",
    note: "press play on memory",
    rotate: -2.5,
  },
  {
    src: "/images/mood/drivein-1.jpg",
    alt: "A drive-in theater screen at dusk",
    place: "the drive-in",
    note: "two tickets, one summer",
    rotate: 1,
  },
];

/** An immersive scrapbook of postcards inspired by the book's world. */
export default function ExploreSection() {
  return (
    <section className="relative overflow-hidden bg-[#eef0e6] px-6 py-24 sm:px-8 sm:py-32" aria-label="Explore the world of Summer of '94">
      {/* soft summer sky wash */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-sky/25 to-transparent" />
      <div aria-hidden className="absolute right-[8%] top-24 h-64 w-64 rounded-full bg-sunset/25 blur-3xl animate-sway" />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <Reveal>
              <SectionLabel>04 · The world of the book</SectionLabel>
            </Reveal>
            <SplitWords
              text="Step into Charlotte's summer."
              italic={["Charlotte's"]}
              className="mt-6 font-display text-5xl font-semibold leading-[1.04] text-espresso sm:text-6xl"
            />
            <Reveal delay={0.2}>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                Golden-hour light, long roads, and the little places a summer hides its secrets. Send yourself a
                postcard from the world of <span className="font-editorial italic text-espresso">{book.title}</span> —
                no spoilers, just sunshine.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.3}>
            <span className="font-hand text-3xl text-coral-deep rotate-[-3deg] inline-block">
              postmarked 1994 ✳
            </span>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {postcards.map((card, i) => (
            <Reveal key={card.src} delay={0.08 * i} y={36}>
              <TiltCard className="will-change-transform" max={6}>
                <article
                  style={{ "--float-rot": `${card.rotate}deg`, rotate: `${card.rotate}deg` } as React.CSSProperties}
                  className="group bg-ivory p-3 pb-0 shadow-postcard transition-shadow duration-500 hover:shadow-lift"
                >
                  <span className="tape tape-sage -top-3 left-8 z-10 -rotate-3" aria-hidden />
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

        <Reveal className="mt-16 text-center" delay={0.1}>
          <MagneticButton href="/explore" variant="primary">
            Wander the whole story
          </MagneticButton>
        </Reveal>
      </div>
    </section>
  );
}
