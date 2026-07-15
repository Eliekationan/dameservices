// content/about.ts
// Contenu de la page À propos (brief §1.1, §6) : histoire, méthode en étapes
// (conception → planification → communication → décoration → jour J), valeurs.
//
// ⚠️ PLACEHOLDER : à remplacer par les vrais éléments de discours du client.
// Pas de noms de collaborateurs inventés (l'équipe est décrite collectivement,
// "dynamique et professionnelle" selon leur propre formule) pour ne pas fabriquer
// de fausses identités dans le contenu de démonstration.

export type EtapeMethode = {
  numero: number;
  titre: string;
  description: string;
};

export type Valeur = {
  titre: string;
  description: string;
};

export type About = {
  histoire: string[];
  mission: string;
  equipeDescription: string;
  equipePhoto: string;
  methode: EtapeMethode[];
  valeurs: Valeur[];
};

export const about: About = {
  histoire: [
    "DAM SERVICES est née à Abidjan de la conviction qu'un événement réussi se prépare avec la même rigueur qu'il se célèbre avec émotion. Ce qui a commencé par l'organisation de mariages et de fêtes privées s'est élargi, au fil des années, aux événements corporate, culturels et touristiques.",
    "Aujourd'hui, notre équipe accompagne aussi bien des familles pour leurs moments les plus précieux que des entreprises pour leurs rendez-vous stratégiques — avec la même exigence de A à Z.",
  ],
  mission: "Transformer chaque projet, quelle que soit sa taille, en un événement soigné, mémorable et sans stress pour nos clients.",
  equipeDescription:
    "Une équipe dynamique et professionnelle, animée par le goût du détail et l'envie de dépasser les attentes. Chaque projet est suivi par un interlocuteur unique, épaulé par un réseau de partenaires de confiance (traiteurs, décorateurs, prestataires techniques) sélectionnés pour leur fiabilité.",
  equipePhoto: "/images/site/equipe.jpg",
  methode: [
    {
      numero: 1,
      titre: "Conception",
      description:
        "Écoute de vos besoins, cadrage du concept, du budget et des objectifs de l'événement.",
    },
    {
      numero: 2,
      titre: "Planification",
      description:
        "Rétroplanning détaillé, sélection et coordination des prestataires, gestion logistique.",
    },
    {
      numero: 3,
      titre: "Communication",
      description:
        "Supports visuels, invitations, réseaux sociaux et relations presse si nécessaire.",
    },
    {
      numero: 4,
      titre: "Décoration",
      description:
        "Scénographie sur mesure : mobilier, fleurs, éclairage, signalétique et mise en ambiance du lieu.",
    },
    {
      numero: 5,
      titre: "Jour J",
      description:
        "Coordination sur place de A à Z, pour que vous profitiez de l'événement sans rien gérer.",
    },
  ],
  valeurs: [
    {
      titre: "Excellence",
      description: "Un niveau d'exigence constant, du premier échange jusqu'au dernier invité.",
    },
    {
      titre: "Écoute",
      description: "Chaque projet part de vos besoins réels, pas d'un catalogue figé.",
    },
    {
      titre: "Créativité",
      description: "Des concepts pensés pour sortir du template générique et vous ressembler.",
    },
    {
      titre: "Fiabilité",
      description: "Des délais tenus et un interlocuteur unique disponible tout au long du projet.",
    },
  ],
};
