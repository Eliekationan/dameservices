# POC — DAM SERVICES (Événementiel & Tourisme)
### Analyse fonctionnelle + Plan de réalisation pour Claude Code

---

## 0. Contexte & objectif du POC

**Client** : DAM SERVICES — organisation d'événements publics/privés, culturels, activités sportives, touristiques et éducatives. Conception, planification, communication, décoration. Basé en Côte d'Ivoire (zone Abidjan). Présence existante : fiche GoAfrica + page Facebook riche en photos.

**Objectif du POC** : un **site vitrine premium orienté conversion**. But n°1 = transformer un visiteur en *lead* (demande de devis ou contact WhatsApp) tout en valorisant le portfolio visuel. L'événementiel se vend sur l'esthétique et la preuve sociale : le site doit être beau, rapide sur mobile, et rassurant.

**Ce que le POC N'EST PAS** (rangé en phases futures) : réservation en ligne avec calendrier, espace client, paiement d'acompte, CRM. On pose les fondations pour les accueillir, mais on ne les construit pas maintenant.

**Décisions de contexte (Côte d'Ivoire / Afrique de l'Ouest)** — elles changent les priorités :
- **WhatsApp click-to-chat est prioritaire** sur le formulaire e-mail. Bouton flottant omniprésent.
- **Mobile-first strict** : la majorité du trafic est mobile, souvent sur réseau moyen.
- **Optimisation bande passante** : images légères, lazy-loading, formats modernes (WebP/AVIF).
- **Mobile Money** (Wave, Orange Money, MTN MoMo, Moov Money) anticipé pour les acomptes → phase future, mais le modèle de données le prévoit.
- **Téléphone cliquable** (`tel:`) et **FR** langue principale (EN optionnel pour le volet tourisme/clients internationaux).

---

## 1. Analyse des fonctionnalités

### 1.1 — Identité & présentation (cœur vitrine)
- **Hero** accrocheur : slider ou vidéo courte d'événements marquants + accroche + double CTA (« Demander un devis » / « WhatsApp »).
- **À propos** : histoire, mission, l'équipe « dynamique et professionnelle » (leur propre formule), approche (conseil + plan d'action + accompagnement).
- **Chiffres clés** : nombre d'événements réalisés, clients satisfaits, années d'expérience, villes couvertes → preuve sociale immédiate.
- **Nos valeurs / notre méthode** : conception → planification → communication → décoration → jour J.

### 1.2 — Services / Prestations
Leur liste est longue et en vrac ; il faut la **catégoriser** pour la lisibilité :
- **Événements privés** : mariages, anniversaires, baptêmes, enterrements de vie de garçon/jeune fille, dîners de gala.
- **Corporate / professionnel** : séminaires, conférences, lancements de produits, team building, salons, foires, afterworks.
- **Culturel & festivals** : expositions-ventes, festivals, événements culturels.
- **Tourisme & activités** : sorties touristiques, sportives, éducatives.
- **Services transverses** : conception, planification, communication, décoration, conseil & plan d'action.

Chaque catégorie = une carte (page vitrine) avec visuels dédiés, description, et un CTA « Demander un devis pour ce service » qui pré-remplit le formulaire.

### 1.3 — Portfolio / Réalisations *(le plus important pour l'événementiel)*
- **Galerie filtrable** par type d'événement (mariage, corporate, déco…).
- **Événements phares** en format « étude de cas » : storytelling + galerie, éventuellement avant/après pour la décoration.
- **Curation depuis Facebook** : les photos existantes sont la matière première (à télécharger et ré-optimiser, pas à embarquer via iframe).
- **UX image** : lightbox, lazy-loading, `next/image`, formats WebP/AVIF, tailles responsives.

### 1.4 — Conversion / Génération de leads *(objectif business n°1)*
- **Formulaire « Demande de devis » intelligent** : type d'événement, date, lieu/ville, nombre d'invités, budget approximatif, services souhaités (multi-select), message, coordonnées.
- **Bouton WhatsApp flottant** (click-to-chat, `wa.me`) — visible sur toutes les pages.
- **Formulaire de contact** simple en complément.
- **CTA clairs** répartis sur tout le parcours.
- **Bloc coordonnées** : adresse + Google Maps, téléphone cliquable, e-mail, horaires, liens réseaux sociaux (Facebook, Instagram).

