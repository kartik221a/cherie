import Postmark from "@/components/ui/Postmark";
import { SectionLabel } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

type PageHeroProps = {
  label: string;
  title: string;
  italic?: string;
  description?: string;
  note?: string;
};

/** Shared editorial header for inner pages. */
export default function PageHero({ label, title, italic, description, note }: PageHeroProps) {
  return (
    <header className="paper-texture relative overflow-hidden px-6 pb-16 pt-36 sm:pt-44">
      <div
        aria-hidden
        className="absolute -right-24 -top-16 h-80 w-80 rounded-full bg-sunset/25 blur-3xl animate-sway"
      />
      <div
        aria-hidden
        className="absolute -left-32 top-24 h-72 w-72 rounded-full bg-sky/20 blur-3xl"
      />
      <Postmark className="absolute right-6 top-28 hidden h-28 w-28 text-coral/50 md:block lg:right-16" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel>{label}</SectionLabel>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-[1.05] text-espresso sm:text-6xl lg:text-7xl">
            {title}
            {italic ? <span className="font-editorial italic text-coral"> {italic}</span> : null}
          </h1>
        </Reveal>
        {description ? (
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{description}</p>
          </Reveal>
        ) : null}
        {note ? (
          <Reveal delay={0.3}>
            <p className="mt-6 font-hand text-2xl text-coral-deep">{note}</p>
          </Reveal>
        ) : null}
      </div>
    </header>
  );
}
