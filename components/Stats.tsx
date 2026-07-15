import { site } from "@/content/site";

// Bande de preuve sociale immédiate (brief §1.1) — affichée entre le Hero et la
// présentation des services sur l'accueil.
export function Stats() {
  return (
    <section className="bg-primary py-10 text-primary-foreground sm:py-14">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-4 sm:px-6 md:grid-cols-4">
        {site.stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-heading text-3xl font-semibold sm:text-4xl">{stat.valeur}</p>
            <p className="mt-1.5 text-sm text-primary-foreground/80">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
