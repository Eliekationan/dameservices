// content/services.ts
// Catalogue des prestations, catégorisé pour la lisibilité (brief §1.2).
// Fichier "CMS-ready" : chaque Service deviendra un document dans un futur CMS.
//
// ⚠️ PLACEHOLDER : textes et visuels sont fictifs, à remplacer par le contenu réel
// et les photos curatées depuis la page Facebook du client.

export type Categorie = "prive" | "corporate" | "culturel" | "tourisme" | "transverse";

export type Service = {
  slug: string;
  titre: string;
  categorie: Categorie;
  resume: string;
  description: string;
  image: string;
  galerie?: string[];
};

export type CategorieMeta = {
  slug: Categorie;
  label: string;
  description: string;
};

// Taxonomie des catégories (§1.2) — utilisée pour grouper la page /services.
export const categories: CategorieMeta[] = [
  {
    slug: "prive",
    label: "Événements privés",
    description:
      "Mariages, anniversaires, baptêmes et célébrations de famille pensés dans les moindres détails.",
  },
  {
    slug: "corporate",
    label: "Corporate & professionnel",
    description:
      "Séminaires, lancements de produits et rendez-vous d'entreprise qui marquent les esprits.",
  },
  {
    slug: "culturel",
    label: "Culturel & festivals",
    description:
      "Expositions, festivals et événements culturels qui font rayonner les talents ivoiriens.",
  },
  {
    slug: "tourisme",
    label: "Tourisme & activités",
    description:
      "Sorties touristiques, sportives et éducatives pour découvrir la Côte d'Ivoire autrement.",
  },
  {
    slug: "transverse",
    label: "Conseil & accompagnement",
    description:
      "Conception, planification, communication et décoration : notre savoir-faire au service de votre projet.",
  },
];

