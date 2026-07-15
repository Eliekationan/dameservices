// content/partners.ts
// Logos clients / partenaires (preuve sociale, brief §1.5).
//
// ⚠️ PLACEHOLDER : noms et logos fictifs, à remplacer par les vrais partenaires
// (entreprises, traiteurs, DJ, salles) avant mise en production.

export type Partner = {
  nom: string;
  logo: string;
  siteWeb?: string;
};

export const partners: Partner[] = [
  { nom: "Groupe NSIA", logo: "/images/partners/nsia.svg" },
  { nom: "Ivoire Cosmetics", logo: "/images/partners/ivoire-cosmetics.svg" },
  { nom: "Sofitel Hôtel Ivoire", logo: "/images/partners/sofitel.svg" },
  { nom: "Radisson Blu Abidjan", logo: "/images/partners/radisson-blu.svg" },
  { nom: "Traiteur Saveurs d'Ivoire", logo: "/images/partners/saveurs-divoire.svg" },
  { nom: "DJ Wax", logo: "/images/partners/dj-wax.svg" },
];
