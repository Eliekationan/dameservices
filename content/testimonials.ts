// content/testimonials.ts
// Témoignages clients (preuve sociale, brief §1.5).
//
// ⚠️ PLACEHOLDER : témoignages approximatifs pour le POC, à remplacer par de vrais
// avis clients (avec leur accord) avant mise en production.

export type Temoignage = {
  nom: string;
  evenement: string;
  texte: string;
  photo?: string;
};

export const testimonials: Temoignage[] = [
  {
    nom: "Emma K.",
    evenement: "Mariage",
    texte:
      "L'équipe de DAM SERVICES a rendu notre mariage parfait. Chaque détail était pensé, nous n'avons eu qu'à profiter de notre journée. Je recommande les yeux fermés.",
    photo: "/images/testimonials/emma-k.jpg",
  },
  {
    nom: "Groupe NSIA",
    evenement: "Séminaire d'entreprise",
    texte:
      "Une organisation professionnelle et réactive, du cadrage budgétaire jusqu'à la logistique le jour J. Nos équipes venues de plusieurs pays ont été impressionnées.",
    photo: "/images/testimonials/groupe-nsia.jpg",
  },
  {
    nom: "Madame Koné",
    evenement: "Anniversaire",
    texte:
      "Une surprise organisée dans le plus grand secret et exécutée à la perfection. Mes invités en parlent encore. Merci à toute l'équipe pour ce moment inoubliable.",
    photo: "/images/testimonials/madame-kone.jpg",
  },
  {
    nom: "Ivoire Cosmetics",
    evenement: "Lancement de produit",
    texte:
      "DAM SERVICES a su traduire notre vision de marque en un événement à fort impact. Retombées presse et réseaux sociaux au-delà de nos attentes.",
    photo: "/images/testimonials/ivoire-cosmetics.jpg",
  },
  {
    nom: "Yannick B.",
    evenement: "Mariage",
    texte:
      "Réactifs, à l'écoute, toujours de bon conseil. Ils ont géré les imprévus sans jamais nous stresser. Une équipe dynamique et vraiment professionnelle, comme ils se décrivent.",
    photo: "/images/testimonials/yannick-b.jpg",
  },
];
