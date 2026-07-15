import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { Testimonials } from "@/components/Testimonials";
import { Partners } from "@/components/Partners";
import { CtaBand } from "@/components/CtaBand";
import { categories, getServicesByCategorie } from "@/content/services";
import { getRealisationsPhares } from "@/content/realisations";
import { categoryBgClass } from "@/lib/categoryStyle";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = buildMetadata({
  title: site.nom,
  description: site.descriptionCourte,
  path: "/",
});

export default function AccueilPage() {
  const realisationsPhares = getRealisationsPhares();

  return (
    <div>
      <Hero />
      <Stats />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">Nos domaines d&apos;intervention</h2>
          <p className="mt-3 text-muted-foreground">
            De l&apos;intime au grand format, une expertise organisée en cinq familles de services.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const image = getServicesByCategorie(cat.slug)[0]?.image;
            return (
              <Link
                key={cat.slug}
                href={`/services#${cat.slug}`}
                className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-2xl"
              >
                {image && (
                  <Image
                    src={image}
                    alt={cat.label}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <span
                  className={`absolute left-4 top-4 size-2.5 rounded-full ${categoryBgClass[cat.slug]}`}
                />
                <div className="relative p-5 text-white">
                  <h3 className="font-heading text-xl font-semibold">{cat.label}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-white/80">{cat.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-white">
                    Découvrir <ArrowRight className="size-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {realisationsPhares.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-semibold sm:text-4xl">Réalisations phares</h2>
            <p className="mt-3 text-muted-foreground">
              Un aperçu de nos événements marquants — la galerie complète est à découvrir dans nos
              réalisations.
            </p>
          </div>
          <div className="mt-10">
            <PortfolioGrid realisations={realisationsPhares} filterable={false} />
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/realisations"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              Voir toutes nos réalisations <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      )}

      <section className="bg-muted py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-semibold sm:text-4xl">
              Ils nous ont fait confiance
            </h2>
          </div>
          <div className="mt-10">
            <Testimonials />
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="mb-8 text-center text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Ils collaborent avec nous
          </p>
          <Partners />
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
