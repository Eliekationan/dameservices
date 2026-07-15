import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Gallery } from "@/components/Gallery";
import { CtaBand } from "@/components/CtaBand";
import { services, categories, getServiceBySlug } from "@/content/services";
import { categoryBgClass } from "@/lib/categoryStyle";
import { whatsappLink, serviceWhatsappMessage } from "@/lib/whatsapp";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service)
    return buildMetadata({
      title: "Service introuvable",
      description: "Ce service n'existe pas ou plus.",
      path: `/services/${slug}`,
    });
  return buildMetadata({
    title: service.titre,
    description: service.resume,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const categorie = categories.find((c) => c.slug === service.categorie);

  return (
    <div>
      <section className="relative flex min-h-[360px] items-end overflow-hidden bg-foreground text-white sm:min-h-[440px]">
        <Image
          src={service.image}
          alt={service.titre}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
          {categorie && (
            <span
              className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium text-white ${categoryBgClass[service.categorie]}`}
            >
              {categorie.label}
            </span>
          )}
          <h1 className="mt-3 max-w-2xl font-heading text-3xl font-semibold sm:text-5xl">
            {service.titre}
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="text-lg leading-relaxed text-foreground/90">{service.description}</p>

        {service.galerie && service.galerie.length > 0 && (
          <div className="mt-12">
            <h2 className="font-heading text-xl font-semibold">Galerie</h2>
            <div className="mt-5">
              <Gallery images={service.galerie} alt={service.titre} />
            </div>
          </div>
        )}

        <div className="mt-12 flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-heading text-lg font-semibold">Intéressé(e) par ce service ?</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Recevez un devis personnalisé pour votre projet.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              render={<a href={whatsappLink(serviceWhatsappMessage(service.titre))} target="_blank" rel="noopener noreferrer" />}
              nativeButton={false}
              variant="outline"
            >
              WhatsApp
            </Button>
            <Button render={<Link href={`/devis?service=${service.slug}`} />} nativeButton={false}>
              Demander un devis
            </Button>
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
