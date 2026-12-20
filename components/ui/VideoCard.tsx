"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Play, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Video } from "@/content/site";

type VideoCardProps = {
  video: Video;
  featured?: boolean;
  index?: number;
};

/** A real YouTube video card — click opens an in-page lightbox embed. */
export default function VideoCard({ video, featured = false, index = 0 }: VideoCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="group relative block w-full overflow-hidden rounded-lg text-left shadow-postcard transition-shadow duration-500 hover:shadow-lift"
        aria-label={`Play video: ${video.title}`}
        style={{ animationDelay: `${index * 0.05}s` }}
      >
        <span className={cn("relative block w-full overflow-hidden bg-coffee", featured ? "aspect-video" : "aspect-video")}>
          <Image
            src={`/images/youtube/${video.id}.jpg`}
            alt={`Thumbnail for ${video.title}`}
            fill
            sizes={featured ? "(max-width: 1024px) 90vw, 55vw" : "(max-width: 640px) 90vw, 30vw"}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-coffee/80 via-coffee/10 to-transparent opacity-80 transition-opacity group-hover:opacity-95" aria-hidden />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ivory/90 text-coral-deep shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:bg-coral group-hover:text-ivory">
              <Play size={20} className="ml-0.5" fill="currentColor" aria-hidden />
            </span>
          </span>
          {featured ? (
            <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-coffee">
              Latest video
            </span>
          ) : null}
        </span>
        <span className={cn("block bg-ivory px-5", featured ? "py-6" : "py-4")}>
          <span className="block font-sans text-[0.58rem] font-semibold uppercase tracking-[0.26em] text-coral-deep">
            {video.category}
          </span>
          <span className={cn("mt-2 block font-display font-semibold leading-snug text-espresso", featured ? "text-2xl sm:text-3xl" : "text-lg")}>
            {video.title}
          </span>
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-night/85 p-4 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={video.title}
          >
            <motion.div
              initial={{ scale: 0.94, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setOpen(false)}
                className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory/10"
                aria-label="Close video"
                autoFocus
              >
                <X size={18} />
              </button>
              <div className="aspect-video w-full overflow-hidden rounded-xl bg-black shadow-lift">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                  title={video.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <p className="mt-4 font-display text-xl font-semibold text-ivory">{video.title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
