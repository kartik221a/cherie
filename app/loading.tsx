export default function Loading() {
  return (
    <div className="paper-texture flex min-h-[70vh] flex-col items-center justify-center gap-5" role="status" aria-label="Loading">
      <div className="relative h-14 w-14">
        <span className="absolute inset-0 rounded-full border-2 border-coral/30" />
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-coral" />
        <span className="absolute inset-[30%] rounded-full bg-gold/80" />
      </div>
      <p className="font-hand text-2xl text-ink-soft">one summer moment, coming right up…</p>
    </div>
  );
}
