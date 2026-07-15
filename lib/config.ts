// lib/config.ts
// Coordonnées de contact paramétrables sans toucher au code : lues depuis les
// variables d'environnement (.env.local en dev, variables Vercel en prod — voir
// .env.example). Le reste du contenu (nom, slogan, adresse, stats...) reste dans
// content/site.ts, qui importe ce module pour les champs sensibles/variables.
//
// NEXT_PUBLIC_ est requis : ces valeurs sont consommées côté client (bouton
// WhatsApp flottant, liens tel:/mailto: dans le header/footer/contact).

export const config = {
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2250700000000",
  telephoneAffichage: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+225 07 00 00 00 00",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@damservices.ci",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://damservices.ci",
};
