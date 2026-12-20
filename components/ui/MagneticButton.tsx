"use client";

import Link from "next/link";
import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "gold" | "ghost" | "ghost-light";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-coral text-ivory shadow-[0_14px_30px_-12px_rgba(169,88,67,0.55)] hover:bg-coral-deep",
  gold: "bg-gold text-coffee shadow-[0_14px_30px_-12px_rgba(213,173,104,0.6)] hover:bg-[#e0bd7c]",
  ghost:
    "border border-espresso/25 text-espresso hover:border-coral hover:text-coral-deep bg-transparent",
  "ghost-light":
    "border border-ivory/40 text-ivory hover:border-sunset hover:text-sunset bg-transparent",
};

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
};

/**
 * Magnetic button — the label leans gently toward the cursor
 * (inspired by reactbits.dev / 21st.dev magnetic buttons).
 */
export default function MagneticButton({
  children,
  href,
  external,
  onClick,
  variant = "primary",
  className,
  type = "button",
  disabled,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const reduce = useReducedMotion();

  function onMove(e: MouseEvent) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setPos({
      x: (e.clientX - (r.left + r.width / 2)) * 0.18,
      y: (e.clientY - (r.top + r.height / 2)) * 0.28,
    });
  }

  const inner = (
    <motion.span
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 220, damping: 16, mass: 0.5 }}
      className="relative z-10 inline-flex items-center justify-center gap-2"
    >
      {children}
    </motion.span>
  );

  const cls = cn(
    "group relative inline-flex select-none items-center justify-center overflow-hidden rounded-full px-7 py-3.5 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-300",
    variantClasses[variant],
    disabled && "pointer-events-none opacity-60",
    className
  );

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      className="inline-block"
    >
      {href && !external ? (
        <Link href={href} className={cls} aria-label={ariaLabel}>
          {inner}
        </Link>
      ) : href && external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={ariaLabel}>
          {inner}
        </a>
      ) : (
        <button type={type} onClick={onClick} disabled={disabled} className={cls} aria-label={ariaLabel}>
          {inner}
        </button>
      )}
    </div>
  );
}
