// content/site.ts
// Informations globales de l'agence. Fichier "CMS-ready" : ces champs deviendront
// un singleton (Settings/Site) dans un futur CMS headless (Sanity/Payload) sans
// changer la forme des données consommée par les composants.
//
// Téléphone, WhatsApp et e-mail sont paramétrables sans toucher au code : voir
// lib/config.ts (.env.local / variables Vercel). Adresse et réseaux restent en
// placeholder ici, à remplacer par les vraies coordonnées du client.

import { config } from "@/lib/config";

export type Site = {
  nom: string;
  slogan: string;
  descriptionCourte: string;
  telephone: string; // format d'affichage, ex "+225 07 00 00 00 00"
  whatsapp: string; // format international sans "+" ni espaces, ex "2250700000000"
  email: string;
  adresse: string;
  horaires: string;
  maps: { lat: number; lng: number };
  reseaux: {
    facebook?: string;
    instagram?: string;
  };
  stats: { label: string; valeur: string }[];
};

export const site: Site = {
  nom: "DAM SERVICES",
  slogan: "L'excellence événementielle, à l'ivoirienne",
  descriptionCourte:
    "DAM SERVICES conçoit, planifie et orchestre vos événements privés, professionnels, culturels et touristiques en Côte d'Ivoire — de l'idée au jour J.",
  telephone: config.telephoneAffichage,
  whatsapp: config.whatsapp,
  email: config.email,
  adresse: "Cocody Angré, 8ème Tranche, Abidjan, Côte d'Ivoire",
  horaires: "Lun–Sam · 8h–19h",
  maps: { lat: 5.383, lng: -3.9808 },
  reseaux: {
    facebook: "https://facebook.com/damservices.ci",
    instagram: "https://instagram.com/damservices.ci",
  },
  stats: [
    { label: "Événements réalisés", valeur: "150+" },
    { label: "Clients satisfaits", valeur: "98%" },
    { label: "Années d'expérience", valeur: "8" },
    { label: "Villes couvertes", valeur: "12" },
  ],
};
