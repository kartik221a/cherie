import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionHeading";
import SplitWords from "@/components/ui/SplitWords";
import { getRecentPosts, type PostMeta } from "@/lib/blog";

function PostCard({ post, i }: { post: PostMeta; i: number }) {
  return (
    <Reveal delay={0.08 * i} y={30}>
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
  );
}

export default function JournalPreview() {
  const posts = getRecentPosts(3);
  return (
    <section className="relative overflow-hidden px-6 py-24 sm:px-8 sm:py-32" aria-label="Writing journal">
      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <SectionLabel>07 · The journal</SectionLabel>
            </Reveal>
            <SplitWords
              text="Notes from the desk."
              italic={["desk."]}
              className="mt-6 font-display text-5xl font-semibold leading-[1.04] text-espresso sm:text-6xl"
            />
          </div>
          <Reveal delay={0.2}>
            <Link
              href="/journal"
              className="group inline-flex items-center gap-2 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-coral-deep hover:text-coral"
            >
              All entries
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.map((post, i) => (
            <PostCard key={post.slug} post={post} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
