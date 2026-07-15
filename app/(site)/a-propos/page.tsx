import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { about } from "@/content/about";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "À propos",
  description: `L'histoire, la méthode et les valeurs de ${site.nom}, organisateur d'événements à Abidjan.`,
  path: "/a-propos",
});

export default function AProposPage() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">À propos</p>
        <h1 className="mt-3 max-w-2xl font-heading text-4xl font-semibold sm:text-5xl">
          L&apos;événementiel pensé comme un métier de précision
        </h1>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src={about.equipePhoto}
              alt={`L'équipe ${site.nom}`}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-4">
            {about.histoire.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-foreground/90">
                {p}
              </p>
            ))}
            <p className="border-l-2 border-secondary pl-4 font-heading text-lg italic text-foreground">
              {about.mission}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-muted py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">Notre équipe</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {about.equipeDescription}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">Notre méthode</h2>
          <p className="mt-3 text-muted-foreground">Cinq étapes, du premier échange au jour J.</p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {about.methode.map((etape) => (
            <div key={etape.numero} className="text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary font-heading text-lg font-semibold text-primary-foreground">
                {etape.numero}
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold">{etape.titre}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{etape.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-muted py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-semibold sm:text-4xl">Nos valeurs</h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {about.valeurs.map((valeur) => (
              <div key={valeur.titre} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-heading text-lg font-semibold text-primary">{valeur.titre}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{valeur.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
