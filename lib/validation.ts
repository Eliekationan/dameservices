// lib/validation.ts
// Schémas Zod + types dérivés pour les formulaires de conversion (brief §5, §1.4).
// Utilisés par DevisForm / ContactForm (Phase 1-2) et par la route /api/devis (Phase 3).

import { z } from "zod";

export const demandeDevisSchema = z.object({
  nom: z.string().trim().min(2, "Indiquez votre nom complet"),
  telephone: z
    .string()
    .trim()
    .min(8, "Numéro de téléphone invalide")
    .regex(/^[0-9+()\s-]+$/, "Numéro de téléphone invalide"),
  email: z.string().trim().email("E-mail invalide").optional().or(z.literal("")),
  typeEvenement: z.string().trim().min(1, "Sélectionnez un type d'événement"),
  date: z.string().trim().optional().or(z.literal("")),
  lieu: z.string().trim().optional().or(z.literal("")),
  nbInvites: z.coerce.number().int().positive().max(100000).optional(),
  budget: z.string().trim().optional().or(z.literal("")),
  services: z.array(z.string()).min(1, "Sélectionnez au moins un service"),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

export type DemandeDevis = z.infer<typeof demandeDevisSchema>;
// Forme "brute" des champs tels que React Hook Form les détient avant parsing
// Zod (ex: nbInvites en unknown/string tant que z.coerce.number() ne l'a pas
// converti) — à utiliser comme premier générique de useForm().
export type DemandeDevisInput = z.input<typeof demandeDevisSchema>;

export const contactSchema = z
  .object({
    nom: z.string().trim().min(2, "Indiquez votre nom complet"),
    telephone: z.string().trim().optional().or(z.literal("")),
    email: z.string().trim().email("E-mail invalide").optional().or(z.literal("")),
    message: z.string().trim().min(5, "Votre message est trop court"),
  })
  .refine((data) => Boolean(data.telephone) || Boolean(data.email), {
    message: "Indiquez au moins un téléphone ou un e-mail",
    path: ["telephone"],
  });

export type ContactData = z.infer<typeof contactSchema>;

// Plages de budget indicatives proposées dans le formulaire de devis (FCFA).
export const budgetOptions = [
  "Moins de 500 000 FCFA",
  "500 000 – 1 500 000 FCFA",
  "1 500 000 – 5 000 000 FCFA",
  "Plus de 5 000 000 FCFA",
  "À définir ensemble",
] as const;

// Types d'événement proposés dans le formulaire de devis.
export const typesEvenement = [
  "Mariage",
  "Anniversaire",
  "Baptême",
  "EVG / EVJF",
  "Dîner de gala",
  "Séminaire / conférence",
  "Lancement de produit",
  "Team building",
  "Salon / foire",
  "Afterwork",
  "Événement culturel / festival",
  "Sortie touristique ou éducative",
  "Autre",
] as const;
