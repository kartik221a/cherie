"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDown } from "lucide-react";
import BookCanvas from "@/components/three/BookCanvas";
import MagneticButton from "@/components/ui/MagneticButton";
import Postmark from "@/components/ui/Postmark";
import Polaroid from "@/components/ui/Polaroid";
import SplitWords from "@/components/ui/SplitWords";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.25 } },
};
const item = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-[100svh] overflow-hidden" aria-label="Introduction">
      {/* ————— dreamy golden-hour backdrop ————— */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#dcebf2] via-cream to-[#f7e7cf]" />
      <div aria-hidden className="absolute -top-32 right-[-8%] h-[30rem] w-[30rem] rounded-full bg-[#f6c98d]/50 blur-3xl animate-sway" />
      <div aria-hidden className="absolute left-[-12%] top-1/3 h-[26rem] w-[26rem] rounded-full bg-sky/25 blur-3xl" />
      <div aria-hidden className="absolute bottom-[-10%] left-1/4 h-[22rem] w-[22rem] rounded-full bg-sage/30 blur-3xl" />
      {/* little sun */}
      <motion.div
        aria-hidden
        className="absolute right-[12%] top-[16%] h-24 w-24 rounded-full bg-gold/70 blur-[2px] sm:h-28 sm:w-28"
        animate={reduce ? {} : { scale: [1, 1.06, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* layered hills on the horizon */}
      <svg aria-hidden className="absolute bottom-0 left-0 h-[26vh] w-full" viewBox="0 0 1440 220" preserveAspectRatio="none">
        <path d="M0 130 C 240 70 420 110 640 95 C 880 80 1080 120 1250 100 C 1330 92 1400 100 1440 108 L1440 220 L0 220 Z" fill="#a8b9b1" opacity="0.35" />
        <path d="M0 170 C 200 120 480 150 720 135 C 960 122 1180 150 1440 128 L1440 220 L0 220 Z" fill="#c9a97c" opacity="0.3" />
        <path d="M0 200 C 320 165 640 185 900 172 C 1120 162 1300 175 1440 168 L1440 220 L0 220 Z" fill="#a95843" opacity="0.18" />
      </svg>

      <Postmark className="absolute right-8 top-28 z-20 hidden h-28 w-28 text-coral/40 lg:block" />

      {/* ————— floating memories (decor) ————— */}
      <motion.div
        aria-hidden
        className="absolute right-[9%] top-[5%] hidden xl:block"
        initial={{ opacity: 0, y: 40, rotate: 5 }}
        animate={{ opacity: 1, y: 0, rotate: 5 }}
        transition={{ delay: 1.1, duration: 1 }}
      >
        <Polaroid src="/images/mood/polaroid-1.jpg" alt="" caption="golden hour" rotate={5} className="scale-75" />
      </motion.div>
      <motion.div
        aria-hidden
        className="absolute bottom-[2%] right-[2%] hidden lg:block"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 1 }}
      >
        <Polaroid src="/images/mood/road-1.jpg" alt="" caption="the long way home" rotate={-4} className="scale-70" />
      </motion.div>

      {/* ————— content ————— */}
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-6 pb-24 pt-32 sm:px-8 lg:min-h-[100svh] lg:grid-cols-[1.05fr_0.95fr] lg:gap-2 lg:pb-16 lg:pt-24">
        <motion.div variants={container} initial="hidden" animate="visible" className="relative z-10 max-w-2xl">
          <motion.p variants={item} className="flex items-center gap-3 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-coral-deep">
            <span className="h-px w-10 bg-coral/70" aria-hidden />
            Meet the author
          </motion.p>

          <SplitWords
            as="h1"
            text="Some summers stay with us forever."
            italic={["stay", "with", "us", "forever."]}
            className="mt-7 font-display text-[3.4rem] font-semibold leading-[1.02] text-espresso sm:text-7xl lg:text-[5.2rem]"
            delay={0.35}
          />

          <motion.p variants={item} className="mt-7 max-w-md text-lg leading-relaxed text-ink-soft">
            Stories, memories, and a little corner of the world created by{" "}
            <span className="font-semibold text-espresso">Cherie Wolfe</span>.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton href="/book" variant="primary">
              Discover Summer of &#39;94
            </MagneticButton>
            <MagneticButton href="/about" variant="ghost">
              Get to know Cherie
            </MagneticButton>
          </motion.div>

          <motion.p variants={item} className="mt-12 font-hand text-2xl text-coral-deep/90">
            grab a glass of lemonade and come on in
          </motion.p>
        </motion.div>

        {/* ————— the 3D book ————— */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto h-[420px] w-full max-w-xl sm:h-[480px] lg:h-[calc(100svh-11rem)] lg:max-w-none"
          aria-label="Floating 3D copy of the book Summer of '94"
        >
          <BookCanvas variant="hero" />
        </motion.div>
      </div>

      {/* scroll indicator */}
      <motion.a
        href="#intro"
        aria-label="Scroll down"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-ink-soft hover:text-coral-deep"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        <span className="font-hand text-xl">come on in</span>
        <motion.span animate={reduce ? {} : { y: [0, 7, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown size={16} strokeWidth={1.5} />
        </motion.span>
      </motion.a>
    </section>
  );
}
