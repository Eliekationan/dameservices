// lib/categoryStyle.ts
// Classes Tailwind statiques par catégorie de service (voir --cat-* dans
// app/globals.css). Les noms de classe doivent apparaître en toutes lettres
// quelque part dans le code pour que Tailwind les génère — d'où cette table
// plutôt qu'une interpolation `bg-cat-${categorie}` à l'exécution.

import type { Categorie } from "@/content/services";

export const categoryBgClass: Record<Categorie, string> = {
  prive: "bg-cat-prive",
  corporate: "bg-cat-corporate",
  culturel: "bg-cat-culturel",
  tourisme: "bg-cat-tourisme",
  transverse: "bg-cat-transverse",
};

export const categoryTextClass: Record<Categorie, string> = {
  prive: "text-cat-prive",
  corporate: "text-cat-corporate",
  culturel: "text-cat-culturel",
  tourisme: "text-cat-tourisme",
  transverse: "text-cat-transverse",
};
