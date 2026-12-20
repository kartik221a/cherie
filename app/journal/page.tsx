import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { getRecentPosts } from "@/lib/blog";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Writing Journal",
  description:
    "Notes from the desk of Cherie Wolfe — behind-the-book stories, the publishing journey, writing tips, and book updates.",
  alternates: { canonical: `${site.url}/journal` },
};

export default function JournalPage() {
  const posts = getRecentPosts(12);
  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <>
      <PageHero
        label="06 · Writing Journal"
        title="Notes from"
        italic="the desk."
        description="Behind-the-book stories, publishing honesties, writing tips, and the occasional P.S. Consider this the margins of the site."
        note="updated whenever the ink dries"
      />

      <section className="paper-texture px-6 py-20 sm:px-8 sm:py-24" aria-label="Journal entries">
        <div className="mx-auto max-w-6xl">
          {featured ? (
            <Reveal>
              <Link
                href={`/journal/${featured.slug}`}
                className="group relative grid overflow-hidden rounded-lg border border-line bg-ivory shadow-postcard transition-shadow duration-500 hover:shadow-lift lg:grid-cols-[1.3fr_1fr]"
              >
                <div className="relative min-h-[220px] bg-[#e6d2b8] lg:min-h-[340px]">
                  <div className="absolute inset-0 bg-gradient-to-br from-sunset/50 via-cream/40 to-sky/30" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="rotate-[-4deg] rounded-sm bg-ivory px-8 py-6 font-display text-3xl font-semibold text-espresso shadow-postcard">
                      {featured.title.split(":")[0]}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-12">
                  <div className="flex items-center gap-3 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-coral-deep">
                    <span className="rounded-full bg-gold/25 px-3 py-1 text-coffee">Featured</span>
                    <span className="rounded-full bg-coral/10 px-3 py-1">{featured.category}</span>
                    <span className="text-ink-soft/70">{featured.readingTime} min read</span>
                  </div>
                  <h2 className="mt-5 font-display text-4xl font-semibold leading-snug text-espresso transition-colors group-hover:text-coral-deep sm:text-5xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-ink-soft">{featured.excerpt}</p>
                  <div className="mt-8 flex items-center gap-6">
                    <time className="font-hand text-xl text-ink-soft" dateTime={featured.dateISO}>
                      {featured.dateLabel}
                    </time>
                    <span className="inline-flex items-center gap-2 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-coral-deep">
                      Read entry
                      <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ) : null}

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={0.06 * i} y={30}>
                <Link
                  href={`/journal/${post.slug}`}
                  className="group flex h-full flex-col rounded-lg border border-line bg-ivory p-7 shadow-postcard transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
                >
                  <div className="flex items-center gap-3 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-coral-deep">
                    <span className="rounded-full bg-coral/10 px-3 py-1">{post.category}</span>
                    <span className="text-ink-soft/70">{post.readingTime} min read</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold leading-snug text-espresso transition-colors group-hover:text-coral-deep">
                    {post.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{post.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                    <time className="font-hand text-xl text-ink-soft" dateTime={post.dateISO}>
                      {post.dateLabel}
                    </time>
                    <ArrowRight size={16} className="text-coral transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
