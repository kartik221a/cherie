import Image from "next/image";
import { cn } from "@/lib/utils";

type PolaroidProps = {
  src: string;
  alt: string;
  caption?: string;
  rotate?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
  float?: boolean;
};

/** A handwritten-caption polaroid with tape — the site's signature photo treatment. */
export default function Polaroid({
  src,
  alt,
  caption,
  rotate = 0,
  className,
  sizes = "(max-width: 768px) 80vw, 30vw",
  priority,
  float,
}: PolaroidProps) {
  return (
    <figure
      style={{ "--float-rot": `${rotate}deg` } as React.CSSProperties}
      className={cn(
        "relative inline-block bg-ivory p-3 pb-4 shadow-postcard",
        float && "animate-float-soft",
        className
      )}
    >
      <span className="tape -top-3.5 left-1/2 -translate-x-1/2 -rotate-2" aria-hidden />
      <div className="relative aspect-[4/5] w-56 overflow-hidden bg-sand sm:w-64">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="photo-vintage object-cover"
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 text-center font-hand text-xl text-ink-soft">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
