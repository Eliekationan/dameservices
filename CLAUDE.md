# DAM SERVICES — site vitrine (POC)

Site vitrine orienté conversion pour **DAM SERVICES**, organisateur d'événements
(privés, corporate, culturels, tourisme) basé à Abidjan, Côte d'Ivoire. Le brief
complet et faisant autorité est **[docs/BRIEF.md](docs/BRIEF.md)** — le relire avant
toute décision de scope ou de priorité.

But n°1 du site : transformer un visiteur en **lead** (WhatsApp ou formulaire de
devis) tout en valorisant le portfolio visuel. Ce n'est **pas** un site de
réservation en ligne : pas de calendrier, pas d'espace client, pas de paiement
(phases futures, voir brief §11).

## État d'avancement

- [x] **Phase 0** — Setup projet, Tailwind, shadcn/ui, arborescence, modèle de
      contenu typé + placeholders réalistes.
- [x] **Phase 1** — Fondations UI :
      - Direction artistique (couleurs extraites du logo, typographies) — voir
        "Direction artistique" ci-dessous.
      - Header sticky, Footer, bouton WhatsApp flottant, Logo.
      - Composants réutilisables : `Hero`, `ServiceCard`, `PortfolioGrid`,
        `Lightbox`, `Stats`, `Testimonials`, `DevisForm` — tous vérifiés
        visuellement (Playwright headless, temporairement installé puis retiré)
        en les assemblant sur l'accueil, avec captures d'écran desktop/mobile et
        interactions réelles (filtre portfolio, navigation lightbox, soumission
        DevisForm). Le stub de `app/(site)/page.tsx` a été restauré après coup —
        l'assemblage réel de l'accueil est Phase 2.
- [x] **Phase 2** — Toutes les pages assemblées avec du vrai contenu/design :
      Accueil, À propos, Services (grille par catégorie + détail avec galerie),
      Réalisations (grille filtrable + étude de cas avec avant/après + galerie),
      Devis (préselection via `?service=slug`), Contact (carte Google Maps sans
      clé API, ContactForm, gros bouton WhatsApp). `generateStaticParams` sur les
      deux routes `[slug]` (18 services + 10 réalisations prérendus en SSG).
      `generateMetadata` posé sur chaque page via `lib/seo.ts`. Nouveaux fichiers :
      `content/about.ts`, `components/{Partners,CtaBand,Gallery,ContactForm}.tsx`.
      Vérifié à nouveau avec Playwright headless (13 pages × desktop/mobile, zéro
      erreur console, interactions réelles : filtres, lightbox sur 2 pages détail,
      soumission Devis/Contact avec popup WhatsApp).
