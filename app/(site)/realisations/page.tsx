import { PortfolioGrid } from "@/components/PortfolioGrid";
import { CtaBand } from "@/components/CtaBand";
import { realisations } from "@/content/realisations";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Réalisations",
  description:
    "Mariages, événements corporate, culturels et touristiques : découvrez nos réalisations en Côte d'Ivoire, en images.",
  path: "/realisations",
});

export default function RealisationsPage() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">Réalisations</p>
        <h1 className="mt-3 max-w-2xl font-heading text-4xl font-semibold sm:text-5xl">
          Nos événements, en images
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Une sélection de projets menés pour des particuliers et des entreprises à Abidjan et dans
          d&apos;autres villes de Côte d&apos;Ivoire.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
        <PortfolioGrid realisations={realisations} />
      </section>

      <CtaBand title="Votre événement mérite la même attention" />
    </div>
  );
}
