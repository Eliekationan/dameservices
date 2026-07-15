import { ServiceCard } from "@/components/ServiceCard";
import { CtaBand } from "@/components/CtaBand";
import { categories, getServicesByCategorie } from "@/content/services";
import { categoryBgClass } from "@/lib/categoryStyle";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "Événements privés, corporate, culturels, tourisme et accompagnement transverse : découvrez l'ensemble des prestations de DAM SERVICES.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">Nos services</p>
        <h1 className="mt-3 max-w-2xl font-heading text-4xl font-semibold sm:text-5xl">
          Une prestation pour chaque type d&apos;événement
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          De la célébration privée au rendez-vous d&apos;entreprise, en passant par le culturel et le
          tourisme : nos équipes conçoivent, planifient et exécutent votre événement de bout en bout.
        </p>
      </section>

      {categories.map((cat) => {
        const services = getServicesByCategorie(cat.slug);
        if (services.length === 0) return null;
        return (
          <section key={cat.slug} id={cat.slug} className="scroll-mt-20 border-t border-border py-14 sm:py-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className={`size-2.5 rounded-full ${categoryBgClass[cat.slug]}`} />
                <h2 className="font-heading text-2xl font-semibold sm:text-3xl">{cat.label}</h2>
              </div>
              <p className="mt-2 max-w-2xl text-muted-foreground">{cat.description}</p>
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((service) => (
                  <ServiceCard key={service.slug} service={service} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <CtaBand title="Un projet en tête ?" />
    </div>
  );
}
