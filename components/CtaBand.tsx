import Link from "next/link";
import { Button } from "@/components/ui/button";
import { whatsappLink, defaultWhatsappMessage } from "@/lib/whatsapp";

// Bandeau CTA de clôture (brief §6, accueil) : "Parlons de votre événement".
// Réutilisé en fin d'autres pages (Services, Réalisations, À propos).
export function CtaBand({
  title = "Parlons de votre événement",
  subtitle = "Racontez-nous votre projet : nous revenons vers vous rapidement, sur WhatsApp ou par devis détaillé.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-foreground py-16 text-white sm:py-20">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <h2 className="font-heading text-3xl font-semibold sm:text-4xl">{title}</h2>
        <p className="mt-3 text-white/70">{subtitle}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button size="lg" className="text-base" render={<Link href="/devis" />} nativeButton={false}>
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
    </section>
  );
}
