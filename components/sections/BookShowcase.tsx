import { BookOpen, ShoppingBag } from "lucide-react";
import BookCanvas from "@/components/three/BookCanvas";
import MagneticButton from "@/components/ui/MagneticButton";
import Reveal from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionHeading";
import { book } from "@/content/site";

/** Premium cinematic book showcase — dusk sky, turning 3D book. */
export default function BookShowcase() {
  return (
    <section className="relative overflow-hidden bg-night text-ivory" aria-label="Featured book">
      {/* dusk-to-sunset gradient sky */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#221712] via-[#4a2f26] to-[#8a4a38]" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cream/12 to-transparent" />
      <div aria-hidden className="absolute right-[6%] top-[18%] h-72 w-72 rounded-full bg-gold/25 blur-3xl animate-sway" />
      <div aria-hidden className="absolute left-[4%] bottom-[8%] h-80 w-80 rounded-full bg-coral/20 blur-3xl" />
      {/* stars */}
      <svg aria-hidden className="absolute left-0 top-0 h-48 w-full opacity-60" viewBox="0 0 800 120" preserveAspectRatio="none">
        {[
          [40, 30], [120, 70], [210, 22], [300, 55], [390, 15], [470, 62], [560, 28], [660, 48], [740, 18],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.6 : 1} fill="#f5ebdd" opacity={0.5 + (i % 4) * 0.12} />
        ))}
      </svg>

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-6 py-24 sm:px-8 sm:py-32 lg:grid-cols-[0.95fr_1.05fr] lg:py-36">
        {/* 3D book */}
        <Reveal className="relative order-2 h-[420px] sm:h-[500px] lg:order-1 lg:h-[560px]" y={40}>
          <BookCanvas variant="showcase" />
        </Reveal>

        {/* copy */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <SectionLabel light>02 · The debut novel</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-6xl font-semibold leading-[0.95] text-ivory sm:text-7xl lg:text-8xl">
              Summer <span className="font-editorial italic text-gold">of &#39;94</span>
            </h2>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-4 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-sunset">
              A novel by {book.authorAsPrinted} · Available now
            </p>
          </Reveal>
          <Reveal delay={0.26}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ivory/80">{book.synopsis}</p>
          </Reveal>

          <Reveal delay={0.34}>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {book.themes.map((theme) => (
                <span
                  key={theme}
                  className="rounded-full border border-ivory/25 px-4 py-1.5 font-sans text-[0.66rem] font-medium uppercase tracking-[0.16em] text-ivory/75"
                >
                  {theme}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.42}>
            <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-[0.7rem] uppercase tracking-[0.22em] text-ivory/50">
              <span>ISBN {book.isbn}</span>
              <span className="hidden h-1 w-1 rounded-full bg-ivory/40 sm:inline-block" aria-hidden />
              <span>Paperback &amp; Kindle</span>
            </p>
          </Reveal>

          <Reveal delay={0.5}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton href={book.amazonBook} external variant="gold" ariaLabel={`Buy ${book.title} on Amazon`}>
                <ShoppingBag size={14} aria-hidden />
                Buy on Amazon
              </MagneticButton>
              <MagneticButton href="/explore" variant="ghost-light" ariaLabel="Explore the story">
                <BookOpen size={14} aria-hidden />
                Explore the story
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
