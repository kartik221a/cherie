import Link from "next/link";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/BrandIcons";
import { ShoppingBag, Mail } from "lucide-react";
import { navLinks, site } from "@/content/site";
import Postmark from "@/components/ui/Postmark";

/** The final page of the summer journal. */
export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night text-ivory">
      {/* sunset glow */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-espresso/80 to-transparent" />
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-coral/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-20 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-sunset">
            The last page — for now
          </p>
          <p className="mt-5 max-w-2xl font-display text-4xl font-medium leading-tight text-ivory sm:text-5xl">
            Some summers never really end.{" "}
            <span className="font-editorial italic text-sunset">They simply become stories.</span>
          </p>
          <p className="mt-6 font-hand text-2xl text-ivory/70">see you in the pages — Cherie</p>
          <Postmark className="mt-8 h-24 w-24 text-ivory/30" />
        </div>

        <div className="mt-14 grid gap-10 border-t border-ivory/10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-hand text-3xl text-ivory">Writing With Cherie</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory/60">
              {site.tagline} A little corner of the internet for the book, the videos, and everything in between.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-sunset/80">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-ivory/70 transition-colors hover:text-sunset">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-sunset/80">Follow along</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="https://www.instagram.com/writing.with.cherie/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ivory/70 transition-colors hover:text-sunset">
                  <InstagramIcon size={15} /> @writing.with.cherie
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/@writingwithcherie" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ivory/70 transition-colors hover:text-sunset">
                  <YoutubeIcon size={15} /> @writingwithcherie
                </a>
              </li>
              <li>
                <a href="https://www.amazon.com/stores/author/B0H124CG4L" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ivory/70 transition-colors hover:text-sunset">
                  <ShoppingBag size={15} /> Amazon author page
                </a>
              </li>
              <li>
                <Link href="/#newsletter" className="inline-flex items-center gap-2 text-ivory/70 transition-colors hover:text-sunset">
                  <Mail size={15} /> Letters from Cherie
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-sunset/80">Fine print</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/70">
              <li>
                <Link href="/privacy" className="transition-colors hover:text-sunset">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-sunset">
                  Contact
                </Link>
              </li>
              <li className="max-w-[16rem] pt-1 text-xs leading-relaxed text-ivory/45">
                Accessibility: we keep this little corner readable for everyone. Spot something off?{" "}
                <Link href="/contact" className="underline decoration-dotted underline-offset-2 hover:text-sunset">
                  Tell us
                </Link>
                .
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-7 sm:flex-row">
          <p className="text-xs text-ivory/45">
            © {new Date().getFullYear()} {site.brand} · {site.author}. All rights reserved.
          </p>
          <p className="font-sans text-[0.6rem] uppercase tracking-[0.3em] text-ivory/35">
            Postmarked from the summer of &#39;94
          </p>
        </div>
      </div>
    </footer>
  );
}
