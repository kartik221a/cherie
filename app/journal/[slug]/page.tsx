import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowRight, Clock3, CalendarDays } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { getPostBySlug, getAllPosts, type Post } from "@/lib/blog";
import { site } from "@/content/site";

type Params = { params: Promise<{ slug: string }> };

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function extractHeadings(markdown: string) {
  const lines = markdown.split("\n");
  const headings: { level: 2 | 3; text: string; id: string }[] = [];
  let inCode = false;
  for (const line of lines) {
    if (line.startsWith("```")) inCode = !inCode;
    if (inCode) continue;
    const m = /^(##|###)\s+(.*)$/.exec(line);
    if (m) {
      const text = m[2].replace(/[*_`]/g, "").trim();
      headings.push({ level: m[1] === "##" ? 2 : 3, text, id: slugify(text) });
    }
  }
  return headings;
}

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${site.url}/journal/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.dateISO,
    },
  };
}

function mdComponents() {
  return {
    h2: ({ children }: { children?: React.ReactNode }) => {
      const text = String(children).replace(/[*_`]/g, "");
      return <h2 id={slugify(text)} className="group relative mt-12 font-display text-3xl font-semibold text-espresso sm:text-4xl">{children}</h2>;
    },
    h3: ({ children }: { children?: React.ReactNode }) => {
      const text = String(children).replace(/[*_`]/g, "");
      return <h3 id={slugify(text)} className="mt-10 font-display text-2xl font-semibold text-espresso">{children}</h3>;
    },
    p: ({ children }: { children?: React.ReactNode }) => (
      <p className="mt-6 leading-[1.85] text-ink-soft">{children}</p>
    ),
    strong: ({ children }: { children?: React.ReactNode }) => (
      <strong className="font-semibold text-espresso">{children}</strong>
    ),
    em: ({ children }: { children?: React.ReactNode }) => (
      <em className="font-editorial text-[1.05em] italic text-coral-deep">{children}</em>
    ),
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="my-10 border-l-2 border-coral/60 bg-ivory/70 px-6 py-4 font-editorial text-xl italic leading-relaxed text-espresso">
        {children}
      </blockquote>
    ),
    ul: ({ children }: { children?: React.ReactNode }) => (
      <ul className="mt-6 space-y-3 pl-2 text-ink-soft [&>li]:relative [&>li]:pl-6 [&>li]:leading-relaxed [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-[0.6em] [&>li]:before:h-1.5 [&>li]:before:w-1.5 [&>li]:before:rounded-full [&>li]:before:bg-coral [&>li]:before:content-['']">
        {children}
      </ul>
    ),
    ol: ({ children }: { children?: React.ReactNode }) => (
      <ol className="mt-6 list-decimal space-y-3 pl-6 text-ink-soft marker:font-hand marker:text-xl marker:text-coral-deep [&>li]:leading-relaxed">{children}</ol>
    ),
    a: ({ children, href }: { children?: React.ReactNode; href?: string }) => (
      <a href={href} className="squiggle font-medium text-coral-deep" target={href?.startsWith("http") ? "_blank" : undefined} rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}>
        {children}
      </a>
    ),
    hr: () => <div className="my-12 flex items-center gap-3 text-coral/60" aria-hidden>✳ ✳ ✳</div>,
  };
}

function ShareRow({ post }: { post: Post }) {
  const url = `${site.url}/journal/${post.slug}`;
  const text = encodeURIComponent(`${post.title} — Writing With Cherie`);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-ink-soft">Share this entry</span>
      {[
        { label: "X / Twitter", href: `https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(url)}` },
        { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
        { label: "Pinterest", href: `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&description=${text}` },
      ].map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-line bg-ivory px-4 py-1.5 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ink-soft transition-colors hover:border-coral hover:text-coral-deep"
        >
          {s.label}
        </a>
      ))}
    </div>
  );
}

export default async function JournalPostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const headings = extractHeadings(post.content);
  const related = getAllPosts()
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 2);
  const fallbackRelated = getAllPosts().filter((p) => p.slug !== post.slug).slice(0, 2);
  const relatedPosts = related.length ? related : fallbackRelated;

  return (
    <>
      <article className="mx-auto max-w-4xl px-6 pb-10 pt-32 sm:px-8 sm:pt-40">
        <Reveal>
          <Link href="/journal" className="group inline-flex items-center gap-2 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-coral-deep hover:text-coral">
            <ArrowLeft size={15} className="transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
            Back to the journal
          </Link>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-8 flex flex-wrap items-center gap-4 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-coral-deep">
            <span className="rounded-full bg-coral/10 px-3 py-1">{post.category}</span>
            <span className="inline-flex items-center gap-1.5 text-ink-soft/80">
              <CalendarDays size={13} aria-hidden /> {post.dateLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-ink-soft/80">
              <Clock3 size={13} aria-hidden /> {post.readingTime} min read
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.08] text-espresso sm:text-6xl">{post.title}</h1>
        </Reveal>

        {post.isSample ? (
          <Reveal delay={0.18}>
            <p className="mt-6 rounded-lg border border-dashed border-gold bg-gold/10 px-5 py-3 text-sm leading-relaxed text-ink-soft">
              <span className="font-semibold text-espresso">Starter entry:</span> this is sample content that ships
              with the site. Replace it with Cherie&#39;s own words by editing the matching file in{" "}
              <code className="rounded bg-sand px-1.5 py-0.5 text-[0.85em]">content/blog/</code>.
            </p>
          </Reveal>
        ) : null}

        {/* TOC */}
        {headings.length >= 3 ? (
          <Reveal delay={0.2}>
            <nav aria-label="Table of contents" className="stamp-border mt-10 -rotate-[0.4deg] bg-ivory/70 p-6 shadow-postcard">
              <p className="font-hand text-2xl text-coral-deep">in this entry</p>
              <ul className="mt-3 space-y-2 text-sm">
                {headings.map((h) => (
                  <li key={h.id} className={h.level === 3 ? "pl-5" : ""}>
                    <a href={`#${h.id}`} className="text-ink-soft transition-colors hover:text-coral-deep">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>
        ) : null}

        {/* body */}
        <Reveal delay={0.1}>
          <div className="mx-auto mt-4 max-w-2xl">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents()}>
              {post.content}
            </ReactMarkdown>
          </div>
        </Reveal>

        <div className="mt-16 border-t border-line pt-8">
          <ShareRow post={post} />
        </div>
      </article>

      {/* related */}
      {relatedPosts.length ? (
        <section className="paper-texture px-6 py-20 sm:px-8" aria-label="Related entries">
          <div className="mx-auto max-w-4xl">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-3xl font-semibold text-espresso sm:text-4xl">
                Keep <span className="font-editorial italic text-coral">reading</span>
              </h2>
              <Link href="/journal" className="inline-flex items-center gap-2 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-coral-deep hover:text-coral">
                All entries <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/journal/${rp.slug}`}
                  className="group rounded-lg border border-line bg-ivory p-7 shadow-postcard transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
                >
                  <span className="font-sans text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-coral-deep">
                    {rp.category}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-espresso group-hover:text-coral-deep">
                    {rp.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-ink-soft">{rp.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
