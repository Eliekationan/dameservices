import Image from "next/image";
import { notFound } from "next/navigation";
import { MapPin, Calendar } from "lucide-react";
import { Gallery } from "@/components/Gallery";
import { CtaBand } from "@/components/CtaBand";
import { realisations, getRealisationBySlug } from "@/content/realisations";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return realisations.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const realisation = getRealisationBySlug(slug);
  if (!realisation)
    return buildMetadata({
      title: "Réalisation introuvable",
      description: "Cette réalisation n'existe pas ou plus.",
      path: `/realisations/${slug}`,
    });
  return buildMetadata({
    title: realisation.titre,
    description: realisation.histoire?.slice(0, 155) ?? realisation.titre,
    path: `/realisations/${realisation.slug}`,
    image: realisation.couverture,
  });
}

export default async function RealisationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const realisation = getRealisationBySlug(slug);
  if (!realisation) notFound();

  return (
    <div>
      <section className="relative flex min-h-[360px] items-end overflow-hidden bg-foreground text-white sm:min-h-[480px]">
        <Image
          src={realisation.couverture}
          alt={realisation.titre}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
          <span className="inline-block rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium backdrop-blur">
            {realisation.type}
          </span>
          <h1 className="mt-3 max-w-2xl font-heading text-3xl font-semibold sm:text-5xl">
            {realisation.titre}
          </h1>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-white/80">
            {realisation.lieu && (
              <span className="flex items-center gap-1.5">
                <MapPin className="size-4" /> {realisation.lieu}
              </span>
            )}
            {realisation.date && (
              <span className="flex items-center gap-1.5">
                <Calendar className="size-4" /> {realisation.date}
              </span>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
        {realisation.histoire && (
          <p className="text-lg leading-relaxed text-foreground/90">{realisation.histoire}</p>
        )}

        {realisation.avantApres && (
          <div className="mt-12">
            <h2 className="font-heading text-xl font-semibold">Avant / Après</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <div className="relative aspect-square overflow-hidden rounded-xl">
                  <Image
                    src={realisation.avantApres.avant}
                    alt={`${realisation.titre} — avant`}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-2 text-center text-sm font-medium text-muted-foreground">Avant</p>
              </div>
              <div>
                <div className="relative aspect-square overflow-hidden rounded-xl">
                  <Image
                    src={realisation.avantApres.apres}
                    alt={`${realisation.titre} — après`}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-2 text-center text-sm font-medium text-muted-foreground">Après</p>
              </div>
            </div>
          </div>
        )}

        {realisation.galerie.length > 0 && (
          <div className="mt-12">
            <h2 className="font-heading text-xl font-semibold">Galerie</h2>
            <div className="mt-5">
              <Gallery images={realisation.galerie} alt={realisation.titre} />
            </div>
          </div>
        )}
      </section>

      <CtaBand title="Un projet similaire en tête ?" />
    </div>
  );
}
