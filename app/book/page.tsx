import type { Metadata } from "next";
import Image from "next/image";
import { ShoppingBag, BookOpen, MapPin } from "lucide-react";
import BookCanvas from "@/components/three/BookCanvas";
import MagneticButton from "@/components/ui/MagneticButton";
import Reveal from "@/components/ui/Reveal";
import PageHero from "@/components/ui/PageHero";
import Postmark from "@/components/ui/Postmark";
import Marquee from "@/components/ui/Marquee";
import { book, site } from "@/content/site";

export const metadata: Metadata = {
  title: "The Book — Summer of '94",
  description:
    "Summer of '94 by C. Wolfe — a coming-of-age novel about golden summers, family secrets, friendship, and finding out who you are. Available now on Amazon.",
  alternates: { canonical: `${site.url}/book` },
};

export default function BookPage() {
  const bookJsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    isbn: book.isbn,
    author: { "@type": "Person", name: "C. Wolfe" },
    url: book.amazonBook,
    genre: ["Coming of age", "Literary fiction"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bookJsonLd) }} />

      <PageHero
        label="01 · The Book"
        title="A novel about the summer"
        italic="that never ended."
        description="Golden-hour light, an open road, and the questions Charlotte carries into the next chapter of her life. This is Summer of '94."
        note="bring a blanket for the reading porch"
      />

      {/* 3D book + details */}
      <section className="relative overflow-hidden bg-night py-20 text-ivory sm:py-28" aria-label="Book presentation">
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#221712] via-[#4a2f26] to-[#8a4a38]" />
        <div aria-hidden className="absolute right-[10%] top-[14%] h-72 w-72 rounded-full bg-gold/25 blur-3xl animate-sway" />
        <Postmark className="absolute right-8 top-10 hidden h-24 w-24 text-ivory/25 md:block" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="relative mx-auto h-[420px] w-full max-w-md sm:h-[520px]">
            <BookCanvas variant="showcase" />
          </Reveal>

          <div>
            <Reveal>
              <h2 className="font-display text-5xl font-semibold leading-tight sm:text-6xl">
                Summer <span className="font-editorial italic text-gold">of &#39;94</span>
              </h2>
              <p className="mt-3 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-sunset">
                A novel by {book.authorAsPrinted}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-ivory/85">{book.synopsis}</p>
            </Reveal>
            <Reveal delay={0.25}>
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
            <Reveal delay={0.35}>
              <div className="mt-10 flex flex-wrap gap-4">
                <MagneticButton href={book.amazonBook} external variant="gold" ariaLabel="Buy Summer of '94 on Amazon">
                  <ShoppingBag size={14} aria-hidden />
                  Buy on Amazon
                </MagneticButton>
                <MagneticButton href={book.amazonAuthor} external variant="ghost-light" ariaLabel="Visit the Amazon author store">
                  <BookOpen size={14} aria-hidden />
                  Author store
                </MagneticButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Marquee
        items={["Available now", "Paperback & Kindle", "ISBN 1960814249", "A novel by C. Wolfe"]}
        className="bg-ivory"
      />

      {/* edition details */}
      <section className="paper-texture px-6 py-24 sm:px-8" aria-label="Edition details">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <Reveal>
              <h2 className="font-display text-4xl font-semibold text-espresso sm:text-5xl">
                About the <span className="font-editorial italic text-coral">edition</span>
              </h2>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-soft">
                <p>
                  <span className="font-editorial text-xl italic text-espresso">Summer of &#39;94</span> follows
                  Charlotte, a young woman standing between one chapter of her life and the next. Fresh out of
                  graduation and haunted by questions about her father and her own identity, she sets out on a journey
                  with the support of her best friend — one that will unravel family secrets and teach her what
                  belonging really means.
                </p>
                <p>
                  It is a story about the ordinary magic of an American summer: the long drives, the borrowed radios,
                  the friendships that feel like coming home. Readers who love coming-of-age fiction, nostalgic
                  summer settings, and characters who feel like people they&#39;ve actually met will find a favorite
                  here.
                </p>
                <p>
                  The novel is available in paperback and Kindle editions from Amazon — and if you enjoy it, a kind
                  review is the best postcard you can send an author.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="relative -rotate-1 bg-ivory p-8 shadow-postcard">
                <span className="tape tape-gold -top-3 left-1/2 -translate-x-1/2" aria-hidden />
                <p className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-coral-deep">
                  At a glance
                </p>
                <dl className="mt-6 space-y-4 text-sm">
                  {[
                    ["Title", book.title],
                    ["Author", `${book.authorAsPrinted} (Cherie Wolfe)`],
                    ["ISBN", book.isbn],
                    ["Format", "Paperback · Kindle"],
                    ["Where", "Amazon"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 border-b border-line pb-3">
                      <dt className="font-hand text-xl text-coral-deep">{k}</dt>
                      <dd className="text-right font-medium text-espresso">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="relative mt-8 aspect-[2/3] w-36 overflow-hidden shadow-lift mx-auto">
                  <Image src="/images/book-cover.jpg" alt="Summer of '94 book cover" fill sizes="144px" className="object-cover" />
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-16" delay={0.1}>
            <div className="flex flex-col items-center gap-4 rounded-lg bg-sage/20 p-10 text-center sm:flex-row sm:justify-between sm:text-left">
              <div className="flex items-center gap-4">
                <MapPin className="text-sage-deep" aria-hidden />
                <p className="max-w-xl text-ink-soft">
                  Want to wander deeper into the world of the book before you read it? The scrapbook is open.
                </p>
              </div>
              <MagneticButton href="/explore" variant="primary">
                Explore the story
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
