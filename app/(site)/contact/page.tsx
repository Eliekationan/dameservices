import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { FacebookIcon, InstagramIcon } from "@/components/icons/SocialIcons";
import { site } from "@/content/site";
import { whatsappLink, defaultWhatsappMessage } from "@/lib/whatsapp";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact",
  description: `Coordonnées, localisation et formulaire de contact de ${site.nom} à Abidjan, Côte d'Ivoire.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div>
      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">Contact</p>
        <h1 className="mt-3 font-heading text-4xl font-semibold sm:text-5xl">Discutons de votre projet</h1>
        <p className="mt-4 text-muted-foreground">
          Sur WhatsApp, par téléphone, e-mail ou via le formulaire ci-dessous — nous répondons
          rapidement.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="space-y-8">
            <a
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 rounded-2xl bg-whatsapp px-6 py-4 text-base font-semibold text-white transition-opacity hover:opacity-90"
            >
              Discuter maintenant sur WhatsApp
            </a>

            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                <span>{site.adresse}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-5 shrink-0 text-primary" />
                <a href={`tel:${site.telephone.replace(/\s+/g, "")}`} className="hover:text-primary">
                  {site.telephone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-5 shrink-0 text-primary" />
                <a href={`mailto:${site.email}`} className="hover:text-primary">
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="size-5 shrink-0 text-primary" />
                <span>{site.horaires}</span>
              </li>
            </ul>

            <div className="flex items-center gap-3">
              {site.reseaux.facebook && (
                <a
                  href={site.reseaux.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.nom} sur Facebook`}
                  className="flex size-10 items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <FacebookIcon className="size-4" />
                </a>
              )}
              {site.reseaux.instagram && (
                <a
                  href={site.reseaux.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.nom} sur Instagram`}
                  className="flex size-10 items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <InstagramIcon className="size-4" />
                </a>
              )}
            </div>

            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                src={`https://www.google.com/maps?q=${site.maps.lat},${site.maps.lng}&z=15&output=embed`}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Localisation ${site.nom}`}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h2 className="font-heading text-xl font-semibold">Envoyez-nous un message</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