export const services: Service[] = [
  // --- Événements privés ---
  {
    slug: "mariages",
    titre: "Mariages",
    categorie: "prive",
    resume: "De la demande en mariage au jour J, une organisation sur mesure et sans stress.",
    description:
      "Nous prenons en charge l'intégralité de votre mariage : recherche de lieu, décoration, traiteur, animation et coordination le jour J. Notre équipe s'efface pour que vous profitiez pleinement de chaque instant, pendant que nous veillons au bon déroulement de la cérémonie et de la réception.",
    image: "/images/services/mariages.jpg",
    galerie: [
      "/images/services/mariages-1.jpg",
      "/images/services/mariages-2.jpg",
      "/images/services/mariages-3.jpg",
    ],
  },
  {
    slug: "anniversaires",
    titre: "Anniversaires",
    categorie: "prive",
    resume: "Des anniversaires mémorables, du premier au centième, à votre image.",
    description:
      "Anniversaire d'enfant, fête surprise ou grand cap symbolique : nous imaginons une ambiance et une décoration qui vous ressemblent, avec animation, traiteur et logistique clé en main.",
    image: "/images/services/anniversaires.jpg",
    galerie: ["/images/services/anniversaires-1.jpg", "/images/services/anniversaires-2.jpg"],
  },
  {
    slug: "baptemes",
    titre: "Baptêmes",
    categorie: "prive",
    resume: "Une cérémonie chaleureuse et une réception soignée pour accueillir votre enfant.",
    description:
      "Nous coordonnons la cérémonie et la réception qui suit : décoration douce et élégante, traiteur, animation pour petits et grands, dans le respect de vos traditions familiales et religieuses.",
    image: "/images/services/baptemes.jpg",
  },
  {
    slug: "evg-evjf",
    titre: "Enterrements de vie de garçon / jeune fille",
    categorie: "prive",
    resume: "Une dernière folie entre amis, organisée dans les moindres détails.",
    description:
      "Thème, lieu, activités surprises, logistique de groupe : nous concevons un EVG/EVJF inoubliable, à Abidjan ou en escapade, sans que les proches n'aient à gérer la logistique.",
    image: "/images/services/evg-evjf.jpg",
  },
  {
    slug: "diners-de-gala",
    titre: "Dîners de gala",
    categorie: "prive",
    resume: "Des soirées d'exception, entre élégance protocolaire et scénographie soignée.",
    description:
      "Levée de fonds, soirée caritative ou dîner de prestige : nous orchestrons le protocole, la scénographie, le traiteur gastronomique et l'animation pour une soirée à la hauteur de vos invités.",
    image: "/images/services/diners-de-gala.jpg",
  },

  // --- Corporate / professionnel ---
  {
    slug: "seminaires-conferences",
    titre: "Séminaires & conférences",
    categorie: "corporate",
    resume: "Une logistique impeccable pour des rencontres professionnelles productives.",
    description:
      "Choix du lieu, aménagement de salle, régie technique, restauration et accueil des participants : nous prenons en charge l'organisation complète de vos séminaires et conférences, à Abidjan comme à l'intérieur du pays.",
    image: "/images/services/seminaires-conferences.jpg",
  },
  {
    slug: "lancements-de-produits",
    titre: "Lancements de produits",
    categorie: "corporate",
    resume: "Une mise en scène qui donne à votre produit l'entrée qu'il mérite.",
    description:
      "Scénographie, animation, presse et relations publiques : nous concevons un lancement de produit à fort impact, aligné avec votre identité de marque et vos objectifs de communication.",
    image: "/images/services/lancements-de-produits.jpg",
  },
  {
    slug: "team-building",
    titre: "Team building",
    categorie: "corporate",
    resume: "Des activités fédératrices pour souder vos équipes autrement.",
    description:
      "Activités ludiques, sportives ou touristiques, en journée ou en séjour : nous concevons des formats de team building adaptés à la taille et à la culture de votre entreprise.",
    image: "/images/services/team-building.jpg",
  },
  {
    slug: "salons-et-foires",
    titre: "Salons & foires",
    categorie: "corporate",
    resume: "Une présence remarquée sur vos salons professionnels et foires commerciales.",
    description:
      "Conception de stand, logistique d'exposition, accueil visiteurs : nous accompagnons votre participation aux salons et foires pour maximiser votre visibilité.",
    image: "/images/services/salons-et-foires.jpg",
  },
  {
    slug: "afterworks",
    titre: "Afterworks",
    categorie: "corporate",
    resume: "Des moments de networking décontractés, pensés pour créer du lien.",
    description:
      "Lieu tendance, ambiance musicale, cocktail dînatoire : nous organisons vos afterworks d'entreprise pour renforcer la convivialité et le réseau de vos collaborateurs et partenaires.",
    image: "/images/services/afterworks.jpg",
  },

  // --- Culturel & festivals ---
  {
    slug: "expositions-ventes",
    titre: "Expositions-ventes",
    categorie: "culturel",
    resume: "Une vitrine soignée pour artisans, créateurs et artistes locaux.",
    description:
      "Scénographie d'exposition, organisation des exposants, animation et communication : nous donnons à vos expositions-ventes le cadre professionnel qu'elles méritent.",
    image: "/images/services/expositions-ventes.jpg",
  },
  {
    slug: "festivals-et-evenements-culturels",
    titre: "Festivals & événements culturels",
    categorie: "culturel",
    resume: "Des événements culturels d'envergure, pensés du concept à la clôture.",
    description:
      "Programmation, logistique multi-jours, sécurité, partenaires et communication : nous structurons vos festivals et événements culturels pour un déroulement fluide et mémorable.",
    image: "/images/services/festivals-et-evenements-culturels.jpg",
  },

  // --- Tourisme & activités ---
  {
    slug: "sorties-touristiques-et-sportives",
    titre: "Sorties touristiques & sportives",
    categorie: "tourisme",
    resume: "Des escapades organisées pour découvrir la Côte d'Ivoire en toute sérénité.",
    description:
      "Transport, hébergement, activités et guides : nous organisons des sorties touristiques et sportives clé en main, pour particuliers, familles ou groupes d'entreprise.",
    image: "/images/services/sorties-touristiques-et-sportives.jpg",
  },
  {
    slug: "activites-educatives",
    titre: "Activités éducatives",
    categorie: "tourisme",
    resume: "Des sorties pédagogiques pensées pour les établissements scolaires et les familles.",
    description:
      "Visites culturelles, ateliers découverte et sorties scolaires encadrées : nous concevons des activités éducatives sûres, enrichissantes et bien organisées.",
    image: "/images/services/activites-educatives.jpg",
  },

  // --- Services transverses ---
  {
    slug: "conception-et-planification",
    titre: "Conception & planification",
    categorie: "transverse",
    resume: "Le fil conducteur de votre événement, de l'idée au rétroplanning détaillé.",
    description:
      "Nous cadrons votre projet événementiel dès l'origine : concept, budget, rétroplanning et coordination des prestataires, pour un événement maîtrisé de bout en bout.",
    image: "/images/services/conception-et-planification.jpg",
  },
  {
    slug: "communication-evenementielle",
    titre: "Communication",
    categorie: "transverse",
    resume: "Une communication qui fait vivre votre événement avant, pendant et après.",
    description:
      "Supports visuels, réseaux sociaux, relations presse et couverture photo/vidéo : nous valorisons votre événement sur tous les canaux pertinents.",
    image: "/images/services/communication-evenementielle.jpg",
  },
  {
    slug: "decoration",
    titre: "Décoration",
    categorie: "transverse",
    resume: "Une scénographie sur mesure qui transforme chaque lieu en décor d'exception.",
    description:
      "Thématique, mobilier, fleurs, éclairage et signalétique : notre équipe déco conçoit et installe des ambiances uniques, adaptées à votre budget et à votre lieu de réception.",
    image: "/images/services/decoration.jpg",
  },
  {
    slug: "conseil-et-plan-daction",
    titre: "Conseil & plan d'action",
    categorie: "transverse",
    resume: "Un accompagnement stratégique pour les organisateurs qui veulent garder la main.",
    description:
      "Vous organisez vous-même votre événement mais voulez un regard d'expert ? Nous vous livrons un plan d'action clair, des recommandations de prestataires et un accompagnement à la carte.",
    image: "/images/services/conseil-et-plan-daction.jpg",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServicesByCategorie(categorie: Categorie): Service[] {
  return services.filter((s) => s.categorie === categorie);
}
