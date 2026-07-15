// content/realisations.ts
// Portfolio / réalisations — le contenu le plus important pour la conversion (brief §1.3).
// `type` sert de filtre sur la page /realisations. `phare` marque les études de cas
// mises en avant sur la page d'accueil. `avantApres` est optionnel, réservé aux
// projets de décoration où la transformation du lieu est un argument de vente.
//
// ⚠️ PLACEHOLDER : histoires et visuels sont fictifs. Les vraies photos viendront
// de la curation de la page Facebook du client (téléchargées puis ré-optimisées,
// jamais embarquées via iframe).

export type Realisation = {
  slug: string;
  titre: string;
  type: string; // libellé de filtre, ex "Mariage", "Corporate", "Décoration"
  lieu?: string;
  date?: string; // format libre pour affichage, ex "Mars 2025"
  couverture: string;
  galerie: string[];
  histoire?: string; // storytelling pour la page étude de cas
  phare?: boolean; // mis en avant sur la page d'accueil
  avantApres?: { avant: string; apres: string };
};

export const typesFiltre = [
  "Mariage",
  "Anniversaire",
  "Corporate",
  "Culturel",
  "Tourisme",
  "Décoration",
] as const;

export const realisations: Realisation[] = [
  {
    slug: "mariage-emma-et-yannick",
    titre: "Le mariage d'Emma & Yannick",
    type: "Mariage",
    lieu: "Riviera Golf, Abidjan",
    date: "Février 2025",
    couverture: "/images/realisations/mariage-emma-et-yannick/couverture.jpg",
    galerie: [
      "/images/realisations/mariage-emma-et-yannick/1.jpg",
      "/images/realisations/mariage-emma-et-yannick/2.jpg",
      "/images/realisations/mariage-emma-et-yannick/3.jpg",
      "/images/realisations/mariage-emma-et-yannick/4.jpg",
      "/images/realisations/mariage-emma-et-yannick/5.jpg",
    ],
    histoire:
      "Emma et Yannick rêvaient d'un mariage champêtre-chic sous les cocotiers de la Riviera. Six mois de préparation, une palette ivoire et or, 220 invités : notre équipe a coordonné traiteur, décoration, orchestre et transport pour une journée sans accroc, du cortège d'entrée jusqu'au feu d'artifice de clôture.",
    phare: true,
  },
  {
    slug: "seminaire-groupe-nsia",
    titre: "Séminaire annuel — Groupe NSIA",
    type: "Corporate",
    lieu: "Sofitel Hôtel Ivoire, Abidjan",
    date: "Novembre 2024",
    couverture: "/images/realisations/seminaire-groupe-nsia/couverture.jpg",
    galerie: [
      "/images/realisations/seminaire-groupe-nsia/1.jpg",
      "/images/realisations/seminaire-groupe-nsia/2.jpg",
      "/images/realisations/seminaire-groupe-nsia/3.jpg",
    ],
    histoire:
      "Pour son séminaire stratégique annuel réunissant 180 collaborateurs venus de 4 pays, le Groupe NSIA nous a confié la logistique complète : régie technique, restauration, ateliers en sous-groupes et soirée de gala de clôture.",
    phare: true,
  },
  {
    slug: "lancement-ivoire-cosmetics",
    titre: "Lancement — Ivoire Cosmetics",
    type: "Corporate",
    lieu: "Radisson Blu, Abidjan Marcory",
    date: "Septembre 2024",
    couverture: "/images/realisations/lancement-ivoire-cosmetics/couverture.jpg",
    galerie: [
      "/images/realisations/lancement-ivoire-cosmetics/1.jpg",
      "/images/realisations/lancement-ivoire-cosmetics/2.jpg",
      "/images/realisations/lancement-ivoire-cosmetics/3.jpg",
    ],
    histoire:
      "Pour le lancement de sa nouvelle gamme capillaire, la marque Ivoire Cosmetics souhaitait un événement presse et influenceurs à fort impact visuel. Scénographie sur mesure, animation live et couverture photo/vidéo ont généré une belle vague de retombées sur les réseaux sociaux.",
    phare: true,
  },
  {
    slug: "festival-abidjan-culture",
    titre: "Festival Abidjan Culture",
    type: "Culturel",
    lieu: "Palais de la Culture, Treichville",
    date: "Juillet 2024",
    couverture: "/images/realisations/festival-abidjan-culture/couverture.jpg",
    galerie: [
      "/images/realisations/festival-abidjan-culture/1.jpg",
      "/images/realisations/festival-abidjan-culture/2.jpg",
      "/images/realisations/festival-abidjan-culture/3.jpg",
      "/images/realisations/festival-abidjan-culture/4.jpg",
    ],
    histoire:
      "Trois jours de concerts, expositions et ateliers artisanaux réunissant plus de 5 000 visiteurs. Notre équipe a géré la programmation logistique, la sécurité, les stands partenaires et la coordination des artistes sur l'ensemble du festival.",
    phare: true,
  },
  {
    slug: "anniversaire-50-ans-madame-kone",
    titre: "50 ans de Madame Koné",
    type: "Anniversaire",
    lieu: "Villa privée, Cocody",
    date: "Mai 2024",
    couverture: "/images/realisations/anniversaire-50-ans-madame-kone/couverture.jpg",
    galerie: [
      "/images/realisations/anniversaire-50-ans-madame-kone/1.jpg",
      "/images/realisations/anniversaire-50-ans-madame-kone/2.jpg",
      "/images/realisations/anniversaire-50-ans-madame-kone/3.jpg",
    ],
    histoire:
      "Une garden-party surprise pour 80 invités, orchestrée avec la famille dans le plus grand secret. Décoration florale, traiteur gastronomique et animation musicale live pour célébrer ce cap symbolique.",
  },
  {
    slug: "team-building-assinie",
    titre: "Team building — Assinie",
    type: "Tourisme",
    lieu: "Assinie-Mafia",
    date: "Mars 2024",
    couverture: "/images/realisations/team-building-assinie/couverture.jpg",
    galerie: [
      "/images/realisations/team-building-assinie/1.jpg",
      "/images/realisations/team-building-assinie/2.jpg",
      "/images/realisations/team-building-assinie/3.jpg",
    ],
    histoire:
      "Un séjour de deux jours en bord de lagune pour souder les équipes d'une entreprise du secteur bancaire : activités nautiques, défis d'équipe et soirée à thème, avec transport et hébergement pris en charge de bout en bout.",
  },
  {
    slug: "deco-mariage-ambre-et-or",
    titre: "Décoration — Thème ambre & or",
    type: "Décoration",
    lieu: "Salle des fêtes, Bingerville",
    date: "Janvier 2025",
    couverture: "/images/realisations/deco-mariage-ambre-et-or/couverture.jpg",
    galerie: [
      "/images/realisations/deco-mariage-ambre-et-or/1.jpg",
      "/images/realisations/deco-mariage-ambre-et-or/2.jpg",
      "/images/realisations/deco-mariage-ambre-et-or/3.jpg",
    ],
    histoire:
      "Une salle des fêtes nue, transformée en 6 heures en un écrin ambre et or : voilages, arche florale, mobilier chiné et éclairage chaleureux. La preuve que la décoration change tout, même dans des lieux au potentiel initial discret.",
    avantApres: {
      avant: "/images/realisations/deco-mariage-ambre-et-or/avant.jpg",
      apres: "/images/realisations/deco-mariage-ambre-et-or/apres.jpg",
    },
  },
  {
    slug: "bapteme-famille-yao",
    titre: "Baptême — Famille Yao",
    type: "Anniversaire",
    lieu: "Résidence privée, Yopougon",
    date: "Décembre 2024",
    couverture: "/images/realisations/bapteme-famille-yao/couverture.jpg",
    galerie: [
      "/images/realisations/bapteme-famille-yao/1.jpg",
      "/images/realisations/bapteme-famille-yao/2.jpg",
    ],
    histoire:
      "Une cérémonie familiale intime suivie d'une réception aux tons pastel, pensée pour ravir petits et grands : coin photo dédié, animation enfants et traiteur adapté à tous les âges.",
  },
  {
    slug: "expo-vente-artisanat-ivoirien",
    titre: "Expo-vente Artisanat Ivoirien",
    type: "Culturel",
    lieu: "Palais de la Culture, Treichville",
    date: "Octobre 2024",
    couverture: "/images/realisations/expo-vente-artisanat-ivoirien/couverture.jpg",
    galerie: [
      "/images/realisations/expo-vente-artisanat-ivoirien/1.jpg",
      "/images/realisations/expo-vente-artisanat-ivoirien/2.jpg",
      "/images/realisations/expo-vente-artisanat-ivoirien/3.jpg",
    ],
    histoire:
      "Une exposition-vente réunissant 40 artisans locaux sur trois jours. Nous avons conçu l'agencement des stands, la signalétique et l'animation pour valoriser le savoir-faire ivoirien auprès d'un large public.",
  },
  {
    slug: "sortie-decouverte-grand-bassam",
    titre: "Sortie découverte — Grand-Bassam",
    type: "Tourisme",
    lieu: "Grand-Bassam",
    date: "Août 2024",
    couverture: "/images/realisations/sortie-decouverte-grand-bassam/couverture.jpg",
    galerie: [
      "/images/realisations/sortie-decouverte-grand-bassam/1.jpg",
      "/images/realisations/sortie-decouverte-grand-bassam/2.jpg",
      "/images/realisations/sortie-decouverte-grand-bassam/3.jpg",
    ],
    histoire:
      "Une sortie scolaire pédagogique à la découverte du patrimoine classé de Grand-Bassam : visite guidée du musée national du costume, atelier artisanal et pique-nique encadré pour 60 élèves.",
  },
];

export function getRealisationBySlug(slug: string): Realisation | undefined {
  return realisations.find((r) => r.slug === slug);
}

export function getRealisationsPhares(): Realisation[] {
  return realisations.filter((r) => r.phare);
}
