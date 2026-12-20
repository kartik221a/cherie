import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type SectionLabelProps = {
  children: string;
  className?: string;
  light?: boolean;
};

/** Small-caps kicker with a coral dash — "01 · THE BOOK" style. */
export function SectionLabel({ children, className, light }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.3em]",
        light ? "text-sunset" : "text-coral-deep",
        className
      )}
    >
      <span className={cn("h-px w-8", light ? "bg-sunset/70" : "bg-coral/70")} aria-hidden />
      {children}
    </p>
  );
}

export function HandNote({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("font-hand text-2xl leading-snug text-ink-soft", className)}>{children}</span>;
}
