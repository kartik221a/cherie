"use client";

import Link from "next/link";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/BrandIcons";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { navLinks, site } from "@/content/site";
import { cn } from "@/lib/utils";

function Wordmark() {
  return (
    <Link href="/" className="group flex flex-col leading-none" aria-label={`${site.brand} — home`}>
      <span className="font-sans text-[0.58rem] font-semibold uppercase tracking-[0.42em] text-ink-soft transition-colors group-hover:text-coral-deep">
        Writing With
      </span>
      <span className="font-hand text-[2rem] font-semibold text-espresso transition-colors group-hover:text-coral-deep">
        Cherie
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[60] transition-all duration-500",
          scrolled
            ? "border-b border-line/70 bg-cream/85 shadow-[0_8px_30px_-18px_rgba(73,55,47,0.35)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <nav className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main">
          <Wordmark />

          <ul className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "relative font-sans text-[0.72rem] font-medium uppercase tracking-[0.18em] transition-colors duration-300",
                      active ? "text-coral-deep squiggle" : "text-ink-soft hover:text-espresso"
                    )}
                  >
                    {link.label === "Home" ? "Home" : link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href="/#newsletter"
              className="hidden rounded-full border border-coral/60 px-5 py-2 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-coral-deep transition-all duration-300 hover:bg-coral hover:text-ivory sm:inline-block"
            >
              Letters from Cherie
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-espresso/20 text-espresso lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="paper-texture fixed inset-0 z-[55] flex flex-col lg:hidden"
          >
            <div className="flex-1 overflow-y-auto px-8 pb-10 pt-28">
              <ul className="space-y-2">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "flex items-baseline gap-4 border-b border-line/60 py-3 font-display text-4xl font-semibold",
                        pathname === link.href ? "text-coral-deep" : "text-espresso"
                      )}
                    >
                      <span className="font-sans text-[0.6rem] font-semibold tracking-[0.3em] text-ink-soft/70">
                        0{i + 1}
                      </span>
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.5 }}
                className="mt-10 flex flex-col gap-4"
              >
                <Link
                  href="/#newsletter"
                  className="inline-flex w-fit items-center rounded-full bg-coral px-6 py-3 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-ivory"
                >
                  Letters from Cherie
                </Link>
                <div className="flex gap-3 text-ink-soft">
                  <a href="https://www.instagram.com/writing.with.cherie/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-espresso/20 hover:text-coral-deep">
                    <InstagramIcon size={17} />
                  </a>
                  <a href="https://www.youtube.com/@writingwithcherie" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="flex h-10 w-10 items-center justify-center rounded-full border border-espresso/20 hover:text-coral-deep">
                    <YoutubeIcon size={17} />
                  </a>
                  <a href="https://www.amazon.com/stores/author/B0H124CG4L" target="_blank" rel="noopener noreferrer" aria-label="Amazon author page" className="flex h-10 w-10 items-center justify-center rounded-full border border-espresso/20 hover:text-coral-deep">
                    <ShoppingBag size={17} />
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
