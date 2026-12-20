import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: string[];
  className?: string;
  separator?: string;
};

/** Slow editorial marquee strip — like a stretched film leader. */
export default function Marquee({ items, className, separator = "✳" }: MarqueeProps) {
  const row = [...items, ...items];
  return (
    <div className={cn("overflow-hidden border-y border-line/70 py-4", className)} aria-hidden>
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
        {row.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-8 font-sans text-[0.7rem] font-medium uppercase tracking-[0.34em] text-ink-soft"
          >
            {item}
            <span className="text-coral">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
