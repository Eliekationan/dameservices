import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/icons/SocialIcons";
import { Logo } from "@/components/Logo";
import { site } from "@/content/site";
import { categories } from "@/content/services";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/services", label: "Services" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/devis", label: "Demander un devis" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="flex flex-col gap-4 md:col-span-1">
          <Logo variant="light" />
          <p className="text-sm text-white/70">{site.descriptionCourte}</p>
          <div className="flex items-center gap-3 pt-1">
            {site.reseaux.facebook && (
              <a
                href={site.reseaux.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DAM SERVICES sur Facebook"
                className="flex size-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-primary"
              >
                <FacebookIcon className="size-4" />
              </a>
            )}
            {site.reseaux.instagram && (
              <a
                href={site.reseaux.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DAM SERVICES sur Instagram"
                className="flex size-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-primary"
              >
                <InstagramIcon className="size-4" />
              </a>
            )}
          </div>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-white/50">
            Navigation
          </h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-white/80 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-white/50">
            Nos services
          </h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {categories.map((cat) => (
              <li key={cat.slug}>
                <Link href="/services" className="text-sm text-white/80 hover:text-white">
                  {cat.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-white/50">
            Contact
          </h3>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-white/80">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-secondary" />
              {site.adresse}
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-secondary" />
              <a href={`tel:${site.telephone.replace(/\s+/g, "")}`} className="hover:text-white">
                {site.telephone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-secondary" />
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="size-4 shrink-0 text-secondary" />
              {site.horaires}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/50 sm:flex-row sm:px-6">
          <p>
            © {year} {site.nom}. Tous droits réservés.
          </p>
          <p>Abidjan, Côte d&apos;Ivoire</p>
        </div>
      </div>
    </footer>
  );
}
