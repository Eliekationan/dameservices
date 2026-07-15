"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { whatsappLink, defaultWhatsappMessage } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const DEFAULT_IMAGES = ["/images/site/hero-1.jpg", "/images/site/hero-2.jpg", "/images/site/hero-3.jpg"];

// Hero accrocheur (brief §1.1, §6) : slider photo + accroche + double CTA
// (devis en priorité visuelle, WhatsApp juste derrière). Auto-rotation discrète,
// en pause si l'utilisateur préfère moins de mouvement.
export function Hero({
  images = DEFAULT_IMAGES,
  title = site.slogan,
  subtitle = site.descriptionCourte,
}: {
  images?: string[];
  title?: string;
  subtitle?: string;
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % images.length), 5500);
    return () => clearInterval(id);
  }, [images.length]);

  return (
    <section className="relative flex min-h-[560px] items-center overflow-hidden bg-foreground text-white sm:min-h-[640px] md:h-[85vh] md:min-h-[680px]">
      {images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          priority={i === 0}
          sizes="100vw"
          className={cn(
            "absolute inset-0 object-cover transition-opacity duration-1000",
            i === active ? "opacity-100" : "opacity-0"
          )}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-24 sm:px-6">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/70">
          {site.nom} — Abidjan, Côte d&apos;Ivoire
        </p>
        <h1 className="mt-4 max-w-2xl font-heading text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
          {title}
        </h1>
        <span className="mt-5 block h-1 w-24 rounded-full bg-gradient-dam" />
        <p className="mt-5 max-w-xl text-base text-white/85 sm:text-lg">{subtitle}</p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button
            size="lg"
            className="text-base"
            render={<Link href="/devis" />}
            nativeButton={false}
          >
            Demander un devis
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/30 bg-white/5 text-base text-white hover:bg-white/15 hover:text-white"
            render={
              <a href={whatsappLink(defaultWhatsappMessage)} target="_blank" rel="noopener noreferrer" />
            }
            nativeButton={false}
          >
            Discuter sur WhatsApp
          </Button>
        </div>
      </div>

      {images.length > 1 && (
        <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Aller à l'image ${i + 1}`}
              onClick={() => setActive(i)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === active ? "w-6 bg-white" : "w-1.5 bg-white/40"
              )}
            />
          ))}
        </div>
      )}
    </section>
  );
}
