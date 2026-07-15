// lib/whatsapp.ts
// Construction des deep-links WhatsApp click-to-chat (wa.me) — canal de conversion
// prioritaire pour le POC (brief §0, §1.4).

import { site } from "@/content/site";

export function whatsappLink(message?: string, phone: string = site.whatsapp): string {
  const base = `https://wa.me/${phone}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const defaultWhatsappMessage =
  "Bonjour DAM SERVICES, je souhaite avoir des informations sur vos services événementiels.";

export function serviceWhatsappMessage(serviceTitre: string): string {
  return `Bonjour DAM SERVICES, je suis intéressé(e) par votre service "${serviceTitre}". Pouvez-vous m'en dire plus ?`;
}

type DevisMessageInput = {
  nom: string;
  typeEvenement: string;
  date?: string;
  lieu?: string;
  nbInvites?: number;
  budget?: string;
  services?: string[];
  message?: string;
};

export function buildDevisMessage(data: DevisMessageInput): string {
  const lignes: string[] = [
    "Bonjour DAM SERVICES, je souhaite une demande de devis.",
    `Nom : ${data.nom}`,
    `Type d'événement : ${data.typeEvenement}`,
  ];

  if (data.date) lignes.push(`Date souhaitée : ${data.date}`);
  if (data.lieu) lignes.push(`Lieu : ${data.lieu}`);
  if (data.nbInvites) lignes.push(`Nombre d'invités : ${data.nbInvites}`);
  if (data.budget) lignes.push(`Budget approximatif : ${data.budget}`);
  if (data.services?.length) lignes.push(`Services souhaités : ${data.services.join(", ")}`);
  if (data.message) lignes.push(`Message : ${data.message}`);

  return lignes.join("\n");
}

type ContactMessageInput = {
  nom: string;
  telephone?: string;
  email?: string;
  message: string;
};

export function buildContactMessage(data: ContactMessageInput): string {
  const lignes: string[] = [
    "Bonjour DAM SERVICES, je vous contacte via le site.",
    `Nom : ${data.nom}`,
  ];
  if (data.email) lignes.push(`E-mail : ${data.email}`);
  lignes.push(`Message : ${data.message}`);
  return lignes.join("\n");
}
