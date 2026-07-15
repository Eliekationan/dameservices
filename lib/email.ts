// lib/email.ts
// Envoi de l'e-mail de notification de lead via Resend (brief §3). Serveur
// uniquement — n'importer que depuis app/api/devis/route.ts (jamais depuis un
// composant client, RESEND_API_KEY est un secret).
//
// Sans RESEND_API_KEY configurée (pas de compte Resend pour ce POC), l'envoi
// est un no-op explicite : la demande reste malgré tout journalisée (voir
// lib/leads.ts) et le canal WhatsApp, déjà fonctionnel côté client, reste le
// chemin de conversion principal.

import { Resend } from "resend";
import { config } from "@/lib/config";
import type { DemandeDevis } from "@/lib/validation";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

// Expéditeur par défaut : domaine de test Resend (fonctionne sans domaine
// vérifié, mais Resend limite alors la remise à l'e-mail du compte). À
// remplacer par une adresse sur un domaine vérifié en production.
const FROM = process.env.RESEND_FROM_EMAIL || "DAM SERVICES <onboarding@resend.dev>";

export async function sendDevisEmail(
  data: DemandeDevis
): Promise<{ sent: boolean; error?: string }> {
  if (!resend) {
    return { sent: false, error: "RESEND_API_KEY non configurée" };
  }

  try {
    const { error } = await resend.emails.send({
      from: FROM,
      to: config.email,
      replyTo: data.email || undefined,
      subject: `Nouvelle demande de devis — ${data.nom} (${data.typeEvenement})`,
      text: formatLeadText(data),
    });

    if (error) return { sent: false, error: error.message };
    return { sent: true };
  } catch (err) {
    return { sent: false, error: err instanceof Error ? err.message : "Erreur inconnue" };
  }
}

function formatLeadText(data: DemandeDevis): string {
  const lignes: string[] = [
    "Nouvelle demande de devis reçue depuis le site.",
    "",
    `Nom : ${data.nom}`,
    `Téléphone : ${data.telephone}`,
  ];

  if (data.email) lignes.push(`E-mail : ${data.email}`);
  lignes.push(`Type d'événement : ${data.typeEvenement}`);
  if (data.date) lignes.push(`Date souhaitée : ${data.date}`);
  if (data.lieu) lignes.push(`Lieu : ${data.lieu}`);
  if (data.nbInvites) lignes.push(`Nombre d'invités : ${data.nbInvites}`);
  if (data.budget) lignes.push(`Budget approximatif : ${data.budget}`);
  if (data.services?.length) lignes.push(`Services souhaités : ${data.services.join(", ")}`);
  if (data.message) lignes.push(`Message : ${data.message}`);

  return lignes.join("\n");
}