### 1.5 — Confiance / preuve sociale
- **Témoignages clients** (photo + nom + type d'événement).
- **Logos clients / partenaires** (entreprises, traiteurs, DJ, salles).
- Note/avis si disponibles.

### 1.6 — Contenu & SEO
- **Blog / actualités** (optionnel POC, structuré pour phase 2) : conseils d'organisation, tendances déco, coulisses.
- **SEO local** : « organisation événement Abidjan », « décoration mariage Côte d'Ivoire », etc.
- **Métadonnées + Open Graph** (partage Facebook propre), sitemap, `robots.txt`, performances (Core Web Vitals).

### 1.7 — Administration / gestion de contenu
- **POC** : contenu dans des fichiers de données typés (`/content`), structurés pour être remplacés par un CMS headless (Sanity/Payload) sans refonte.
- **Phase 2** : CMS pour que le client gère lui-même services, galerie, témoignages, blog, et **consulte les demandes reçues**.

### 1.8 — Fonctionnalités avancées (hors POC, à mentionner au client)
- Espace client (suivi de projet événementiel).
- Réservation / prise de RDV en ligne avec calendrier de disponibilité.
- Catalogue de **formules/packages** (formule mariage, formule séminaire…) avec tarifs indicatifs.
- **Configurateur de devis** automatisé.
- **Paiement d'acompte en ligne via Mobile Money** (Wave / Orange Money / MTN / Moov).
- CRM léger + newsletter.

---

## 2. Périmètre du POC (ce qu'on livre)

| Inclus dans le POC | Renvoyé en phase future |
|---|---|
| Accueil, À propos, Services (catégorisés), Portfolio filtrable, Contact | Réservation en ligne / calendrier |
| Formulaire de devis + WhatsApp flottant | Espace client & suivi de projet |
| Témoignages + chiffres clés + partenaires | Paiement d'acompte Mobile Money |
| SEO de base + Open Graph + mobile-first | CMS complet + back-office demandes |
| Contenu en fichiers typés (prêt pour CMS) | Blog éditorial complet |

---

## 3. Stack technique recommandée

- **Next.js 14+ (App Router) + TypeScript** — SEO, performance, rendu serveur.
- **Tailwind CSS + shadcn/ui** — design system rapide et cohérent.
- **next/image** — optimisation images (critique ici).
- **React Hook Form + Zod** — formulaire de devis robuste et validé.
- **Envoi des leads** : deep-link WhatsApp (`wa.me`) en priorité + route API `/api/devis` qui envoie un e-mail via **Resend** (ou Nodemailer). Les leads sont aussi loggés (fichier/console pour POC) pour préparer un futur back-office.
- **Contenu** : fichiers TS/MDX dans `/content` (services, réalisations, témoignages), structurés « CMS-ready ».
- **Déploiement** : Vercel.
- **i18n** : FR par défaut, structure prête pour EN (ne pas traduire tout le POC, juste préparer).

---

## 4. Structure de projet suggérée

```
/app
  /(site)
    page.tsx                 # Accueil
    /a-propos/page.tsx
    /services/page.tsx
    /services/[slug]/page.tsx
    /realisations/page.tsx
    /realisations/[slug]/page.tsx
    /contact/page.tsx
    /devis/page.tsx
  /api/devis/route.ts        # réception formulaire -> email + log
/components
  /ui                        # shadcn
  Hero.tsx  ServiceCard.tsx  PortfolioGrid.tsx  Lightbox.tsx
  DevisForm.tsx  WhatsAppFloat.tsx  Stats.tsx  Testimonials.tsx
  Header.tsx  Footer.tsx
/content
  services.ts  realisations.ts  testimonials.ts  partners.ts  site.ts
/lib
  whatsapp.ts  seo.ts  validation.ts
/public/images/...
```

---

## 5. Modèle de contenu (POC, prêt pour CMS)

```ts
// site.ts — infos globales
type Site = {
  nom: string; slogan: string;
  telephone: string; whatsapp: string;   // format international ex "2250700000000"
  email: string; adresse: string;
  maps: { lat: number; lng: number };
  reseaux: { facebook?: string; instagram?: string };
  stats: { label: string; valeur: string }[];
};

// services.ts
type Service = {
  slug: string; titre: string; categorie:
    "prive" | "corporate" | "culturel" | "tourisme" | "transverse";
  resume: string; description: string;
  image: string; galerie?: string[];
};

// realisations.ts
type Realisation = {
  slug: string; titre: string; type: string;   // sert de filtre
  lieu?: string; date?: string;
  couverture: string; galerie: string[];
  histoire?: string;                            // pour l'étude de cas
};

// testimonials.ts
type Temoignage = { nom: string; evenement: string; texte: string; photo?: string };

// Champs du formulaire de devis
type DemandeDevis = {
  nom: string; telephone: string; email?: string;
  typeEvenement: string; date?: string; lieu?: string;
  nbInvites?: number; budget?: string;
  services: string[]; message?: string;
};
```

---

## 6. Spécification page par page

- **Accueil** : Hero (slider/vidéo + double CTA) → bande de chiffres clés → aperçu des 4–5 catégories de services → sélection de réalisations phares → témoignages → bandeau partenaires → CTA final « Parlons de votre événement » (WhatsApp + devis).
- **À propos** : présentation, équipe, méthode en étapes (conception → planification → communication → décoration → jour J), valeurs.
- **Services** : grille par catégorie ; page détail `[slug]` avec galerie + CTA devis pré-rempli.
- **Réalisations** : grille filtrable par type ; page détail `[slug]` en étude de cas (storytelling + galerie lightbox).
- **Devis** : formulaire multi-étapes ou single-page, validé (Zod), qui à la soumission (a) ouvre WhatsApp pré-rempli **et/ou** (b) envoie l'e-mail.
- **Contact** : coordonnées, carte, réseaux, formulaire court, gros bouton WhatsApp.
- **Global** : Header sticky, Footer complet, **bouton WhatsApp flottant** sur toutes les pages.

---

## 7. Direction artistique

Événementiel = élégance + festif maîtrisé. Beaucoup de blanc, photographie mise en avant en grand format, typographie soignée (un serif de titre chic + un sans-serif lisible), accents chaleureux/vibrants mais sobres (éviter le « template » générique). Micro-animations discrètes au scroll. **Tout doit rester impeccable et rapide sur mobile** : c'est le critère de qualité n°1.

---

## 8. Critères d'acceptation du POC

- [ ] Parfaitement responsive, testé mobile en premier.
- [ ] Bouton WhatsApp fonctionnel (ouvre une conversation pré-remplie).
- [ ] Formulaire de devis validé + envoi e-mail OU deep-link WhatsApp opérationnel.
- [ ] Portfolio filtrable avec lightbox et images optimisées (score Lighthouse mobile correct).
- [ ] SEO de base + Open Graph (aperçu propre au partage Facebook).
- [ ] Contenu en fichiers typés, remplaçable par un CMS sans refonte.
- [ ] Déployé sur une URL de démo (Vercel).

---

## 9. Ce dont Claude Code aura besoin (à réunir avant de lancer)

1. **Logo** + éventuelle charte (couleurs/typo). À défaut, Claude Code propose une DA.
2. **Numéro WhatsApp** au format international.
3. **20–40 photos** sélectionnées depuis la page Facebook (les meilleures, catégorisées).
4. **Coordonnées** : téléphone, e-mail, adresse, liens réseaux sociaux.
5. **3–5 témoignages** (même approximatifs pour le POC).
6. **Chiffres clés** (nb d'événements, années d'expérience…).

> Astuce : si tout n'est pas prêt, Claude Code peut démarrer avec du contenu *placeholder* réaliste, puis tu remplaces dans `/content`.

---

## 11. Feuille de route au-delà du POC (à présenter au client)

1. **Phase 2** : CMS headless (le client gère son contenu + voit les demandes reçues) + blog SEO.
2. **Phase 3** : catalogue de formules/packages + configurateur de devis.
3. **Phase 4** : réservation en ligne / prise de RDV + espace client (suivi de projet).
4. **Phase 5** : paiement d'acompte via **Mobile Money** (Wave, Orange Money, MTN, Moov).