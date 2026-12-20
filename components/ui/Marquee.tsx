import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: string[];
  className?: string;
  separator?: string;
};

/** Slow editorial marquee strip — like a stretched film leader. */
export default function Marquee({ items, className, separator = "✳" }: MarqueeProps) {
  // Duplicate the row so the animation can translate -50% and loop seamlessly.
  // Spacing lives INSIDE each cell (gap-8 + pr-8), never as a container gap:
  // a flex gap between the two halves makes them unequal and the loop visibly
  // jumps half a gap on every wrap ("uneven" scroll). Cells are identical, so
  // both halves are pixel-perfect equal widths.
  const row = [...items, ...items];
  return (
    <div className={cn("overflow-hidden border-y border-line/70 py-4", className)} aria-hidden>
      <div className="flex w-max animate-marquee whitespace-nowrap will-change-transform">
        {row.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-8 pr-8 font-sans text-[0.7rem] font-medium uppercase tracking-[0.34em] text-ink-soft"
          >
            {item}
            <span className="text-coral">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
