"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * Lazily-loaded 3D book with graceful fallbacks:
 *  - SSR-safe (renders a styled static cover first)
 *  - static cover fallback when WebGL is unavailable or motion is reduced
 */
const BookScene = dynamic(() => import("./BookScene"), {
  ssr: false,
  loading: () => <StaticCover />,
});

function StaticCover({ interactive }: { interactive?: boolean }) {
  return (
    <div
      className={`absolute inset-0 flex items-center justify-center ${
        interactive ? "" : "animate-float-soft"
      }`}
      style={{ "--float-rot": "-4deg" } as React.CSSProperties}
    >
      <div
        className="relative h-[62%] aspect-[2/3] bg-ivory shadow-lift"
        style={{ transform: "rotate(-4deg) perspective(1200px) rotateY(-8deg)" }}
      >
        <Image
          src="/images/book-cover.jpg"
          alt="Summer of '94 by C. Wolfe — book cover"
          fill
          sizes="(max-width: 768px) 60vw, 30vw"
          className="object-cover"
        />
        <span className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/35 to-transparent" />
      </div>
    </div>
  );
}

export default function BookCanvas({ variant = "hero" }: { variant?: "hero" | "showcase" }) {
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const ok = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
      );
      setHasWebGL(ok);
    } catch {
      setHasWebGL(false);
    }
  }, []);

  if (!hasWebGL) return <StaticCover interactive={variant === "showcase"} />;

  return (
    <div className="absolute inset-0">
      <BookScene variant={variant} />
    </div>
  );
}
