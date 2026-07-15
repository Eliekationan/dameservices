// lib/seo.ts
// Aide à la génération de métadonnées + Open Graph cohérentes sur toutes les pages
// (brief §1.6, §3). Consommé par generateMetadata() dans chaque page (Phase 2-3).

import type { Metadata } from "next";
import { site } from "@/content/site";
import { config } from "@/lib/config";

export const siteUrl = config.siteUrl;

type BuildMetadataInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
};

export function buildMetadata({
  title,
  description,
  path = "/",
  image = "/images/site/og-default.jpg",
}: BuildMetadataInput): Metadata {
  const url = `${siteUrl}${path}`;
  const isHome = path === "/";
  // `openGraph.title`/`twitter.title` n'héritent pas du template du layout
  // racine (`%s | DAM SERVICES`) : il faut leur fournir la chaîne complète.
  const fullTitle = isHome ? title : `${title} | ${site.nom}`;

  return {
    // `title`, lui, hérite du template racine — lui donner `fullTitle` ici
    // ferait doubler le suffixe ("X | DAM SERVICES | DAM SERVICES"). Sur
    // l'accueil, ne pas fournir `title` du tout laisse `title.default`
    // s'appliquer tel quel (le fournir déclencherait aussi le template).
    ...(isHome ? {} : { title }),
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: site.nom,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      locale: "fr_CI",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
