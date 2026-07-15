"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/Lightbox";

// Grille de miniatures cliquables ouvrant la Lightbox — utilisée sur les pages
// détail Service et Réalisation (brief §1.2, §1.3).
export function Gallery({ images, alt = "" }: { images: string[]; alt?: string }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  if (images.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => {
              setIndex(i);
              setOpen(true);
            }}
            aria-label={`Agrandir la photo ${i + 1}`}
            className="group relative aspect-square overflow-hidden rounded-xl bg-muted"
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>
      <Lightbox
        images={images}
        index={index}
        open={open}
        onOpenChange={setOpen}
        onIndexChange={setIndex}
        alt={alt}
      />
    </>
  );
}
