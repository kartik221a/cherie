import Link from "next/link";
import Postmark from "@/components/ui/Postmark";

export default function NotFound() {
  return (
    <div className="paper-texture relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div aria-hidden className="absolute -top-20 right-[10%] h-72 w-72 rounded-full bg-sunset/25 blur-3xl animate-sway" />
      <Postmark className="h-28 w-28 text-coral/40" />
      <p className="mt-8 font-hand text-3xl text-coral-deep">you wandered off the old road…</p>
      <h1 className="mt-4 font-display text-6xl font-semibold text-espresso sm:text-7xl">
        4<span className="font-editorial italic text-coral">0</span>4
      </h1>
      <p className="mt-4 max-w-md text-lg text-ink-soft">
        This page seems to have gone the way of summer — remembered fondly, but not here anymore.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="rounded-full bg-coral px-7 py-3 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-coral-deep"
        >
          Back to the front porch
        </Link>
        <Link
          href="/book"
          className="rounded-full border border-espresso/25 px-7 py-3 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-espresso transition-colors hover:border-coral hover:text-coral-deep"
        >
          Visit the book
        </Link>
      </div>
    </div>
  );
}
