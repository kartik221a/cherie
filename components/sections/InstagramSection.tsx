import Image from "next/image";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/BrandIcons";
import MagneticButton from "@/components/ui/MagneticButton";
import Reveal from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionHeading";
import SplitWords from "@/components/ui/SplitWords";

const collage = [
  { src: "/images/mood/polaroid-1.jpg", alt: "Summer memory on film", rotate: -4, className: "sm:mt-8" },
  { src: "/images/mood/lake-2.jpg", alt: "Golden light over water", rotate: 2.5, className: "" },
  { src: "/images/mood/road-2.jpg", alt: "A summer road at golden hour", rotate: -2, className: "sm:-mt-4" },
  { src: "/images/mood/retro-1.jpg", alt: "Cassette tapes and a film camera", rotate: 4, className: "sm:mt-10" },
  { src: "/images/mood/letters-2.jpg", alt: "Letters and postcards", rotate: -3, className: "" },
  { src: "/images/mood/motel-2.jpg", alt: "Vintage roadside sign", rotate: 2, className: "sm:-mt-6" },
];

/** Instagram collage — warm, asymmetric, alive. */
export default function InstagramSection() {
  return (
    <section className="relative overflow-hidden bg-ivory px-6 py-24 sm:px-8 sm:py-32" aria-label="Instagram">
      <div aria-hidden className="absolute left-[6%] top-32 h-72 w-72 rounded-full bg-sky/20 blur-3xl" />
      <div aria-hidden className="absolute bottom-10 right-[10%] h-64 w-64 rounded-full bg-sunset/25 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="text-center">
          <Reveal className="flex justify-center">
            <SectionLabel>06 · Daily dispatches</SectionLabel>
          </Reveal>
          <SplitWords
            text="Life between the drafts."
            italic={["drafts."]}
            className="mt-6 inline-block font-display text-5xl font-semibold leading-[1.04] text-espresso sm:text-6xl"
          />
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              Book photography, desk confessions, golden-hour walks and the occasional sneak peek — follow the journey
              on Instagram.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {collage.map((item, i) => (
            <Reveal key={`${item.src}-${i}`} delay={0.07 * i} y={26}>
              <div
                style={{ ["--float-rot" as string]: `${item.rotate}deg` }}
                className={`group relative aspect-[4/5] overflow-hidden rounded-sm bg-sand shadow-postcard ${item.className}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 16vw"
                  className="photo-vintage object-cover transition-all duration-700 ease-out group-hover:scale-110"
                />
                <span
                  className="absolute inset-0 flex items-center justify-center bg-coral/0 opacity-0 transition-all duration-500 group-hover:bg-coral/35 group-hover:opacity-100"
                  aria-hidden
                >
                  <InstagramIcon size={22} className="text-ivory" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center" delay={0.1}>
          <MagneticButton
            href="https://www.instagram.com/writing.with.cherie/"
            external
            variant="primary"
            ariaLabel="Follow Writing With Cherie on Instagram"
          >
            <InstagramIcon size={14} aria-hidden />
            Follow @writing.with.cherie
          </MagneticButton>
          <p className="mt-6 font-hand text-2xl text-ink-soft">posts from the author&#39;s own desk, no filters on the feelings</p>
        </Reveal>
      </div>
    </section>
  );
}
