import { DevisForm } from "@/components/DevisForm";
import { categories, getServiceBySlug } from "@/content/services";
import type { DemandeDevis } from "@/lib/validation";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Demande de devis",
  description:
    "Décrivez votre événement en quelques champs : nous revenons vers vous rapidement sur WhatsApp avec une proposition adaptée.",
  path: "/devis",
});

export default async function DevisPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service: serviceSlug } = await searchParams;
  const service = serviceSlug ? getServiceBySlug(serviceSlug) : undefined;
  const categorie = service ? categories.find((c) => c.slug === service.categorie) : undefined;

  const defaultValues: Partial<DemandeDevis> | undefined = service
    ? {
        services: categorie ? [categorie.label] : [],
        message: `Je suis intéressé(e) par le service "${service.titre}".`,
      }
    : undefined;

  return (
    <div>
      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">Devis</p>
        <h1 className="mt-3 font-heading text-4xl font-semibold sm:text-5xl">
          Parlons de votre événement
        </h1>
        <p className="mt-4 text-muted-foreground">
          Quelques informations suffisent pour démarrer : nous vous répondons rapidement sur
          WhatsApp avec une première proposition.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-10">
          <DevisForm defaultValues={defaultValues} />
        </div>
      </section>
    </div>
  );
}
