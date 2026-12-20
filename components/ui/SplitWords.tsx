"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type SplitWordsProps = {
  text: string;
  className?: string;
  /** Words to render in italic serif accent */
  italic?: string[];
  accentClassName?: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p";
};

/**
 * Word-by-word cinematic text reveal (a lightweight SplitText-style
 * component inspired by reactbits.dev / motion.dev).
 */
export default function SplitWords({
  text,
  className,
  italic = [],
  accentClassName = "font-editorial italic text-coral",
  delay = 0,
  stagger = 0.07,
  as = "h2",
}: SplitWordsProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const tagMap = { h1: motion.h1, h2: motion.h2, h3: motion.h3, p: motion.p } as const;
  const Tag = tagMap[as];

  if (reduce) {
    return (
      <Tag className={className}>
        {words.map((w, i) => (
          <span key={i} className={italic.includes(w) ? accentClassName : undefined}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag
      className={cn(className, "inline-block")}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      aria-label={text}
    >
      {words.map((word, i) => {
        const clean = word.replace(/[^a-zA-Z'94]/g, "");
        const isItalic = italic.includes(word) || italic.includes(clean);
        return (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className={cn("inline-block will-change-transform", isItalic && accentClassName)}
              variants={{
                hidden: { y: "110%", opacity: 0, rotate: 2 },
                visible: {
                  y: "0%",
                  opacity: 1,
                  rotate: 0,
                  transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              {word}
              {i < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
