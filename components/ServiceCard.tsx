import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Service } from "@/content/services";
import { categories } from "@/content/services";
import { categoryBgClass } from "@/lib/categoryStyle";

// Carte de service (brief §1.2) : l'image/titre mènent à la fiche détail, le CTA
// "Demander un devis pour ce service" (bouton séparé, pas imbriqué dans le lien
// principal) mène au formulaire de devis avec le service pré-sélectionné via
// ?service=<slug>.
export function ServiceCard({ service }: { service: Service }) {
  const categorie = categories.find((c) => c.slug === service.categorie);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg">
      <Link href={`/services/${service.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={service.image}
            alt={service.titre}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {categorie && (
            <span
              className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-medium text-white ${categoryBgClass[service.categorie]}`}
            >
              {categorie.label}
            </span>
          )}
        </div>
        <div className="p-5 pb-4">
          <h3 className="font-heading text-lg font-semibold text-foreground">{service.titre}</h3>
          <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{service.resume}</p>
        </div>
      </Link>
      <div className="mt-auto flex items-center justify-between gap-3 border-t border-border px-5 py-3">
        <Link
          href={`/services/${service.slug}`}
          className="text-sm font-medium text-primary hover:underline"
        >
          Découvrir
        </Link>
        <Button
          size="sm"
          variant="secondary"
          render={<Link href={`/devis?service=${service.slug}`} />}
          nativeButton={false}
        >
          Demander un devis
        </Button>
      </div>
    </article>
  );
}
