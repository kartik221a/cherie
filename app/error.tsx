"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="paper-texture flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-hand text-3xl text-coral-deep">well, this page got lost on the old road…</p>
      <h1 className="mt-4 font-display text-5xl font-semibold text-espresso">Something went wrong</h1>
      <p className="mt-4 max-w-md text-ink-soft">
        A small summer storm hit this page. Try again — or head back to the front porch.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <button
          onClick={reset}
          className="rounded-full bg-coral px-7 py-3 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-ivory hover:bg-coral-deep"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-espresso/25 px-7 py-3 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-espresso hover:border-coral hover:text-coral-deep"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}