- [x] **Phase 3** — Conversion & SEO :
      - `/api/devis` envoie un vrai e-mail via **Resend** (`lib/email.ts`) si
        `RESEND_API_KEY` est configurée ; sinon no-op explicite (`emailSent:
        false` + raison), le lead reste journalisé (console + fichier
        `os.tmpdir()/damservices-leads.jsonl`, voir `lib/leads.ts`). Pas de clé
        Resend pour ce POC — `.env.local` la laisse vide intentionnellement.
      - `app/sitemap.ts` (34 URLs : 6 statiques + 18 services + 10 réalisations)
        et `app/robots.ts`.
      - Image Open Graph par défaut régénérée (`public/images/site/og-default.jpg`,
        via le pipeline `sharp` déjà utilisé en Phase 0 — pas `next/og`/Satori,
        pour éviter tout risque de rendu des accents français).
      - Audit `next/image` : tous les `fill` ont un `sizes` correct ; corrigé au
        passage un `Logo` qui forçait `priority` sur *toutes* ses instances
        (Header **et** Footer **et** menu mobile — seul le Header est
        au-dessus de la ligne de flottaison) et demandait une image
        512×512 pour un rendu à 40px (`width`/`height` alignés sur la taille
        d'affichage réelle désormais).
      - **Bug trouvé en vérifiant le HTML brut (pas visible sur une capture
        d'écran)** : le titre de l'accueil s'affichait en double ("DAM SERVICES
        | DAM SERVICES") et celui des autres pages en triple suffixe — le
        layout racine pose `title.template: "%s | DAM SERVICES"`, et
        `buildMetadata()` construisait déjà le suffixe lui-même. Voir
        "Métadonnées" ci-dessous pour la règle à respecter.

Plus aucune page n'est un stub — `app/(site)/` contient le vrai contenu.

## Contraintes non négociables (rappel brief §0)

- **Mobile-first strict** — développer et tester mobile en premier.
- **WhatsApp click-to-chat prioritaire** sur le formulaire e-mail. Bouton flottant
  sur toutes les pages.
- **Images optimisées** : `next/image` uniquement, WebP/AVIF, lazy-load. Pas
  d'iframe Facebook — les photos sont téléchargées puis ré-optimisées localement.
- **Contenu 100% dans `/content`** (fichiers TS typés), zéro texte en dur dans les
  composants/pages — c'est ce qui rend le site "CMS-ready" sans refonte.
- **Hors scope POC** : réservation/calendrier, espace client, paiement (Mobile
  Money anticipé dans le modèle de données uniquement, pas implémenté).

## Stack & particularités importantes

- **Next.js 16.2** (App Router) + **React 19.2** + TypeScript + Turbopack (par
  défaut, plus besoin de `--turbopack`).
- **Cette version de Next.js diffère significativement de ce qu'un modèle peut
  connaître par défaut.** Avant d'écrire du code sur des conventions incertaines,
  vérifier `node_modules/next/dist/docs/` (docs bundlées) plutôt que de supposer.
  Points déjà vérifiés et à respecter partout :
  - `params` et `searchParams` sont des **Promises** dans `page.tsx`, `layout.tsx`
    et `route.ts` (`const { slug } = await params`). L'accès synchrone n'existe
    plus (breaking change v16, contrairement à v13/14).
  - `next lint` a été supprimé — le script `lint` appelle `eslint` directement.
  - `next.config.ts` : `images.qualities` par défaut = `[75]` uniquement,
    `images.imageSizes` n'inclut plus `16`, `minimumCacheTTL` par défaut = 4h.
    Formats AVIF/WebP forcés explicitement dans `next.config.ts`.
  - Aides de typage globales `PageProps<'/route'>` et `RouteContext<'/route'>`
    générées par `next dev`/`next typegen` — pratiques pour les routes dynamiques.
- **Tailwind CSS v4** (config CSS-first dans `app/globals.css` via `@theme`, pas de
  `tailwind.config.ts`).
- **shadcn/ui** — ⚠️ cette installation utilise **`@base-ui/react`** (Base UI) et
  non Radix UI comme primitives sous-jacentes (`components.json` → `"style":
  "base-nova"`). Les APIs sont proches de Radix (`value`/`onValueChange` sur
  Select, `checked`/`onCheckedChange` sur Checkbox) mais **vérifier les types dans
  `node_modules/@base-ui/react/*` avant de supposer une prop Radix**, elles ne
  correspondent pas toujours. Deux pièges déjà rencontrés :
  - **Pas de prop `asChild`** (contrairement à Radix). Base UI utilise `render` :
    `<Button render={<Link href="/devis" />}>Texte</Button>` — le texte/les enfants
    se déclarent sur le composant Base UI, l'élément cible (avec ses props à lui)
    passe dans `render`. La composition est chaînable (`render={<Button
    render={<Link .../>} />}`).
  - **`nativeButton`** : `Button`, `SheetTrigger`/`DialogTrigger` et
    `SheetClose`/`DialogClose` supposent par défaut qu'ils rendent un vrai
    `<button>` (`nativeButton: true`). Dès que `render` cible autre chose qu'un
    bouton natif (typiquement un `<Link>`/`<a>`, comme les CTA "Demander un
    devis"), il faut explicitement passer `nativeButton={false}` sur CE
    composant, sinon Base UI logge une erreur console en dev ("A component that
    acts as a button expected a native `<button>`..."). Voir `components/Header.tsx`
    pour des exemples corrects.
  - Le composant registry `@shadcn/form` est un stub vide dans cette version (pas
    de wrapper `FormField`/`FormItem`/`FormMessage` généré). **Ne pas essayer de le
    réinstaller** : les formulaires (DevisForm, ContactForm) sont câblés
    manuellement avec `react-hook-form` (+ `Controller` pour Select/Checkbox) et
    `@hookform/resolvers/zod`, directement sur les primitives `components/ui/*`.
- **lucide-react v1.24** — ⚠️ n'exporte plus aucune icône de marque (`Facebook`,
  `Instagram`, `Twitter`, etc. n'existent plus). Icônes maison dans
  `components/icons/SocialIcons.tsx` pour Facebook/Instagram ; ajouter les
  prochaines de la même façon plutôt que d'importer depuis lucide-react.
- **React Hook Form + Zod 4** pour la validation (`lib/validation.ts`). Zod 4 est
  installé (pas Zod 3) — vérifier la doc/les types si une API semble absente.
  - Un champ avec `z.coerce.number()` (ex. `nbInvites`) casse le typage de
    `useForm<DemandeDevis>()` (le type "input" avant coercion diffère du type
    "output" après parsing). Fix : générique triple de `useForm` —
    `useForm<DemandeDevisInput, unknown, DemandeDevis>()`, où
    `DemandeDevisInput = z.input<typeof demandeDevisSchema>` (exporté depuis
    `lib/validation.ts`). Voir `components/DevisForm.tsx`.
  - **Popup WhatsApp bloqué si `window.open()` est appelé après un `await`** (la
    validation `zodResolver` est asynchrone, donc le geste utilisateur synchrone
    est déjà "expiré" au moment où `onSubmit` s'exécute). Fix : ouvrir un onglet
    vide **de façon synchrone dans le handler `onClick` du bouton submit**
    (encore dans le geste utilisateur), garder sa référence dans un `useRef`, puis
    lui assigner `location.href` une fois l'URL WhatsApp construite dans
    `onSubmit`. Un lien de secours visible (`fallbackUrl`) est aussi affiché après
    soumission au cas où le navigateur bloque quand même. Voir
    `components/DevisForm.tsx` (`handleSubmitButtonClick` / `pendingWindow`).
  - **Règle ESLint `react-hooks/refs`** (React Compiler, via `eslint-config-next`
    16) : interdit de passer à une fonction *appelée pendant le rendu* un
    callback qui lit une ref (ex. `<form onSubmit={handleSubmit(onSubmit,
    onInvalid)}>` si `onSubmit`/`onInvalid` lisent `unRef.current` — erreur même
    si RHF n'appelle ces callbacks qu'au submit réel, car la règle ne peut pas le
    prouver statiquement). Fix : ne jamais appeler `handleSubmit(...)` inline
    dans le JSX ; l'encapsuler dans une fonction directement assignée à la prop
    JSX (`function onFormSubmit(e) { return handleSubmit(onSubmit,
    onInvalid)(e); }` puis `<form onSubmit={onFormSubmit}>`), pour que tout
    l'accès aux refs ait lieu à l'intérieur d'un vrai gestionnaire d'événement,
    jamais pendant le rendu.
- **Déploiement** : Vercel.

## Arborescence

```
/app
  layout.tsx                 # racine : fonts (Fraunces/Inter), metadataBase, title.template
  sitemap.ts  robots.ts       # generateSitemaps non utilisé (un seul sitemap suffit)
  icon.png  apple-icon.png    # favicon/app-icon générés depuis docs/logo.jpg
  /(site)
    layout.tsx                # Header + Footer + WhatsAppFloat + Toaster (chrome global)
    page.tsx                  # Accueil
    /a-propos/page.tsx
    /services/page.tsx        # grille par catégorie (ancre #slug par catégorie)
    /services/[slug]/page.tsx # generateStaticParams (18) + generateMetadata
    /realisations/page.tsx    # PortfolioGrid filtrable
    /realisations/[slug]/page.tsx  # étude de cas, generateStaticParams (10)
    /contact/page.tsx         # carte Google Maps (iframe embed, pas de clé API)
    /devis/page.tsx           # lit ?service=slug -> defaultValues DevisForm
  /api/devis/route.ts        # valide (Zod), envoie l'e-mail (lib/email.ts), journalise (lib/leads.ts)
/components
  /ui                        # shadcn (Base UI)
  /icons/SocialIcons.tsx     # Facebook/Instagram (absents de lucide-react v1.24)
  Logo.tsx  Header.tsx  Footer.tsx  WhatsAppFloat.tsx    # chrome global
  Hero.tsx          # slider photo + accroche + double CTA
  Stats.tsx         # bande chiffres clés (site.stats)
  ServiceCard.tsx   # carte service + CTA devis pré-rempli (?service=slug)
  PortfolioGrid.tsx # grille filtrable par type (client component)
  Lightbox.tsx      # visionneuse plein écran contrôlée (props open/index)
  Gallery.tsx       # grille de miniatures + Lightbox (pages détail service/réalisation)
  Testimonials.tsx  # grille de témoignages (Avatar shadcn)
  Partners.tsx      # bandeau logos partenaires
  CtaBand.tsx        # bandeau CTA de clôture réutilisé sur plusieurs pages
  DevisForm.tsx     # RHF + Zod, WhatsApp pré-rempli + POST /api/devis
  ContactForm.tsx   # idem, version courte pour la page Contact
/content        # SOURCE DE VÉRITÉ du contenu — voir "Modèle de contenu"
  site.ts  services.ts  realisations.ts  testimonials.ts  partners.ts  about.ts
/lib
  config.ts         # tél/WhatsApp/e-mail paramétrables via env — voir plus bas
  categoryStyle.ts  # classes Tailwind bg-cat-*/text-cat-* par catégorie de service
  email.ts          # envoi Resend, serveur uniquement (RESEND_API_KEY, pas de préfixe NEXT_PUBLIC_)
  leads.ts          # journalisation console + fichier os.tmpdir() (voir Phase 3 ci-dessus)
  whatsapp.ts  seo.ts  validation.ts
/public/images
  services/  realisations/<slug>/  testimonials/  partners/  site/
  site/logo.png (lockup complet)  site/logo-mark.png (icône seule, utilisée en UI)
.env.example / .env.local     # NEXT_PUBLIC_WHATSAPP_NUMBER, _PHONE_DISPLAY, _CONTACT_EMAIL, _SITE_URL
                                # + RESEND_API_KEY, RESEND_FROM_EMAIL (secrets serveur, sans NEXT_PUBLIC_)
```

## Coordonnées paramétrables (`lib/config.ts`)

Téléphone, WhatsApp et e-mail ne sont **pas** codés en dur dans `content/site.ts` :
ils viennent de `lib/config.ts`, qui lit `process.env.NEXT_PUBLIC_*` (voir
`.env.example`). Pour changer ces valeurs sans toucher au code : éditer
`.env.local` en dev, ou les variables d'environnement du projet Vercel en
production. `NEXT_PUBLIC_` est obligatoire (valeurs consommées côté client :
bouton WhatsApp, liens `tel:`/`mailto:`).

`RESEND_API_KEY`/`RESEND_FROM_EMAIL` (envoi d'e-mail, `lib/email.ts`) sont à
l'inverse **volontairement sans préfixe `NEXT_PUBLIC_`** : ce sont des secrets
serveur, lus uniquement dans `app/api/devis/route.ts`. Ne jamais les exposer
côté client.

## Métadonnées (`lib/seo.ts`)

`app/layout.tsx` (racine) pose `title: { default: site.nom, template: "%s |
${site.nom}" }`. Chaque page appelle `buildMetadata({ title, description, path,
image })` pour son `generateMetadata`/`metadata`. Règle à respecter pour ne pas
faire réapparaître le bug de titre dupliqué corrigé en Phase 3 :
- Le champ `title` retourné par `buildMetadata` doit rester le titre **nu**
  (`"Mariages"`), jamais suffixé — c'est le `template` du layout racine qui
  ajoute `| DAM SERVICES`. Sur l'accueil (`path === "/"`), `buildMetadata`
  n'inclut même pas la clé `title` du tout, pour laisser `title.default`
  s'appliquer (la fournir déclencherait quand même le template).
- `openGraph.title`/`twitter.title`, eux, **n'héritent pas** du template : ils
  doivent recevoir la chaîne complète (`fullTitle`, construite en interne par
  `buildMetadata`).
- Ce genre de bug (titre dupliqué/tronqué) n'est **pas visible sur une capture
  d'écran** — toujours vérifier le HTML brut (`curl ... | grep '<title>'`) après
  un changement touchant les métadonnées.

## Modèle de contenu (`/content`)

Fichiers TS typés, pensés pour être remplacés par un CMS headless (Sanity/Payload)
sans changer la forme consommée par les composants. **Toujours modifier le contenu
ici, jamais en dur dans un composant/page.**

- `content/site.ts` → `Site` : identité, coordonnées (tél/WhatsApp/e-mail/adresse),
  réseaux, chiffres clés (`stats`).
- `content/services.ts` → `Service` (+ `categories` : taxonomie des 5 catégories
  brief §1.2) et helpers `getServiceBySlug` / `getServicesByCategorie`.
- `content/realisations.ts` → `Realisation` (+ `typesFiltre` pour la galerie
  filtrable) et helpers `getRealisationBySlug` / `getRealisationsPhares`. Champs
  additionnels non listés dans le brief mais nécessaires : `phare?: boolean`
  (sélection page d'accueil), `avantApres?: { avant; apres }` (déco).
- `content/testimonials.ts` → `Temoignage`.
- `content/partners.ts` → `Partner` (logos clients/partenaires).
- `content/about.ts` → `About` (histoire, mission, méthode en 5 étapes, valeurs).
  Volontairement pas de noms de collaborateurs inventés : l'équipe est décrite
  collectivement pour ne pas fabriquer de fausses identités dans le placeholder.
- `lib/validation.ts` → `DemandeDevis`/`ContactData` dérivés des schémas Zod
  (`demandeDevisSchema`, `contactSchema`) + listes `budgetOptions`/`typesEvenement`
  utilisées par `DevisForm`/`ContactForm`.

Tout le contenu actuel est **placeholder réaliste** (texte + photos générées, voir
`public/images/*`) : à remplacer par les vraies coordonnées, les vrais témoignages
et les photos curatées depuis la page Facebook du client avant mise en production.
Les visuels placeholder sont des JPEG générés (pas des SVG), pour que le pipeline
`next/image` (formats, tailles, lazy-load) se comporte exactement comme avec de
vraies photos — il suffit de remplacer les fichiers par les vrais visuels en gardant
les mêmes chemins. Exception : `public/images/partners/*.svg` (logos texte) —
`next/image` passe automatiquement les `.svg` en `unoptimized` (pas besoin de
`dangerouslyAllowSVG`), mais **la taille de police doit être proportionnée au
canvas et à la longueur du texte** (vu en Phase 2 : un premier essai à texte trop
petit/trop atténué (`opacity-60`) était quasi invisible ; un second essai à texte
trop grand pour des noms longs ("IVOIRE COSMETICS") était rogné par le viewBox).
Prévoir un `font-size` qui décroît avec la longueur du libellé.

## Direction artistique (Phase 1, figée)

Le client a fourni un logo (`docs/logo.jpg` : dégradé "pinceau" arc-en-ciel + tag
"DS" + wordmark bleu "DAM SERVICES"). Consigne explicite : **utiliser les couleurs
du logo**, extraites par script (`sharp`, clustering par teinte) plutôt que
devinées à l'œil — voir historique de conversation pour la méthode. Le fichier
source (200×200, fond blanc pur) est un lockup vertical : à taille de header, le
texte intégré à l'image est illisible, donc `components/Logo.tsx` recompose le
wordmark en HTML et ne réutilise que l'icône (`public/images/site/logo-mark.png`,
fond rendu transparent).

Tokens dans `app/globals.css` (`:root`), tous dérivés du logo :

- `--primary` (`#0c5490`, bleu du wordmark) / `--secondary` (`#d9a02e`, or du
  dégradé) — couleurs dominantes de l'UI (boutons, liens, accents).
- `--whatsapp` (`#25d366`) — conservé indépendamment de la charte pour la
  reconnaissance immédiate du bouton flottant.
- `--cat-prive` / `--cat-corporate` / `--cat-culturel` / `--cat-tourisme` /
  `--cat-transverse` — une couleur par catégorie de service (brief §1.2),
  échantillonnées dans le dégradé du logo, enregistrées dans `@theme inline` donc
  utilisables comme classes Tailwind (`bg-cat-prive`, etc.).
- `--gradient-dam` — le dégradé complet du logo, exposé via les classes utilitaires
  `.bg-gradient-dam` / `.text-gradient-dam`. **Réservé aux touches signature**
  (soulignement de titre, liseré Hero) : brief §7 demande du "festif maîtrisé",
  donc pas de dégradé arc-en-ciel étalé sur toute l'UI.
- Fond blanc quasi pur (`--background: #ffffff`), texte encre `#17212e` (pas noir
  pur, teinté pour s'harmoniser avec le bleu). `--radius` remonté à `0.85rem` pour
  un rendu plus doux/premium que le défaut shadcn.
- Typographies (`app/layout.tsx`, `next/font/google`) : **Fraunces** (serif,
  `--font-heading`, utilisé sur `h1`-`h4` via `@layer base`) pour le côté "chic"
  demandé au brief §7, **Inter** (`--font-sans`) pour le corps de texte et l'UI.
  Le `.dark` de shadcn existe toujours dans `globals.css` mais n'est **pas câblé**
  (pas de `ThemeProvider`/toggle) — inerte pour ce POC, brief ne demande pas de
  mode sombre.

## Vérification visuelle

Ce projet n'a pas de suite de tests — la validation d'une page/d'un composant se
fait par `npm run typecheck && npm run lint && npm run build`, puis un vrai rendu
navigateur (Playwright, installé temporairement en devDependency le temps de la
vérification puis désinstallé — voir `git log`/historique, pas de dépendance
permanente). Deux pièges rencontrés à ne pas refaire :
- **Screenshots `fullPage: true`** : l'auto-scroll intégré de Playwright peut ne
  pas déclencher le chargement de toutes les images `next/image` en lazy-load
  avant la capture, faisant apparaître des sections "vides" qui sont en fait
  correctes (vu sur le bandeau `Partners`). Forcer un scroll manuel complet
  (`window.scrollTo` par paliers avec `await` entre chaque) avant `screenshot()`,
  ou prendre une capture ciblée de la section après `scrollIntoViewIfNeeded()`.
- **`window.open()` déclenché après un `await`** (validation Zod asynchrone) est
  bloqué comme pop-up par la plupart des navigateurs — voir le pattern
  `pendingWindow` dans `DevisForm.tsx`/`ContactForm.tsx`. Toujours vérifier ce
  genre d'interaction avec un vrai clic simulé, pas juste en lisant le code.

## Commandes

```
npm run dev         # Turbopack, serveur de dev
npm run build        # build production
npm run lint          # ESLint (next lint n'existe plus en v16)
npm run typecheck    # tsc --noEmit
```
